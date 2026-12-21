#!/usr/bin/env python3
"""Load Defenders' sprite sheet: the cast and the foes, taken from the games they already live in (so everyone looks the
same as everywhere else), packed into one sheet and written into www/games/load-defenders.html between the
/*SHEET*/ markers.
  Units: the top-down walkers from The Grinding of Cumhead (Cumhead, Shithead Laboozie, Spermaid, Greebo, Jizzelle,
  Big Wad, Dribbles), and the rest of the cast from Load Legacy's town folk.
  Foes: Spermaid Survivors' foes; the big bosses are shrunk to fit the paths.
python3 tools/td/make_sheet.py"""
import base64, io, json, os, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE)); G = os.path.join(APP, 'www', 'games')
def src(fn): return open(os.path.join(G, fn), encoding='utf-8').read()
def png(b64): return Image.open(io.BytesIO(base64.b64decode(b64))).convert('RGBA')
GR = src('grinding-of-cumhead.html'); LL = src('load-legacy.html'); SV = src('spermaid-survivors.html')
def sheet_after(s, var):
    m = re.search(var + r' = (\{"[^}]*\})', s); mp = json.loads(m.group(1))
    d = re.search(r'data:image/png;base64,([A-Za-z0-9+/=]+)', s[m.end():]); return mp, png(d.group(1))
grM, grI = sheet_after(GR, 'SPR'); grcM, grcI = sheet_after(GR, 'CSPR'); svM, svI = sheet_after(SV, 'SPR')
llM = json.loads(re.search(r'var SPR = (\{[^}]*\})', LL).group(1)); llI = None
for k, v in re.findall(r'"(\w+)":"data:image/png;base64,([A-Za-z0-9+/=]+)"', re.search(r'var SRC = \{(.*?)\};', LL, re.S).group(1)):
    if k == 'sheet': llI = png(v)
OUT = {}
def take(name, img, r, scale=None):
    x, y, w, h = r[:4]; im = img.crop((x, y, x + w, y + h))
    if scale:
        nw, nh = max(1, round(w * scale)), max(1, round(h * scale)); im = im.resize((nw, nh), Image.LANCZOS)
        px = im.load()
        for j in range(nh):
            for i in range(nw):
                p = px[i, j]; px[i, j] = (p[0], p[1], p[2], 255 if p[3] >= 110 else 0)
    OUT[name] = im
# the units: four frames walking towards you, four side on, four away
for key, pre, M, I in [('cumhead', 'chb', grM, grI), ('lab', 'chl', grM, grI), ('spermaid', 'chsm', grcM, grcI), ('greebo', 'chgr', grcM, grcI),
                       ('jizzelle', 'chjz', grcM, grcI), ('bigwad', 'chbw', grcM, grcI), ('dribbles', 'chdb', grcM, grcI)]:
    for d in 'dsu':
        for f in range(4): take('u_%s_%s%d' % (key, d, f), I, M['%s_%s%d' % (pre, d, f)])
for k in ['joff', 't', 'amy', 'pulsar', 'beebs', 'saba', 'tb', 'kaya', 'elden', 'potbelly', 'bonjo', 'stackedfate', 'jessiah', 'nattyboro', 'judgement', 'ali', 'harold', 'masterbates']:
    take('u_' + k, llI, llM['npc_' + k])
take('steve0', llI, llM['steve0']); take('steve1', llI, llM['steve1'])
# the foes: two frames each; anything over 46 px tall is shrunk (bosses to 64)
for k in svM:
    m = re.match(r'f_(\w+)_([01])$', k)
    if not m: continue
    w, h = svM[k][2], svM[k][3]; sc = None
    if h > 46: sc = min(1, 64 / h) if h > 64 else None
    take(k, svI, svM[k], sc)
# pack: shelf packing, tallest first
names = sorted(OUT, key=lambda n: (-OUT[n].height, n)); W = 1024; x = y = sh = 0; POS = {}
for n in names:
    im = OUT[n]
    if x + im.width > W: x = 0; y += sh + 1; sh = 0
    POS[n] = [x, y, im.width, im.height]; x += im.width + 1; sh = max(sh, im.height)
H = y + sh; SH = Image.new('RGBA', (W, H))
for n in names: SH.alpha_composite(OUT[n], tuple(POS[n][:2]))
b = io.BytesIO(); SH.save(b, 'PNG', optimize=True); b64 = base64.b64encode(b.getvalue()).decode()
F = os.path.join(G, 'load-defenders.html'); s = open(F, encoding='utf-8').read()
a, z = s.index('/*SHEET*/'), s.index('/*SHEETEND*/')
s = s[:a] + '/*SHEET*/var SHEET = new Image(), SPR = ' + json.dumps(POS, separators=(',', ':')) + ', ready = false, whites = {};\n  SHEET.onload = function () { ready = true; }; SHEET.src = "data:image/png;base64,' + b64 + '";' + s[z:]
open(F, 'w', encoding='utf-8').write(s); print('sheet', W, H, len(POS), 'sprites', len(b64) // 1024, 'KB')
