import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const MODULE_ID = "daggerheart-zh-tw";
export const PROJECT_DIR = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
export const DEFAULT_SYSTEM_DIR = "D:\\FVTT\\Data\\systems\\daggerheart";
export const DEFAULT_MODULES_DIR = "D:\\FVTT\\Data\\modules";

export function resolveSystemDir() {
  return path.resolve(process.env.DAGGERHEART_SYSTEM_DIR || DEFAULT_SYSTEM_DIR);
}

export function resolveModulesDir() {
  return path.resolve(process.env.FOUNDRY_MODULES_DIR || DEFAULT_MODULES_DIR);
}

export async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

export async function writeJson(filePath, value) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function deepMerge(base, overlay) {
  const result = clone(base);
  for (const [key, value] of Object.entries(overlay)) {
    if (isPlainObject(value) && isPlainObject(result[key])) {
      result[key] = deepMerge(result[key], value);
    } else {
      result[key] = clone(value);
    }
  }
  return result;
}

export function flattenLeaves(value, prefix = "", out = new Map()) {
  if (isPlainObject(value)) {
    for (const [key, child] of Object.entries(value)) {
      flattenLeaves(child, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

export function filterPlaceholderKeys(value) {
  if (!isPlainObject(value)) return {};

  const blockedPrefixes = [
    "DAGGERHEART_TW_PLACEHOLDER",
    "SOURCE_CHECK_NEEDED",
    "REVIEW_NEEDED",
    "BLOCKED_NO_KEY"
  ];

  return Object.fromEntries(
    Object.entries(value).filter(([key]) => {
      return !blockedPrefixes.some((prefix) => key.startsWith(prefix));
    })
  );
}

export function pruneToReference(value, reference) {
  if (!isPlainObject(value) || !isPlainObject(reference)) return {};

  const pruned = {};
  for (const [key, child] of Object.entries(value)) {
    if (!(key in reference)) continue;

    if (isPlainObject(child) && isPlainObject(reference[key])) {
      pruned[key] = pruneToReference(child, reference[key]);
    } else {
      pruned[key] = clone(child);
    }
  }

  return pruned;
}

export function diffLeafKeys(reference, candidate) {
  const referenceKeys = flattenLeaves(reference);
  const candidateKeys = flattenLeaves(candidate);

  const missing = [];
  for (const key of referenceKeys.keys()) {
    if (!candidateKeys.has(key)) missing.push(key);
  }

  const extra = [];
  for (const key of candidateKeys.keys()) {
    if (!referenceKeys.has(key)) extra.push(key);
  }

  return { missing, extra, referenceCount: referenceKeys.size, candidateCount: candidateKeys.size };
}

export async function copyDir(source, target) {
  await fs.mkdir(target, { recursive: true });
  for (const entry of await fs.readdir(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      await copyDir(sourcePath, targetPath);
    } else if (entry.isFile()) {
      await fs.copyFile(sourcePath, targetPath);
    }
  }
}

export function ensureSafeModuleTarget(targetDir, modulesDir) {
  const resolvedTarget = path.resolve(targetDir);
  const resolvedModules = path.resolve(modulesDir);
  const relative = path.relative(resolvedModules, resolvedTarget);

  if (path.basename(resolvedTarget) !== MODULE_ID) {
    throw new Error(`Refusing to write outside the ${MODULE_ID} module folder: ${resolvedTarget}`);
  }

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to write outside Foundry modules directory: ${resolvedTarget}`);
  }
}

export const EXACT_TRANSLATIONS = new Map([
  ["Ability", "能力"],
  ["Abilities", "能力"],
  ["Action", "行動"],
  ["Actions", "行動"],
  ["Active", "啟用中"],
  ["Adversary", "敵手"],
  ["Adversaries", "敵手"],
  ["Advantage", "優勢"],
  ["Advantages", "優勢"],
  ["Age", "年齡"],
  ["Agility", "敏捷"],
  ["Amount", "數量"],
  ["Ancestry", "族裔"],
  ["Ancestries", "族裔"],
  ["Arcana", "奧祕"],
  ["Armor", "護甲"],
  ["Armor Effect", "護甲效果"],
  ["Armor Feature", "護甲特性"],
  ["Armor Interaction", "護甲互動"],
  ["Armor Slot", "護甲格"],
  ["Armor Slots", "護甲格"],
  ["Armors", "護甲"],
  ["Attack", "攻擊"],
  ["Attack Modifier", "攻擊調整值"],
  ["Attack Name", "攻擊名稱"],
  ["Affected Dispositions", "受影響陣營"],
  ["Advantage State", "優勢狀態"],
  ["Beastform", "荒野型態"],
  ["Blade", "鋒刃"],
  ["Blaze Of Glory", "榮光就義"],
  ["Blaze of Glory", "榮光就義"],
  ["Bone", "骸骨"],
  ["Bonus Amount", "加值數量"],
  ["Cancel", "取消"],
  ["Character", "角色"],
  ["Character Sheet", "角色表"],
  ["Character Spotlight", "角色聚焦"],
  ["Characters", "角色"],
  ["Class", "職業"],
  ["Class Feature", "職業特性"],
  ["Classes", "職業"],
  ["Clear Stress", "清除壓力"],
  ["Close", "靠近"],
  ["Coin", "錢幣"],
  ["Coins", "錢幣"],
  ["Codex", "典籍"],
  ["Community", "出身"],
  ["Communities", "出身"],
  ["Companion", "夥伴"],
  ["Concuss", "震盪"],
  ["Concussive", "震盪"],
  ["Condition", "狀態"],
  ["Consumable", "消耗品"],
  ["Consumables", "消耗品"],
  ["Consume on Success only", "僅成功時消耗"],
  ["Cost", "花費"],
  ["Countdown", "倒數"],
  ["Countdowns", "倒數"],
  ["Critical", "大成功"],
  ["Critical Threshold", "大成功門檻"],
  ["Custom Formula", "自訂公式"],
  ["Current", "目前"],
  ["Damage Ability", "傷害能力"],
  ["Damage", "傷害"],
  ["Damage Immunity", "傷害免疫"],
  ["Damage on Save", "反應成功時傷害"],
  ["Damage Reduction", "傷害減免"],
  ["Damage Resistance", "傷害抗性"],
  ["Damage Roll", "傷害擲骰"],
  ["Damage Thresholds", "傷害門檻"],
  ["Dead", "死亡"],
  ["Death Move", "死亡行動"],
  ["Default Ownership", "預設擁有權"],
  ["Description", "描述"],
  ["Dice Number", "骰數"],
  ["Dice Type", "骰子類型"],
  ["Direct Damage", "直接傷害"],
  ["Difficulty", "難度"],
  ["Disadvantage", "劣勢"],
  ["Display in chat", "在聊天中顯示"],
  ["Domain", "領域"],
  ["Domain Card", "領域卡"],
  ["Domain Cards", "領域卡"],
  ["Domains", "領域"],
  ["Downtime Action", "休整行動"],
  ["Edit", "編輯"],
  ["Effects", "效果"],
  ["Environment", "環境"],
  ["Environments", "環境"],
  ["Equipment", "裝備"],
  ["Evasion", "閃避"],
  ["Experience", "經歷"],
  ["Experiences", "經歷"],
  ["Far", "遙遠"],
  ["Fate Roll", "命運擲骰"],
  ["Fear", "恐懼"],
  ["Fear Die", "恐懼骰"],
  ["Fear Feature", "恐懼特性"],
  ["Feature", "特性"],
  ["Features", "特性"],
  ["Finesse", "靈巧"],
  ["Flat Multiplier", "固定倍率"],
  ["Formula", "公式"],
  ["Friendly", "友方"],
  ["Generic", "通用"],
  ["Gold", "金幣"],
  ["Grimoire", "魔典"],
  ["Group Action Roll", "團體行動擲骰"],
  ["Group Attack", "團體攻擊"],
  ["Group Roll", "團體擲骰"],
  ["Healing", "治療"],
  ["Healing Roll", "治療擲骰"],
  ["Hidden", "隱匿"],
  ["Hit Points", "生命點"],
  ["Hope", "希望"],
  ["Hope Die", "希望骰"],
  ["Hope Slot", "希望格"],
  ["Horde", "集群"],
  ["Immunity", "免疫"],
  ["Include Item Damage", "包含物品傷害"],
  ["Impulse", "趨向"],
  ["Impulses", "趨向"],
  ["Instinct", "本能"],
  ["Inventory", "物品欄"],
  ["Item", "物品"],
  ["Items", "物品"],
  ["Knowledge", "知識"],
  ["Level", "等級"],
  ["Loadout", "配置"],
  ["Loot", "戰利品"],
  ["Macro", "巨集"],
  ["Magical", "魔法"],
  ["Magical Damage", "魔法傷害"],
  ["Major", "重傷"],
  ["Major Damage", "重傷"],
  ["Major Threshold", "重傷門檻"],
  ["Mark", "標記"],
  ["Massive", "超額"],
  ["Massive Damage", "超額傷害"],
  ["Max", "最大"],
  ["Melee", "近接"],
  ["Minor", "輕傷"],
  ["Motives", "動機"],
  ["Multiplier", "倍率"],
  ["Name", "名稱"],
  ["No Partner", "未選擇夥伴"],
  ["None", "無"],
  ["Off", "關閉"],
  ["Off With Toggle", "關閉（可切換）"],
  ["On", "開啟"],
  ["On With Toggle", "開啟（可切換）"],
  ["Physical Damage", "物理傷害"],
  ["Physical", "物理"],
  ["Presence", "風度"],
  ["Primary Feature", "主要特性"],
  ["Primary Weapon", "主武器"],
  ["Proficiency", "熟練"],
  ["Pronouns", "代名詞"],
  ["Passive", "被動"],
  ["Rally", "激勵"],
  ["Rally Dice", "激勵骰"],
  ["Range", "距離"],
  ["Range Dependence", "距離依存"],
  ["Range Dependant", "依距離啟用"],
  ["Ranged", "射手"],
  ["Range & Target", "距離與目標"],
  ["Reaction Roll", "反應擲骰"],
  ["Recall Cost", "召回花費"],
  ["Reach", "觸及"],
  ["Resource", "資源"],
  ["Resources", "資源"],
  ["Restrained", "被縛"],
  ["Reroll Action", "重新擲行動"],
  ["Risk It All", "孤注一擲"],
  ["Roll", "擲骰"],
  ["Roll Damage", "擲傷害"],
  ["Scar", "傷痕"],
  ["Secondary Feature", "次要特性"],
  ["Secondary Weapon", "副武器"],
  ["Seraph", "神使"],
  ["Settings", "設定"],
  ["Severe", "致命"],
  ["Severe Damage", "致命傷"],
  ["Severe Threshold", "致命門檻"],
  ["Size Category", "尺寸分類"],
  ["Short Rest", "短休"],
  ["Spell", "法術"],
  ["Spellcast Roll", "施法擲骰"],
  ["Spotlight", "聚焦"],
  ["Social", "社交"],
  ["Slow", "遲緩"],
  ["Standard", "標準"],
  ["Stacking", "堆疊"],
  ["Story", "故事"],
  ["Strength", "力量"],
  ["Stress", "壓力"],
  ["Subclass", "副職業"],
  ["Subclasses", "副職業"],
  ["Start Countdown", "開始倒數"],
  ["Summon", "召喚"],
  ["Tag Team Roll", "聯手擲骰"],
  ["Target", "目標"],
  ["Targeted Resource", "目標資源"],
  ["Temporary", "暫時"],
  ["Tier", "位階"],
  ["Tiers", "位階"],
  ["Token Size", "指示物尺寸"],
  ["Trait", "屬性"],
  ["Trait Bonus", "屬性加值"],
  ["Trait Bonuses", "屬性加值"],
  ["Traits", "屬性"],
  ["Traversal", "涉險"],
  ["Transform", "變形"],
  ["Use default Item values", "使用預設物品值"],
  ["Vault", "寶庫"],
  ["Very Close", "非常靠近"],
  ["Very Far", "非常遙遠"],
  ["Depth", "深度"],
  ["Vulnerable", "脆弱"],
  ["Weapon", "武器"],
  ["Weapon Feature", "武器特性"],
  ["Weapons", "武器"]
]);

const ACCEPTED_TERM_REVISIONS = [
  [/Character's/g, "角色的"],
  [/character's/g, "角色的"],
  [/Character Spotlight/g, "角色聚焦"],
  [/Group Action Roll/g, "團體行動擲骰"],
  [/Group Attack/g, "團體攻擊"],
  [/Tag Team Roll/g, "聯手擲骰"],
  [/Damage Ability/g, "傷害能力"],
  [/Damage on Save/g, "反應成功時傷害"],
  [/Reaction Roll/g, "反應擲骰"],
  [/Spellcast Roll/g, "施法擲骰"],
  [/Damage Thresholds/g, "傷害門檻"],
  [/Damage Resistance/g, "傷害抗性"],
  [/Damage Immunity/g, "傷害免疫"],
  [/Damage Reduction/g, "傷害減免"],
  [/Damage Roll/g, "傷害擲骰"],
  [/Action Economy/g, "行動經濟"],
  [/Action Tokens/g, "行動指示物"],
  [/Action Token/g, "行動指示物"],
  [/Action Roll/g, "行動擲骰"],
  [/Token Size/g, "指示物尺寸"],
  [/\bTokens\b/g, "指示物"],
  [/\bToken\b/g, "指示物"],
  [/\btokens\b/g, "指示物"],
  [/\btoken\b/g, "指示物"],
  [/Compendium Browser/g, "設定集瀏覽器"],
  [/Compendiums/g, "設定集"],
  [/Compendium/g, "設定集"],
  [/compendiums/g, "設定集"],
  [/compendium/g, "設定集"],
  [/Potential Adversaries/g, "潛在敵手"],
  [/Affected Dispositions/g, "受影響陣營"],
  [/Armor Feature/g, "護甲特性"],
  [/Armor Interaction/g, "護甲互動"],
  [/Attack Modifier/g, "攻擊調整值"],
  [/Bonus Amount/g, "加值數量"],
  [/Clear Stress/g, "清除壓力"],
  [/Concussive/g, "震盪"],
  [/Concuss/g, "震盪"],
  [/Consume on Success only/g, "僅成功時消耗"],
  [/Critical Threshold/g, "大成功門檻"],
  [/Custom Formula/g, "自訂公式"],
  [/Default Ownership/g, "預設擁有權"],
  [/Dice Number/g, "骰數"],
  [/Dice Type/g, "骰子類型"],
  [/Display in chat/g, "在聊天中顯示"],
  [/Drop Summons Here/g, "將召喚拖放至此"],
  [/Drop Transform Here/g, "將變形拖放至此"],
  [/Flat Multiplier/g, "固定倍率"],
  [/Healing Roll/g, "治療擲骰"],
  [/Include Item Damage/g, "包含物品傷害"],
  [/Range Dependence/g, "距離依存"],
  [/Range Dependant/g, "依距離啟用"],
  [/Targeted Resource/g, "目標資源"],
  [/Trait Bonuses/g, "屬性加值"],
  [/Trait Bonus/g, "屬性加值"],
  [/Use default Item values/g, "使用預設物品值"],
  [/Weapon Feature/g, "武器特性"],
  [/Trait Modifiers/g, "屬性調整值"],
  [/Trait Modifier/g, "屬性調整值"],
  [/\bModifiers\b/g, "調整值"],
  [/\bModifier\b/g, "調整值"],
  [/Trait Roll/g, "屬性擲骰"],
  [/Fate Roll/g, "命運擲骰"],
  [/Group Roll/g, "團體擲骰"],
  [/Duality Dice/g, "雙相骰"],
  [/Duality Roll/g, "雙相擲骰"],
  [/Hope Slot/g, "希望格"],
  [/Hope Die/g, "希望骰"],
  [/Fear Die/g, "恐懼骰"],
  [/Fear Feature/g, "恐懼特性"],
  [/Know The Tide/g, "知曉浪潮"],
  [/Know the Tide/g, "知曉浪潮"],
  [/Critical Success/g, "大成功"],
  [/Advantage Die/g, "優勢骰"],
  [/Disadvantage Die/g, "劣勢骰"],
  [/Success with Hope/g, "希望成功"],
  [/Success with Fear/g, "恐懼成功"],
  [/Failure with Hope/g, "希望失敗"],
  [/Failure with Fear/g, "恐懼失敗"],
  [/Help an Ally/g, "幫助盟友"],
  [/Utilize an Experience/g, "運用經歷"],
  [/GM Move/g, "GM 行動"],
  [/Mixed Ancestry/g, "混合族裔"],
  [/Primary Ancestry/g, "主要族裔"],
  [/Secondary Ancestry/g, "次要族裔"],
  [/Class Feature/g, "職業特性"],
  [/Primary Feature/g, "主要特性"],
  [/Secondary Feature/g, "次要特性"],
  [/Domain Card/g, "領域卡"],
  [/Recall Cost/g, "召回花費"],
  [/Downtime Move/g, "休整行動"],
  [/Short Rest/g, "短休"],
  [/Long Rest/g, "長休"],
  [/Death Move/g, "死亡行動"],
  [/Avoid Death/g, "迴避死亡"],
  [/Risk It All/g, "孤注一擲"],
  [/Blaze Of Glory/g, "榮光就義"],
  [/Blaze of Glory/g, "榮光就義"],
  [/blaze of glory/g, "榮光就義"],
  [/Major Threshold/g, "重傷門檻"],
  [/Severe Threshold/g, "致命門檻"],
  [/Massive damage/g, "超額傷害"],
  [/Massive Damage/g, "超額傷害"],
  [/Physical Damage/g, "物理傷害"],
  [/Magical Damage/g, "魔法傷害"],
  [/Direct Damage/g, "直接傷害"],
  [/Minor Damage/g, "輕傷"],
  [/Major Damage/g, "重傷"],
  [/Severe Damage/g, "致命傷"],
  [/Armor Slot/g, "護甲格"],
  [/Armor Score/g, "護甲值"],
  [/Hit Points/g, "生命點"],
  [/Range & Target/g, "距離與目標"],
  [/Out of Range/g, "超出距離"],
  [/Within Range/g, "距離內"],
  [/Outside Range/g, "距離外"],
  [/Primary Weapon/g, "主武器"],
  [/Secondary Weapon/g, "副武器"],
  [/One-Handed/g, "單手"],
  [/Two-Handed/g, "雙手"],
  [/Rally Dice/g, "激勵骰"],
  [/Very Close/g, "非常靠近"],
  [/Very Far/g, "非常遙遠"],
  [/\bDaggerheart\b/g, "匕首心"],
  [/\bCharacter\b/g, "角色"],
  [/\bcharacter\b/g, "角色"],
  [/\bAncestries\b/g, "族裔"],
  [/\bAncestry\b/g, "族裔"],
  [/\bancestry\b/g, "族裔"],
  [/\bCommunity\b/g, "出身"],
  [/\bCommunities\b/g, "出身"],
  [/\bBeastforms\b/g, "荒野型態"],
  [/\bBeastform\b/g, "荒野型態"],
  [/\bbeastforms\b/g, "荒野型態"],
  [/\bbeastform\b/g, "荒野型態"],
  [/\bArcana\b/g, "奧祕"],
  [/\bBlade\b/g, "鋒刃"],
  [/\bCodex\b/g, "典籍"],
  [/\bGrace\b/g, "優雅"],
  [/\bMidnight\b/g, "午夜"],
  [/\bSage\b/g, "賢者"],
  [/\bSplendor\b/g, "輝耀"],
  [/\bValor\b/g, "英勇"],
  [/\bBard\b/g, "吟遊詩人"],
  [/\bDruid\b/g, "德魯伊"],
  [/\bGuardian\b/g, "守護者"],
  [/\bRanger\b/g, "遊俠"],
  [/\bRogue\b/g, "遊蕩者"],
  [/\bSorcerer\b/g, "術士"],
  [/\bWarrior\b/g, "戰士"],
  [/\bWizard\b/g, "法師"],
  [/\bClank\b/g, "發條人"],
  [/\bDrakona\b/g, "龍裔"],
  [/\bDwarf\b/g, "矮人"],
  [/\bElf\b/g, "精靈"],
  [/\bFaerie\b/g, "妖精"],
  [/\bFirbolg\b/g, "菲爾博格"],
  [/\bFungril\b/g, "蕈人"],
  [/\bGalapa\b/g, "龜族"],
  [/\bGiant\b/g, "巨人"],
  [/\bGoblin\b/g, "哥布林"],
  [/\bHalfling\b/g, "半身人"],
  [/\bHuman\b/g, "人類"],
  [/\bInfernis\b/g, "煉獄裔"],
  [/\bKatari\b/g, "貓族"],
  [/\bOrc\b/g, "獸人"],
  [/\bRibbet\b/g, "蛙族"],
  [/\bSimiah\b/g, "猿族"],
  [/\bHighborne\b/g, "高庭出身"],
  [/\bLoreborne\b/g, "學識出身"],
  [/\bOrderborne\b/g, "教團出身"],
  [/\bRidgeborne\b/g, "山脊出身"],
  [/\bSeaborne\b/g, "海洋出身"],
  [/\bSlyborne\b/g, "暗巷出身"],
  [/\bUnderborne\b/g, "地底出身"],
  [/\bWanderborne\b/g, "漂泊出身"],
  [/\bWildborne\b/g, "荒野出身"],
  [/\bBruisers\b/g, "鬥士"],
  [/\bBruiser\b/g, "鬥士"],
  [/\bLeader\b/g, "領袖"],
  [/\bMinion\b/g, "嘍囉"],
  [/\bSkulk\b/g, "潛伏者"],
  [/\bSolo\b/g, "獨行者"],
  [/\bSupport\b/g, "支援者"],
  [/\bRelentless\b/g, "無情"],
  [/\bSlow\b/g, "遲緩"],
  [/\bImpulse\b/g, "趨向"],
  [/\bImpulses\b/g, "趨向"],
  [/\bLoadout\b/g, "配置"],
  [/\bloadout\b/g, "配置"],
  [/\bMelee\b/g, "近接"],
  [/\bRanged\b/g, "射手"],
  [/\bRange\b/g, "距離"],
  [/\branges\b/g, "距離"],
  [/\brange\b/g, "距離"],
  [/\bRally\b/g, "激勵"],
  [/\bRestrained\b/g, "被縛"],
  [/\bSeraph\b/g, "神使"],
  [/\bHidden\b/g, "隱匿"],
  [/\bVulnerable\b/g, "脆弱"],
  [/\bUnconscious\b/g, "昏迷"],
  [/\bDead\b/g, "死亡"],
  [/\bCondition\b/g, "狀態"],
  [/\bImmunity\b/g, "免疫"],
  [/\bSpotlight\b/g, "聚焦"],
  [/\bspotlight\b/g, "聚焦"],
  [/\bSprint\b/g, "疾奔"],
  [/\bLeap\b/g, "跳躍"],
  [/\bManeuver\b/g, "機動"],
  [/\bLift\b/g, "舉起"],
  [/\bSmash\b/g, "粉碎"],
  [/\bGrapple\b/g, "擒抱"],
  [/\bControl\b/g, "控制"],
  [/\bHide\b/g, "潛藏"],
  [/\bTinker\b/g, "修補"],
  [/\bPerceive\b/g, "察覺"],
  [/\bSense\b/g, "感知"],
  [/\bNavigate\b/g, "導航"],
  [/\bCharm\b/g, "魅惑"],
  [/\bPerform\b/g, "表演"],
  [/\bDeceive\b/g, "欺瞞"],
  [/\bRecall\b/g, "召回"],
  [/\bAnalyze\b/g, "分析"],
  [/\bComprehend\b/g, "理解"],
  [/\bTiers\b/g, "位階"],
  [/\bTier ?([1-4])\b/g, "位階 $1"],
  [/\bTier\b/g, "位階"],
  [/\btiers\b/g, "位階"],
  [/\btier\b/g, "位階"],
  [/\bTraits\b/g, "屬性"],
  [/\bTrait\b/g, "屬性"],
  [/\btraits\b/g, "屬性"],
  [/\btrait\b/g, "屬性"],
  [/\bTraversal\b/g, "涉險"],
  [/\bSummon\b/g, "召喚"],
  [/\bTransform\b/g, "變形"],
  [/\bVault\b/g, "寶庫"],
  [/\bvault\b/g, "寶庫"],
  [/\bBone\b/g, "骸骨"],
  [/\bClose\b/g, "靠近"],
  [/\bDefeated\b/g, "敗北"],
  [/\bDifficulty\b/g, "難度"],
  [/\bAdvantage\b/g, "優勢"],
  [/\bDisadvantage\b/g, "劣勢"],
  [/\bExperience\b/g, "經歷"],
  [/\bBackground\b/g, "背景"],
  [/\bConnection\b/g, "連結"],
  [/\bConnections\b/g, "連結"],
  [/\bCharacteristic\b/g, "特徵"],
  [/\bCharacteristics\b/g, "特徵"],
  [/\bFeature\b/g, "特性"],
  [/\bFeatures\b/g, "特性"],
  [/\bLevel\b/g, "等級"],
  [/\bDowntime\b/g, "休整"],
  [/\bCompanion\b/g, "夥伴"],
  [/\bParty\b/g, "隊伍"],
  [/\bScar\b/g, "傷痕"],
  [/\bScars\b/g, "傷痕"],
  [/\bAgility\b/g, "敏捷"],
  [/\bStrength\b/g, "力量"],
  [/\bFinesse\b/g, "靈巧"],
  [/\bInstinct\b/g, "本能"],
  [/\bPresence\b/g, "風度"],
  [/\bKnowledge\b/g, "知識"],
  [/\bStress\b/g, "壓力"],
  [/\bstress\b/g, "壓力"],
  [/\bHope\b/g, "希望"],
  [/\bhope\b/g, "希望"],
  [/\bFaith\b/g, "信念"],
  [/\bfaith\b/g, "信念"],
  [/\bFear\b/g, "恐懼"],
  [/\bfear\b/g, "恐懼"],
  [/\bArmor\b/g, "護甲"],
  [/\bEvasion\b/g, "閃避"],
  [/\bProficiency\b/g, "熟練"],
  [/\bDamage\b/g, "傷害"],
  [/\bdamage\b/g, "傷害"],
  [/\bHealing\b/g, "治療"],
  [/\bMark\b/g, "標記"],
  [/\bClear\b/g, "清除"],
  [/\bSelf\b/g, "自身"],
  [/\bGrimoire\b/g, "魔典"],
  [/\bAbility\b/g, "能力"],
  [/\bSpell\b/g, "法術"],
  [/\bEnvironment\b/g, "環境"],
  [/\bExploration\b/g, "探索"],
  [/\bEvent\b/g, "事件"],
  [/\bSocial\b/g, "社交"],
  [/\bGold\b/g, "金幣"],
  [/\bCoin\b/g, "錢幣"],
  [/\bCoins\b/g, "錢幣"],
  [/\bHandful\b/g, "一把"],
  [/\bHandfuls\b/g, "一把"],
  [/\bBag\b/g, "一袋"],
  [/\bBags\b/g, "一袋"],
  [/\bChest\b/g, "一箱"],
  [/\bChests\b/g, "一箱"],
  [/\bWeapon\b/g, "武器"],
  [/\bBurden\b/g, "負重"],
  [/\bConsumable\b/g, "消耗品"],
  [/\bLoot\b/g, "戰利品"],
  [/\bFar\b/g, "遙遠"],
  [/\bFaun\b/g, "羊人"],
  [/血脈/g, "族裔"],
  [/骨骸/g, "骸骨"],
  [/聚光燈/g, "聚焦"],
  [/備戰區/g, "配置"],
  [/收藏區/g, "寶庫"],
  [/特質/g, "屬性"],
  [/鼓舞骰/g, "激勵骰"],
  [/階層/g, "位階"],
  [/野獸形態/g, "荒野型態"],
  [/榮耀燃盡/g, "榮光就義"],
  [/奔跑/g, "疾奔"],
  [/巨量傷害/g, "超額傷害"],
  [/距離範圍/g, "距離"],
  [/近戰距離/g, "近接"],
  [/非常近距離/g, "非常靠近"],
  [/非常遠距離/g, "非常遙遠"],
  [/近距離/g, "靠近"],
  [/遠距離/g, "遙遠"],
  [/秘典/g, "典籍"],
  [/熾天使/g, "神使"],
  [/羊蹄人/g, "羊人"],
  [/真菌人/g, "蕈人"],
  [/社群/g, "出身"],
  [/推力/g, "趨向"],
  [/遠程/g, "射手"],
  [/穿越/g, "涉險"],
  [/受束縛/g, "被縛"],
  [/被擊敗/g, "敗北"],
  [/信仰/g, "信念"],
  [/知潮/g, "知曉浪潮"],
  [/代幣/g, "指示物"],
  [/彙編包/g, "設定集"],
  [/重擊者/g, "鬥士"],
  [/震擊/g, "震盪"],
  [/-1 to 靈巧/g, "靈巧 -1"],
  [/-1 to 敏捷/g, "敏捷 -1"],
  [/-1 to 閃避/g, "閃避 -1"],
  [/清除 壓力/g, "清除壓力"],
  [/護甲 特性/g, "護甲特性"],
  [/武器 特性/g, "武器特性"],
  [/角色 聚焦/g, "角色聚焦"],
];

export function replaceAcceptedTermsInString(value) {
  const repairedPlaceholders = value
    .replace(/\{族裔\}/g, "{ancestry}")
    .replace(/\{距離\}/g, "{range}")
    .replace(/\{屬性\}/g, "{trait}")
    .replace(/\{位階\}/g, "{tier}");

  return repairedPlaceholders
    .split(/(\{[^}]+\})/)
    .map((part) => {
      if (part.startsWith("{") && part.endsWith("}")) return part;

      return ACCEPTED_TERM_REVISIONS.reduce((text, [pattern, replacement]) => {
        return text.replace(pattern, replacement);
      }, part);
    })
    .join("");
}

export function applyAcceptedTermRevisions(value) {
  if (typeof value === "string") return replaceAcceptedTermsInString(value);
  if (Array.isArray(value)) return value.map((item) => applyAcceptedTermRevisions(item));
  if (!isPlainObject(value)) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, applyAcceptedTermRevisions(child)])
  );
}

export function applyExactTranslations(value) {
  if (typeof value === "string") {
    return replaceAcceptedTermsInString(EXACT_TRANSLATIONS.get(value) || value);
  }
  if (Array.isArray(value)) return value.map((item) => applyExactTranslations(item));
  if (!isPlainObject(value)) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, applyExactTranslations(child)])
  );
}

export const SEEDED_TRANSLATIONS = {
  TYPES: {
    Item: {
      ancestry: "族裔",
      community: "出身",
      class: "職業",
      subclass: "副職業",
      feature: "特性",
      domainCard: "領域卡",
      consumable: "消耗品",
      loot: "戰利品",
      weapon: "武器",
      armor: "護甲",
      beastform: "荒野型態"
    },
    ActiveEffect: {
      base: "標準",
      beastform: "荒野型態",
      horde: "集群"
    },
    Actor: {
      character: "角色",
      companion: "夥伴",
      adversary: "敵手",
      environment: "環境",
      party: "隊伍"
    }
  },
  CONTROLS: {
    inFront: "置前"
  },
  SCENE: {
    TABS: {
      SHEET: {
        dh: "匕首心"
      }
    }
  },
  DAGGERHEART: {
    CharacterSheet: "角色卡",
    GENERAL: {
      Advantage: {
        full: "優勢",
        plural: "優勢",
        short: "優"
      },
      Adversary: {
        singular: "敵手",
        plural: "敵手"
      },
      DamageThresholds: {
        title: "傷害門檻",
        minor: "輕傷",
        major: "重傷",
        severe: "致命",
        majorThreshold: "重傷門檻",
        severeThreshold: "致命門檻",
        with: "{threshold}傷害門檻"
      },
      Disadvantage: {
        full: "劣勢",
        short: "劣"
      },
      Domain: {
        single: "領域",
        plural: "領域",
        arcana: { label: "奧祕" },
        blade: { label: "鋒刃" },
        bone: { label: "骸骨" },
        codex: { label: "典籍" },
        grace: { label: "優雅" },
        midnight: { label: "午夜" },
        sage: { label: "賢者" },
        splendor: { label: "輝耀" },
        valor: { label: "英勇" }
      },
      HitPoints: {
        single: "生命點",
        plural: "生命點",
        short: "HP"
      },
      hope: "希望",
      fear: "恐懼",
      stress: "壓力",
      evasion: "閃避",
      armorSlots: "護甲格",
      experience: {
        single: "經歷",
        plural: "經歷"
      }
    },
    SETTINGS: {
      Automation: {
        fear: {
          hint: "雙相擲骰結果為恐懼時，自動增加 GM 的恐懼池。"
        },
        FIELDS: {
          autoExpireActiveEffects: {
            label: "主動效果自動到期"
          },
          defeated: {
            characterDefault: {
              label: "角色敗北預設狀態"
            },
            adversaryDefault: {
              label: "敵手敗北預設狀態"
            },
            companionDefault: {
              label: "夥伴敗北預設狀態"
            }
          }
        }
      },
      Homebrew: {
        currency: {
          handfulName: "「一把」名稱",
          bagName: "「一袋」名稱",
          chestName: "「一箱」名稱"
        }
      }
    },
    ACTORS: {
      Character: {
        faith: "信念"
      }
    },
    CONFIG: {
      ArmorInteraction: {
        none: {
          label: "忽略護甲"
        },
        active: {
          label: "護甲啟用時生效"
        },
        inactive: {
          label: "護甲未啟用時生效"
        }
      },
      ArmorFeature: {
        burning: {
          name: "灼燒",
          actions: { burn: { name: "灼燒" } }
        },
        channeling: {
          name: "引導",
          effects: { channeling: { name: "引導" } }
        },
        difficult: {
          name: "艱難",
          effects: { difficult: { name: "艱難" } }
        },
        flexible: {
          name: "靈活",
          effects: { flexible: { name: "靈活" } }
        },
        fortified: {
          name: "強固",
          effects: { fortified: { name: "強固" } }
        },
        gilded: {
          name: "鍍金",
          effects: { gilded: { name: "鍍金" } }
        },
        heavy: {
          name: "沉重",
          effects: { heavy: { name: "沉重" } }
        },
        hopeful: {
          name: "懷抱希望",
          actions: { hope: { name: "希望" } }
        },
        impenetrable: {
          name: "堅不可摧",
          actions: { impenetrable: { name: "堅不可摧" } }
        },
        magical: {
          name: "魔法",
          effects: { magical: { name: "魔法" } }
        },
        painful: {
          name: "痛苦",
          actions: { pain: { name: "痛苦" } }
        },
        physical: {
          name: "物理",
          effects: { physical: { name: "物理" } }
        },
        quiet: {
          name: "寂靜",
          actions: { quiet: { name: "寂靜" } }
        },
        reinforced: {
          name: "強化",
          actions: { reinforce: { name: "強化" } },
          effects: { reinforced: { name: "強化" } }
        },
        resilient: {
          name: "韌性",
          actions: { resilient: { name: "韌性" } }
        },
        sharp: {
          name: "銳利",
          effects: { sharp: { name: "銳利" } }
        },
        shifting: {
          name: "移形",
          actions: { shift: { name: "移形" } }
        },
        timeslowing: {
          name: "緩時",
          actions: { slowTime: { name: "緩慢時間" } }
        },
        truthseeking: {
          name: "尋真",
          actions: { truthseeking: { name: "尋真" } }
        },
        veryHeavy: {
          name: "非常沉重",
          effects: { veryHeavy: { name: "非常沉重" } }
        },
        warded: {
          name: "護咒",
          effects: { warded: { name: "護咒" } }
        }
      },
      ActiveEffectDuration: {
        act: "下個聚焦",
        scene: "下個場景",
        shortRest: "下次休息",
        longRest: "下次長休",
        session: "下個遊戲階段"
      },
      AdversaryType: {
        bruiser: {
          label: "鬥士",
          description: "堅韌且攻擊強大的敵手。"
        },
        horde: {
          label: "集群",
          description: "集群代表一群協同行動的敵人。"
        },
        leader: {
          label: "領袖",
          description: "會指揮並召喚其他敵手的敵手。"
        },
        minion: {
          label: "嘍囉",
          description: "容易被解決、但數量一多就危險的基本敵人。"
        },
        ranged: {
          label: "射手",
          description: "從遠處攻擊的敵手。"
        },
        skulk: {
          label: "潛伏者",
          description: "會機動行動並利用機會伏擊對手的敵手。"
        },
        social: {
          label: "社交",
          description: "主要作為人際威脅或挑戰的敵手。"
        },
        solo: {
          label: "獨行者",
          description: "設計用來挑戰整支隊伍。"
        },
        standard: {
          label: "標準",
          description: "常規敵手。"
        },
        support: {
          label: "支援者",
          description: "會強化盟友及/或干擾對手的敵人。"
        }
      },
      AdversaryTypeCost: {
        minion: "每一組數量等同隊伍規模的嘍囉。",
        support: "每個社交或支援者敵手。",
        standard: "每個集群、射手、潛伏者或標準敵手。",
        leader: "每個領袖敵手。",
        bruiser: "每個鬥士敵手。",
        solo: "每個獨行者敵手。"
      },
      AdversaryTrait: {
        relentless: {
          name: "無情"
        },
        slow: {
          name: "遲緩"
        },
        minion: {
          name: "嘍囉",
          description: "PC 每對此敵手造成 X 傷害，也會使其攻擊距離內額外一個嘍囉標記 1 HP。"
        }
      },
      BPModifiers: {
        noToughies: {
          description: "如果你沒有包含任何鬥士、集群、領袖或獨行者"
        }
      },
      Burden: {
        oneHanded: "單手",
        twoHanded: "雙手"
      },
      DamageType: {
        physical: {
          name: "物理",
          abbreviation: "物"
        },
        magical: {
          name: "魔法",
          abbreviation: "魔"
        },
        direct: {
          name: "直接傷害",
          short: "直接",
          abbreviation: "直"
        }
      },
      DeathMoves: {
        avoidDeath: {
          description:
            "你的角色迴避死亡並面對後果。他們暫時陷入昏迷，接著你與 GM 一起描述局勢如何惡化。昏迷時，你的角色不能移動或行動，也不能成為攻擊目標。當盟友清除其 1 點或以上已標記生命點，或隊伍完成長休時，角色才會恢復意識。角色陷入昏迷後，擲你的希望骰。若結果小於或等於角色等級，他們獲得一道傷痕：永久劃掉一個希望格，並與 GM 一起決定它持續的敘事影響，以及可能的恢復方式。如果你劃掉最後一個希望格，角色旅程結束。"
        },
        riskItAll: {
          description:
            "擲你的雙相骰。若希望骰較高，你的角色站穩腳步，並清除等同希望骰數值的生命點或壓力（你可以依喜好將希望骰數值分配在生命點與壓力之間）。若恐懼骰較高，你的角色邁向死亡。若雙相骰結果相同，你的角色撐住並清除所有生命點與壓力。"
        },
        blazeOfGlory: {
          description:
            "你的角色擁抱死亡，以榮光就義收場。進行最後一次行動。此行動自動大成功（需 GM 同意），然後你穿越死亡帷幕。注意：當你的角色獲得榮光就義效果，任何雙相擲骰都會自動成為大成功。"
        }
      },
      HealingType: {
        hitPoints: {
          name: "生命點",
          abbreviation: "HP",
          inChatRoll: "傷害"
        },
        stress: {
          name: "壓力",
          abbreviation: "壓",
          inChatRoll: "壓力"
        },
        hope: {
          name: "希望",
          abbreviation: "希",
          inChatRoll: "希望"
        },
        armor: {
          name: "護甲格",
          abbreviation: "護",
          inChatRoll: "護甲格"
        },
        fear: {
          name: "恐懼",
          abbreviation: "懼",
          inChatRoll: "恐懼"
        }
      },
      Gold: {
        title: "金幣",
        coins: "錢幣",
        handfuls: "一把",
        bags: "一袋",
        chests: "一箱"
      },
      EnvironmentType: {
        exploration: {
          label: "探索"
        },
        social: {
          label: "社交"
        },
        traversal: {
          label: "涉險"
        },
        event: {
          label: "事件"
        }
      },
      ItemResourceType: {
        simple: "簡易",
        diceValue: "骰值",
        die: "骰"
      },
      Range: {
        self: {
          name: "自身",
          short: "自身"
        },
        melee: {
          name: "近接",
          short: "近接"
        },
        veryClose: {
          name: "非常靠近",
          short: "非常近"
        },
        close: {
          name: "靠近",
          short: "近"
        },
        far: {
          name: "遙遠",
          short: "遠"
        },
        veryFar: {
          name: "非常遙遠",
          short: "非常遠"
        }
      },
      RuleChoice: {
        on: "開啟",
        off: "關閉",
        onWithToggle: "開啟（可切換）",
        offWithToggle: "關閉（可切換）"
      },
      Traits: {
        agility: {
          name: "敏捷",
          short: "敏",
          verb: {
            sprint: "疾奔",
            leap: "跳躍",
            maneuver: "機動"
          }
        },
        strength: {
          name: "力量",
          short: "力",
          verb: {
            lift: "舉起",
            smash: "粉碎",
            grapple: "擒抱"
          }
        },
        finesse: {
          name: "靈巧",
          short: "巧",
          verb: {
            control: "控制",
            hide: "潛藏",
            tinker: "修補"
          }
        },
        instinct: {
          name: "本能",
          short: "能",
          verb: {
            perceive: "察覺",
            sense: "感知",
            navigate: "導航"
          }
        },
        presence: {
          name: "風度",
          short: "風",
          verb: {
            charm: "魅惑",
            perform: "表演",
            deceive: "欺瞞"
          }
        },
        knowledge: {
          name: "知識",
          short: "知",
          verb: {
            recall: "回想",
            analyze: "分析",
            comprehend: "理解"
          }
        }
      }
    },
    APPLICATIONS: {
      CompendiumBrowserSettings: {
        title: "啟用設定集",
        worldCompendiums: "世界設定集"
      },
      CountdownEdit: {
        defaultOwnershipTooltip: "玩家的預設倒數擁有權"
      },
      CharacterCreation: {
        tabs: {
          ancestry: "族裔",
          community: "出身",
          class: "職業",
          experience: "經歷",
          traits: "屬性",
          domainCards: "領域卡",
          equipment: "裝備",
          story: "故事"
        }
      },
      CombatTracker: {
        combatStarted: "啟用中",
        giveSpotlight: "給予聚焦",
        requestingSpotlight: "正在請求聚焦",
        requestSpotlight: "請求聚焦",
        openCountdowns: "倒數",
        adversaryCategories: {
          friendly: "友方",
          adversaries: "敵手"
        }
      }
    },
    UI: {
      ItemBrowser: {
        folders: {
          characters: "角色",
          adversaries: "敵手",
          ancestries: "族裔",
          equipment: "裝備",
          classes: "職業",
          subclasses: "副職業",
          domainCards: "領域卡",
          communities: "出身",
          environments: "環境",
          beastforms: "荒野型態",
          features: "特性",
          items: "物品",
          weapons: "武器",
          armors: "護甲",
          consumables: "消耗品",
          loots: "戰利品"
        }
      }
    }
  }
};
