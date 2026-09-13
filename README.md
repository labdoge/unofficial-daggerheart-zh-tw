# 匕首心繁體中文化 / Daggerheart Traditional Chinese Localization

> 0.1.2 更新（2026-09-13）：補齊 Daggerheart 2.9.4 的 403 個 UI 翻譯鍵，修正錯誤訊息中的物品 placeholder；新版 2250 個 UI 鍵均有對應翻譯，保留 24 個舊鍵。同步分卷及已核定術語。設定集新增內容尚未追版，實機相容性 verified 維持先前驗證值。


Unofficial Traditional Chinese localization module for the Foundryborne `daggerheart` system on Foundry VTT.

這是一個非官方 Foundry VTT 中文化模組，目標是提供 Foundryborne `daggerheart` system 的繁體中文 UI 與設定集（Compendium）翻譯。

本專案不隸屬於 Darrington Press、Foundry Virtual Tabletop、Foundryborne 或原 system 維護者。Daggerheart、Foundry VTT 與相關內容的權利歸各自權利人所有。

## 繁體中文

### 給 FVTT 使用者

目前支援：

- Foundry VTT v14.363
- Foundryborne Daggerheart system `2.3.2`
- UI 語系：`zh-TW`
- System compendium 翻譯：透過 `Babele` 套用

必要前置模組：

- `Babele`
- `libWrapper`

只啟用本模組時，UI 介面仍會中文化；若要讓 system compendium 顯示翻譯，世界中也需要啟用 `Babele` 與 `libWrapper`。

### 安裝方式

正式 FVTT manifest 安裝會使用 latest release：

```text
https://github.com/labdoge/unofficial-daggerheart-zh-tw/releases/latest/download/module.json
```

注意：第一次 Git push 後，必須先建立 GitHub Release，這個 manifest URL 才會可用。建議 release 建立方式是推送 tag，例如：

```powershell
git tag v0.1.1
git push origin v0.1.1
```

GitHub Actions 會自動產生：

- `module.json`
- `daggerheart-zh-tw.zip`

手動安裝時，下載 release asset `daggerheart-zh-tw.zip`，解壓到：

```text
FoundryVTT/Data/modules/daggerheart-zh-tw
```

### 使用方式

1. 安裝並啟用 Foundryborne `daggerheart` system。
2. 安裝並啟用 `Babele`、`libWrapper` 與本模組。
3. 在 Foundry 設定中將語言切換為 `繁體中文` / `zh-TW`。
4. 重新整理世界。
5. 檢查角色表、物品表、敵手表、擲骰訊息、戰鬥追蹤器與 compendium。

### 本地開發

安裝依賴：

```powershell
npm ci
```

驗證語系 key 是否與本機 Daggerheart system 對齊：

```powershell
npm run validate
```

驗證 compendium 翻譯 JSON：

```powershell
npm run validate:compendium-json
```

只建立可檢查的 `dist`：

```powershell
npm run build:dist
```

建置並安裝到本機 Foundry modules 目錄：

```powershell
npm run build
```

預設讀取路徑：

- System: `D:\FVTT\Data\systems\daggerheart`
- Modules: `D:\FVTT\Data\modules`

可用環境變數覆寫：

```powershell
$env:DAGGERHEART_SYSTEM_DIR = 'D:\FVTT\Data\systems\daggerheart'
$env:FOUNDRY_MODULES_DIR = 'D:\FVTT\Data\modules'
npm run build
```

部分維護腳本會從本機已安裝的 `daggerheart` system 產生 `source/compendium-source/`、`source/compendium-review-prompts/`、`source/locale-review-prompts/` 或 `upstream_system_update_audit.*`。這些是本地維護中間檔，可能包含上游英文原文，因此刻意不提交到公開 repo。

### 範圍與限制

