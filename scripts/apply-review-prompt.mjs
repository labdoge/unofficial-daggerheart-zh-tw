import path from "node:path";
import {
  PROJECT_DIR,
  flattenLeaves,
  readJson,
  writeJson
} from "./locale-utils.mjs";
import fs from "node:fs/promises";

const sectionName = process.argv[2];
if (!sectionName) {
  throw new Error("Usage: node scripts/apply-review-prompt.mjs 01-general-rules");
}

const baseName = sectionName.replace(/\.md$|\.json$/g, "");
const reviewPath = path.join(PROJECT_DIR, "source", "locale-review-prompts", `${baseName}.md`);
const sectionPath = path.join(PROJECT_DIR, "source", "locale-sections", `${baseName}.json`);
const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");

function splitMarkdownRow(line) {
  const cells = [];
  let current = "";
  let escaped = false;
  const content = line.slice(1, -1);

  for (const char of content) {
    if (escaped) {
      current += char;
      escaped = false;
    } else if (char === "\\") {
      escaped = true;
    } else if (char === "|") {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  cells.push(current.trim());
  return cells;
}

function decodeCell(value) {
  return value
    .replace(/^`/, "")
    .replace(/`$/, "")
    .replaceAll("<br>", "\n")
    .replaceAll("\\|", "|")
    .trim();
}

function setByPath(target, dottedPath, value) {
  const parts = dottedPath.split(".");
  let cursor = target;
  for (const part of parts.slice(0, -1)) {
    if (!cursor[part] || typeof cursor[part] !== "object" || Array.isArray(cursor[part])) {
      throw new Error(`Missing object path for ${dottedPath}`);
    }
    cursor = cursor[part];
  }

  const last = parts.at(-1);
  if (!(last in cursor)) throw new Error(`Missing locale key: ${dottedPath}`);
  cursor[last] = value;
}

const review = await fs.readFile(reviewPath, "utf8");
const sectionLocale = await readJson(sectionPath);
const mainLocale = await readJson(localePath);
const sectionLeaves = flattenLeaves(sectionLocale);

const changes = [];
for (const line of review.split(/\r?\n/)) {
  if (!line.startsWith("| `")) continue;

  const cells = splitMarkdownRow(line);
  if (cells.length !== 3) continue;

  const key = decodeCell(cells[0]);
  const reviewedValue = decodeCell(cells[2]);
  const oldValue = sectionLeaves.get(key);
  if (oldValue === undefined) continue;

  if (String(oldValue) !== reviewedValue) {
    setByPath(sectionLocale, key, reviewedValue);
    setByPath(mainLocale, key, reviewedValue);
    changes.push({ key, oldValue, reviewedValue });
  }
}

await writeJson(sectionPath, sectionLocale);
await writeJson(localePath, mainLocale);

for (const change of changes) {
  console.log(`${change.key}: ${change.oldValue} -> ${change.reviewedValue}`);
}

console.log(`Applied ${changes.length} reviewed changes from ${reviewPath}`);
