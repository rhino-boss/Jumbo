// 撲克連消（發想）Demo Config：產線 99（發想）、系列 A（2026-12-01，參數取自來源 Demo「Slot Test 3」）
// 依 Demogame規範：遊戲名稱、盤面、輪帶、權重、Paytable 與 Feature 參數一律由此取得。⚠️ RTP 未校準。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明：
//   rows：每輪可見格數 3／4／5／4／3 → 720 Ways；reel_strips：各輪輪帶（符號索引，停輪均勻抽位置）
//   symbol_codes：0～8 點數 A～6、9 WW（百搭）、10 W2（超級百搭）、11 C1（小丑＝Scatter）
//   pay_table：每條 Way 賠率（× 押注），欄位＝3／4／5 連
//   refill_rank_weights：消除後原地補牌的點數權重（補牌不出 C1）
//   gold：金框牌（第 2～4 輪點數牌，停輪與補牌各格獨立 prob 機率）；金框牌中獎消除時原地變 WW
//   super_wild：金框變百搭時改變 W2 的機率（BG／FG）；step_weights：每張 W2 推進特色框 1～3 階的權重
//   base_ladder：第 1～5 次消除倍數；feature_ladder：特色框倍數（第 6 次消除起，或出現 W2 之後）
//   suit：花色只做顯示（sticky＝輪帶相鄰格沿用前一格花色的機率）
//   free_spins：C1 數 → FG 局數（5 顆以上算 5；FG 中不再觸發）
//   free_game：開場特色框 x16、整場累積；min_frame＝保證至少累積到 feature_ladder[2]（x64），frame_spare＝最後 2 局前達成；
//     min_win＝整場保底 25～30 倍押注（不足整場重跑，上限 max_tries）；big_win／big_keep＝超過 80 倍的場次只有 5% 採用、其餘重跑
//   jackpot：BG 停輪每顆 C1 打一枚金幣，每枚 coin_hit 機率觸發彩金小遊戲（一轉最多一次，FG 中不觸發）；
//     小遊戲 12 選 3，pay＝押注倍數；big_prob＝開出 MAJOR／GRAND 的機率，其餘依 small_weights 分 MINI／MINOR（Demo 不模擬累積彩池）
window.POKER_CASCADE_CONFIG_99A = {
  "config_name": "99A",
  "product_line": "99",
  "series": "A",
  "game_id": "",
  "description": "撲克連消（發想）Demo Config：產線 99、系列 A。只有自然機率（Card System 未實作），base 放全部內容、tiers 只有一層 base。",
  "default_tier": "base",
  "tier_rule": "不分押注層級：只有自然機率一層 base；只有一般押注。",
  "base": {
    "game_id": "",
    "display_name": "Poker Cascade",
    "game_name_zh": "撲克連消",
    "excel_version": "0.1.0.0",
    "config_code": "99A",
    "rtp_label": "Base",
    "game_type": "Video Slot - 720 Ways / Cascade / Cascade Multiplier",
    "reel_num": 5,
    "rows": [3, 4, 5, 4, 3],
    "window_size": 5,
    "ways": 720,
    "symbol_codes": [
      "A",
      "K",
      "Q",
      "J",
      "10",
      "9",
      "8",
      "7",
      "6",
      "WW",
      "W2",
      "C1"
    ],
    "symbol_names_zh": [
      "A",
      "K",
      "Q",
      "J",
      "10",
      "9",
      "8",
      "7",
      "6",
      "百搭",
      "超級百搭",
      "小丑"
    ],
    "symbol_names_en": [
      "A",
      "K",
      "Q",
      "J",
      "10",
      "9",
      "8",
      "7",
      "6",
      "WILD",
      "SUPER WILD",
      "JOKER"
    ],
    "rank_count": 9,
    "wild_index": 9,
    "super_wild_index": 10,
    "scatter_index": 11,
    "pay_table": [
      [0.25, 0.7, 2.6],
      [0.2, 0.5, 1.4],
      [0.15, 0.25, 0.7],
      [0.1, 0.15, 0.35],
      [0.1, 0.15, 0.35],
      [0.05, 0.15, 0.25],
      [0.05, 0.15, 0.25],
      [0.05, 0.1, 0.15],
      [0.05, 0.1, 0.15]
    ],
    "reel_strips": [
      [3, 4, 1, 0, 6, 6, 3, 8, 8, 4, 6, 6, 2, 6, 6, 0, 2, 4, 2, 4, 3, 4, 2, 1, 5, 1, 7, 7, 3, 5, 0, 7, 7, 4, 2, 8, 8, 7, 7, 5, 6, 6, 3, 5, 5, 5, 5, 11, 2, 0, 3, 5, 5, 6, 6, 8, 8, 3, 1, 7, 7, 4, 7, 7, 7, 7, 1, 3, 8, 8, 8, 8, 1, 5, 8, 8, 11, 4],
      [1, 5, 0, 7, 7, 2, 3, 0, 1, 2, 8, 8, 5, 3, 5, 2, 6, 6, 1, 7, 7, 2, 11, 6, 6, 8, 8, 3, 8, 8, 1, 7, 7, 4, 7, 7, 5, 4, 5, 4, 0, 3, 11, 3, 4, 2, 8, 8, 5, 3, 5, 3, 1, 5, 8, 8, 0, 3, 6, 6, 7, 7, 6, 6, 5, 4, 2, 4, 1, 8, 8, 4, 5, 6, 6, 7, 7, 4],
      [4, 7, 7, 3, 1, 2, 7, 7, 8, 8, 3, 4, 2, 3, 7, 7, 6, 6, 8, 8, 0, 7, 7, 5, 0, 11, 8, 8, 3, 2, 3, 4, 6, 6, 1, 2, 8, 8, 2, 5, 4, 5, 6, 6, 1, 0, 2, 5, 7, 7, 4, 5, 3, 1, 4, 6, 6, 5, 0, 4, 1, 3, 8, 8, 1, 7, 7, 5, 4, 5, 3, 5, 6, 6, 8, 8, 5],
      [5, 7, 7, 6, 6, 2, 8, 8, 11, 5, 0, 5, 7, 7, 0, 1, 4, 2, 5, 3, 5, 2, 1, 2, 8, 8, 1, 6, 6, 7, 7, 4, 5, 4, 6, 6, 11, 8, 8, 0, 3, 8, 8, 4, 8, 8, 1, 4, 3, 5, 7, 7, 2, 7, 7, 3, 5, 4, 5, 7, 7, 1, 3, 6, 6, 3, 8, 8, 6, 6, 3, 0, 3, 5, 4, 1, 4, 2],
      [5, 7, 7, 2, 3, 4, 3, 1, 5, 1, 11, 3, 4, 11, 8, 8, 3, 0, 7, 7, 2, 8, 8, 6, 6, 2, 7, 7, 4, 5, 1, 5, 8, 8, 1, 3, 6, 6, 0, 4, 8, 8, 5, 2, 6, 6, 5, 3, 7, 7, 5, 0, 2, 8, 8, 1, 4, 6, 6, 3, 4, 1, 2, 4, 7, 7, 8, 8, 5, 7, 7, 6, 6, 5, 3, 5, 4, 0]
    ],
    "refill_rank_weights": [2, 3, 3, 4, 4, 5, 5, 6, 6],
    "gold": {
      "reels": [1, 2, 3],
      "prob": 0.12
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
    "feature_ladder": [16, 32, 64, 128, 256, 512, 1024, 2048],
    "suit": {
      "codes": [
        "S",
        "H",
        "D",
        "C"
      ],
      "sticky_bg": 0.62,
      "sticky_fg": 0.55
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
        "MINOR": 30,
        "MAJOR": 1000,
        "GRAND": 5000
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
      "source": "來源 Demo「Slot Test 3」參數（2026-12-01 轉出，RTP 未校準）",
      "game_id": "",
      "excel_version": "0.1.0.0"
    }
  }
};
