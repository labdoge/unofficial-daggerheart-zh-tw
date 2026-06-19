# Locale Review Workflow

本專案的審稿流程以 `source/locale-review-prompts/*.md` 作為人工審稿介面。使用者可以直接修改 Markdown 表格中的 `Current zh-TW` 欄位；agent 再負責把修改同步回 JSON、更新術語與風格規則。

## 1. 檔案角色

| Path | 用途 |
|---|---|
| `source/locale-review-prompts/*.md` | 使用者審稿檔，含 key、英文原文、目前繁中譯文。 |
| `source/locale-sections/*.json` | 分卷 locale source。 |
| `lang/zh-TW.json` | Foundry 實際載入的完整 locale。 |
| `locale_review_glossary_zh_tw.md` | 審稿過程新增的 UI / Foundry 術語。 |
| `daggerheart_game_glossary_zh_tw.md` | 匕首心（Daggerheart）遊戲層級術語。 |
| `translation_style_guide.md` | UI 文案風格與一致性規則。 |
| `locale_review_status.md` | 每個分卷的審稿狀態。 |

## 2. 使用者審稿方式

1. 開啟要審的 review prompt，例如：

   [01-general-rules.md](H:/ClaudeCode/COS_Daggerheart/40_fvtt/module_development/daggerheart-zh-tw-localization/source/locale-review-prompts/01-general-rules.md:1)

2. 直接修改 `Current zh-TW` 欄位。
3. 若發現新術語規則，可以直接在對話中說明，例如「token 之後都用指示物」。
4. 告訴 agent 已修改哪一份 review `.md`。

## 3. Agent 同步流程

agent 收到使用者已修改 review `.md` 後，依序執行：

```powershell
npm run apply:review -- 01-general-rules
npm run validate
npm run render:review
```

`01-general-rules` 換成實際分卷 basename，例如 `02-actors-items`。

`apply:review` 會把 review `.md` 的 `Current zh-TW` 欄位同步到：

- `source/locale-sections/<section>.json`
- `lang/zh-TW.json`

`render:review` 會重新產生 review `.md`，讓下一輪審稿看到最新 JSON 狀態。

## 4. 一致性檢查

同步後，agent 必須檢查修改是否產生可重用規則。若有，更新對應文件：

| 規則範圍 | 更新位置 |
|---|---|
| 本 locale review 專用術語 | `locale_review_glossary_zh_tw.md` |
| UI 風格、短詞、句型 | `translation_style_guide.md` |
| Foundry / Daggerheart 跨專案通用術語 | `../../../00_workspace_rules/terminology_zh_tw.md` |
| refresh / future translation 應自動套用的詞 | `scripts/locale-utils.mjs` |

已建立的規則例子：

| English / Pattern | zh-TW |
|---|---|
| Token | 指示物 |
| Token Size | 指示物尺寸 |
| Action Token | 行動指示物 |
| Compendium | 設定集 |
| Compendium Browser | 設定集瀏覽器 |
| Modifier | 調整值 |
| Trait Modifier | 屬性調整值 |
| Potential Adversaries | 潛在敵手 |

## 5. 禁止事項

- 不要只改 review `.md` 而不同步 JSON。
- 不要只改 `lang/zh-TW.json` 而不更新分卷 JSON。
- 不要在一般審稿同步時執行 `npm run refresh:locale`；它用於追上上游 key，可能干擾已審稿內容。
- 不要修改 `D:\FVTT\Data\systems\daggerheart`。
- 不要翻譯 JSON key，只翻譯 value。

## 6. 完成標準

每次同步後至少要確認：

```powershell
npm run validate
```

預期結果：

```text
Reference entries: 1869
zh-TW entries: 1869
Missing entries: 0
Extra entries: 0
```

若修改了 review prompt 或 JSON，最後執行：

```powershell
npm run render:review
```

讓 review `.md` 與 JSON 保持一致。
