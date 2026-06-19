const MODULE_ID = "daggerheart-zh-tw";
const BABELE_DIR = "compendium/zh-TW";
const BABELE_LANG = "zh-TW";
let registered = false;

function mergeTranslatedFields(target, translation) {
  if (!target || !translation) return target;
  const translated = foundry.utils.deepClone(target);

  for (const field of ["name", "label"]) {
    if (typeof translation[field] === "string" && translation[field].length) translated[field] = translation[field];
  }

  if (typeof translation.description === "string" && translation.description.length) {
    if (translated.system && Object.hasOwn(translated.system, "description")) {
      translated.system.description = translation.description;
    } else {
      translated.description = translation.description;
    }
  }

  if (translation.actions && translated.system?.actions) {
    translated.system.actions = translateObjectCollection(translated.system.actions, translation.actions);
  }

  if (translation.effects && Array.isArray(translated.effects)) {
    translated.effects = translateArrayCollection(translated.effects, translation.effects);
  }

  return foundry.utils.mergeObject(target, translated, { inplace: false });
}

function translationFor(data, translations) {
  if (!data || !translations) return null;
  return translations[data._id] || translations[data.id] || translations[data.name] || null;
}

function translateObjectCollection(collection, translations) {
  if (!collection || !translations) return collection;
  const translated = foundry.utils.deepClone(collection);

  for (const [key, value] of Object.entries(translated)) {
    const entry = translations[key] || translationFor(value, translations);
    if (!entry) continue;

    for (const field of ["name", "label", "description"]) {
      if (typeof entry[field] === "string" && entry[field].length) {
        value[field] = entry[field];
      }
    }
  }

  return translated;
}

function translateArrayCollection(collection, translations) {
  if (!Array.isArray(collection) || !translations) return collection;
  return collection.map((item) => {
    const entry = translationFor(item, translations);
    return entry ? mergeTranslatedFields(item, entry) : item;
  });
}

function translateItemCollection(items, translations) {
  return translateArrayCollection(items, translations);
}

function registerWithBabele(babele) {
  if (!babele || registered) return;
  registered = true;

  babele.register({
    module: MODULE_ID,
    lang: BABELE_LANG,
    dir: BABELE_DIR
  });

  babele.registerConverters({
    dhObjectTranslations: (collection, translations) => translateObjectCollection(collection, translations),
    dhArrayTranslations: (collection, translations) => translateArrayCollection(collection, translations),
    dhItemTranslations: (items, translations) => translateItemCollection(items, translations)
  });

  console.log(`${MODULE_ID} | Registered Daggerheart compendium translations with Babele.`);
}

Hooks.once("babele.init", (babele) => registerWithBabele(babele));

Hooks.once("init", () => {
  if (game.babele) registerWithBabele(game.babele);
});

Hooks.once("ready", () => {
  if (!game.modules.get("babele")?.active) {
    ui.notifications?.warn(
      "匕首心繁體中文化：設定集翻譯需要啟用 Babele；目前只有 UI 語系會套用。"
    );
  } else if (!game.modules.get("lib-wrapper")?.active) {
    ui.notifications?.warn(
      "匕首心繁體中文化：Babele 需要啟用 libWrapper，設定集翻譯才會套用。"
    );
  }
});
