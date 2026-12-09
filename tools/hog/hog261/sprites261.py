"""Update 261: Jizzelle, Big Wad and Dribbles' frames for Cumhead the Spermhog, from the Grinding of Cumhead's chibi
sheet (tools/grinding/chibi246.py): run (the four side steps), idle, the spin in the air (a side step turned round in
quarters), shooting (mouth open), hurt (facing you, mouth open), the back view for the special stages, and a head icon.
Writes hog261-sheet.png and hog261-spr.json ({name: [x, y, w, h]}) next to this file."""
import os, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); GR = os.path.join(HERE, '..', '..', 'grinding')
sheet = Image.open(os.path.join(GR, 'gr246-sheet.png')).convert('RGBA'); grs = json.load(open(os.path.join(GR, 'gr246-spr.json')))
def g(n): r = grs[n]; return sheet.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))
frames = {}
for pre, key in (('chjz', 'jz'), ('chbw', 'bw'), ('chdb', 'db')):
    P = 'hg_' + key + '_'
    for i in range(4): frames[P + 'run%d' % i] = g(pre + '_s%d' % i); frames[P + 'back%d' % i] = g(pre + '_u%d' % i)
    frames[P + 'idle0'] = g(pre + '_s0'); frames[P + 'idle1'] = g(pre + '_s2')
    frames[P + 'atk'] = g(pre + '_s0_o'); frames[P + 'hurt'] = g(pre + '_d0_o'); frames[P + 'stand'] = g(pre + '_d0')
    # the spin: curled up and turning, drawn on a square so it turns about its middle
    b = g(pre + '_s1'); S = max(b.size) + 2; sq = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sq.paste(b, ((S - b.size[0]) // 2, (S - b.size[1]) // 2))
    sq = sq.resize((int(S * 0.78), int(S * 0.78)), Image.NEAREST)
    for i in range(4): frames[P + 'spin%d' % i] = sq.rotate(-90 * i, resample=Image.NEAREST)
    d = g(pre + '_d0'); frames[P + 'icon'] = d.crop((0, 0, d.size[0], int(d.size[1] * 0.62)))
SW = 512; x = y = rowh = 0; spr = {}; place = []
for n in sorted(frames):
    im = frames[n]; w, h = im.size
    if x + w > SW: x = 0; y += rowh + 1; rowh = 0
    place.append((n, x, y)); spr[n] = [x, y, w, h]; x += w + 1; rowh = max(rowh, h)
out = Image.new('RGBA', (SW, y + rowh), (0, 0, 0, 0))
for n, px, py in place: out.paste(frames[n], (px, py))
out.save(os.path.join(HERE, 'hog261-sheet.png')); json.dump(spr, open(os.path.join(HERE, 'hog261-spr.json'), 'w'), separators=(',', ':'))
print(len(spr), 'frames', out.size)
