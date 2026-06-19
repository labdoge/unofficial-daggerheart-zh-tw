import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUNTIME_DIR = path.join(PROJECT_DIR, "module", "compendium", "zh-TW");

const files = (await fs.readdir(RUNTIME_DIR))
  .filter((file) => file.endsWith(".json"))
  .sort((a, b) => a.localeCompare(b));

const parsed = [];
for (const file of files) {
  const filePath = path.join(RUNTIME_DIR, file);
  JSON.parse(await fs.readFile(filePath, "utf8"));
  parsed.push(file);
}

console.log(`Parsed ${parsed.length} compendium JSON files.`);
