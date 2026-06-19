import fs from "node:fs/promises";
import path from "node:path";
import {
  MODULE_ID,
  PROJECT_DIR,
  copyDir,
  diffLeafKeys,
  ensureSafeModuleTarget,
  readJson,
  resolveModulesDir,
  resolveSystemDir,
  writeJson
} from "./locale-utils.mjs";

const args = new Set(process.argv.slice(2));
const shouldInstall = args.has("--install");

const systemDir = resolveSystemDir();
const modulesDir = resolveModulesDir();
const moduleSourceDir = path.join(PROJECT_DIR, "module");
const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");
const englishLocalePath = path.join(systemDir, "lang", "en.json");
const distDir = path.join(PROJECT_DIR, "dist", MODULE_ID);
const targetDir = path.join(modulesDir, MODULE_ID);

const manifest = await readJson(path.join(moduleSourceDir, "module.json"));
if (manifest.id !== MODULE_ID) {
  throw new Error(`module.json id must be ${MODULE_ID}; found ${manifest.id}`);
}

const englishLocale = await readJson(englishLocalePath);
const locale = await readJson(localePath);
const diff = diffLeafKeys(englishLocale, locale);

if (diff.missing.length) {
  throw new Error(
    `zh-TW locale is missing ${diff.missing.length} entries. Run "npm run refresh:locale" first.`
  );
}

await fs.rm(distDir, { recursive: true, force: true });
await copyDir(moduleSourceDir, distDir);
await writeJson(path.join(distDir, "lang", "zh-TW.json"), locale);

console.log(`Built ${distDir}`);
console.log(`Locale entries: ${diff.candidateCount}`);

if (shouldInstall) {
  ensureSafeModuleTarget(targetDir, modulesDir);
  await fs.rm(targetDir, { recursive: true, force: true });
  await copyDir(distDir, targetDir);
  console.log(`Installed ${targetDir}`);
}
