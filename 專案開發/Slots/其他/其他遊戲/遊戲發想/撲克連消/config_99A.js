// 撲克連消（發想）Demo Config：產線 99（發想）、系列 A（2026-12-01）
// 依 Demogame規範：遊戲名稱、盤面、輪帶、權重、Paytable 與 Feature 參數一律由此取得。RTP 為本機 JS 粗估（自然機率 NB 約 96%；BF 50x 約 120%，待定），非正式模擬。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明：
//   rows：每輪可見格數 3／4／5／5／4／3 → 3600 Ways；reel_strips：各輪輪帶（符號索引，停輪均勻抽位置）
//   symbol_codes：0～3 高分 M1～M4、4～7 低分 A／K／Q／J（同 H045 幸運鑽石）、8 WW（百搭）、9 W2（超級百搭）、10 C1（小丑＝Scatter）
//   pay_table：每條 Way 賠率（× 押注），欄位＝3／4／5／6 連；H015 賞金列車賠率 × 0.4（3600 Ways＋連消倍數下 RTP 才壓得到約 96%）
//   refill_weights：消除後原地補牌的符號權重（依 symbol_codes 0～7，補牌不出 C1）
//   gold：金框（第 2～5 輪一般符號，停輪與補牌各格獨立 prob 機率）；金框中獎消除時原地變 WW
//   super_wild：金框變百搭時改變 W2 的機率（BG／FG）；step_weights：每張 W2 推進特色框 1～3 階的權重
//   base_ladder：第 1～5 次消除倍數；feature_ladder：特色框倍數 bg／fg 兩組（第 6 次消除起，或出現 W2 之後）；BG x10～x1000、FG x30～x1000（使用者指定 12/01）
//   free_spins：C1 數 → FG 局數（5 顆以上算 5；FG 中不再觸發）
//   free_game：開場特色框 fg[intro_frame]（x30）、整場累積；min_frame＝保證至少累積到 fg[2]（x50），frame_spare＝最後 2 局前達成；
//     min_win＝整場保底 25～30 倍押注（不足整場重跑，上限 max_tries）；big_win／big_keep＝超過 80 倍的場次只有 5% 採用、其餘重跑
//   buy_feature：購買價 cost_multiplier × 押注（50x，同 H045；FG 保底＋大獎篩選讓平均約 60x，BF RTP 約 120%，待使用者決定）；進場盤 R1～R3 用 entry_strips（每輪剛好 1 顆 C1、三輪符號互不重複 → 不得分），R4～R6 用一般輪帶；
//     進場盤 C1 顆數決定 FG 局數（同自然觸發），進場盤一樣打金幣
//   jackpot：BG 停輪每顆 C1 打一枚金幣，每枚 coin_hit 機率觸發彩金小遊戲（一轉最多一次，FG 中不觸發）；
//     小遊戲 12 選 3，pay＝押注倍數，數值照 OP Jackpot JP0100 第 28 組（Bet 1：MINI 10x、MINOR 50x；MAJOR／GRAND 為起始彩池 200／1000，Demo 以押注倍數固定、不累積）；
//     big_prob＝開出 MAJOR／GRAND 的機率，其餘依 small_weights 分 MINI／MINOR（機率未依第 28 組 RTP 調整）
window.POKER_CASCADE_CONFIG_99A = {
  "config_name": "99A",
  "product_line": "99",
  "series": "A",
  "game_id": "",
  "description": "撲克連消（發想）Demo Config：產線 99、系列 A。只有自然機率（Card System 未實作），base 放全部內容、tiers 只有一層 base。",
  "default_tier": "base",
  "tier_rule": "不分押注層級：只有自然機率一層 base；一般押注＋Buy Feature。",
  "base": {
    "game_id": "",
    "display_name": "Poker Cascade",
    "game_name_zh": "撲克連消",
    "excel_version": "0.1.0.0",
    "config_code": "99A",
    "rtp_label": "Base",
    "game_type": "Video Slot - 3600 Ways / Cascade / Cascade Multiplier",
    "reel_num": 6,
    "rows": [3, 4, 5, 5, 4, 3],
    "window_size": 5,
    "ways": 3600,
    "symbol_codes": [
      "M1",
      "M2",
      "M3",
      "M4",
      "A",
      "K",
      "Q",
      "J",
      "WW",
      "W2",
      "C1"
    ],
    "symbol_names_zh": [
      "M1",
      "M2",
      "M3",
      "M4",
      "A",
      "K",
      "Q",
      "J",
      "百搭",
      "超級百搭",
      "小丑"
    ],
    "symbol_names_en": [
      "M1",
      "M2",
      "M3",
      "M4",
      "A",
      "K",
      "Q",
      "J",
      "WILD",
      "SUPER WILD",
      "JOKER"
    ],
    "rank_count": 8,
    "wild_index": 8,
    "super_wild_index": 9,
    "scatter_index": 10,
    "pay_table": [
      [0.2, 0.4, 0.6, 1],
      [0.16, 0.3, 0.4, 0.6],
      [0.1, 0.2, 0.3, 0.4],
      [0.1, 0.2, 0.3, 0.4],
      [0.04, 0.08, 0.12, 0.2],
      [0.04, 0.08, 0.12, 0.2],
      [0.02, 0.04, 0.06, 0.1],
      [0.02, 0.04, 0.06, 0.1]
    ],
    "reel_strips": [
      [6, 6, 3, 3, 1, 1, 2, 2, 3, 3, 7, 7, 4, 4, 5, 5, 0, 0, 7, 7, 2, 2, 5, 5, 7, 7, 6, 6, 5, 5, 3, 3, 7, 7, 5, 5, 4, 4, 2, 2, 0, 0, 6, 6, 5, 5, 10, 3, 3, 7, 7, 6, 6, 4, 4, 6, 6, 1, 1, 4, 4, 1, 1, 7, 7],
      [4, 4, 5, 5, 3, 3, 6, 6, 5, 5, 2, 2, 0, 0, 2, 2, 4, 4, 7, 7, 6, 6, 10, 6, 6, 5, 5, 4, 4, 0, 0, 6, 6, 7, 7, 2, 2, 6, 6, 4, 4, 3, 3, 7, 7, 5, 5, 7, 7, 1, 1, 7, 7, 1, 1, 3, 3, 7, 7, 5, 5, 1, 1, 3, 3],
      [6, 6, 5, 5, 7, 7, 6, 6, 3, 3, 0, 0, 6, 6, 5, 5, 2, 2, 7, 7, 4, 4, 1, 1, 4, 4, 6, 6, 7, 7, 2, 2, 3, 3, 5, 5, 1, 1, 0, 0, 2, 2, 1, 1, 7, 7, 4, 4, 3, 3, 6, 6, 3, 3, 7, 7, 5, 5, 7, 7, 10, 4, 4, 5, 5],
      [6, 6, 3, 3, 5, 5, 1, 1, 6, 6, 0, 0, 6, 6, 7, 7, 10, 4, 4, 3, 3, 4, 4, 7, 7, 0, 0, 7, 7, 5, 5, 1, 1, 7, 7, 2, 2, 5, 5, 6, 6, 4, 4, 3, 3, 7, 7, 5, 5, 1, 1, 6, 6, 2, 2, 7, 7, 3, 3, 5, 5, 4, 4, 2, 2],
      [0, 0, 3, 3, 1, 1, 5, 5, 4, 4, 7, 7, 6, 6, 10, 4, 4, 0, 0, 2, 2, 4, 4, 5, 5, 6, 6, 7, 7, 6, 6, 7, 7, 2, 2, 1, 1, 5, 5, 1, 1, 6, 6, 7, 7, 5, 5, 3, 3, 4, 4, 2, 2, 3, 3, 6, 6, 7, 7, 3, 3, 5, 5, 7, 7],
      [7, 7, 6, 6, 5, 5, 4, 4, 7, 7, 2, 2, 6, 6, 3, 3, 7, 7, 5, 5, 0, 0, 1, 1, 3, 3, 6, 6, 1, 1, 4, 4, 5, 5, 6, 6, 1, 1, 7, 7, 3, 3, 7, 7, 0, 0, 5, 5, 6, 6, 2, 2, 4, 4, 10, 7, 7, 2, 2, 4, 4, 5, 5, 3, 3]
    ],
    "refill_weights": [2, 3, 3, 4, 4, 5, 5, 6],
    "gold": {
      "reels": [1, 2, 3, 4],
      "prob": 0.11
    },
    "super_wild": {
      "from_gold_bg": 0.037,
      "from_gold_fg": 0.04,
      "step_weights": {
        "1": 75,
        "2": 20,
        "3": 5
      }
    },
    "base_ladder": [1, 2, 3, 5, 10],
    "feature_ladder": {
      "bg": [10, 20, 30, 40, 50, 100, 200, 300, 400, 500, 1000],
      "fg": [30, 40, 50, 100, 200, 300, 400, 500, 1000]
    },
    "free_spins": {
      "3": 8,
      "4": 10,
      "5": 12
    },
    "free_game": {
      "intro_frame": 0,
      "min_frame": 2,
      "frame_spare": 2,
      "min_win": [25, 30],
      "max_tries": 300,
      "big_win": 80,
      "big_keep": 0.05
    },
    "buy_feature": {
      "cost_multiplier": 50,
      "min_scatter": 3,
      "entry_strips": [
        [10, 6, 3, 10, 0, 0, 10, 0, 0, 10, 6, 0, 10, 6, 6, 10, 3, 3],
        [10, 4, 7, 7, 10, 4, 4, 4, 10, 4, 4, 7, 10, 1, 7, 1, 10, 4, 4, 4, 10, 1, 7, 7],
        [10, 2, 2, 5, 5, 10, 2, 5, 5, 2, 10, 5, 2, 5, 5, 10, 2, 5, 5, 2, 10, 2, 2, 5, 2, 10, 2, 5, 5, 5]
      ]
    },
    "jackpot": {
      "coin_hit": 0.0094,
      "order": [
        "MINI",
        "MINOR",
        "MAJOR",
        "GRAND"
      ],
      "pay": {
        "MINI": 10,
        "MINOR": 50,
        "MAJOR": 200,
        "GRAND": 1000
      },
      "small_weights": {
        "MINI": 80,
        "MINOR": 20
      },
      "big_prob": {
        "MAJOR": 0.00125,
        "GRAND": 0.00025
      }
    },
    "cascade_guard": 300,
    "bet_options": [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100],
    "initial_balance": 100000
  },
  "tiers": {
    "base": {
      "source": "0.1.0.0 第 2 項：6 輪 3600 Ways、符號同 H045、賠率 H015 × 0.4、加 BF 50x、特色框改 BG x10～x1000／FG x30～x1000、金框 11%、彩金數值照 JP0100 第 28 組（2026-12-01，本機粗估 NB 約 96%、BF 約 120%）",
      "game_id": "",
      "excel_version": "0.1.0.0"
    }
  }
};
