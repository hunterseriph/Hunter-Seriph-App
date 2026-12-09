"""Update 262: Jizzelle, Big Wad and Dribbles' frames for Arcade Overdrive, from the Grinding of Cumhead's chibi sheet
(tools/grinding/chibi246.py): every down/up/side frame (with the mouth-open ones), the same set the micro games already
use for Cumhead's chibi (chb_) and Shithead Laboozie's (chl_), plus a head icon.
Writes ao262-sheet.png and ao262-spr.json ({name: [x, y, w, h]}) next to this file."""
import os, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); GR = os.path.join(HERE, '..', '..', 'grinding')
sheet = Image.open(os.path.join(GR, 'gr246-sheet.png')).convert('RGBA'); grs = json.load(open(os.path.join(GR, 'gr246-spr.json')))
frames = {}
for pre in ('chjz', 'chbw', 'chdb'):
    for n, r in grs.items():
        if n.startswith(pre + '_'): frames[n] = sheet.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))
    d = frames[pre + '_d0']; frames[pre + '_icon'] = d.crop((0, 0, d.size[0], int(d.size[1] * 0.62)))
SW = 512; x = y = rowh = 0; spr = {}; place = []
for n in sorted(frames):
    im = frames[n]; w, h = im.size
    if x + w > SW: x = 0; y += rowh + 1; rowh = 0
    place.append((n, x, y)); spr[n] = [x, y, w, h]; x += w + 1; rowh = max(rowh, h)
out = Image.new('RGBA', (SW, y + rowh), (0, 0, 0, 0))
for n, px, py in place: out.paste(frames[n], (px, py))
out.save(os.path.join(HERE, 'ao262-sheet.png')); json.dump(spr, open(os.path.join(HERE, 'ao262-spr.json'), 'w'), separators=(',', ':'))
print(len(spr), 'frames', out.size)
