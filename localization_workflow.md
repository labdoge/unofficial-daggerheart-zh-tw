# Localization Workflow

狀態：已建立可建置本機模組流程。  
目標：維護 匕首心（Daggerheart） 繁體中文（Traditional Chinese）UI localization module。

## 1. 更新上游基底

當 `D:\FVTT\Data\systems\daggerheart` 更新後，先執行：

```powershell
npm run refresh:locale
npm run validate
```

`refresh:locale` 會：

- 讀取 `D:\FVTT\Data\systems\daggerheart\lang\en.json`。
- 移除舊 placeholder key。
- 保留既有人工翻譯。
- 補齊上游新增 entry。
- 移除已不存在於上游英文檔的 entry。
- 套用一批專案術語表中的基礎翻譯。

## 2. 翻譯工作

主要工作檔：

```text
lang/zh-TW.json
```

規則：

- 只翻譯 value，不更動 key。
- 保留 `{name}`、`{actor}`、`{threshold}` 等格式化變數。
- UI 短詞優先參考 `translation_style_guide.md`。
- 匕首心（Daggerheart） 核心術語優先參考 `../../../00_workspace_rules/terminology_zh_tw.md`。
- 遊戲層級重大術語先參考 `daggerheart_game_glossary_zh_tw.md`，等使用者確認後再批次套入 locale。
- 未查證的術語先留英文或使用既有暫定詞，不要在大型批次中創造新譯名。

## 3. 驗證

```powershell
npm run validate
```

驗證項目：

- `zh-TW.json` leaf entry 數量必須覆蓋上游 `en.json`。
- 不得遺漏任何上游 key。
- installable locale 不得含 `SOURCE_CHECK_NEEDED`、`REVIEW_NEEDED`、`BLOCKED_NO_KEY` 或 placeholder namespace。

## 4. 建置與安裝

只產生專案內 dist：

```powershell
npm run build:dist
```

產生 dist 並同步到本機 Foundry modules：

```powershell
npm run build
```

預設安裝路徑：

```text
D:\FVTT\Data\modules\daggerheart-zh-tw
```

若路徑不同：

```powershell
$env:DAGGERHEART_SYSTEM_DIR = 'D:\FVTT\Data\systems\daggerheart'
$env:FOUNDRY_MODULES_DIR = 'D:\FVTT\Data\modules'
npm run build
```

## 5. Foundry 測試清單

- [ ] 重啟 Foundry。
- [ ] 確認 Add-on Modules 中看得到 `匕首心（Daggerheart） 繁體中文化`。
- [ ] 在 匕首心（Daggerheart） world 啟用模組。
- [ ] 將語言切到 `繁體中文` / `zh-TW`。
- [ ] 檢查角色表（Character Sheet）。
- [ ] 檢查敵手（Adversary）與環境（Environment）資料表。
- [ ] 檢查物品（Item）與領域卡（Domain Card）資料表。
- [ ] 檢查行動擲骰（Action Roll）與反應擲骰（Reaction Roll）對話框。
- [ ] 檢查聚焦（聚焦（Spotlight））、倒數（Countdown）與戰鬥追蹤器。
- [ ] 記錄 UI overflow 與語境錯譯。

## 6. 不在本流程內的工作

- 不翻譯或散布未授權 匕首心（Daggerheart） 卡牌全文。
- 不直接修改 Foundryborne 匕首心（Daggerheart） system。
- 不用此 UI locale module 處理 設定集（Compendium）content。
- 不在未測試前把大量翻譯標記為 `VERIFIED`。
