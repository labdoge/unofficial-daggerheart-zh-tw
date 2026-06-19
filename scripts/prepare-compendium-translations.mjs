import fs from "node:fs/promises";
import path from "node:path";
import { Level } from "level";
import {
  PROJECT_DIR,
  resolveSystemDir,
  readJson,
  writeJson
} from "./locale-utils.mjs";

const SYSTEM_DIR = resolveSystemDir();
const SYSTEM_ID = "daggerheart";
const TMP_ROOT = path.join(PROJECT_DIR, ".tmp", "compendium-packs");
const SOURCE_DIR = path.join(PROJECT_DIR, "source", "compendium-source");
const REVIEW_DIR = path.join(PROJECT_DIR, "source", "compendium-review-prompts");
const MODULE_COMPENDIUM_DIR = path.join(PROJECT_DIR, "module", "compendium", "zh-TW");
const STATUS_PATH = path.join(PROJECT_DIR, "compendium_translation_status.md");

const PACK_LABELS = new Map([
  ["classes", "職業"],
  ["subclasses", "副職業"],
  ["domains", "領域"],
  ["ancestries", "族裔"],
  ["communities", "出身"],
  ["weapons", "武器"],
  ["armors", "護甲"],
  ["consumables", "消耗品"],
  ["loot", "戰利品"],
  ["adversaries", "敵手"],
  ["environments", "環境"],
  ["journals", "日誌"],
  ["rolltables", "擲骰表"],
  ["beastforms", "荒野型態"]
]);

const EXACT_NAMES = new Map([
  ["Daggerheart SRD", "匕首心 SRD"],
  ["Character Options", "角色選項"],
  ["Items", "物品"],
  ["Ancestry Features", "族裔能力"],
  ["Community Features", "出身能力"],
  ["Class Features", "職業能力"],
  ["Subclass Features", "副職業特性"],
  ["Domain Cards", "領域卡"],
  ["Beastforms", "荒野型態"],
  ["Ancestry", "族裔"],
  ["Classes", "職業"],
  ["Subclasses", "副職業"],
  ["Domains", "領域"],
  ["Communities", "出身"],
  ["Weapons", "武器"],
  ["Armors", "護甲"],
  ["Consumables", "消耗品"],
  ["Loot", "戰利品"],
  ["Adversaries", "敵手"],
  ["Environments", "環境"],
  ["Journals", "日誌"],
  ["Rolltables", "擲骰表"],
  ["Bard", "吟遊詩人"],
  ["Druid", "德魯伊"],
  ["Guardian", "守護者"],
  ["Ranger", "遊俠"],
  ["Rogue", "遊蕩者"],
  ["Seraph", "神使"],
  ["Sorcerer", "術士"],
  ["Warrior", "戰士"],
  ["Wizard", "法師"],
  ["Clank", "機偶"],
  ["Drakona", "龍裔"],
  ["Dwarf", "矮人"],
  ["Elf", "精靈"],
  ["Faerie", "妖精"],
  ["Faun", "羊人"],
  ["Firbolg", "巨裔"],
  ["Fungril", "蕈人"],
  ["Galapa", "龜裔"],
  ["Giant", "巨人"],
  ["Goblin", "哥布林"],
  ["Halfling", "半身人"],
  ["Human", "人類"],
  ["Infernis", "煉獄裔"],
  ["Katari", "貓族"],
  ["Orc", "獸人"],
  ["Ribbet", "蛙人"],
  ["Simiah", "猿人"],
  ["Highborne", "高門出身"],
  ["Loreborne", "博識出身"],
  ["Orderborne", "秩序出身"],
  ["Ridgeborne", "山脊出身"],
  ["Seaborne", "海裔出身"],
  ["Slyborne", "狡黠出身"],
  ["Underborne", "地底出身"],
  ["Wanderborne", "流浪出身"],
  ["Wildborne", "荒野出身"],
  ["Arcana", "奧秘"],
  ["Blade", "利刃"],
  ["Bone", "骸骨"],
  ["Codex", "典籍"],
  ["Grace", "優雅"],
  ["Midnight", "午夜"],
  ["Sage", "賢者"],
  ["Splendor", "光輝"],
  ["Valor", "勇武"],
  ["Attack", "攻擊"],
  ["Mark Stress", "標記壓力"],
  ["Mark a Stress", "標記 1 點壓力"],
  ["Spend Fear", "消耗恐懼"],
  ["Spend a Fear", "消耗 1 點恐懼"],
  ["Know the Tide", "知曉浪潮"],
  ["Know The Tide", "知曉浪潮"],
  ["Horde", "集群"],
  ["Witherwild Campaign Frame", "枯萎荒野劇情框架"],
  ["Random Objectives", "隨機目標"],
  ["Random Scenes", "隨機場景"],
  ["Random Encounters", "隨機遭遇"]
]);

