# Compendium Translation Status

本檔記錄 Daggerheart Foundry 系統設定集翻譯的抽取與草稿狀態。

- System source: `D:\FVTT\Data\systems\daggerheart`
- Runtime Babele directory: `module/compendium/zh-TW`
- Review prompts: `source/compendium-review-prompts`
- Source snapshots: `source/compendium-source`
- Documents: 975
- Embedded documents: 1031
- Drafted fields: 2703/5681

| Pack | Collection | Documents | Embedded | Drafted Fields |
|---|---|---:|---:|---:|
| classes | `daggerheart.classes` | 54 | 8 | 60/131 |
| subclasses | `daggerheart.subclasses` | 93 | 42 | 174/365 |
| domains | `daggerheart.domains` | 189 | 119 | 605/1081 |
| ancestries | `daggerheart.ancestries` | 54 | 14 | 98/171 |
| communities | `daggerheart.communities` | 18 | 6 | 23/47 |
| weapons | `daggerheart.weapons` | 204 | 76 | 414/692 |
| armors | `daggerheart.armors` | 34 | 21 | 59/94 |
| consumables | `daggerheart.consumables` | 60 | 28 | 126/283 |
| loot | `daggerheart.loot` | 60 | 16 | 40/173 |
| adversaries | `daggerheart.adversaries` | 129 | 432 | 830/2044 |
| environments | `daggerheart.environments` | 19 | 78 | 159/363 |
| journals | `daggerheart.journals` | 3 | 18 | 21/39 |
| rolltables | `daggerheart.rolltables` | 3 | 132 | 3/15 |
| beastforms | `daggerheart.beastforms` | 55 | 41 | 91/183 |

備註：目前是術語一致性預翻譯草稿，已涵蓋所有設定集 entry，長篇 Journal 與規則文字仍應逐檔審稿。

## Long-run checkpoint

