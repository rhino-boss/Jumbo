// Cubes（Hacksaw Gaming）克隆 Demo Config：產線 99（發想／克隆）、系列 A（由原 config.js 無損轉出，2026-11-20）
// 依 Demogame規範 4.1：遊戲名稱、盤面、權重、Paytable 與 Feature 參數一律由此取得。
// ⚠️ 克隆示意：pay_table、盤面尺寸、乘數上限、FG／Color Blast 數值取自原廠規則；顏色權重為 demo 假值，RTP 未校準。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明（原 config.js 行內註解）：
//   max_size：座標框 11×11；sizes：起始 5×5，每次擴展一圈；min_cluster：上下左右相連 ≥5
//   symbol_codes：綠、黃、紅、淺藍、紫、藍（賠率相同）；symbol_colors：取自原廠賠率表色塊
//   pay_table：賠率（× bet），依 Cluster 顆數區間；M1～M6 共用
//   symbol_weights_bg／fg：逐格加權抽取（無 reel stop）⏳ demo 假值；模擬（3×10⁵ 局，含中央乘數）：RTP 約 100%、中獎率 19%、FG 約 1/3,300
//   middle_multiplier：BG 中央格所在同色區塊顆數＝乘數，上限 22（只 BG）
//   fg_trigger_colors：最終盤面 5 種不同顏色的 Cluster 觸發 FG；fg_spins：原廠「最多 10 局」⏳ 暫定固定 10 局
//   color_blast：FG 中 Cluster ≥70 → 2500x（每段 FG 一次）⏳
window.CUBES_CONFIG_99A = {
  "config_name": "99A",
  "product_line": "99",
  "series": "A",
  "game_id": "CUBES-CLONE",
  "description": "Cubes（Hacksaw Gaming）克隆 Demo Config：產線 99（發想／克隆）、系列 A。只有自然機率（Card System 未實作），base 放全部內容、tiers 只有一層 base；使用時 base 疊上 tiers[層級]（source 不疊入）。由原 config.js 無損轉出（2026-11-20），無 Source XLSX。",
  "default_tier": "base",
  "tier_rule": "不分押注層級：只有自然機率一層 base（Card System 未實作）",
  "base": {
    "game_id": "CUBES-CLONE",
    "display_name": "Cubes",
    "game_name_zh": "Cubes",
    "game_type": "Video Slot - Cluster Pay / Expanding Grid / Middle Multiplier / Sticky Free Spins",
    "excel_version": "0.1.0.0",
    "config_code": "Demo",
    "rtp_label": "Demo",
    "profile": "Natural",
    "max_size": 11,
    "sizes": [
      5,
      7,
      9,
      11
    ],
    "min_cluster": 5,
    "symbol_codes": [
      "M1",
      "M2",
      "M3",
      "M4",
      "M5",
      "M6"
    ],
    "symbol_colors": [
      "#8eff64",
      "#f2ff55",
      "#e90056",
      "#b5fffd",
      "#9f00da",
      "#4b7bf4"
    ],
    "pay_table": [
      {
        "min": 5,
        "max": 5,
        "pay": 0.1
      },
      {
        "min": 6,
        "max": 6,
        "pay": 0.2
      },
      {
        "min": 7,
        "max": 7,
        "pay": 0.3
      },
      {
        "min": 8,
        "max": 8,
        "pay": 1.5
      },
      {
        "min": 9,
        "max": 9,
        "pay": 3
      },
      {
        "min": 10,
        "max": 11,
        "pay": 4
      },
      {
        "min": 12,
        "max": 14,
        "pay": 9
      },
      {
        "min": 15,
        "max": 19,
        "pay": 24
      },
      {
        "min": 20,
        "max": 24,
        "pay": 32
      },
      {
        "min": 25,
        "max": 9999,
        "pay": 40
      }
    ],
    "symbol_weights_bg": [
      1.2,
      1.12,
      1,
      0.98,
      0.88,
      0.82
    ],
    "symbol_weights_fg": [
      1.2,
      1.12,
      1,
      0.98,
      0.88,
      0.82
    ],
    "middle_multiplier": {
      "max": 22
    },
    "fg_trigger_colors": 5,
    "fg_spins": 10,
    "color_blast": {
      "cluster": 70,
      "award": 2500
    },
    "max_win": 3000,
    "supported_bet_modes": [
      "normal_bet"
    ],
    "bet_options": [
      0.2,
      0.5,
      1,
      2,
      5,
      10,
      20,
      50,
      100,
      150
    ],
    "initial_balance": 100000
  },
  "tiers": {
    "base": {
      "source": "原 config.js（克隆示意值，無 Source XLSX）",
      "game_id": "CUBES-CLONE",
      "excel_version": "0.1.0.0",
      "jackpot": {"enabled": true, "source": "示意用：參數全部沿用 H032 亡靈派對 97A_Bet2（第 28 組）；本作沒有觸發符號，每轉都判定，scr＝threshold×1（2026-12-01 使用者）", "names": ["GRAND", "MAJOR", "MINOR", "MINI"], "unlock_bet": 2, "bet_key": [1, 2, 75, 300], "seed": [500000, 100000], "fixed_x": {"1": [50, 10], "2": [50, 10], "75": [75, 15], "300": [300, 60]}, "series": {"A": {"inc": [0.0035, 0.005], "rtp": {"1": [0.0035, 0.005, 0.008, 0.012], "2": [0.0035, 0.005, 0.008, 0.012], "75": [0.0035, 0.005, 0.016, 0.024], "300": [0.0035, 0.005, 0.02, 0.02]}}, "B": {"inc": [0.0035, 0.005], "rtp": {"1": [0.01, 0.01, 0.008, 0.012], "2": [0.01, 0.01, 0.008, 0.012], "75": [0.01, 0.01, 0.008, 0.012], "300": [0.01, 0.01, 0.01, 0.01]}}, "C": {"inc": [0, 0], "rtp": {"1": [0, 0, 0.008, 0.012], "2": [0, 0, 0.008, 0.012], "75": [0, 0, 0.016, 0.024], "300": [0, 0, 0.02, 0.02]}}}, "threshold": 10000000000, "scr": {"NB_Newbie": 10000000000, "NB": 10000000000, "EB": 10000000000, "BF": 10000000000, "SF": 10000000000}, "pick_lots": {"A": {"2": [[0, 0, 3, 2], [0, 0, 3, 1], [0, 0, 3, 2], [0, 0, 3, 2]], "3": [[0, 0, 2, 3], [0, 0, 1, 3], [0, 0, 2, 3], [0, 0, 2, 3]]}, "B": {"0": [[3, 2, 2, 2], [3, 2, 2, 1], [3, 2, 1, 2], [3, 1, 2, 2]], "1": [[2, 3, 2, 2], [2, 3, 2, 1], [2, 3, 1, 2], [1, 3, 2, 2]], "2": [[2, 2, 3, 2], [2, 2, 3, 1], [2, 1, 3, 2], [1, 2, 3, 2]], "3": [[2, 2, 2, 3], [2, 2, 1, 3], [2, 1, 2, 3], [1, 2, 2, 3]]}}}
    }
  }
};
