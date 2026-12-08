"""Update 246: the Grinding of Cumhead's new playable cast as chibi sprites, the same size and style as Cumhead's
(a big head on a small body, 1px dark outline). Spermaid and Greebo are painted here; Jizzelle, Big Wad and Dribbles
come from tools/cq/chibi243.py. Every one gets down/up/side x 4 walk frames, and down/side shooting frames (_o, the
mouth open) like Cumhead's. Writes gr246-sheet.png and gr246-spr.json ({name: [x, y, w, h]}) next to this file."""
import os, sys, io, json, base64, math
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'cq'))
from chibi243 import Pix, hexc, shade, lite, droplet, legs, gloves, eyes_front, jizzelle, bigwad, dribbles, OUT

WHITE = (255, 250, 240, 255)

# ======================= SPERMAID =======================
def spermaid(P, v, f):
    HEAD = hexc('#f4ecd0'); TEAL = hexc('#2a9aa8'); TEALD = hexc('#1a6a78'); FIN = hexc('#ff3a8a'); SHELL = hexc('#1c161c')
    bob = 1 if f == 2 else 0; cx = 13 if v != 's' else 12
    sway = {0: 0, 1: -1, 2: 0, 3: 1}[f]
    # the tail: wide at the hips, curling to one side, a pink fin at the end
    for k, y in enumerate(range(25 + bob, 33)):
        t = k / 8.0; half = 5.5 * (1 - t * 0.55); off = int(round(sway * t * 2 + (t ** 2) * 3 * (1 if v != 'u' else -1)))
        for x in range(int(cx + off - half), int(cx + off + half + 1)):
            c = TEAL if (x + y) % 3 else TEALD
            if x > cx + off + half * 0.4: c = shade(c, 0.8)
            P.px(x, y, c)
    fx = cx + 4 + sway * 2 if v != 'u' else cx - 5 + sway * 2
    P.rect(fx - 1, 32, 3, 2, FIN); P.rect(fx - 3, 33, 3, 2, FIN); P.rect(fx + 1, 33, 3, 2, FIN); P.px(fx - 3, 35, FIN); P.px(fx + 3, 35, FIN); P.px(fx, 33, lite(FIN, 0.4))
    # a little body with the shell bra, cream arms
    y0 = 19 + bob
    if v == 'd':
        P.rect(cx - 4, y0, 9, 7, HEAD); P.rect(cx - 3, y0 + 2, 3, 2, SHELL); P.rect(cx + 1, y0 + 2, 3, 2, SHELL); P.px(cx, y0 + 2, SHELL)
        P.rect(cx - 7, y0 + 1, 3, 2, HEAD); P.rect(cx - 8, y0 + 3, 2, 2, HEAD); P.rect(cx + 5, y0 + 1, 3, 2, HEAD); P.rect(cx + 7, y0 + 3, 2, 2, HEAD)
        P.rect(cx - 4, y0 + 6, 9, 1, shade(HEAD, 0.8))
    elif v == 'u':
        P.rect(cx - 4, y0, 9, 7, HEAD); P.rect(cx - 4, y0 + 2, 9, 1, SHELL)
        P.rect(cx - 7, y0 + 1, 3, 2, HEAD); P.rect(cx - 8, y0 + 3, 2, 2, HEAD); P.rect(cx + 5, y0 + 1, 3, 2, HEAD); P.rect(cx + 7, y0 + 3, 2, 2, HEAD)
    else:
        P.rect(cx - 3, y0, 7, 7, HEAD); P.rect(cx + 2, y0 + 2, 3, 2, SHELL); P.rect(cx - 3, y0 + 2, 5, 1, SHELL); P.rect(cx, y0 + 3, 2, 3, shade(HEAD, 0.85)); P.rect(cx + 1, y0 + 5, 2, 2, HEAD)
    hc = cx if v != 's' else cx + 1
    droplet(P, hc, 4 + bob, 20 + bob, 8.5, HEAD, v)
    if v == 'd':
        eyes_front(P, hc, 12 + bob, look=1, lash=True)
        P.rect(hc - 4, 10 + bob, 3, 1, OUT)  # the raised eyebrow
        P.rect(hc - 2, 17 + bob, 4, 1, OUT); P.px(hc - 3, 16 + bob, OUT); P.px(hc + 2, 16 + bob, OUT)
        P.rect(hc - 7, 15 + bob, 2, 1, hexc('#ff9ab0')); P.rect(hc + 5, 15 + bob, 2, 1, hexc('#ff9ab0'))
    elif v == 's':
        P.rect(hc + 2, 11 + bob, 3, 4, WHITE); P.rect(hc + 3, 12 + bob, 2, 3, OUT); P.px(hc + 3, 12 + bob, WHITE); P.px(hc + 5, 10 + bob, OUT); P.rect(hc + 1, 9 + bob, 3, 1, OUT)
        P.rect(hc + 4, 17 + bob, 3, 1, OUT); P.px(hc + 3, 16 + bob, OUT); P.rect(hc + 1, 15 + bob, 2, 1, hexc('#ff9ab0'))