- System update 2026-06-19: audited Daggerheart system `2.3.2` / Foundry `14.363` with `npm run audit:system`. All 14 system packs still match the reviewed Babele runtime coverage: no added or removed documents, no changed snapshot fields, and 0 missing runtime fields. Report: `upstream_system_update_audit.md`.
- Current milestone: First localization milestone complete
- Completed packs: `00-classes`, `01-subclasses`, `02-domains`, `03-ancestries`, `04-communities`, `05-weapons`, `06-armors`, `07-consumables`, `08-loot`, `09-adversaries`, `10-environments`, `11-journals`, `12-rolltables`, `13-beastforms`
- Milestone status: COMPLETE on 2026-05-19. UI locale is accepted; all 14 compendium packs are translated, merged, built, installed, and smoke-tested inside Foundry VTT with `Babele` and `libWrapper` active.
- User-confirmed baseline packs before FVTT direct review: `00-classes`, `01-subclasses`
- FVTT in-module milestone: all 14 review files have been applied to `source/compendium-source/*.json` and `module/compendium/zh-TW/*.json`, rebuilt into `dist/daggerheart-zh-tw`, and installed to `D:\FVTT\Data\modules\daggerheart-zh-tw`. The add-on module is now usable as the first milestone localization build.
- Last completed slice: all 14 packs merged for FVTT direct review on 2026-05-19. Aligned the user-visible journal mention of `Levelup Automation` with the locale label `升級自動化`. Added `babele` and `lib-wrapper` as required module dependencies. Fixed the Babele converter so embedded item descriptions on actor-based adversary features are applied to `system.description` instead of being left on an unused root `description` field. Latest gates passed: 15 compendium JSON files parsed; locale validate 1869/1869, missing 0, extra 0; `npm run build` installed successfully to `D:\FVTT\Data\modules\daggerheart-zh-tw`.
- Milestone closure note: first milestone closed on 2026-05-19 after FVTT direct review confirmed Babele-backed compendium localization was working. Verified that `Advanced Hand Crossbow`, `Hand Sling`, and `Legendary Hand Crossbow` have empty/missing English source descriptions, so their blank description tabs are expected.
- Next heading: FVTT polish / typo pass and targeted fixes to source/runtime/dist.
- Last successful commands:
  - PowerShell loop over `00-classes` through `13-beastforms`: `node scripts/apply-compendium-review.mjs XX-pack --dry-run`
  - PowerShell loop over `00-classes` through `13-beastforms`: `node scripts/apply-compendium-review.mjs XX-pack`
  - `node scripts/validate-compendium-json.mjs`
  - `npm run validate`
  - `npm run build`
  - `node scripts/apply-compendium-review.mjs 00-classes --dry-run`
  - `node scripts/apply-compendium-review.mjs 00-classes`
  - `node scripts/apply-compendium-review.mjs 01-subclasses --dry-run`
  - `node scripts/apply-compendium-review.mjs 01-subclasses`
  - `node scripts/apply-compendium-review.mjs 02-domains --dry-run`
  - `node scripts/apply-compendium-review.mjs 02-domains`
  - `node scripts/apply-compendium-review.mjs 03-ancestries --dry-run`
  - `node scripts/apply-compendium-review.mjs 03-ancestries`
  - `node scripts/apply-compendium-review.mjs 04-communities --dry-run`
  - `node scripts/apply-compendium-review.mjs 04-communities`
  - `node scripts/apply-compendium-review.mjs 05-weapons --dry-run`
  - `node scripts/apply-compendium-review.mjs 05-weapons`
  - `node scripts/apply-compendium-review.mjs 06-armors --dry-run`
  - `node scripts/apply-compendium-review.mjs 06-armors`
  - `node scripts/apply-compendium-review.mjs 07-consumables --dry-run`
  - `node scripts/apply-compendium-review.mjs 07-consumables`
  - `node scripts/apply-compendium-review.mjs 08-loot --dry-run`
  - `node scripts/apply-compendium-review.mjs 08-loot`
  - `node scripts/apply-compendium-review.mjs 09-adversaries --dry-run`
  - `node scripts/apply-compendium-review.mjs 09-adversaries`
  - `node scripts/apply-compendium-review.mjs 10-environments --dry-run`
  - `node scripts/apply-compendium-review.mjs 10-environments`
  - `node scripts/apply-compendium-review.mjs 11-journals --dry-run`
  - `node scripts/apply-compendium-review.mjs 11-journals`
  - `node scripts/apply-compendium-review.mjs 12-rolltables --dry-run`
  - `node scripts/apply-compendium-review.mjs 12-rolltables`
  - `node scripts/apply-compendium-review.mjs 13-beastforms --dry-run`
  - `node scripts/apply-compendium-review.mjs 13-beastforms`
  - `node scripts/apply-compendium-review.mjs 02-domains --dry-run`
  - `node scripts/apply-compendium-review.mjs 02-domains`
  - `node scripts/apply-compendium-review.mjs 00-classes --dry-run`
  - `node scripts/apply-compendium-review.mjs 00-classes`
  - `node scripts/apply-compendium-review.mjs 01-subclasses --dry-run`
  - `node scripts/apply-compendium-review.mjs 01-subclasses`
  - `node scripts/apply-compendium-review.mjs 11-journals --dry-run`
  - `node scripts/apply-compendium-review.mjs 11-journals`
  - `node scripts/apply-compendium-review.mjs 01-subclasses --dry-run`
  - `node scripts/apply-compendium-review.mjs 01-subclasses`
  - `node scripts/validate-compendium-json.mjs`
  - `npm run validate`
  - `npm run build:dist`
