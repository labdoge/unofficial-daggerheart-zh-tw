import fs from "node:fs/promises";
import path from "node:path";
import { Level } from "level";
import {
  PROJECT_DIR,
  diffLeafKeys,
  flattenLeaves,
  readJson,
  resolveSystemDir,
  writeJson
} from "./locale-utils.mjs";

const SYSTEM_ID = "daggerheart";
const systemDir = resolveSystemDir();
const tmpRoot = path.join(PROJECT_DIR, ".tmp", "system-update-audit-packs");
const sourceDir = path.join(PROJECT_DIR, "source", "compendium-source");
const runtimeDir = path.join(PROJECT_DIR, "module", "compendium", "zh-TW");
const reportJsonPath = path.join(PROJECT_DIR, "upstream_system_update_audit.json");
const reportMarkdownPath = path.join(PROJECT_DIR, "upstream_system_update_audit.md");

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function sortedBySortThenName(values) {
  return [...values].sort((a, b) => {
    const sortA = Number.isFinite(a.sort) ? a.sort : 0;
    const sortB = Number.isFinite(b.sort) ? b.sort : 0;
    if (sortA !== sortB) return sortA - sortB;
    return String(a.name || a._id).localeCompare(String(b.name || b._id));
  });
}

function pushNested(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
}

async function copyPack(pack) {
  const sourcePath = path.join(systemDir, pack.path.replace(/\.db$/u, ""));
  const targetPath = path.join(tmpRoot, pack.name);

  await fs.rm(targetPath, { recursive: true, force: true });
  await fs.mkdir(targetPath, { recursive: true });
  await fs.cp(sourcePath, targetPath, {
    recursive: true,
    filter: (source) => path.basename(source) !== "LOCK"
  });

  return targetPath;
}

async function readPack(pack) {
  const data = {
    folders: [],
    documents: new Map(),
    itemEffects: new Map(),
    actorItems: new Map(),
    actorEffects: new Map(),
    actorItemEffects: new Map(),
    journalPages: new Map(),
    tableResults: new Map()
  };

  const targetPath = await copyPack(pack);
  const db = new Level(targetPath, { valueEncoding: "json" });

  for await (const [key, value] of db.iterator()) {
    const [, kind, rest] = key.split("!");
    if (!kind || !rest) continue;

    const ids = rest.split(".");
    if (kind === "folders") data.folders.push(value);
    else if (["items", "actors", "journal", "tables"].includes(kind)) data.documents.set(value._id, value);
    else if (kind === "items.effects") pushNested(data.itemEffects, ids[0], value);
    else if (kind === "actors.items") pushNested(data.actorItems, ids[0], value);
    else if (kind === "actors.effects") pushNested(data.actorEffects, ids[0], value);
    else if (kind === "actors.items.effects") pushNested(data.actorItemEffects, `${ids[0]}.${ids[1]}`, value);
    else if (kind === "journal.pages") pushNested(data.journalPages, ids[0], value);
    else if (kind === "tables.results") pushNested(data.tableResults, ids[0], value);
  }

  await db.close();
  return data;
}

function entityOriginal(doc, effects) {
  const entry = { original: {} };

  if (hasText(doc.name)) entry.original.name = doc.name;
  if (hasText(doc.system?.description)) entry.original.description = doc.system.description;
  else if (hasText(doc.description)) entry.original.description = doc.description;
  if (hasText(doc.system?.motivesAndTactics)) entry.original.motivesAndTactics = doc.system.motivesAndTactics;
  if (hasText(doc.system?.impulses)) entry.original.impulses = doc.system.impulses;
  if (hasText(doc.system?.notes)) entry.original.notes = doc.system.notes;
  if (hasText(doc.system?.attack?.name)) entry.original.attackName = doc.system.attack.name;

  addKeyedOriginals(entry, "actions", doc.system?.actions, ["name", "description"]);
  addKeyedOriginals(entry, "experiences", doc.system?.experiences, ["name", "description"]);
  addKeyedOriginals(entry, "potentialAdversaries", doc.system?.potentialAdversaries, ["label"]);
  addEffectOriginals(entry, effects);

  return entry;
}

