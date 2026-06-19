import fs from "node:fs/promises";
import path from "node:path";
import {
  MODULE_ID,
  PROJECT_DIR,
  copyDir,
  diffLeafKeys,
  ensureSafeModuleTarget,
  flattenLeaves,
  readJson,
  resolveModulesDir,
  resolveSystemDir,
  writeJson
} from "./locale-utils.mjs";

const args = new Set(process.argv.slice(2));
const shouldInstall = args.has("--install");
const skipSystemValidation = process.env.DAGGERHEART_SKIP_SYSTEM_VALIDATE === "1";

const systemDir = skipSystemValidation ? null : resolveSystemDir();
const modulesDir = shouldInstall ? resolveModulesDir() : null;
const moduleSourceDir = path.join(PROJECT_DIR, "module");
const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");
const distDir = path.join(PROJECT_DIR, "dist", MODULE_ID);
const targetDir = shouldInstall ? path.join(modulesDir, MODULE_ID) : null;

const manifest = await readJson(path.join(moduleSourceDir, "module.json"));
if (manifest.id !== MODULE_ID) {
  throw new Error(`module.json id must be ${MODULE_ID}; found ${manifest.id}`);
}

const locale = await readJson(localePath);
let localeEntryCount;

if (skipSystemValidation) {
  localeEntryCount = flattenLeaves(locale).size;
  console.warn("Skipping system locale validation because DAGGERHEART_SKIP_SYSTEM_VALIDATE=1.");
} else {
  const englishLocalePath = path.join(systemDir, "lang", "en.json");
  const englishLocale = await readJson(englishLocalePath);
  const diff = diffLeafKeys(englishLocale, locale);

  if (diff.missing.length) {
    throw new Error(
      `zh-TW locale is missing ${diff.missing.length} entries. Run "npm run refresh:locale" first.`
    );
  }

  localeEntryCount = diff.candidateCount;
}

await fs.rm(distDir, { recursive: true, force: true });
await copyDir(moduleSourceDir, distDir);
await writeJson(path.join(distDir, "lang", "zh-TW.json"), locale);

console.log(`Built ${distDir}`);
console.log(`Locale entries: ${localeEntryCount}`);

if (shouldInstall) {
  ensureSafeModuleTarget(targetDir, modulesDir);
  await fs.rm(targetDir, { recursive: true, force: true });
  await copyDir(distDir, targetDir);
  console.log(`Installed ${targetDir}`);
}
