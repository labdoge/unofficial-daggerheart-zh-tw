# Locale Review Glossary

用途：記錄逐檔審稿時新增或修正的 UI 翻譯規則。這份檔案可包含 Foundry VTT 與系統 UI 技術詞；遊戲本體術語仍以 `daggerheart_game_glossary_zh_tw.md` 為主。

| English / Pattern | zh-TW | Status | Notes |
|---|---|---|---|
| Token | 指示物 | ACCEPTED | Foundry 畫布上的 token。避免再譯為「代幣」。 |
| Token Size | 指示物尺寸 | ACCEPTED | 依 Token -> 指示物。 |
| Action Token | 行動指示物 | ACCEPTED | Daggerheart 行動經濟用語。 |
| Modifier | 調整值 | ACCEPTED | 通用 UI 名詞。 |
| Trait Modifier | 屬性調整值 | ACCEPTED | 依 Modifier -> 調整值。 |
| Potential Adversaries | 潛在敵手 | ACCEPTED | 避免「可能敵手」。 |
| power recipes | 異能配方 | ACCEPTED | Codex domain description context。 |
| character in hint text | 角色 | ACCEPTED | 提示文字中不必固定加「一名」。 |
| Faith | 信念 | ACCEPTED | 角色 UI 欄位；避免譯成偏宗教制度感的「信仰」。 |
| Know the Tide | 知曉浪潮 | ACCEPTED | 海洋出身（Seaborne）的 Community Feature；通知中以能力名處理。 |
| Horde | 集群 | ACCEPTED | Adversary type；與 `TYPES.ActiveEffect.horde` 一致，避免使用「群體」。 |
| Level Up / Levelup | 升級 | ACCEPTED | UI 動作與流程名稱；不要保留 Levelup。 |
| Multiclass | 兼職 | ACCEPTED | 角色成長與提示文字。 |
| Rogue | 遊蕩者 | ACCEPTED | 使用者指定；職業名與角色定位，取代舊譯。 |
| Compendium | 設定集 | ACCEPTED | Foundry VTT 技術詞；所有 Compendium 脈絡皆用「設定集」。 |
| Compendium Browser | 設定集瀏覽器 | ACCEPTED | 依 Compendium -> 設定集。 |
| Enable Compendiums / World Compendiums | 啟用設定集 / 世界設定集 | ACCEPTED | 依 Compendium -> 設定集。 |
| Actor | 角色資料 | ACCEPTED | Foundry 技術物件；玩家面或一般 UI 可依脈絡簡化為「角色」。 |
| Active Effect | 主動效果 | ACCEPTED | Foundry effect technical term；一般效果仍可用「效果」。 |
| Auto Expire Active Effects | 主動效果自動到期 | ACCEPTED | 設定 label 採中文自然語序；避免「自動到期主動效果」。 |
| Default Defeated Status | 敗北預設狀態 | ACCEPTED | 搭配主詞使用，如「角色敗北預設狀態」「敵手敗北預設狀態」。 |
| fear duality roll result | 雙相擲骰結果為恐懼時 | ACCEPTED | 自動化提示文字使用此句型；避免「恐懼雙相擲骰結果時」。 |
| Handful / Bag / Chest Name | 「一把」名稱 / 「一袋」名稱 / 「一箱」名稱 | ACCEPTED | 貨幣階級作為可自訂名稱 label 時加引號。 |
| Armor Score | 護甲值 | ACCEPTED | 裝備、護甲與傷害減免 UI。 |
| Hit Point slot / Stress slot | 生命點格 / 壓力格 | ACCEPTED | 成長選項與提示文字。 |
| Summon / Transform | 召喚 / 變形 | ACCEPTED | Action type；用於動作設定與拖放提示。 |
| Trait Bonus | 屬性加值 | ACCEPTED | Beastform action configuration。 |
| Default Ownership | 預設擁有權 | ACCEPTED | Countdown / document ownership setting。 |
| Flat Multiplier | 固定倍率 | ACCEPTED | Damage / roll configuration。 |
| Damage on Save | 反應成功時傷害 | ACCEPTED | Upstream `Save` 在此脈絡對應 Reaction Roll outcome。 |
| Targeted Resource | 目標資源 | ACCEPTED | Action settings。 |
| Range Dependence / Range Dependant | 距離依存 / 依距離啟用 | ACCEPTED | Active Effect range-dependent settings；保留 source typo `Dependance/Dependant` 對應。 |
| Stacking | 堆疊 | ACCEPTED | Active Effect configuration。 |
| Affected Dispositions | 受影響陣營 | ACCEPTED | Active Effect target disposition setting。 |
| Passive / Temporary | 被動 / 暫時 | ACCEPTED | Effect duration labels。 |
| Reach | 觸及 | ACCEPTED | Effect type / range-adjacent UI term。 |
| Armor Feature / Weapon Feature | 護甲特性 / 武器特性 | ACCEPTED | 中文複合詞不插入空格。 |
| Clear Stress | 清除壓力 | ACCEPTED | 中文複合詞不插入空格。 |
| Character Spotlight | 角色聚焦 | ACCEPTED | 中文複合詞不插入空格。 |
| Bruiser | 鬥士 | ACCEPTED | Adversary type；07 審稿決策，取代「重擊者」。 |
| Active Effect duration: Next Spotlight / Next Scene / Next Rest / Next Long Rest / Next Session | 下個聚焦 / 下個場景 / 下次休息 / 下次長休 / 下個遊戲階段 | ACCEPTED | 持續時間選項使用短 label。 |
| RuleChoice On / Off | 開啟 / 關閉 | ACCEPTED | 設定選項短詞；With Toggle 譯為「開啟（可切換）/ 關閉（可切換）」。 |
| crosses through the veil of death | 邁向死亡 / 穿越死亡帷幕 | ACCEPTED | 死亡行動長敘述依審稿語氣處理；Risk It All 用「邁向死亡」，Blaze of Glory 敘事句可保留「穿越死亡帷幕」。 |
| Concussive / Concuss | 震盪 | ACCEPTED | Weapon Feature；08 審稿決策，取代「震擊」。 |
| stat penalty shorthand | 靈巧 -1 / 敏捷 -1 / 閃避 -1 | ACCEPTED | UI 短句使用中文語序，避免 `-1 to 靈巧` 這類半翻譯格式。 |
| Armor Interaction: Ignores Armor / Active w/ Armor / Inactive w/ Armor | 忽略護甲 / 護甲啟用時生效 / 護甲未啟用時生效 | ACCEPTED | Armor effect interaction labels。 |
| Armor Feature names | 引導、艱難、靈活、強固、鍍金、懷抱希望、堅不可摧、寂靜、強化、韌性、銳利、移形、緩時、尋真、非常沉重、護咒 | ACCEPTED | 09 審稿通過的護甲特性名稱；與武器特性共用詞可沿用。 |
| Item Resource Type: Simple / Dice Value / Die | 簡易 / 骰值 / 骰 | ACCEPTED | Item resource type configuration labels。 |
| Adversary traits: Relentless / Slow / Minion | 無情 / 遲緩 / 嘍囉 | ACCEPTED | 10 審稿通過的敵手特質。 |
| Adversary type set | 鬥士、集群、領袖、嘍囉、射手、潛伏者、社交、獨行者、標準、支援者 | ACCEPTED | 10 審稿通過的敵手類型。 |
| Environment type set | 探索、社交、涉險、事件 | ACCEPTED | 10 審稿通過的環境分類。 |
| minion HP transfer phrasing | 使其攻擊距離內額外一個嘍囉標記 1 HP | ACCEPTED | Minion trait wording；HP loss/marking should stay as「標記 1 HP」。 |