function addKeyedOriginals(entry, key, collection, fields) {
  if (!collection || typeof collection !== "object") return;

  for (const [id, item] of Object.entries(collection)) {
    const original = {};
    for (const field of fields) {
      if (hasText(item[field])) original[field] = item[field];
    }
    if (Object.keys(original).length) {
      entry[key] ??= {};
      entry[key][id] = { original };
    }
  }
}

function addEffectOriginals(entry, effects) {
  if (!Array.isArray(effects)) return;

  for (const effect of effects) {
    const original = {};
    if (hasText(effect.name)) original.name = effect.name;
    if (hasText(effect.description)) original.description = effect.description;
    if (Object.keys(original).length) {
      entry.effects ??= {};
      entry.effects[effect._id || effect.name] = { original };
    }
  }
}

function pageOriginal(page) {
  const original = {};
  if (hasText(page.name)) original.name = page.name;
  if (hasText(page.text?.content)) original.text = page.text.content;
  if (hasText(page.image?.caption)) original.caption = page.image.caption;
  return { original };
}

function resultOriginal(result) {
  const original = {};
  if (hasText(result.description)) original.description = result.description;
  return { original, range: result.range };
}

function composeOriginalSnapshot(packData) {
  const entries = {};
  const folders = {};

  for (const folder of sortedBySortThenName(packData.folders)) {
    if (hasText(folder.name)) folders[folder.name] = folder.name;
  }

  for (const doc of sortedBySortThenName(packData.documents.values())) {
    const topEffects = packData.actorEffects.get(doc._id) || packData.itemEffects.get(doc._id) || doc.effects;
    const entry = entityOriginal(doc, topEffects);

    const actorItems = sortedBySortThenName(packData.actorItems.get(doc._id) || []);
    if (actorItems.length) {
      entry.items = {};
      for (const item of actorItems) {
        const itemEffects = packData.actorItemEffects.get(`${doc._id}.${item._id}`) || item.effects;
        entry.items[item._id] = entityOriginal(item, itemEffects);
      }
    }

    const pages = sortedBySortThenName(packData.journalPages.get(doc._id) || []);
    if (pages.length) {
      entry.pages = {};
      for (const page of pages) entry.pages[page._id] = pageOriginal(page);
    }

    const results = sortedBySortThenName(packData.tableResults.get(doc._id) || []);
    if (results.length) {
      entry.results = {};
      for (const result of results) {
        const key = result._id || `${result.range?.[0]}-${result.range?.[1]}`;
        entry.results[key] = resultOriginal(result);
      }
    }

    entries[doc._id] = entry;
  }

  return { folders, entries };
}

function flattenOriginalFields(snapshot) {
  const out = {};
  for (const [entryId, entry] of Object.entries(snapshot.entries || {})) {
    flattenOriginalGroup(out, `entries.${entryId}`, entry);
  }
  return out;
}

function flattenRequiredRuntimeFields(snapshot) {
  const out = {};
  for (const [entryId, entry] of Object.entries(snapshot.entries || {})) {
    flattenRequiredRuntimeGroup(out, `entries.${entryId}`, entry);
  }
  return out;
}

function flattenOriginalGroup(out, prefix, group) {
  for (const [key, value] of Object.entries(group.original || {})) {
    out[`${prefix}.original.${key}`] = value;
  }

  for (const collectionKey of ["actions", "experiences", "potentialAdversaries", "effects", "pages", "results"]) {
    for (const [id, child] of Object.entries(group[collectionKey] || {})) {
      for (const [key, value] of Object.entries(child.original || {})) {
        out[`${prefix}.${collectionKey}.${id}.original.${key}`] = value;
      }
    }
  }

  for (const [itemId, item] of Object.entries(group.items || {})) {
    flattenOriginalGroup(out, `${prefix}.items.${itemId}`, item);
  }
}

