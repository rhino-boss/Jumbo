// 三色寶石（發想）Demo Config：產線 99（發想）、系列 A（2026-12-01）
// 依 Demogame規範：遊戲名稱、盤面、輪帶、權重、Paytable 與 Feature 參數一律由此取得。發想不調 RTP，數值照來源 Demo「Slot Test」（jiahao-slot-v01）。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明：
//   reel_strips：第 1～3 輪輪帶（符號索引，停輪均勻抽位置；三輪同一條，22 格）
//   symbol_codes：0～4 高分 M1～M5、5～7 低分 A／K／Q；icons＝Demo 用的 emoji
//   pay_table：每條線 3 連的賠率（× 押注）＝來源 Demo 的基礎分 base_points ÷ point_per_bet（250 分＝1 倍押注）
//   paylines：9 條線，每條是第 1～3 輪在第幾列（0＝上）
//   mult_reel：第 4 輪（倍數輪）。items＝輪帶（"RESPIN" 為重轉符號）；land_weights＝停在中線的權重（依中線那格的值）；
//     respin_subs＝重轉流程中 RESPIN 格依序換成的倍數
//   gems：每轉第 1～3 輪每格獨立帶寶石，red／blue／green 互斥；同色盤面最多 1 顆（由左輪到右輪、上到下保留第一顆）
//   blue：藍寶石在得分線上時，指定框往上（上＋中）、往下（中＋下）、上下（三格）放大的權重
//   respin：long_prob＝長流程機率（來源用洗牌袋每 10 次固定 3 次，Demo 改每次獨立抽以便 RNG 重現）；long／short＝重轉次數範圍；
//     featured_prob＝每次重轉每格帶特色框的機率；green_extra＝綠寶石救援後再加的重轉次數範圍（1～3）
//   jackpot：OP Jackpot 第 28 組＋SCR，照 H032 亡靈派對 config_01A.js 的 jackpot 原樣（unlock_bet／bet_key／seed／fixed_x／series／scr／pick_lots…）：
//     GRAND／MAJOR＝共用 demogame_common.js 的起始彩池（01 菲律賓 500,000／100,000，設定面板可換組別；config 的 seed 不讀，Demo 不累積），押注未滿 unlock_bet（2）鎖住不可中；
//     MINOR／MINI＝fixed_x[bet_key] × 押注（一般押注 bet_key 1：50x／10x）。Demo 彩金只是示意，批次模擬不含彩金。
//     本作玩法參數：紅寶石重轉中第 4 輪放 cells 格彩金寶石（彩金依 weight 抽，鎖住的不抽）；非最後一轉有 land_prob 停在彩金寶石；同一彩金集滿 need 顆拉下；
//     red_plan：自然觸發的紅寶石保底拉下一個彩金（計畫長度 max(重轉次數−1, min_slots)，其餘位置 mult_prob 收倍數、否則隨機彩金寶石）
window.TRI_GEM_CONFIG_99A = {
  "config_name": "99A",
  "product_line": "99",
  "series": "A",
  "game_id": "",
  "description": "三色寶石（發想）Demo Config：產線 99、系列 A。只有自然機率（Card System 未實作），base 放全部內容、tiers 只有一層 base。",
  "default_tier": "base",
  "tier_rule": "不分押注層級：只有自然機率一層 base；只有一般押注。",
  "base": {
    "game_id": "",
    "display_name": "Tri-Color Gems",
    "game_name_zh": "三色寶石",
    "excel_version": "0.1.0.0",
    "config_code": "99A",
    "rtp_label": "Base",
    "game_type": "Video Slot - 9 Lines / Multiplier Reel / Respin",
    "reel_num": 3,
    "window_size": 3,
    "symbol_codes": ["M1", "M2", "M3", "M4", "M5", "A", "K", "Q"],
    "symbol_names_zh": ["石像", "鑽石", "皇冠", "古甕", "寶瓶", "藍晶", "藍寶", "橙晶"],
    "symbol_names_en": ["IDOL", "DIAMOND", "CROWN", "AMPHORA", "URN", "CRYSTAL", "SAPPHIRE", "TOPAZ"],
    "icons": ["🗿", "💎", "👑", "🏺", "⚱️", "💠", "🔷", "🔶"],
    "point_per_bet": 250,
    "base_points": [200, 100, 50, 40, 30, 20, 15, 10],
    "pay_table": [[0.8], [0.4], [0.2], [0.16], [0.12], [0.08], [0.06], [0.04]],
    "paylines": [
      [0, 0, 0], [1, 1, 1], [2, 2, 2],
      [0, 1, 2], [2, 1, 0],
      [0, 1, 0], [2, 1, 2],
      [1, 0, 1], [1, 2, 1]
    ],
    "reel_strips": [
      [7, 6, 5, 7, 4, 6, 7, 2, 5, 7, 6, 1, 3, 7, 5, 4, 6, 0, 7, 6, 5, 2],
      [7, 6, 5, 7, 4, 6, 7, 2, 5, 7, 6, 1, 3, 7, 5, 4, 6, 0, 7, 6, 5, 2],
      [7, 6, 5, 7, 4, 6, 7, 2, 5, 7, 6, 1, 3, 7, 5, 4, 6, 0, 7, 6, 5, 2]
    ],
    "mult_reel": {
      "items": ["1x", "100x", "2x", "RESPIN", "5x", "500x", "3x", "10x", "250x", "8x", "RESPIN", "1000x", "20x", "100x", "50x", "250x"],
      "land_weights": {
        "1x": 10, "2x": 10, "3x": 10, "4x": 10, "5x": 10, "8x": 10,
        "10x": 6, "20x": 6, "40x": 4, "50x": 4,
        "100x": 2, "250x": 1.2, "500x": 0.7, "1000x": 0.4,
        "RESPIN": 9
      },
      "respin_subs": ["4x", "40x"]
    },
    "gems": { "red": 0.2, "blue": 0.1, "green": 0.15, "max_per_color": 1 },
    "blue": { "expand_weights": { "up": 1, "down": 1, "both": 1 } },
    "respin": {
      "long_prob": 0.3,
      "long": [6, 8],
      "short": [2, 5],
      "featured_prob": 0.4,
      "green_extra": [1, 3],
      "guard": 200
    },
    "jackpot": {
      "enabled": true,
      "source": "OP Jackpot 第 28 組＋SCR，照 H032_亡靈派對 config_01A.js 的 jackpot（2026-12-01 使用者：遊戲發想彩金沿用 H032）；GRAND／MAJOR 起始彩池由共用 demogame_common.js 固定（01 菲律賓 500,000／100,000），不讀 seed",
      "names": [
        "GRAND",
        "MAJOR",
        "MINOR",
        "MINI"
      ],
      "unlock_bet": 2,
      "bet_key": [
        1,
        2,
        75,
        300
      ],
      "seed": [
        1000.0,
        200.0
      ],
      "fixed_x": {
        "1": [
          50.0,
          10.0
        ],
        "2": [
          50.0,
          10.0
        ],
        "75": [
          75.0,
          15.0
        ],
        "300": [
          300.0,
          60.0
        ]
      },
      "series": {
        "A": {
          "inc": [
            0.0035,
            0.005
          ],
          "rtp": {
            "1": [
              0.0035,
              0.005,
              0.008,
              0.012
            ],
            "2": [
              0.0035,
              0.005,
              0.008,
              0.012
            ],
            "75": [
              0.0035,
              0.005,
              0.016,
              0.024
            ],
            "300": [
              0.0035,
              0.005,
              0.02,
              0.02
            ]
          }
        },
        "B": {
          "inc": [
            0.0035,
            0.005
          ],
          "rtp": {
            "1": [
              0.01,
              0.01,
              0.008,
              0.012
            ],
            "2": [
              0.01,
              0.01,
              0.008,
              0.012
            ],
            "75": [
              0.01,
              0.01,
              0.008,
              0.012
            ],
            "300": [
              0.01,
              0.01,
              0.01,
              0.01
            ]
          }
        },
        "C": {
          "inc": [
            0.0,
            0.0
          ],
          "rtp": {
            "1": [
              0.0,
              0.0,
              0.008,
              0.012
            ],
            "2": [
              0.0,
              0.0,
              0.008,
              0.012
            ],
            "75": [
              0.0,
              0.0,
              0.016,
              0.024
            ],
            "300": [
              0.0,
              0.0,
              0.02,
              0.02
            ]
          }
        }
      },
      "threshold": 10000000000.0,
      "scr": {
        "NB_Newbie": 3392220000.0,
        "NB": 3376520000.0,
        "EB": 3850930000.0,
        "BF": 36989800000.0,
        "SF": 36985000000.0
      },
      "pick_lots": {
        "A": {
          "2": [
            [
              0,
              0,
              3,
              2
            ],
            [
              0,
              0,
              3,
              1
            ],
            [
              0,
              0,
              3,
              2
            ],
            [
              0,
              0,
              3,
              2
            ]
          ],
          "3": [
            [
              0,
              0,
              2,
              3
            ],
            [
              0,
              0,
              1,
              3
            ],
            [
              0,
              0,
              2,
              3
            ],
            [
              0,
              0,
              2,
              3
            ]
          ]
        },
        "B": {
          "0": [
            [
              3,
              2,
              2,
              2
            ],
            [
              3,
              2,
              2,
              1
            ],
            [
              3,
              2,
              1,
              2
            ],
            [
              3,
              1,
              2,
              2
            ]
          ],
          "1": [
            [
              2,
              3,
              2,
              2
            ],
            [
              2,
              3,
              2,
              1
            ],
            [
              2,
              3,
              1,
              2
            ],
            [
              1,
              3,
              2,
              2
            ]
          ],
          "2": [
            [
              2,
              2,
              3,
              2
            ],
            [
              2,
              2,
              3,
              1
            ],
            [
              2,
              1,
              3,
              2
            ],
            [
              1,
              2,
              3,
              2
            ]
          ],
          "3": [
            [
              2,
              2,
              2,
              3
            ],
            [
              2,
              2,
              1,
              3
            ],
            [
              2,
              1,
              2,
              3
            ],
            [
              1,
              2,
              2,
              3
            ]
          ]
        }
      },
      "cells": 3,
      "land_prob": 0.5,
      "need": 3,
      "order": [
        "GRAND",
        "MAJOR",
        "MINOR",
        "MINI"
      ],
      "weight": {
        "GRAND": 1,
        "MAJOR": 2,
        "MINOR": 3,
        "MINI": 4
      },
      "red_plan": {
        "min_slots": 4,
        "mult_prob": 0.6
      }
    },
    "bet_options": [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 30, 40, 60, 100, 200, 300, 600, 1000, 1500, 2000, 3000, 5000],
    "initial_balance": 100000
  },
  "tiers": {
    "base": {
      "source": "0.1.0.0 初版：規則與數值取自來源 Demo「Slot Test」（jiahao-slot-v01，2026-12-01）；賠率＝基礎分 ÷ 250；押注同 01 地區；彩金照 H032（OP Jackpot 第 28 組，起始彩池由共用模組固定）。未調 RTP。",
      "game_id": "",
      "excel_version": "0.1.0.0"
    }
  }
};
