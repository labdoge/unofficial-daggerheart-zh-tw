import fs from "node:fs/promises";
import path from "node:path";
import {
  PROJECT_DIR,
  deepMerge,
  flattenLeaves,
  readJson,
  writeJson
} from "./locale-utils.mjs";

const sectionDir = path.join(PROJECT_DIR, "source", "locale-sections");
const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");

const sectionFiles = (await fs.readdir(sectionDir))
  .filter((file) => file.endsWith(".json"))
  .sort((a, b) => a.localeCompare(b));

let merged = {};
const seen = new Map();

for (const file of sectionFiles) {
  const section = await readJson(path.join(sectionDir, file));
  const leaves = flattenLeaves(section);

  for (const key of leaves.keys()) {
    if (seen.has(key)) {
      throw new Error(`Duplicate locale key ${key} in ${file}; already present in ${seen.get(key)}.`);
    }
    seen.set(key, file);
  }

  merged = deepMerge(merged, section);
  console.log(`${file}: ${leaves.size} entries`);
}

await writeJson(localePath, merged);
console.log(`Merged ${sectionFiles.length} locale section files into ${localePath}`);
console.log(`Locale entries: ${seen.size}`);
