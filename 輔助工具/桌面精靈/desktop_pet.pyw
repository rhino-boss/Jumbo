"""桌面精靈：顯示並管理工作任務（讀寫 專案開發/進度追蹤/任務清單.md）。

操作
- 左鍵點精靈：跳一下，開／關任務泡泡（每次打開都重新讀檔；檔案被別人改了會自動更新）
- 左鍵拖精靈：移動
- 右鍵精靈：主選單（看任務、新增任務、重新整理、開啟清單檔、結束）
- 任務卡片：滑過顯示 切換狀態／編輯／刪除 按鈕；雙擊＝編輯；右鍵＝卡片選單（直接設定狀態）
- 段落標題（進行中／未開始／已完成）點一下可收合

寫檔
- 只改 ## 進行中／## 未開始／## 已完成 三張表的資料列，其他內容（說明、細項段落）原封不動
- 每次寫入前先備份到 .backup/（保留最近 30 份）
- 設為「已完成」自動填完成時間；從已完成改回去會清掉完成時間

圖與樣式
- 精靈：sprites/*.png（由 draw_pet.py 產生，Gemini 設計的原創黃色小精靈）；
  沒有 sprites/ 時依序改用 sprite.gif、sprite_frames.json
- 介面：ui_theme.json（Gemini 設計），缺的欄位用程式內預設值
"""
import copy
import datetime
import json
import os
import random
import re
import shutil
import tkinter as tk
import tkinter.font as tkfont
from pathlib import Path

try:  # 高 DPI：畫面清楚、座標正確
    import ctypes
    ctypes.windll.shcore.SetProcessDpiAwareness(1)
except Exception:
    pass

HERE = Path(__file__).resolve().parent
TASK_FILE = HERE.parent.parent / "專案開發" / "進度追蹤" / "任務清單.md"
MEMO_FILE = HERE / "備忘錄.md"          # 備忘錄（自由文字，自動存檔）
BACKUP_DIR = HERE / ".backup"
SPRITE_DIR = HERE / "sprites"
SPRITE_GIF = HERE / "sprite.gif"
SPRITE_JSON = HERE / "sprite_frames.json"
STATUSES = ["進行中", "未開始", "已完成"]          # 檔案中的段落順序
CYCLE = {"未開始": "進行中", "進行中": "已完成", "已完成": "未開始"}
LINES = ["PHP", "SWS", "MEX", "其他"]
KEY = "#ff00fe"          # 透明色
FRAME_MS = 140
WALK_STEP = 3
PET_PX = 128             # 精靈顯示大小
AUTO_WALK = False        # 自己隨機散步（使用者要求先固定在一個位置，2026-12-04）
POS_FILE = HERE / ".position.json"   # 拖到哪就記住，下次開在同一個位置

# ---------------------------------------------------------------- 主題
DEFAULT_THEME = {
    "font_family": "Microsoft JhengHei UI",
    "colors": {
        "bg": "#FFFDF0", "surface": "#FFFFFF", "border": "#FFE082", "shadow": "#DCD6C5",
        "text": "#3E2723", "text_muted": "#8D6E63", "primary": "#43A047", "primary_hover": "#2E7D32",
        "primary_text": "#FFFFFF", "danger": "#D32F2F", "danger_hover": "#B71C1C", "hover_bg": "#FFF8E1",
        "separator": "#EFEBE9", "header_bg": "#FFEB3B", "header_text": "#3E2723",
        "input_bg": "#FFFFFF", "input_border": "#E0D6B8", "input_focus": "#43A047"},
    "status": {
        "未開始": {"color": "#9E9E9E", "bg": "#F5F5F5", "icon": "⏸️"},
        "進行中": {"color": "#FB8C00", "bg": "#FFF3E0", "icon": "▶️"},
        "已完成": {"color": "#43A047", "bg": "#E8F5E9", "icon": "✅"}},
    "tags": {
        "PHP": {"bg": "#E3F2FD", "fg": "#1565C0"}, "SWS": {"bg": "#E8F5E9", "fg": "#2E7D32"},
        "MEX": {"bg": "#FFF3E0", "fg": "#EF6C00"}, "其他": {"bg": "#F3E5F5", "fg": "#6A1B9A"}},
    "bubble": {
        "width": 420, "radius": 16, "border_width": 2, "header_height": 50, "padding": 14,
        "max_height": 600, "card_radius": 10, "card_gap": 6, "accent_width": 4, "header_icon": "⚡",
        "title_font": ["Microsoft JhengHei UI", 12, "bold"], "card_title_font": ["Microsoft JhengHei UI", 10, "bold"],
        "note_font": ["Microsoft JhengHei UI", 9, "normal"], "section_font": ["Microsoft JhengHei UI", 10, "bold"],
        "tag_font": ["Microsoft JhengHei UI", 8, "bold"], "footer_font": ["Microsoft JhengHei UI", 8, "normal"]},
    "menu": {
        "width": 170, "radius": 10, "item_height": 34, "font": ["Microsoft JhengHei UI", 10, "normal"],
        "icons": {"看任務": "📋", "新增任務": "➕", "重新整理": "🔄", "開啟清單檔": "📂", "結束": "❌",
                  "編輯": "✏️", "刪除": "🗑️"}},
    "dialog": {
        "width": 400, "radius": 14, "padding": 18, "title_font": ["Microsoft JhengHei UI", 12, "bold"],
        "label_font": ["Microsoft JhengHei UI", 9, "bold"], "input_font": ["Microsoft JhengHei UI", 10, "normal"],
        "button_height": 34, "button_radius": 10, "segment_radius": 8},
    "decorations": [],
}


def deep_merge(base, extra):
    out = copy.deepcopy(base)
    for k, v in (extra or {}).items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = deep_merge(out[k], v)
        else:
            out[k] = v
    return out


