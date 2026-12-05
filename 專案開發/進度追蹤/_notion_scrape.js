// Notion 遊戲管理：抓「中辦主流」「北辦」「Landbase」三個視圖，結果寫回頁面 <pre> 供 get_page_text 讀取。
// 用法（Claude in Chrome）：開 https://app.notion.com/p/285a24db19f180eab346f2a3f3dee4e7 → javascript_tool 執行本檔內容
// → get_page_text 取文字 → 存成 來源資料/notion_views_YYYY-MM-DD.md（檔頭兩行照前一份）→ 重新整理 Notion 頁面還原。
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const VIEWS = [["中辦", "中辦主流"], ["Landbase", "Landbase"], ["北辦", "北辦"]];
  const WANT = ["Game ID", "遊戲名稱", "產線", "遊戲類型", "上線日(菲)", "致敬對象", "獨家"];
  async function scrape() {
    const sc = document.querySelector(".notion-table-view")?.closest(".notion-scroller")
      || document.querySelector(".notion-frame .notion-scroller");
    const heads = [...document.querySelectorAll(".notion-table-view-header-cell")].map(e => e.innerText.trim());
    const hsc = [...document.querySelectorAll(".notion-scroller")].filter(s => s.scrollWidth > s.clientWidth + 5);
    const rows = {};
    const collect = () => document.querySelectorAll(".notion-table-view-cell[data-row-index]").forEach(c => {
      const r = c.getAttribute("data-row-index"), k = c.getAttribute("data-col-index");
      (rows[r] = rows[r] || {})[k] = c.innerText.trim();
    });
    sc.scrollTop = 0; await sleep(600);
    for (let i = 0; i < 100; i++) {
      for (const h of hsc) h.scrollLeft = 0; await sleep(150); collect();
      for (const h of hsc) h.scrollLeft = h.scrollWidth; await sleep(150); collect();
      const before = sc.scrollTop; sc.scrollTop += 400; await sleep(350); collect();
      if (sc.scrollTop === before) break;
    }
    const idx = WANT.map(w => heads.indexOf(w));
    const cols = WANT.filter((w, i) => idx[i] >= 0);
    const lines = Object.keys(rows).sort((a, b) => a - b)
      .map(k => idx.filter(i => i >= 0).map(i => (rows[k][i] || "").replace(/\n/g, "、").replace(/\|/g, "／")).join("|"))
      .filter(l => /^\d/.test(l));
    return [cols.join("|"), ...lines].join("\n");
  }
  const out = [];
  for (const [key, tab] of VIEWS) {
    let t = [...document.querySelectorAll('[role="tab"]')].find(e => e.innerText.trim() === tab);
    if (!t) { // 視窗窄時視圖會收進「N more…」選單
      const more = [...document.querySelectorAll('[role="button"]')].find(e => /more…/.test(e.innerText));
      if (more) { more.click(); await sleep(1000);
        t = [...document.querySelectorAll('[role="menuitem"], [role="option"]')].find(e => e.innerText.trim() === tab); }
    }
    if (!t) { out.push("## " + key + "\n（找不到視圖：" + tab + "）"); continue; }
    t.click(); await sleep(2500);
    out.push("## " + key + "\n" + await scrape());
  }
  const txt = out.join("\n\n");
  document.body.innerHTML = "";
  const p = document.createElement("pre"); p.textContent = txt; document.body.appendChild(p);
  return txt.length;
})();
