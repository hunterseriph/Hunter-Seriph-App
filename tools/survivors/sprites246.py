"""Update 246: Jizzelle, Big Wad and Dribbles in Spermaid Survivors (and Spermabonk). Their swimming frames come from the
Grinding of Cumhead's chibi sheet (tools/grinding/chibi246.py); their weapons' icons and shots are drawn here.
Writes ss246-sheet.png and ss246-spr.json next to this file."""
import os, sys, json, math
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'cq'))
from chibi243 import Pix, hexc, shade, lite, OUT
GR = os.path.join(HERE, '..', 'grinding')
sheet = Image.open(os.path.join(GR, 'gr246-sheet.png')).convert('RGBA'); grs = json.load(open(os.path.join(GR, 'gr246-spr.json')))
frames = {}
for pre in ('chjz', 'chbw', 'chdb'):
    for k in ('s0', 's1', 's2', 's3', 'd0'):
        r = grs[pre + '_' + k]; frames[pre + '_' + k] = sheet.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))

def cork(P, x, y, s=1):  # a champagne cork, wire cage on top
    P.poly([(x + 1 * s, y + 9 * s), (x + 7 * s, y + 9 * s), (x + 6 * s, y + 3 * s), (x + 2 * s, y + 3 * s)], hexc('#c89060'))
    P.rect(x + 2 * s, y + 4 * s, 1, 4 * s, hexc('#e0b080')); P.rect(x + 1 * s, y + 1 * s, 6 * s, 2 * s, hexc('#e8c040')); P.rect(x + 3 * s, y, 2 * s, 1, hexc('#e8c040')); P.rect(x + 1 * s, y + 9 * s, 6 * s, 1, hexc('#a87040'))
def spanner(P, cx, cy, L, glow=True):  # a spanner on the diagonal, glowing green
    G = hexc('#7dff3a'); M = hexc('#c8ccd4'); D = hexc('#6a6a74')
    for i in range(-L, L + 1): P.rect(cx + i - 1, cy - i - 1, 2, 2, M); P.px(cx + i, cy - i + 1, D)
    for sx, sy in ((cx + L + 1, cy - L - 1), (cx - L - 1, cy + L + 1)):
        P.ell(sx, sy, 2.6, 2.6, M, False); P.rect(sx - 1, sy - 1, 2, 2, (0, 0, 0, 0))
    if glow: P.px(cx, cy, G); P.px(cx + 2, cy - 2, G); P.px(cx - 2, cy + 2, G)
def gflame(P, cx, cy, r):
    P.ell(cx, cy + r * 0.3, r, r * 0.85, hexc('#5ad81a'), False); P.poly([(cx - r, cy + r * 0.3), (cx + r, cy + r * 0.3), (cx + r * 0.5, cy - r * 1.2), (cx, cy - r * 0.4), (cx - r * 0.4, cy - r * 1.6)], hexc('#5ad81a'))
    P.ell(cx, cy + r * 0.45, r * 0.5, r * 0.45, hexc('#d8ff9a'), False)
def mk(w, h, fn, outline=True): P = Pix(w, h); fn(P); 
mk = None
def make(w, h, fn):
    P = Pix(w, h); fn(P); P.outline(); return P.im
frames['sv_cork'] = make(10, 12, lambda P: cork(P, 1, 1))
frames['sv_spanner'] = make(16, 16, lambda P: spanner(P, 8, 8, 4))
frames['sv_gflame'] = make(12, 12, lambda P: gflame(P, 6, 6, 4))
def ic_cork(P): P.ell(8, 8, 7, 7, hexc('#2a1a24'), False); cork(P, 4, 3)
def ic_span(P): P.ell(8, 8, 7, 7, hexc('#12301a'), False); spanner(P, 8, 8, 3)
def ic_flame(P): P.ell(8, 8, 7, 7, hexc('#12200a'), False); gflame(P, 8, 9, 5)
frames['ic_cork'] = make(16, 16, ic_cork); frames['ic_spanner'] = make(16, 16, ic_span); frames['ic_gflame'] = make(16, 16, ic_flame)
SW = 256; x = y = rowh = 0; spr = {}
for n in sorted(frames):
    im = frames[n]
    if x + im.width > SW: x = 0; y += rowh + 1; rowh = 0
    spr[n] = [x, y, im.width, im.height]; x += im.width + 1; rowh = max(rowh, im.height)
out = Image.new('RGBA', (SW, y + rowh))
for n, r in spr.items(): out.paste(frames[n], (r[0], r[1]))
out.save(os.path.join(HERE, 'ss246-sheet.png'), optimize=True); json.dump(spr, open(os.path.join(HERE, 'ss246-spr.json'), 'w'), separators=(',', ':'))
if len(sys.argv) > 1: big = out.resize((out.width * 4, out.height * 4), Image.NEAREST); bg = Image.new('RGBA', big.size, (58, 48, 54, 255)); bg.paste(big, (0, 0), big); bg.save(sys.argv[1])
print('ok', len(spr), out.size)
