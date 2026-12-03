// 玉蛙連珠（發想）Demo Config：產線 99（發想）、系列 A（2026-12-03）
// 依 Demogame規範：遊戲名稱、盤面、權重、Paytable 與 Feature 參數一律由此取得。數值照原型（spiral-temple-slot.zip）；發想不調 RTP。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明：
//   rows：5 軸 × 5 列；frog_cell＝正中央玉蛙嘴（固定不轉）；track_order：螺旋石槽第 1～24 格依序對應的 [列, 軸]（左上石洞口 → 順時針往內 → 玉蛙嘴）
//   symbol_codes：0～3 彩珠 Q 紅／J 綠／A 藍／K 紫、4 M2 蜻蜓、5 M1 金蛙王、6 WW 彩虹珠（百搭）、7 C1 金蓮花（Scatter）、8 C2 金幣珠
//   pay_table：沿石槽順序連 3／4／5／6／7+ 顆（× 押注），再乘當下連鎖倍數；全部是 WW 時照 all_wild_pays_as（M1）算；C1、C2 會斷開珠鏈
//   symbol_weights：每格獨立抽符號的權重（bg／fg；fg 不出 C1、C2 較多）；C2 再依 coin.weights_bg／fg 抽面額 coin.values（× 押注）
//   clump：成團機率。refill（> 0）＝連鎖補進來的新珠有這個機率直接複製石槽上相鄰那顆（只複製彩珠／M1／M2）；
//     stop（< 0）＝停輪盤面抽到和相鄰同一種時有 |值| 機率重抽一次（讓停輪盤面不要一開始就太滿）
//   cascade_ladder：連鎖倍數；bg 每轉歸零、第 1～5 次消除 x1 x2 x3 x5 x8 之後停在 x8；fg 整場不歸零 x1～x20 到頂停住
//   連鎖：中獎珠子消除 → 後面的珠子沿石槽往前補位、新珠從石洞口補進來 → 石洞再推一格，第 24 格那顆被推進玉蛙嘴（C2 → 面額 × 當下連鎖倍數 × 祭典金幣倍數）
//   frog_shot：一轉停輪後沒中獎時，prob 機率玉蛙吐 1～2 顆 WW（shot_weights），插在「已有 2 顆相連同色」旁邊（找不到才隨機），插入點前段往石洞口退、最前面一顆被推出石槽
//   free_spins：一轉內累計看到的 C1（停輪＋連鎖中補進來的，被吞／被推出也算）≥ min_scatter → 金蓮祭典 spins 轉，每多 1 顆 +extra_per_scatter；祭典中不出 C1（不再觸發）
//   rune：祭典中單轉連鎖 ≥ cascades 次點亮 1 個玉石符文，count 個全亮 → +extra_spins 轉、之後吞金幣 × coin_mult
//   buy_feature：購買價 cost_multiplier × 押注（100x 暫定）；進場盤剛好 scatter 顆 C1 且不得分、不吐珠，進祭典 spins 轉
//   max_win：單一回合（含祭典）最高 × 押注；cascade_guard：單轉最多消除次數（防呆）
//   jackpot：OP Jackpot，照抄 H032 亡靈派對 config_01A.js（JP0100 第 28 組＋SCR）；觸發符號 C1：每一轉結束時盤面上有 C1 就判定；Demo 示意用，批次模擬不含彩金
//   bet_options：同 01 地區
window.JADE_FROG_CONFIG_99A = {
  "config_name": "99A",
  "product_line": "99",
  "series": "A",
  "game_id": "",
  "description": "玉蛙連珠（發想）Demo Config：產線 99、系列 A。只有自然機率（Card System 未實作），base 放全部內容、tiers 只有一層 base。",
  "default_tier": "base",
  "tier_rule": "不分押注層級：只有自然機率一層 base；一般押注＋Buy Feature 100x（暫定）。",
  "base": {
    "game_id": "",
    "display_name": "Jade Frog Beads",
    "game_name_zh": "玉蛙連珠",
    "excel_version": "0.1.0.0",
    "config_code": "99A",
    "rtp_label": "Base",
    "game_type": "Video Slot - Cluster Pay / Cascade / Cascade Multiplier",
    "reel_num": 5,
    "window_size": 5,
    "rows": [
      5,
      5,
      5,
      5,
      5
    ],
    "track_len": 24,
    "track_order": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        1,
        4
      ],
      [
        2,
        4
      ],
      [
        3,
        4
      ],
      [
        4,
        4
      ],
      [
        4,
        3
      ],
      [
        4,
        2
      ],
      [
        4,
        1
      ],
      [
        4,
        0
      ],
      [
        3,
        0
      ],
      [
        2,
        0
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        3,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        1
      ],
      [
        2,
        1
      ]
    ],
    "frog_cell": [
      2,
      2
    ],
    "symbol_codes": [
      "Q",
      "J",
      "A",
      "K",
      "M2",
      "M1",
      "WW",
      "C1",
      "C2"
    ],
    "symbol_names_zh": [
      "紅珠",
      "綠珠",
      "藍珠",
      "紫珠",
      "蜻蜓",
      "金蛙王",
      "彩虹珠（百搭）",
      "金蓮花（Scatter）",
      "金幣珠"
    ],
    "symbol_names_en": [
      "RED BEAD",
      "GREEN BEAD",
      "BLUE BEAD",
      "PURPLE BEAD",
      "DRAGONFLY",
      "GOLDEN FROG KING",
      "RAINBOW BEAD (WILD)",
      "GOLDEN LOTUS (SCATTER)",
      "GOLD COIN BEAD"
    ],
    "symbol_icons": [
      "🔴",
      "🟢",
      "🔵",
      "🟣",
      "🦋",
      "🐸",
      "🌈",
      "🪷",
      "🪙"
    ],
    "bead_count": 6,
    "wild_index": 6,
    "scatter_index": 7,
    "coin_index": 8,
    "all_wild_pays_as": 5,
    "base_bet": 1,
    "min_cluster": 3,
    "pay_table": [
      [
        0.01,
        0.02,
        0.03,
        0.05,
        0.12
      ],
      [
        0.01,
        0.02,
        0.03,
        0.05,
        0.12
      ],
      [
        0.01,
        0.02,
        0.035,
        0.07,
        0.18
      ],
      [
        0.01,
        0.02,
        0.035,
        0.07,
        0.18
      ],
      [
        0.025,
        0.05,
        0.12,
        0.35,
        0.9
      ],
      [
        0.04,
        0.1,
        0.25,
        0.7,
        1.8
      ],
      [
        0,
        0,
        0,
        0,
        0
      ],
      [
        0,
        0,
        0,
        0,
        0
      ],
      [
        0,
        0,
        0,
        0,
        0
      ]
    ],
    "symbol_weights": {
      "bg": [
        200,
        200,
        190,
        190,
        70,
        50,
        25,
        12,
        8
      ],
      "fg": [
        200,
        200,
        190,
        190,
        70,
        50,
        25,
        0,
        18
      ]
    },
    "clump": {
      "bg_stop": -0.4,
      "bg_refill": 0.45,
      "fg_stop": -0.2,
      "fg_refill": 0.325
    },
    "coin": {
      "values": [
        1,
        2,
        3,
        5,
        8,
        10,
        15,
        20
      ],
      "weights_bg": [
        60,
        20,
        10,
        5,
        2.5,
        1.5,
        0.7,
        0.3
      ],
      "weights_fg": [
        20,
        20,
        18,
        14,
        10,
        8,
        6,
        4
      ]
    },
    "cascade_ladder": {
      "bg": [
        1,
        2,
        3,
        5,
        8
      ],
      "fg": [
        1,
        2,
        3,
        5,
        8,
        10,
        12,
        15,
        20
      ]
    },
    "frog_shot": {
      "prob_bg": 0.28,
      "prob_fg": 0.28,
      "shots": [
        1,
        2
      ],
      "shot_weights": [
        70,
        30
      ]
    },
    "free_spins": {
      "min_scatter": 3,
      "spins": 10,
      "extra_per_scatter": 2
    },
    "rune": {
      "cascades": 3,
      "count": 4,
      "extra_spins": 3,
      "coin_mult": 2
    },
    "buy_feature": {
      "cost_multiplier": 100,
      "scatter": 3
    },
    "max_win": 5000,
    "cascade_guard": 80,
    "jackpot": {
      "enabled": true,
      "source": "OP Jackpot/JP0100A／B／C.xlsm 第 28 組＋Jackpot Game Script.xlsx v1＋H032197A_Bet2.xlsx OP Jackpot SCR",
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
        500000,
        100000
      ],
      "fixed_x": {
        "1": [
          50,
          10
        ],
        "2": [
          50,
          10
        ],
        "75": [
          75,
          15
        ],
        "300": [
          300,
          60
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
            0,
            0
          ],
          "rtp": {
            "1": [
              0,
              0,
              0.008,
              0.012
            ],
            "2": [
              0,
              0,
              0.008,
              0.012
            ],
            "75": [
              0,
              0,
              0.016,
              0.024
            ],
            "300": [
              0,
              0,
              0.02,
              0.02
            ]
          }
        }
      },
      "threshold": 10000000000,
      "scr": {
        "NB_Newbie": 3392220000,
        "NB": 3376520000,
        "EB": 3850930000,
        "BF": 36989800000,
        "SF": 36985000000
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
      }
    },
    "bet_options": [
      1,
      2,
      3,
      4,
      5,
      6,
      8,
      10,
      12,
      16,
      20,
      30,
      40,
      60,
      100,
      200,
      300,
      600,
      1000,
      1500,
      2000,
      3000,
      5000
    ],
    "initial_balance": 100000
  },
  "tiers": {
    "base": {
      "source": "0.1.0.0 初版：數值照原型（spiral-temple-slot.zip）；BF 100x 暫定；OP Jackpot 沿用 H032 亡靈派對（2026-12-03）",
      "game_id": "",
      "excel_version": "0.1.0.0"
    }
  }
};
