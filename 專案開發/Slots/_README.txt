Slots
=====

正式遊戲專案。一款遊戲一個資料夾 H0xx_遊戲名稱/，目錄結構與必備檔見
專案需知/開發規範/產出與紀錄規範.md 第 3 節（範例 H026_彩罐熱舞 1000/）。

其他項目
- demogame_common.js／.css   所有 Demo 共用的程式與樣式
- game_list.md               遊戲代號一覽（Game ID、ParSheet ID、線上資料）
- OP Jackpot/                OP 彩金檔（JP0100A／B／C）
- 共用資料/                  Game List_Online.xlsx、遊戲資源、一些記錄（反饋紀錄.md、基本資訊.md）
- 遊戲庫/                    遊戲發想、克隆遊戲、舊的遊戲（見該資料夾 _README.txt）

專案資料夾注意事項
1. 根目錄只留 game_rule.md、config_<產線><系列>.js、simulator.py、index.html、report.html；檔名全小寫底線，config 的系列字母大寫（config_01A.js）。
2. 中間檔（game_help.md、game_description.md、math_document_description.md、monthly_share_draft.md）放 其他/；Demo 讀 ./其他/game_help.md。
3. 會因產線不同的檔依產線分資料夾：Source/<產線>/、對外文件/PARsheet/<產線>/。產線 03 墨西哥與 01 相同，不建 03 檔案。
4. 數學模型 xlsx 不寫版本號，版本記在 Source/<產線>/version.txt；不得自行跳版本號，要跳先問。
5. 升第 1、2 碼前先把舊版封存到 Versions/<舊版本>/，並更新 version_manifest；上線後 Versions 每個第一碼只留最新版。
6. 修改紀錄.md 只記數學調性，依四碼版本分節，句尾附日期。
7. 改 demogame_common.js／.css 必同時升各遊戲 index.html 的 ?v= 版號。
8. 進正式專案先跟使用者確認 PARsheet ID、Game ID、市場編號；產線不得留發想用的 99。
9. 模擬一律丟模擬機（ssh sim，/root/Simulator/H0xx_名稱/），用模擬機前先排程；本機只跑 3 分鐘內可完成的工作。
10. 給 SPS 只交 config*.js 與 simulator.py（對外文件/To SPS/<GameID>_<版本>.zip）。
11. Demo、Help、規則、報告一律繁體中文。
12. 天花板：101020 起與 H026、H045、超級寶石 1000 用新配置，其餘用舊配置（專案需知/開發規範/Omniplay/天花板說明.md）。
13. 這裡會推到 GitHub Pages，網址分大小寫；搬動或改名資料夾會改線上網址，先提醒。
