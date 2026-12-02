"""產生 已上線遊戲.html（中辦／北辦／Landbase 三分頁）。

資料：來源資料/ 最新的 notion_views_YYYY-MM-DD.md（Notion 三視圖）＋ sheet_YYYY-MM-DD.md（ParSheet ID）。
已上線＝上線日(菲) <= 今天。中辦遊戲有本機專案（Slots/H0xx_名稱，以 ParSheet ID 前 4 碼對應）時用本機中文名。
用法：py -B _build_launched.py
"""
import html
import json
import re
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE / "來源資料"
SLOTS = HERE.parent / "Slots"
OUT = HERE / "已上線遊戲.html"
OFFICES = ["中辦", "北辦", "Landbase"]


def latest(prefix):
    files = sorted(SRC.glob(f"{prefix}_????-??-??.md"))
    if not files:
        raise SystemExit(f"找不到 來源資料/{prefix}_*.md")
    return files[-1]


def parse_views(path):
    views, cur, head = {}, None, None
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            cur, head = line[3:].strip(), None
            views[cur] = []
        elif cur and "|" in line and not line.startswith("|"):
            cells = line.split("|")
            if head is None:
                head = cells
            else:
                views[cur].append(dict(zip(head, cells)))
    return views


def parse_sheet(path):
    ids = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        if len(c) >= 3 and re.fullmatch(r"\d{6}", c[1]):
            ids.setdefault(c[1], c[2])
    return ids


def local_projects():
    out = {}
    for d in SLOTS.glob("H[0-9][0-9][0-9]_*"):
        if d.is_dir():
            code, name = d.name.split("_", 1)
            out[code] = name
    return out


def split_name(s):
    m = re.match(r"^(.*?)\s*-\s*(?=[㐀-鿿])(.*)$", s)
    return (m.group(1).strip(), m.group(2).strip()) if m else (s.strip(), "")


def main():
    today = datetime.now().strftime("%Y/%m/%d")
    vpath, spath = latest("notion_views"), latest("sheet")
    views, parsheet, local = parse_views(vpath), parse_sheet(spath), local_projects()
    data = {}
    for off in OFFICES:
        rows = []
        for r in views.get(off, []):
            d = r.get("上線日(菲)", "").strip()
            if not re.fullmatch(r"\d{4}/\d{2}/\d{2}", d) or d > today:
                continue
            gid = r.get("Game ID", "").strip()
            en, zh = split_name(r.get("遊戲名稱", ""))
            ps = parsheet.get(gid, "")
            code = ps[:4] if ps[:4] in local else ""
            if code:
                zh = local[code]
            rows.append({
                "date": d.replace("/", "-"), "zh": zh, "en": en, "gid": gid, "ps": ps, "code": code,
                "type": r.get("遊戲類型", ""), "tribute": r.get("致敬對象", ""), "excl": r.get("獨家", ""),
                "line": r.get("產線", ""),
            })
        rows.sort(key=lambda x: (x["date"], x["gid"]), reverse=True)
        data[off] = rows
    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    src_note = f"{vpath.name}、{spath.name}"
    page = TEMPLATE.replace("__DATA__", json.dumps(data, ensure_ascii=False)) \
                   .replace("__STAMP__", stamp).replace("__SRC__", html.escape(src_note))
    OUT.write_text(page, encoding="utf-8")
    print(f"OK: {OUT.name}（" + "、".join(f"{k} {len(v)}" for k, v in data.items()) + f"；更新 {stamp}）")


