import path from "node:path";
import {
  PROJECT_DIR,
  diffLeafKeys,
  flattenLeaves,
  readJson,
  resolveSystemDir
} from "./locale-utils.mjs";

const systemDir = resolveSystemDir();
const englishLocalePath = path.join(systemDir, "lang", "en.json");
const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");

const englishLocale = await readJson(englishLocalePath);
const locale = await readJson(localePath);
const diff = diffLeafKeys(englishLocale, locale);

console.log(`Reference entries: ${diff.referenceCount}`);
console.log(`zh-TW entries: ${diff.candidateCount}`);
console.log(`Missing entries: ${diff.missing.length}`);
console.log(`Extra entries: ${diff.extra.length}`);

if (diff.missing.length) {
  console.error("Missing keys:");
  for (const key of diff.missing.slice(0, 50)) console.error(`- ${key}`);
  if (diff.missing.length > 50) console.error(`...and ${diff.missing.length - 50} more`);
  process.exitCode = 1;
}

const localeLeaves = flattenLeaves(locale);
const placeholderKeys = [...localeLeaves.keys()].filter((key) => {
  return /^(SOURCE_CHECK_NEEDED|REVIEW_NEEDED|BLOCKED_NO_KEY|DAGGERHEART_TW_PLACEHOLDER)/.test(key);
});

if (placeholderKeys.length) {
  console.error("Placeholder keys must not be present in the installable locale:");
  for (const key of placeholderKeys) console.error(`- ${key}`);
  process.exitCode = 1;
}
