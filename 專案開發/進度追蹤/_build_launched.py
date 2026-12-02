"""產生 遊戲上線總表.html（中辦／北辦／Landbase 全部遊戲：即將上線、已上線、未排定）。

資料：來源資料/ 最新的 notion_views_YYYY-MM-DD.md（Notion 三視圖）＋ sheet_YYYY-MM-DD.md（ParSheet ID）。
狀態在網頁端依「今天」判定：上線日(菲) <= 今天＝已上線、之後＝即將上線、沒填＝未排定。
中辦遊戲有本機專案（Slots/H0xx_名稱，以 ParSheet ID 前 4 碼對應）時用本機中文名。
版面配色沿用入口站（Jumbo_Release）的暖白底＋海軍藍 hero。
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
OUT = HERE / "遊戲上線總表.html"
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
    s = s.strip()
    tentative = s.startswith("(") and s.endswith(")")
    if tentative:
        s = s[1:-1].strip()
    m = re.match(r"^(.*?)\s*-\s*(?=[㐀-鿿])(.*)$", s)
    en, zh = (m.group(1).strip(), m.group(2).strip()) if m else (s, "")
    if not m and re.search(r"[㐀-鿿]", s):
        en, zh = "", s
    return en, zh, tentative


def main():
    vpath, spath = latest("notion_views"), latest("sheet")
    views, parsheet, local = parse_views(vpath), parse_sheet(spath), local_projects()
    games = []
    for off in OFFICES:
        for r in views.get(off, []):
            gid = r.get("Game ID", "").strip()
            if not gid:
                continue
            d = r.get("上線日(菲)", "").strip()
            d = d.replace("/", "-") if re.fullmatch(r"\d{4}/\d{2}/\d{2}", d) else ""
            en, zh, tentative = split_name(r.get("遊戲名稱", ""))
            ps = parsheet.get(gid, "")
            code = ps[:4] if ps[:4] in local else ""
            if code:
                zh, tentative = local[code], False
            line = r.get("產線", "").strip()
            games.append({
                "office": off, "outsourced": line == "外包", "date": d, "zh": zh, "en": en,
                "tentative": tentative, "gid": gid, "ps": ps, "code": code,
                "type": r.get("遊戲類型", "").strip(), "tribute": r.get("致敬對象", "").strip(),
                "excl": [x for x in r.get("獨家", "").split("、") if x.strip()],
            })
    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    page = (TEMPLATE.replace("__DATA__", json.dumps(games, ensure_ascii=False))
            .replace("__STAMP__", stamp).replace("__SRC__", html.escape(f"{vpath.name}、{spath.name}")))
    OUT.write_text(page, encoding="utf-8")
    cnt = {o: sum(g["office"] == o for g in games) for o in OFFICES}
    print(f"OK: {OUT.name}（共 {len(games)}：" + "、".join(f"{k} {v}" for k, v in cnt.items()) + f"；更新 {stamp}）")


TEMPLATE = r"""<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>遊戲上線總表</title>
<style>
:root{
  --bg:#f7f7f5;--surface:#fff;--surface-2:#efefec;--border:#e8e8e4;
  --text:#1a1a1a;--text-2:#6b6b6b;--text-3:#9a9a96;
  --navy:#2a3d5c;--navy-2:#3e6394;
  --zb:#4a7fd0;--bb:#2a8a74;--lb:#c2557f;
  --live:#3a8a50;--live-bg:#e7f3ea;--soon:#c47f12;--soon-bg:#fbf1de;--none:#8a8a86;--none-bg:#efefec;
  --radius:14px;--shadow:0 2px 12px rgba(0,0,0,.06);
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#121417;--surface:#1b1e23;--surface-2:#252a31;--border:#2d323a;
  --text:#e8eaed;--text-2:#a4aab3;--text-3:#737a84;--navy:#1d2a40;--navy-2:#2c4770;
  --live:#6cc38a;--live-bg:#1d3326;--soon:#e2a54a;--soon-bg:#3a2d16;--none:#9aa0a8;--none-bg:#262a30;
  --shadow:0 2px 12px rgba(0,0,0,.35);}}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:'Helvetica Neue','PingFang TC','Microsoft JhengHei',sans-serif;font-size:14px;line-height:1.55}
