// 撲克連消（發想）Demo Config：產線 99（發想）、系列 A（2026-12-01）
// 依 Demogame規範：遊戲名稱、盤面、輪帶、權重、Paytable 與 Feature 參數一律由此取得。RTP 為本機 JS 粗估（自然機率 NB 約 96%，不含彩金；BF 50x 待重估），非正式模擬。
// 只有自然機率（Card System 未實作）：base 放全部內容，tiers 只有一層 base；使用時 base 疊上 tiers.base（source 不疊入）。
// 欄位說明：
//   rows：每輪可見格數 3／4／5／5／4／3 → 3600 Ways；reel_strips：各輪輪帶（符號索引，停輪均勻抽位置；R1～R5 1 顆 C1、R6 輪帶 1.5 倍長 2 顆 C1；第 1～3、5 輪單張，第 4 輪 2 張、第 6 輪 3 張一疊）
//   symbol_codes：0～3 高分 M1～M4、4～7 低分 A／K／Q／J（同 H045 幸運鑽石）、8 WW（百搭）、9 W2（超級百搭）、10 C1（小丑＝Scatter）
//   pay_table：每條 Way 賠率（× 押注），欄位＝3／4／5／6 連；PG 賞金大對決（同 H015 賞金列車）賠率 × 0.43（多了特色框倍數與較多金框，原賠率 RTP 過高）
//   refill_weights：消除後原地補牌的符號權重（依 symbol_codes 0～7，8 種均等，補牌不出 C1）
//   gold：金框（第 3～4 輪一般符號，同賞金大對決；停輪與補牌各格獨立 prob 機率）；金框中獎消除時原地變 WW
//   super_wild：金框變百搭時改變 W2 的機率（BG／FG）；step_weights：每張 W2 推進特色框 1～3 階的權重
//   base_ladder：連消倍數 bg／fg 兩組（BG 第 1～5 次 x1 x2 x3 x5 x10；FG 第 1～4 次 x2 x4 x6 x10）；
//   feature_ladder：特色框倍數 bg／fg 兩組（連消倍數走完後，或出現 W2 之後）；BG x10～x1000、FG x20～x1000（使用者指定 12/01）
//   free_spins：C1 數 → FG 局數（5 顆以上算 5；FG 中不再觸發）
//   free_game：開場特色框 fg[intro_frame]（x20）、整場累積；min_frame＝保證至少累積到 fg[2]（x40），frame_spare＝最後 2 局前達成；
//     min_win＝整場保底 25～30 倍押注（不足整場重跑，上限 max_tries）；big_win／big_keep＝超過 80 倍的場次只有 5% 採用、其餘重跑
//   buy_feature：購買價 cost_multiplier × 押注（50x，同 H045；FG 保底＋大獎篩選讓平均約 60x，BF RTP 約 120%，待使用者決定）；進場盤 R1～R3 用 entry_strips（每輪剛好 1 顆 C1、三輪符號互不重複 → 不得分），R4～R6 用一般輪帶；
//     進場盤 C1 顆數決定 FG 局數（同自然觸發），進場盤一樣打金幣
//   jackpot：OP Jackpot，接共用模板 window.demogameJackpot（彩金列、金幣飛寶箱、12 選 3 選幣都由 demogame_common.js 做）；觸發符號 C1：
//     BG／BF 進場盤／FG 每一轉盤面有 C1 就判定一次；參數與 SCR 沿用 H032 亡靈派對（JP0100 第 28 組），押注 ≥ unlock_bet 用 B 系列（GRAND／MAJOR 可中），未滿用 C 系列（鎖住、灰色）；
//     Demo 彩金只是示意、批次模擬不含；bet_options 同 01 地區（H045／H050 Demo）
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
      [0.5, 1, 1.5, 2.5],
      [0.4, 0.75, 1, 1.5],
      [0.25, 0.5, 0.75, 1],
      [0.25, 0.5, 0.75, 1],
      [0.1, 0.2, 0.3, 0.5],
      [0.1, 0.2, 0.3, 0.5],
      [0.05, 0.1, 0.15, 0.25],
      [0.05, 0.1, 0.15, 0.25]
    ],
    "reel_strips": [
      [2, 3, 5, 2, 6, 1, 7, 1, 2, 6, 3, 4, 4, 4, 0, 0, 6, 6, 6, 5, 0, 7, 2, 2, 6, 7, 0, 4, 5, 3, 1, 2, 0, 10, 0, 4, 1, 3, 3, 7, 7, 7, 7, 3, 1, 2, 1, 4, 3, 4, 1, 0, 6, 5, 5, 1, 5, 5, 0, 2, 3, 6, 4, 7, 5],
      [3, 1, 0, 6, 6, 0, 6, 4, 1, 0, 1, 7, 5, 4, 3, 2, 1, 5, 0, 7, 4, 7, 3, 7, 4, 1, 0, 3, 1, 5, 4, 2, 2, 5, 4, 4, 0, 3, 0, 6, 5, 2, 5, 5, 2, 3, 7, 6, 3, 4, 2, 1, 6, 5, 7, 6, 0, 6, 3, 10, 1, 7, 2, 7, 2],
      [2, 1, 2, 2, 3, 2, 0, 6, 0, 1, 5, 3, 2, 6, 0, 5, 0, 3, 4, 6, 7, 0, 3, 5, 2, 6, 7, 7, 0, 4, 4, 7, 6, 7, 3, 1, 4, 2, 10, 5, 7, 1, 1, 1, 4, 6, 7, 0, 2, 7, 3, 4, 5, 1, 6, 5, 4, 3, 4, 3, 6, 1, 0, 5, 5],
      [3, 3, 0, 0, 3, 3, 0, 0, 6, 6, 7, 7, 0, 0, 5, 5, 4, 4, 7, 7, 6, 6, 2, 2, 1, 1, 3, 3, 5, 5, 1, 1, 7, 7, 1, 1, 5, 5, 7, 7, 2, 2, 3, 3, 6, 6, 4, 4, 1, 1, 0, 0, 6, 6, 2, 2, 5, 5, 4, 4, 2, 2, 4, 4, 10],
      [2, 4, 2, 4, 2, 1, 0, 2, 1, 5, 2, 1, 6, 4, 5, 7, 3, 2, 6, 2, 0, 4, 0, 7, 5, 1, 5, 6, 7, 5, 0, 3, 4, 7, 5, 0, 4, 6, 3, 4, 0, 5, 3, 1, 3, 7, 6, 5, 0, 1, 6, 7, 3, 6, 0, 3, 7, 3, 1, 2, 7, 4, 10, 6, 1],
      [2, 2, 2, 3, 3, 3, 6, 6, 6, 4, 4, 4, 5, 5, 5, 6, 6, 6, 3, 3, 3, 0, 0, 0, 2, 2, 2, 1, 1, 1, 4, 4, 4, 2, 2, 2, 3, 3, 3, 0, 0, 0, 1, 1, 1, 4, 4, 4, 2, 2, 2, 0, 0, 0, 5, 5, 5, 7, 7, 7, 6, 6, 6, 3, 3, 3, 5, 5, 5, 10, 5, 5, 5, 7, 7, 7, 4, 4, 4, 6, 6, 6, 10, 0, 0, 0, 7, 7, 7, 1, 1, 1, 7, 7, 7, 1, 1, 1]
    ],
    "refill_weights": [1, 1, 1, 1, 2, 2, 2, 2],
    "gold": {
      "reels": [2, 3],
      "prob": 0.3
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
    "base_ladder": {
      "bg": [1, 2, 3, 5, 10],
      "fg": [2, 4, 6, 10]
    },
    "feature_ladder": {
      "bg": [10, 20, 30, 40, 50, 100, 200, 300, 400, 500, 1000],
      "fg": [20, 30, 40, 50, 100, 200, 300, 400, 500, 1000]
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
      "enabled": true,
      "source": "OP Jackpot/JP0100A／B／C.xlsm 第 28 組＋Jackpot Game Script.xlsx v1＋H032197A_Bet2.xlsx OP Jackpot SCR（沿用 H032 亡靈派對，示意用）",
      "names": [
        "GRAND",
        "MAJOR",
        "MINOR",
        "MINI"
      ],
      "unlock_bet": 2,
      "bet_key": [1, 2, 75, 300],
      "seed": [1000, 200],
      "fixed_x": {
        "1": [50, 10],
        "2": [50, 10],
        "75": [75, 15],
        "300": [300, 60]
      },
      "series": {
        "A": {
          "inc": [0.0035, 0.005],
          "rtp": {
            "1": [0.0035, 0.005, 0.008, 0.012],
            "2": [0.0035, 0.005, 0.008, 0.012],
            "75": [0.0035, 0.005, 0.016, 0.024],
            "300": [0.0035, 0.005, 0.02, 0.02]
          }
        },
        "B": {
          "inc": [0.0035, 0.005],
          "rtp": {
            "1": [0.01, 0.01, 0.008, 0.012],
            "2": [0.01, 0.01, 0.008, 0.012],
            "75": [0.01, 0.01, 0.008, 0.012],
            "300": [0.01, 0.01, 0.01, 0.01]
          }
        },
        "C": {
          "inc": [0, 0],
          "rtp": {
            "1": [0, 0, 0.008, 0.012],
            "2": [0, 0, 0.008, 0.012],
            "75": [0, 0, 0.016, 0.024],
            "300": [0, 0, 0.02, 0.02]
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
            [0, 0, 3, 2],
            [0, 0, 3, 1],
            [0, 0, 3, 2],
            [0, 0, 3, 2]
          ],
          "3": [
            [0, 0, 2, 3],
            [0, 0, 1, 3],
            [0, 0, 2, 3],
            [0, 0, 2, 3]
          ]
        },
        "B": {
          "0": [
            [3, 2, 2, 2],
            [3, 2, 2, 1],
            [3, 2, 1, 2],
            [3, 1, 2, 2]
          ],
          "1": [
            [2, 3, 2, 2],
            [2, 3, 2, 1],
            [2, 3, 1, 2],
            [1, 3, 2, 2]
          ],
          "2": [
            [2, 2, 3, 2],
            [2, 2, 3, 1],
            [2, 1, 3, 2],
            [1, 2, 3, 2]
          ],
          "3": [
            [2, 2, 2, 3],
            [2, 2, 1, 3],
            [2, 1, 2, 3],
            [1, 2, 2, 3]
          ]
        }
      }
    },
    "card_system": {
      "enabled": true,
      "retry_limit": 10000,
      "weight_threshold": 1000000000,
      "note": "卡片倍率線型＝PG 賞金大對決（BG：側錄 10,463 局未進 FG 的局；FG／BF：35 場平滑），傾斜到 BG RTP 70.28%、FG 平均 58.5x、BF 平均 48x；Hit Rate 28.6%、FG 1/227.3；自然機率 < 0.05% 的區間不配權重；BG Trigger Cap 90x",
      "profiles": {
        "oldhand": {
          "base_game": [
            {
              "type": "range",
              "min": -1,
              "max": 0,
              "weight": 714000000
            },
            {
              "type": "range",
              "min": 0,
              "max": 1,
              "weight": 185552852
            },
            {
              "type": "range",
              "min": 1,
              "max": 2,
              "weight": 32820552
            },
            {
              "type": "range",
              "min": 2,
              "max": 3,
              "weight": 15368188
            },
            {
              "type": "range",
              "min": 3,
              "max": 4,
              "weight": 8198207
            },
            {
              "type": "range",
              "min": 4,
              "max": 5,
              "weight": 7058765
            },
            {
              "type": "range",
              "min": 5,
              "max": 6,
              "weight": 4600126
            },
            {
              "type": "range",
              "min": 6,
              "max": 7,
              "weight": 4819896
            },
            {
              "type": "range",
              "min": 7,
              "max": 8,
              "weight": 4234392
            },
            {
              "type": "range",
              "min": 8,
              "max": 9,
              "weight": 3742682
            },
            {
              "type": "range",
              "min": 9,
              "max": 10,
              "weight": 1319015
            },
            {
              "type": "range",
              "min": 10,
              "max": 15,
              "weight": 5006140
            },
            {
              "type": "range",
              "min": 15,
              "max": 20,
              "weight": 2681458
            },
            {
              "type": "range",
              "min": 20,
              "max": 25,
              "weight": 1038382
            },
            {
              "type": "range",
              "min": 25,
              "max": 30,
              "weight": 1252853
            },
            {
              "type": "range",
              "min": 30,
              "max": 35,
              "weight": 1468241
            },
            {
              "type": "range",
              "min": 35,
              "max": 40,
              "weight": 1052978
            },
            {
              "type": "range",
              "min": 40,
              "max": 45,
              "weight": 0
            },
            {
              "type": "range",
              "min": 45,
              "max": 50,
              "weight": 635845
            },
            {
              "type": "range",
              "min": 50,
              "max": 60,
              "weight": 106379
            },
            {
              "type": "range",
              "min": 60,
              "max": 70,
              "weight": 213726
            },
            {
              "type": "range",
              "min": 70,
              "max": 80,
              "weight": 214560
            },
            {
              "type": "range",
              "min": 80,
              "max": 90,
              "weight": 215291
            },
            {
              "type": "range",
              "min": 90,
              "max": 100,
              "weight": 0
            },
            {
              "type": "range",
              "min": 100,
              "max": 120,
              "weight": 0
            },
            {
              "type": "range",
              "min": 120,
              "max": 140,
              "weight": 0
            },
            {
              "type": "range",
              "min": 140,
              "max": 160,
              "weight": 0
            },
            {
              "type": "range",
              "min": 160,
              "max": 180,
              "weight": 0
            },
            {
              "type": "range",
              "min": 180,
              "max": 200,
              "weight": 0
            },
            {
              "type": "range",
              "min": 200,
              "max": 250,
              "weight": 0
            },
            {
              "type": "range",
              "min": 250,
              "max": 300,
              "weight": 0
            },
            {
              "type": "range",
              "min": 300,
              "max": 350,
              "weight": 0
            },
            {
              "type": "range",
              "min": 350,
              "max": 400,
              "weight": 0
            },
            {
              "type": "range",
              "min": 400,
              "max": 450,
              "weight": 0
            },
            {
              "type": "range",
              "min": 450,
              "max": 500,
              "weight": 0
            },
            {
              "type": "range",
              "min": 500,
              "max": 550,
              "weight": 0
            },
            {
              "type": "range",
              "min": 550,
              "max": 600,
              "weight": 0
            },
            {
              "type": "range",
              "min": 600,
              "max": 650,
              "weight": 0
            },
            {
              "type": "range",
              "min": 650,
              "max": 700,
              "weight": 0
            },
            {
              "type": "range",
              "min": 700,
              "max": 750,
              "weight": 0
            },
            {
              "type": "range",
              "min": 750,
              "max": 800,
              "weight": 0
            },
            {
              "type": "range",
              "min": 800,
              "max": 850,
              "weight": 0
            },
            {
              "type": "range",
              "min": 850,
              "max": 900,
              "weight": 0
            },
            {
              "type": "range",
              "min": 900,
              "max": 950,
              "weight": 0
            },
            {
              "type": "range",
              "min": 950,
              "max": 1000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 1000,
              "max": 2000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 2000,
              "max": 3000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 3000,
              "max": 4000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 4000,
              "max": 5000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 5000,
              "max": 6000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 6000,
              "max": 7000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 7000,
              "max": 8000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 8000,
              "max": 9000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 9000,
              "max": 10000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 10000,
              "max": 20000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 20000,
              "max": 30000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 30000,
              "max": 40000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 40000,
              "max": 50000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 50000,
              "max": 60000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 60000,
              "max": 70000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 70000,
              "max": 80000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 80000,
              "max": 90000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 90000,
              "max": 100000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 100000,
              "max": 9999999,
              "weight": 0
            },
            {
              "type": "free_game",
              "min": -1,
              "max": 90,
              "weight": 4399472
            }
          ],
          "free_game": [
            {
              "type": "range",
              "min": -1,
              "max": 0,
              "weight": 0
            },
            {
              "type": "range",
              "min": 0,
              "max": 1,
              "weight": 14814432
            },
            {
              "type": "range",
              "min": 1,
              "max": 2,
              "weight": 21669102
            },
            {
              "type": "range",
              "min": 2,
              "max": 3,
              "weight": 34362576
            },
            {
              "type": "range",
              "min": 3,
              "max": 4,
              "weight": 17849496
            },
            {
              "type": "range",
              "min": 4,
              "max": 5,
              "weight": 6132417
            },
            {
              "type": "range",
              "min": 5,
              "max": 6,
              "weight": 12554701
            },
            {
              "type": "range",
              "min": 6,
              "max": 7,
              "weight": 6400531
            },
            {
              "type": "range",
              "min": 7,
              "max": 8,
              "weight": 6515973
            },
            {
              "type": "range",
              "min": 8,
              "max": 9,
              "weight": 13223457
            },
            {
              "type": "range",
              "min": 9,
              "max": 10,
              "weight": 33502361
            },
            {
              "type": "range",
              "min": 10,
              "max": 15,
              "weight": 69226539
            },
            {
              "type": "range",
              "min": 15,
              "max": 20,
              "weight": 93694878
            },
            {
              "type": "range",
              "min": 20,
              "max": 25,
              "weight": 104053441
            },
            {
              "type": "range",
              "min": 25,
              "max": 30,
              "weight": 68509116
            },
            {
              "type": "range",
              "min": 30,
              "max": 35,
              "weight": 31078029
            },
            {
              "type": "range",
              "min": 35,
              "max": 40,
              "weight": 31615592
            },
            {
              "type": "range",
              "min": 40,
              "max": 45,
              "weight": 32099844
            },
            {
              "type": "range",
              "min": 45,
              "max": 50,
              "weight": 48793068
            },
            {
              "type": "range",
              "min": 50,
              "max": 60,
              "weight": 82756855
            },
            {
              "type": "range",
              "min": 60,
              "max": 70,
              "weight": 84467054
            },
            {
              "type": "range",
              "min": 70,
              "max": 80,
              "weight": 34366073
            },
            {
              "type": "range",
              "min": 80,
              "max": 90,
              "weight": 0
            },
            {
              "type": "range",
              "min": 90,
              "max": 100,
              "weight": 17681999
            },
            {
              "type": "range",
              "min": 100,
              "max": 120,
              "weight": 35989303
            },
            {
              "type": "range",
              "min": 120,
              "max": 140,
              "weight": 18363042
            },
            {
              "type": "range",
              "min": 140,
              "max": 160,
              "weight": 9342436
            },
            {
              "type": "range",
              "min": 160,
              "max": 180,
              "weight": 18968337
            },
            {
              "type": "range",
              "min": 180,
              "max": 200,
              "weight": 9613371
            },
            {
              "type": "range",
              "min": 200,
              "max": 250,
              "weight": 0
            },
            {
              "type": "range",
              "min": 250,
              "max": 300,
              "weight": 0
            },
            {
              "type": "range",
              "min": 300,
              "max": 350,
              "weight": 0
            },
            {
              "type": "range",
              "min": 350,
              "max": 400,
              "weight": 10436270
            },
            {
              "type": "range",
              "min": 400,
              "max": 450,
              "weight": 21184920
            },
            {
              "type": "range",
              "min": 450,
              "max": 500,
              "weight": 10734787
            },
            {
              "type": "range",
              "min": 500,
              "max": 550,
              "weight": 0
            },
            {
              "type": "range",
              "min": 550,
              "max": 600,
              "weight": 0
            },
            {
              "type": "range",
              "min": 600,
              "max": 650,
              "weight": 0
            },
            {
              "type": "range",
              "min": 650,
              "max": 700,
              "weight": 0
            },
            {
              "type": "range",
              "min": 700,
              "max": 750,
              "weight": 0
            },
            {
              "type": "range",
              "min": 750,
              "max": 800,
              "weight": 0
            },
            {
              "type": "range",
              "min": 800,
              "max": 850,
              "weight": 0
            },
            {
              "type": "range",
              "min": 850,
              "max": 900,
              "weight": 0
            },
            {
              "type": "range",
              "min": 900,
              "max": 950,
              "weight": 0
            },
            {
              "type": "range",
              "min": 950,
              "max": 1000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 1000,
              "max": 2000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 2000,
              "max": 3000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 3000,
              "max": 4000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 4000,
              "max": 5000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 5000,
              "max": 6000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 6000,
              "max": 7000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 7000,
              "max": 8000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 8000,
              "max": 9000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 9000,
              "max": 10000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 10000,
              "max": 20000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 20000,
              "max": 30000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 30000,
              "max": 40000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 40000,
              "max": 50000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 50000,
              "max": 60000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 60000,
              "max": 70000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 70000,
              "max": 80000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 80000,
              "max": 90000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 90000,
              "max": 100000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 100000,
              "max": 9999999,
              "weight": 0
            }
          ],
          "buy_feature": [
            {
              "type": "range",
              "min": -1,
              "max": 0,
              "weight": 0
            },
            {
              "type": "range",
              "min": 0,
              "max": 1,
              "weight": 24636547
            },
            {
              "type": "range",
              "min": 1,
              "max": 2,
              "weight": 32225223
            },
            {
              "type": "range",
              "min": 2,
              "max": 3,
              "weight": 47761633
            },
            {
              "type": "range",
              "min": 3,
              "max": 4,
              "weight": 23709407
            },
            {
              "type": "range",
              "min": 4,
              "max": 5,
              "weight": 7860371
            },
            {
              "type": "range",
              "min": 5,
              "max": 6,
              "weight": 15650038
            },
            {
              "type": "range",
              "min": 6,
              "max": 7,
              "weight": 7794065
            },
            {
              "type": "range",
              "min": 7,
              "max": 8,
              "weight": 7771594
            },
            {
              "type": "range",
              "min": 8,
              "max": 9,
              "weight": 15499202
            },
            {
              "type": "range",
              "min": 9,
              "max": 10,
              "weight": 38650164
            },
            {
              "type": "range",
              "min": 10,
              "max": 15,
              "weight": 76832551
            },
            {
              "type": "range",
              "min": 15,
              "max": 20,
              "weight": 99136297
            },
            {
              "type": "range",
              "min": 20,
              "max": 25,
              "weight": 106147136
            },
            {
              "type": "range",
              "min": 25,
              "max": 30,
              "weight": 67926859
            },
            {
              "type": "range",
              "min": 30,
              "max": 35,
              "weight": 30076978
            },
            {
              "type": "range",
              "min": 35,
              "max": 40,
              "weight": 29979384
            },
            {
              "type": "range",
              "min": 40,
              "max": 45,
              "weight": 29896963
            },
            {
              "type": "range",
              "min": 45,
              "max": 50,
              "weight": 44732608
            },
            {
              "type": "range",
              "min": 50,
              "max": 60,
              "weight": 74303319
            },
            {
              "type": "range",
              "min": 60,
              "max": 70,
              "weight": 74019580
            },
            {
              "type": "range",
              "min": 70,
              "max": 80,
              "weight": 29512552
            },
            {
              "type": "range",
              "min": 80,
              "max": 90,
              "weight": 0
            },
            {
              "type": "range",
              "min": 90,
              "max": 100,
              "weight": 14678288
            },
            {
              "type": "range",
              "min": 100,
              "max": 120,
              "weight": 29263683
            },
            {
              "type": "range",
              "min": 120,
              "max": 140,
              "weight": 14575328
            },
            {
              "type": "range",
              "min": 140,
              "max": 160,
              "weight": 7264230
            },
            {
              "type": "range",
              "min": 160,
              "max": 180,
              "weight": 14486709
            },
            {
              "type": "range",
              "min": 180,
              "max": 200,
              "weight": 7225549
            },
            {
              "type": "range",
              "min": 200,
              "max": 250,
              "weight": 0
            },
            {
              "type": "range",
              "min": 250,
              "max": 300,
              "weight": 0
            },
            {
              "type": "range",
              "min": 300,
              "max": 350,
              "weight": 0
            },
            {
              "type": "range",
              "min": 350,
              "max": 400,
              "weight": 7115489
            },
            {
              "type": "range",
              "min": 400,
              "max": 450,
              "weight": 14190765
            },
            {
              "type": "range",
              "min": 450,
              "max": 500,
              "weight": 7077488
            },
            {
              "type": "range",
              "min": 500,
              "max": 550,
              "weight": 0
            },
            {
              "type": "range",
              "min": 550,
              "max": 600,
              "weight": 0
            },
            {
              "type": "range",
              "min": 600,
              "max": 650,
              "weight": 0
            },
            {
              "type": "range",
              "min": 650,
              "max": 700,
              "weight": 0
            },
            {
              "type": "range",
              "min": 700,
              "max": 750,
              "weight": 0
            },
            {
              "type": "range",
              "min": 750,
              "max": 800,
              "weight": 0
            },
            {
              "type": "range",
              "min": 800,
              "max": 850,
              "weight": 0
            },
            {
              "type": "range",
              "min": 850,
              "max": 900,
              "weight": 0
            },
            {
              "type": "range",
              "min": 900,
              "max": 950,
              "weight": 0
            },
            {
              "type": "range",
              "min": 950,
              "max": 1000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 1000,
              "max": 2000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 2000,
              "max": 3000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 3000,
              "max": 4000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 4000,
              "max": 5000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 5000,
              "max": 6000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 6000,
              "max": 7000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 7000,
              "max": 8000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 8000,
              "max": 9000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 9000,
              "max": 10000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 10000,
              "max": 20000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 20000,
              "max": 30000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 30000,
              "max": 40000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 40000,
              "max": 50000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 50000,
              "max": 60000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 60000,
              "max": 70000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 70000,
              "max": 80000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 80000,
              "max": 90000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 90000,
              "max": 100000,
              "weight": 0
            },
            {
              "type": "range",
              "min": 100000,
              "max": 9999999,
              "weight": 0
            }
          ]
        }
      }
    },
    "cascade_guard": 300,
    "bet_options": [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 30, 40, 60, 100, 200, 300, 600, 1000, 1500, 2000, 3000, 5000],
    "initial_balance": 100000
  },
  "tiers": {
    "base": {
      "source": "0.1.0.0 第 2 項：6 輪 3600 Ways、符號同 H045、賠率 H015 × 0.4、加 BF 50x、特色框改 BG x10～x1000／FG x20～x1000、FG 連消倍數 x2 x4 x6 x10、OP Jackpot 接共用模板（參數沿用 H032）、押注選項同 01（2026-12-01）；第 3 項數學初步設計 V4：對標 PG 賞金大對決，金框第 3～4 輪 25%、補牌均等、R6 兩顆 C1（2026-12-03）；第 4 項 P1：照優先序調，符號權重拉平、第 4～6 輪 3／3／4 張一疊、賠率 × 0.455（2026-12-04，本機 96 萬局 RTP 約 96.2%）",
      "game_id": "",
      "excel_version": "0.1.0.0"
    }
  }
};