- 本模組不修改上游 `daggerheart` system。
- UI locale 由 `lang/zh-TW.json` 提供。
- Compendium 翻譯由 `module/compendium/zh-TW/*.json` 與 `Babele` 提供。
- 若上游 system 或 add-on 把英文硬寫在 JavaScript / Handlebars template 裡，單純 locale JSON 無法覆蓋。
- Daggerheart add-on 中文化將另以 companion module 管理，不塞進核心 system 中文化模組。

### 給 add-on 開發者

若你正在開發 Daggerheart add-on，請盡量：

- 使用 Foundry i18n keys，例如 `game.i18n.localize("YOURMODULE.key")`。
- 在 module manifest 宣告 `languages`。
- 避免在 JS / HBS template 中 hardcode English UI text。
- 為 settings 提供 i18n key，而不是直接寫 `name` / `hint` 英文句子。
- 為 compendium content 保留穩定 document ids，方便 Babele 或其他本地化工具套用翻譯。

推薦 namespace 形式：

```json
{
  "YOURMODULE": {
    "Settings": {
      "Example": {
        "Name": "Example setting",
        "Hint": "Explain what this setting does."
      }
    }
  }
}
```

如果 add-on 已有 language file，本專案或未來 companion module 可以更安全地補上 `zh-TW` overlay。若 add-on UI 全部 hardcoded，中文化就只能靠 brittle runtime patches 或 upstream PR，維護成本會高很多。

## English

### For Foundry VTT Users

This is an unofficial Traditional Chinese localization module for the Foundryborne `daggerheart` system.

This project is not affiliated with Darrington Press, Foundry Virtual Tabletop, Foundryborne, or the upstream system maintainers. Daggerheart, Foundry VTT, and related content remain the property of their respective owners.

Currently targeted versions:

- Foundry VTT v14.363
- Foundryborne Daggerheart system `2.3.2`
- Locale: `zh-TW`
- System compendium translation through `Babele`

Required modules:

- `Babele`
- `libWrapper`

The UI locale works when this module is enabled. Compendium translation requires `Babele` and `libWrapper` to be enabled in the world.

### Installation

Future Foundry manifest URL:

```text
https://github.com/labdoge/unofficial-daggerheart-zh-tw/releases/latest/download/module.json
```

After the first Git push, create a GitHub Release by pushing a tag:

```powershell
git tag v0.1.1
git push origin v0.1.1
```

The release workflow publishes:

- `module.json`
- `daggerheart-zh-tw.zip`

For manual installation, download `daggerheart-zh-tw.zip` from the release page and extract it into:

```text
FoundryVTT/Data/modules/daggerheart-zh-tw
```

### Development

Install dependencies:

```powershell
npm ci
```

Validate locale coverage:

```powershell
npm run validate
```

Validate compendium translation JSON:

```powershell
npm run validate:compendium-json
```

Build dist only:

```powershell
npm run build:dist
```

Build and install to the local Foundry modules directory:

```powershell
npm run build
```

Override local Foundry paths when needed:

```powershell
$env:DAGGERHEART_SYSTEM_DIR = 'D:\FVTT\Data\systems\daggerheart'
$env:FOUNDRY_MODULES_DIR = 'D:\FVTT\Data\modules'
npm run build
```

Some maintainer scripts generate `source/compendium-source/`, `source/compendium-review-prompts/`, `source/locale-review-prompts/`, or `upstream_system_update_audit.*` from a locally installed `daggerheart` system. These are local maintenance artifacts and may contain upstream English source text, so they are intentionally excluded from the public repository.

### For Add-on Developers

Please use Foundry i18n for user-facing UI:

- Declare `languages` in `module.json`.
- Use `game.i18n.localize(...)` or `{{localize ...}}`.
- Avoid hardcoded English labels, buttons, tooltips, setting names, and setting hints.
- Keep compendium document ids stable so translation modules can map content reliably.

Add-ons with proper i18n keys can be localized safely through `zh-TW` overlays. Add-ons with hardcoded UI usually require fragile runtime patches or upstream changes.