const NAME_PARTS = [
  [/\bAdvanced\b/g, "進階"],
  [/\bImproved\b/g, "強化"],
  [/\bMajor\b/g, "高級"],
  [/\bMinor\b/g, "低級"],
  [/\bRecipe\b/g, "配方"],
  [/\bPotion\b/g, "藥水"],
  [/\bControl\b/g, "控制"],
  [/\bStamina\b/g, "耐力"],
  [/\bHealth\b/g, "生命"],
  [/\bHope\b/g, "希望"],
  [/\bFear\b/g, "恐懼"],
  [/\bStress\b/g, "壓力"],
  [/\bArmor\b/g, "護甲"],
  [/\bWeapon\b/g, "武器"],
  [/\bSword\b/g, "劍"],
  [/\bAxe\b/g, "斧"],
  [/\bDagger\b/g, "匕首"],
  [/\bBow\b/g, "弓"],
  [/\bStaff\b/g, "法杖"],
  [/\bWand\b/g, "魔杖"],
  [/\bWhip\b/g, "長鞭"],
  [/\bShield\b/g, "盾"],
  [/\bLeather\b/g, "皮革"],
  [/\bChainmail\b/g, "鎖子甲"],
  [/\bPlate\b/g, "板甲"],
  [/\bSkeleton\b/g, "骷髏"],
  [/\bZombie\b/g, "殭屍"],
  [/\bDemon\b/g, "惡魔"],
  [/\bSpectral\b/g, "幽魂"],
  [/\bGiant\b/g, "巨人"],
  [/\bCult\b/g, "邪教"],
  [/\bAdept\b/g, "修習者"],
  [/\bArcher\b/g, "弓手"],
  [/\bWarrior\b/g, "戰士"],
  [/\bKnight\b/g, "騎士"],
  [/\bCaptain\b/g, "隊長"],
  [/\bBear\b/g, "熊"],
  [/\bRat\b/g, "鼠"],
  [/\bSnake\b/g, "蛇"],
  [/\bOgre\b/g, "食人魔"],
  [/\bPirate\b/g, "海盜"],
  [/\bBandit\b/g, "盜匪"],
  [/\bSniper\b/g, "狙擊手"],
  [/\bCastle\b/g, "城堡"],
  [/\bSiege\b/g, "圍城"],
  [/\bCampaign\b/g, "劇情"],
  [/\bFrame\b/g, "框架"]
];

const PHRASE_REPLACEMENTS = [
  [/\bmark a Stress\b/g, "標記 1 點壓力"],
  [/\bMark a Stress\b/g, "標記 1 點壓力"],
  [/\bclear a Stress\b/g, "清除 1 點壓力"],
  [/\bClear a Stress\b/g, "清除 1 點壓力"],
  [/\bClear Stress\b/g, "清除壓力"],
  [/\bGain 2 Hope\b/g, "獲得 2 點希望"],
  [/\bClear 2 Stress\b/g, "清除 2 點壓力"],
  [/\bClear 2 Hit Points\b/g, "清除 2 點 HP"],
  [/\bSpend a Fear\b/g, "消耗 1 點恐懼"],
  [/\bSpend Fear\b/g, "消耗恐懼"],
  [/\bAction Roll\b/g, "行動擲骰"],
  [/\bReaction Roll\b/g, "反應擲骰"],
  [/\bSpellcast Roll\b/g, "施法擲骰"],
  [/\bDamage Thresholds\b/g, "傷害閾值"],
  [/\bDamage Threshold\b/g, "傷害閾值"],
  [/\bArmor Slots\b/g, "護甲格"],
  [/\bArmor Slot\b/g, "護甲格"],
  [/\bDomain Cards\b/g, "領域卡"],
  [/\bDomain Card\b/g, "領域卡"],
  [/\bMassive Damage\b/g, "超額傷害"],
  [/\bMassive damage\b/g, "超額傷害"],
  [/\bVery Close\b/g, "非常靠近"],
  [/\bVery Far\b/g, "非常遙遠"],
  [/\bHit Points\b/g, "HP"],
  [/\bHit Point\b/g, "HP"]
];

