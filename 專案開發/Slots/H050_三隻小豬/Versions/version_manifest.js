window.H050_VERSION_MANIFEST = {
  "current": "1.2.0.0",
  "version_rule": {
    "format": "遊戲參數.卡片權重.SCR.其他文件",
    "retention": "只有第 1、2 碼不同的數學版本分開保留；第 1、2 碼相同時只保留第 3、4 碼最新版本。"
  },
  "versions": [
    {
      "version": "0.1.0.0",
      "math_key": "0.1",
      "date": "2026-11-27",
      "working": false,
      "configs": {
        "A": "config_01A.js"
      },
      "changes": [
        "由遊戲發想（Slots/其他/其他遊戲/遊戲發想/三隻小豬）轉成正式專案 H050；數學同發想版最後一版（修改紀錄第 24 條，Demo 唯一碼 3EKCQS）。",
        "規格：彩罐熱舞（H026）5×3、20 線、Cascade；金色符號中獎轉 WW 並加框（茅草 → 木頭 → 磚頭），Mult＝1＋所有框倍數；輪帶近似 PG Piñata Wins。",
        "產線 01，系列 A，層級 92A；數學模型 Source/01/H0501.xlsx、H050192A.xlsx。"
      ]
    },
    {
      "version": "1.0.0.0",
      "math_key": "1.0",
      "date": "2026-11-30",
      "working": false,
      "configs": {
        "A": "config_01A.js"
      },
      "changes": [
        "BG 表 0～2 第 2 輪重排：低分金色符號換到同符號正上方（符號種類與數量不變、Scatter 不動），讓金色變成的 WW 容易往下掉、原框不會馬上被消成木頭（修改紀錄第 38 條）。",
        "BG 停輪權重由第 34 條權重重算、BG 掉落金色減半、BG 選表只用表 0；Oldhand 一般押注 BG 卡片重解。",
        "0.1.0.0 的最後狀態（含 BF 進場輪帶重做、產線 01）封存在 Versions/0.1.0.0/。"
      ]
    },
    {
      "version": "1.1.0.0",
      "math_key": "1.1",
      "date": "2026-12-02",
      "working": false,
      "configs": {
        "A": "config_01A.js"
      },
      "changes": [
        "SCR 改用 simulator.py 模擬機實測（Card On、彩金關），Simulator 正式驗證加入彩金（修改紀錄第 40 條）。",
        "老手 Extra Bet BG 與 BF 卡片以 Card-On 實測逐區間平均倍數重做倍數傾斜，精算 EB BG 42%、BF 92.5%（修改紀錄第 41 條）。",
        "1.0.0.0 的最後狀態（含 Demo 彩金示意、Demo 量的暫定 SCR）封存在 Versions/1.0.0.0/。"
      ]
    },
    {
      "version": "1.2.0.0",
      "math_key": "1.2",
      "date": "2026-12-02",
      "working": true,
      "configs": {
        "A": "config_01A.js"
      },
      "changes": [
        "新手 BG 上限依數學模型規範 §1.7.2 開放到一般押注 100x／額外押注 200x（實際最高有權重 140x），新手 BG 卡片改自然機率形狀傾斜配平（修改紀錄第 42 條）。",
        "新手 FG 卡片只開平均倍數 56.7x 所在區間＋上下各兩格 (40, 45]～(70, 80]（修改紀錄第 43 條）。",
        "押注分級拆成 97A_Bet1（小 Bet，老手 Game 94%）／97A_Bet2（中 Bet，＝原 92A）／97A_Bet300（大 Bet，FG／BF 上限 3000x），加天花板重骰（修改紀錄第 44 條）。",
        "規範對齊：新手只在 97A_Bet2 且沒有 BF 表、天花板加單把總派彩 $20,000,000、BF 只開到底注 $1,000、BF 代號 3、config 改規範通用欄位（修改紀錄第 45 條）。",
        "自然機率報表重跑（NB／EB 10⁹、BF 10⁸）後各層卡片重解：老手額外押注 BG 最高 300x → 140x、一般押注 BG 補到 72%（修改紀錄第 46 條）。",
        "1.1.0.0 的最後狀態（老手 EB BG／BF 卡片重解，未驗證）封存在 Versions/1.1.0.0/。"
      ]
    }
  ]
};
