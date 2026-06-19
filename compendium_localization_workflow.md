# 設定集本地化工作流程

本模組使用 Babele 在執行時翻譯 Daggerheart（Daggerheart）系統設定集（Compendium），不改寫 `D:\FVTT\Data\systems\daggerheart` 的原始 pack。

FVTT world 必須啟用 `Babele` 與 `libWrapper`。若只啟用本 localization module，UI 語系會套用，但設定集（Compendium）仍會顯示英文。

## 來源與輸出

| 路徑 | 用途 |
|---|---|
| `D:\FVTT\Data\systems\daggerheart\packs` | 原始 Foundry 系統設定集，只讀 |
| `source/compendium-source/*.json` | 抽取後的原文與草稿翻譯快照 |
| `source/compendium-review-prompts/*.md` | 人工審稿檔，依 pack 名稱順序審閱 |
| `module/compendium/zh-TW/*.json` | Babele runtime 翻譯檔 |
| `module/compendium/zh-TW/mapping.json` | Daggerheart 專用欄位 mapping |
| `module/scripts/babele-register.mjs` | 在 Foundry 啟動時註冊 Babele 翻譯 |

## 指令

```powershell
npm run prepare:compendium
npm run build
```

`prepare:compendium` 會複製設定集 pack 到 `.tmp/compendium-packs` 後讀取，並排除 LevelDB 的 `LOCK` 檔，避免碰觸原系統資料。

`npm run build` 是正式 build/install 流程，會重建 `dist\daggerheart-zh-tw` 並安裝到 `D:\FVTT\Data\modules\daggerheart-zh-tw`。`npm run build:dist` 只用於本地輸出檢查，不代表 FVTT Data 中的 add-on module 已更新。

## 審稿流程

1. 打開 `source/compendium-review-prompts/*.md`，依檔名順序審閱。
2. 修改 `Draft zh-TW` 區塊中的文字。
3. 回到 Codex，要求把該 review 檔套回 Babele JSON、術語表與風格指南。
4. 執行 `npm run prepare:compendium` 只會重新產生草稿；已人工審定的內容應先套回 source 或另行保留，避免被覆蓋。

## FVTT 內審流程

若 raw review 檔過於龐大，可以先把已翻譯內容合併進 module，再直接在 Foundry VTT 內 review：

```powershell
node scripts/apply-compendium-review.mjs 00-classes --dry-run
node scripts/apply-compendium-review.mjs 00-classes
node scripts/validate-compendium-json.mjs
npm run validate
npm run build
```

多個 pack 可依序套用；每次要交給 FVTT 內測時，最後一步都使用 `npm run build`，確保 `D:\FVTT\Data\modules\daggerheart-zh-tw` 已同步。已經由使用者確認的 pack 要記錄在 `compendium_translation_status.md`；尚未確認但已安裝供 FVTT review 的 pack，應標記為 staging，而不是 done。

## 狀態

目前產出的設定集翻譯是術語一致性預翻譯草稿。所有設定集 entry 都已建立 Babele translation entry，但長篇規則文字、Journal 頁面與風味描述仍需要逐檔審稿。
