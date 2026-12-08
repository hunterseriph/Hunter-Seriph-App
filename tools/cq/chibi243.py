"""Update 243: chibi pixel sprites of Jizzelle, Big Wad and Dribbles for the 2D games, drawn the way Shithead Laboozie's
chibi sprites are (a big head on a small body, 1px dark outline, simple shading), from Hunter's three pictures.
Each character: down, up and side (facing right), 4 walk frames each (0 stand, 1 left step, 2 stand bobbed, 3 right
step). Writes <name>-chibi.png sheets (rows d, u, s; 4 columns) and chibi243.json (base64 PNGs, keys d0..s3)."""
import os, io, json, base64, math
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = (18, 4, 10, 255)

def hexc(h, a=255): h = h.lstrip('#'); return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)
def shade(c, k): return (max(0, int(c[0] * k)), max(0, int(c[1] * k)), max(0, int(c[2] * k)), c[3])
def lite(c, k): return (int(c[0] + (255 - c[0]) * k), int(c[1] + (255 - c[1]) * k), int(c[2] + (255 - c[2]) * k), c[3])

class Pix:
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); s.p = s.im.load()
    def px(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.p[int(x), int(y)] = c
    def rect(s, x, y, w, h, c):
        for j in range(int(h)):
            for i in range(int(w)): s.px(x + i, y + j, c)
    def ell(s, cx, cy, rx, ry, c, shadeit=True):
        for y in range(int(cy - ry - 1), int(cy + ry + 2)):
            for x in range(int(cx - rx - 1), int(cx + rx + 2)):
                dx, dy = (x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry
                if dx * dx + dy * dy <= 1:
                    col = c
                    if shadeit:
                        if dx * 0.7 + dy * 0.7 > 0.62: col = shade(c, 0.78)
                        elif dx * -0.7 + dy * -0.7 > 0.55: col = lite(c, 0.25)
                    s.px(x, y, col)
    def poly(s, pts, c): ImageDraw.Draw(s.im).polygon(pts, fill=c)
    def outline(s):
        a = s.im.copy(); q = a.load(); W, H = s.w, s.h
        for y in range(H):
            for x in range(W):
                if q[x, y][3] == 0 and any(0 <= x + dx < W and 0 <= y + dy < H and q[x + dx, y + dy][3] > 0 and q[x + dx, y + dy] != OUT for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): s.p[x, y] = OUT

def droplet(P, cx, top, bot, rw, col, view, tip_lean=-1):
    """the droplet head: round at the bottom, rising into a pointed tip that leans over to the left as you face them"""
    cy = bot - rw * 0.9; ryb = rw * 0.9
    for y in range(int(top), int(bot) + 1):
        yy = y + 0.5
        if yy < cy: t = (yy - top) / (cy - top); half = rw * (math.sin(t * math.pi / 2) ** 1.15); off = tip_lean * 2.4 * (1 - t) ** 2.6
        else: q = 1 - ((yy - cy) / ryb) ** 2; half = rw * (q ** 0.5) if q > 0 else 0; off = 0
        if half < 0.35: half = 0.5
        for x in range(int(cx + off - half - 1), int(cx + off + half + 2)):
            dx = (x + 0.5 - (cx + off)) / max(half, 0.5)
            if abs(dx) <= 1.0:
                c = col; dy = (yy - cy) / ryb
                if dx + dy * 0.8 > 0.85: c = shade(col, 0.76)
                elif dx > 0.55: c = shade(col, 0.88)
                elif dx < -0.45 and dy < 0.3: c = lite(col, 0.22)
                P.px(x, y, c)
    # the curl at the very tip and the little drop flicking off above it
    tx = int(round(cx + tip_lean * 2.4)); P.px(tx + tip_lean, top, col); P.px(tx + 2 * tip_lean, top - 1, col)
    dx = int(round(cx + tip_lean * 6))
    P.rect(dx, top - 4, 2, 2, col); P.px(dx + (1 if tip_lean < 0 else 0), top - 5, col); P.px(dx, top - 4, lite(col, 0.5))
    # a shine on the head
    if view != 'u': P.rect(int(cx + rw * 0.35), int(cy - rw * 0.55), 2, 1, lite(col, 0.7))

def legs(P, cx, y0, y1, col, boot, sole, f, view, gap=3, bw=3):
    """two legs and chunky boots; f is the walk frame"""
    lift = {1: (-1, 0), 3: (0, -1)}.get(f, (0, 0))
    if view == 's':
        a = {1: (-2, 2), 3: (2, -2)}.get(f, (0, 0))
        for k, sx in enumerate((cx - 1 + a[0], cx + 1 + a[1])):
            P.rect(sx - 1, y0, bw, y1 - y0 - 2, shade(col, 0.85) if k == 0 else col); P.rect(sx - 1, y1 - 2, bw + 2, 2, boot); P.rect(sx - 1, y1, bw + 2, 1, sole)
        return
    for k, sx in enumerate((cx - gap, cx + gap - bw + 1)):
        dy = lift[k]
        P.rect(sx, y0, bw, y1 - y0 - 2 + dy, col); P.rect(sx - 1, y1 - 2 + dy, bw + 1, 2, boot); P.rect(sx - 1, y1 + dy, bw + 1, 1, sole)

def gloves(P, pts):
    for x, y in pts: P.rect(x, y, 2, 2, (246, 242, 234, 255))

def eyes_front(P, cx, y, look=0, lash=False, angry=False, shadow=None):
    for ex in (cx - 4, cx + 2):
        if shadow: P.rect(ex - (1 if ex < cx else 0), y - 2, 4, 1, shadow)
        P.rect(ex, y, 3, 4, (255, 250, 240, 255)); P.rect(ex, y, 1, 1, (0, 0, 0, 0)); P.rect(ex + 2, y, 1, 1, (0, 0, 0, 0))
        P.rect(ex + (1 if look >= 0 else 0), y + 1, 2, 3, OUT); P.px(ex + (1 if look >= 0 else 0), y + 1, (255, 255, 255, 255))
        if lash: P.px(ex - 1 if ex < cx else ex + 3, y - 1, OUT); P.px(ex - 1 if ex < cx else ex + 3, y, OUT)
        if angry:
            P.rect(ex, y, 3, 1, OUT)
            if ex < cx: P.px(ex + 2, y - 1, OUT); P.px(ex + 1, y - 1, OUT); P.px(ex, y - 2, OUT)
            else: P.px(ex, y - 1, OUT); P.px(ex + 1, y - 1, OUT); P.px(ex + 2, y - 2, OUT)

def make(name, W, H, paint):
    sheets = {}
    for v in ('d', 'u', 's'):
        for f in range(4):
            P = Pix(W, H); paint(P, v, f); P.outline(); sheets[v + str(f)] = P.im
    return sheets

# ======================= JIZZELLE =======================
def jizzelle(P, v, f):
    HEAD = hexc('#f6cdd3'); BLK = hexc('#1c161c'); RED = hexc('#c4121c'); NET = hexc('#d8aab2'); SK = hexc('#f2c6cc')
    bob = 1 if f == 2 else 0; cx = 14 if v != 's' else 13
    # legs: fishnet thighs, knee high boots with red laces, platform soles
    legs(P, cx, 28, 35, NET, BLK, RED, f, v, gap=3, bw=2)
    if v != 's':
        for k, sx in enumerate((cx - 3, cx + 2)):
            dy = {1: (-1, 0), 3: (0, -1)}.get(f, (0, 0))[k]; P.rect(sx, 31 + dy, 2, 2, BLK); P.px(sx, 31 + dy, RED) if v == 'd' else None
    # the skirt: black ruffles over a red underskirt
    y = 25 + bob
    P.poly([(cx - 4, y), (cx + 4, y), (cx + 6, y + 4), (cx - 6, y + 4)] if v != 's' else [(cx - 3, y), (cx + 3, y), (cx + 5, y + 4), (cx - 4, y + 4)], BLK)
    P.rect(cx - 6 if v != 's' else cx - 4, y + 4, 13 if v != 's' else 10, 1, RED)
    # the body: corset with red lacing, the cropped jacket with red trim
    P.rect(cx - 4, 20 + bob, 9 if v != 's' else 7, 6, BLK)
    if v == 'd':
        P.rect(cx - 1, 21 + bob, 3, 1, SK)
        for yy in (22, 24): P.px(cx, yy + bob, RED); P.px(cx - 1, yy + 1 + bob, RED); P.px(cx + 1, yy + 1 + bob, RED)
        P.rect(cx - 5, 20 + bob, 1, 6, RED); P.rect(cx + 5, 20 + bob, 1, 6, RED)
        P.rect(cx - 4, 21 + bob, 2, 1, hexc('#d8b050'))  # the THE DROP badge
        P.px(cx, 20 + bob, RED)  # the gem on the choker
        # arms: hand on her hip, the other one up, palm open
        P.rect(cx - 6, 21 + bob, 2, 3, BLK); gloves(P, [(cx - 6, 24 + bob)])
        P.rect(cx + 6, 20 + bob, 2, 2, BLK); P.rect(cx + 7, 18 + bob, 2, 2, BLK); gloves(P, [(cx + 8, 16 + bob)])
    elif v == 'u':
        P.rect(cx - 5, 20 + bob, 11, 5, BLK); P.rect(cx - 5, 24 + bob, 11, 1, RED)
        P.rect(cx - 6, 21 + bob, 2, 3, BLK); P.rect(cx + 6, 21 + bob, 2, 3, BLK); gloves(P, [(cx - 6, 24 + bob), (cx + 6, 24 + bob)])
    else:
        P.rect(cx + 3, 21 + bob, 1, 4, RED); P.rect(cx, 21 + bob, 2, 4, shade(BLK, 1.4)); gloves(P, [(cx + 1, 24 + bob)])
    # the head
    hc = cx if v != 's' else cx + 1
    droplet(P, hc, 4 + bob, 21 + bob, 8.5, HEAD, v)
    if v == 'd':
        eyes_front(P, hc, 12 + bob, look=1, lash=True, shadow=hexc('#ff86c4'))
        P.rect(hc - 2, 18 + bob, 4, 1, OUT); P.px(hc - 3, 17 + bob, OUT); P.px(hc + 2, 17 + bob, OUT)
        P.rect(hc - 7, 16 + bob, 2, 1, hexc('#ff8aa8')); P.rect(hc + 5, 16 + bob, 2, 1, hexc('#ff8aa8'))
        P.px(hc - 8, 17 + bob, hexc('#c8ccd4')); P.px(hc + 8, 17 + bob, hexc('#c8ccd4'))
    elif v == 's':
        P.rect(hc + 4, 12 + bob, 3, 4, (255, 250, 240, 255)); P.rect(hc + 6, 13 + bob, 1, 3, OUT); P.px(hc + 7, 11 + bob, OUT); P.px(hc + 7, 12 + bob, OUT)
        P.rect(hc + 3, 11 + bob, 3, 1, hexc('#ff86c4')); P.rect(hc + 5, 18 + bob, 3, 1, OUT); P.rect(hc + 3, 16 + bob, 2, 1, hexc('#ff8aa8')); P.px(hc - 1, 17 + bob, hexc('#c8ccd4'))
    # the red bow on her right (the left of the picture)
    bx = hc - 7 if v == 'd' else hc + 6 if v == 'u' else hc - 6
    P.rect(bx - 2, 7 + bob, 3, 3, RED); P.rect(bx + 2, 7 + bob, 3, 3, RED); P.rect(bx + 1, 8 + bob, 1, 2, shade(RED, 0.7)); P.px(bx, 10 + bob, RED); P.px(bx + 2, 10 + bob, RED)

# ======================= BIG WAD =======================
def bigwad(P, v, f):
    HEAD = hexc('#e2d6c2'); LTH = hexc('#1c181e'); TEE = hexc('#e8e2d4'); RED = hexc('#b0141e'); PNT = hexc('#18161a'); SLV = hexc('#c8ccd4'); MOH = hexc('#d4141e')
    bob = 1 if f == 2 else 0; cx = 16 if v != 's' else 15
    legs(P, cx, 31, 39, PNT, hexc('#141014'), hexc('#3a2a2c'), f, v, gap=4, bw=4)
    if v == 'd':
        for k, sx in enumerate((cx - 4, cx + 1)): P.px(sx + 1, 36, RED); P.px(sx + 2, 37, RED)
        P.rect(cx - 3, 33, 2, 2, RED); P.px(cx + 2, 32, SLV)  # a plaid patch, a safety pin
    # the body: leather jacket over the skull tee, the plaid shirt round the waist
    y0 = 22 + bob
    if v == 'd':
        P.rect(cx - 6, y0, 13, 9, LTH); P.rect(cx - 2, y0, 5, 8, TEE); P.rect(cx - 1, y0 + 2, 3, 2, OUT); P.px(cx, y0 + 4, OUT)
        P.rect(cx - 6, y0 + 8, 13, 2, RED); P.px(cx - 4, y0 + 8, shade(RED, 0.6)); P.px(cx + 3, y0 + 8, shade(RED, 0.6)); P.rect(cx - 1, y0 + 8, 3, 1, SLV)
        for sx, sy in ((cx - 6, y0), (cx + 6, y0), (cx - 5, y0 - 1), (cx + 5, y0 - 1)): P.px(sx, sy, SLV)
        P.px(cx - 4, y0 + 2, RED); P.px(cx + 4, y0 + 2, hexc('#3a5aa0')); P.px(cx - 4, y0 + 4, TEE)
        P.rect(cx - 9, y0 + 1, 3, 5, LTH); P.rect(cx + 7, y0 + 1, 3, 5, LTH); P.rect(cx - 9, y0 + 5, 3, 1, RED); gloves(P, [(cx - 9, y0 + 6), (cx + 8, y0 + 6)])
    elif v == 'u':
        P.rect(cx - 6, y0, 13, 9, LTH); P.rect(cx - 6, y0 + 7, 13, 3, RED); P.px(cx - 2, y0 + 8, shade(RED, 0.6)); P.px(cx + 2, y0 + 8, shade(RED, 0.6))
        for sx in range(cx - 5, cx + 6, 2): P.px(sx, y0, SLV)
        P.rect(cx - 9, y0 + 1, 3, 5, LTH); P.rect(cx + 7, y0 + 1, 3, 5, LTH); gloves(P, [(cx - 9, y0 + 6), (cx + 8, y0 + 6)])
    else:
        P.rect(cx - 4, y0, 9, 9, LTH); P.rect(cx + 3, y0 + 1, 2, 6, TEE); P.rect(cx - 4, y0 + 7, 9, 3, RED); P.rect(cx - 5, y0 + 8, 2, 4, RED)
        P.px(cx - 3, y0, SLV); P.px(cx - 1, y0 - 1, SLV); P.rect(cx, y0 + 1, 3, 5, shade(LTH, 1.5)); gloves(P, [(cx + 1, y0 + 6)])
    # the head: big, grey cream, a red mohawk down the middle
    hc = cx if v != 's' else cx + 1
    droplet(P, hc, 6 + bob, 23 + bob, 10, HEAD, v)
    if v != 's':
        for k, y in enumerate(range(1, 12)):
            w = 3 if k % 2 else 2; P.rect(hc - 1 - (k * 0 if v == 'd' else 0) - (1 if k < 4 else 0), y + bob, w, 1, MOH if k % 3 else shade(MOH, 0.7))
        for y in (0, 2, 4): P.px(hc - 2, y + bob, MOH); P.px(hc + 1, y + 1 + bob, MOH)
    else:
        for k in range(9): P.rect(hc - 6 + k, 3 + abs(k - 4) // 2 + bob, 1, 3, MOH if k % 2 else shade(MOH, 0.7))
    if v == 'd':
        eyes_front(P, hc, 14 + bob, look=1, angry=True)
        P.rect(hc - 2, 20 + bob, 4, 1, OUT); P.px(hc - 3, 21 + bob, OUT); P.px(hc + 2, 21 + bob, OUT)
        P.px(hc - 7, 17 + bob, hexc('#8a6050')); P.px(hc - 6, 18 + bob, hexc('#8a6050')); P.px(hc - 6, 17 + bob, hexc('#8a6050')); P.px(hc - 7, 18 + bob, hexc('#8a6050'))
        P.rect(hc + 3, 20 + bob, 4, 1, hexc('#f6f2ea')); P.px(hc + 7, 20 + bob, hexc('#ff5a20'))
        P.px(hc - 10, 16 + bob, SLV); P.px(hc - 10, 18 + bob, SLV)
        for x in (hc - 2, hc, hc + 1): P.px(x, 22 + bob, shade(HEAD, 0.75))
    elif v == 's':
        P.rect(hc + 5, 14 + bob, 3, 3, (255, 250, 240, 255)); P.rect(hc + 6, 15 + bob, 2, 2, OUT); P.rect(hc + 4, 13 + bob, 4, 1, OUT)
        P.rect(hc + 7, 20 + bob, 3, 1, OUT); P.rect(hc + 9, 19 + bob, 3, 1, hexc('#f6f2ea')); P.px(hc + 12, 19 + bob, hexc('#ff5a20')); P.px(hc - 2, 16 + bob, SLV)

# ======================= DRIBBLES =======================
def dribbles(P, v, f):
    HEAD = hexc('#f2cf9e'); BLK = hexc('#16121a'); LIME = hexc('#9aff2a'); DIM = hexc('#5a9a1a'); GUN = hexc('#4a4a54'); SLV = hexc('#c8ccd4')
    bob = 1 if f == 2 else 0; cx = 13 if v != 's' else 12
    legs(P, cx, 27, 33, BLK, BLK, LIME, f, v, gap=4, bw=3)
    if v == 'd':
        P.rect(cx - 3, 27, 1, 4, LIME); P.rect(cx + 3, 27, 1, 4, LIME); P.rect(cx - 5, 28, 2, 2, hexc('#2a242c')); P.rect(cx + 4, 28, 2, 2, hexc('#2a242c')); P.px(cx - 4, 28, LIME); P.px(cx + 5, 29, LIME)
    # the baggy tee with the green smiley, green striped sleeves
    y0 = 19 + bob
    if v == 'd':
        P.rect(cx - 5, y0, 11, 8, BLK); P.rect(cx - 5, y0 + 7, 11, 1, LIME)
        P.rect(cx - 1, y0 + 2, 3, 3, LIME); P.px(cx, y0 + 3, BLK); P.px(cx - 1, y0 + 5, LIME); P.px(cx + 1, y0 + 5, LIME)
        for k in range(3): P.rect(cx - 8, y0 + 1 + k * 2, 3, 1, LIME); P.rect(cx - 8, y0 + 2 + k * 2, 3, 1, BLK); P.rect(cx + 6, y0 + 1 + k * 2, 3, 1, LIME); P.rect(cx + 6, y0 + 2 + k * 2, 3, 1, BLK)
        gloves(P, [(cx - 8, y0 + 7), (cx + 7, y0 + 7)]); P.px(cx + 5, y0 + 8, SLV)
    elif v == 'u':
        P.rect(cx - 5, y0, 11, 8, BLK); P.rect(cx - 5, y0 + 7, 11, 1, LIME)
        for k in range(3): P.rect(cx - 8, y0 + 1 + k * 2, 3, 1, LIME); P.rect(cx - 8, y0 + 2 + k * 2, 3, 1, BLK); P.rect(cx + 6, y0 + 1 + k * 2, 3, 1, LIME); P.rect(cx + 6, y0 + 2 + k * 2, 3, 1, BLK)
        gloves(P, [(cx - 8, y0 + 7), (cx + 7, y0 + 7)])
    else:
        P.rect(cx - 4, y0, 9, 8, BLK); P.rect(cx - 4, y0 + 7, 9, 1, LIME); P.rect(cx + 3, y0 + 2, 2, 2, LIME)
        for k in range(3): P.rect(cx - 1, y0 + 1 + k * 2, 3, 1, LIME); P.rect(cx - 1, y0 + 2 + k * 2, 3, 1, shade(BLK, 1.6))
        gloves(P, [(cx, y0 + 7)])
    # the head and the goggles up on his forehead
    hc = cx if v != 's' else cx + 1
    droplet(P, hc, 4 + bob, 20 + bob, 8.5, HEAD, v)
    gy = 10 + bob
    if v == 'd':
        P.rect(hc - 9, gy + 1, 19, 1, BLK); P.rect(hc - 9, gy + 2, 19, 1, DIM)
        for gx in (hc - 6, hc + 1):
            P.rect(gx + 1, gy - 2, 4, 6, GUN); P.rect(gx, gy - 1, 6, 4, GUN); P.rect(gx + 1, gy - 1, 4, 4, LIME); P.rect(gx + 2, gy - 1, 2, 4, LIME); P.rect(gx + 2, gy, 2, 2, BLK); P.px(gx + 2, gy, LIME); P.px(gx + 1, gy - 1, lite(LIME, 0.6))
            P.px(gx, gy - 1, SLV); P.px(gx + 5, gy + 2, SLV)
        P.px(hc, gy, GUN)
        P.rect(hc - 4, gy + 5, 3, 3, (255, 250, 240, 255)); P.rect(hc - 4, gy + 6, 1, 2, OUT); P.rect(hc + 1, gy + 5, 3, 3, (255, 250, 240, 255)); P.rect(hc + 1, gy + 6, 1, 2, OUT)
        for k in range(5): P.px(hc - 2 + k, gy + 10 + (k % 2), OUT)
        P.rect(hc - 1, gy + 11, 2, 2, hexc('#ff8aa8'))
    elif v == 'u':
        P.rect(hc - 9, gy + 1, 19, 1, BLK); P.rect(hc - 9, gy + 2, 19, 1, DIM); P.rect(hc - 1, gy, 3, 3, SLV)
    else:
        P.rect(hc - 8, gy + 1, 16, 1, BLK); P.rect(hc - 8, gy + 2, 16, 1, DIM); P.rect(hc + 4, gy - 1, 4, 5, GUN); P.rect(hc + 6, gy, 2, 3, LIME); P.rect(hc - 2, gy, 2, 3, SLV)
        P.rect(hc + 4, gy + 5, 3, 3, (255, 250, 240, 255)); P.rect(hc + 6, gy + 6, 1, 2, OUT); P.rect(hc + 5, gy + 10, 3, 1, OUT); P.rect(hc + 6, gy + 11, 2, 2, hexc('#ff8aa8'))

if __name__ == '__main__':
    SPEC = {'jizzelle': (28, 36, jizzelle), 'bigwad': (32, 40, bigwad), 'dribbles': (26, 34, dribbles)}
    out = {}
    for k, (W, H, fn) in SPEC.items():
        sh = make(k, W, H, fn); out[k] = {}
        sheet = Image.new('RGBA', (W * 4, H * 3))
        for r, v in enumerate('dus'):
            for f in range(4): sheet.paste(sh[v + str(f)], (f * W, r * H))
        sheet.save(os.path.join(HERE, k + '-chibi.png'))
        for key, im in sh.items(): b = io.BytesIO(); im.save(b, 'PNG'); out[k][key] = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
    json.dump(out, open(os.path.join(HERE, 'chibi243.json'), 'w'), separators=(',', ':'))
    prev = Image.new('RGBA', (3 * 4 * 34 * 5, 3 * 42 * 5), (58, 48, 54, 255))
    for i, k in enumerate(SPEC):
        s = Image.open(os.path.join(HERE, k + '-chibi.png')); s = s.resize((s.width * 5, s.height * 5), Image.NEAREST); prev.paste(s, (i * 4 * 34 * 5, 0), s)
    prev.save('/tmp/claude-0/v243/chibi.png'); print('ok')
