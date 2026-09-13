# UI 翻譯風格指南

## 基本風格

- UI 按鈕使用短詞：儲存、取消、刪除、編輯、擲骰。
- 角色表標籤使用清楚名詞，不追求文學感。
- 避免在 UI 中使用過長或過度古典的譯法。
- 使用繁體中文標點。
- 機器 UI 字串不加英文註解，除非介面需要。
- 文件與術語表保留英文 remarks。

## 術語來源

- 優先使用灰機 Wiki 衍生詞，轉為繁體中文。
- 若 UI 可讀性需要本桌替代用語，必須記錄在 `../../../00_workspace_rules/terminology_zh_tw.md`。
- 未查證詞條使用 `SOURCE CHECK NEEDED: 灰機 Wiki`。

## 審稿新增規則

- Foundry 畫布上的 token 譯為「指示物」，例如 Token Size 譯為「指示物尺寸」。
- Modifier 在通用 UI 裡譯為「調整值」，避免和動詞「修正」混淆。
- 同一段 UI 提示裡若主詞已清楚，避免過度使用「一名」；例如「角色在一次短休時……」。
- Faith 作為角色 UI 欄位時譯為「信念」，不譯為「信仰」。
- Horde 統一譯為「集群」，與 `TYPES.ActiveEffect.horde` 一致；不要再使用「群體」。
- Foundry 技術詞 Actor 譯為「角色資料」；若介面脈絡明確且面向玩家，可簡化為「角色」。
- Level Up / Levelup 統一譯為「升級」，Multiclass 統一譯為「兼職」。
- Compendium 全域譯為「設定集」，例如 Compendium Browser 譯為「設定集瀏覽器」。
- 設定 label 採中文自然語序，例如 Auto Expire Active Effects 譯為「主動效果自動到期」，Default Defeated Status 搭配主詞譯為「角色敗北預設狀態」。
- 貨幣階級作為可自訂名稱 label 時加引號，例如「一把」名稱、「一袋」名稱、「一箱」名稱；在規則敘述中則不加引號。
- 自動化提示中的結果條件使用「雙相擲骰結果為恐懼時」這類句型。
- 中文複合詞不要插入空格，例如「清除壓力」「護甲特性」「角色聚焦」。
- Action type 使用短詞，例如 Summon / Transform 譯為「召喚 / 變形」；Active Effect 設定用「距離依存」「堆疊」「受影響陣營」。
- Active Effect duration 選項使用短 label，例如 Next Spotlight 譯為「下個聚焦」、Next Long Rest 譯為「下次長休」。
- Rule choice 使用「開啟／關閉」，With Toggle 使用「開啟（可切換）／關閉（可切換）」。
- Bruiser 作為敵手類型譯為「鬥士」，不要再使用「重擊者」。
- 死亡行動長敘述優先照審稿版語氣；Risk It All 的 fear outcome 使用「邁向死亡」，Blaze of Glory 可保留較敘事性的「穿越死亡帷幕」。
- Weapon Feature 的 Concussive / Concuss 譯為「震盪」，不要使用「震擊」。
- 屬性或數值短修正使用中文語序，例如「靈巧 -1」「閃避 -1」，避免 `-1 to 靈巧` 這類半翻譯格式。
- Armor Interaction 使用狀態式短句，例如「忽略護甲」「護甲啟用時生效」「護甲未啟用時生效」。
- Armor Feature 名稱使用短形容詞或名詞，例如「強固」「韌性」「移形」「護咒」；與武器特性共用的名稱保持一致。
- 敵手類型使用短名詞：鬥士、集群、領袖、嘍囉、射手、潛伏者、社交、獨行者、標準、支援者。
- 嘍囉特質中 HP 轉移句型使用「使……標記 1 HP」，避免寫成「造成 1 HP」。
- HP、GM、PC、NPC、d4/d6 等常用縮寫可保留；但不要留下「Levelup」、「Action Tokens」、「護甲格s」等半翻譯或英文複數。
- 設定集中的 Feature 依遊戲術語譯為「特性」；Cloaked 作為強化版 Hidden 狀態譯為「匿蹤」，不要與 Hidden「隱匿」混用。
- 職業資源名稱可用短名詞，例如 Unstoppable Die 譯為「勢不可擋骰」、Prayer Dice 譯為「祈禱骰」、Ranger's Focus 的 Focus 譯為「專注目標」。
- 副職業資源與狀態沿用短名詞：Slayer Dice 譯為「殺手骰」、Charged 譯為「充能」、Channeling 譯為「引導」。Nemesis 的 Prioritize 用「優先標記」。
- 領域設定集卡牌名採短標題式譯法；`Grace/Sage/Midnight/Splendor/Valor-Touched` 統一作「優雅／賢者／午夜／輝耀／英勇眷顧」。
- 設定集狀態名優先用短詞並與 Hidden/Cloaked 區分：Hidden「隱匿」、Cloaked「匿蹤」、Invisible「隱形」、Silenced「沉默」、Stunned「暈眩」、Enraptured「迷醉」、Horrified「驚駭」、Spectral「幽魂」。
- `Spellcast trait` 譯為「施法屬性」；`Fear Pool` 譯為「恐懼池」；`Countdown` 譯為「倒數」。
- 武器升階前綴固定為 Improved「改良」、Advanced「進階」、Legendary「傳奇」，與武器名直接組合，不插入空格。
- 武器設定集的 `Armor Score` 一律譯為「護甲值」；`Severe damage threshold` 用「致命門檻」，避免留下「護甲 Score」「嚴重 damage threshold」。
- 設定集內作為本地化鍵的 `DAGGERHEART.CONFIG...` 描述保持原樣，不翻成自然語句。
- 環境設定集中的倒數類型固定為「進展倒數」「後果倒數」「長期倒數」；場景名稱採可放在卡片標題上的短名詞，如「會戰」「前哨鎮」「湍急河流」。

## 寬度與可讀性

- 傷害門檻（Damage Thresholds）等長詞需測試 sheet 寬度。
- 若標籤過長，優先使用簡短詞，並在 tooltip 或文件中補英文。
- 不把玩家面 UI 寫成規則教科書。

## 2026-09-13 審稿補充

- 新術語與特性名依本次 glossary 核定表。
- 倒數可見性的 Hidden 用「隱藏」，角色狀態仍用「隱匿」；倒數 Long 用「長期」。
- Grouped Actions 的 Selected 用「手動選擇」，選取狀態用「已選取」。
- 裝填 Reload 與介面「重新載入」依語境區分。
- 上游空字串維持空白，placeholder 與 @Lookup 原樣保留。
