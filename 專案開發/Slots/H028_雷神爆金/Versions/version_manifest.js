window.H028_VERSION_MANIFEST = {
  "current": "3.5.0.2",
  "version_rule": {
    "main_model": "H0281.xlsx 共用數學參數有變更：第一碼 +1，後三碼歸零。",
    "multiplier_weights": "只調整卡片／倍率權重：第二碼 +1，後兩碼歸零。",
    "scr": "只調整 SCR：第三碼 +1，第四碼歸零。"
  },
  "versions": [
    {
      "version": "3.5.0.2",
      "date": "2026-12-02",
      "configs": {
        "A": "config_01A.js",
        "B": "config_01B.js"
      },
      "tiers": {
        "A": [
          "97A_Bet1",
          "97A_Bet2",
          "97A_Bet300"
        ],
        "B": [
          "97B_Bet1",
          "97B_Bet2",
          "97B_Bet300"
        ]
      },
      "sources": {
        "base": "Source/H0281.xlsx",
        "97A_Bet1": "Source/H028197A_3000X_NP.xlsx",
        "97A_Bet2": "Source/H028197A_3000X.xlsx",
        "97A_Bet300": "Source/H028197A_2000X.xlsx",
        "97B_Bet1": "Source/H028197B_3000X_NP.xlsx",
        "97B_Bet2": "Source/H028197B_3000X.xlsx",
        "97B_Bet300": "Source/H028197B_2000X.xlsx"
      },
      "changes": [
        "還原至 SVN 3.5.0.2（使用者 12/02，雷神爆金從本輪大 Bet／天花板任務移除）：Source 六本 97 命名工作簿內容換回 SVN 3.5.0.2（H028194A→97A_Bet1、192A→97A_Bet2、192A_Bet100→97A_Bet300、190B→97B_Bet1、188B→97B_Bet2、188B_Bet100→97B_Bet300，只改 Overview Model 名稱為新檔名），H0281.xlsx 同 SVN；PARsheet 換回 SVN Math_Release 3.5.0.2 R 檔（同上改名），H0281R 用 SVN old/H0281R.xlsx（與 H0281 相符）；撤銷 3.5.0.3 A 版老手配平（BG (60,70] Fix Num、Free Game 列平均倍率、94A FG ±996、92A_Bet100 FG Fix Num）、3.5.1.0 大 Bet FG 3000x、天花板重骰與 Bet1／Bet300 刪新手欄；config_01A 三層老手 normal_bet weight_bg／weight_fg 由 SVN A 版工作簿 Detail K 欄縮放至 1e9 重產（同 B 版 3.5.0.2 作法），config_01B 回 3.5.0.2 原值，excel_version 全部 3.5.0.2，不含 ceiling；simulator.py 與 Demo 拿掉天花板重骰，保留 97 層級、$1／$300 押注分級、彩金列與版本選單；Source/version.txt 3.5.0.2。改動前狀態封存 Versions/3.5.1.0/。未跑模擬（驗證沿用 3.5.0.2 原結果）。"
      ]
    },
    {
      "version": "3.5.1.0",
      "date": "2026-12-01",
      "configs": {
        "A": "Versions/3.5.1.0/config_01A.js",
        "B": "Versions/3.5.1.0/config_01B.js"
      },
      "tiers": {
        "A": [
          "97A_Bet1",
          "97A_Bet2",
          "97A_Bet300"
        ],
        "B": [
          "97B_Bet1",
          "97B_Bet2",
          "97B_Bet300"
        ]
      },
      "sources": {
        "base": "Versions/3.5.1.0/Source/H0281.xlsx",
        "97A_Bet1": "Versions/3.5.1.0/Source/H028197A_Bet1.xlsx",
        "97A_Bet2": "Versions/3.5.1.0/Source/H028197A_Bet2.xlsx",
        "97A_Bet300": "Versions/3.5.1.0/Source/H028197A_Bet300.xlsx",
        "97B_Bet1": "Versions/3.5.1.0/Source/H028197B_Bet1.xlsx",
        "97B_Bet2": "Versions/3.5.1.0/Source/H028197B_Bet2.xlsx",
        "97B_Bet300": "Versions/3.5.1.0/Source/H028197B_Bet300.xlsx"
      },
      "changes": [
        "大 Bet FG 上限放寬（新天花板 BG $5,000,000／FG $15,000,000，數學模型規範 §1.7.2／§1.7.3）：97A_Bet300／97B_Bet300 老手 NB FG 與 BF 卡組改與 97A_Bet2／97B_Bet2 逐格相同——97A NB／BF 上限 2000x → 3000x、97B BF 2000x → 3000x（97B NB 維持 2000x，同 97B_Bet2，使用者 12/01 確認）；Source 與 PARsheet 的 _Bet300 工作簿改為 _Bet2 複本（只差 Overview Model 名稱）。",
        "版號依使用者 12/01 定案跳第 3 碼，A、B 六本全升 3.5.1.0（A 原 3.5.0.3、B 原 3.5.0.2）：Source／PARsheet 工作簿版本格、config tiers excel_version 同步；權重相同沿用 _Bet2 驗證，未另跑模擬；升版前封存 3.5.0.3（改動前的 config_01A／01B 與六本 97 命名工作簿）到 Versions/3.5.0.3/，舊版 Demo 改讀該處；新增 Source/version.txt（3.5.1.0）。"
      ]
    },
    {
      "version": "3.5.0.3",
      "date": "2026-09-22",
      "configs": {
        "A": "Versions/3.5.0.3/config_01A.js",
        "B": "Versions/3.5.0.3/config_01B.js"
      },
      "tiers": {
        "A": ["97A_Bet1", "97A_Bet2", "97A_Bet300"],
        "B": ["97B_Bet1", "97B_Bet2", "97B_Bet300"]
      },
      "sources": {
        "base": "Versions/3.5.0.3/Source/H0281.xlsx",
        "88B": "Versions/3.5.0.3/Source/H02888B.xlsx",
        "88B_Bet100": "Versions/3.5.0.3/Source/H02888B_Bet100.xlsx",
        "90B": "Versions/3.5.0.3/Source/H02890B.xlsx",
        "92A": "Versions/3.5.0.3/Source/H02892A.xlsx",
        "92A_Bet100": "Versions/3.5.0.3/Source/H02892A_Bet100.xlsx",
        "94A": "Versions/3.5.0.3/Source/H02894A.xlsx",
        "97A_Bet1": "Versions/3.5.0.3/Source/H028197A_Bet1.xlsx",
        "97A_Bet2": "Versions/3.5.0.3/Source/H028197A_Bet2.xlsx",
        "97A_Bet300": "Versions/3.5.0.3/Source/H028197A_Bet300.xlsx",
        "97B_Bet1": "Versions/3.5.0.3/Source/H028197B_Bet1.xlsx",
        "97B_Bet2": "Versions/3.5.0.3/Source/H028197B_Bet2.xlsx",
        "97B_Bet300": "Versions/3.5.0.3/Source/H028197B_Bet300.xlsx"
      },
      "changes": [
        "老手天花板配平（92A／94A／92A_Bet100 三本）：Detail「Free Game」列觸發局 BG 平均倍率 8.814467（自然值）→ 7.7609（1e9 card-off 自然量測 E[X|X≤70]，Record H0281_03_2609221714_betmode0_109）；E15 平均倍率陣列縮至第 64 列（比照 Detail_Newbie 作法，E79 改靜態值）。",
        "老手 BG (60,70] Fix Num（Detail!H35）0.227557583445012 → 0.276912971632214，配平截斷平均造成的 −0.3512pp；BG 權重由公式鏈重生，三本逐格相同（共用欄標準）。",
        "各本微調至理論 Game RTP 六位小數精確：92A 0.920000000794（免微調）、94A 0.940000000108（老手 FG (20,25] −996 → 40,561,600、(180,200] +996 → 14,685,799，總和不變）、92A_Bet100 0.919999997333（FG (60,70] Fix Num 2.0130072935 → 2.0136665013，公式鏈重生）。",
        "修復潛在壞公式（K 欄靜態化後 ANCHORARRAY 必 #REF!，先前僅補快取）：92A/94A Detail!J7/J8 改 =LOOKUP(2,1/(K86:K149<>0),P86:P149)／K163:K226 版（值 3000/3000）、94A Detail_Newbie!J7 同式（值 100）、92A Detail!N163:N226 壞公式殘骸清除。",
        "config_92A／94A／92A_Bet100：老手 normal_bet weight_bg/weight_fg 重生（每組整體縮放至精確 1e9）；新手與 BF 各組保留原值（維持與 88B/90B 系列 config 逐格一致）；excel_version → 3.5.0.3。",
        "PARsheet R 檔三份重產（0 殘留公式）；送驗包 文件/101016 更新：H028192/H028194 Overview 改前作送驗格式 RTP 主列（Base Bet｜Game RTP｜Bonus RTP｜Link RTP｜Total RTP｜Hit JP Symbol appear rate，Game RTP 顯示 6 位小數；92：0.920000+0.02+0.02=0.96、94：0.940000+0.02+0=0.96），Model 名改 H028192/H028194；Simulator config_92/config_94 重生並精簡。",
        "88B／90B／88B_Bet100 未配平（僅做 92/94 兩版，Bet100 因老手 BG 共用欄連動一併配平）：88B/90B 老手 Card-On 實跑將低於帳面約 0.35pp，已知限制。",
        "2026-09-24 Demogame 介面：符號顯示規則統一（Demogame規範 4.2.3）——Image 開時有圖格不顯示符號代號與符號框，Image 關時顯示框＋代號，代號改一般字重；純 CSS 金框加 keep-symbol-frame 保留。未修改 XLSX／Config 數學參數。",
        "2026-10-06 Demogame 介面：符號圖片開局前預載＋改用 WebP（Demogame規範 2.3 圖片預載）——DEMOGAME_IMAGE_TOGGLE 新增 images 清單（52 張，含 1x2～1x4 大符號長圖），由 demogame_common.js?v=4 開局前預載並解碼，期間擋住操作、超過 120 ms 顯示載入遮罩；載入失敗自動改文字顯示。符號圖 PNG 2,595 KB → WebP 490 KB，原 PNG 保留。驗證：本機伺服器 52／52 張預載完成、遮罩消失、Console 無例外。未修改 XLSX／Config 數學參數。"
      ]
    }
  ]
};
