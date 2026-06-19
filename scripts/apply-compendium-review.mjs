import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REVIEW_DIR = path.join(PROJECT_DIR, "source", "compendium-review-prompts");
const SOURCE_DIR = path.join(PROJECT_DIR, "source", "compendium-source");
const RUNTIME_DIR = path.join(PROJECT_DIR, "module", "compendium", "zh-TW");

const SIMPLE_FIELDS = new Set(["description", "motivesAndTactics", "impulses", "notes", "attackName"]);
const NESTED_FIELDS = new Set([
  "actions",
  "experiences",
  "potentialAdversaries",
  "effects",
  "items",
  "pages",
  "results"
]);

function usage() {
  console.error("Usage: npm run apply:compendium-review -- <pack|NN-pack|daggerheart.pack> [--dry-run]");
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const packArg = args.find((arg) => arg !== "--dry-run");
if (!packArg) usage();

function normalizePackName(arg) {
  return arg
    .replace(/\\/gu, "/")
    .split("/")
    .pop()
    .replace(/\.md$/u, "")
    .replace(/^daggerheart\./u, "")
    .replace(/^\d{2}-/u, "");
}

async function findReviewFile(packName) {
  const files = await fs.readdir(REVIEW_DIR);
  const direct = files.find((file) => file === `${packName}.md` || file === `${packName}`);
  if (direct) return path.join(REVIEW_DIR, direct);

  const numbered = files.find((file) => file.endsWith(`-${packName}.md`));
  if (numbered) return path.join(REVIEW_DIR, numbered);

  throw new Error(`No compendium review file found for "${packName}".`);
}

function parseJsonFence(lines, start, context) {
  if (lines[start]?.trim() !== "```json") {
    throw new Error(`${context}: expected a \`\`\`json fence.`);
  }

  const body = [];
  let i = start + 1;
  for (; i < lines.length; i++) {
    if (lines[i].trim() === "```") break;
    body.push(lines[i]);
  }

  if (i >= lines.length) {
    throw new Error(`${context}: JSON fence is not closed.`);
  }

  try {
    return { value: JSON.parse(body.join("\n")), next: i + 1 };
  } catch (error) {
    throw new Error(`${context}: JSON parse failed: ${error.message}`);
  }
}

function trimBlankEdges(lines) {
  let start = 0;
  let end = lines.length;
  while (start < end && lines[start].trim() === "") start++;
  while (end > start && lines[end - 1].trim() === "") end--;
  return lines.slice(start, end);
}

function captureUntilHeading(lines, start) {
  const body = [];
  let i = start;
  for (; i < lines.length; i++) {
    if (/^#{3,4}\s/u.test(lines[i])) break;
    body.push(lines[i]);
  }
  return { value: trimBlankEdges(body).join("\n"), next: i };
}

function parseDraftBlock(lines, start, context) {
  let i = start;
  while (i < lines.length && lines[i].trim() === "") i++;
  if (lines[i]?.trim() === "```json") return parseJsonFence(lines, i, context);
  return captureUntilHeading(lines, i);
}

function parseReviewMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/gu, "\n").split("\n");
  const header = lines.find((line) => line.startsWith("# "));
  const headerMatch = header?.match(/^#\s+\d{2}\s+(daggerheart\.[\w-]+)$/u);
  if (!headerMatch) throw new Error("Review header must look like '# 00 daggerheart.classes'.");

  const review = {
    collection: headerMatch[1],
    folders: {},
    entries: {}
  };

  for (let i = 0; i < lines.length; i++) {
    if (lines[i] !== "## Folders") continue;
    for (i += 1; i < lines.length; i++) {
      if (lines[i].startsWith("## ")) break;
      const original = lines[i].match(/^- Original: (.*)$/u)?.[1];
      if (!original) continue;
      const draft = lines[i + 1]?.match(/^\s+Draft zh-TW: (.*)$/u)?.[1];
      if (typeof draft === "undefined") {
        throw new Error(`Folder "${original}" is missing a Draft zh-TW line.`);
      }
      review.folders[original] = draft;
      i += 1;
    }
    break;
  }

  for (let i = 0; i < lines.length; i++) {
    const entryHeading = lines[i].match(/^###\s+(.+)$/u);
    if (!entryHeading) continue;

    const entry = { fields: {}, nested: {} };
    i += 1;
    for (; i < lines.length; i++) {
      if (/^###\s+/u.test(lines[i])) {
        i -= 1;
        break;
      }

      const id = lines[i].match(/^- ID: `([^`]+)`$/u)?.[1];
      if (id) {
        entry.id = id;
        continue;
      }

      const draftName = lines[i].match(/^- Draft zh-TW name: (.*)$/u)?.[1];
      if (draftName) {
        entry.name = draftName;
        continue;
      }

      const subheading = lines[i].match(/^####\s+(.+)$/u)?.[1];
      if (!subheading) continue;

      if (SIMPLE_FIELDS.has(subheading)) {
        while (i < lines.length && lines[i].trim() !== "Draft zh-TW:") i++;
        if (i >= lines.length) throw new Error(`${entryHeading[1]} / ${subheading}: missing Draft zh-TW block.`);
        const captured = parseDraftBlock(lines, i + 1, `${entryHeading[1]} / ${subheading}`);
        entry.fields[subheading] = captured.value;
        i = captured.next - 1;
      } else if (NESTED_FIELDS.has(subheading)) {
        const captured = parseDraftBlock(lines, i + 1, `${entryHeading[1]} / ${subheading}`);
        entry.nested[subheading] = captured.value;
        i = captured.next - 1;
      } else {
        throw new Error(`${entryHeading[1]}: unknown section "${subheading}".`);
      }
    }

    if (!entry.id) throw new Error(`Entry "${entryHeading[1]}" is missing an ID line.`);
    review.entries[entry.id] = entry;
  }

  return review;
}

function ensureObject(value, context) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${context} must be an object.`);
  }
}

function setField(target, field, value) {
  if (typeof value === "undefined") return false;
  target[field] = value;
  return true;
}

function applyNestedField(sourceEntry, runtimeEntry, nestedKey, value, stats, context) {
  if (["actions", "experiences", "potentialAdversaries", "effects"].includes(nestedKey)) {
    ensureObject(value, context);
    sourceEntry.draft ??= {};
    sourceEntry.draft[nestedKey] = value;
    runtimeEntry[nestedKey] = value;
    stats.nestedMatched++;
    return;
  }

  if (nestedKey === "items" || nestedKey === "pages") {
    ensureObject(value, context);
    sourceEntry[nestedKey] ??= {};
    sourceEntry.draft ??= {};
    sourceEntry.draft[nestedKey] ??= {};
    runtimeEntry[nestedKey] ??= {};

    for (const [id, nestedEntry] of Object.entries(value)) {
      const draft = nestedEntry?.draft;
      if (!sourceEntry[nestedKey][id]) {
        stats.missing.push(`${context}: unknown ${nestedKey} id ${id}`);
        continue;
      }
      if (!draft || typeof draft !== "object" || Array.isArray(draft)) {
        stats.missing.push(`${context}: ${nestedKey} ${id} has no object draft`);
        continue;
      }
      sourceEntry[nestedKey][id].draft = draft;
      sourceEntry.draft[nestedKey][id] = draft;
      runtimeEntry[nestedKey][id] = draft;
      stats.nestedMatched++;
    }
    return;
  }

  if (nestedKey === "results") {
    ensureObject(value, context);
    sourceEntry.results ??= {};
    sourceEntry.draft ??= {};
    sourceEntry.draft.results ??= {};
    runtimeEntry.results ??= {};

    for (const [id, result] of Object.entries(value)) {
      if (!sourceEntry.results[id]) {
        stats.missing.push(`${context}: unknown results id ${id}`);
        continue;
      }
      if (!Object.hasOwn(result, "draft")) continue;
      sourceEntry.results[id].draft = result.draft;
      sourceEntry.draft.results[id] = result.draft;
      runtimeEntry.results[id] = result.draft;
      stats.nestedMatched++;
    }
    return;
  }

  throw new Error(`${context}: unsupported nested field ${nestedKey}.`);
}

function applyReview(review, source, runtime) {
  const stats = {
    foldersMatched: 0,
    entriesMatched: 0,
    fieldsMatched: 0,
    nestedMatched: 0,
    missing: []
  };

  if (!runtime.entries || !source.entries) {
    throw new Error("Both source and runtime JSON files must contain an entries object.");
  }

  for (const [original, draft] of Object.entries(review.folders)) {
    if (!source.folders || !Object.hasOwn(source.folders, original)) {
      stats.missing.push(`unknown folder "${original}" in source`);
      continue;
    }
    if (!runtime.folders || !Object.hasOwn(runtime.folders, original)) {
      stats.missing.push(`unknown folder "${original}" in runtime`);
      continue;
    }
    source.folders[original] = draft;
    runtime.folders[original] = draft;
    stats.foldersMatched++;
  }

  for (const [id, reviewEntry] of Object.entries(review.entries)) {
    const sourceEntry = source.entries[id];
    const runtimeEntry = runtime.entries[id];
    if (!sourceEntry || !runtimeEntry) {
      stats.missing.push(`unknown entry id ${id}`);
      continue;
    }

    sourceEntry.draft ??= {};
    if (setField(sourceEntry.draft, "name", reviewEntry.name)) {
      runtimeEntry.name = reviewEntry.name;
      stats.fieldsMatched++;
    }

    for (const [field, value] of Object.entries(reviewEntry.fields)) {
      sourceEntry.draft[field] = value;
      runtimeEntry[field] = value;
      stats.fieldsMatched++;
    }

    for (const [nestedKey, value] of Object.entries(reviewEntry.nested)) {
      applyNestedField(sourceEntry, runtimeEntry, nestedKey, value, stats, `${id} / ${nestedKey}`);
    }

    stats.entriesMatched++;
  }

  return stats;
}

async function main() {
  const packName = normalizePackName(packArg);
  const reviewPath = await findReviewFile(packName);
  const markdown = await fs.readFile(reviewPath, "utf8");
  const review = parseReviewMarkdown(markdown);
  const expectedCollection = `daggerheart.${packName}`;
  if (review.collection !== expectedCollection) {
    throw new Error(`Review collection ${review.collection} does not match requested ${expectedCollection}.`);
  }

  const sourcePath = path.join(SOURCE_DIR, `${review.collection}.json`);
  const runtimePath = path.join(RUNTIME_DIR, `${review.collection}.json`);
  const source = JSON.parse(await fs.readFile(sourcePath, "utf8"));
  const runtime = JSON.parse(await fs.readFile(runtimePath, "utf8"));
  const stats = applyReview(review, source, runtime);

  if (stats.missing.length) {
    throw new Error(`Review did not match existing JSON:\n- ${stats.missing.join("\n- ")}`);
  }

  if (!dryRun) {
    await fs.writeFile(sourcePath, `${JSON.stringify(source, null, 2)}\n`, "utf8");
    await fs.writeFile(runtimePath, `${JSON.stringify(runtime, null, 2)}\n`, "utf8");
  }

  console.log(JSON.stringify({
    dryRun,
    review: path.relative(PROJECT_DIR, reviewPath),
    source: path.relative(PROJECT_DIR, sourcePath),
    runtime: path.relative(PROJECT_DIR, runtimePath),
    ...stats,
    missing: stats.missing.length
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