# ======================= GREEBO =======================
def greebo(P, v, f):
    HAT = hexc('#f4f0ea'); HATD = hexc('#c8c0b8'); CRUST = hexc('#d88a3a'); CRUSTD = hexc('#a85a1a'); FILL = hexc('#f2dea0'); APR = hexc('#1a161a'); RED = hexc('#d4141e'); TNG = hexc('#e0141e')
    bob = 1 if f == 2 else 0; cx = 14 if v != 's' else 13
    legs(P, cx, 31, 37, APR, HAT, HATD, f, v, gap=3, bw=3)
    y0 = 23 + bob
    # the apron with the red G, big white gloves
    if v == 'd':
        P.rect(cx - 5, y0, 11, 9, APR); P.rect(cx - 6, y0 + 6, 13, 3, APR)
        P.rect(cx - 1, y0 + 2, 4, 1, RED); P.rect(cx - 1, y0 + 2, 1, 5, RED); P.rect(cx - 1, y0 + 6, 4, 1, RED); P.rect(cx + 2, y0 + 4, 1, 3, RED); P.px(cx + 1, y0 + 4, RED)
        P.rect(cx - 9, y0 + 1, 4, 4, HAT); P.rect(cx + 6, y0 + 1, 4, 4, HAT); P.rect(cx - 10, y0 + 4, 4, 4, HAT); P.rect(cx + 7, y0 - 1, 4, 4, HAT)  # one hand waving
    elif v == 'u':
        P.rect(cx - 5, y0, 11, 9, APR); P.rect(cx - 1, y0 + 1, 3, 1, HAT); P.rect(cx, y0 + 2, 1, 3, HAT)  # the apron's bow at the back
        P.rect(cx - 9, y0 + 1, 4, 4, HAT); P.rect(cx + 6, y0 + 1, 4, 4, HAT); P.rect(cx - 10, y0 + 4, 4, 4, HAT); P.rect(cx + 7, y0 + 4, 4, 4, HAT)
    else:
        P.rect(cx - 4, y0, 9, 9, APR); P.rect(cx + 2, y0 + 3, 3, 1, RED); P.rect(cx + 2, y0 + 3, 1, 3, RED); P.rect(cx + 2, y0 + 5, 3, 1, RED)
        P.rect(cx - 2, y0 + 1, 4, 4, HAT); P.rect(cx - 1, y0 + 4, 4, 4, HAT)
    # the head: a pie, crimped crust round a creamy middle (a crust disc from behind), the chef's hat on top
    hc = cx if v != 's' else cx + 1; hy = 16 + bob; R = 10 if v != 's' else 9
    for y in range(hy - R - 1, hy + R + 2):
        for x in range(hc - R - 1, hc + R + 2):
            d = math.hypot(x + 0.5 - hc, (y + 0.5 - hy) * 1.05); a = math.atan2(y + 0.5 - hy, x + 0.5 - hc)
            rr = R + 0.9 * math.cos(a * 12)
            if d <= rr:
                c = CRUST if d > R - 3 else FILL
                if v == 'u': c = CRUST if (x * 3 + y * 5) % 11 else CRUSTD
                if d > R - 3 and math.cos(a * 12) > 0.6: c = lite(CRUST, 0.25)
                if (x + 0.5 - hc) * 0.6 + (y + 0.5 - hy) * 0.7 > R * 0.6: c = shade(c, 0.82)
                if v == 's' and x < hc - 3: c = CRUSTD if d > R - 3 else CRUST
                P.px(x, y, c)
    if v == 'u':
        for k in range(4): P.px(hc - 3 + k * 2, hy - 2 + (k % 2) * 3, CRUSTD); P.px(hc - 2 + k * 2, hy - 1 + (k % 2) * 3, CRUSTD)
    hy0 = hy - R - 1
    P.rect(hc - 6, hy0 - 1, 13, 3, HAT); P.rect(hc - 6, hy0 + 1, 13, 1, HATD)
    for (ex, ey, rx, ry) in ((hc - 4, hy0 - 4, 4, 3.5), (hc + 4, hy0 - 4, 4, 3.5), (hc, hy0 - 6, 5, 4.5)): P.ell(ex, ey, rx, ry, HAT)
    if v == 'd':
        for ex in (hc - 5, hc + 1):
            P.rect(ex, hy - 4, 4, 5, WHITE); P.rect(ex + 2, hy - 2, 2, 3, OUT); P.px(ex + 2, hy - 2, WHITE)
        P.rect(hc - 3, hy + 3, 7, 1, OUT); P.rect(hc - 1, hy + 4, 3, 3, TNG); P.px(hc, hy + 6, shade(TNG, 0.7))
    elif v == 's':
        P.rect(hc + 3, hy - 4, 4, 5, WHITE); P.rect(hc + 5, hy - 2, 2, 3, OUT); P.rect(hc + 3, hy + 3, 5, 1, OUT); P.rect(hc + 6, hy + 4, 3, 3, TNG)

