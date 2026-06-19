# Locale Review Status

## Milestone

- First localization milestone: COMPLETE on 2026-05-19. All UI locale sections are ACCEPTED and synced to `lang/zh-TW.json`; the matching compendium localization milestone is recorded in `compendium_translation_status.md`.
- System update 2026-06-19: COMPLETE for Daggerheart system `2.3.2` / Foundry `14.363`. Added 6 new locale keys, removed 4 stale `RerollDialog` keys, and validated 1871/1871 entries.

審稿原則：每次只審一份 `source/locale-sections/*.json`。通過或修訂後，將決策寫回分卷檔、主 `lang/zh-TW.json`，必要時再同步 glossary / terminology。

| File | Status | Notes |
|---|---|---|
| `00-foundry-shell.json` | ACCEPTED | `TYPES.ActiveEffect.horde` 改為「集群」；其餘條目通過。 |
| `01-general-rules.json` | ACCEPTED | 已套用使用者直接編輯的 review prompt；新增 Token -> 指示物等 glossary 規則。 |
| `02-actors-items.json` | ACCEPTED | 已套用審稿修訂；`Faith` 改為「信念」。 |
| `03-applications-dialogs.json` | ACCEPTED | 已套用審稿修訂；所有 `Compendium` 脈絡採「設定集」。 |
| `04-ui-chat-notifications.json` | ACCEPTED | 已批次預翻譯聊天卡、通知、工具提示與側邊欄 UI；保留必要 HP/GM/PC/NPC 與 parser literal。 |
| `05-settings-homebrew.json` | ACCEPTED | 已套用審稿修訂；新增敗北預設狀態、主動效果自動到期、貨幣階級 label 引號等規則。 |
| `06-actions-effects.json` | ACCEPTED | 通過審稿；新增召喚/變形、距離依存、堆疊、受影響陣營等 action/effect 用語規則。 |
| `07-config-core-taxonomy.json` | ACCEPTED | 已套用審稿修訂；新增 Bruiser -> 鬥士、持續時間短 label、RuleChoice 開啟/關閉與死亡行動敘述規則。 |
| `08-config-weapon-features.json` | ACCEPTED | 已套用審稿修訂；Concussive / Concuss 改為「震盪」，並清理武器特性中的半翻譯數值格式。 |
| `09-config-armor-equipment.json` | ACCEPTED | 通過審稿；新增護甲互動、護甲特性名稱、負重、金幣階級與物品資源類型等 seed 規則。 |
| `10-config-adversary-environment.json` | ACCEPTED | 已套用審稿修訂；新增嘍囉 HP 標記句型，並固定敵手特質、敵手類型、BP 成本文字與環境分類。 |