function flattenRequiredRuntimeGroup(out, prefix, group) {
  for (const key of Object.keys(group.original || {})) {
    out[`${prefix}.${key}`] = true;
  }

  for (const collectionKey of ["actions", "experiences", "potentialAdversaries", "effects", "pages"]) {
    for (const [id, child] of Object.entries(group[collectionKey] || {})) {
      for (const key of Object.keys(child.original || {})) {
        out[`${prefix}.${collectionKey}.${id}.${key}`] = true;
      }
    }
  }

  for (const [id, child] of Object.entries(group.results || {})) {
    if (Object.hasOwn(child.original || {}, "description")) out[`${prefix}.results.${id}`] = true;
  }

  for (const [itemId, item] of Object.entries(group.items || {})) {
    flattenRequiredRuntimeGroup(out, `${prefix}.items.${itemId}`, item);
  }
}

function flattenRuntimeTranslationFields(runtime) {
  const out = {};
  for (const [entryId, entry] of Object.entries(runtime.entries || {})) {
    flattenRuntimeTranslationGroup(out, `entries.${entryId}`, entry);
  }
  return out;
}

function flattenRuntimeTranslationGroup(out, prefix, group) {
  if (!group || typeof group !== "object") return;

  for (const key of ["name", "description", "motivesAndTactics", "impulses", "notes", "attackName"]) {
    if (hasText(group[key])) out[`${prefix}.${key}`] = group[key];
  }

  for (const collectionKey of ["actions", "experiences", "potentialAdversaries", "effects", "pages"]) {
    for (const [id, child] of Object.entries(group[collectionKey] || {})) {
      for (const key of ["name", "label", "description", "text", "caption"]) {
        if (hasText(child?.[key])) out[`${prefix}.${collectionKey}.${id}.${key}`] = child[key];
      }
    }
  }

  for (const [id, value] of Object.entries(group.results || {})) {
    if (hasText(value)) out[`${prefix}.results.${id}`] = value;
  }

  for (const [itemId, item] of Object.entries(group.items || {})) {
    flattenRuntimeTranslationGroup(out, `${prefix}.items.${itemId}`, item);
  }
}

function summarizeChangedFields(changedFields, oldLeaves, liveLeaves) {
  return changedFields.slice(0, 20).map((key) => ({
    key,
    old: String(oldLeaves[key]).slice(0, 180),
    live: String(liveLeaves[key]).slice(0, 180)
  }));
}

function sampleNames(ids, entries) {
  return ids.slice(0, 20).map((id) => entries[id]?.original?.name || id);
}

