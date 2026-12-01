const data = {
  "game_id": "",
  "parsheet_id": "H027192",
  "config_type": "rtp_variant",
  "config_code": "92A",
  "model": "H027192",
  "jackpot": {"enabled":true,"source":"示意用：參數全部直接沿用 H032 亡靈派對 config（JP0100 第 28 組）；Demo 彩金只是示意，非正式工作簿","names":["GRAND","MAJOR","MINOR","MINI"],"unlock_bet":2,"bet_key":[1,2,75,300],"seed":[1000.0,200.0],"fixed_x":{"1":[50.0,10.0],"2":[50.0,10.0],"75":[75.0,15.0],"300":[300.0,60.0]},"series":{"A":{"inc":[0.0035,0.005],"rtp":{"1":[0.0035,0.005,0.008,0.012],"2":[0.0035,0.005,0.008,0.012],"75":[0.0035,0.005,0.016,0.024],"300":[0.0035,0.005,0.02,0.02]}},"B":{"inc":[0.0035,0.005],"rtp":{"1":[0.01,0.01,0.008,0.012],"2":[0.01,0.01,0.008,0.012],"75":[0.01,0.01,0.008,0.012],"300":[0.01,0.01,0.01,0.01]}},"C":{"inc":[0.0,0.0],"rtp":{"1":[0.0,0.0,0.008,0.012],"2":[0.0,0.0,0.008,0.012],"75":[0.0,0.0,0.016,0.024],"300":[0.0,0.0,0.02,0.02]}}},"threshold":10000000000.0,"scr":{"NB_Newbie":3392220000.0,"NB":3376520000.0,"EB":3850930000.0,"BF":36989800000.0,"SF":36985000000.0},"pick_lots":{"A":{"2":[[0,0,3,2],[0,0,3,1],[0,0,3,2],[0,0,3,2]],"3":[[0,0,2,3],[0,0,1,3],[0,0,2,3],[0,0,2,3]]},"B":{"0":[[3,2,2,2],[3,2,2,1],[3,2,1,2],[3,1,2,2]],"1":[[2,3,2,2],[2,3,2,1],[2,3,1,2],[1,3,2,2]],"2":[[2,2,3,2],[2,2,3,1],[2,1,3,2],[1,2,3,2]],"3":[[2,2,2,3],[2,2,1,3],[2,1,2,3],[1,2,2,3]]}}},
  "card_system": {
    "enabled": false,
    "retry_limit": 10000,
    "weight_threshold": 1000000000,
    "card_multiplier_denominator": {
      "normal_bet": "normal_bet_base_cost",
      "extra_bet": "normal_bet_base_cost",
      "buy_feature": "normal_bet_base_cost"
    },
    "fg_entry_cycle_target": {
      "normal_bet": 450.83,
      "extra_bet": 90.166,
      "newbie": {
        "normal_bet": 450.83,
        "extra_bet": 90.166
      }
    },
    "rtp_target": {
      "normal_bet": 0.92,
      "extra_bet": 0.92,
      "buy_feature": 0.925,
      "newbie": {
        "normal_bet": 0.93,
        "extra_bet": 0.93,
        "buy_feature": 0.925
      }
    },
    "normal_bet": {
      "weight_bg": [
        {
          "type": "range",
          "min": -1,
          "max": 0,
          "weight": 719664876
        },
        {
          "type": "range",
          "min": 0,
          "max": 1,
          "weight": 159178800
        },
        {
          "type": "range",
          "min": 1,
          "max": 2,
          "weight": 53147049
        },
        {
          "type": "range",
          "min": 2,
          "max": 3,
          "weight": 21541577
        },
        {
          "type": "range",
          "min": 3,
          "max": 4,
          "weight": 13618626
        },
        {
          "type": "range",
          "min": 4,
          "max": 5,
          "weight": 7256733
        },
        {
          "type": "range",
          "min": 5,
          "max": 6,
          "weight": 4241984
        },
        {
          "type": "range",
          "min": 6,
          "max": 7,
          "weight": 2520962
        },
        {
          "type": "range",
          "min": 7,
          "max": 8,
          "weight": 2315421
        },
        {
          "type": "range",
          "min": 8,
          "max": 9,
          "weight": 1389771
        },
        {
          "type": "range",
          "min": 9,
          "max": 10,
          "weight": 1898251
        },
        {
          "type": "range",
          "min": 10,
          "max": 15,
          "weight": 5272274
        },
        {
          "type": "range",
          "min": 15,
          "max": 20,
          "weight": 2432722
        },
        {
          "type": "range",
          "min": 20,
          "max": 25,
          "weight": 1446158
        },
        {
          "type": "range",
          "min": 25,
          "max": 30,
          "weight": 1019898
        },
        {
          "type": "range",
          "min": 30,
          "max": 35,
          "weight": 642493
        },
        {
          "type": "range",
          "min": 35,
          "max": 40,
          "weight": 548172
        },
        {
          "type": "range",
          "min": 40,
          "max": 45,
          "weight": 377845
        },
        {
          "type": "range",
          "min": 45,
          "max": 50,
          "weight": 290090
        },
        {
          "type": "range",
          "min": 50,
          "max": 60,
          "weight": 399457
        },
        {
          "type": "range",
          "min": 60,
          "max": 70,
          "weight": 257079
        },
        {
          "type": "range",
          "min": 70,
          "max": 80,
          "weight": 176500
        },
        {
          "type": "range",
          "min": 80,
          "max": 90,
          "weight": 113025
        },
        {
          "type": "range",
          "min": 90,
          "max": 100,
          "weight": 82994
        },
        {
          "type": "range",
          "min": 100,
          "max": 120,
          "weight": 97127
        },
        {
          "type": "range",
          "min": 120,
          "max": 140,
          "weight": 57851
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
          "weight": 12265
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
          "weight": 2223062,
          "max": 250
        }
      ],
      "weight_fg": [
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
          "weight": 0
        },
        {
          "type": "range",
          "min": 1,
          "max": 2,
          "weight": 0
        },
        {
          "type": "range",
          "min": 2,
          "max": 3,
          "weight": 0
        },
        {
          "type": "range",
          "min": 3,
          "max": 4,
          "weight": 0
        },
        {
          "type": "range",
          "min": 4,
          "max": 5,
          "weight": 0
        },
        {
          "type": "range",
          "min": 5,
          "max": 6,
          "weight": 0
        },
        {
          "type": "range",
          "min": 6,
          "max": 7,
          "weight": 0
        },
        {
          "type": "range",
          "min": 7,
          "max": 8,
          "weight": 0
        },
        {
          "type": "range",
          "min": 8,
          "max": 9,
          "weight": 0
        },
        {
          "type": "range",
          "min": 9,
          "max": 10,
          "weight": 0
        },
        {
          "type": "range",
          "min": 10,
          "max": 15,
          "weight": 0
        },
        {
          "type": "range",
          "min": 15,
          "max": 20,
          "weight": 0
        },
        {
          "type": "range",
          "min": 20,
          "max": 25,
          "weight": 121513171
        },
        {
          "type": "range",
          "min": 25,
          "max": 30,
          "weight": 98426706
        },
        {
          "type": "range",
          "min": 30,
          "max": 35,
          "weight": 81424228
        },
        {
          "type": "range",
          "min": 35,
          "max": 40,
          "weight": 68910153
        },
        {
          "type": "range",
          "min": 40,
          "max": 45,
          "weight": 58635742
        },
        {
          "type": "range",
          "min": 45,
          "max": 50,
          "weight": 50829075
        },
        {
          "type": "range",
          "min": 50,
          "max": 60,
          "weight": 83802158
        },
        {
          "type": "range",
          "min": 60,
          "max": 70,
          "weight": 66188472
        },
        {
          "type": "range",
          "min": 70,
          "max": 80,
          "weight": 52992992
        },
        {
          "type": "range",
          "min": 80,
          "max": 90,
          "weight": 43460246
        },
        {
          "type": "range",
          "min": 90,
          "max": 100,
          "weight": 35990656
        },
        {
          "type": "range",
          "min": 100,
          "max": 120,
          "weight": 55065093
        },
        {
          "type": "range",
          "min": 120,
          "max": 140,
          "weight": 39501244
        },
        {
          "type": "range",
          "min": 140,
          "max": 160,
          "weight": 29286635
        },
        {
          "type": "range",
          "min": 160,
          "max": 180,
          "weight": 21905302
        },
        {
          "type": "range",
          "min": 180,
          "max": 200,
          "weight": 16737944
        },
        {
          "type": "range",
          "min": 200,
          "max": 250,
          "weight": 27531622
        },
        {
          "type": "range",
          "min": 250,
          "max": 300,
          "weight": 15862985
        },
        {
          "type": "range",
          "min": 300,
          "max": 350,
          "weight": 9485361
        },
        {
          "type": "range",
          "min": 350,
          "max": 400,
          "weight": 6015387
        },
        {
          "type": "range",
          "min": 400,
          "max": 450,
          "weight": 3926299
        },
        {
          "type": "range",
          "min": 450,
          "max": 500,
          "weight": 2631312
        },
        {
          "type": "range",
          "min": 500,
          "max": 550,
          "weight": 1892132
        },
        {
          "type": "range",
          "min": 550,
          "max": 600,
          "weight": 1331275
        },
        {
          "type": "range",
          "min": 600,
          "max": 650,
          "weight": 972887
        },
        {
          "type": "range",
          "min": 650,
          "max": 700,
          "weight": 750037
        },
        {
          "type": "range",
          "min": 700,
          "max": 750,
          "weight": 553572
        },
        {
          "type": "range",
          "min": 750,
          "max": 800,
          "weight": 443711
        },
        {
          "type": "range",
          "min": 800,
          "max": 850,
          "weight": 362670
        },
        {
          "type": "range",
          "min": 850,
          "max": 900,
          "weight": 280198
        },
        {
          "type": "range",
          "min": 900,
          "max": 950,
          "weight": 253841
        },
        {
          "type": "range",
          "min": 950,
          "max": 1000,
          "weight": 188781
        },
        {
          "type": "range",
          "min": 1000,
          "max": 2000,
          "weight": 1524644
        },
        {
          "type": "range",
          "min": 2000,
          "max": 3000,
          "weight": 480806
        },
        {
          "type": "range",
          "min": 3000,
          "max": 4000,
          "weight": 245485
        },
        {
          "type": "range",
          "min": 4000,
          "max": 5000,
          "weight": 150284
        },
        {
          "type": "range",
          "min": 5000,
          "max": 6000,
          "weight": 104456
        },
        {
          "type": "range",
          "min": 6000,
          "max": 7000,
          "weight": 74644
        },
        {
          "type": "range",
          "min": 7000,
          "max": 8000,
          "weight": 55552
        },
        {
          "type": "range",
          "min": 8000,
          "max": 9000,
          "weight": 41350
        },
        {
          "type": "range",
          "min": 9000,
          "max": 10000,
          "weight": 32806
        },
        {
          "type": "range",
          "min": 10000,
          "max": 20000,
          "weight": 138086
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
      "enabled": true
    },
    "extra_bet": {
      "enabled": true,
      "weight_bg": [
        {
          "type": "range",
          "min": -1,
          "max": 0,
          "weight": 726121731
        },
        {
          "type": "range",
          "min": 0,
          "max": 1,
          "weight": 153197553
        },
        {
          "type": "range",
          "min": 1,
          "max": 2,
          "weight": 51496536
        },
        {
          "type": "range",
          "min": 2,
          "max": 3,
          "weight": 21007491
        },
        {
          "type": "range",
          "min": 3,
          "max": 4,
          "weight": 13378673
        },
        {
          "type": "range",
          "min": 4,
          "max": 5,
          "weight": 7177854
        },
        {
          "type": "range",
          "min": 5,
          "max": 6,
          "weight": 4225551
        },
        {
          "type": "range",
          "min": 6,
          "max": 7,
          "weight": 2523596
        },
        {
          "type": "range",
          "min": 7,
          "max": 8,
          "weight": 2340557
        },
        {
          "type": "range",
          "min": 8,
          "max": 9,
          "weight": 1413295
        },
        {
          "type": "range",
          "min": 9,
          "max": 10,
          "weight": 1942963
        },
        {
          "type": "range",
          "min": 10,
          "max": 15,
          "weight": 5496092
        },
        {
          "type": "range",
          "min": 15,
          "max": 20,
          "weight": 2623535
        },
        {
          "type": "range",
          "min": 20,
          "max": 25,
          "weight": 1616610
        },
        {
          "type": "range",
          "min": 25,
          "max": 30,
          "weight": 1181540
        },
        {
          "type": "range",
          "min": 30,
          "max": 35,
          "weight": 767152
        },
        {
          "type": "range",
          "min": 35,
          "max": 40,
          "weight": 677131
        },
        {
          "type": "range",
          "min": 40,
          "max": 45,
          "weight": 484401
        },
        {
          "type": "range",
          "min": 45,
          "max": 50,
          "weight": 384250
        },
        {
          "type": "range",
          "min": 50,
          "max": 60,
          "weight": 555097
        },
        {
          "type": "range",
          "min": 60,
          "max": 70,
          "weight": 382292
        },
        {
          "type": "range",
          "min": 70,
          "max": 80,
          "weight": 280699
        },
        {
          "type": "range",
          "min": 80,
          "max": 90,
          "weight": 193143
        },
        {
          "type": "range",
          "min": 90,
          "max": 100,
          "weight": 151289
        },
        {
          "type": "range",
          "min": 100,
          "max": 120,
          "weight": 195420
        },
        {
          "type": "range",
          "min": 120,
          "max": 140,
          "weight": 131751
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
          "weight": 53798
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
          "weight": 11215037,
          "max": 250
        }
      ],
      "weight_fg": [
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
          "weight": 0
        },
        {
          "type": "range",
          "min": 1,
          "max": 2,
          "weight": 0
        },
        {
          "type": "range",
          "min": 2,
          "max": 3,
          "weight": 0
        },
        {
          "type": "range",
          "min": 3,
          "max": 4,
          "weight": 0
        },
        {
          "type": "range",
          "min": 4,
          "max": 5,
          "weight": 0
        },
        {
          "type": "range",
          "min": 5,
          "max": 6,
          "weight": 0
        },
        {
          "type": "range",
          "min": 6,
          "max": 7,
          "weight": 0
        },
        {
          "type": "range",
          "min": 7,
          "max": 8,
          "weight": 0
        },
        {
          "type": "range",
          "min": 8,
          "max": 9,
          "weight": 0
        },
        {
          "type": "range",
          "min": 9,
          "max": 10,
          "weight": 0
        },
        {
          "type": "range",
          "min": 10,
          "max": 15,
          "weight": 0
        },
        {
          "type": "range",
          "min": 15,
          "max": 20,
          "weight": 0
        },
        {
          "type": "range",
          "min": 20,
          "max": 25,
          "weight": 0
        },
        {
          "type": "range",
          "min": 25,
          "max": 30,
          "weight": 0
        },
        {
          "type": "range",
          "min": 30,
          "max": 35,
          "weight": 0
        },
        {
          "type": "range",
          "min": 35,
          "max": 40,
          "weight": 0
        },
        {
          "type": "range",
          "min": 40,
          "max": 45,
          "weight": 143037395
        },
        {
          "type": "range",
          "min": 45,
          "max": 50,
          "weight": 115809056
        },
        {
          "type": "range",
          "min": 50,
          "max": 60,
          "weight": 150000000
        },
        {
          "type": "range",
          "min": 60,
          "max": 70,
          "weight": 125245568
        },
        {
          "type": "range",
          "min": 70,
          "max": 80,
          "weight": 92417402
        },
        {
          "type": "range",
          "min": 80,
          "max": 90,
          "weight": 69894459
        },
        {
          "type": "range",
          "min": 90,
          "max": 100,
          "weight": 53998598
        },
        {
          "type": "range",
          "min": 100,
          "max": 120,
          "weight": 73753266
        },
        {
          "type": "range",
          "min": 120,
          "max": 140,
          "weight": 48157591
        },
        {
          "type": "range",
          "min": 140,
          "max": 160,
          "weight": 32694934
        },
        {
          "type": "range",
          "min": 160,
          "max": 180,
          "weight": 22864143
        },
        {
          "type": "range",
          "min": 180,
          "max": 200,
          "weight": 16356659
        },
        {
          "type": "range",
          "min": 200,
          "max": 250,
          "weight": 24574484
        },
        {
          "type": "range",
          "min": 250,
          "max": 300,
          "weight": 12474580
        },
        {
          "type": "range",
          "min": 300,
          "max": 350,
          "weight": 6781133
        },
        {
          "type": "range",
          "min": 350,
          "max": 400,
          "weight": 3932465
        },
        {
          "type": "range",
          "min": 400,
          "max": 450,
          "weight": 2416198
        },
        {
          "type": "range",
          "min": 450,
          "max": 500,
          "weight": 1515559
        },
        {
          "type": "range",
          "min": 500,
          "max": 550,
          "weight": 1019104
        },
        {
          "type": "range",
          "min": 550,
          "max": 600,
          "weight": 681726
        },
        {
          "type": "range",
          "min": 600,
          "max": 650,
          "weight": 477160
        },
        {
          "type": "range",
          "min": 650,
          "max": 700,
          "weight": 351266
        },
        {
          "type": "range",
          "min": 700,
          "max": 750,
          "weight": 248534
        },
        {
          "type": "range",
          "min": 750,
          "max": 800,
          "weight": 193725
        },
        {
          "type": "range",
          "min": 800,
          "max": 850,
          "weight": 148086
        },
        {
          "type": "range",
          "min": 850,
          "max": 900,
          "weight": 109967
        },
        {
          "type": "range",
          "min": 900,
          "max": 950,
          "weight": 93881
        },
        {
          "type": "range",
          "min": 950,
          "max": 1000,
          "weight": 71594
        },
        {
          "type": "range",
          "min": 1000,
          "max": 2000,
          "weight": 462526
        },
        {
          "type": "range",
          "min": 2000,
          "max": 3000,
          "weight": 104210
        },
        {
          "type": "range",
          "min": 3000,
          "max": 4000,
          "weight": 43219
        },
        {
          "type": "range",
          "min": 4000,
          "max": 5000,
          "weight": 23077
        },
        {
          "type": "range",
          "min": 5000,
          "max": 6000,
          "weight": 14346
        },
        {
          "type": "range",
          "min": 6000,
          "max": 7000,
          "weight": 9254
        },
        {
          "type": "range",
          "min": 7000,
          "max": 8000,
          "weight": 6302
        },
        {
          "type": "range",
          "min": 8000,
          "max": 9000,
          "weight": 4481
        },
        {
          "type": "range",
          "min": 9000,
          "max": 10000,
          "weight": 3292
        },
        {
          "type": "range",
          "min": 10000,
          "max": 20000,
          "weight": 10760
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
    },
    "buy_feature": {
      "weight_fg": [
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
          "weight": 0
        },
        {
          "type": "range",
          "min": 1,
          "max": 2,
          "weight": 0
        },
        {
          "type": "range",
          "min": 2,
          "max": 3,
          "weight": 0
        },
        {
          "type": "range",
          "min": 3,
          "max": 4,
          "weight": 0
        },
        {
          "type": "range",
          "min": 4,
          "max": 5,
          "weight": 0
        },
        {
          "type": "range",
          "min": 5,
          "max": 6,
          "weight": 0
        },
        {
          "type": "range",
          "min": 6,
          "max": 7,
          "weight": 0
        },
        {
          "type": "range",
          "min": 7,
          "max": 8,
          "weight": 0
        },
        {
          "type": "range",
          "min": 8,
          "max": 9,
          "weight": 0
        },
        {
          "type": "range",
          "min": 9,
          "max": 10,
          "weight": 0
        },
        {
          "type": "range",
          "min": 10,
          "max": 15,
          "weight": 0
        },
        {
          "type": "range",
          "min": 15,
          "max": 20,
          "weight": 0
        },
        {
          "type": "range",
          "min": 20,
          "max": 25,
          "weight": 132721048
        },
        {
          "type": "range",
          "min": 25,
          "max": 30,
          "weight": 101311911
        },
        {
          "type": "range",
          "min": 30,
          "max": 35,
          "weight": 79973533
        },
        {
          "type": "range",
          "min": 35,
          "max": 40,
          "weight": 64839736
        },
        {
          "type": "range",
          "min": 40,
          "max": 45,
          "weight": 53602860
        },
        {
          "type": "range",
          "min": 45,
          "max": 50,
          "weight": 44911578
        },
        {
          "type": "range",
          "min": 50,
          "max": 60,
          "weight": 70805163
        },
        {
          "type": "range",
          "min": 60,
          "max": 70,
          "weight": 53070372
        },
        {
          "type": "range",
          "min": 70,
          "max": 80,
          "weight": 40887933
        },
        {
          "type": "range",
          "min": 80,
          "max": 90,
          "weight": 32154926
        },
        {
          "type": "range",
          "min": 90,
          "max": 100,
          "weight": 25720940
        },
        {
          "type": "range",
          "min": 100,
          "max": 120,
          "weight": 79093880
        },
        {
          "type": "range",
          "min": 120,
          "max": 140,
          "weight": 54244560
        },
        {
          "type": "range",
          "min": 140,
          "max": 160,
          "weight": 38395904
        },
        {
          "type": "range",
          "min": 160,
          "max": 180,
          "weight": 27837479
        },
        {
          "type": "range",
          "min": 180,
          "max": 200,
          "weight": 20618536
        },
        {
          "type": "range",
          "min": 200,
          "max": 250,
          "weight": 32355806
        },
        {
          "type": "range",
          "min": 250,
          "max": 300,
          "weight": 17417060
        },
        {
          "type": "range",
          "min": 300,
          "max": 350,
          "weight": 9971140
        },
        {
          "type": "range",
          "min": 350,
          "max": 400,
          "weight": 6002466
        },
        {
          "type": "range",
          "min": 400,
          "max": 450,
          "weight": 3828437
        },
        {
          "type": "range",
          "min": 450,
          "max": 500,
          "weight": 2494712
        },
        {
          "type": "range",
          "min": 500,
          "max": 550,
          "weight": 1719454
        },
        {
          "type": "range",
          "min": 550,
          "max": 600,
          "weight": 1182165
        },
        {
          "type": "range",
          "min": 600,
          "max": 650,
          "weight": 854109
        },
        {
          "type": "range",
          "min": 650,
          "max": 700,
          "weight": 632488
        },
        {
          "type": "range",
          "min": 700,
          "max": 750,
          "weight": 464136
        },
        {
          "type": "range",
          "min": 750,
          "max": 800,
          "weight": 364370
        },
        {
          "type": "range",
          "min": 800,
          "max": 850,
          "weight": 281591
        },
        {
          "type": "range",
          "min": 850,
          "max": 900,
          "weight": 218639
        },
        {
          "type": "range",
          "min": 900,
          "max": 950,
          "weight": 187136
        },
        {
          "type": "range",
          "min": 950,
          "max": 1000,
          "weight": 146860
        },
        {
          "type": "range",
          "min": 1000,
          "max": 2000,
          "weight": 1029619
        },
        {
          "type": "range",
          "min": 2000,
          "max": 3000,
          "weight": 275744
        },
        {
          "type": "range",
          "min": 3000,
          "max": 4000,
          "weight": 127561
        },
        {
          "type": "range",
          "min": 4000,
          "max": 5000,
          "weight": 73203
        },
        {
          "type": "range",
          "min": 5000,
          "max": 6000,
          "weight": 48746
        },
        {
          "type": "range",
          "min": 6000,
          "max": 7000,
          "weight": 32631
        },
        {
          "type": "range",
          "min": 7000,
          "max": 8000,
          "weight": 23193
        },
        {
          "type": "range",
          "min": 8000,
          "max": 9000,
          "weight": 17130
        },
        {
          "type": "range",
          "min": 9000,
          "max": 10000,
          "weight": 13108
        },
        {
          "type": "range",
          "min": 10000,
          "max": 20000,
          "weight": 48137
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
      "enabled": true
    },
    "newbie": {
      "normal_bet": {
        "weight_bg": [
          {
            "type": "range",
            "min": -1,
            "max": 0,
            "weight": 719664876
          },
          {
            "type": "range",
            "min": 0,
            "max": 1,
            "weight": 151285851
          },
          {
            "type": "range",
            "min": 1,
            "max": 2,
            "weight": 52329894
          },
          {
            "type": "range",
            "min": 2,
            "max": 3,
            "weight": 22011496
          },
          {
            "type": "range",
            "min": 3,
            "max": 4,
            "weight": 14409736
          },
          {
            "type": "range",
            "min": 4,
            "max": 5,
            "weight": 7967787
          },
          {
            "type": "range",
            "min": 5,
            "max": 6,
            "weight": 4827931
          },
          {
            "type": "range",
            "min": 6,
            "max": 7,
            "weight": 2965565
          },
          {
            "type": "range",
            "min": 7,
            "max": 8,
            "weight": 2830810
          },
          {
            "type": "range",
            "min": 8,
            "max": 9,
            "weight": 1764157
          },
          {
            "type": "range",
            "min": 9,
            "max": 10,
            "weight": 2506759
          },
          {
            "type": "range",
            "min": 10,
            "max": 15,
            "weight": 7623947
          },
          {
            "type": "range",
            "min": 15,
            "max": 20,
            "weight": 4231210
          },
          {
            "type": "range",
            "min": 20,
            "max": 25,
            "weight": 3030930
          },
          {
            "type": "range",
            "min": 25,
            "max": 30,
            "weight": 2549051
          },
          {
            "type": "range",
            "min": 30,
            "max": 35,
            "weight": 0
          },
          {
            "type": "range",
            "min": 35,
            "max": 40,
            "weight": 0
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 50,
            "max": 60,
            "weight": 0
          },
          {
            "type": "range",
            "min": 60,
            "max": 70,
            "weight": 0
          },
          {
            "type": "range",
            "min": 70,
            "max": 80,
            "weight": 0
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
            "weight": 2223062,
            "max": 30
          }
        ],
        "weight_fg": [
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 1,
            "max": 2,
            "weight": 0
          },
          {
            "type": "range",
            "min": 2,
            "max": 3,
            "weight": 0
          },
          {
            "type": "range",
            "min": 3,
            "max": 4,
            "weight": 0
          },
          {
            "type": "range",
            "min": 4,
            "max": 5,
            "weight": 0
          },
          {
            "type": "range",
            "min": 5,
            "max": 6,
            "weight": 0
          },
          {
            "type": "range",
            "min": 6,
            "max": 7,
            "weight": 0
          },
          {
            "type": "range",
            "min": 7,
            "max": 8,
            "weight": 0
          },
          {
            "type": "range",
            "min": 8,
            "max": 9,
            "weight": 0
          },
          {
            "type": "range",
            "min": 9,
            "max": 10,
            "weight": 0
          },
          {
            "type": "range",
            "min": 10,
            "max": 15,
            "weight": 0
          },
          {
            "type": "range",
            "min": 15,
            "max": 20,
            "weight": 0
          },
          {
            "type": "range",
            "min": 20,
            "max": 25,
            "weight": 0
          },
          {
            "type": "range",
            "min": 25,
            "max": 30,
            "weight": 0
          },
          {
            "type": "range",
            "min": 30,
            "max": 35,
            "weight": 3252864
          },
          {
            "type": "range",
            "min": 35,
            "max": 40,
            "weight": 5209785
          },
          {
            "type": "range",
            "min": 40,
            "max": 45,
            "weight": 7752195
          },
          {
            "type": "range",
            "min": 45,
            "max": 50,
            "weight": 11022346
          },
          {
            "type": "range",
            "min": 50,
            "max": 60,
            "weight": 34748072
          },
          {
            "type": "range",
            "min": 60,
            "max": 70,
            "weight": 57774553
          },
          {
            "type": "range",
            "min": 70,
            "max": 80,
            "weight": 87620728
          },
          {
            "type": "range",
            "min": 80,
            "max": 90,
            "weight": 125570738
          },
          {
            "type": "range",
            "min": 90,
            "max": 100,
            "weight": 170683937
          },
          {
            "type": "range",
            "min": 100,
            "max": 120,
            "weight": 496364782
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
          }
        ],
        "enabled": true
      },
      "extra_bet": {
        "weight_bg": [
          {
            "type": "range",
            "min": -1,
            "max": 0,
            "weight": 726121731
          },
          {
            "type": "range",
            "min": 0,
            "max": 1,
            "weight": 143789737
          },
          {
            "type": "range",
            "min": 1,
            "max": 2,
            "weight": 50369831
          },
          {
            "type": "range",
            "min": 2,
            "max": 3,
            "weight": 21456102
          },
          {
            "type": "range",
            "min": 3,
            "max": 4,
            "weight": 14231924
          },
          {
            "type": "range",
            "min": 4,
            "max": 5,
            "weight": 7972507
          },
          {
            "type": "range",
            "min": 5,
            "max": 6,
            "weight": 4894162
          },
          {
            "type": "range",
            "min": 6,
            "max": 7,
            "weight": 3037751
          },
          {
            "type": "range",
            "min": 7,
            "max": 8,
            "weight": 2947010
          },
          {
            "type": "range",
            "min": 8,
            "max": 9,
            "weight": 1859183
          },
          {
            "type": "range",
            "min": 9,
            "max": 10,
            "weight": 2676599
          },
          {
            "type": "range",
            "min": 10,
            "max": 15,
            "weight": 8416794
          },
          {
            "type": "range",
            "min": 15,
            "max": 20,
            "weight": 4983504
          },
          {
            "type": "range",
            "min": 20,
            "max": 25,
            "weight": 3817371
          },
          {
            "type": "range",
            "min": 25,
            "max": 30,
            "weight": 3425794
          },
          {
            "type": "range",
            "min": 30,
            "max": 35,
            "weight": 0
          },
          {
            "type": "range",
            "min": 35,
            "max": 40,
            "weight": 0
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 50,
            "max": 60,
            "weight": 0
          },
          {
            "type": "range",
            "min": 60,
            "max": 70,
            "weight": 0
          },
          {
            "type": "range",
            "min": 70,
            "max": 80,
            "weight": 0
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
            "weight": 11215037,
            "max": 30
          }
        ],
        "weight_fg": [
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 1,
            "max": 2,
            "weight": 0
          },
          {
            "type": "range",
            "min": 2,
            "max": 3,
            "weight": 0
          },
          {
            "type": "range",
            "min": 3,
            "max": 4,
            "weight": 0
          },
          {
            "type": "range",
            "min": 4,
            "max": 5,
            "weight": 0
          },
          {
            "type": "range",
            "min": 5,
            "max": 6,
            "weight": 0
          },
          {
            "type": "range",
            "min": 6,
            "max": 7,
            "weight": 0
          },
          {
            "type": "range",
            "min": 7,
            "max": 8,
            "weight": 0
          },
          {
            "type": "range",
            "min": 8,
            "max": 9,
            "weight": 0
          },
          {
            "type": "range",
            "min": 9,
            "max": 10,
            "weight": 0
          },
          {
            "type": "range",
            "min": 10,
            "max": 15,
            "weight": 0
          },
          {
            "type": "range",
            "min": 15,
            "max": 20,
            "weight": 0
          },
          {
            "type": "range",
            "min": 20,
            "max": 25,
            "weight": 0
          },
          {
            "type": "range",
            "min": 25,
            "max": 30,
            "weight": 0
          },
          {
            "type": "range",
            "min": 30,
            "max": 35,
            "weight": 0
          },
          {
            "type": "range",
            "min": 35,
            "max": 40,
            "weight": 0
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 50,
            "max": 60,
            "weight": 0
          },
          {
            "type": "range",
            "min": 60,
            "max": 70,
            "weight": 95793928
          },
          {
            "type": "range",
            "min": 70,
            "max": 80,
            "weight": 123356700
          },
          {
            "type": "range",
            "min": 80,
            "max": 90,
            "weight": 151804784
          },
          {
            "type": "range",
            "min": 90,
            "max": 100,
            "weight": 180822640
          },
          {
            "type": "range",
            "min": 100,
            "max": 120,
            "weight": 448221948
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
          }
        ],
        "enabled": true
      },
      "buy_feature": {
        "weight_fg": [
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
            "weight": 0
          },
          {
            "type": "range",
            "min": 1,
            "max": 2,
            "weight": 0
          },
          {
            "type": "range",
            "min": 2,
            "max": 3,
            "weight": 0
          },
          {
            "type": "range",
            "min": 3,
            "max": 4,
            "weight": 0
          },
          {
            "type": "range",
            "min": 4,
            "max": 5,
            "weight": 0
          },
          {
            "type": "range",
            "min": 5,
            "max": 6,
            "weight": 0
          },
          {
            "type": "range",
            "min": 6,
            "max": 7,
            "weight": 0
          },
          {
            "type": "range",
            "min": 7,
            "max": 8,
            "weight": 0
          },
          {
            "type": "range",
            "min": 8,
            "max": 9,
            "weight": 0
          },
          {
            "type": "range",
            "min": 9,
            "max": 10,
            "weight": 0
          },
          {
            "type": "range",
            "min": 10,
            "max": 15,
            "weight": 0
          },
          {
            "type": "range",
            "min": 15,
            "max": 20,
            "weight": 0
          },
          {
            "type": "range",
            "min": 20,
            "max": 25,
            "weight": 132721048
          },
          {
            "type": "range",
            "min": 25,
            "max": 30,
            "weight": 101311911
          },
          {
            "type": "range",
            "min": 30,
            "max": 35,
            "weight": 79973533
          },
          {
            "type": "range",
            "min": 35,
            "max": 40,
            "weight": 64839736
          },
          {
            "type": "range",
            "min": 40,
            "max": 45,
            "weight": 53602860
          },
          {
            "type": "range",
            "min": 45,
            "max": 50,
            "weight": 44911578
          },
          {
            "type": "range",
            "min": 50,
            "max": 60,
            "weight": 70805163
          },
          {
            "type": "range",
            "min": 60,
            "max": 70,
            "weight": 53070372
          },
          {
            "type": "range",
            "min": 70,
            "max": 80,
            "weight": 40887933
          },
          {
            "type": "range",
            "min": 80,
            "max": 90,
            "weight": 32154926
          },
          {
            "type": "range",
            "min": 90,
            "max": 100,
            "weight": 25720940
          },
          {
            "type": "range",
            "min": 100,
            "max": 120,
            "weight": 79093880
          },
          {
            "type": "range",
            "min": 120,
            "max": 140,
            "weight": 54244560
          },
          {
            "type": "range",
            "min": 140,
            "max": 160,
            "weight": 38395904
          },
          {
            "type": "range",
            "min": 160,
            "max": 180,
            "weight": 27837479
          },
          {
            "type": "range",
            "min": 180,
            "max": 200,
            "weight": 20618536
          },
          {
            "type": "range",
            "min": 200,
            "max": 250,
            "weight": 32355806
          },
          {
            "type": "range",
            "min": 250,
            "max": 300,
            "weight": 17417060
          },
          {
            "type": "range",
            "min": 300,
            "max": 350,
            "weight": 9971140
          },
          {
            "type": "range",
            "min": 350,
            "max": 400,
            "weight": 6002466
          },
          {
            "type": "range",
            "min": 400,
            "max": 450,
            "weight": 3828437
          },
          {
            "type": "range",
            "min": 450,
            "max": 500,
            "weight": 2494712
          },
          {
            "type": "range",
            "min": 500,
            "max": 550,
            "weight": 1719454
          },
          {
            "type": "range",
            "min": 550,
            "max": 600,
            "weight": 1182165
          },
          {
            "type": "range",
            "min": 600,
            "max": 650,
            "weight": 854109
          },
          {
            "type": "range",
            "min": 650,
            "max": 700,
            "weight": 632488
          },
          {
            "type": "range",
            "min": 700,
            "max": 750,
            "weight": 464136
          },
          {
            "type": "range",
            "min": 750,
            "max": 800,
            "weight": 364370
          },
          {
            "type": "range",
            "min": 800,
            "max": 850,
            "weight": 281591
          },
          {
            "type": "range",
            "min": 850,
            "max": 900,
            "weight": 218639
          },
          {
            "type": "range",
            "min": 900,
            "max": 950,
            "weight": 187136
          },
          {
            "type": "range",
            "min": 950,
            "max": 1000,
            "weight": 146860
          },
          {
            "type": "range",
            "min": 1000,
            "max": 2000,
            "weight": 1029619
          },
          {
            "type": "range",
            "min": 2000,
            "max": 3000,
            "weight": 275744
          },
          {
            "type": "range",
            "min": 3000,
            "max": 4000,
            "weight": 127561
          },
          {
            "type": "range",
            "min": 4000,
            "max": 5000,
            "weight": 73203
          },
          {
            "type": "range",
            "min": 5000,
            "max": 6000,
            "weight": 48746
          },
          {
            "type": "range",
            "min": 6000,
            "max": 7000,
            "weight": 32631
          },
          {
            "type": "range",
            "min": 7000,
            "max": 8000,
            "weight": 23193
          },
          {
            "type": "range",
            "min": 8000,
            "max": 9000,
            "weight": 17130
          },
          {
            "type": "range",
            "min": 9000,
            "max": 10000,
            "weight": 13108
          },
          {
            "type": "range",
            "min": 10000,
            "max": 20000,
            "weight": 48137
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
        "enabled": true
      }
    },
    "multiplier_cap": {
      "oldhand": {
        "bg": 20000,
        "fg": 20000
      },
      "newbie": {
        "bg": 30,
        "fg": 120
      }
    }
  },
  "rtp_label": 92,
  "source_multiplier_xlsx": "H027192A.xlsx",
  "bet_tier_scope": "medium_bet",
  "excel_version": "7.4.0.0",
  "base_excel_version": "7",
  "is_competitor_model": true,
  "initial_version_rule": "competitor_model_starts_at_0",
  "display_name": "Three Little Pigs",
  "game_name_zh": "三隻小豬",
  "mode_normalbet": 0,
  "mode_extrabet": 1,
  "mode_featurebuy": 2,
  "supported_bet_modes": [
    0,
    1,
    2
  ],
  "extra_bet_multiplier": 2,
  "extra_fg_probability_multiplier": 5,
  "has_super_feature": false,
  "has_wild": false,
  "has_jackpot": true,
  "max_free_spins": 50,
  "fg_trigger_count": 4,
  "fg_retrigger_count": 3,
  "cascade_limit": 100,
  "denom": 0.002,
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
  "initial_balance": 10000,
  "drop_mode": "cascade_drop",
  "bet_tier_thresholds": {
    "small_bet_lt": 2,
    "medium_bet_lte": 100
  },
  "link": {
    "enabled": false
  },
  "rtp_accounting": {
    "link": "none",
    "bonus_game": "free_game",
    "game": "base_game",
    "target_status": "candidate_pending_user_approval"
  },
  "reference_presentation": "參考資料/260630_Zeus 2500.pptx",
  "rule_document": "game_rule.md",
  "model_status": "rules_confirmed_math_draft",
  "pending_math_items": [
    "C3 multiplier pool and appearance weights"
  ],
  "multiplier_max_value": 2500,
  "default_coin_in": 100,
  "reel_num": 6,
  "window_size": 5,
  "symbol_codes": [
    "C1",
    "C2",
    "C3",
    "M1",
    "M2",
    "M3",
    "M4",
    "A",
    "K",
    "Q",
    "J",
    "TE"
  ],
  "symbol_ids": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
  ],
  "pay_table": [
    [
      300,
      500,
      10000,
      0,
      0,
      0
    ],
    [
      0,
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
      0,
      0
    ],
    [
      0,
      0,
      0,
      1000,
      2500,
      5000
    ],
    [
      0,
      0,
      0,
      250,
      1000,
      2500
    ],
    [
      0,
      0,
      0,
      200,
      500,
      1500
    ],
    [
      0,
      0,
      0,
      150,
      200,
      1200
    ],
    [
      0,
      0,
      0,
      100,
      150,
      1000
    ],
    [
      0,
      0,
      0,
      80,
      120,
      800
    ],
    [
      0,
      0,
      0,
      50,
      100,
      500
    ],
    [
      0,
      0,
      0,
      40,
      90,
      400
    ],
    [
      0,
      0,
      0,
      25,
      75,
      200
    ]
  ],
  "pay_count_bounds": [
    8,
    10,
    12
  ],
  "scatter_pay_counts": [
    4,
    5,
    6
  ],
  "normalbet": 1,
  "extrabet": 2,
  "featurebuy": 100,
  "source_model": "H0271",
  "multiplier_levels": [
    2,
    3,
    4,
    5,
    6,
    8,
    10,
    12,
    15,
    20,
    25,
    50,
    100,
    250,
    500,
    1000,
    2500,
    2500,
    2500,
    2500,
    2500,
    2500,
    2500,
    2500,
    2500
  ],
  "parameter": {
    "multiplier_levels": [
      2,
      3,
      4,
      5,
      6,
      8,
      10,
      12,
      15,
      20,
      25,
      50,
      100,
      250,
      500,
      1000,
      2500,
      2500,
      2500,
      2500,
      2500,
      2500,
      2500,
      2500,
      2500
    ],
    "normal": {
      "base_reel_names": [
        "BG_Symbol",
        "BG_Symbol (2)",
        "BG_Symbol (3)"
      ],
      "base_reel_weights": [
        9698,
        19298,
        6110
      ],
      "base_reel_weights_cum": [
        9698,
        28996,
        35106
      ],
      "free_table": {
        "names": [
          "FG_Symbol",
          "FG_Symbol (2)"
        ],
        "initial": [
          6,
          9
        ],
        "retrigger": [
          2,
          3
        ]
      },
      "c2_to_c3": {
        "table_names": [
          "BG_Symbol",
          "BG_Symbol (2)",
          "BG_Symbol (3)",
          "FG_Symbol",
          "FG_Symbol (2)",
          "BF_Symbol"
        ],
        "initial_ball_counts": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "weights_by_initial_ball_count": {
          "BG_Symbol": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "BG_Symbol (2)": [
            800,
            520,
            380,
            300,
            260,
            220
          ],
          "BG_Symbol (3)": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "FG_Symbol": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "FG_Symbol (2)": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "BF_Symbol": [
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "denominator": 10000,
        "drop_combo_buckets": [
          "1",
          "2",
          "3",
          "4",
          "5+"
        ],
        "weights_by_drop_combo": {
          "BG_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "BG_Symbol (2)": [
            400,
            260,
            190,
            150,
            130
          ],
          "BG_Symbol (3)": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "FG_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "FG_Symbol (2)": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "BF_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ]
        }
      },
      "multiplier": {
        "multipliers": [
          2,
          3,
          4,
          5,
          6,
          8,
          10,
          12,
          15,
          20,
          25,
          50,
          100,
          250,
          500,
          1000,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500
        ],
        "table_names": [
          "BG_Symbol",
          "BG_Symbol (2)",
          "BG_Symbol (3)",
          "FG_Symbol",
          "FG_Symbol (2)",
          "BF_Symbol"
        ],
        "weights_c2": {
          "BG_Symbol": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (2)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (3)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            32,
            24,
            16,
            8,
            8,
            20,
            20,
            20,
            20,
            20,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol (2)": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            32,
            24,
            16,
            8,
            8,
            20,
            20,
            20,
            20,
            20,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BF_Symbol": [
            4629,
            2484,
            1180,
            1009,
            320,
            141,
            63,
            63,
            40,
            23,
            15,
            25,
            8,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "weights_c2_cum": {
          "BG_Symbol": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "BG_Symbol (2)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "BG_Symbol (3)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "FG_Symbol": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9894,
            9918,
            9934,
            9942,
            9950,
            9970,
            9990,
            10010,
            10030,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050
          ],
          "FG_Symbol (2)": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9894,
            9918,
            9934,
            9942,
            9950,
            9970,
            9990,
            10010,
            10030,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050
          ],
          "BF_Symbol": [
            4629,
            7113,
            8293,
            9302,
            9622,
            9763,
            9826,
            9889,
            9929,
            9952,
            9967,
            9992,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000
          ]
        },
        "weights_c3": {
          "BG_Symbol": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (2)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (3)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            16,
            12,
            8,
            4,
            4,
            10,
            10,
            10,
            10,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol (2)": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            16,
            12,
            8,
            4,
            4,
            10,
            10,
            10,
            10,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BF_Symbol": [
            4629,
            2484,
            1180,
            1009,
            320,
            141,
            63,
            63,
            20,
            11,
            7,
            12,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "weights_c3_cum": {
          "BG_Symbol": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "BG_Symbol (2)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "BG_Symbol (3)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "FG_Symbol": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9878,
            9890,
            9898,
            9902,
            9906,
            9916,
            9926,
            9936,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946
          ],
          "FG_Symbol (2)": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9878,
            9890,
            9898,
            9902,
            9906,
            9916,
            9926,
            9936,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946
          ],
          "BF_Symbol": [
            4629,
            7113,
            8293,
            9302,
            9622,
            9763,
            9826,
            9889,
            9909,
            9920,
            9927,
            9939,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943
          ]
        }
      }
    },
    "featurebuy": {
      "base_reel_names": [
        "BF_Symbol"
      ],
      "base_reel_weights": [
        1
      ],
      "base_reel_weights_cum": [
        1
      ],
      "free_table": {
        "names": [
          "FG_Symbol",
          "FG_Symbol (2)"
        ],
        "initial": [
          6,
          9
        ],
        "retrigger": [
          2,
          3
        ]
      },
      "c2_to_c3": {
        "table_names": [
          "BG_Symbol",
          "BG_Symbol (2)",
          "BG_Symbol (3)",
          "FG_Symbol",
          "FG_Symbol (2)",
          "BF_Symbol"
        ],
        "initial_ball_counts": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "weights_by_initial_ball_count": {
          "BG_Symbol": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "BG_Symbol (2)": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "BG_Symbol (3)": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "FG_Symbol": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "FG_Symbol (2)": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ],
          "BF_Symbol": [
            4000,
            2600,
            1900,
            1500,
            1300,
            1100
          ]
        },
        "denominator": 10000,
        "drop_combo_buckets": [
          "1",
          "2",
          "3",
          "4",
          "5+"
        ],
        "weights_by_drop_combo": {
          "BG_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "BG_Symbol (2)": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "BG_Symbol (3)": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "FG_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "FG_Symbol (2)": [
            2000,
            1300,
            950,
            750,
            650
          ],
          "BF_Symbol": [
            2000,
            1300,
            950,
            750,
            650
          ]
        }
      },
      "multiplier": {
        "multipliers": [
          2,
          3,
          4,
          5,
          6,
          8,
          10,
          12,
          15,
          20,
          25,
          50,
          100,
          250,
          500,
          1000,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500,
          2500
        ],
        "table_names": [
          "BG_Symbol",
          "BG_Symbol (2)",
          "BG_Symbol (3)",
          "FG_Symbol",
          "FG_Symbol (2)",
          "BF_Symbol"
        ],
        "weights_c2": {
          "BG_Symbol": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (2)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (3)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            478,
            152,
            205,
            100,
            100,
            75,
            25,
            75,
            75,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            32,
            24,
            16,
            8,
            8,
            20,
            20,
            20,
            20,
            20,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol (2)": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            32,
            24,
            16,
            8,
            8,
            20,
            20,
            20,
            20,
            20,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BF_Symbol": [
            4629,
            2484,
            1180,
            1009,
            320,
            141,
            63,
            63,
            40,
            23,
            15,
            25,
            8,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "weights_c2_cum": {
          "BG_Symbol": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "BG_Symbol (2)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "BG_Symbol (3)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9344,
            9496,
            9701,
            9801,
            9901,
            9976,
            10001,
            10076,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151,
            10151
          ],
          "FG_Symbol": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9894,
            9918,
            9934,
            9942,
            9950,
            9970,
            9990,
            10010,
            10030,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050
          ],
          "FG_Symbol (2)": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9894,
            9918,
            9934,
            9942,
            9950,
            9970,
            9990,
            10010,
            10030,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050,
            10050
          ],
          "BF_Symbol": [
            4629,
            7113,
            8293,
            9302,
            9622,
            9763,
            9826,
            9889,
            9929,
            9952,
            9967,
            9992,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000,
            10000
          ]
        },
        "weights_c3": {
          "BG_Symbol": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (2)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BG_Symbol (3)": [
            1143,
            961,
            1031,
            1430,
            1822,
            1544,
            935,
            239,
            76,
            102,
            50,
            50,
            37,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            16,
            12,
            8,
            4,
            4,
            10,
            10,
            10,
            10,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "FG_Symbol (2)": [
            4340,
            2375,
            1393,
            1151,
            290,
            185,
            128,
            16,
            12,
            8,
            4,
            4,
            10,
            10,
            10,
            10,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "BF_Symbol": [
            4629,
            2484,
            1180,
            1009,
            320,
            141,
            63,
            63,
            20,
            11,
            7,
            12,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "weights_c3_cum": {
          "BG_Symbol": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "BG_Symbol (2)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "BG_Symbol (3)": [
            1143,
            2104,
            3135,
            4565,
            6387,
            7931,
            8866,
            9105,
            9181,
            9283,
            9333,
            9383,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420,
            9420
          ],
          "FG_Symbol": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9878,
            9890,
            9898,
            9902,
            9906,
            9916,
            9926,
            9936,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946
          ],
          "FG_Symbol (2)": [
            4340,
            6715,
            8108,
            9259,
            9549,
            9734,
            9862,
            9878,
            9890,
            9898,
            9902,
            9906,
            9916,
            9926,
            9936,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946,
            9946
          ],
          "BF_Symbol": [
            4629,
            7113,
            8293,
            9302,
            9622,
            9763,
            9826,
            9889,
            9909,
            9920,
            9927,
            9939,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943,
            9943
          ]
        }
      }
    }
  },
  "strip_names": [
    "BG_Symbol",
    "BG_Symbol (2)",
    "BG_Symbol (3)",
    "FG_Symbol",
    "FG_Symbol (2)",
    "BF_Symbol"
  ],
  "strips": [
    {
      "symbols": [
        [
          6,
          11,
          12,
          4,
          6,
          10
        ],
        [
          6,
          10,
          7,
          8,
          6,
          6
        ],
        [
          8,
          10,
          7,
          8,
          8,
          6
        ],
        [
          8,
          5,
          8,
          11,
          8,
          9
        ],
        [
          10,
          5,
          8,
          11,
          8,
          9
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          7,
          4,
          6,
          5,
          10,
          7
        ],
        [
          7,
          4,
          6,
          5,
          11,
          7
        ],
        [
          12,
          12,
          6,
          12,
          11,
          7
        ],
        [
          12,
          12,
          9,
          12,
          12,
          5
        ],
        [
          11,
          6,
          9,
          6,
          12,
          5
        ],
        [
          11,
          6,
          12,
          6,
          7,
          10
        ],
        [
          10,
          11,
          12,
          8,
          7,
          10
        ],
        [
          10,
          11,
          6,
          8,
          9,
          9
        ],
        [
          7,
          8,
          6,
          10,
          9,
          9
        ],
        [
          7,
          8,
          10,
          10,
          6,
          8
        ],
        [
          9,
          10,
          10,
          12,
          6,
          8
        ],
        [
          9,
          10,
          7,
          12,
          12,
          12
        ],
        [
          9,
          7,
          7,
          11,
          12,
          12
        ],
        [
          11,
          7,
          8,
          11,
          7,
          10
        ],
        [
          11,
          11,
          8,
          5,
          7,
          10
        ],
        [
          11,
          11,
          4,
          5,
          9,
          8
        ],
        [
          12,
          9,
          4,
          10,
          9,
          8
        ],
        [
          12,
          9,
          6,
          10,
          11,
          9
        ],
        [
          7,
          12,
          6,
          12,
          11,
          9
        ],
        [
          7,
          12,
          6,
          12,
          12,
          6
        ],
        [
          11,
          12,
          8,
          6,
          12,
          6
        ],
        [
          11,
          1,
          8,
          6,
          7,
          12
        ],
        [
          11,
          10,
          9,
          9,
          7,
          12
        ],
        [
          9,
          10,
          9,
          9,
          11,
          12
        ],
        [
          9,
          7,
          12,
          11,
          11,
          10
        ],
        [
          12,
          7,
          12,
          11,
          5,
          10
        ],
        [
          12,
          9,
          5,
          12,
          5,
          9
        ],
        [
          5,
          9,
          5,
          12,
          10,
          9
        ],
        [
          5,
          11,
          8,
          6,
          10,
          11
        ],
        [
          10,
          12,
          8,
          6,
          8,
          11
        ],
        [
          10,
          12,
          10,
          4,
          8,
          6
        ],
        [
          9,
          10,
          10,
          4,
          5,
          6
        ],
        [
          9,
          10,
          11,
          10,
          5,
          8
        ],
        [
          12,
          11,
          11,
          10,
          5,
          8
        ],
        [
          12,
          11,
          5,
          7,
          6,
          12
        ],
        [
          11,
          11,
          5,
          7,
          6,
          12
        ],
        [
          11,
          5,
          4,
          11,
          10,
          11
        ],
        [
          6,
          5,
          4,
          11,
          10,
          11
        ],
        [
          6,
          10,
          8,
          5,
          9,
          4
        ],
        [
          9,
          10,
          8,
          5,
          9,
          4
        ],
        [
          9,
          10,
          8,
          8,
          9,
          7
        ],
        [
          12,
          12,
          5,
          8,
          12,
          7
        ],
        [
          12,
          12,
          5,
          8,
          12,
          7
        ],
        [
          12,
          9,
          10,
          12,
          8,
          12
        ],
        [
          8,
          9,
          10,
          12,
          8,
          12
        ],
        [
          8,
          11,
          11,
          7,
          10,
          10
        ],
        [
          10,
          11,
          11,
          7,
          10,
          10
        ],
        [
          10,
          6,
          9,
          7,
          10,
          10
        ],
        [
          11,
          6,
          9,
          10,
          4,
          11
        ],
        [
          11,
          9,
          12,
          10,
          4,
          11
        ],
        [
          5,
          9,
          12,
          11,
          12,
          11
        ],
        [
          5,
          4,
          9,
          11,
          12,
          5
        ],
        [
          4,
          4,
          9,
          11,
          12,
          5
        ],
        [
          4,
          7,
          9,
          12,
          11,
          5
        ],
        [
          12,
          7,
          11,
          12,
          11,
          4
        ],
        [
          12,
          11,
          11,
          4,
          10,
          4
        ],
        [
          12,
          11,
          12,
          4,
          10,
          10
        ]
      ],
      "weights": [
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ]
      ],
      "reel_lengths": [
        63,
        63,
        63,
        63,
        63,
        63
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 0
    },
    {
      "symbols": [
        [
          6,
          12,
          12,
          4,
          9,
          10
        ],
        [
          6,
          10,
          7,
          8,
          9,
          6
        ],
        [
          8,
          8,
          7,
          8,
          11,
          6
        ],
        [
          11,
          5,
          9,
          11,
          11,
          10
        ],
        [
          10,
          5,
          8,
          11,
          12,
          9
        ],
        [
          1,
          1,
          1,
          1,
          7,
          1
        ],
        [
          7,
          4,
          6,
          5,
          12,
          7
        ],
        [
          7,
          12,
          12,
          5,
          7,
          8
        ],
        [
          12,
          12,
          6,
          12,
          12,
          7
        ],
        [
          9,
          10,
          9,
          11,
          11,
          5
        ],
        [
          11,
          6,
          9,
          6,
          8,
          12
        ],
        [
          12,
          6,
          12,
          6,
          5,
          10
        ],
        [
          10,
          11,
          8,
          12,
          5,
          10
        ],
        [
          8,
          7,
          6,
          12,
          12,
          11
        ],
        [
          7,
          8,
          11,
          10,
          10,
          9
        ],
        [
          7,
          8,
          10,
          10,
          8,
          4
        ],
        [
          12,
          11,
          8,
          7,
          7,
          8
        ],
        [
          9,
          10,
          11,
          12,
          9,
          12
        ],
        [
          9,
          7,
          7,
          11,
          10,
          7
        ],
        [
          10,
          7,
          8,
          10,
          5,
          10
        ],
        [
          11,
          12,
          1,
          5,
          6,
          10
        ],
        [
          8,
          11,
          11,
          5,
          6,
          9
        ],
        [
          12,
          9,
          4,
          10,
          8,
          8
        ],
        [
          12,
          9,
          6,
          10,
          10,
          11
        ],
        [
          9,
          12,
          11,
          5,
          8,
          9
        ],
        [
          7,
          8,
          6,
          12,
          9,
          6
        ],
        [
          11,
          12,
          8,
          11,
          9,
          7
        ],
        [
          10,
          1,
          8,
          6,
          10,
          12
        ],
        [
          11,
          10,
          9,
          9,
          11,
          11
        ],
        [
          9,
          10,
          8,
          9,
          8,
          12
        ],
        [
          9,
          7,
          10,
          9,
          8,
          10
        ],
        [
          4,
          7,
          12,
          11,
          12,
          10
        ],
        [
          12,
          9,
          12,
          11,
          12,
          9
        ],
        [
          12,
          9,
          5,
          12,
          10,
          9
        ],
        [
          5,
          11,
          5,
          12,
          4,
          8
        ],
        [
          5,
          5,
          8,
          6,
          4,
          11
        ],
        [
          10,
          12,
          11,
          6,
          12,
          6
        ],
        [
          12,
          10,
          10,
          4,
          12,
          6
        ],
        [
          9,
          10,
          12,
          12,
          9,
          8
        ],
        [
          8,
          11,
          12,
          10,
          11,
          8
        ],
        [
          12,
          11,
          11,
          10,
          11,
          12
        ],
        [
          12,
          12,
          5,
          7,
          10,
          10
        ],
        [
          10,
          5,
          5,
          9,
          10,
          11
        ],
        [
          11,
          11,
          10,
          7,
          6,
          12
        ],
        [
          6,
          9,
          4,
          11,
          6,
          4
        ],
        [
          6,
          10,
          8,
          5,
          11,
          8
        ],
        [
          9,
          10,
          11,
          5,
          12,
          7
        ],
        [
          11,
          8,
          8,
          8,
          8,
          11
        ],
        [
          12,
          12,
          5,
          10,
          1,
          7
        ],
        [
          7,
          9,
          12,
          8,
          10,
          12
        ],
        [
          12,
          9,
          10,
          12,
          11,
          12
        ],
        [
          11,
          11,
          10,
          12,
          11,
          10
        ],
        [
          8,
          11,
          11,
          7,
          12,
          10
        ],
        [
          12,
          6,
          8,
          8,
          8,
          10
        ],
        [
          10,
          6,
          9,
          7,
          5,
          11
        ],
        [
          11,
          8,
          9,
          11,
          7,
          9
        ],
        [
          11,
          10,
          12,
          10,
          9,
          11
        ],
        [
          5,
          11,
          8,
          9,
          9,
          5
        ],
        [
          5,
          4,
          9,
          8,
          1,
          12
        ],
        [
          4,
          7,
          10,
          11,
          6,
          5
        ],
        [
          4,
          8,
          9,
          4,
          10,
          4
        ],
        [
          8,
          9,
          11,
          12,
          12,
          4
        ],
        [
          7,
          7,
          8,
          4,
          7,
          10
        ],
        [
          12,
          1,
          12,
          12,
          7,
          1
        ]
      ],
      "weights": [
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          0,
          1,
          1,
          1,
          0
        ]
      ],
      "reel_lengths": [
        64,
        63,
        64,
        64,
        64,
        63
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 1
    },
    {
      "symbols": [
        [
          4,
          4,
          4,
          4,
          4,
          4
        ],
        [
          4,
          4,
          4,
          4,
          4,
          4
        ],
        [
          12,
          7,
          6,
          4,
          12,
          7
        ],
        [
          12,
          7,
          6,
          8,
          12,
          7
        ],
        [
          12,
          11,
          6,
          8,
          12,
          7
        ],
        [
          6,
          11,
          8,
          11,
          11,
          12
        ],
        [
          6,
          11,
          8,
          11,
          11,
          12
        ],
        [
          8,
          10,
          9,
          11,
          10,
          10
        ],
        [
          8,
          10,
          9,
          5,
          10,
          10
        ],
        [
          10,
          5,
          12,
          5,
          6,
          10
        ],
        [
          10,
          5,
          12,
          12,
          6,
          11
        ],
        [
          7,
          5,
          5,
          12,
          8,
          11
        ],
        [
          7,
          4,
          5,
          6,
          8,
          11
        ],
        [
          12,
          4,
          8,
          6,
          8,
          5
        ],
        [
          12,
          12,
          8,
          8,
          8,
          5
        ],
        [
          11,
          12,
          10,
          8,
          10,
          5
        ],
        [
          11,
          6,
          10,
          10,
          11,
          4
        ],
        [
          10,
          6,
          11,
          10,
          11,
          4
        ],
        [
          10,
          11,
          11,
          12,
          12,
          10
        ],
        [
          7,
          11,
          5,
          12,
          12,
          10
        ],
        [
          7,
          8,
          5,
          11,
          7,
          6
        ],
        [
          9,
          8,
          4,
          11,
          7,
          6
        ],
        [
          9,
          10,
          4,
          5,
          9,
          9
        ],
        [
          9,
          10,
          8,
          5,
          9,
          9
        ],
        [
          11,
          7,
          8,
          10,
          6,
          9
        ],
        [
          11,
          7,
          8,
          10,
          6,
          7
        ],
        [
          11,
          11,
          5,
          12,
          12,
          7
        ],
        [
          12,
          11,
          5,
          12,
          12,
          7
        ],
        [
          12,
          9,
          10,
          6,
          7,
          5
        ],
        [
          7,
          9,
          10,
          6,
          7,
          5
        ],
        [
          7,
          12,
          11,
          9,
          9,
          10
        ],
        [
          11,
          12,
          11,
          9,
          9,
          10
        ],
        [
          11,
          12,
          9,
          11,
          11,
          9
        ],
        [
          11,
          12,
          9,
          11,
          11,
          9
        ],
        [
          9,
          10,
          12,
          12,
          12,
          8
        ],
        [
          9,
          10,
          12,
          12,
          12,
          8
        ],
        [
          12,
          7,
          9,
          6,
          7,
          12
        ],
        [
          12,
          7,
          9,
          6,
          7,
          12
        ],
        [
          5,
          9,
          9,
          4,
          11,
          10
        ],
        [
          5,
          9,
          11,
          4,
          11,
          10
        ],
        [
          10,
          11,
          11,
          10,
          5,
          8
        ],
        [
          10,
          12,
          12,
          10,
          5,
          8
        ],
        [
          9,
          12,
          12,
          7,
          10,
          9
        ],
        [
          9,
          10,
          7,
          7,
          10,
          9
        ],
        [
          12,
          10,
          7,
          11,
          8,
          6
        ],
        [
          12,
          11,
          8,
          11,
          8,
          6
        ],
        [
          11,
          11,
          8,
          5,
          5,
          12
        ],
        [
          11,
          11,
          8,
          5,
          5,
          12
        ],
        [
          6,
          5,
          6,
          8,
          5,
          12
        ],
        [
          6,
          5,
          6,
          8,
          6,
          10
        ],
        [
          9,
          10,
          6,
          8,
          6,
          10
        ],
        [
          9,
          10,
          9,
          12,
          10,
          9
        ],
        [
          12,
          10,
          9,
          12,
          10,
          9
        ],
        [
          12,
          12,
          12,
          7,
          9,
          11
        ],
        [
          12,
          12,
          12,
          7,
          9,
          11
        ],
        [
          8,
          9,
          6,
          7,
          9,
          6
        ],
        [
          8,
          9,
          6,
          10,
          12,
          6
        ],
        [
          10,
          11,
          10,
          10,
          12,
          8
        ],
        [
          10,
          11,
          10,
          11,
          8,
          8
        ],
        [
          11,
          6,
          7,
          11,
          8,
          12
        ],
        [
          11,
          6,
          7,
          11,
          10,
          12
        ],
        [
          5,
          9,
          8,
          12,
          10,
          11
        ],
        [
          5,
          9,
          8,
          12,
          10,
          11
        ]
      ],
      "weights": [
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ]
      ],
      "reel_lengths": [
        63,
        63,
        63,
        63,
        63,
        63
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 2
    },
    {
      "symbols": [
        [
          11,
          12,
          6,
          10,
          11,
          6
        ],
        [
          11,
          9,
          8,
          12,
          12,
          6
        ],
        [
          11,
          9,
          8,
          12,
          12,
          12
        ],
        [
          9,
          11,
          9,
          6,
          7,
          12
        ],
        [
          9,
          11,
          9,
          6,
          7,
          12
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          12,
          6,
          12,
          9,
          11,
          10
        ],
        [
          12,
          6,
          12,
          9,
          11,
          10
        ],
        [
          5,
          9,
          5,
          11,
          5,
          9
        ],
        [
          5,
          9,
          5,
          11,
          5,
          9
        ],
        [
          10,
          4,
          8,
          12,
          10,
          11
        ],
        [
          10,
          4,
          8,
          12,
          10,
          11
        ],
        [
          9,
          7,
          10,
          6,
          8,
          6
        ],
        [
          9,
          7,
          10,
          6,
          8,
          6
        ],
        [
          12,
          11,
          11,
          4,
          5,
          8
        ],
        [
          12,
          11,
          11,
          4,
          5,
          8
        ],
        [
          11,
          11,
          5,
          10,
          5,
          12
        ],
        [
          11,
          10,
          5,
          10,
          6,
          12
        ],
        [
          6,
          10,
          4,
          7,
          6,
          11
        ],
        [
          6,
          5,
          4,
          7,
          10,
          11
        ],
        [
          9,
          5,
          8,
          11,
          10,
          4
        ],
        [
          9,
          5,
          8,
          11,
          9,
          4
        ],
        [
          12,
          4,
          8,
          5,
          9,
          7
        ],
        [
          12,
          4,
          5,
          5,
          9,
          7
        ],
        [
          12,
          12,
          5,
          8,
          12,
          7
        ],
        [
          8,
          12,
          10,
          8,
          12,
          12
        ],
        [
          8,
          6,
          10,
          8,
          8,
          12
        ],
        [
          10,
          6,
          11,
          12,
          8,
          10
        ],
        [
          10,
          11,
          11,
          12,
          10,
          10
        ],
        [
          11,
          11,
          9,
          7,
          10,
          10
        ],
        [
          11,
          8,
          9,
          7,
          10,
          11
        ],
        [
          5,
          8,
          12,
          7,
          4,
          11
        ],
        [
          5,
          10,
          12,
          10,
          4,
          11
        ],
        [
          4,
          10,
          9,
          10,
          12,
          5
        ],
        [
          4,
          7,
          9,
          11,
          12,
          5
        ],
        [
          12,
          7,
          9,
          11,
          12,
          5
        ],
        [
          12,
          11,
          11,
          11,
          11,
          4
        ],
        [
          12,
          11,
          11,
          12,
          11,
          4
        ],
        [
          6,
          9,
          12,
          12,
          10,
          10
        ],
        [
          6,
          9,
          12,
          4,
          10,
          10
        ],
        [
          8,
          12,
          7,
          4,
          6,
          6
        ],
        [
          8,
          12,
          7,
          4,
          6,
          6
        ],
        [
          10,
          12,
          8,
          8,
          8,
          9
        ],
        [
          10,
          12,
          8,
          8,
          8,
          9
        ],
        [
          7,
          10,
          8,
          11,
          8,
          9
        ],
        [
          7,
          10,
          6,
          11,
          8,
          7
        ],
        [
          12,
          7,
          6,
          11,
          10,
          7
        ],
        [
          12,
          7,
          6,
          5,
          11,
          7
        ],
        [
          11,
          9,
          9,
          5,
          11,
          5
        ],
        [
          11,
          9,
          9,
          12,
          12,
          5
        ],
        [
          10,
          11,
          12,
          12,
          12,
          10
        ],
        [
          10,
          12,
          12,
          6,
          7,
          10
        ],
        [
          7,
          12,
          6,
          6,
          7,
          9
        ],
        [
          7,
          10,
          6,
          8,
          9,
          9
        ],
        [
          9,
          10,
          10,
          8,
          9,
          8
        ],
        [
          9,
          11,
          10,
          10,
          6,
          8
        ],
        [
          9,
          11,
          7,
          10,
          6,
          12
        ],
        [
          11,
          11,
          7,
          12,
          12,
          12
        ],
        [
          11,
          5,
          8,
          12,
          12,
          10
        ],
        [
          11,
          5,
          8,
          11,
          7,
          10
        ],
        [
          12,
          10,
          4,
          11,
          7,
          8
        ],
        [
          12,
          10,
          4,
          5,
          9,
          8
        ],
        [
          7,
          10,
          6,
          5,
          9,
          9
        ],
        [
          7,
          12,
          6,
          10,
          11,
          9
        ]
      ],
      "weights": [
        [
          3,
          3,
          3,
          3,
          2,
          3
        ],
        [
          3,
          3,
          3,
          3,
          1,
          2
        ],
        [
          2,
          3,
          2,
          3,
          2,
          2
        ],
        [
          1,
          4,
          1,
          3,
          3,
          3
        ],
        [
          1,
          3,
          1,
          3,
          3,
          3
        ],
        [
          1,
          3,
          1,
          3,
          3,
          3
        ],
        [
          2,
          3,
          2,
          3,
          3,
          3
        ],
        [
          3,
          2,
          3,
          3,
          3,
          3
        ],
        [
          3,
          1,
          3,
          3,
          3,
          3
        ],
        [
          3,
          1,
          4,
          3,
          4,
          4
        ],
        [
          3,
          2,
          5,
          3,
          4,
          5
        ],
        [
          2,
          3,
          5,
          3,
          3,
          5
        ],
        [
          2,
          3,
          4,
          3,
          3,
          4
        ],
        [
          3,
          4,
          3,
          3,
          3,
          3
        ],
        [
          3,
          5,
          3,
          3,
          3,
          3
        ],
        [
          4,
          4,
          2,
          3,
          3,
          3
        ],
        [
          4,
          3,
          2,
          3,
          4,
          3
        ],
        [
          3,
          3,
          3,
          3,
          4,
          3
        ],
        [
          3,
          2,
          3,
          3,
          3,
          3
        ],
        [
          2,
          1,
          3,
          3,
          3,
          2
        ],
        [
          1,
          1,
          3,
          3,
          2,
          1
        ],
        [
          2,
          1,
          3,
          3,
          1,
          1
        ],
        [
          3,
          2,
          3,
          3,
          2,
          1
        ],
        [
          3,
          3,
          3,
          3,
          3,
          2
        ],
        [
          4,
          3,
          4,
          3,
          3,
          3
        ],
        [
          5,
          4,
          4,
          3,
          4,
          3
        ],
        [
          5,
          5,
          3,
          2,
          5,
          4
        ],
        [
          4,
          5,
          3,
          1,
          4,
          5
        ],
        [
          3,
          5,
          2,
          2,
          3,
          5
        ],
        [
          3,
          5,
          1,
          3,
          3,
          4
        ],
        [
          2,
          4,
          1,
          3,
          2,
          3
        ],
        [
          1,
          3,
          1,
          4,
          1,
          3
        ],
        [
          1,
          3,
          2,
          5,
          2,
          2
        ],
        [
          1,
          3,
          3,
          4,
          3,
          1
        ],
        [
          2,
          3,
          3,
          3,
          3,
          2
        ],
        [
          3,
          3,
          3,
          3,
          4,
          3
        ],
        [
          3,
          3,
          3,
          2,
          5,
          3
        ],
        [
          4,
          2,
          2,
          1,
          5,
          4
        ],
        [
          5,
          1,
          2,
          2,
          5,
          4
        ],
        [
          4,
          1,
          3,
          3,
          5,
          3
        ],
        [
          3,
          2,
          3,
          3,
          5,
          3
        ],
        [
          3,
          3,
          3,
          4,
          4,
          2
        ],
        [
          2,
          3,
          4,
          4,
          4,
          1
        ],
        [
          1,
          3,
          4,
          3,
          4,
          1
        ],
        [
          2,
          3,
          3,
          3,
          4,
          1
        ],
        [
          3,
          2,
          3,
          2,
          3,
          1
        ],
        [
          3,
          2,
          3,
          1,
          3,
          2
        ],
        [
          4,
          2,
          2,
          2,
          3,
          3
        ],
        [
          4,
          2,
          2,
          3,
          2,
          3
        ],
        [
          3,
          3,
          3,
          3,
          1,
          3
        ],
        [
          3,
          3,
          3,
          4,
          1,
          3
        ],
        [
          2,
          3,
          4,
          5,
          2,
          3
        ],
        [
          1,
          4,
          4,
          5,
          3,
          3
        ],
        [
          2,
          5,
          3,
          4,
          3,
          3
        ],
        [
          3,
          4,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          3,
          3,
          2,
          3
        ],
        [
          3,
          3,
          3,
          3,
          1,
          4
        ],
        [
          3,
          3,
          3,
          3,
          1,
          4
        ],
        [
          2,
          3,
          3,
          3,
          2,
          3
        ],
        [
          2,
          3,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          4,
          3,
          3,
          3
        ],
        [
          3,
          2,
          5,
          3,
          3,
          3
        ],
        [
          3,
          2,
          4,
          3,
          3,
          3
        ]
      ],
      "reel_lengths": [
        64,
        64,
        64,
        64,
        64,
        64
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 3
    },
    {
      "symbols": [
        [
          4,
          4,
          4,
          4,
          4,
          4
        ],
        [
          4,
          4,
          4,
          4,
          4,
          4
        ],
        [
          12,
          7,
          6,
          4,
          12,
          7
        ],
        [
          12,
          7,
          6,
          8,
          12,
          7
        ],
        [
          12,
          11,
          6,
          8,
          12,
          7
        ],
        [
          6,
          11,
          8,
          11,
          11,
          12
        ],
        [
          6,
          11,
          8,
          11,
          11,
          12
        ],
        [
          8,
          10,
          9,
          11,
          10,
          10
        ],
        [
          8,
          10,
          9,
          5,
          10,
          10
        ],
        [
          10,
          5,
          12,
          5,
          6,
          10
        ],
        [
          10,
          5,
          12,
          12,
          6,
          11
        ],
        [
          7,
          5,
          5,
          12,
          8,
          11
        ],
        [
          7,
          4,
          5,
          6,
          8,
          11
        ],
        [
          12,
          4,
          8,
          6,
          8,
          5
        ],
        [
          12,
          12,
          8,
          8,
          8,
          5
        ],
        [
          11,
          12,
          10,
          8,
          10,
          5
        ],
        [
          11,
          6,
          10,
          10,
          11,
          4
        ],
        [
          10,
          6,
          11,
          10,
          11,
          4
        ],
        [
          10,
          11,
          11,
          12,
          12,
          10
        ],
        [
          7,
          11,
          5,
          12,
          12,
          10
        ],
        [
          7,
          8,
          5,
          11,
          7,
          6
        ],
        [
          9,
          8,
          4,
          11,
          7,
          6
        ],
        [
          9,
          10,
          4,
          5,
          9,
          9
        ],
        [
          9,
          10,
          8,
          5,
          9,
          9
        ],
        [
          11,
          7,
          8,
          10,
          6,
          9
        ],
        [
          11,
          7,
          8,
          10,
          6,
          7
        ],
        [
          11,
          11,
          5,
          12,
          12,
          7
        ],
        [
          12,
          11,
          5,
          12,
          12,
          7
        ],
        [
          12,
          9,
          10,
          6,
          7,
          5
        ],
        [
          7,
          9,
          10,
          6,
          7,
          5
        ],
        [
          7,
          12,
          11,
          9,
          9,
          10
        ],
        [
          11,
          12,
          11,
          9,
          9,
          10
        ],
        [
          11,
          12,
          9,
          11,
          11,
          9
        ],
        [
          11,
          12,
          9,
          11,
          11,
          9
        ],
        [
          9,
          10,
          12,
          12,
          12,
          8
        ],
        [
          9,
          10,
          12,
          12,
          12,
          8
        ],
        [
          12,
          7,
          9,
          6,
          7,
          12
        ],
        [
          12,
          7,
          9,
          6,
          7,
          12
        ],
        [
          5,
          9,
          9,
          4,
          11,
          10
        ],
        [
          5,
          9,
          11,
          4,
          11,
          10
        ],
        [
          10,
          11,
          11,
          10,
          5,
          8
        ],
        [
          10,
          12,
          12,
          10,
          5,
          8
        ],
        [
          9,
          12,
          12,
          7,
          10,
          9
        ],
        [
          9,
          10,
          7,
          7,
          10,
          9
        ],
        [
          12,
          10,
          7,
          11,
          8,
          6
        ],
        [
          12,
          11,
          8,
          11,
          8,
          6
        ],
        [
          11,
          11,
          8,
          5,
          5,
          12
        ],
        [
          11,
          11,
          8,
          5,
          5,
          12
        ],
        [
          6,
          5,
          6,
          8,
          5,
          12
        ],
        [
          6,
          5,
          6,
          8,
          6,
          10
        ],
        [
          9,
          10,
          6,
          8,
          6,
          10
        ],
        [
          9,
          10,
          9,
          12,
          10,
          9
        ],
        [
          12,
          10,
          9,
          12,
          10,
          9
        ],
        [
          12,
          12,
          12,
          7,
          9,
          11
        ],
        [
          12,
          12,
          12,
          7,
          9,
          11
        ],
        [
          8,
          9,
          6,
          7,
          9,
          6
        ],
        [
          8,
          9,
          6,
          10,
          12,
          6
        ],
        [
          10,
          11,
          10,
          10,
          12,
          8
        ],
        [
          10,
          11,
          10,
          11,
          8,
          8
        ],
        [
          11,
          6,
          7,
          11,
          8,
          12
        ],
        [
          11,
          6,
          7,
          11,
          10,
          12
        ],
        [
          5,
          9,
          8,
          12,
          10,
          11
        ],
        [
          5,
          9,
          8,
          12,
          10,
          11
        ]
      ],
      "weights": [
        [
          1,
          2,
          3,
          3,
          1,
          1
        ],
        [
          2,
          3,
          4,
          3,
          2,
          1
        ],
        [
          3,
          3,
          5,
          4,
          3,
          1
        ],
        [
          3,
          4,
          4,
          4,
          3,
          2
        ],
        [
          4,
          5,
          3,
          3,
          4,
          3
        ],
        [
          5,
          4,
          3,
          3,
          5,
          3
        ],
        [
          4,
          3,
          2,
          2,
          5,
          4
        ],
        [
          3,
          3,
          1,
          1,
          5,
          5
        ],
        [
          3,
          2,
          1,
          2,
          5,
          5
        ],
        [
          2,
          1,
          2,
          3,
          5,
          4
        ],
        [
          1,
          1,
          3,
          3,
          4,
          3
        ],
        [
          2,
          1,
          3,
          4,
          4,
          3
        ],
        [
          3,
          2,
          4,
          5,
          4,
          2
        ],
        [
          3,
          3,
          5,
          5,
          4,
          1
        ],
        [
          4,
          3,
          5,
          4,
          3,
          2
        ],
        [
          4,
          4,
          4,
          3,
          3,
          3
        ],
        [
          3,
          5,
          3,
          3,
          3,
          3
        ],
        [
          3,
          5,
          3,
          3,
          2,
          4
        ],
        [
          2,
          5,
          2,
          3,
          1,
          4
        ],
        [
          1,
          5,
          2,
          3,
          1,
          3
        ],
        [
          2,
          4,
          3,
          3,
          2,
          3
        ],
        [
          3,
          3,
          3,
          3,
          3,
          2
        ],
        [
          3,
          3,
          3,
          3,
          3,
          1
        ],
        [
          3,
          3,
          3,
          3,
          3,
          1
        ],
        [
          3,
          3,
          3,
          3,
          3,
          1
        ],
        [
          3,
          3,
          3,
          3,
          2,
          1
        ],
        [
          2,
          3,
          3,
          3,
          1,
          2
        ],
        [
          2,
          2,
          4,
          3,
          1,
          3
        ],
        [
          3,
          1,
          4,
          3,
          2,
          3
        ],
        [
          3,
          1,
          3,
          3,
          3,
          3
        ],
        [
          3,
          2,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          2,
          3,
          3,
          3
        ],
        [
          3,
          3,
          1,
          3,
          3,
          3
        ],
        [
          2,
          3,
          1,
          3,
          2,
          3
        ],
        [
          1,
          3,
          1,
          3,
          2,
          3
        ],
        [
          1,
          2,
          2,
          3,
          3,
          3
        ],
        [
          2,
          2,
          3,
          3,
          3,
          3
        ],
        [
          3,
          2,
          3,
          3,
          3,
          4
        ],
        [
          3,
          2,
          3,
          3,
          3,
          4
        ],
        [
          3,
          3,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          2,
          3,
          3,
          3
        ],
        [
          2,
          3,
          2,
          3,
          4,
          3
        ],
        [
          2,
          4,
          3,
          3,
          4,
          3
        ],
        [
          3,
          5,
          3,
          3,
          3,
          3
        ],
        [
          3,
          4,
          3,
          3,
          3,
          3
        ],
        [
          4,
          3,
          4,
          3,
          3,
          3
        ],
        [
          4,
          3,
          4,
          3,
          3,
          3
        ],
        [
          3,
          3,
          3,
          3,
          3,
          3
        ],
        [
          3,
          3,
          3,
          3,
          4,
          3
        ],
        [
          2,
          3,
          3,
          3,
          4,
          3
        ],
        [
          1,
          3,
          2,
          2,
          3,
          3
        ],
        [
          2,
          3,
          2,
          1,
          3,
          3
        ],
        [
          3,
          2,
          3,
          2,
          2,
          4
        ],
        [
          3,
          2,
          3,
          3,
          1,
          5
        ],
        [
          4,
          3,
          4,
          3,
          2,
          5
        ],
        [
          5,
          3,
          4,
          4,
          3,
          4
        ],
        [
          5,
          4,
          3,
          5,
          3,
          3
        ],
        [
          4,
          4,
          3,
          4,
          4,
          3
        ],
        [
          3,
          3,
          3,
          3,
          5,
          3
        ],
        [
          3,
          3,
          3,
          3,
          4,
          3
        ],
        [
          2,
          2,
          3,
          2,
          3,
          3
        ],
        [
          1,
          1,
          3,
          1,
          3,
          3
        ],
        [
          1,
          1,
          3,
          2,
          2,
          2
        ]
      ],
      "reel_lengths": [
        63,
        63,
        63,
        63,
        63,
        63
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 4
    },
    {
      "symbols": [
        [
          11,
          12,
          6,
          10,
          11,
          6
        ],
        [
          11,
          9,
          8,
          12,
          12,
          6
        ],
        [
          11,
          9,
          8,
          12,
          12,
          12
        ],
        [
          9,
          11,
          9,
          6,
          7,
          12
        ],
        [
          9,
          11,
          9,
          6,
          7,
          12
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          12,
          6,
          12,
          9,
          11,
          10
        ],
        [
          12,
          6,
          12,
          9,
          11,
          10
        ],
        [
          5,
          9,
          5,
          11,
          5,
          9
        ],
        [
          5,
          9,
          5,
          11,
          5,
          9
        ],
        [
          10,
          4,
          8,
          12,
          10,
          11
        ],
        [
          10,
          4,
          8,
          12,
          10,
          11
        ],
        [
          9,
          7,
          10,
          6,
          8,
          6
        ],
        [
          9,
          7,
          10,
          6,
          8,
          6
        ],
        [
          12,
          11,
          11,
          4,
          5,
          8
        ],
        [
          12,
          11,
          11,
          4,
          5,
          8
        ],
        [
          11,
          11,
          5,
          10,
          5,
          12
        ],
        [
          11,
          10,
          5,
          10,
          6,
          12
        ],
        [
          6,
          10,
          4,
          7,
          6,
          11
        ],
        [
          6,
          5,
          4,
          7,
          10,
          11
        ],
        [
          9,
          5,
          8,
          11,
          10,
          4
        ],
        [
          9,
          5,
          8,
          11,
          9,
          4
        ],
        [
          12,
          4,
          8,
          5,
          9,
          7
        ],
        [
          12,
          4,
          5,
          5,
          9,
          7
        ],
        [
          12,
          12,
          5,
          8,
          12,
          7
        ],
        [
          8,
          12,
          10,
          8,
          12,
          12
        ],
        [
          8,
          6,
          10,
          8,
          8,
          12
        ],
        [
          10,
          6,
          11,
          12,
          8,
          10
        ],
        [
          10,
          11,
          11,
          12,
          10,
          10
        ],
        [
          11,
          11,
          9,
          7,
          10,
          10
        ],
        [
          11,
          8,
          9,
          7,
          10,
          11
        ],
        [
          5,
          8,
          12,
          7,
          4,
          11
        ],
        [
          5,
          10,
          12,
          10,
          4,
          11
        ],
        [
          4,
          10,
          9,
          10,
          12,
          5
        ],
        [
          4,
          7,
          9,
          11,
          12,
          5
        ],
        [
          12,
          7,
          9,
          11,
          12,
          5
        ],
        [
          12,
          11,
          11,
          11,
          11,
          4
        ],
        [
          12,
          11,
          11,
          12,
          11,
          4
        ],
        [
          6,
          9,
          12,
          12,
          10,
          10
        ],
        [
          6,
          9,
          12,
          4,
          10,
          10
        ],
        [
          8,
          12,
          7,
          4,
          6,
          6
        ],
        [
          8,
          12,
          7,
          4,
          6,
          6
        ],
        [
          10,
          12,
          8,
          8,
          8,
          9
        ],
        [
          10,
          12,
          8,
          8,
          8,
          9
        ],
        [
          7,
          10,
          8,
          11,
          8,
          9
        ],
        [
          7,
          10,
          6,
          11,
          8,
          7
        ],
        [
          12,
          7,
          6,
          11,
          10,
          7
        ],
        [
          12,
          7,
          6,
          5,
          11,
          7
        ],
        [
          11,
          9,
          9,
          5,
          11,
          5
        ],
        [
          11,
          9,
          9,
          12,
          12,
          5
        ],
        [
          10,
          11,
          12,
          12,
          12,
          10
        ],
        [
          10,
          12,
          12,
          6,
          7,
          10
        ],
        [
          7,
          12,
          6,
          6,
          7,
          9
        ],
        [
          7,
          10,
          6,
          8,
          9,
          9
        ],
        [
          9,
          10,
          10,
          8,
          9,
          8
        ],
        [
          9,
          11,
          10,
          10,
          6,
          8
        ],
        [
          9,
          11,
          7,
          10,
          6,
          12
        ],
        [
          11,
          11,
          7,
          12,
          12,
          12
        ],
        [
          11,
          5,
          8,
          12,
          12,
          10
        ],
        [
          11,
          5,
          8,
          11,
          7,
          10
        ],
        [
          12,
          10,
          4,
          11,
          7,
          8
        ],
        [
          12,
          10,
          4,
          5,
          9,
          8
        ],
        [
          7,
          10,
          6,
          5,
          9,
          9
        ],
        [
          7,
          12,
          6,
          10,
          11,
          9
        ],
        [
          7,
          12,
          6,
          10,
          7,
          8
        ],
        [
          11,
          12,
          6,
          10,
          9,
          8
        ],
        [
          11,
          9,
          8,
          12,
          9,
          9
        ],
        [
          11,
          9,
          8,
          12,
          11,
          9
        ],
        [
          9,
          11,
          9,
          6,
          11,
          6
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          9,
          11,
          9,
          6,
          12,
          6
        ],
        [
          12,
          6,
          12,
          9,
          12,
          12
        ],
        [
          12,
          6,
          12,
          9,
          7,
          12
        ],
        [
          5,
          9,
          5,
          11,
          7,
          12
        ],
        [
          5,
          9,
          5,
          11,
          11,
          10
        ],
        [
          10,
          4,
          8,
          12,
          11,
          10
        ],
        [
          10,
          4,
          8,
          12,
          5,
          9
        ],
        [
          9,
          7,
          10,
          6,
          5,
          9
        ],
        [
          9,
          7,
          10,
          6,
          10,
          11
        ],
        [
          12,
          11,
          11,
          4,
          10,
          11
        ],
        [
          12,
          11,
          11,
          4,
          8,
          6
        ],
        [
          11,
          11,
          5,
          10,
          8,
          6
        ],
        [
          11,
          10,
          5,
          10,
          5,
          8
        ],
        [
          6,
          10,
          4,
          7,
          5,
          8
        ],
        [
          6,
          5,
          4,
          7,
          5,
          12
        ],
        [
          9,
          5,
          8,
          11,
          6,
          12
        ],
        [
          9,
          5,
          8,
          11,
          6,
          11
        ],
        [
          12,
          4,
          8,
          5,
          10,
          11
        ],
        [
          12,
          4,
          5,
          5,
          10,
          4
        ],
        [
          12,
          12,
          5,
          8,
          9,
          4
        ],
        [
          8,
          12,
          10,
          8,
          9,
          7
        ],
        [
          8,
          6,
          10,
          8,
          9,
          7
        ],
        [
          10,
          6,
          11,
          12,
          12,
          7
        ],
        [
          10,
          11,
          11,
          12,
          12,
          12
        ],
        [
          11,
          11,
          9,
          7,
          8,
          12
        ],
        [
          11,
          8,
          9,
          7,
          8,
          10
        ],
        [
          5,
          8,
          12,
          7,
          10,
          10
        ],
        [
          5,
          10,
          12,
          10,
          10,
          10
        ],
        [
          4,
          10,
          9,
          10,
          10,
          11
        ],
        [
          4,
          7,
          9,
          11,
          4,
          11
        ],
        [
          12,
          7,
          9,
          11,
          4,
          11
        ],
        [
          12,
          11,
          11,
          11,
          12,
          5
        ],
        [
          12,
          11,
          11,
          12,
          12,
          5
        ],
        [
          6,
          9,
          12,
          12,
          12,
          5
        ],
        [
          6,
          9,
          12,
          4,
          11,
          4
        ],
        [
          8,
          12,
          7,
          4,
          11,
          4
        ],
        [
          8,
          12,
          7,
          4,
          10,
          10
        ],
        [
          8,
          12,
          8,
          8,
          10,
          10
        ],
        [
          10,
          12,
          8,
          8,
          6,
          10
        ],
        [
          7,
          10,
          8,
          11,
          6,
          6
        ],
        [
          7,
          10,
          6,
          11,
          6,
          6
        ],
        [
          12,
          7,
          6,
          11,
          8,
          9
        ],
        [
          12,
          7,
          6,
          5,
          8,
          9
        ],
        [
          11,
          9,
          9,
          5,
          8,
          7
        ],
        [
          11,
          9,
          9,
          12,
          10,
          7
        ],
        [
          10,
          11,
          12,
          12,
          11,
          7
        ],
        [
          10,
          12,
          12,
          6,
          11,
          5
        ],
        [
          7,
          12,
          6,
          6,
          12,
          5
        ],
        [
          7,
          10,
          6,
          8,
          12,
          10
        ],
        [
          9,
          10,
          10,
          8,
          7,
          10
        ],
        [
          9,
          11,
          10,
          10,
          7,
          9
        ],
        [
          9,
          11,
          7,
          10,
          9,
          9
        ],
        [
          11,
          11,
          7,
          12,
          9,
          8
        ],
        [
          11,
          5,
          8,
          12,
          6,
          8
        ],
        [
          11,
          5,
          8,
          11,
          6,
          12
        ],
        [
          12,
          10,
          4,
          11,
          12,
          12
        ],
        [
          12,
          10,
          4,
          5,
          12,
          10
        ],
        [
          7,
          10,
          6,
          5,
          7,
          10
        ],
        [
          7,
          10,
          6,
          5,
          11,
          9
        ],
        [
          7,
          12,
          6,
          10,
          11,
          6
        ],
        [
          11,
          12,
          6,
          10,
          12,
          6
        ],
        [
          11,
          9,
          8,
          12,
          12,
          12
        ],
        [
          11,
          9,
          8,
          12,
          7,
          12
        ],
        [
          1,
          1,
          1,
          1,
          1,
          1
        ],
        [
          9,
          11,
          9,
          6,
          7,
          12
        ],
        [
          9,
          11,
          9,
          6,
          11,
          10
        ],
        [
          12,
          6,
          12,
          9,
          11,
          10
        ],
        [
          12,
          6,
          12,
          9,
          5,
          9
        ],
        [
          5,
          9,
          5,
          11,
          5,
          9
        ],
        [
          5,
          9,
          5,
          11,
          10,
          11
        ],
        [
          10,
          4,
          8,
          12,
          10,
          11
        ],
        [
          10,
          4,
          8,
          12,
          8,
          6
        ],
        [
          9,
          7,
          10,
          6,
          8,
          6
        ],
        [
          9,
          7,
          10,
          6,
          5,
          8
        ],
        [
          12,
          11,
          11,
          4,
          5,
          8
        ],
        [
          12,
          11,
          11,
          4,
          5,
          12
        ],
        [
          11,
          11,
          5,
          10,
          6,
          12
        ],
        [
          11,
          10,
          5,
          10,
          6,
          11
        ],
        [
          6,
          10,
          4,
          7,
          10,
          11
        ],
        [
          6,
          10,
          4,
          7,
          10,
          4
        ],
        [
          9,
          5,
          8,
          11,
          9,
          4
        ],
        [
          9,
          5,
          8,
          11,
          9,
          7
        ],
        [
          12,
          4,
          8,
          5,
          9,
          7
        ],
        [
          12,
          4,
          5,
          5,
          12,
          7
        ],
        [
          12,
          12,
          5,
          8,
          12,
          12
        ],
        [
          8,
          12,
          10,
          8,
          8,
          12
        ],
        [
          8,
          6,
          10,
          8,
          8,
          10
        ],
        [
          10,
          6,
          11,
          12,
          10,
          10
        ],
        [
          10,
          11,
          11,
          12,
          10,
          10
        ],
        [
          11,
          11,
          9,
          7,
          10,
          11
        ],
        [
          11,
          8,
          9,
          7,
          4,
          11
        ],
        [
          5,
          8,
          12,
          7,
          4,
          11
        ],
        [
          5,
          10,
          12,
          10,
          12,
          5
        ],
        [
          4,
          10,
          9,
          10,
          12,
          5
        ],
        [
          4,
          7,
          9,
          11,
          12,
          5
        ],
        [
          12,
          7,
          9,
          11,
          11,
          4
        ],
        [
          12,
          11,
          11,
          11,
          11,
          4
        ],
        [
          12,
          11,
          11,
          12,
          10,
          10
        ],
        [
          6,
          9,
          12,
          12,
          10,
          10
        ],
        [
          6,
          9,
          12,
          4,
          6,
          6
        ],
        [
          8,
          12,
          7,
          4,
          6,
          6
        ],
        [
          8,
          12,
          7,
          4,
          8,
          9
        ],
        [
          8,
          12,
          7,
          8,
          8,
          9
        ],
        [
          10,
          12,
          8,
          8,
          8,
          9
        ],
        [
          7,
          10,
          8,
          8,
          8,
          7
        ],
        [
          7,
          10,
          6,
          11,
          10,
          7
        ],
        [
          12,
          7,
          6,
          11,
          11,
          7
        ],
        [
          12,
          7,
          6,
          5,
          11,
          5
        ],
        [
          11,
          9,
          9,
          5,
          12,
          5
        ],
        [
          11,
          9,
          9,
          12,
          12,
          10
        ],
        [
          10,
          11,
          12,
          12,
          7,
          10
        ],
        [
          10,
          12,
          12,
          6,
          7,
          9
        ],
        [
          7,
          12,
          6,
          6,
          9,
          9
        ],
        [
          7,
          10,
          6,
          8,
          9,
          8
        ],
        [
          9,
          10,
          10,
          8,
          6,
          8
        ],
        [
          9,
          11,
          10,
          10,
          6,
          12
        ],
        [
          9,
          11,
          7,
          10,
          12,
          12
        ],
        [
          11,
          11,
          7,
          12,
          12,
          10
        ],
        [
          11,
          5,
          8,
          12,
          7,
          10
        ],
        [
          11,
          5,
          8,
          11,
          7,
          8
        ],
        [
          12,
          10,
          4,
          11,
          9,
          8
        ],
        [
          12,
          10,
          4,
          5,
          9,
          9
        ]
      ],
      "weights": [
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          3,
          3,
          3,
          3,
          0,
          0
        ],
        [
          2,
          3,
          2,
          3,
          0,
          0
        ],
        [
          0,
          4,
          0,
          0,
          0,
          0
        ],
        [
          0,
          3,
          0,
          0,
          0,
          0
        ],
        [
          0,
          3,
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
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          1
        ],
        [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          5,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        [
          0,
          0,
          0,
          0,
          3,
          2
        ],
        [
          0,
          0,
          0,
          0,
          4,
          3
        ],
        [
          0,
          0,
          0,
          0,
          0,
          3
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        [
          0,
          0,
          0,
          0,
          3,
          2
        ],
        [
          0,
          0,
          0,
          0,
          3,
          3
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          4
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          0
        ],
        [
          3,
          0,
          3,
          3,
          0,
          0
        ],
        [
          2,
          3,
          2,
          3,
          0,
          0
        ],
        [
          1,
          4,
          1,
          3,
          0,
          0
        ],
        [
          0,
          3,
          0,
          0,
          0,
          0
        ],
        [
          0,
          3,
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
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          3
        ],
        [
          0,
          0,
          0,
          0,
          0,
          3
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
          0,
          0,
          0,
          1,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          4
        ],
        [
          0,
          0,
          0,
          0,
          5,
          4
        ],
        [
          0,
          0,
          0,
          0,
          5,
          3
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
          0,
          0,
          0,
          1,
          3
        ],
        [
          0,
          0,
          0,
          0,
          1,
          3
        ],
        [
          0,
          0,
          0,
          0,
          2,
          3
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          3,
          0,
          3,
          3,
          0,
          0
        ],
        [
          2,
          0,
          2,
          3,
          0,
          0
        ],
        [
          1,
          4,
          1,
          3,
          0,
          0
        ],
        [
          1,
          3,
          1,
          3,
          0,
          0
        ],
        [
          0,
          3,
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
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          1
        ],
        [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          5,
          0
        ],
        [
          0,
          0,
          0,
          0,
          4,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          0
        ],
        [
          0,
          0,
          0,
          0,
          2,
          0
        ],
        [
          0,
          0,
          0,
          0,
          1,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          2
        ],
        [
          0,
          0,
          0,
          0,
          4,
          3
        ],
        [
          0,
          0,
          0,
          0,
          5,
          3
        ],
        [
          0,
          0,
          0,
          0,
          0,
          4
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          3,
          2
        ],
        [
          0,
          0,
          0,
          0,
          3,
          3
        ],
        [
          0,
          0,
          0,
          0,
          2,
          3
        ],
        [
          0,
          0,
          0,
          0,
          1,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          4
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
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
          0,
          0
        ],
        [
          0,
          0,
          0,
          0,
          0,
          0
        ]
      ],
      "reel_lengths": [
        192,
        192,
        192,
        192,
        192,
        192
      ],
      "cascade_source": "reel_strip",
      "source_reel_set": 3
    }
  ],
  "runtime_version": "0.0.0.0",
  "source_xlsx": "H0271A.xlsx",
  "cascade_symbol_source": "reel_strip",
  "reel_source_workbook": "C:\\Users\\rhinshen\\Mine\\個人工作區\\市場資訊\\H5\\遊戲資源\\PP - Gates of Olympus 1000\\還原輪帶_Gates_of_Olympus_1000.xlsx",
  "reel_set_usage": {
    "BG": {
      "sets": [
        0,
        1,
        2
      ],
      "weights": [
        9698,
        19298,
        2344
      ]
    },
    "FG": {
      "sets": [
        3,
        4
      ],
      "spin_counts": [
        6,
        9
      ]
    },
    "BF_FG": {
      "sets": [
        3,
        4
      ],
      "spin_counts": [
        6,
        9
      ]
    },
    "BF_ENTRY": {
      "source": "Three FG_Symbol-equivalent symbol pools with distinct regular-symbol phase layouts",
      "table": "BF_Symbol",
      "rule": "positive stop counts [9, 12, 9, 9, 71, 28]; every RNG combination has exactly four C1 (one per R1-R4), zero C1 on R5-R6 and no C2/C3; stop sets are chosen so that every regular symbol can reach at most 7 cells board-wide, making an Any-8 win structurally impossible on the entry screen"
    }
  },
  "config_note": "三隻小豬發想：H027 92A（7.4.0.0）合併 config_A；輪帶 C2/C3 改同輪上一格一般符號；Card System 關",
  "frame_multiplier": {
    "levels": [
      "straw",
      "wood",
      "brick"
    ],
    "straw": {
      "values": [
        1,
        2,
        3,
        4,
        5
      ],
      "weights": [
        50,
        25,
        13,
        8,
        4
      ]
    },
    "wood": {
      "values": [
        5,
        6,
        8,
        10,
        12,
        15,
        20
      ],
      "weights": [
        30,
        22,
        18,
        12,
        8,
        6,
        4
      ]
    },
    "brick": {
      "values": [
        20,
        25,
        30,
        40,
        50,
        75,
        100,
        150,
        200,
        250,
        500,
        1000,
        2500
      ],
      "weights": [
        3000,
        2200,
        1600,
        1100,
        800,
        500,
        350,
        180,
        120,
        80,
        40,
        20,
        10
      ]
    }
  }
};
