"""Update 263: Jizzelle, Big Wad and Dribbles' frames for their cameo in Cumstein 3D, from the Grinding of Cumhead's chibi
sheet (tools/grinding/chibi246.py): the front-on walk and the mouth-open throw, drawn as billboards in the castle.
Writes c3263-sheet.png and c3263-spr.json ({name: [x, y, w, h]}) next to this file."""
import os, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); GR = os.path.join(HERE, '..', '..', 'grinding')
sheet = Image.open(os.path.join(GR, 'gr246-sheet.png')).convert('RGBA'); grs = json.load(open(os.path.join(GR, 'gr246-spr.json')))
frames = {}
for pre in ('chjz', 'chbw', 'chdb'):
    for k in ('d0', 'd1', 'd2', 'd3', 'd0_o'):
        r = grs[pre + '_' + k]; frames[pre + '_' + k] = sheet.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))
SW = 256; x = y = rowh = 0; spr = {}; place = []
for n in sorted(frames):
    im = frames[n]; w, h = im.size
    if x + w + 2 > SW: x = 0; y += rowh + 2; rowh = 0
    place.append((n, x + 1, y + 1)); spr[n] = [x + 1, y + 1, w, h]; x += w + 2; rowh = max(rowh, h)
out = Image.new('RGBA', (SW, 128), (0, 0, 0, 0))
for n, px, py in place: out.paste(frames[n], (px, py))
out.save(os.path.join(HERE, 'c3263-sheet.png')); json.dump(spr, open(os.path.join(HERE, 'c3263-spr.json'), 'w'), separators=(',', ':'))
print(len(spr), 'frames', out.size, y + rowh)