async function optionalJson(filePath, fallback) {
  try {
    return await readJson(filePath);
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

function renderMarkdown(report) {
  const lines = [
    "# Upstream System Update Audit",
    "",
    `- System source: \`${report.systemDir}\``,
    `- System version: \`${report.systemVersion}\``,
    `- System Foundry verified: \`${report.systemVerified}\``,
    `- Locale reference entries: ${report.locale.referenceCount}`,
    `- Locale zh-TW entries: ${report.locale.candidateCount}`,
    `- Locale missing entries: ${report.locale.missing.length}`,
    `- Locale extra entries: ${report.locale.extra.length}`,
    "",
    "## Locale Missing",
    ""
  ];

  if (report.locale.missing.length) {
    for (const row of report.locale.missing) {
      lines.push(`- \`${row.key}\`: ${row.value}`);
    }
  } else {
    lines.push("- None");
  }

  lines.push("", "## Compendium Summary", "");
  lines.push("| Pack | Live Docs | Snapshot Docs | Runtime Entries | Added Docs | Removed Docs | Changed Snapshot Fields | Missing Runtime Fields |");
  lines.push("|---|---:|---:|---:|---:|---:|---:|---:|");
  for (const row of report.packs) {
    lines.push(
      `| ${row.pack} | ${row.docsLive} | ${row.docsSnapshot} | ${row.runtimeEntries} | ${row.addedDocs.length} | ${row.removedDocs.length} | ${row.changedFields.length} | ${row.missingRuntimeFields.length} |`
    );
  }

  for (const row of report.packs.filter((pack) => {
    return pack.addedDocs.length || pack.removedDocs.length || pack.changedFields.length || pack.missingRuntimeFields.length;
  })) {
    lines.push("", `## ${row.pack}`, "");
    if (row.addedDocNames.length) lines.push(`- Added docs: ${row.addedDocNames.join(", ")}`);
    if (row.removedDocNames.length) lines.push(`- Removed docs: ${row.removedDocNames.join(", ")}`);
    if (row.missingRuntimeFields.length) {
      lines.push(`- Missing runtime fields: ${row.missingRuntimeFields.slice(0, 30).map((key) => `\`${key}\``).join(", ")}`);
    }
    if (row.sampleChangedFields.length) {
      lines.push("- Changed field samples:");
      for (const sample of row.sampleChangedFields) {
        lines.push(`  - \`${sample.key}\``);
        lines.push(`    - Old: ${sample.old}`);
        lines.push(`    - New: ${sample.live}`);
      }
    }
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  await fs.rm(tmpRoot, { recursive: true, force: true });
  await fs.mkdir(tmpRoot, { recursive: true });

  const system = await readJson(path.join(systemDir, "system.json"));
  const englishLocale = await readJson(path.join(systemDir, "lang", "en.json"));
  const zhLocale = await readJson(path.join(PROJECT_DIR, "lang", "zh-TW.json"));
  const localeDiff = diffLeafKeys(englishLocale, zhLocale);
  const englishLeaves = flattenLeaves(englishLocale);

  const report = {
    systemDir,
    systemVersion: system.version,
    systemVerified: system.compatibility?.verified,
    locale: {
      referenceCount: localeDiff.referenceCount,
      candidateCount: localeDiff.candidateCount,
      missing: localeDiff.missing.map((key) => ({ key, value: englishLeaves.get(key) })),
      extra: localeDiff.extra
    },
    packs: []
  };

  for (const pack of system.packs) {
    const live = composeOriginalSnapshot(await readPack(pack));
    const fileName = `${SYSTEM_ID}.${pack.name}.json`;
    const snapshot = await optionalJson(path.join(sourceDir, fileName), { entries: {} });
    const runtime = await optionalJson(path.join(runtimeDir, fileName), { entries: {} });

    const liveLeaves = flattenOriginalFields(live);
    const snapshotLeaves = flattenOriginalFields(snapshot);
    const requiredRuntimeLeaves = flattenRequiredRuntimeFields(live);
    const runtimeLeaves = flattenRuntimeTranslationFields(runtime);
    const liveDocIds = Object.keys(live.entries || {});
    const snapshotDocIds = Object.keys(snapshot.entries || {});
    const addedDocs = liveDocIds.filter((id) => !snapshotDocIds.includes(id));
    const removedDocs = snapshotDocIds.filter((id) => !liveDocIds.includes(id));
    const missingRuntimeFields = Object.keys(requiredRuntimeLeaves).filter((key) => !(key in runtimeLeaves));
    const changedFields = Object.keys(liveLeaves).filter((key) => {
      return key in snapshotLeaves && String(liveLeaves[key]) !== String(snapshotLeaves[key]);
    });

    report.packs.push({
      pack: pack.name,
      collection: `${SYSTEM_ID}.${pack.name}`,
      type: pack.type,
      docsLive: liveDocIds.length,
      docsSnapshot: snapshotDocIds.length,
      runtimeEntries: Object.keys(runtime.entries || {}).length,
      addedDocs,
      removedDocs,
      addedDocNames: sampleNames(addedDocs, live.entries),
      removedDocNames: sampleNames(removedDocs, snapshot.entries || {}),
      changedFields,
      missingRuntimeFields,
      sampleChangedFields: summarizeChangedFields(changedFields, snapshotLeaves, liveLeaves)
    });
  }

  await writeJson(reportJsonPath, report);
  await fs.writeFile(reportMarkdownPath, renderMarkdown(report), "utf8");

  console.log(`System version: ${report.systemVersion}`);
  console.log(`Locale missing: ${report.locale.missing.length}; extra: ${report.locale.extra.length}`);
  console.log(`Wrote ${reportJsonPath}`);
  console.log(`Wrote ${reportMarkdownPath}`);
}

await main();