- New terminology decisions:
  - `Cloaked` -> `匿蹤`
  - `Focus` -> `專注目標` in Ranger's Focus context
  - `Unstoppable Die` -> `勢不可擋骰`
  - `Prayer Dice` -> `祈禱骰`
  - `Slayer Dice` -> `殺手骰`
  - `Charged` -> `充能`
  - `Channeling` -> `引導`
  - `Prioritize / Prioritized` -> `優先標記`
  - `Spellcast Trait` -> `施法屬性`
  - `Fear Pool` -> `恐懼池`
  - `Countdown` -> `倒數`
  - `Corroded` -> `腐蝕`
  - `Enraptured` -> `迷醉`
  - `Silenced` -> `沉默`
  - `Stunned` -> `暈眩`
  - `Horrified` -> `驚駭`
  - `Invisible` -> `隱形`
  - `Hidden` -> `隱匿`
  - `Spectral` -> `幽魂`
  - `*-Touched` domain cards -> `*眷顧`
  - Core ancestry names aligned to accepted terms: `Clank` -> `發條人`, `Firbolg` -> `菲爾博格`, `Galapa` -> `龜族`, `Ribbet` -> `蛙族`, `Simiah` -> `猿族`
  - `Mortal Realm` -> `凡俗界`
  - `Circles Below` -> `下方環界`
  - `Mystic Form` -> `秘法形態`
  - `Dread Visage` -> `恐怖面容`
  - Community feature names: `Dedicated` -> `奉行信條`, `Lightfoot` -> `輕足`, `Low-Light Living` -> `微光生活`, `Nomadic Pack` -> `遊牧背包`, `Well-Read` -> `博覽群書`
  - Core community names aligned to accepted terms: `Highborne` -> `高庭出身`, `Loreborne` -> `學識出身`, `Orderborne` -> `教團出身`, `Seaborne` -> `海洋出身`, `Slyborne` -> `暗巷出身`, `Wanderborne` -> `漂泊出身`
  - Weapon folders: `Combat Wheelchairs` -> `戰鬥輪椅`, `Magical Weapons` -> `魔法武器`, `Physical Weapons` -> `物理武器`, `Primary Weapons` -> `主武器`, `Secondary Weapons` -> `副武器`
  - Weapon upgrade prefixes: `Improved` -> `改良`, `Advanced` -> `進階`, `Legendary` -> `傳奇`
  - Weapon feature examples: `Reliable` -> `可靠`, `Powerful` -> `強力`, `Cumbersome` -> `笨重`, `Quick` -> `迅捷`, `Paired` -> `成對`, `Barrier` -> `屏障`, `Concuss` -> `震盪`, `Lifesteal` -> `生命汲取`, `Bend Time` -> `扭曲時間`
  - Armor base names: `Chainmail Armor` -> `鎖子甲`, `Full Plate Armor` -> `全身板甲`, `Gambeson Armor` -> `棉甲`, `Leather Armor` -> `皮甲`
  - Armor feature examples: `Very Heavy` -> `極重`, `Flexible` -> `柔韌`, `Warded` -> `護咒`, `Fortified` -> `強固`, `Resilient` -> `韌性`, `Shift` -> `移形`, `Truthseeking` -> `尋真`
  - Consumable tier names: `Minor` -> `低級`, `Major` -> `高級`, `Improved` -> `改良`
  - Consumable examples: `Attune Potion` -> `調諧藥水`, `Bolster Potion` -> `強健藥水`, `Arcane Shard` -> `奧術碎片`, `Grindletooth Venom` -> `磨牙毒液`, `Vial of Darksmoke` -> `暗煙小瓶`, `Wingsprout` -> `翼芽`
  - Loot examples: `Relic` -> `遺物`, `Arcane Prism` -> `奧術棱鏡`, `Hopekeeper Locket` -> `希望守護墜盒`, `Paragon’s Chain` -> `典範鎖鏈`, `Shard of Memory` -> `記憶碎片`, `Skeleton Key` -> `萬能鑰匙`, `Valorstone` -> `英勇石`
  - Adversary status/name examples: `Vulnerable` -> `脆弱`, `Poisoned` -> `中毒`, `Glowing` -> `發光`, `Entranced` -> `入迷`, `Ignited` -> `著火`, `Dizzied / Dizzy` -> `暈頭轉向`, `Enveloped` -> `被包覆`, `Dazed` -> `茫然`, `Chilled` -> `寒冷`, `Guilty` -> `有罪`, `Petrification Countdown` -> `石化倒數`, `Spitter Die` -> `噴吐骰`, `Gorgon` -> `蛇髮妖`, `Siren` -> `賽蓮`, `Flickerfly` -> `閃爍飛蟲`, `Treant` -> `樹人`, `Battle Box` -> `戰鬥魔方`, `Demon of Avarice` -> `貪婪惡魔`, `Demon of Despair` -> `絕望惡魔`, `Demon of Hubris` -> `傲慢惡魔`, `Demon of Jealousy` -> `嫉妒惡魔`, `Demon of Wrath` -> `憤怒惡魔`, `Handful of Gold` -> `把金幣`, `Greater Earth Elemental` -> `高等土元素`, `Greater Water Elemental` -> `高等水元素`, `Head Vampire` -> `首領吸血鬼`, `Hydra` -> `九頭蛇`, `Monarch` -> `君主`, `Vault Guardian` -> `寶庫守衛`, `Young Ice Dragon` -> `年輕冰龍`, `Weaponmaster` -> `武器大師`, `Spellblade` -> `魔劍士`, `Construct` -> `構裝體`, `Chaos Elemental` -> `混沌元素`, `Dire Wolf` -> `恐狼`, `Sunsear` -> `灼日`, `Fallen` -> `墮落`, `Hallowed` -> `聖化`, `High Seraph` -> `高階神使`
  - Environment names/features: `Progress Countdown` -> `進展倒數`, `Consequence Countdown` -> `後果倒數`, `Long-Term Countdown` -> `長期倒數`, `Hallows Above` -> `上方聖境`, `Usurper` -> `篡位者`, `Godslayer` -> `弒神者`, `Divine Siege` -> `神聖圍城`, `Pitched Battle` -> `會戰`, `Outpost Town` -> `前哨鎮`, `Raging River` -> `湍急河流`, `Society of the Broken Compass` -> `斷指南針協會`
  - GM guidance terms: `Battle Points` -> `戰鬥點數`, `Story Beat` -> `故事節拍`, `Campaign Frame` -> `戰役框架`, `Fate Roll` -> `命運擲骰`
  - Witherwild campaign frame: `Witherwild` -> `枯萎荒野`, `Fanewick` -> `法恩威克`, `Haven` -> `海文`, `Wicklings` -> `威克人`, `Faint Divinities` -> `幽微神祇`, `Serpent's Sickness` -> `蛇疫`, `Crimson Lady's Veil` -> `緋紅淑女面紗`, `Reaping Eye` -> `收割之眼`, `Sowing Eye` -> `播種之眼`, `Great Owl Nikta` -> `巨梟妮克塔`, `Shepherd of the Seasons` -> `季節牧者`, `Withered` -> `枯萎者`, `Wither Token` -> `枯萎指示物`, `Fanewraith` -> `法恩幽影`, `Kreil Dirn` -> `克雷爾・迪恩`, `Alula` -> `阿盧拉`
  - Rolltables: `Random Objectives` -> `隨機目標表`
  - User terminology update: `Rogue` -> `遊蕩者`; applied to class name, class feature names, subclass folder role, journals, source/runtime JSON, glossaries, and locale/compendium preparation scripts.
  - Project-level consistency update: `Subclass` -> `副職業`; cleared stale label/folder/script/style-guide uses of the previous wording.
  - Domain folders: `Level 1-10` -> `等級 1-10`
  - Beastforms: `Beastform Features` -> `荒野型態特性`, `Beastform Transformation` -> `荒野型態轉化`, `Withered` is reserved for campaign corruption as `枯萎者`; beastform `Fragile` uses `易傷` to avoid colliding with `Vulnerable` -> `脆弱`.
- Intentional English retained through final completion: `HP`, `PC`, `GM`, `NPC`, `SRD`, `Babele`, `FVTT`, `FoundryVTT`, dice notation such as `d4`, `d6`, `d8`, `d10`, `d12`, `d20`, roll formulas such as `[[/r d6]]`, placeholders such as `[n]` and `xdy`, Foundry inline syntax such as `@Template[...]`, `@Lookup[...]`, `tooltip` attributes, Babele mapping paths, protected acronyms, protected localization code paths such as `DAGGERHEART.CONFIG...`, Foundry UUID/compendium references, source titles such as `Daggerheart Core Rulebook`, license/product/module/team names, usernames, and URLs such as `www.daggerheart.com/downloads`.