nav{background:var(--navy);height:52px;padding:0 48px;display:flex;align-items:center;gap:8px;font-size:.85rem}
nav a{color:rgba(255,255,255,.65);text-decoration:none}nav a:hover{color:#fff}
nav .sep{color:rgba(255,255,255,.3)}nav .cur{color:#fff;font-weight:600}
.hero{background:linear-gradient(135deg,var(--navy),var(--navy-2));color:#fff;padding:34px 48px 30px}
.hero-in,.container{max-width:1200px;margin:0 auto}
.hero h1{font-size:1.75rem;font-weight:700;letter-spacing:-.5px}
.hero p{margin-top:6px;font-size:.9rem;opacity:.75}
.container{padding:28px 48px 72px}
.status{display:flex;align-items:center;gap:10px;font-size:.82rem;color:var(--text-2);margin-bottom:20px}
.status .dot{width:8px;height:8px;border-radius:50%;background:var(--live)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:28px}
.stat{background:var(--surface);border:1px solid var(--border);border-top:3px solid var(--c);border-radius:var(--radius);padding:16px 20px;box-shadow:var(--shadow);text-align:left;font:inherit;color:inherit;cursor:pointer;transition:transform .15s,box-shadow .15s}
.stat:hover{transform:translateY(-2px)}
.stat.on{box-shadow:0 0 0 2px var(--c),var(--shadow)}
.stat b{display:block;font-size:1.8rem;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.15}
.stat span{font-size:.82rem;color:var(--text-2)}
.stat{min-width:0}
.stat .split{display:flex;flex-wrap:wrap;gap:2px 10px;margin-top:8px;font-size:.75rem;color:var(--text-2)}
.stat .split i{font-style:normal;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.seg button{white-space:nowrap}
.stat .split i::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--d)}
.controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:22px}
.seg{display:inline-flex;background:var(--surface-2);border-radius:10px;padding:3px;gap:2px}
.seg button{border:0;background:transparent;color:var(--text-2);font:inherit;font-size:.85rem;font-weight:600;padding:6px 14px;border-radius:8px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.seg button.on{background:var(--surface);color:var(--text);box-shadow:0 1px 3px rgba(0,0,0,.1)}
.seg .n{font-size:.72rem;color:var(--text-3);font-weight:600}
.seg .dot{width:7px;height:7px;border-radius:50%;background:var(--d)}
#q{flex:1 1 220px;min-width:0;padding:9px 14px;font:inherit;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:10px;outline:none}
#q:focus{border-color:var(--navy-2);box-shadow:0 0 0 3px rgba(62,99,148,.15)}
.section{margin-bottom:34px}
.sec-head{display:flex;align-items:baseline;gap:10px;margin-bottom:12px}
.sec-head h2{font-size:1.05rem;font-weight:700;display:flex;align-items:center;gap:8px}
.sec-head h2::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c)}
.sec-head .cnt{font-size:.8rem;color:var(--text-3);font-weight:600}
.month{font-size:.78rem;font-weight:700;color:var(--text-3);letter-spacing:.04em;margin:16px 0 8px 2px}
.list{display:flex;flex-direction:column;gap:8px}
.row{display:grid;grid-template-columns:64px minmax(0,1.6fr) minmax(0,1.3fr) 110px;gap:16px;align-items:center;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--oc);border-radius:12px;padding:12px 16px;box-shadow:0 1px 4px rgba(0,0,0,.04)}
.row:hover{box-shadow:var(--shadow)}
.date{text-align:center;line-height:1.1}
.date .d{font-size:1.35rem;font-weight:800;font-variant-numeric:tabular-nums}
.date .m{font-size:.7rem;color:var(--text-3);font-weight:600;margin-top:3px}
.date.none .d{font-size:1rem;color:var(--text-3)}
.name{min-width:0}
.name .zh{font-size:.98rem;font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.name .en{font-size:.78rem;color:var(--text-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.code{font-size:.72rem;font-weight:700;color:#fff;background:var(--navy-2);border-radius:5px;padding:1px 6px}
.tag{font-size:.7rem;font-weight:600;border-radius:5px;padding:1px 6px;background:var(--surface-2);color:var(--text-2)}
.tag.tent{border:1px dashed var(--text-3);background:transparent}
.meta{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.78rem;color:var(--text-2);min-width:0}
.meta span b{color:var(--text-3);font-weight:600;margin-right:4px}
.meta .ex{color:var(--lb);font-weight:600}
.meta .trib{flex-basis:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pill{justify-self:end;font-size:.75rem;font-weight:700;border-radius:99px;padding:3px 10px;white-space:nowrap}
.pill.live{color:var(--live);background:var(--live-bg)}
.pill.soon{color:var(--soon);background:var(--soon-bg)}
.pill.none{color:var(--none);background:var(--none-bg)}
.empty{padding:28px;text-align:center;color:var(--text-3);background:var(--surface);border:1px dashed var(--border);border-radius:12px}
.foot{font-size:.75rem;color:var(--text-3);margin-top:8px}
@media (max-width:900px){.stats{grid-template-columns:repeat(2,1fr)}.row{grid-template-columns:56px minmax(0,1fr) auto}.meta{grid-column:2/4;grid-row:2}}
@media (max-width:640px){nav,.hero,.container{padding-left:16px;padding-right:16px}
  .seg button{padding:6px 9px;font-size:.8rem}.date .m{font-size:.62rem;white-space:nowrap}
  .stats{gap:10px}.stat{padding:12px 14px}.stat b{font-size:1.5rem}.stat .split{font-size:.7rem}.controls .seg{overflow-x:auto;max-width:100%}
  .row{grid-template-columns:48px minmax(0,1fr);gap:10px 12px}.pill{grid-column:2;justify-self:start;grid-row:3}.meta{grid-column:2;grid-row:2}}
</style>
</head>
<body>
<nav><a href="https://rhino-boss.github.io/Jumbo_Release/">Omniplay</a><span class="sep">›</span><span class="cur">遊戲上線總表</span></nav>
<header class="hero"><div class="hero-in"><h1>遊戲上線總表</h1><p>中辦／北辦／Landbase 全部遊戲的上線日程，資料來自 Notion 遊戲管理</p></div></header>
<main class="container">
  <div class="status"><span class="dot"></span><span>資料更新：__STAMP__ ・ 每天 09:00 自動更新 ・ 今天 <span id="today"></span></span></div>
  <div class="stats" id="stats"></div>
  <div class="controls">
    <div class="seg" id="offices"></div>
    <input id="q" type="search" placeholder="搜尋遊戲名稱、Game ID、ParSheet ID、致敬對象…">
  </div>
  <div id="out"></div>
  <p class="foot">來源：Notion 遊戲管理（上線日(菲)、Game ID）、iGaming 遊戲代號一覽（ParSheet ID）；中辦遊戲有本機專案時中文名用專案名，名稱加虛線框＝暫定名稱。原始資料：__SRC__</p>
</main>
<script>
const GAMES = __DATA__;
const OFFICES = ["中辦", "北辦", "Landbase"];
const OC = {"中辦":"var(--zb)","北辦":"var(--bb)","Landbase":"var(--lb)"};
const STATUS = [["soon","即將上線","var(--soon)"],["live","已上線","var(--live)"],["none","未排定","var(--none)"]];
const WD = "日一二三四五六";
const pad = n => String(n).padStart(2, "0");
const now = new Date(), TODAY = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
document.getElementById("today").textContent = TODAY;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
GAMES.forEach(g => g.status = !g.date ? "none" : g.date <= TODAY ? "live" : "soon");
let office = "全部", status = "全部";
try { office = localStorage.getItem("golive-office") || office; status = localStorage.getItem("golive-status") || status; } catch (e) {}
const days = d => Math.round((new Date(d + "T00:00:00") - new Date(TODAY + "T00:00:00")) / 864e5);

function stats() {
  const pool = GAMES.filter(g => office === "全部" || g.office === office);
  const card = (key, label, color, list) => {
    const split = OFFICES.map(o => `<i style="--d:${OC[o]}">${o} ${list.filter(g => g.office === o).length}</i>`).join("");
    return `<button class="stat${status === key ? " on" : ""}" data-s="${key}" style="--c:${color}"><b>${list.length}</b><span>${label}</span>` +
      (office === "全部" ? `<div class="split">${split}</div>` : "") + `</button>`;
  };
  document.getElementById("stats").innerHTML = card("全部", "全部遊戲", "var(--navy-2)", pool) +
    STATUS.map(([k, n, c]) => card(k, n, c, pool.filter(g => g.status === k))).join("");
  document.getElementById("offices").innerHTML = ["全部", ...OFFICES].map(o =>
    `<button class="${o === office ? "on" : ""}" data-o="${o}">${o !== "全部" ? `<span class="dot" style="--d:${OC[o]}"></span>` : ""}${o}<span class="n">${o === "全部" ? GAMES.length : GAMES.filter(g => g.office === o).length}</span></button>`).join("");
}

function row(g) {
  let date;
  if (g.date) {
    const dt = new Date(g.date + "T00:00:00");
    date = `<div class="date"><div class="d">${pad(dt.getDate())}</div><div class="m">${dt.getMonth()+1}月・週${WD[dt.getDay()]}</div></div>`;
  } else date = `<div class="date none"><div class="d">—</div><div class="m">未排定</div></div>`;
  const title = esc(g.zh || g.en);
  const zh = `<div class="zh">${g.code ? `<span class="code">${esc(g.code)}</span>` : ""}` +
    `<span${g.tentative ? ' class="tag tent" title="暫定名稱"' : ""}>${title}</span>` +
    (g.outsourced ? `<span class="tag">外包</span>` : "") + `</div>`;
  const en = g.zh && g.en ? `<div class="en">${esc(g.en)}</div>` : "";
  const meta = [`<span><b>ID</b>${esc(g.gid)}</span>`];
  if (g.ps) meta.push(`<span><b>ParSheet</b>${esc(g.ps)}</span>`);
  if (g.type) meta.push(`<span>${esc(g.type)}</span>`);
  if (g.excl.length) meta.push(`<span class="ex">${g.excl.map(esc).join("・")}</span>`);
  if (g.tribute) meta.push(`<span class="trib" title="${esc(g.tribute)}"><b>致敬</b>${esc(g.tribute)}</span>`);
  let pill;
  if (g.status === "live") pill = `<span class="pill live">已上線</span>`;
  else if (g.status === "soon") { const n = days(g.date); pill = `<span class="pill soon">${n === 0 ? "今天" : "D-" + n}</span>`; }
  else pill = `<span class="pill none">未排定</span>`;
  return `<div class="row" style="--oc:${OC[g.office]}">${date}<div class="name">${zh}${en}</div><div class="meta">${meta.join("")}</div>${pill}</div>`;
}

function section(key, label, color, list) {
  if (!list.length) return "";
  let html = `<section class="section"><div class="sec-head" style="--c:${color}"><h2>${label}</h2><span class="cnt">${list.length} 款</span></div><div class="list">`;
  let last = "";
  for (const g of list) {
    const m = g.date ? `${g.date.slice(0, 4)} 年 ${+g.date.slice(5, 7)} 月` : "";
    if (m && m !== last) { html += `</div><div class="month">${m}</div><div class="list">`; last = m; }
    html += row(g);
  }
  return html + `</div></section>`;
}

function render() {
  stats();
  const q = document.getElementById("q").value.trim().toLowerCase();
  const pool = GAMES.filter(g => (office === "全部" || g.office === office) &&
    (!q || [g.zh, g.en, g.gid, g.ps, g.code, g.tribute, g.type, g.office, ...g.excl].join(" ").toLowerCase().includes(q)));
  const by = k => pool.filter(g => g.status === k);
  const soon = by("soon").sort((a, b) => a.date.localeCompare(b.date) || a.gid.localeCompare(b.gid));
  const live = by("live").sort((a, b) => b.date.localeCompare(a.date) || a.gid.localeCompare(b.gid));
  const none = by("none").sort((a, b) => a.gid.localeCompare(b.gid));
  const parts = {soon: section("soon", "即將上線", "var(--soon)", soon), live: section("live", "已上線", "var(--live)", live), none: section("none", "未排定", "var(--none)", none)};
  const html = status === "全部" ? parts.soon + parts.live + parts.none : parts[status];
  document.getElementById("out").innerHTML = html || `<div class="empty">沒有符合的遊戲</div>`;
}
const save = () => { try { localStorage.setItem("golive-office", office); localStorage.setItem("golive-status", status); } catch (e) {} };
document.getElementById("offices").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; office = b.dataset.o; save(); render(); });
document.getElementById("stats").addEventListener("click", e => { const b = e.target.closest(".stat"); if (!b) return; status = status === b.dataset.s ? "全部" : b.dataset.s; save(); render(); });
document.getElementById("q").addEventListener("input", render);
render();
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
