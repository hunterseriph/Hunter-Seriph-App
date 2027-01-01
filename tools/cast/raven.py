"""The raven of Uncle Beeb's Tavern: on his T-shirt, on the banners, on the sign. Drawn here from nothing but curves."""
import math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__))
def spl(P, n=10, closed=True):
    """a smooth line through the points"""
    P = np.array(P, float); m = len(P); O = []
    for i in range(m if closed else m - 1):
        a, b, c, d = (P[(i + k) % m] if closed else P[min(max(i + k, 0), m - 1)] for k in (-1, 0, 1, 2))
        for j in range(n): t = j / n; O.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not closed: O.append(P[-1])
    return np.array(O)
BODY = [(.875, .238), (.835, .196), (.775, .172), (.735, .150), (.675, .122), (.605, .124), (.548, .158), (.512, .215), (.470, .290), (.405, .380), (.335, .475), (.262, .580), (.190, .690), (.120, .805), (.062, .930), (.085, .962), (.150, .925), (.205, .868), (.262, .808), (.318, .762), (.372, .752), (.440, .748), (.515, .700), (.580, .628), (.625, .540), (.645, .450), (.652, .372), (.672, .318), (.705, .285), (.752, .276), (.812, .266)]
def raven(n=1024, ink='#0a080c', line='#4a3f52', eye='#c9a8ff', legs=True):
    """the whole bird on nothing, looking right"""
    S = n * 2; im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im); T = lambda P: [(float(x) * S, float(y) * S) for x, y in P]; w = lambda k: max(1, int(k * S))
    if legs:
        for x0, x1 in ((.405, .432), (.475, .505)):
            d.line(T([(x0, .735), (x1, .845), (x1 - .004, .915)]), fill=ink, width=w(.020), joint='curve')
            for a, b in ((.075, .925), (.052, .945), (-.050, .935)): d.line(T([(x1 - .004, .912), (x1 + a * .6, .915), (x1 + a, b)]), fill=ink, width=w(.013), joint='curve')
    d.polygon(T(spl(BODY)), fill=ink)
    # the ragged feathers of the throat and the breast
    for x, y, a, l in ((.655, .345, 62, .050), (.660, .385, 70, .055), (.655, .430, 76, .052), (.645, .480, 84, .050), (.630, .530, 92, .050), (.605, .585, 102, .048), (.570, .640, 112, .046), (.525, .692, 122, .044), (.470, .735, 128, .040), (.690, .302, 50, .040)):
        t = math.radians(a); u = np.array((math.cos(t), math.sin(t))); s = np.array((-u[1], u[0])) * .016; c = np.array((x, y)) - u * .02; d.polygon(T([c + s, c + u * l, c - s]), fill=ink)
    # the wing: three rows of long feathers, each with its own edge of light
    for row, (k, l, n_, wd) in enumerate(((.0, .46, 8, .030), (.055, .33, 7, .030), (.10, .20, 6, .030))):
        for i in range(n_):
            t = i / (n_ - 1); a = np.array((.505 - .012 * row, .285 + .035 * row)) + np.array((.085, .255)) * t * (1 - .15 * row); ang = math.radians(124 + 5 * row - 13 * t); u = np.array((math.cos(ang), math.sin(ang))); s = np.array((-u[1], u[0])); L = l * (1 - .50 * t); F = [a + s * wd * .4, a + u * L * .55 + s * wd * .62, a + u * L * .92 + s * wd * .25, a + u * L, a + u * L * .85 - s * wd * .45, a + u * L * .45 - s * wd * .55, a - s * wd * .4]; d.polygon(T(spl(F, 6)), fill=ink); d.line(T(spl([a + s * wd * .4, a + u * L * .55 + s * wd * .62, a + u * L * .92 + s * wd * .25, a + u * L], 8, False)), fill=line, width=w(.0042), joint='curve')
            d.line(T([a + u * L * .15, a + u * L * .86]), fill=line, width=w(.0022))
    for a, b, c in (((.600, .180), (.560, .235), (.520, .300)), ((.630, .215), (.598, .275), (.560, .335)), ((.655, .250), (.630, .315), (.598, .375))): d.line(T(spl([a, b, c], 8, False)), fill=line, width=w(.0035), joint='curve')
    d.line(T(spl([(.868, .240), (.812, .226), (.752, .222), (.715, .232)], 8, False)), fill=line, width=w(.0055), joint='curve'); d.line(T(spl([(.835, .198), (.780, .178), (.740, .172)], 8, False)), fill=line, width=w(.0035), joint='curve')
    e = (.682, .188); d.ellipse([(e[0] - .0165) * S, (e[1] - .0165) * S, (e[0] + .0165) * S, (e[1] + .0165) * S], fill=line); d.ellipse([(e[0] - .0115) * S, (e[1] - .0115) * S, (e[0] + .0115) * S, (e[1] + .0115) * S], fill=eye); d.ellipse([(e[0] - .005) * S, (e[1] - .005) * S, (e[0] + .005) * S, (e[1] + .005) * S], fill=ink)
    return im.resize((n, n), Image.LANCZOS)
