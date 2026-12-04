# 舊做法（已不用）：Gemini 寫 Pillow 繪圖程式畫精靈。現在的 sprites/ 由 gemini_出圖/make_sprites.py 從網頁版 Gemini 出的圖產生。
# 執行這支會覆蓋 sprites/，不要用。
import sys
import os
import math
from PIL import Image, ImageDraw

FRAMES = {"idle": 4, "blink": 2, "happy": 4, "walk": 4}

def draw_pet(state: str, i: int) -> Image.Image:
    scale = 4
    W, H = 160 * scale, 160 * scale
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)

    # Colors
    OUTLINE = (40, 25, 15, 255)
    BODY = (255, 222, 33, 255)
    BODY_SHADOW = (235, 185, 20, 255)
    CHEEK = (235, 50, 50, 255)
    EAR_TIP = (40, 25, 15, 255)
    EYE = (30, 25, 20, 255)
    WHITE = (255, 255, 255, 255)
    MOUTH = (120, 30, 30, 255)
    TONGUE = (255, 110, 130, 255)
    TAIL_BASE = (139, 69, 19, 255)

    # Animation offsets and deformations
    bob_y = 0
    squash_x = 0
    squash_y = 0
    ear_rot1 = 0
    ear_rot2 = 0
    eye_closed = False
    happy_mouth = False
    walk_frame = 0
    arm_up = False

    if state == "idle":
        bobs = [0, 2, 3, 1]
        bob_y = bobs[i] * scale
        squash_x = [0, 2, -1, 1][i] * scale
        squash_y = [0, -2, 1, -1][i] * scale
    elif state == "blink":
        if i == 0:
            eye_closed = True
    elif state == "happy":
        bobs = [2, -6, -4, 0]
        bob_y = bobs[i] * scale
        squash_x = [0, 4, -2, 1][i] * scale
        squash_y = [0, -4, 2, -1][i] * scale
        happy_mouth = True
        arm_up = True
        ear_rot1 = -10
        ear_rot2 = 10
    elif state == "walk":
        bob_y = [0, 3, 0, 3][i] * scale
        walk_frame = i

    cx, cy = 80 * scale, (92 + bob_y // scale) * scale
    rx = (52 + squash_x // scale) * scale
    ry = (48 + squash_y // scale) * scale

    # Helper for drawing filled and outlined polygons/ellipses
    def draw_oval(box, fill, outline=OUTLINE, width=3*scale):
        draw.ellipse(box, fill=fill, outline=outline, width=width)

    def draw_poly(pts, fill, outline=OUTLINE, width=3*scale):
        scaled_pts = [(p[0]*scale, p[1]*scale) for p in pts]
        draw.polygon(scaled_pts, fill=fill, outline=outline, width=width)

    # 1. Tail (Lightning bolt shape, drawn behind body)
    tail_bx = cx - 55 * scale + (2 * scale if state == "walk" and walk_frame % 2 == 1 else 0)
    tail_by = cy + 10 * scale
    # Draw brown base of tail
    tail_pts_base = [
        (tail_bx / scale, tail_by / scale),
        ((tail_bx - 18) / scale, (tail_by - 12) / scale),
        ((tail_bx - 8) / scale, (tail_by - 25) / scale),
        ((tail_bx + 5) / scale, (tail_by - 15) / scale),
    ]
    draw_poly(tail_pts_base, TAIL_BASE)
    
    # Yellow zigzag tail upper
    tail_pts_upper = [
        ((tail_bx - 8) / scale, (tail_by - 25) / scale),
        ((tail_bx - 28) / scale, (tail_by - 45) / scale),
        ((tail_bx - 12) / scale, (tail_by - 48) / scale),
        ((tail_bx - 22) / scale, (tail_by - 65) / scale),
        ((tail_bx + 10) / scale, (tail_by - 40) / scale),
        ((tail_bx + 2) / scale, (tail_by - 32) / scale),
        ((tail_bx + 15) / scale, (tail_by - 22) / scale),
        ((tail_bx + 5) / scale, (tail_by - 15) / scale),
    ]
    draw_poly(tail_pts_upper, BODY)

    # 2. Ears
    # Left ear (pointing up-left)
    lear_box = [cx - 50 * scale, cy - 90 * scale, cx - 15 * scale, cy - 10 * scale]
    draw.pieslice([cx - 50 * scale, cy - 90 * scale, cx - 15 * scale, cy - 10 * scale], 210, 310, fill=BODY, outline=OUTLINE, width=3*scale)
    # Left ear tip (black)
    draw.pieslice([cx - 55 * scale, cy - 105 * scale, cx - 20 * scale, cy - 55 * scale], 210, 300, fill=EAR_TIP, outline=OUTLINE, width=3*scale)

    # Right ear (pointing up-right)
    draw.pieslice([cx + 15 * scale, cy - 95 * scale, cx + 50 * scale, cy - 15 * scale], 230, 330, fill=BODY, outline=OUTLINE, width=3*scale)
    # Right ear tip (black)
    draw.pieslice([cx + 20 * scale, cy - 110 * scale, cx + 55 * scale, cy - 60 * scale], 240, 330, fill=EAR_TIP, outline=OUTLINE, width=3*scale)

    # 3. Feet & Legs
    if state == "walk":
        if walk_frame == 0:
            # Left foot forward, right foot back
            draw_oval([cx - 35 * scale, cy + 35 * scale, cx - 10 * scale, cy + 55 * scale], BODY)
            draw_oval([cx + 10 * scale, cy + 30 * scale, cx + 35 * scale, cy + 50 * scale], BODY)
        elif walk_frame == 1:
            draw_oval([cx - 28 * scale, cy + 30 * scale, cx - 3 * scale, cy + 50 * scale], BODY)
            draw_oval([cx + 15 * scale, cy + 35 * scale, cx + 40 * scale, cy + 55 * scale], BODY)
        elif walk_frame == 2:
            draw_oval([cx - 35 * scale, cy + 35 * scale, cx - 10 * scale, cy + 55 * scale], BODY)
            draw_oval([cx + 10 * scale, cy + 30 * scale, cx + 35 * scale, cy + 50 * scale], BODY)
        else:
            draw_oval([cx - 28 * scale, cy + 30 * scale, cx - 3 * scale, cy + 50 * scale], BODY)
            draw_oval([cx + 15 * scale, cy + 35 * scale, cx + 40 * scale, cy + 55 * scale], BODY)
    else:
        # Normal feet
        draw_oval([cx - 38 * scale, cy + 32 * scale, cx - 12 * scale, cy + 54 * scale], BODY)
        draw_oval([cx + 12 * scale, cy + 32 * scale, cx + 38 * scale, cy + 54 * scale], BODY)
        # Foot toes
        draw.arc([cx - 38 * scale, cy + 42 * scale, cx - 24 * scale, cy + 54 * scale], 0, 180, fill=OUTLINE, width=2*scale)
        draw.arc([cx + 24 * scale, cy + 42 * scale, cx + 38 * scale, cy + 54 * scale], 0, 180, fill=OUTLINE, width=2*scale)

    # 4. Main Body (Chubby round body)
    body_box = [cx - rx, cy - ry, cx + rx, cy + ry]
    draw_oval(body_box, BODY)

    # Belly shading / contour hint
    draw.arc([cx - 30 * scale, cy + 5 * scale, cx + 30 * scale, cy + 40 * scale], 20, 160, fill=BODY_SHADOW, width=3*scale)

    # 5. Arms
    if arm_up or state == "happy":
        # Arms raised up in joy
        draw_oval([cx - 52 * scale, cy - 25 * scale, cx - 30 * scale, cy + 5 * scale], BODY)
        draw_oval([cx + 30 * scale, cy - 25 * scale, cx + 52 * scale, cy + 5 * scale], BODY)
    elif state == "walk":
        # Swinging arms
        sw = (walk_frame % 2) * 6 * scale
        draw_oval([cx - 48 * scale + sw, cy - 5 * scale, cx - 28 * scale, cy + 20 * scale], BODY)
        draw_oval([cx + 28 * scale - sw, cy - 5 * scale, cx + 48 * scale, cy + 20 * scale], BODY)
    else:
        # Cute short arms resting on sides
        draw_oval([cx - 48 * scale, cy - 5 * scale, cx - 28 * scale, cy + 22 * scale], BODY)
        draw_oval([cx + 28 * scale, cy - 5 * scale, cx + 48 * scale, cy + 22 * scale], BODY)

    # 6. Cheeks (Red round circles, no outline)
    draw.ellipse([cx - 42 * scale, cy - 2 * scale, cx - 22 * scale, cy + 18 * scale], fill=CHEEK)
    draw.ellipse([cx + 22 * scale, cy - 2 * scale, cx + 42 * scale, cy + 18 * scale], fill=CHEEK)

    # 7. Eyes
    if eye_closed:
        # Happy closed eyes ^ ^
        draw.arc([cx - 28 * scale, cy - 22 * scale, cx - 10 * scale, cy - 4 * scale], 0, 180, fill=OUTLINE, width=3*scale)
        draw.arc([cx + 10 * scale, cy - 22 * scale, cx + 28 * scale, cy - 4 * scale], 0, 180, fill=OUTLINE, width=3*scale)
    else:
        # Big cute black eyes with white highlight
        draw_oval([cx - 26 * scale, cy - 24 * scale, cx - 10 * scale, cy - 4 * scale], EYE, outline=None)
        draw_oval([cx - 22 * scale, cy - 22 * scale, cx - 15 * scale, cy - 15 * scale], WHITE, outline=None)

        draw_oval([cx + 10 * scale, cy - 24 * scale, cx + 26 * scale, cy - 4 * scale], EYE, outline=None)
        draw_oval([cx + 15 * scale, cy - 22 * scale, cx + 22 * scale, cy - 15 * scale], WHITE, outline=None)

    # 8. Nose & Mouth
    # Tiny triangle nose
    draw.polygon([
        (cx / scale, (cy - 12) / scale),
        ((cx - 2) / scale, (cy - 14) / scale),
        ((cx + 2) / scale, (cy - 14) / scale),
    ], fill=OUTLINE)

    if happy_mouth:
        # Wide happy open mouth with tongue
        draw.pieslice([cx - 16 * scale, cy - 12 * scale, cx + 16 * scale, cy + 16 * scale], 0, 180, fill=MOUTH, outline=OUTLINE, width=2*scale)
        draw.pieslice([cx - 10 * scale, cy - 2 * scale, cx + 10 * scale, cy + 14 * scale], 0, 180, fill=TONGUE, outline=None)
    else:
        # Cute W smile / 3-shaped mouth
        draw.arc([cx - 12 * scale, cy - 12 * scale, cx, cy], 0, 180, fill=OUTLINE, width=2*scale)
        draw.arc([cx, cy - 12 * scale, cx + 12 * scale, cy], 0, 180, fill=OUTLINE, width=2*scale)

    # Downscale to 160x160 using NEAREST and enforce binary alpha (0 or 255)
    im_small = im.resize((160, 160), Image.Resampling.NEAREST)
    r, g, b, a = im_small.split()
    a = a.point(lambda p: 255 if p > 127 else 0)
    return Image.merge("RGBA", (r, g, b, a))

if __name__ == "__main__":
    import sys, os
    out = sys.argv[1] if len(sys.argv) > 1 else "frames"
    os.makedirs(out, exist_ok=True)
    for s, n in FRAMES.items():
        for k in range(n):
            im = draw_pet(s, k)
            im.save(os.path.join(out, f"{s}_{k}.png"))
            if s == "walk":
                im.transpose(Image.FLIP_LEFT_RIGHT).save(os.path.join(out, f"walk_l_{k}.png"))
    print(f"Generated frames in {out}")
