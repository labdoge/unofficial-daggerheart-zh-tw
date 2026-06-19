# 模組設計筆記

## 設計決策

- 使用獨立 Foundry VTT 本地化模組，不直接修改上游 Foundryborne 匕首心（Daggerheart） 系統。
- 模組 id 與安裝資料夾固定為 `daggerheart-zh-tw`。
- 清單檔（Manifest）放在 `module/module.json`，build 時複製到模組根目錄。
- 完整語系檔維護在 `lang/zh-TW.json`。
- `refresh:locale` 以 `D:\FVTT\Data\systems\daggerheart\lang\en.json` 為基底，確保繁中檔包含全部 entry。
- `build` 預設同步到 `D:\FVTT\Data\modules\daggerheart-zh-tw`，供 Foundry 載入。

## Manifest 重點

- `id`: `daggerheart-zh-tw`
- `languages[0].lang`: `zh-TW`
- `languages[0].path`: `lang/zh-TW.json`
- `relationships.systems[0].id`: `daggerheart`
- 匕首心（Daggerheart） system verified version: `2.3.2`
- Foundry verified version: `14.363`

## 語系策略

- 所有 key 都保留，避免 Foundry 顯示裸 key。
- 未完成翻譯的值暫留英文。
- 已確認或本桌暫定的核心術語先套用 `../../../00_workspace_rules/terminology_zh_tw.md`。
- 後續翻譯時只改 `lang/zh-TW.json`；若上游更新，先執行 `npm run refresh:locale` 再處理差異。

## 已知限制

- 設定集（Compendium）資料不是單純語系 key，這個模組不會翻譯卡牌、職業、族裔等資料庫內容全文。
- 若系統有 hardcoded English strings，單純 localization module 無法覆蓋。
- `zh-TW` 是否會與其他模組慣用 `zh-tw` / `zh-Hant` 完全互通，需在 Foundry UI 中實測；本專案先使用現有檔名與台灣語系常見標記 `zh-TW`。