def font(s): return ImageFont.truetype(os.environ.get('PIRATA', os.path.join(HERE, 'art', 'pirata.ttf')), s)
def arc_text(im, t, c, r, mid, size, col, inside=False, gap=1.0):
    """words bent round a circle. mid: the angle of their middle, 0 up, clockwise"""
    f = font(size); ws = [f.getlength(ch) * gap for ch in t]; tot = sum(ws); a = mid - (1 if not inside else -1) * math.degrees(tot / r) / 2
    for ch, w in zip(t, ws):
        st = math.degrees(w / r) * (1 if not inside else -1); m = math.radians(a + st / 2); g = Image.new('RGBA', (size * 2, size * 2), (0, 0, 0, 0)); ImageDraw.Draw(g).text((size, size), ch, font=f, fill=col, anchor='mm'); g = g.rotate(-math.degrees(m) + (180 if inside else 0), Image.BICUBIC); im.alpha_composite(g, (int(c[0] + math.sin(m) * r - size), int(c[1] - math.cos(m) * r - size))); a += st
def tankard(n, col, dark, foam='#e8dcc8'):
    """a pewter mug running over"""
    im = Image.new('RGBA', (n * 2, n * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(im); S = n * 2; R = lambda *a: [x * S for x in a]
    d.arc(R(.60, .38, .92, .80), -100, 100, fill=dark, width=int(.060 * S)); d.arc(R(.612, .392, .908, .788), -96, 96, fill=col, width=int(.034 * S)); d.polygon(R(.20, .30, .70, .30, .745, .92, .155, .92), fill=dark); d.polygon(R(.222, .31, .678, .31, .718, .90, .182, .90), fill=col)
    for y in (.40, .80): d.rectangle(R(.17 if y > .6 else .20, y, .73 if y > .6 else .70, y + .045), fill=dark)
    for x in (.30, .45, .60): d.line(R(x, .46, x + (x - .45) * .10, .79), fill=dark, width=int(.012 * S))
    for x, y, r in ((.24, .30, .065), (.34, .255, .085), (.46, .235, .095), (.58, .26, .085), (.67, .305, .062), (.30, .33, .05), (.52, .33, .05)): d.ellipse(R(x - r, y - r, x + r, y + r), fill=foam)
    d.rounded_rectangle(R(.262, .30, .330, .56), int(.034 * S), fill=foam); d.rounded_rectangle(R(.545, .30, .602, .47), int(.028 * S), fill=foam); return im.resize((n, n), Image.LANCZOS)
def shirt(n=1024, red='#9a423c', bone='#cdb9a8'):
    """what is on the front of his T-shirt: the raven on a full mug in a faded red ring, and the name of the pub"""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = (n / 2, n * .52); k = n / 1024
    for r, w in ((392, 20), (360, 5), (276, 4)): d.ellipse([c[0] - r * k, c[1] - r * k, c[0] + r * k, c[1] + r * k], outline=red, width=int(w * k))
    for i in range(40):
        a = 2 * math.pi * i / 40; r0 = 392 * k; l = (58 if i % 4 == 0 else 30) * k; s = .030; d.polygon([(c[0] + math.sin(a - s) * r0, c[1] - math.cos(a - s) * r0), (c[0] + math.sin(a) * (r0 + l), c[1] - math.cos(a) * (r0 + l)), (c[0] + math.sin(a + s) * r0, c[1] - math.cos(a + s) * r0)], fill=red)
    arc_text(im, "UNCLE BEEB'S", c, 316 * k, 0, int(92 * k), bone, gap=1.06); arc_text(im, 'TAVERN', c, 318 * k, 180, int(92 * k), bone, True, gap=1.12)
    for a in (-90, 90): m = math.radians(a); x, y = c[0] + math.sin(m) * 318 * k, c[1] - math.cos(m) * 318 * k; d.polygon([(x, y - 30 * k), (x + 13 * k, y), (x, y + 30 * k), (x - 13 * k, y)], fill=red)
    im.alpha_composite(tankard(int(250 * k), red, '#3a1412', bone), (int(c[0] - 118 * k), int(c[1] + 8 * k))); im.alpha_composite(raven(int(390 * k), bone, '#3a2420', '#9a423c'), (int(c[0] - 205 * k), int(c[1] - 268 * k)))
    # washed a hundred times
    R = np.random.RandomState(3); g = Image.fromarray(np.uint8(R.rand(n // 5, n // 5) * 255)).resize((n, n), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1)); a = np.asarray(im).copy(); m = np.clip((np.asarray(g).astype(float) - 60) / 90, .55, 1); a[..., 3] = (a[..., 3] * m).astype(np.uint8); return Image.fromarray(a)
if __name__ == '__main__':
    O = Image.new('RGBA', (1560, 540), '#1a191d'); O.alpha_composite(raven(520, '#cdb9a8', '#3a2420', '#9a423c'), (10, 10)); O.alpha_composite(tankard(480, '#8a8a96', '#2a2a32'), (530, 20)); O.alpha_composite(shirt(520), (1030, 10)); O.convert('RGB').save('raven.png')
