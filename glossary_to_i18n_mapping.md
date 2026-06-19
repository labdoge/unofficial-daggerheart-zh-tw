# Glossary to i18n Mapping

狀態：DRAFT；已取得本機 匕首心（Daggerheart） system 2.2.5 的實際 key。

用途：把專案術語表對應到 Foundryborne 匕首心（Daggerheart） i18n keys。完整語系檔位於 `lang/zh-TW.json`；本表只記錄核心術語與需要人工審查的 key。

| i18n Key | English Source Text | Traditional Chinese Translation | Glossary Term Used | Status | Notes |
|---|---|---|---|---|---|
| DAGGERHEART.CONFIG.HealingType.hope.name | Hope | 希望 | Hope / 希望 | DRAFT | Also appears in other resource labels; search before final review. |
| DAGGERHEART.CONFIG.HealingType.fear.name | Fear | 恐懼 | Fear / 恐懼 | DRAFT | GM resource context. |
| DAGGERHEART.CONFIG.HealingType.stress.name | Stress | 壓力 | Stress / 壓力 | DRAFT | Resource and healing type context. |
| DAGGERHEART.APPLICATIONS.CombatTracker.giveSpotlight | Give The Spotlight | 給予聚焦 | Spotlight / 聚焦 | REVIEW_AFTER_TESTING | Test combat tracker width. |
| DAGGERHEART.GENERAL.DamageThresholds.title | Damage Thresholds | 傷害門檻 | Damage Thresholds / 傷害門檻 | REVIEW_AFTER_TESTING | Compare 傷害門檻 vs 傷害閾值 if UI overflows. |
| DAGGERHEART.GENERAL.evasion | Evasion | 閃避 | Evasion / 閃避 | DRAFT | Confirm with table usage and UI width. |
| TYPES.Item.armor | Armor | 護甲 | Armor / 護甲 | DRAFT | Also appears as item type and resource. |
| DAGGERHEART.GENERAL.experience.single | Experience | 經歷 | Experience / 經歷 | NEEDS_CONTEXT | Confirm whether context is background, resource-like experience, or sheet section. |
| DAGGERHEART.GENERAL.armorSlots | Armor Slots | 護甲格 | Armor Slots / 護甲格 | REVIEW_AFTER_TESTING | Compare 護甲格 vs 護甲槽 in UI. |
| DAGGERHEART.GENERAL.Domain.single | Domain | 領域 | Domain / 領域 | NEEDS_CONTEXT | Domain names are partly i18n labels; card content remains 設定集（Compendium）scope. |
| TYPES.Item.class | Class | 職業 | Class / 職業 | NEEDS_CONTEXT | Check against 灰機 Wiki and actual player-facing use. |
| TYPES.Item.domainCard | Domain Card | 領域卡 | Card / 卡牌 | NEEDS_CONTEXT | Card names and descriptions are likely 設定集（Compendium）content. |

## Status Options

- TODO
- DRAFT
- VERIFIED
- NEEDS_CONTEXT
- BLOCKED_NO_KEY
- REVIEW_AFTER_TESTING

## Working Notes

- 只有實際從 Foundryborne 匕首心（Daggerheart） 系統找到的 key 才能列入本表。
- `VERIFIED` 必須表示已在本機 Foundry 世界中看到 UI 顯示正常。
- 若英文來源字串需要脈絡，例如名詞或動詞同形，先標記 `NEEDS_CONTEXT`。
- 若 UI 寬度需要短詞，先標記 `REVIEW_AFTER_TESTING`，再回頭更新術語表。
- 若灰機 Wiki 與本桌用語不同，記錄在 `../../../00_workspace_rules/terminology_zh_tw.md`。
