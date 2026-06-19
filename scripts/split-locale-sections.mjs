import path from "node:path";
import {
  PROJECT_DIR,
  deepMerge,
  flattenLeaves,
  readJson,
  writeJson
} from "./locale-utils.mjs";

const localePath = path.join(PROJECT_DIR, "lang", "zh-TW.json");
const sectionDir = path.join(PROJECT_DIR, "source", "locale-sections");

const CONFIG_ARMOR_EQUIPMENT = new Set([
  "ArmorFeature",
  "ArmorInteraction",
  "Burden",
  "Gold",
  "ItemResourceType"
]);

const CONFIG_ADVERSARY_ENVIRONMENT = new Set([
  "AdversaryTrait",
  "AdversaryType",
  "AdversaryTypeCost",
  "EnvironmentType"
]);

const CONFIG_EXCLUDED_FROM_CORE = new Set([
  "WeaponFeature",
  ...CONFIG_ARMOR_EQUIPMENT,
  ...CONFIG_ADVERSARY_ENVIRONMENT
]);

const SECTION_DEFINITIONS = [
  {
    file: "00-foundry-shell.json",
    title: "Foundry shell and document types",
    matches: (parts) => ["TYPES", "CONTROLS", "SCENE"].includes(parts[0])
  },
  {
    file: "01-general-rules.json",
    title: "Daggerheart general rules and shared labels",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "GENERAL"]) ||
      startsWith(parts, ["DAGGERHEART", "CLASS"]) ||
      startsWith(parts, ["DAGGERHEART", "ROLLTABLES"]) ||
      startsWith(parts, ["DAGGERHEART", "CharacterSheet"]) ||
      startsWith(parts, ["DAGGERHEART", "MACROS"])
  },
  {
    file: "02-actors-items.json",
    title: "Actor and item sheets",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "ACTORS"]) ||
      startsWith(parts, ["DAGGERHEART", "ITEMS"])
  },
  {
    file: "03-applications-dialogs.json",
    title: "Applications and dialogs",
    matches: (parts) => startsWith(parts, ["DAGGERHEART", "APPLICATIONS"])
  },
  {
    file: "04-ui-chat-notifications.json",
    title: "UI, chat, notifications, and tooltips",
    matches: (parts) => startsWith(parts, ["DAGGERHEART", "UI"])
  },
  {
    file: "05-settings-homebrew.json",
    title: "Settings, homebrew, and automation",
    matches: (parts) => startsWith(parts, ["DAGGERHEART", "SETTINGS"])
  },
  {
    file: "06-actions-effects.json",
    title: "Actions, effects, and active effects",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "ACTIONS"]) ||
      startsWith(parts, ["DAGGERHEART", "EFFECTS"]) ||
      startsWith(parts, ["DAGGERHEART", "ACTIVEEFFECT"])
  },
  {
    file: "07-config-core-taxonomy.json",
    title: "Core config taxonomy",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "CONFIG"]) && !CONFIG_EXCLUDED_FROM_CORE.has(parts[2])
  },
  {
    file: "08-config-weapon-features.json",
    title: "Weapon features",
    matches: (parts) => startsWith(parts, ["DAGGERHEART", "CONFIG", "WeaponFeature"])
  },
  {
    file: "09-config-armor-equipment.json",
    title: "Armor and equipment config",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "CONFIG"]) && CONFIG_ARMOR_EQUIPMENT.has(parts[2])
  },
  {
    file: "10-config-adversary-environment.json",
    title: "Adversary and environment config",
    matches: (parts) =>
      startsWith(parts, ["DAGGERHEART", "CONFIG"]) && CONFIG_ADVERSARY_ENVIRONMENT.has(parts[2])
  }
];

function startsWith(parts, prefix) {
  return prefix.every((part, index) => parts[index] === part);
}

function setByPath(target, parts, value) {
  let cursor = target;
  for (const part of parts.slice(0, -1)) {
    cursor[part] ??= {};
    cursor = cursor[part];
  }
  cursor[parts.at(-1)] = value;
}

function assertSameLocale(source, sections) {
  const merged = sections.reduce((accumulator, section) => deepMerge(accumulator, section.locale), {});
  const sourceLeaves = flattenLeaves(source);
  const mergedLeaves = flattenLeaves(merged);

  if (sourceLeaves.size !== mergedLeaves.size) {
    throw new Error(`Section split produced ${mergedLeaves.size} entries; expected ${sourceLeaves.size}.`);
  }

  for (const [key, value] of sourceLeaves) {
    if (!mergedLeaves.has(key)) throw new Error(`Section split missed key: ${key}`);
    const mergedValue = mergedLeaves.get(key);
    if (JSON.stringify(value) !== JSON.stringify(mergedValue)) {
      throw new Error(`Section split changed value for key: ${key}`);
    }
  }
}

const locale = await readJson(localePath);
const sectionState = SECTION_DEFINITIONS.map((definition) => ({
  ...definition,
  locale: {},
  count: 0
}));

for (const [key, value] of flattenLeaves(locale)) {
  const parts = key.split(".");
  const matchingSections = sectionState.filter((section) => section.matches(parts));

  if (matchingSections.length !== 1) {
    throw new Error(
      `Expected exactly one section for ${key}; found ${matchingSections.length}.`
    );
  }

  const [section] = matchingSections;
  setByPath(section.locale, parts, value);
  section.count += 1;
}

assertSameLocale(locale, sectionState);

for (const section of sectionState) {
  await writeJson(path.join(sectionDir, section.file), section.locale);
  console.log(`${section.file}: ${section.count} entries - ${section.title}`);
}

console.log(`Wrote ${sectionState.length} locale section files to ${sectionDir}`);
