import fs from "node:fs/promises";
import path from "node:path";
import {
  PROJECT_DIR,
  flattenLeaves,
  readJson,
  resolveSystemDir
} from "./locale-utils.mjs";

const sectionDir = path.join(PROJECT_DIR, "source", "locale-sections");
const reviewDir = path.join(PROJECT_DIR, "source", "locale-review-prompts");
const englishLocale = await readJson(path.join(resolveSystemDir(), "lang", "en.json"));

function getByPath(value, dottedPath) {
  return dottedPath.split(".").reduce((cursor, part) => cursor?.[part], value);
}

function md(value) {
  return String(value ?? "")
    .replaceAll("|", "\\|")
    .replaceAll("\r\n", "<br>")
    .replaceAll("\n", "<br>");
}

await fs.mkdir(reviewDir, { recursive: true });

const sectionFiles = (await fs.readdir(sectionDir))
  .filter((file) => file.endsWith(".json"))
  .sort();

for (const sectionFile of sectionFiles) {
  const sectionLocale = await readJson(path.join(sectionDir, sectionFile));
  const rows = [...flattenLeaves(sectionLocale)];
  const reviewPath = path.join(reviewDir, sectionFile.replace(/\.json$/, ".md"));
  const lines = [
    `# ${sectionFile}`,
    "",
    `Entries: ${rows.length}`,
    "",
    "Review response format:",
    "",
    "```text",
    `PASS ${sectionFile.slice(0, 2)}`,
    "```",
    "",
    "or:",
    "",
    "```text",
    "KEY: 新譯文",
    "KEY: 新譯文",
    "```",
    "",
    "| Key | English | Current zh-TW |",
    "|---|---|---|"
  ];

  for (const [key, value] of rows) {
    lines.push(`| \`${md(key)}\` | ${md(getByPath(englishLocale, key))} | ${md(value)} |`);
  }

  await fs.writeFile(reviewPath, `${lines.join("\n")}\n`, "utf8");
  console.log(`${path.basename(reviewPath)}: ${rows.length} entries`);
}

console.log(`Wrote locale review prompts to ${reviewDir}`);
