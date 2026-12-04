"""把 Gemini 網頁版產出的洋紅底動作圖（<動作>_strip.*）切成精靈 PNG。

用法：py make_sprites.py
- 支援橫條（1 列）或格狀（例如 4×3、4×4），閱讀順序左→右、上→下
- 輸出到 ../sprites/<動作>_<n>.png（walk 另產鏡像 walk_l_<n>.png），每張 SIZE×SIZE、alpha 只有 0/255

只做機械處理：
1. 去洋紅背景
2. 用「連通區塊」找出每一隻角色（整隻連在一起的像素），依重心歸到所屬格子
   → 越界的尾巴／耳朵會完整留給原本那隻，不會被直線切斷
3. 對齊用腳底：水平＝腳的中心、垂直＝腳底，尾巴甩動不會讓身體左右跳
4. 全部動作用同一縮放比例
"""
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "sprites"
STATES = ["idle", "blink", "happy", "walk"]
COLS = 4                 # 每列格數
SIZE, MARGIN = 80, 2          # 精靈顯示大小（2026-12-04 使用者要縮成原本 1/4 面積：160→80）
# Gemini 畫壞、要跳過的格（0 起算）。2026-12-04：兩條尾巴
EXCLUDE = {"idle": {6, 12, 13, 14, 15}, "blink": {12, 13, 14, 15}}


def key_out(im):
    """去洋紅背景，回傳 RGBA ndarray。"""
    a = np.asarray(im.convert("RGB")).astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    bg = ((r > 150) & (b > 150) & (g < 120) & (np.abs(r - b) < 90)) | \
         ((r > 140) & (b > 110) & (g < 150) & (b > g + 20))
    rgba = np.dstack([a.astype(np.uint8), np.where(bg, 0, 255).astype(np.uint8)])
    return rgba


def label(mask):
    """4 連通標記（純 Python BFS，影像先縮一半加速）。回傳 (labels 全尺寸, 區塊數)。"""
    small = mask[::2, ::2]
    h, w = small.shape
    lab = np.zeros((h, w), np.int32)
    n = 0
    ys, xs = np.nonzero(small)
    for y0, x0 in zip(ys, xs):
        if lab[y0, x0]:
            continue
        n += 1
        lab[y0, x0] = n
        q = deque([(y0, x0)])
        while q:
            y, x = q.popleft()
            for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= yy < h and 0 <= xx < w and small[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n
                    q.append((yy, xx))
    full = np.repeat(np.repeat(lab, 2, axis=0), 2, axis=1)[:mask.shape[0], :mask.shape[1]]
    return np.where(mask, full, 0), n


def grid_rows(mask):
    """估列數：每列有角色的橫帶數；黏在一起的用格子比例推回。"""
    h, w = mask.shape
    rows = mask.any(axis=1)
    bands, i = [], 0
    while i < h:
        if rows[i]:
            s = i
            while i < h and rows[i]:
                i += 1
            if i - s > h * 0.04:
                bands.append(i - s)
        else:
            i += 1
    if not bands:
        return 1
    unit = min(bands)
    return max(1, sum(round(b / unit) for b in bands))


def split(strip):
    rgba = key_out(strip)
    mask = rgba[..., 3] > 0
    h, w = mask.shape
    nrows = grid_rows(mask)
    cw, ch = w / COLS, h / nrows
    lab, n = label(mask)
    cells = {}
    areas = np.bincount(lab.ravel(), minlength=n + 1)
    for k in range(1, n + 1):
        if areas[k] < 40:                       # 雜點
            continue
        ys, xs = np.nonzero(lab == k)
        cy, cx = ys.mean(), xs.mean()
        col = min(COLS - 1, int(cx // cw))
        row = min(nrows - 1, int(cy // ch))
        cells.setdefault((row, col), []).append(k)
    frames = []
    for row in range(nrows):
        for col in range(COLS):
            ks = cells.get((row, col))
            if not ks:
                continue
            sel = np.isin(lab, ks)
            # 跟隔壁黏成一塊的大區塊：超出本格太多的部分用格線切掉（盡量少發生）
            big = [k for k in ks if areas[k] > cw * ch * 0.9]
            if big:
                yy, xx = np.mgrid[0:h, 0:w]
                inside = (xx >= (col - 0.15) * cw) & (xx < (col + 1.15) * cw) & \
                         (yy >= (row - 0.15) * ch) & (yy < (row + 1.15) * ch)
                sel &= ~np.isin(lab, big) | inside
            ys, xs = np.nonzero(sel)
            y1, y2, x1, x2 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
            f = rgba[y1:y2, x1:x2].copy()
            f[..., 3] = np.where(sel[y1:y2, x1:x2], 255, 0)
            frames.append(Image.fromarray(f, "RGBA"))
    return frames


def feet_anchor(f):
    """腳的水平中心（取最下面 10% 高度的不透明像素中位數）。"""
    a = np.asarray(f.getchannel("A")) > 0
    h = a.shape[0]
    band = a[int(h * 0.9):]
    xs = np.nonzero(band)[1]
    return float(np.median(xs)) if len(xs) else f.width / 2


def main():
    OUT.mkdir(exist_ok=True)
    allf = {}
    for st in STATES:
        src = next(iter(sorted(HERE.glob(f"{st}_strip.*"))), None)
        if src:
            fs = split(Image.open(src))
            allf[st] = [(f, feet_anchor(f)) for i, f in enumerate(fs) if i not in EXCLUDE.get(st, ())]
    # 同一縮放：最高的那格塞得進高度、腳中心到左右最遠處塞得進一半寬度
    maxh = max(f.height for fs in allf.values() for f, _ in fs)
    maxhalf = max(max(ax, f.width - ax) for fs in allf.values() for f, ax in fs)
    scale = min((SIZE - MARGIN * 2) / maxh, (SIZE / 2 - MARGIN) / maxhalf)
    for old in OUT.glob("*.png"):
        old.unlink()
    for st, fs in allf.items():
        for i, (f, ax) in enumerate(fs):
            g = f.resize((max(1, round(f.width * scale)), max(1, round(f.height * scale))), Image.LANCZOS)
            g.putalpha(g.getchannel("A").point(lambda v: 255 if v >= 128 else 0))
            canvas = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
            canvas.paste(g, (round(SIZE / 2 - ax * scale), SIZE - MARGIN - g.height), g)
            canvas.save(OUT / f"{st}_{i}.png")
            if st == "walk":
                canvas.transpose(Image.FLIP_LEFT_RIGHT).save(OUT / f"walk_l_{i}.png")
        print(st, len(fs), "frames")


if __name__ == "__main__":
    main()