const TEXT_REPLACEMENTS = [
  [/\bDaggerheart\b/g, "匕首心"],
  [/\bAncestry\b/g, "族裔"],
  [/\bAncestries\b/g, "族裔"],
  [/\bCommunity\b/g, "出身"],
  [/\bCommunities\b/g, "出身"],
  [/\bClass\b/g, "職業"],
  [/\bSubclass\b/g, "副職業"],
  [/\bDomain Card\b/g, "領域卡"],
  [/\bDomain Cards\b/g, "領域卡"],
  [/\bDomain\b/g, "領域"],
  [/\bFeature\b/g, "能力"],
  [/\bFeatures\b/g, "能力"],
  [/\bTrait\b/g, "屬性"],
  [/\bTraits\b/g, "屬性"],
  [/\bRally Dice\b/g, "激勵骰"],
  [/\bTier\b/g, "位階"],
  [/\bTiers\b/g, "位階"],
  [/\bBeastform\b/g, "荒野型態"],
  [/\bBeastforms\b/g, "荒野型態"],
  [/\bBlaze of Glory\b/g, "榮光就義"],
  [/\bMassive Damage\b/g, "超額傷害"],
  [/\bMassive damage\b/g, "超額傷害"],
  [/\bRange\b/g, "距離"],
  [/\bMelee\b/g, "近接"],
  [/\bVery Close\b/g, "非常靠近"],
  [/\bClose\b/g, "靠近"],
  [/\bVery Far\b/g, "非常遙遠"],
  [/\bFar\b/g, "遙遠"],
  [/\bCodex\b/g, "典籍"],
  [/\bSeraph\b/g, "神使"],
  [/\bFaun\b/g, "羊人"],
  [/\bFungril\b/g, "蕈人"],
  [/\bImpulse\b/g, "趨向"],
  [/\bImpulses\b/g, "趨向"],
  [/\bRanged\b/g, "射手"],
  [/\bTraversal\b/g, "涉險"],
  [/\bRestrained\b/g, "被縛"],
  [/\bDefeated\b/g, "敗北"],
  [/\bCompendium\b/g, "設定集"],
  [/\bCompendiums\b/g, "設定集"],
  [/\bToken\b/g, "指示物"],
  [/\bTokens\b/g, "指示物"],
  [/\bHope\b/g, "希望"],
  [/\bFear\b/g, "恐懼"],
  [/\bStress\b/g, "壓力"],
  [/\bHit Points\b/g, "HP"],
  [/\bHit Point\b/g, "HP"],
  [/\bArmor Slots\b/g, "護甲格"],
  [/\bArmor Slot\b/g, "護甲格"],
  [/\bArmor\b/g, "護甲"],
  [/\bEvasion\b/g, "閃避"],
  [/\bProficiency\b/g, "熟練"],
  [/\bDifficulty\b/g, "難度"],
  [/\bDamage Thresholds\b/g, "傷害閾值"],
  [/\bDamage Threshold\b/g, "傷害閾值"],
  [/\bDamage\b/g, "傷害"],
  [/\bMajor\b/g, "重度"],
  [/\bSevere\b/g, "嚴重"],
  [/\bMinor\b/g, "輕度"],
  [/\bAdversary\b/g, "敵手"],
  [/\bAdversaries\b/g, "敵手"],
  [/\bEnvironment\b/g, "環境"],
  [/\bEnvironments\b/g, "環境"],
  [/\bExperience\b/g, "經歷"],
  [/\bExperiences\b/g, "經歷"],
  [/\bAction Roll\b/g, "行動擲骰"],
  [/\bReaction Roll\b/g, "反應擲骰"],
  [/\bSpellcast Roll\b/g, "施法擲骰"],
  [/\broll\b/g, "擲骰"],
  [/\bRoll\b/g, "擲骰"],
  [/\badvantage\b/g, "優勢"],
  [/\bAdvantage\b/g, "優勢"],
  [/\bdisadvantage\b/g, "劣勢"],
  [/\bDisadvantage\b/g, "劣勢"],
  [/\bmark a Stress\b/g, "標記 1 點壓力"],
  [/\bMark a Stress\b/g, "標記 1 點壓力"],
  [/\bclear a Stress\b/g, "清除 1 點壓力"],
  [/\bClear a Stress\b/g, "清除 1 點壓力"],
  [/\bClear Stress\b/g, "清除壓力"],
  [/\bGain 2 Hope\b/g, "獲得 2 點希望"],
  [/\bClear 2 Stress\b/g, "清除 2 點壓力"],
  [/\bClear 2 Hit Points\b/g, "清除 2 點 HP"],
  [/\bSpend a Fear\b/g, "消耗 1 點恐懼"],
  [/\bSpend Fear\b/g, "消耗恐懼"],
  [/\bGM\b/g, "GM"],
  [/\bPC\b/g, "PC"],
  [/\bNPC\b/g, "NPC"],
  [/\bWitherwild\b/g, "枯萎荒野"],
  [/\bWithered\b/g, "枯萎化"]
];

