window.H050_VERSION_MANIFEST = {
  "current": "1.0.0.0",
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
      "working": true,
      "configs": {
        "A": "config_01A.js"
      },
      "changes": [
        "BG 表 0～2 第 2 輪重排：低分金色符號換到同符號正上方（符號種類與數量不變、Scatter 不動），讓金色變成的 WW 容易往下掉、原框不會馬上被消成木頭（修改紀錄第 38 條）。",
        "BG 停輪權重由第 34 條權重重算、BG 掉落金色減半、BG 選表只用表 0；Oldhand 一般押注 BG 卡片重解。",
        "0.1.0.0 的最後狀態（含 BF 進場輪帶重做、產線 01）封存在 Versions/0.1.0.0/。"
      ]
    }
  ]
};
