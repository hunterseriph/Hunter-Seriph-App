"""Builds jv252-sheet.png / jv252-spr.json for Journey to the Void from the Skeet Fighter rig (battle poses) and the
Grinding chibis (town sprites). Each battle pose set is cropped to one shared box so the feet stay put."""
import os, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); T = os.path.join(HERE, '..')
sk = Image.open(os.path.join(T, 'skeet', 'sk250-sheet.png')).convert('RGBA'); skj = json.load(open(os.path.join(T, 'skeet', 'sk250-spr.json')))
gr = Image.open(os.path.join(T, 'grinding', 'gr246-sheet.png')).convert('RGBA'); grj = json.load(open(os.path.join(T, 'grinding', 'gr246-spr.json')))
POSE = {'jz': ['idle0', 'kick1', 'hurt0', 'lie0'], 'bw': ['idle0', 'jab1', 'hurt0', 'lie0'], 'db': ['idle0', 'fire1', 'hurt0', 'lie0']}
cells = []
for k, ps in POSE.items():
    ims = [sk.crop(tuple(skj['sk_%s_%s' % (k, p)][:2]) + (skj['sk_%s_%s' % (k, p)][0] + skj['sk_%s_%s' % (k, p)][2], skj['sk_%s_%s' % (k, p)][1] + skj['sk_%s_%s' % (k, p)][3])) for p in ps]
    bb = [im.getbbox() for im in ims]; x0 = min(b[0] for b in bb); y0 = min(b[1] for b in bb); x1 = max(b[2] for b in bb); y1 = max(b[3] for b in bb)
    for p, im in zip(ps, ims): cells.append(('sk_%s_%s' % (k, p), im.crop((x0, y0, x1, y1))))
for c in ['chjz', 'chbw', 'chdb']:
    for f in ['_d0', '_u0', '_s0']:
        r = grj[c + f]; cells.append((c + f, gr.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))))
W = 512; x = y = rh = 1; out = {}; pl = []
for n, im in cells:
    if x + im.width + 1 > W: x = 1; y += rh + 1; rh = 0
    pl.append((n, im, x, y)); out[n] = [x, y, im.width, im.height]; x += im.width + 1; rh = max(rh, im.height)
sheet = Image.new('RGBA', (W, y + rh + 1))
for n, im, px, py in pl: sheet.paste(im, (px, py))
sheet.save(os.path.join(HERE, 'jv252-sheet.png')); json.dump(out, open(os.path.join(HERE, 'jv252-spr.json'), 'w'), separators=(',', ':')); print(sheet.size, out)