## 2026-09-13 已核定 UI 更新術語

使用者同意本次審稿並授權套用。既有 Transform「變形」、Evolution「進化」及遊俠 Focus「專注目標」維持各自語境。

| English | 繁中 | 狀態 |
|---|---|---|
| Transformation | 蛻變 | ACCEPTED |
| Dread | 駭懼 | ACCEPTED |
| Combo Die | 連擊骰 | ACCEPTED |
| Favor | 恩寵 | ACCEPTED |
| Focus（可累積資源） | 專注 | ACCEPTED |
| Grouped Actions | 組合動作 | ACCEPTED |
| Extended Downtime | 長期休整 | ACCEPTED |

### 本次新增護甲／武器特性名稱

| English | 繁中 |
|---|---|
| Absorbing | 吸能 |
| Accursed | 咒怨 |
| Aquatic | 水棲 |
| Attuned | 調諧 |
| Blessed | 蒙福 |
| Bloodthirsty | 嗜血 |
| Bulky | 厚重 |
| Cumbersome | 笨重 |
| Divine | 神聖 |
| Enchanted | 附魔 |
| Fortune-Favored | 幸運眷顧 |
| Ghostwalker | 穿幽 |
| Gliding | 滑翔 |
| Lined | 襯墊 |
| Magnificent | 華美 |
| Mnemonic | 銘記 |
| Quick-Striding | 疾行 |
| Resplendent | 璀璨 |
| Self-Healing | 自我修復 |
| Stellar | 星輝 |
| Vigilant | 警戒 |
| Vitreous | 琉璃 |
| Wall-Crawling | 攀壁 |
| Accelerator | 加速 |
| Aimed | 瞄準 |
| Braced | 架穩 |
| Bolstering | 振奮 |
| Catalytic | 催化 |
| Disturbing | 駭人 |
| Draining | 汲取 |
| Entangling | 纏縛 |
| Ethereal | 靈體 |
| Extending | 延展 |
| Focused | 凝聚 |
| Follow-Up | 追擊 |
| Freezing | 冰凍 |
| Incendiary | 燃燒 |
| Inverted | 逆轉 |
| Magnetic | 磁吸 |
| Nonlethal | 非致命 |
| Omnipresent | 無遠弗屆 |
| Otherwordly | 異界 |
| Padded | 軟墊 |
| Piercing | 穿刺 |
| Poisonous | 帶毒 |
| Rebounding | 回返 |
| Recursive | 連鎖 |
| Ricochet | 彈射 |
| Stockpiled | 備足 |
| Targeted | 鎖定 |
| Trusty | 可靠 |
| Venomous | 劇毒 |
| Volleyed | 齊射 |
