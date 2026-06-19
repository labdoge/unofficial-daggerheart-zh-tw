import path from "node:path";
import {
  PROJECT_DIR,
  applyAcceptedTermRevisions,
  applyExactTranslations,
  clone,
  deepMerge,
  filterPlaceholderKeys,
  pruneToReference,
  readJson,
  resolveSystemDir,
  SEEDED_TRANSLATIONS,
  writeJson
} from "./locale-utils.mjs";

const systemDir = resolveSystemDir();
const englishLocalePath = path.join(systemDir, "lang", "en.json");
const targetLocalePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");

const englishLocale = await readJson(englishLocalePath);
let existingLocale = {};

try {
  existingLocale = filterPlaceholderKeys(await readJson(targetLocalePath));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

existingLocale = pruneToReference(existingLocale, englishLocale);
existingLocale = applyAcceptedTermRevisions(existingLocale);

const seededBase = deepMerge(applyExactTranslations(clone(englishLocale)), SEEDED_TRANSLATIONS);
const refreshedLocale = applyAcceptedTermRevisions(
  deepMerge(deepMerge(seededBase, existingLocale), SEEDED_TRANSLATIONS)
);

await writeJson(targetLocalePath, refreshedLocale);

console.log(`Refreshed ${targetLocalePath}`);
console.log(`Source English locale: ${englishLocalePath}`);