def load_theme():
    try:
        user = json.loads((HERE / "ui_theme.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        user = {}
    return deep_merge(DEFAULT_THEME, user)


TH = load_theme()
C = TH["colors"]
UI_FONT = "Microsoft JhengHei UI"


def _unify_fonts(node):
    """所有字型統一用 UI_FONT、不用斜體（使用者要求 2026-12-04）。"""
    if isinstance(node, dict):
        for k, v in node.items():
            if isinstance(v, list) and len(v) >= 2 and isinstance(v[0], str) and isinstance(v[1], int):
                node[k] = [UI_FONT, v[1], "bold" if len(v) > 2 and v[2] == "bold" else "normal"]
            else:
                _unify_fonts(v)


_unify_fonts(TH)


def font(spec, size_delta=0):
    fam, size = spec[0], spec[1] + size_delta
    weight = spec[2] if len(spec) > 2 else "normal"
    return (fam, size, weight)


EMOJI = ("Segoe UI Emoji", 10)


# ---------------------------------------------------------------- 多螢幕
def monitor_at(x, y, nearest=True):
    """回傳 (x, y) 所在那台螢幕的工作區 (左, 上, 右, 下)；不在任何螢幕上且 nearest=False 時回傳 None。"""
    try:
        from ctypes import wintypes

        class MONITORINFO(ctypes.Structure):
            _fields_ = [("cbSize", wintypes.DWORD), ("rcMonitor", wintypes.RECT),
                        ("rcWork", wintypes.RECT), ("dwFlags", wintypes.DWORD)]
        u = ctypes.windll.user32
        u.MonitorFromPoint.restype = wintypes.HMONITOR
        h = u.MonitorFromPoint(wintypes.POINT(int(x), int(y)), 2 if nearest else 0)
        if not h:
            return None
        mi = MONITORINFO()
        mi.cbSize = ctypes.sizeof(MONITORINFO)
        u.GetMonitorInfoW(h, ctypes.byref(mi))
        r = mi.rcWork
        return (r.left, r.top, r.right, r.bottom)
    except Exception:  # noqa: BLE001
        return None


def save_prefs(**kv):
    """合併寫入 .position.json（不會把其他設定洗掉）。"""
    try:
        d = json.loads(POS_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        d = {}
    d.update(kv)
    try:
        POS_FILE.write_text(json.dumps(d), encoding="utf-8")
    except OSError:
        pass


# ---------------------------------------------------------------- 任務清單讀寫
class Task:
    __slots__ = ("date", "item", "line", "status", "done", "note")

    def __init__(self, date="", item="", line="", status="未開始", done="", note=""):
        self.date, self.item, self.line, self.status, self.done, self.note = date, item, line, status, done, note

    def key(self):
        return (self.date, self.item, self.line, self.done, self.note)

    def row(self):
        cells = [self.date, self.item, self.line, self.status, self.done, self.note]
        return "|" + "|".join(f" {clean_cell(c)} " if clean_cell(c) else " " for c in cells) + "|"


def clean_cell(s):
    s = (s or "").replace("|", "｜").replace("\r", "")
    s = re.sub(r"\s*\n\s*", "；", s.strip())
    return s


def split_row(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def is_table_header(cells):
    return cells and cells[0] == "日期"


def is_separator(cells):
    return cells and all(set(c) <= set("-: ") for c in cells)


def read_file():
    return TASK_FILE.read_text(encoding="utf-8")


def parse(text):
    """回傳 {狀態: [Task,...]}，只看三個狀態段落的表格。"""
    data = {s: [] for s in STATUSES}
    section = None
    for line in text.splitlines():
        m = re.match(r"^##\s+(.+)", line)
        if m:
            section = m.group(1).strip()
            continue
        if section in data and line.lstrip().startswith("|"):
            cells = split_row(line)
            if is_table_header(cells) or is_separator(cells):
                continue
            cells += [""] * (6 - len(cells))
            data[section].append(Task(cells[0], cells[1], cells[2], section, cells[4], cells[5]))
    return data


def load_tasks():
    return parse(read_file())


def render(text, data):
    """把 data 寫回 text 中三個段落的表格資料列，其他行不動。"""
    lines = text.splitlines()
    out, i, n = [], 0, len(lines)
    seen = set()
    while i < n:
        line = lines[i]
        out.append(line)
        m = re.match(r"^##\s+(.+)", line)
        i += 1
        if not m or m.group(1).strip() not in data:
            continue
        sec = m.group(1).strip()
        seen.add(sec)
        # 複製段落內到表頭分隔列為止的內容
        header_done = False
        while i < n and not lines[i].startswith("## "):
            cells = split_row(lines[i]) if lines[i].lstrip().startswith("|") else None
            if cells is not None and is_separator(cells):
                out.append(lines[i])
                i += 1
                header_done = True
                break
            out.append(lines[i])
            i += 1
        if not header_done:  # 段落裡沒有表格：補一張
            out += ["", "| 日期 | 項目 | 產線 | 狀態 | 完成時間 | 備註 |", "|---|---|---|---|---|---|"]
        # 略過舊資料列
        while i < n and lines[i].lstrip().startswith("|"):
            i += 1
        out += [t.row() for t in data[sec]]
    # 檔案缺段落：補在第一個非狀態段落前（或檔尾）
    missing = [s for s in STATUSES if s not in seen]
    if missing:
        block = []
        for s in missing:
            block += [f"## {s}", "", "| 日期 | 項目 | 產線 | 狀態 | 完成時間 | 備註 |", "|---|---|---|---|---|---|"]
            block += [t.row() for t in data[s]] + [""]
        out += [""] + block
    end = "\n" if text.endswith("\n") else ""
    return "\n".join(out) + end


def backup():
    BACKUP_DIR.mkdir(exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S_%f")[:-3]
    shutil.copy2(TASK_FILE, BACKUP_DIR / f"任務清單_{stamp}.md")
    olds = sorted(BACKUP_DIR.glob("任務清單_*.md"))
    for p in olds[:-30]:
        p.unlink(missing_ok=True)


def mutate(fn):
    """讀最新檔 → fn(data) 修改 → 寫回。fn 回傳 False 表示找不到任務。"""
    text = read_file()
    data = parse(text)
    if fn(data) is False:
        raise LookupError("找不到這筆任務（清單可能剛被別人改過），已重新整理。")
    backup()
    nl = "\r\n" if b"\r\n" in TASK_FILE.read_bytes() else "\n"   # 保留原本的換行字元
    with open(TASK_FILE, "w", encoding="utf-8", newline=nl) as f:
        f.write(render(text, data))


def find(data, task):
    for s in STATUSES:
        for idx, t in enumerate(data[s]):
            if t.key() == task.key():
                return s, idx
    return None


def today():
    return datetime.date.today().isoformat()


def apply_status(t, new):
    if new == "已完成" and not t.done:
        t.done = today()
    if new != "已完成":
        t.done = ""
    t.status = new


def op_add(task):
    def fn(data):
        task.date = task.date or today()
        apply_status(task, task.status)
        if task.status == "已完成":
            data["已完成"].insert(0, task)
        else:
            data[task.status].append(task)
    mutate(fn)


def op_update(old, new):
    def fn(data):
        hit = find(data, old)
        if not hit:
            return False
        s, idx = hit
        apply_status(new, new.status)
        if new.status == s:
            data[s][idx] = new
        else:
            data[s].pop(idx)
            if new.status == "已完成":
                data["已完成"].insert(0, new)
            else:
                data[new.status].append(new)
    mutate(fn)


def op_set_status(old, status):
    new = Task(old.date, old.item, old.line, old.status, old.done, old.note)
    new.status = status
    op_update(old, new)


def op_restore(task, sec, idx):
    """復原刪除：放回原本段落的原本位置。"""
    def fn(data):
        rows = data[sec]
        rows.insert(min(idx, len(rows)), task)
    mutate(fn)


def op_delete(old):
    def fn(data):
        hit = find(data, old)
        if not hit:
            return False
        data[hit[0]].pop(hit[1])
    mutate(fn)


# ---------------------------------------------------------------- 繪圖工具
def round_rect(cv, x1, y1, x2, y2, r, **kw):
    r = max(0, min(r, (x2 - x1) / 2, (y2 - y1) / 2))
    pts = [x1 + r, y1, x2 - r, y1, x2, y1, x2, y1 + r, x2, y2 - r, x2, y2,
           x2 - r, y2, x1 + r, y2, x1, y2, x1, y2 - r, x1, y1 + r, x1, y1]
    return cv.create_polygon(pts, smooth=True, **kw)


def text_width(cv, text, fnt):
    t = cv.create_text(0, 0, text=text, font=fnt, anchor="nw")
    b = cv.bbox(t)
    cv.delete(t)
    return b[2] - b[0]


def grid_to_image(grid, palette, size, scale, flip=False):
    img = tk.PhotoImage(width=size * scale, height=size * scale)
    img.put(KEY, to=(0, 0, size * scale, size * scale))
    for y, row in enumerate(grid[:size]):
        row = row[:size].ljust(size, ".")
        if flip:
            row = row[::-1]
        for x, ch in enumerate(row):
            c = palette.get(ch)
            if c and ch != ".":
                img.put(c, to=(x * scale, y * scale, (x + 1) * scale, (y + 1) * scale))
    return img


def popup(master):
    w = tk.Toplevel(master)
    w.overrideredirect(True)
    w.attributes("-topmost", True)
    w.attributes("-transparentcolor", KEY)
    w.configure(bg=KEY)
    return w


def panel(cv, x1, y1, x2, y2, r, fill=None, outline=None, bw=2):
    round_rect(cv, x1 + 2, y1 + 4, x2 + 2, y2 + 4, r, fill=C["shadow"], outline="")
    round_rect(cv, x1, y1, x2, y2, r, fill=fill or C["bg"], outline=outline or C["border"], width=bw)


def button(cv, x, y, w, h, label, cmd, kind="normal", r=10, fnt=None, tag=None):
    """畫圓角按鈕；kind：primary / danger / normal"""
    tag = tag or f"btn{id(cmd)}_{x}_{y}"
    if kind == "primary":
        bg, hv, fg = C["primary"], C["primary_hover"], C["primary_text"]
        ol = ""
    elif kind == "danger":
        bg, hv, fg = C["surface"], C["danger"], C["danger"]
        ol = C["danger"]
    else:
        bg, hv, fg = C["surface"], C["hover_bg"], C["text"]
        ol = C["input_border"]
    b = round_rect(cv, x, y, x + w, y + h, r, fill=bg, outline=ol, width=1, tags=tag)
    t = cv.create_text(x + w / 2, y + h / 2, text=label, fill=fg,
                       font=fnt or font(TH["dialog"]["label_font"], 1), tags=tag)
    hover_fg = "#FFFFFF" if kind == "danger" else fg
    cv.tag_bind(tag, "<Enter>", lambda e: (cv.itemconfigure(b, fill=hv), cv.itemconfigure(t, fill=hover_fg),
                                           cv.configure(cursor="hand2")))
    cv.tag_bind(tag, "<Leave>", lambda e: (cv.itemconfigure(b, fill=bg), cv.itemconfigure(t, fill=fg),
                                           cv.configure(cursor="")))
    cv.tag_bind(tag, "<ButtonRelease-1>", lambda e: cmd())
    return tag


# ---------------------------------------------------------------- 選單
class Menu:
    """items: [(label, icon, cmd, danger)] 或 None（分隔線）"""

    def __init__(self, app, x, y, items, title=None):
        self.app = app
        T = TH["menu"]
        w, ih, pad = T["width"], T["item_height"], 6
        title_h = 0
        if title:
            f = tkfont.Font(root=app.root, font=font(T["font"], -1))
            lines = max(1, -(-f.measure(title) // (w - 28)))
            title_h = lines * f.metrics("linespace") + 10
        h = pad * 2 + title_h + sum(9 if it is None else ih for it in items)
        m = self.win = popup(app.root)
        cv = tk.Canvas(m, width=w + 6, height=h + 8, bg=KEY, highlightthickness=0)
        cv.pack()
        panel(cv, 1, 1, w, h, T["radius"])
        yy = pad + 1
        if title:
            cv.create_text(14, yy + 2, text=title, anchor="nw", fill=C["text_muted"],
                           font=font(T["font"], -1), width=w - 24)
            yy += title_h
        for i, it in enumerate(items):
            if it is None:
                cv.create_line(12, yy + 4, w - 12, yy + 4, fill=C["separator"])
                yy += 9
                continue
            label, icon, cmd, danger = it
            fg = C["danger"] if danger else C["text"]
            tag = f"it{i}"
            bg = round_rect(cv, 6, yy + 2, w - 6, yy + ih - 2, 8, fill=C["bg"], outline="", tags=tag)
            cv.create_text(24, yy + ih / 2, text=icon, font=EMOJI, tags=tag)
            tx = cv.create_text(44, yy + ih / 2, text=label, anchor="w", font=font(T["font"]), fill=fg, tags=tag)
            hfg = C["danger"] if danger else C["primary_hover"]
            cv.tag_bind(tag, "<Enter>", lambda e, b=bg, t=tx, f=hfg: (
                cv.itemconfigure(b, fill=C["hover_bg"]), cv.itemconfigure(t, fill=f)))
            cv.tag_bind(tag, "<Leave>", lambda e, b=bg, t=tx, f=fg: (
                cv.itemconfigure(b, fill=C["bg"]), cv.itemconfigure(t, fill=f)))
            cv.tag_bind(tag, "<ButtonRelease-1>", lambda e, a=cmd: (self.close(), a()))
            yy += ih
        ml, mt, mr, mb = monitor_at(x, y) or (0, 0, app.root.winfo_screenwidth(), app.root.winfo_screenheight())
        m.geometry(f"+{max(ml, min(x, mr - w - 10))}+{max(mt, min(y, mb - h - 10))}")
        m.focus_force()
        m.bind("<FocusOut>", lambda ev: app.root.after(150, self.close))
        m.bind("<Escape>", lambda ev: self.close())

    def close(self):
        if self.win:
            self.win.destroy()
            self.win = None
            if self.app.menu is self:
                self.app.menu = None


# ---------------------------------------------------------------- 新增／編輯對話框
class TaskDialog:
    """新增／編輯任務視窗。
    - 新增：狀態一律「未開始」，不用選
    - 編輯：可改狀態
    - 拖曳邊或角調整大小（多出來的高度分給「項目」「備註」輸入框），大小記在 .position.json
    """
    EDGE = 7

    def __init__(self, app, task=None, status=None):
        self.app, self.old = app, task
        D = TH["dialog"]
        self.line = task.line if task else "PHP"
        self.status = task.status if task else "未開始"
        self.win = popup(app.root)
        self.cv = tk.Canvas(self.win, bg=KEY, highlightthickness=0)
        self.cv.pack()
        self.item = self.note = None
        self._vals = (task.item if task else "", task.note if task else "")
        self._rs, self._rs_pending, self._d = None, False, None
        W, H = self._load_size()
        self.W, self.H = max(W, self._min_w()), max(H or 0, self._min_h())
        self._build()
        self._bind_resize()
        # 位置：精靈旁邊
        self.win.update_idletasks()
        ml, mt, mr, mb = monitor_at(app.root.winfo_x() + app.w // 2, app.root.winfo_y() + app.h // 2) or             (0, 0, app.root.winfo_screenwidth(), app.root.winfo_screenheight())
        px = app.root.winfo_x() - self.W - 20
        if px < ml + 10:
            px = app.root.winfo_x() + app.w + 20
        py = max(mt + 10, min(app.root.winfo_y() - self.H + app.h, mb - self.H - 10))
        self.win.geometry(f"+{max(ml + 10, min(px, mr - self.W - 10))}+{py}")
        self.win.bind("<Escape>", lambda e: self.close())
        self.win.bind("<Control-Return>", lambda e: self.save())
        self.win.focus_force()
        self.item.focus_set()

    # ----- 尺寸 -----
    def _metrics(self):
        D = TH["dialog"]
        lf, inf = font(D["label_font"]), font(D["input_font"])
        lh = tkfont.Font(root=self.app.root, font=lf).metrics("linespace") + 4
        ls = tkfont.Font(root=self.app.root, font=inf).metrics("linespace")
        return lf, inf, lh, ls

    def _fixed_h(self):
        D = TH["dialog"]
        _, _, lh, _ = self._metrics()
        hh = 46
        h = hh + 14 + (lh + 12) * 2 + (lh + 44)            # 項目、備註的標籤＋間距、產線
        if self.old:
            h += (lh + 44) + lh                            # 編輯才有：狀態、建立日期
        return h + 8 + D["button_height"] + D["padding"]

    def _min_h(self):
        _, _, _, ls = self._metrics()
        return self._fixed_h() + (2 * ls + 14) * 2          # 兩個輸入框至少各 2 行

    @staticmethod
    def _min_w():
        return 300

    def _load_size(self):
        D = TH["dialog"]
        _, _, _, ls = self._metrics()
        w, h = D["width"], self._fixed_h() + (3 * ls + 14) * 2
        try:
            d = json.loads(POS_FILE.read_text(encoding="utf-8")).get("dialog", {})
            w, h = int(d.get("w", w)), int(d.get("h", h))
        except (OSError, ValueError, TypeError, AttributeError):
            pass
        return w, h

    def _save_size(self):
        save_prefs(dialog={"w": self.W, "h": self.H})

    # ----- 繪製（調整大小時整個重畫，保留已輸入的文字） -----
    def _build(self):
        D = TH["dialog"]
        cv, W, H, P = self.cv, self.W, self.H, D["padding"]
        if self.item is not None:
            self._vals = (self.item.get("1.0", "end-1c"), self.note.get("1.0", "end-1c"))
            self.item.destroy()
            self.note.destroy()
        cv.delete("all")
        cv.configure(width=W + 6, height=H + 8)
        lf, inf, lh, ls = self._metrics()
        extra = max(0, H - self._fixed_h())
        item_h = max(2 * ls + 14, int(extra * 0.45))
        note_h = max(2 * ls + 14, extra - item_h)
        panel(cv, 1, 1, W, H, D["radius"])
        hh = 46
        round_rect(cv, 3, 3, W - 2, hh + 12, D["radius"] - 2, fill=C["header_bg"], outline="", tags="drag")
        cv.create_rectangle(3, hh, W - 2, hh + 13, fill=C["bg"], outline="", tags="drag")
        cv.create_line(3, hh, W - 2, hh, fill=C["border"], width=2)
        icon = TH["menu"]["icons"]["編輯" if self.old else "新增任務"]
        cv.create_text(P, hh / 2 + 1, text=icon, font=EMOJI, anchor="w", tags="drag")
        cv.create_text(P + 26, hh / 2 + 1, text="編輯任務" if self.old else "新增任務", anchor="w",
                       font=font(D["title_font"]), fill=C["header_text"], tags="drag")
        cv.tag_bind("drag", "<ButtonPress-1>", self._drag_start)
        cv.tag_bind("drag", "<B1-Motion>", self._drag_move)
        cv.create_text(W - P, hh / 2 + 1, text="×", font=font(D["title_font"], 2), fill=C["header_text"], tags="x")
        cv.tag_bind("x", "<ButtonRelease-1>", lambda e: self.close())
        y = hh + 14
        cv.create_text(P, y, text="項目", anchor="nw", font=lf, fill=C["text"])
        y += lh
        self.item = self._textbox(P, y, W - P * 2, item_h, inf, self._vals[0])
        y += item_h + 12
        cv.create_text(P, y, text="產線", anchor="nw", font=lf, fill=C["text"])
        y += lh
        self._segment("line", P, y, W - P * 2, LINES, lambda v: TH["tags"].get(v, {}).get("bar", C["primary"]))
        y += 44
        if self.old:
            cv.create_text(P, y, text="狀態", anchor="nw", font=lf, fill=C["text"])
            y += lh
            order = ["未開始", "進行中", "已完成"]
            self._segment("status", P, y, W - P * 2, order, lambda v: TH["status"][v]["color"])
            y += 44
        cv.create_text(P, y, text="備註", anchor="nw", font=lf, fill=C["text"])
        y += lh
        self.note = self._textbox(P, y, W - P * 2, note_h, inf, self._vals[1])
        y += note_h + 12
        if self.old:
            t = self.old
            meta = f"建立 {t.date}" + (f"　完成 {t.done}" if t.done else "")
            cv.create_text(P, y, text=meta, anchor="nw", font=font(D["label_font"], -1), fill=C["text_muted"])
        bh, br = D["button_height"], D["button_radius"]
        by = H - P - bh
        button(cv, W - P - 96, by, 96, bh, "儲存", self.save, "primary", br)
        button(cv, W - P - 96 - 10 - 80, by, 80, bh, "取消", self.close, "normal", br)
        if self.old:
            button(cv, P, by, 80, bh, "刪除", self.delete, "danger", br)
        self.msg = cv.create_text(P if not self.old else P + 90, by + bh / 2, text="", anchor="w",
                                  font=font(D["label_font"], -1), fill=C["danger"])

    def _textbox(self, x, y, w, h, fnt, value):
        box = round_rect(self.cv, x, y, x + w, y + h, 8, fill=C["input_bg"], outline=C["input_border"], width=1)
        t = tk.Text(self.cv, width=1, height=1, wrap="char", font=fnt, bd=0, relief="flat",
                    bg=C["input_bg"], fg=C["text"], insertbackground=C["text"], highlightthickness=0,
                    padx=2, pady=2, undo=True)
        t.insert("1.0", value)
        self.cv.create_window(x + 8, y + 5, window=t, anchor="nw", width=w - 16, height=h - 10)
        t.bind("<FocusIn>", lambda e: self.cv.itemconfigure(box, outline=C["input_focus"], width=2))
        t.bind("<FocusOut>", lambda e: self.cv.itemconfigure(box, outline=C["input_border"], width=1))
        t.bind("<Tab>", lambda e: (e.widget.tk_focusNext().focus_set(), "break")[1])
        return t

    def _segment(self, attr, x, y, w, values, color_of):
        cv, D = self.cv, TH["dialog"]
        h, gap = 34, 6
        sw = (w - gap * (len(values) - 1)) / len(values)
        items = {}

        def paint():
            cur = getattr(self, attr)
            for v, (b, t) in items.items():
                on = v == cur
                col = color_of(v)
                cv.itemconfigure(b, fill=col if on else C["surface"], outline=col if on else C["input_border"])
                cv.itemconfigure(t, fill="#FFFFFF" if on else C["text"])

        for i, v in enumerate(values):
            x1 = x + i * (sw + gap)
            tag = f"seg_{attr}_{i}"
            b = round_rect(cv, x1, y, x1 + sw, y + h, D["segment_radius"], fill=C["surface"],
                           outline=C["input_border"], width=1, tags=tag)
            t = cv.create_text(x1 + sw / 2, y + h / 2, text=v, font=font(D["label_font"], 1), tags=tag)
            items[v] = (b, t)
            cv.tag_bind(tag, "<ButtonRelease-1>", lambda e, vv=v: (setattr(self, attr, vv), paint()))
            cv.tag_bind(tag, "<Enter>", lambda e: cv.configure(cursor="hand2"))
            cv.tag_bind(tag, "<Leave>", lambda e: cv.configure(cursor=""))
        paint()

    # ----- 拖曳移動／調整大小 -----
    def _edge_at(self, x, y):
        W, H, E = self.W, self.H, self.EDGE
        if not (-E <= x <= W + E and -E <= y <= H + E):
            return ""
        e = ("n" if y < E else "s" if H - y < E else "") + ("w" if x < E else "e" if W - x < E else "")
        return e

    def _bind_resize(self):
        cv = self.cv
        cursors = {"n": "sb_v_double_arrow", "s": "sb_v_double_arrow", "e": "sb_h_double_arrow",
                   "w": "sb_h_double_arrow", "ne": "size_ne_sw", "sw": "size_ne_sw",
                   "nw": "size_nw_se", "se": "size_nw_se"}

        def motion(ev):
            if not self._rs:
                cv.configure(cursor=cursors.get(self._edge_at(ev.x, ev.y), ""))

        def press(ev):
            e = self._edge_at(ev.x, ev.y)
            if e:
                self._rs = (e, ev.x_root, ev.y_root, self.W, self.H, self.win.winfo_x(), self.win.winfo_y())

        def drag(ev):
            if not self._rs:
                return
            e, x0, y0, w0, h0, wx, wy = self._rs
            dx, dy = ev.x_root - x0, ev.y_root - y0
            w, h, nx, ny = w0, h0, wx, wy
            if "e" in e:
                w = w0 + dx
            if "s" in e:
                h = h0 + dy
            if "w" in e:
                w = w0 - dx
            if "n" in e:
                h = h0 - dy
            w = max(self._min_w(), min(int(w), 1000))
            h = max(self._min_h(), min(int(h), self.app.root.winfo_screenheight() - 60))
            if "w" in e:
                nx = wx + (w0 - w)
            if "n" in e:
                ny = wy + (h0 - h)
            self.W, self.H = w, h
            self.win.geometry(f"+{nx}+{ny}")
            if not self._rs_pending:
                self._rs_pending = True
                self.app.root.after(30, self._apply)

        def release(ev):
            if self._rs:
                self._rs = None
                self._save_size()

        cv.bind("<Motion>", motion, add="+")
        cv.bind("<ButtonPress-1>", press, add="+")
        cv.bind("<B1-Motion>", drag, add="+")
        cv.bind("<ButtonRelease-1>", release, add="+")

    def _apply(self):
        self._rs_pending = False
        if self.win:
            self._build()

    def _drag_start(self, e):
        if self._rs:
            return
        self._d = (e.x_root, e.y_root, self.win.winfo_x(), self.win.winfo_y())

    def _drag_move(self, e):
        if self._rs or not self._d:
            return
        x0, y0, wx, wy = self._d
        self.win.geometry(f"+{wx + e.x_root - x0}+{wy + e.y_root - y0}")

    def save(self):
        item = self.item.get("1.0", "end").strip()
        if not item:
            self.cv.itemconfigure(self.msg, text="項目不能空白")
            self.item.focus_set()
            return
        note = self.note.get("1.0", "end").strip()
        old = self.old
        new = Task(old.date if old else "", item, self.line, self.status if old else "未開始",
                   old.done if old else "", note)
        try:
            op_update(old, new) if old else op_add(new)
        except Exception as ex:  # noqa: BLE001
            self.cv.itemconfigure(self.msg, text=str(ex)[:40])
            return
        self.close()
        self.app.after_change(new.status)

    def delete(self):
        old = self.old
        self.close()
        self.app.confirm_delete(old)

    def close(self):
        if self.win:
            self.win.destroy()
            self.win = None
            if self.app.dialog is self:
                self.app.dialog = None


# ---------------------------------------------------------------- 精靈
class Pet:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("桌面精靈")
        self.root.overrideredirect(True)
        self.root.attributes("-topmost", True)
        self.root.attributes("-transparentcolor", KEY)
        self.root.configure(bg=KEY)

        self.anims = self._load_anims()
        first = self.anims["idle"][0]
        self.w, self.h = first.width(), first.height()
        self.label = tk.Label(self.root, image=first, bg=KEY, bd=0)
        self.label.pack()
        sw, sh = self.root.winfo_screenwidth(), self.root.winfo_screenheight()
        x, y = sw - self.w - 60, sh - self.h - 90
        try:  # 上次拖到的位置（還在螢幕內才用）
            pos = json.loads(POS_FILE.read_text(encoding="utf-8"))
            if monitor_at(pos["x"] + self.w // 2, pos["y"] + self.h // 2, nearest=False):
                x, y = pos["x"], pos["y"]
        except (OSError, ValueError, KeyError, TypeError):
            pass
        self.root.geometry(f"{self.w}x{self.h}+{x}+{y}")

        self.state, self.idx = "idle", 0
        self.walk_dir, self.walk_left = 1, 0
        self.bubble = self.menu = self.dialog = None
        self.drag = None
        self.collapsed = {"已完成": True}
        self.expanded = set()          # 展開詳細的任務
        self._inline, self._rendering = [], False
        self.boff = 0
        self.bsize = self._load_bsize()  # 泡泡大小 [寬, 高(None=依內容)]
        self.tab = "進行中"            # 目前分頁
        self.mode = "tasks"            # 泡泡內容：tasks＝任務清單、memo＝備忘錄
        self._memo_job, self._memo_dirty, self._memo_loading, self._memo_note = None, False, False, ""
        self._undo = None              # (刪掉的任務, 段落, 位置, 計時器)
        self._data = {}
        self.mtime = self._mtime()

        self.label.bind("<ButtonPress-1>", self._press)
        self.label.bind("<B1-Motion>", self._move)
        self.label.bind("<ButtonRelease-1>", self._release)
        self.label.bind("<Button-3>", self._open_main_menu)
        self.tick()
        self.root.after(2000, self._watch)

    # ---------- 動畫 ----------
    def _load_anims(self):
        if SPRITE_DIR.is_dir():  # sprites/<動作>_<n>.png（walk_l 為 walk 的鏡像）
            anims = {}
            for s in ("idle", "blink", "happy", "walk", "walk_l"):
                files = sorted(SPRITE_DIR.glob(f"{s}_[0-9]*.png"), key=lambda p: int(p.stem.rsplit("_", 1)[1]))
                if files:
                    anims[s] = [tk.PhotoImage(file=str(p)) for p in files]
            if "idle" in anims:
                for k in ("blink", "happy", "walk"):
                    anims.setdefault(k, anims["idle"])
                anims.setdefault("walk_l", anims["walk"])
                return anims
        if SPRITE_GIF.exists():
            frames, i = [], 0
            while True:
                try:
                    frames.append(tk.PhotoImage(file=str(SPRITE_GIF), format=f"gif -index {i}"))
                    i += 1
                except tk.TclError:
                    break
            if frames:
                z = max(1, 96 // max(frames[0].width(), frames[0].height()))
                frames = [f.zoom(z) for f in frames] if z > 1 else frames
                return {"idle": frames, "blink": frames[:1], "happy": frames, "walk": frames, "walk_l": frames}
        d = json.loads(SPRITE_JSON.read_text(encoding="utf-8"))
        pal, fr = d["palette"], d["frames"]
        size = int(d.get("size", 32))
        scale = max(1, PET_PX // size)
        anims = {k: [grid_to_image(g, pal, size, scale) for g in v] for k, v in fr.items() if v}
        anims["walk_l"] = [grid_to_image(g, pal, size, scale, flip=True) for g in fr["walk"]]
        for k in ("blink", "happy", "walk"):
            anims.setdefault(k, anims["idle"])
        return anims

    def play(self, state):
        self.state, self.idx = state, 0

    def tick(self):
        frames = self.anims["walk_l" if self.state == "walk" and self.walk_dir < 0 else self.state]
        self.label.configure(image=frames[self.idx % len(frames)])
        self.idx += 1
        busy = self.bubble or self.menu or self.dialog
        if self.state == "walk" and not self.drag:
            x = self.root.winfo_x() + self.walk_dir * WALK_STEP
            sw = self.root.winfo_screenwidth()
            if x < 0 or x > sw - self.w:
                self.walk_dir *= -1
            else:
                self.root.geometry(f"+{x}+{self.root.winfo_y()}")
                if self.bubble:
                    self._place_bubble()
            self.walk_left -= 1
            if self.walk_left <= 0:
                self.play("idle")
        elif self.idx >= len(frames):
            if self.state in ("blink", "happy"):
                self.play("idle")
            else:
                self.idx = 0
                r = random.random()
                if r < 0.25:
                    self.play("blink")
                elif AUTO_WALK and r < 0.33 and not busy:
                    self.walk_dir = random.choice((-1, 1))
                    self.walk_left = random.randint(12, 30)
                    self.play("walk")
        self.root.after(FRAME_MS, self.tick)

    # ---------- 檔案監看 ----------
    def _mtime(self):
        try:
            return TASK_FILE.stat().st_mtime
        except OSError:
            return 0

    def _watch(self):
        m = self._mtime()
        if m != self.mtime:
            self.mtime = m
            if self.bubble:
                self.show_bubble(keep_scroll=True)
        self.root.after(2000, self._watch)

    # ---------- 滑鼠 ----------
    def _press(self, e):
        self.close_menu()
        self.drag = [e.x_root, e.y_root, self.root.winfo_x(), self.root.winfo_y(), False]

    def _move(self, e):
        x0, y0, wx, wy, _ = self.drag
        dx, dy = e.x_root - x0, e.y_root - y0
        if abs(dx) + abs(dy) > 4:
            self.drag[4] = True
            if self.state != "walk":
                self.walk_dir = 1 if dx >= 0 else -1
                self.walk_left = 10 ** 6
                self.play("walk")
            self.root.geometry(f"+{wx + dx}+{wy + dy}")
            if self.bubble:
                self._place_bubble()

    def _release(self, e):
        dragged = self.drag and self.drag[4]
        self.drag = None
        if dragged:
            self.play("idle")
            try:
                save_prefs(x=self.root.winfo_x(), y=self.root.winfo_y())
            except OSError:
                pass
        else:
            self.play("happy")
            self.toggle_bubble()

    # ---------- 選單 ----------
    def close_menu(self):
        if self.menu:
            self.menu.close()

    def _open_main_menu(self, e):
        self.close_menu()
        I = TH["menu"]["icons"]
        items = [("任務清單", I["看任務"], lambda: self.show_bubble(mode="tasks"), False),
                 ("備忘錄", "📝", lambda: self.show_bubble(mode="memo"), False),
                 None,
                 ("結束", I["結束"], self._quit, True)]
        self.menu = Menu(self, e.x_root, e.y_root, items)

    def _open_card_menu(self, e, task):
        self.close_menu()
        I, S = TH["menu"]["icons"], TH["status"]
        items = [("編輯", I["編輯"], lambda: self.edit_task(task), False), None]
        for s in ("未開始", "進行中", "已完成"):
            if s != task.status:
                items.append((f"設為 {s}", S[s]["icon"], lambda s=s: self.set_status(task, s), False))
        items += [None, ("刪除", I["刪除"], lambda: self.confirm_delete(task), True)]
        title = task.item if len(task.item) <= 30 else task.item[:29] + "…"
        self.menu = Menu(self, e.x_root, e.y_root, items, title=title)

    # ---------- 任務操作 ----------
    def _close_dialog(self):
        if self.dialog:
            self.dialog.close()

    def add_task(self, status=None):
        self.close_menu()
        self._close_dialog()
        self.dialog = TaskDialog(self, status=status)

    def edit_task(self, task):
        self.close_menu()
        self._close_dialog()
        self.dialog = TaskDialog(self, task)

    def set_status(self, task, status):
        self._run(lambda: op_set_status(task, status), status)

    def _run(self, fn, show_status=None):
        try:
            fn()
        except Exception as ex:  # noqa: BLE001
            self.toast(str(ex))
            self.show_bubble(keep_scroll=True)
            return
        self.after_change(show_status)

    def after_change(self, status=None):
        self.mtime = self._mtime()
        if status:
            self.tab = status
        self.play("happy")
        self.show_bubble(keep_scroll=True)

    def confirm_delete(self, task):
        self.close_menu()
        self._close_dialog()
        D = TH["dialog"]
        W, H, P = 320, 150, 16
        win = popup(self.root)
        cv = tk.Canvas(win, width=W + 6, height=H + 8, bg=KEY, highlightthickness=0)
        cv.pack()
        panel(cv, 1, 1, W, H, D["radius"])
        cv.create_text(P, P + 4, text=TH["menu"]["icons"]["刪除"], font=("Segoe UI Emoji", 14), anchor="nw")
        cv.create_text(P + 34, P + 6, text="刪除這筆任務？", anchor="nw", font=font(D["title_font"], -1),
                       fill=C["text"])
        name = task.item if len(task.item) <= 40 else task.item[:39] + "…"
        cv.create_text(P + 34, P + 34, text=name, anchor="nw", width=W - P * 2 - 34,
                       font=font(D["input_font"], -1), fill=C["text_muted"])
        bh = D["button_height"]

        def yes():
            win.destroy()
            self._run(lambda: op_delete(task))

        button(cv, W - P - 80, H - P - bh, 80, bh, "刪除", yes, "danger", D["button_radius"])
        button(cv, W - P - 170, H - P - bh, 80, bh, "取消", win.destroy, "normal", D["button_radius"])
        x = self.root.winfo_x() - W - 10 if self.root.winfo_x() > W + 20 else self.root.winfo_x() + self.w + 10
        win.geometry(f"+{x}+{max(10, self.root.winfo_y() - 20)}")
        win.bind("<Escape>", lambda e: win.destroy())
        win.bind("<Return>", lambda e: yes())
        win.focus_force()

    def toast(self, msg):
        win = popup(self.root)
        cv = tk.Canvas(win, width=300, height=60, bg=KEY, highlightthickness=0)
        cv.pack()
        panel(cv, 1, 1, 294, 52, 12)
        cv.create_text(14, 27, text=msg, anchor="w", width=270, font=font(TH["bubble"]["note_font"]),
                       fill=C["danger"])
        ml = (monitor_at(self.root.winfo_x(), self.root.winfo_y()) or (0, 0, 0, 0))[0]
        win.geometry(f"+{max(ml + 10, self.root.winfo_x() - 300)}+{self.root.winfo_y()}")
        win.after(3500, win.destroy)

    # ---------- 任務泡泡（B 分頁膠囊版） ----------
    # 視窗只建一次；切分頁／展開／編輯都在同一個 canvas 原地重畫（不閃爍）
    # 拖曳泡泡的邊或角可以調整大小（記在 .position.json）
    EDGE = 7
    HEADER_H = 14          # 示意圖 B 沒有標題列：上方只留邊距（新增＝清單底部、關閉＝點精靈）
    UNDO_H = 34
    UNDO_MS = 8000

    def toggle_bubble(self):
        if self.bubble:
            self.hide_bubble()
        else:
            self.show_bubble()

    def _quit(self):
        self._save_memo()
        self.root.destroy()

    def hide_bubble(self):
        if self.bubble:
            self._save_memo()
            self._rendering = True
            self.bubble.destroy()
            self.bubble = None
            self._inline = []
            self._rendering = False

    def _body_box(self):
        """精靈圖中實際有畫東西的範圍（相對精靈視窗），讓泡泡貼著身體而不是整張圖。"""
        if getattr(self, "_bbox_cache", None):
            return self._bbox_cache
        img = self.anims["idle"][0]
        w, h = img.width(), img.height()
        xs, ys = [], []
        step = max(1, w // 40)
        for y in range(0, h, step):
            for x in range(0, w, step):
                try:
                    if not img.transparency_get(x, y):
                        xs.append(x)
                        ys.append(y)
                except tk.TclError:
                    pass
        self._bbox_cache = (min(xs), min(ys), max(xs), max(ys)) if xs else (0, 0, w, h)
        return self._bbox_cache

    @staticmethod
    def _f(size, bold=False):
        return (UI_FONT, int(size), "bold" if bold else "normal")

    @staticmethod
    def _bv(key, default):
        return TH["bubble"].get(key, default)

    @staticmethod
    def _c(key, default):
        return C.get(key, default)

    # ----- 大小（拖曳調整、記住） -----
    def _load_bsize(self):
        w, h = self._bv("width", 320), None
        try:
            d = json.loads(POS_FILE.read_text(encoding="utf-8")).get("bubble", {})
            w = int(d.get("w", w))
            h = int(d["h"]) if d.get("h") else None
            self.boff = int(d.get("off", 0))       # 泡泡相對精靈中心的水平偏移
        except (OSError, ValueError, TypeError, AttributeError):
            pass
        return [max(260, min(w, 900)), h]

    def _save_bsize(self):
        save_prefs(bubble={"w": self.bsize[0], "h": self.bsize[1], "off": self.boff})

    def _edge_at(self, x, y):
        W, H, oy, E = self.bsize[0], self.bubble_h, self._oy, self.EDGE
        if not (-E <= x <= W + E and oy - E <= y <= oy + H + E):
            return ""
        e = ""
        if y - oy < E:
            e += "n"
        elif oy + H - y < E:
            e += "s"
        if x < E:
            e += "w"
        elif W - x < E:
            e += "e"
        return e

    def _bind_resize(self):
        cv = self.bcv
        cursors = {"n": "sb_v_double_arrow", "s": "sb_v_double_arrow", "e": "sb_h_double_arrow",
                   "w": "sb_h_double_arrow", "ne": "size_ne_sw", "sw": "size_ne_sw",
                   "nw": "size_nw_se", "se": "size_nw_se"}

        def motion(ev):
            if not self._rs:
                cv.configure(cursor=cursors.get(self._edge_at(ev.x, ev.y), ""))

        def press(ev):
            e = self._edge_at(ev.x, ev.y)
            if e:
                self._rs = (e, ev.x_root, ev.y_root, self.bsize[0], self.bubble_h, self.bubble.winfo_x())

        def drag(ev):
            if not self._rs:
                return
            e, x0, y0, w0, h0, left0 = self._rs
            dx, dy = ev.x_root - x0, ev.y_root - y0
            ml_, _, mr_, _ = monitor_at(left0 + w0 // 2, self.bubble.winfo_y() + 20) or (0, 0, self.root.winfo_screenwidth(), 0)
            sw = mr_
            w, h, left = w0, h0, left0
            # 拉哪一邊就只動哪一邊（跟著滑鼠），另一邊固定
            if "e" in e:
                w = min(w0 + dx, sw - 4 - left0)
            if "w" in e:
                w = min(w0 - dx, left0 + w0 - ml_ - 4)
            if "n" in e:
                h = h0 - dy
            if "s" in e:
                h = h0 + dy
            w = max(260, min(int(w), 900))
            if "w" in e:
                left = left0 + w0 - w
            bx1, _, bx2, _ = self._body_box()
            cx = self.root.winfo_x() + (bx1 + bx2) // 2
            self.boff = int(left - (cx - w / 2))
            self.bsize = [w, max(180, min(int(h), self.root.winfo_screenheight() - 120))]
            if not self._rs_pending:
                self._rs_pending = True
                self.root.after(30, self._resize_apply)

        def release(ev):
            if self._rs:
                self._rs = None
                self._save_bsize()

        cv.bind("<Motion>", motion, add="+")
        cv.bind("<ButtonPress-1>", press, add="+")
        cv.bind("<B1-Motion>", drag, add="+")
        cv.bind("<ButtonRelease-1>", release, add="+")

    def _resize_apply(self):
        self._rs_pending = False
        if self.bubble:
            self._render_bubble()

    # ----- 繪製 -----
    def show_bubble(self, keep_scroll=False, mode=None):
        switching = mode is not None and mode != self.mode
        if mode:
            if switching:
                self._save_memo()
            self.mode = mode
        if not self.bubble:
            b = self.bubble = popup(self.root)
            self.bcv = tk.Canvas(b, bg=KEY, highlightthickness=0)
            self.bcv.pack()
            self.lst = tk.Canvas(self.bcv, bg=self._c("bg", "#FFFFFF"), highlightthickness=0,
                                 yscrollincrement=12)
            self.lst_win = self.bcv.create_window(0, 0, window=self.lst, anchor="nw")
            wheel = lambda e: self.lst.yview_scroll(int(-e.delta / 120) * 3, "units")  # noqa: E731
            self.lst.bind("<MouseWheel>", wheel)
            self.bcv.bind("<MouseWheel>", wheel)
            self._rs, self._rs_pending, self._oy = None, False, 0
            self._bind_resize()
            self._make_memo()
            keep_scroll = False
            switching = True
        if switching and self.mode == "memo":
            self._load_memo()
        self._render_bubble(keep_scroll)
        if self.mode == "memo":
            self.memo.focus_set()

    def _render_bubble(self, keep_scroll=True):
        W, P = self.bsize[0], self._bv("padding", 14)
        seg_h = self._bv("seg_height", 30)
        prev = self.lst.yview()[0] if keep_scroll else 0
        list_w = W - P * 2
        self._rendering = True
        for wdg in self._inline:
            wdg.destroy()
        self._inline = []
        self._inline_owner = {}
        self._rendering = False
        try:
            self._data = load_tasks()
        except OSError as ex:
            self._data = {s: [] for s in STATUSES}
            self.toast(f"讀取失敗：{ex}")
        lst = self.lst
        lst.delete("all")
        content_h = self._build_list(lst, list_w)
        top_h = self.HEADER_H + seg_h + 10
        undo_h = self.UNDO_H if (self._undo and self.mode == "tasks") else 0
        # 高度固定：取三個分頁中「最多任務那頁、全部收合」的高度（拖曳過的高度當上限）
        # → 切分頁、展開任務、出現復原列時，泡泡高度都不變；放不下就在裡面捲動
        rh = self._bv("row_height", 34)
        most = max([len(self._data.get(s, [])) for s in STATUSES] + [1])
        natural = most * rh + 36
        max_h = self.bsize[1] or self._bv("max_height", 480)
        if self.bsize[1]:
            fixed_list_h = max(80, self.bsize[1] - top_h - P // 2)     # 使用者拖過：照他的高度
        else:
            fixed_list_h = max(80, min(natural + self.UNDO_H, max_h - top_h - P // 2))
        if self._undo and getattr(self, "_fixed_lh", None):
            fixed_list_h = self._fixed_lh          # 剛刪除、復原列還在：沿用刪除前的高度
        self._fixed_lh = fixed_list_h
        list_h = fixed_list_h - undo_h        # 復原列出現時從清單區扣，總高不變
        self.bubble_h = top_h + list_h + undo_h + P // 2
        so = self._bv("shadow_offset", 3)
        self.bubble_w = W + so + 2
        self.win_h = self.bubble_h + self._bv("arrow_size", 10) + so + 2
        lst.configure(width=list_w, height=list_h, scrollregion=(0, 0, list_w, max(content_h, list_h)))
        lst.yview_moveto(prev if content_h > list_h else 0)
        memo = self.mode == "memo"
        self.bcv.itemconfigure(self.lst_win, state="hidden" if memo else "normal")
        self.bcv.itemconfigure(self.memo_win, state="normal" if memo else "hidden",
                               width=list_w, height=fixed_list_h)
        self.bcv.configure(width=self.bubble_w, height=self.win_h)
        self._place_bubble()

    def _place_bubble(self):
        """泡泡固定在精靈正上方、箭頭朝下指著頭頂；上方放不下才改到正下方（箭頭朝上）。"""
        if not self.bubble:
            return
        W, R, A = self.bsize[0], self._bv("radius", 12), self._bv("arrow_size", 10)
        bx1, by1, bx2, by2 = self._body_box()
        px, py = self.root.winfo_x(), self.root.winfo_y()
        cx = px + (bx1 + bx2) // 2
        ml, mt, mr, mb = monitor_at(cx, py + by1) or (0, 0, self.root.winfo_screenwidth(), self.root.winfo_screenheight())
        above = py + by1 - self.win_h + 2 >= mt
        y = py + by1 - self.win_h + 2 if above else py + by2 - 2
        # 精靈要一直在泡泡底下：偏移量最多讓箭頭停在泡泡邊緣
        lim = W // 2 - R - A - 6
        self.boff = max(-lim, min(getattr(self, "boff", 0), lim))
        x = max(ml + 4, min(cx - W // 2 + self.boff, mr - self.bubble_w - 4))
        ax = max(R + A + 4, min(cx - x, W - R - A - 4))
        self._draw_chrome("down" if above else "up", ax)
        self.bubble.geometry(f"{self.bubble_w}x{self.win_h}+{x}+{y}")

    def _draw_chrome(self, arrow, ax):
        cv = self.bcv
        W, P, R, A = self.bsize[0], self._bv("padding", 14), self._bv("radius", 12), self._bv("arrow_size", 10)
        H, bw, so = self.bubble_h, self._bv("border_width", 1), self._bv("shadow_offset", 3)
        seg_h, seg_r = self._bv("seg_height", 30), self._bv("seg_radius", 8)
        bg, border = self._c("bg", "#FFFFFF"), self._c("border", "#E6E3DA")
        text, muted = self._c("text", "#2C2C2A"), self._c("text_muted", "#888780")
        cv.delete("chrome")
        ck = ("chrome",)
        round_rect(cv, so, so, W + so, H + so, R, fill=self._c("shadow", "#E8E5DC"), outline="", tags=ck)
        round_rect(cv, 0, 0, W, H, R, fill=bg, outline=border, width=bw, tags=ck)
        hh = self.HEADER_H
        sy = hh
        if self.mode == "memo":   # 備忘錄：標題＋右邊儲存狀態
            cv.create_text(P + 2, sy + seg_h / 2, text="備忘錄", anchor="w",
                           font=self._f(self._bv("seg_size", 11), True), fill=text, tags=ck)
            self._memo_status = cv.create_text(W - P - 2, sy + seg_h / 2, text=self._memo_note, anchor="e",
                                               font=self._f(self._bv("seg_size", 11)),
                                               fill=self._c("text_faint", "#B4B2A9"), tags=ck)
            cv.create_line(P, sy + seg_h + 4, W - P, sy + seg_h + 4, fill=self._c("hairline", "#EAE7DF"), tags=ck)
        # 分段切換（只有任務清單才有）
        segs = ("進行中", "未開始", "已完成") if self.mode == "tasks" else ()
        if segs:
            round_rect(cv, P, sy, W - P, sy + seg_h, seg_r, fill=self._c("seg_bg", "#F1EFE8"), outline="", tags=ck)
        segw = (W - P * 2 - 6) / 3
        for i, s in enumerate(segs):
            x1 = P + 3 + i * segw
            on = s == self.tab
            tg = f"seg{i}"
            if on:
                round_rect(cv, x1, sy + 3, x1 + segw, sy + seg_h - 3, seg_r - 2,
                           fill=self._c("seg_active_bg", "#FFFFFF"), outline="", tags=("chrome", tg))
            else:
                cv.create_rectangle(x1, sy + 3, x1 + segw, sy + seg_h - 3, fill="", outline="", tags=("chrome", tg))
            n = len(self._data.get(s, []))
            cv.create_text(x1 + segw / 2, sy + seg_h / 2, text=f"{s} {n}",
                           font=self._f(self._bv("seg_size", 9), on),
                           fill=self._c("seg_active_text", text) if on else self._c("seg_text", muted),
                           tags=("chrome", tg))
            cv.tag_bind(tg, "<ButtonRelease-1>", lambda e, s=s: self._switch_tab(s))
            cv.tag_bind(tg, "<Enter>", lambda e: cv.configure(cursor="hand2"))
            cv.tag_bind(tg, "<Leave>", lambda e: cv.configure(cursor=""))
        # 復原列
        if self._undo and self.mode == "tasks":
            t = self._undo[0]
            uy = H - self.UNDO_H - P // 4
            round_rect(cv, P, uy, W - P, uy + self.UNDO_H - 6, 8, fill=self._c("undo_bg", "#2C2C2A"), outline="", tags=ck)
            uf = tkfont.Font(root=cv, font=self._f(self._bv("detail_size", 9), True))
            room = W - P * 2 - 36 - uf.measure("已刪除「」") - uf.measure("復原")
            name = self._fit(cv, t.item, self._f(self._bv("detail_size", 9)), room)
            cv.create_text(P + 10, uy + (self.UNDO_H - 6) / 2, text=f"已刪除「{name}」", anchor="w",
                           font=self._f(self._bv("detail_size", 9)), fill=self._c("undo_text", "#FFFFFF"), tags=ck)
            ut = cv.create_text(W - P - 10, uy + (self.UNDO_H - 6) / 2, text="復原", anchor="e",
                                font=self._f(self._bv("detail_size", 9), True),
                                fill=self._c("undo_action", "#FAC775"), tags=("chrome", "undo"))
            cv.tag_bind("undo", "<ButtonRelease-1>", lambda e: self._do_undo())
            cv.tag_bind("undo", "<Enter>", lambda e: cv.configure(cursor="hand2"))
            cv.tag_bind("undo", "<Leave>", lambda e: cv.configure(cursor=""))
        oy = A if arrow == "up" else 0
        self._oy = oy
        if oy:
            cv.move("chrome", 0, oy)
            pts = (ax - A, A + 1, ax, 0, ax + A, A + 1)
        else:
            pts = (ax - A, H - 1, ax, H + A, ax + A, H - 1)
        cv.create_polygon(pts, fill=bg, outline="", tags=ck)
        cv.create_line(*pts, fill=border, width=bw, tags=ck)
        cv.coords(self.lst_win, P, self.HEADER_H + seg_h + 10 + oy)
        cv.coords(self.memo_win, P, self.HEADER_H + seg_h + 10 + oy)
        cv.tag_raise(self.lst_win)
        cv.tag_raise(self.memo_win)

    # ----- 備忘錄 -----
    def _make_memo(self):
        self.memo = tk.Text(self.bcv, wrap="char", font=self._f(self._bv("row_size", 11)), bd=0, relief="flat",
                            bg=self._c("bg", "#FFFFFF"), fg=self._c("text", "#2C2C2A"),
                            insertbackground=self._c("text", "#2C2C2A"), highlightthickness=0,
                            padx=4, pady=4, undo=True, spacing1=2, spacing3=2)
        self.memo_win = self.bcv.create_window(0, 0, window=self.memo, anchor="nw", state="hidden")
        self.memo.bind("<<Modified>>", self._memo_changed)

    def _load_memo(self):
        try:
            text = MEMO_FILE.read_text(encoding="utf-8")
        except OSError:
            text = ""
        self._memo_loading = True
        self.memo.delete("1.0", "end")
        self.memo.insert("1.0", text.rstrip("\n"))
        self.memo.edit_modified(False)
        self.memo.edit_reset()
        self._memo_loading = False
        self._memo_dirty = False
        self._memo_note = ""

    def _memo_changed(self, _e=None):
        if not self.memo.edit_modified() or self._memo_loading:
            return
        self.memo.edit_modified(False)
        self._memo_dirty = True
        self._set_memo_note("編輯中…")
        if self._memo_job:
            self.root.after_cancel(self._memo_job)
        self._memo_job = self.root.after(800, self._save_memo)

    def _save_memo(self):
        if self._memo_job:
            self.root.after_cancel(self._memo_job)
            self._memo_job = None
        if not self._memo_dirty or not self.bubble:
            return
        try:
            MEMO_FILE.write_text(self.memo.get("1.0", "end-1c") + "\n", encoding="utf-8")
            self._memo_dirty = False
            self._set_memo_note("已儲存 " + datetime.datetime.now().strftime("%H:%M"))
        except OSError as ex:
            self._set_memo_note("存檔失敗")
            self.toast(str(ex))

    def _set_memo_note(self, txt):
        self._memo_note = txt
        if self.bubble and self.mode == "memo" and getattr(self, "_memo_status", None):
            try:
                self.bcv.itemconfigure(self._memo_status, text=txt)
            except tk.TclError:
                pass

    def _add_status(self):
        return self.tab if self.tab != "已完成" else "未開始"

    def _switch_tab(self, s):
        if s != self.tab:
            self.tab = s
            self._render_bubble(keep_scroll=False)

    def _toggle_task(self, task):
        """一次只展開一筆：點別筆時，前一筆自動收起；再點同一筆就收起。"""
        k = task.key()
        self.expanded = set() if k in self.expanded else {k}
        self._render_bubble()

    # ----- 刪除與復原 -----
    def _delete(self, t):
        sec = t.status
        rows = self._data.get(sec, [])
        idx = next((i for i, r in enumerate(rows) if r.key() == t.key()), len(rows))
        snap = Task(t.date, t.item, t.line, t.status, t.done, t.note)
        try:
            op_delete(t)
        except Exception as ex:  # noqa: BLE001
            self.toast(str(ex))
            self._render_bubble()
            return
        if self._undo and self._undo[3]:
            self.root.after_cancel(self._undo[3])
        timer = self.root.after(self.UNDO_MS, self._clear_undo)
        self._undo = (snap, sec, idx, timer)
        self.mtime = self._mtime()
        self._render_bubble()

    def _clear_undo(self):
        self._undo = None
        if self.bubble:
            self._render_bubble()

    def _do_undo(self):
        if not self._undo:
            return
        snap, sec, idx, timer = self._undo
        if timer:
            self.root.after_cancel(timer)
        self._undo = None
        try:
            op_restore(snap, sec, idx)
        except Exception as ex:  # noqa: BLE001
            self.toast(str(ex))
        self.mtime = self._mtime()
        self._render_bubble()

    # ----- 清單 -----
    def _build_list(self, cv, width):
        """只畫目前分頁的任務：每筆一行、細線分隔，點開可直接編輯；回傳內容高度。"""
        rows = self._data.get(self.tab, [])
        y = 0
        if not rows:
            cv.create_text(4, 10, text="沒有任務", anchor="nw", font=self._f(self._bv("row_size", 10)),
                           fill=self._c("text_faint", "#B4B2A9"))
            y = 34
        for i, t in enumerate(rows):
            y = self._row(cv, t, f"r{i}", y, width, last=(i == len(rows) - 1))
        # 最後一行：＋ 新增任務
        at = cv.create_text(4, y + 10, text="＋ 新增任務", anchor="nw", font=self._f(self._bv("row_size", 10)),
                            fill=self._c("text_faint", "#B4B2A9"), tags="addrow")
        cv.tag_bind("addrow", "<ButtonRelease-1>", lambda e: self.add_task(self._add_status()))
        cv.tag_bind("addrow", "<Enter>", lambda e: (cv.itemconfigure(at, fill=self._c("accent", "#185FA5")),
                                                    cv.configure(cursor="hand2")))
        cv.tag_bind("addrow", "<Leave>", lambda e: (cv.itemconfigure(at, fill=self._c("text_faint", "#B4B2A9")),
                                                    cv.configure(cursor="")))
        return y + 36

    @staticmethod
    def _fit(cv, text, fnt, maxw):
        f = tkfont.Font(root=cv, font=fnt)
        if f.measure(text) <= maxw:
            return text
        while text and f.measure(text + "…") > maxw:
            text = text[:-1]
        return text + "…"

    def _row(self, cv, t, tag, y, width, last):
        """一筆任務：左邊色條（依產線，顏色差異明顯）＋標題＋分隔線；滑過底色加深、行尾出現 ×。"""
        rh = self._bv("row_height", 38)
        exp = t.key() in self.expanded
        done = t.status == "已完成"
        rf = self._f(self._bv("row_size", 10))
        bg0 = self._c("bg", "#FFFFFF")
        hover = self._c("row_hover", "#EFEDE6")
        base_bg = hover if exp else bg0                # 展開＝跟滑鼠移上去同一個底色
        bar = TH["tags"].get(t.line, TH["tags"].get("其他", {})).get("bar", "#888780")
        bar_w = 4
        xw = 16
        top = y
        gap = 6                                            # 色條上下留白，相鄰兩列的色條分得開
        bg = cv.create_rectangle(-2, top + 1, width + 2, top + rh, fill=base_bg, outline="", tags=tag)
        br = cv.create_rectangle(0, top + gap, bar_w, top + rh - gap, fill=bar, outline="", tags=tag)
        if not exp:
            title = self._fit(cv, t.item, rf, width - bar_w - xw - 22)
            cv.create_text(bar_w + 10, top + rh / 2, text=title, anchor="w", font=rf,
                           fill=self._c("text_muted", "#888780") if done else self._c("text", "#2C2C2A"), tags=tag)
        # 行尾 ×：平常用底色（看不到），滑過該列變灰、滑到 × 上變紅；按下直接刪除（可復原）
        xtag = tag + "_x"
        xi = cv.create_text(width - 4, top + (rh / 2 if not exp else 16), text="×", anchor="e",
                            font=self._f(self._bv("row_size", 10) + 2), fill=base_bg, tags=(tag, xtag))
        cv.tag_bind(xtag, "<Enter>", lambda e: cv.itemconfigure(xi, fill=self._c("danger", "#E24B4A")), add="+")
        cv.tag_bind(xtag, "<Leave>", lambda e: cv.itemconfigure(xi, fill=self._c("text_muted", "#888780")), add="+")
        cv.tag_bind(xtag, "<ButtonRelease-1>", lambda e: self._delete(t))
        bottom = top + rh
        if exp:
            bottom = self._detail(cv, t, tag, top, width, bar_w + 10, xw + 12)
            cv.coords(bg, -2, top + 1, width + 2, bottom)
            cv.coords(br, 0, top + gap, bar_w, bottom - gap)
        if not last:
            cv.create_line(0, bottom, width, bottom, fill=self._c("hairline", "#E6E3DA"))
        cur_bg = {"v": base_bg}

        def enter(e):
            cv.itemconfigure(bg, fill=hover)
            for w_ in self._inline_owner.get(tag, []):
                w_.configure(bg=hover)
            cv.itemconfigure(xi, fill=self._c("danger", "#E24B4A") if xtag in cv.gettags("current")
                             else self._c("text_muted", "#888780"))
            cv.configure(cursor="hand2")

        def leave(e):
            cv.itemconfigure(bg, fill=base_bg)
            for w_ in self._inline_owner.get(tag, []):
                w_.configure(bg=base_bg)
            cv.itemconfigure(xi, fill=base_bg)
            cv.configure(cursor="")

        def click(e):
            if xtag not in cv.gettags("current"):
                self._toggle_task(t)

        cv.tag_bind(tag, "<Enter>", enter)
        cv.tag_bind(tag, "<Leave>", leave)
        cv.tag_bind(tag, "<ButtonRelease-1>", click)
        cv.tag_bind(tag, "<Button-3>", lambda e: self._open_card_menu(e, t))
        return bottom

    def _inline_text(self, cv, x, y, w, value, fnt, fg, on_save, max_lines, placeholder=""):
        """看起來像文字、點了就能打字的編輯區；Enter 或點到別處就存，Esc 取消。回傳底部 y。"""
        f = tkfont.Font(root=cv, font=fnt)
        ls = f.metrics("linespace")
        shown = value or placeholder
        lines = max(1, min(max_lines, -(-f.measure(shown) // max(40, w - 6))))
        h = lines * ls + 4
        bgc = self._c("row_hover", "#EFEDE6")          # 只用在展開的那筆，底色跟它一致
        t = tk.Text(cv, wrap="char", font=fnt, bd=0, relief="flat", bg=bgc,
                    fg=fg if value else self._c("text_faint", "#B4B2A9"),
                    insertbackground=self._c("text", "#2C2C2A"), highlightthickness=0, padx=0, pady=0, undo=True)
        t.insert("1.0", shown)
        cv.create_window(x, y, window=t, anchor="nw", width=w, height=h)
        ul = cv.create_line(x, y + h + 1, x + w, y + h + 1, fill=bgc)
        self._inline.append(t)
        state = {"v": value, "ph": not value}

        def focus_in(e):
            if state["ph"]:
                t.delete("1.0", "end")
                t.configure(fg=fg)
                state["ph"] = False
            cv.itemconfigure(ul, fill=self._c("edit_underline", "#EF9F27"))

        def save(_e=None):
            if self._rendering:
                return "break"
            nv = t.get("1.0", "end").strip()
            if nv != state["v"]:
                state["v"] = nv
                on_save(nv)
            return "break"

        t.bind("<FocusIn>", focus_in)
        t.bind("<FocusOut>", lambda e: (None if self._rendering else cv.itemconfigure(ul, fill=bgc), save()))
        t.bind("<Return>", save)
        t.bind("<Escape>", lambda e: (t.delete("1.0", "end"), t.insert("1.0", state["v"]), self.lst.focus_set()))
        t.bind("<MouseWheel>", lambda e: self.lst.yview_scroll(int(-e.delta / 120) * 3, "units"))
        return y + h + 3

    def _save_field(self, t, field, value):
        if field == "item" and not value:
            self.toast("項目不能空白")
            self._render_bubble()
            return
        new = Task(t.date, t.item, t.line, t.status, t.done, t.note)
        setattr(new, field, value)
        exp = t.key() in self.expanded

        def fn():
            op_update(t, new)
            if exp:
                self.expanded.discard(t.key())
                self.expanded.add(new.key())
        self.root.after_idle(lambda: self._run(fn))

    def _pick_status(self, e, t):
        S = TH["status"]
        items = [(s, S[s].get("icon", "•"), (lambda s=s: self._run(lambda: self._set_status_keep(t, s))), False)
                 for s in ("未開始", "進行中", "已完成") if s != t.status]
        self.close_menu()
        self.menu = Menu(self, e.x_root, e.y_root, items)

    def _set_status_keep(self, t, s):
        new = Task(t.date, t.item, t.line, t.status, t.done, t.note)
        new.status = s
        op_update(t, new)
        self.expanded.discard(t.key())

    def _pick_line(self, e, t):
        items = [(ln, "🏷️", (lambda ln=ln: self._save_field(t, "line", ln)), False) for ln in LINES if ln != t.line]
        self.close_menu()
        self.menu = Menu(self, e.x_root, e.y_root, items)

    def _detail(self, cv, t, rtag, top, width, x0, right_w):
        """展開：標題直接編輯（看起來像文字）；下一行小字「狀態 ▾ ・ 建立 日期」。回傳底部 y。"""
        rf = self._f(self._bv("row_size", 10))
        df = self._f(self._bv("detail_size", 9))
        n0 = len(self._inline)
        y = self._inline_text(cv, x0, top + 8, width - x0 - right_w, t.item, rf, self._c("text", "#2C2C2A"),
                              lambda v: self._save_field(t, "item", v), 4) + 4
        # 備註（灰字，點了就能改；沒有備註時顯示淡色「加備註…」）
        y = self._inline_text(cv, x0, y, width - x0 - 12, t.note, df, self._c("text_muted", "#888780"),
                              lambda v: self._save_field(t, "note", v), 6, placeholder="加備註…") + 6
        self._inline_owner[rtag] = self._inline[n0:]
        sc = TH["status"][t.status].get("color", "#BA7517")
        st = rtag + "_st"
        s_it = cv.create_text(x0, y, text=f"{t.status} ▾", anchor="nw", font=self._f(self._bv("detail_size", 9), True),
                              fill=sc, tags=st)
        cv.tag_bind(st, "<ButtonRelease-1>", lambda e: self._pick_status(e, t))
        cv.tag_bind(st, "<Enter>", lambda e: cv.configure(cursor="hand2"))
        cv.tag_bind(st, "<Leave>", lambda e: cv.configure(cursor=""))
        meta = f"・建立 {t.date}" + (f"・完成 {t.done}" if t.done else "")
        cv.create_text(cv.bbox(s_it)[2] + 4, y, text=meta, anchor="nw", font=df,
                       fill=self._c("text_faint", "#B4B2A9"))
        return y + 24

    def listen(self, srv):
        """單一實例：其他人再開精靈時，會連到這個 port 叫我打開任務清單。"""
        srv.setblocking(False)

        def poll():
            try:
                conn, _ = srv.accept()
                conn.close()
                self.play("happy")
                self.show_bubble()
            except (BlockingIOError, OSError):
                pass
            self.root.after(300, poll)
        poll()

    def run(self):
        self.root.mainloop()


SINGLE_PORT = 47821      # 單一實例鎖（只綁 127.0.0.1）


def single_instance():
    """綁得到 port 就是第一個；綁不到代表已經開著，通知它打開清單後回傳 None。"""
    import socket
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        srv.bind(("127.0.0.1", SINGLE_PORT))
        srv.listen(5)
        return srv
    except OSError:
        srv.close()
        try:
            socket.create_connection(("127.0.0.1", SINGLE_PORT), timeout=1).close()
        except OSError:
            pass
        return None


if __name__ == "__main__":
    lock = single_instance()
    if lock is not None:
        pet = Pet()
        pet.listen(lock)
        pet.run()