def make(paint, W, H, mouth):
    out = {}
    for v in ('d', 'u', 's'):
        for f in range(4):
            P = Pix(W, H); paint(P, v, f); P.outline(); out[v + str(f)] = P.im
            if v != 'u':  # the shooting frame: the mouth wide open
                Q = Pix(W, H); paint(Q, v, f)
                mx, my, mw = mouth[v]; b = 1 if f == 2 else 0
                Q.rect(mx, my + b, mw, 3, OUT); Q.rect(mx + 1, my + b + 1, mw - 2, 2, hexc('#8a0a14')); Q.rect(mx + 1, my + b + 2, mw - 2, 1, hexc('#e0303a'))
                Q.outline(); out[v + str(f) + '_o'] = Q.im
    return out

SPEC = {  # prefix: (painter, W, H, mouth {view: (x, y, w)})
    'chsm': (spermaid, 26, 36, {'d': (11, 16, 5), 's': (16, 16, 4)}),
    'chgr': (greebo, 28, 38, {'d': (11, 19, 6), 's': (16, 19, 5)}),
    'chjz': (jizzelle, 28, 36, {'d': (12, 17, 5), 's': (18, 17, 4)}),
    'chbw': (bigwad, 32, 40, {'d': (14, 19, 5), 's': (22, 19, 4)}),
    'chdb': (dribbles, 26, 34, {'d': (11, 19, 5), 's': (17, 20, 4)}),
}

if __name__ == '__main__':
    frames = {}
    for pre, (fn, W, H, mouth) in SPEC.items():
        for k, im in make(fn, W, H, mouth).items(): frames[pre + '_' + k] = im
    # pack in rows
    SW = 512; x = y = rowh = 0; spr = {}
    order = sorted(frames)
    for n in order:
        im = frames[n]
        if x + im.width > SW: x = 0; y += rowh + 1; rowh = 0
        spr[n] = [x, y, im.width, im.height]; x += im.width + 1; rowh = max(rowh, im.height)
    sheet = Image.new('RGBA', (SW, y + rowh))
    for n, r in spr.items(): sheet.paste(frames[n], (r[0], r[1]))
    sheet.save(os.path.join(HERE, 'gr246-sheet.png'), optimize=True)
    json.dump(spr, open(os.path.join(HERE, 'gr246-spr.json'), 'w'), separators=(',', ':'))
    # a preview, 4x
    prev = Image.new('RGBA', (sheet.width * 3, sheet.height * 3), (58, 48, 54, 255)); s3 = sheet.resize((sheet.width * 3, sheet.height * 3), Image.NEAREST); prev.paste(s3, (0, 0), s3)
    prev.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'gr246-preview.png')); print('ok', len(spr), sheet.size)