TEMPLATE = r"""<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>已上線遊戲</title>
<style>
:root{--bg:#f6f7f9;--card:#fff;--text:#1f2328;--muted:#6b7280;--line:#e5e7eb;--accent:#d9a13f;
  --c1:#4a7fd0;--c2:#6b8f71;--c3:#c2557f;--chip:#f1f3f5;}
@media (prefers-color-scheme:dark){:root{--bg:#14161a;--card:#1c1f24;--text:#e6e8eb;--muted:#9aa1ab;--line:#2c3036;--chip:#262a30;}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:14px/1.6 "Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:28px 16px 48px}
h1{font-size:22px;margin:0 0 4px}
.sub{color:var(--muted);font-size:13px;margin-bottom:20px}
.stats{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.stat{flex:1 0 150px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 16px;border-top:3px solid var(--c)}
.stat b{display:block;font-size:24px}
.stat span{color:var(--muted);font-size:12px}
.bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.tabs{display:flex;gap:6px;flex-wrap:wrap}
.tab{border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:999px;padding:6px 14px;cursor:pointer;font:inherit}
.tab.on{background:var(--text);color:var(--bg);border-color:var(--text)}
.tab small{opacity:.7;margin-left:4px}
input{flex:1 1 200px;min-width:0;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:8px;padding:7px 12px;font:inherit}
.tbl{background:var(--card);border:1px solid var(--line);border-radius:10px;overflow-x:auto}
table{width:100%;border-collapse:collapse;min-width:760px}
th,td{padding:9px 12px;text-align:left;border-bottom:1px solid var(--line);white-space:nowrap}
td.wrap{white-space:normal;min-width:140px}
th{font-size:12px;color:var(--muted);font-weight:600;cursor:pointer;user-select:none;position:sticky;top:0;background:var(--card)}
tr:last-child td{border-bottom:0}
tbody tr:hover{background:var(--chip)}
.en{color:var(--muted);font-size:12px;display:block}
.chip{display:inline-block;background:var(--chip);border-radius:4px;padding:0 6px;font-size:12px;margin:1px 2px 1px 0}
.code{font-weight:600;color:var(--c1)}
.year{background:var(--bg);font-weight:600;color:var(--muted);font-size:12px}
.foot{color:var(--muted);font-size:12px;margin-top:14px}
.empty{padding:24px;text-align:center;color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
  <h1>已上線遊戲</h1>
  <div class="sub">中辦／北辦／Landbase，依 Notion 上線日(菲) ≤ 今天判定。資料更新：__STAMP__（每天 09:00 自動更新）</div>
  <div class="stats" id="stats"></div>
  <div class="bar"><div class="tabs" id="tabs"></div><input id="q" placeholder="搜尋遊戲、Game ID、致敬對象…"></div>
  <div class="tbl"><table><thead id="th"></thead><tbody id="tb"></tbody></table></div>
  <div class="foot">來源：Notion 遊戲管理（上線日、Game ID）、iGaming 遊戲代號一覽（ParSheet ID）；中辦遊戲有本機專案時中文名用專案名。原始資料：__SRC__</div>
</div>
<script>
const DATA = __DATA__;
const COLORS = {"中辦":"var(--c1)","北辦":"var(--c2)","Landbase":"var(--c3)"};
const COLS = [["date","上線日(菲)"],["zh","遊戲"],["gid","Game ID"],["ps","ParSheet ID"],["type","類型"],["tribute","致敬對象"],["excl","獨家"]];
let cur = "中辦", sortKey = "date", asc = false;
try { cur = localStorage.getItem("launched-tab") || cur; } catch (e) {}
if (!DATA[cur]) cur = "中辦";
const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const total = Object.values(DATA).reduce((a, v) => a + v.length, 0);
document.getElementById("stats").innerHTML =
  `<div class="stat" style="--c:var(--accent)"><b>${total}</b><span>全部已上線</span></div>` +
  Object.keys(DATA).map(k => `<div class="stat" style="--c:${COLORS[k]}"><b>${DATA[k].length}</b><span>${k}</span></div>`).join("");
function render() {
  document.getElementById("tabs").innerHTML = Object.keys(DATA).map(k =>
    `<button class="tab${k === cur ? " on" : ""}" data-k="${k}">${k}<small>${DATA[k].length}</small></button>`).join("");
  document.getElementById("th").innerHTML = "<tr>" + COLS.map(([k, n]) =>
    `<th data-k="${k}">${n}${k === sortKey ? (asc ? " ↑" : " ↓") : ""}</th>`).join("") + "</tr>";
  const q = document.getElementById("q").value.trim().toLowerCase();
  let rows = DATA[cur].filter(r => !q || Object.values(r).join(" ").toLowerCase().includes(q));
  rows = rows.slice().sort((a, b) => {
    const x = String(a[sortKey]), y = String(b[sortKey]);
    return (x < y ? -1 : x > y ? 1 : (a.gid < b.gid ? -1 : 1)) * (asc ? 1 : -1);
  });
  let lastYear = "", out = "";
  for (const r of rows) {
    const y = r.date.slice(0, 4);
    if (sortKey === "date" && y !== lastYear) { out += `<tr><td class="year" colspan="${COLS.length}">${y}</td></tr>`; lastYear = y; }
    const name = (r.code ? `<span class="code">${esc(r.code)}</span> ` : "") + esc(r.zh || r.en) +
      (r.zh && r.en ? `<span class="en">${esc(r.en)}</span>` : "");
    const chips = s => String(s || "").split("、").filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join("");
    out += `<tr><td>${esc(r.date)}</td><td class="wrap">${name}</td><td>${esc(r.gid)}</td><td>${esc(r.ps) || "—"}</td>` +
      `<td>${esc(r.type) || "—"}</td><td class="wrap">${esc(r.tribute) || "—"}</td><td class="wrap">${chips(r.excl) || "—"}</td></tr>`;
  }
  document.getElementById("tb").innerHTML = out || `<tr><td class="empty" colspan="${COLS.length}">沒有符合的遊戲</td></tr>`;
}
document.getElementById("tabs").addEventListener("click", e => {
  const b = e.target.closest(".tab"); if (!b) return;
  cur = b.dataset.k; try { localStorage.setItem("launched-tab", cur); } catch (e) {} render();
});
document.getElementById("th").addEventListener("click", e => {
  const t = e.target.closest("th"); if (!t) return;
  if (sortKey === t.dataset.k) asc = !asc; else { sortKey = t.dataset.k; asc = t.dataset.k !== "date"; }
  render();
});
document.getElementById("q").addEventListener("input", render);
render();
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