function assertInsideProject(target) {
  const resolved = path.resolve(target);
  const relative = path.relative(PROJECT_DIR, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to write outside project: ${resolved}`);
  }
}

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function draftName(value) {
  if (!hasText(value)) return value;
  if (EXACT_NAMES.has(value)) return EXACT_NAMES.get(value);

  let out = value;
  for (const [pattern, replacement] of NAME_PARTS) {
    out = out.replace(pattern, replacement);
  }
  out = applyTextReplacements(out);
  return out;
}

function applyTextReplacements(value) {
  if (!hasText(value)) return value;
  const prepared = PHRASE_REPLACEMENTS.reduce((text, [pattern, replacement]) => {
    return text.replace(pattern, replacement);
  }, value);

  return prepared
    .split(/(@UUID\[[^\]]+\]\{[^}]+\}|\{[^}]+\}|<[^>]+>)/g)
    .map((part) => {
      if (!part || part.startsWith("<") || part.startsWith("{")) return part;
      if (part.startsWith("@UUID[")) return translateUuidLabel(part);
      return TEXT_REPLACEMENTS.reduce((text, [pattern, replacement]) => {
        return text.replace(pattern, replacement);
      }, part);
    })
    .join("");
}

function translateUuidLabel(value) {
  return value.replace(/(@UUID\[[^\]]+\]\{)([^}]+)(\})/g, (_, prefix, label, suffix) => {
    return `${prefix}${draftName(label)}${suffix}`;
  });
}

function translationChanged(original, translated) {
  return hasText(translated) && translated !== original;
}

function addStringField(target, field, original, mode = "text") {
  if (!hasText(original)) return false;
  const translated = mode === "name" ? draftName(original) : applyTextReplacements(original);
  target[field] = translated;
  return translationChanged(original, translated);
}

function actionTranslations(actions) {
  if (!actions || typeof actions !== "object") return { value: undefined, translated: 0 };
  const result = {};
  let translated = 0;
  for (const [id, action] of Object.entries(actions)) {
    const entry = {};
    if (addStringField(entry, "name", action.name, "name")) translated++;
    if (addStringField(entry, "description", action.description, "text")) translated++;
    if (Object.keys(entry).length) result[id] = entry;
  }
  return { value: Object.keys(result).length ? result : undefined, translated };
}

function keyedObjectTranslations(collection, fields) {
  if (!collection || typeof collection !== "object") return { value: undefined, translated: 0 };
  const result = {};
  let translated = 0;
  for (const [id, item] of Object.entries(collection)) {
    const entry = {};
    for (const field of fields) {
      if (addStringField(entry, field, item[field], field === "name" || field === "label" ? "name" : "text")) {
        translated++;
      }
    }
    if (Object.keys(entry).length) result[id] = entry;
  }
  return { value: Object.keys(result).length ? result : undefined, translated };
}

function effectTranslations(effects) {
  if (!Array.isArray(effects) || !effects.length) return { value: undefined, translated: 0 };
  const result = {};
  let translated = 0;
  for (const effect of effects) {
    const entry = {};
    if (addStringField(entry, "name", effect.name, "name")) translated++;
    if (addStringField(entry, "description", effect.description, "text")) translated++;
    if (Object.keys(entry).length) result[effect._id || effect.name] = entry;
  }
  return { value: Object.keys(result).length ? result : undefined, translated };
}

function entityTranslation(doc, options = {}) {
  const entry = {};
  const original = {};
  let translated = 0;
  let total = 0;

  const add = (field, source, mode = "text") => {
    if (!hasText(source)) return;
    total++;
    original[field] = source;
    if (addStringField(entry, field, source, mode)) translated++;
  };

  add("name", doc.name, "name");

  if (hasText(doc.system?.description)) add("description", doc.system.description, "text");
  else if (hasText(doc.description)) add("description", doc.description, "text");

  add("motivesAndTactics", doc.system?.motivesAndTactics, "text");
  add("impulses", doc.system?.impulses, "text");
  add("notes", doc.system?.notes, "text");
  add("attackName", doc.system?.attack?.name, "name");

  const actions = actionTranslations(doc.system?.actions);
  if (actions.value) {
    entry.actions = actions.value;
    translated += actions.translated;
    total += Object.values(actions.value).reduce((sum, action) => sum + Object.keys(action).length, 0);
  }

  const experiences = keyedObjectTranslations(doc.system?.experiences, ["name", "description"]);
  if (experiences.value) {
    entry.experiences = experiences.value;
    translated += experiences.translated;
    total += Object.values(experiences.value).reduce((sum, item) => sum + Object.keys(item).length, 0);
  }

  const potentialAdversaries = keyedObjectTranslations(doc.system?.potentialAdversaries, ["label"]);
  if (potentialAdversaries.value) {
    entry.potentialAdversaries = potentialAdversaries.value;
    translated += potentialAdversaries.translated;
    total += Object.values(potentialAdversaries.value).reduce((sum, item) => sum + Object.keys(item).length, 0);
  }

  const effects = effectTranslations(options.effects || doc.effects);
  if (effects.value) {
    entry.effects = effects.value;
    translated += effects.translated;
    total += Object.values(effects.value).reduce((sum, effect) => sum + Object.keys(effect).length, 0);
  }

  return { entry, original, stats: { total, translated } };
}

function pageTranslation(page) {
  const entry = {};
  const original = {};
  let translated = 0;
  let total = 0;

  if (hasText(page.name)) {
    total++;
    original.name = page.name;
    if (addStringField(entry, "name", page.name, "name")) translated++;
  }
  if (hasText(page.text?.content)) {
    total++;
    original.text = page.text.content;
    if (addStringField(entry, "text", page.text.content, "text")) translated++;
  }
  if (hasText(page.image?.caption)) {
    total++;
    original.caption = page.image.caption;
    if (addStringField(entry, "caption", page.image.caption, "text")) translated++;
  }

  return { entry, original, stats: { total, translated } };
}

function resultTranslation(result) {
  if (!hasText(result.description)) return { value: undefined, original: undefined, stats: { total: 0, translated: 0 } };
  const translated = applyTextReplacements(result.description);
  return {
    value: translated,
    original: result.description,
    stats: { total: 1, translated: translationChanged(result.description, translated) ? 1 : 0 }
  };
}

function emptyPackData(pack) {
  return {
    metadata: pack,
    folders: [],
    documents: new Map(),
    itemEffects: new Map(),
    actorItems: new Map(),
    actorEffects: new Map(),
    actorItemEffects: new Map(),
    journalPages: new Map(),
    tableResults: new Map()
  };
}

function pushNested(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
}

function sortedBySortThenName(values) {
  return [...values].sort((a, b) => {
    const sortA = Number.isFinite(a.sort) ? a.sort : 0;
    const sortB = Number.isFinite(b.sort) ? b.sort : 0;
    if (sortA !== sortB) return sortA - sortB;
    return String(a.name || a._id).localeCompare(String(b.name || b._id));
  });
}

async function copyPack(pack) {
  const sourcePath = path.join(SYSTEM_DIR, pack.path.replace(/\.db$/u, ""));
  const targetPath = path.join(TMP_ROOT, pack.name);
  assertInsideProject(targetPath);
  await fs.rm(targetPath, { recursive: true, force: true });
  await fs.mkdir(targetPath, { recursive: true });
  await fs.cp(sourcePath, targetPath, {
    recursive: true,
    filter: (source) => path.basename(source) !== "LOCK"
  });
  return targetPath;
}

async function readPack(pack) {
  const data = emptyPackData(pack);
  const targetPath = await copyPack(pack);
  const db = new Level(targetPath, { valueEncoding: "json" });

  for await (const [key, value] of db.iterator()) {
    const [, kind, rest] = key.split("!");
    if (!kind || !rest) continue;
    const ids = rest.split(".");

    if (kind === "folders") {
      data.folders.push(value);
    } else if (["items", "actors", "journal", "tables"].includes(kind)) {
      data.documents.set(value._id, value);
    } else if (kind === "items.effects") {
      pushNested(data.itemEffects, ids[0], value);
    } else if (kind === "actors.items") {
      pushNested(data.actorItems, ids[0], value);
    } else if (kind === "actors.effects") {
      pushNested(data.actorEffects, ids[0], value);
    } else if (kind === "actors.items.effects") {
      pushNested(data.actorItemEffects, `${ids[0]}.${ids[1]}`, value);
    } else if (kind === "journal.pages") {
      pushNested(data.journalPages, ids[0], value);
    } else if (kind === "tables.results") {
      pushNested(data.tableResults, ids[0], value);
    }
  }

  await db.close();
  return data;
}

function composePackTranslation(packData) {
  const pack = packData.metadata;
  const collection = `${SYSTEM_ID}.${pack.name}`;
  const label = PACK_LABELS.get(pack.name) || draftName(pack.label);
  const out = {
    label,
    mapping: pack.type === "JournalEntry" || pack.type === "RollTable" ? undefined : undefined,
    entries: {}
  };
  delete out.mapping;

  const review = {
    collection,
    label,
    type: pack.type,
    folders: {},
    entries: {}
  };

  const stats = {
    documents: 0,
    embeddedDocuments: 0,
    fields: 0,
    draftedFields: 0
  };

  for (const folder of sortedBySortThenName(packData.folders)) {
    if (hasText(folder.name)) {
      const translated = draftName(folder.name);
      out.folders ??= {};
      out.folders[folder.name] = translated;
      review.folders[folder.name] = translated;
    }
  }

  for (const doc of sortedBySortThenName(packData.documents.values())) {
    stats.documents++;
    const topEffects = packData.actorEffects.get(doc._id) || packData.itemEffects.get(doc._id) || doc.effects;
    if (Array.isArray(topEffects) && topEffects.length) stats.embeddedDocuments += topEffects.length;
    const translatedDoc = entityTranslation(doc, { effects: topEffects });
    stats.fields += translatedDoc.stats.total;
    stats.draftedFields += translatedDoc.stats.translated;

    const entry = translatedDoc.entry;
    const reviewEntry = {
      id: doc._id,
      original: translatedDoc.original,
      draft: entry
    };

    const actorItems = sortedBySortThenName(packData.actorItems.get(doc._id) || []);
    if (actorItems.length) {
      entry.items = {};
      reviewEntry.items = {};
      for (const item of actorItems) {
        stats.embeddedDocuments++;
        const itemEffects = packData.actorItemEffects.get(`${doc._id}.${item._id}`) || item.effects;
        const translatedItem = entityTranslation(item, { effects: itemEffects });
        stats.fields += translatedItem.stats.total;
        stats.draftedFields += translatedItem.stats.translated;
        entry.items[item._id] = translatedItem.entry;
        reviewEntry.items[item._id] = {
          id: item._id,
          original: translatedItem.original,
          draft: translatedItem.entry
        };
      }
    }

    const pages = sortedBySortThenName(packData.journalPages.get(doc._id) || []);
    if (pages.length) {
      entry.pages = {};
      reviewEntry.pages = {};
      for (const page of pages) {
        stats.embeddedDocuments++;
        const translatedPage = pageTranslation(page);
        stats.fields += translatedPage.stats.total;
        stats.draftedFields += translatedPage.stats.translated;
        entry.pages[page._id] = translatedPage.entry;
        reviewEntry.pages[page._id] = {
          id: page._id,
          original: translatedPage.original,
          draft: translatedPage.entry
        };
      }
    }

    const results = sortedBySortThenName(packData.tableResults.get(doc._id) || []);
    if (results.length) {
      entry.results = {};
      reviewEntry.results = {};
      for (const result of results) {
        stats.embeddedDocuments++;
        const translatedResult = resultTranslation(result);
        stats.fields += translatedResult.stats.total;
        stats.draftedFields += translatedResult.stats.translated;
        const key = result._id || `${result.range?.[0]}-${result.range?.[1]}`;
        if (translatedResult.value) entry.results[key] = translatedResult.value;
        reviewEntry.results[key] = {
          id: result._id,
          range: result.range,
          original: translatedResult.original,
          draft: translatedResult.value
        };
      }
    }

    out.entries[doc._id] = entry;
    review.entries[doc._id] = reviewEntry;
  }

  return { collection, translation: out, review, stats };
}

function renderValue(value) {
  if (typeof value === "undefined") return "";
  if (typeof value === "string") return value;
  return `\`\`\`json\n${JSON.stringify(value, null, 2)}\n\`\`\``;
}

function renderReviewMarkdown(packIndex, packResult) {
  const { collection, review, stats } = packResult;
  const lines = [
    `# ${String(packIndex).padStart(2, "0")} ${collection}`,
    "",
    `- Label: ${review.label}`,
    `- Type: ${review.type}`,
    `- Documents: ${stats.documents}`,
    `- Embedded documents: ${stats.embeddedDocuments}`,
    `- Drafted fields: ${stats.draftedFields}/${stats.fields}`,
    "",
    "> Review workflow: edit the Draft zh-TW values here, then ask Codex to apply this review file back into the Babele JSON and glossary/style guide.",
    ""
  ];

  if (Object.keys(review.folders).length) {
    lines.push("## Folders", "");
    for (const [original, draft] of Object.entries(review.folders)) {
      lines.push(`- Original: ${original}`);
      lines.push(`  Draft zh-TW: ${draft}`);
    }
    lines.push("");
  }

  lines.push("## Entries", "");
  for (const entry of Object.values(review.entries)) {
    lines.push(`### ${entry.original.name || entry.id}`);
    lines.push("");
    lines.push(`- ID: \`${entry.id}\``);
    lines.push(`- Original English name: ${entry.original.name || ""}`);
    lines.push(`- Draft zh-TW name: ${entry.draft.name || ""}`);

    for (const field of ["description", "motivesAndTactics", "impulses", "notes", "attackName"]) {
      if (entry.original[field] || entry.draft[field]) {
        lines.push("");
        lines.push(`#### ${field}`);
        lines.push("");
        lines.push("Original English:");
        lines.push(renderValue(entry.original[field]));
        lines.push("");
        lines.push("Draft zh-TW:");
        lines.push(renderValue(entry.draft[field]));
      }
    }

    for (const nestedKey of ["actions", "experiences", "potentialAdversaries", "effects", "items", "pages", "results"]) {
      if (!entry[nestedKey] && !entry.draft[nestedKey]) continue;
      lines.push("");
      lines.push(`#### ${nestedKey}`);
      lines.push("");
      lines.push(renderValue(entry[nestedKey] || entry.draft[nestedKey]));
    }
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

function buildMapping() {
  return {
    Item: {
      name: "name",
      description: "system.description",
      actions: {
        path: "system.actions",
        converter: "dhObjectTranslations"
      },
      attackName: "system.attack.name",
      effects: {
        path: "effects",
        converter: "dhArrayTranslations"
      }
    },
    Actor: {
      name: "name",
      description: "system.description",
      motivesAndTactics: "system.motivesAndTactics",
      impulses: "system.impulses",
      notes: "system.notes",
      attackName: "system.attack.name",
      experiences: {
        path: "system.experiences",
        converter: "dhObjectTranslations"
      },
      potentialAdversaries: {
        path: "system.potentialAdversaries",
        converter: "dhObjectTranslations"
      },
      items: {
        path: "items",
        converter: "dhItemTranslations"
      },
      effects: {
        path: "effects",
        converter: "dhArrayTranslations"
      },
      tokenName: {
        path: "prototypeToken.name",
        converter: "name"
      }
    },
    JournalEntry: {
      name: "name",
      pages: {
        path: "pages",
        converter: "pages"
      }
    },
    RollTable: {
      name: "name",
      description: "description",
      results: {
        path: "results",
        converter: "tableResults"
      }
    }
  };
}

async function main() {
  const system = await readJson(path.join(SYSTEM_DIR, "system.json"));
  const packs = system.packs.map((pack) => ({
    name: pack.name,
    label: pack.label,
    type: pack.type,
    path: pack.path
  }));

  for (const dir of [TMP_ROOT, SOURCE_DIR, REVIEW_DIR, MODULE_COMPENDIUM_DIR]) {
    assertInsideProject(dir);
  }

  await fs.rm(TMP_ROOT, { recursive: true, force: true });
  await fs.mkdir(TMP_ROOT, { recursive: true });
  await fs.rm(SOURCE_DIR, { recursive: true, force: true });
  await fs.rm(REVIEW_DIR, { recursive: true, force: true });
  await fs.rm(MODULE_COMPENDIUM_DIR, { recursive: true, force: true });
  await fs.mkdir(SOURCE_DIR, { recursive: true });
  await fs.mkdir(REVIEW_DIR, { recursive: true });
  await fs.mkdir(MODULE_COMPENDIUM_DIR, { recursive: true });

  const summary = [];
  let index = 0;
  for (const pack of packs) {
    const packData = await readPack(pack);
    const result = composePackTranslation(packData);
    const fileName = `${result.collection}.json`;
    await writeJson(path.join(MODULE_COMPENDIUM_DIR, fileName), result.translation);
    await writeJson(path.join(SOURCE_DIR, fileName), result.review);
    await fs.writeFile(
      path.join(REVIEW_DIR, `${String(index).padStart(2, "0")}-${pack.name}.md`),
      renderReviewMarkdown(index, result),
      "utf8"
    );
    summary.push({ pack: pack.name, collection: result.collection, ...result.stats });
    index++;
  }

  await writeJson(path.join(MODULE_COMPENDIUM_DIR, "mapping.json"), buildMapping());

  const totals = summary.reduce(
    (acc, row) => {
      acc.documents += row.documents;
      acc.embeddedDocuments += row.embeddedDocuments;
      acc.fields += row.fields;
      acc.draftedFields += row.draftedFields;
      return acc;
    },
    { documents: 0, embeddedDocuments: 0, fields: 0, draftedFields: 0 }
  );

  const statusLines = [
    "# Compendium Translation Status",
    "",
    "本檔記錄 Daggerheart Foundry 系統設定集翻譯的抽取與草稿狀態。",
    "",
    `- System source: \`${SYSTEM_DIR}\``,
    `- Runtime Babele directory: \`module/compendium/zh-TW\``,
    `- Review prompts: \`source/compendium-review-prompts\``,
    `- Source snapshots: \`source/compendium-source\``,
    `- Documents: ${totals.documents}`,
    `- Embedded documents: ${totals.embeddedDocuments}`,
    `- Drafted fields: ${totals.draftedFields}/${totals.fields}`,
    "",
    "| Pack | Collection | Documents | Embedded | Drafted Fields |",
    "|---|---|---:|---:|---:|",
    ...summary.map((row) => {
      return `| ${row.pack} | \`${row.collection}\` | ${row.documents} | ${row.embeddedDocuments} | ${row.draftedFields}/${row.fields} |`;
    }),
    "",
    "備註：目前是術語一致性預翻譯草稿，已涵蓋所有設定集 entry，長篇 Journal 與規則文字仍應逐檔審稿。"
  ];
  await fs.writeFile(STATUS_PATH, `${statusLines.join("\n")}\n`, "utf8");

  console.log(`Prepared ${summary.length} compendium translation files.`);
  console.log(`Documents: ${totals.documents}; embedded: ${totals.embeddedDocuments}`);
  console.log(`Drafted fields: ${totals.draftedFields}/${totals.fields}`);
}

await main();
