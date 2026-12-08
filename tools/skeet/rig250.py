"""Update 250: Skeet Fighter frames for Jizzelle, Big Wad and Dribbles. Their heads are their own chibi heads
(tools/cq/chibi243.py, side and front views); the bodies are posed on a little rig here (arms and legs as two-bone
limbs, gloves, boots) in their clothes, for every move the fighters have: sk_<k>_<anim><i>, plus hud_<k> portraits and
their shots (s_cork, s_spanner, s_gflame). Writes sk250-sheet.png and sk250-spr.json next to this file."""
import os, sys, json, math
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'cq'))
from chibi243 import Pix, hexc, shade, lite, jizzelle, bigwad, dribbles, OUT
OUTC = OUT
FW, FH = 64, 56  # every frame: feet at the bottom middle (32, 55)

def head_of(paint, W, H, view, neck):
    P = Pix(W, H); paint(P, view, 0); P.outline(); im = P.im
    return im.crop((0, 0, W, neck))

CHAR = {
    'jz': dict(paint=jizzelle, W=28, H=36, neck=21, hx=-1, sleeve='#1c161c', torso='#1c161c', trim='#c4121c', thigh='#d8aab2', shin='#1c161c', boot='#1c161c', sole='#c4121c', tw=10, skirt=1, legL=17),
    'bw': dict(paint=bigwad, W=32, H=40, neck=23, hx=-1, sleeve='#1c181e', torso='#1c181e', trim='#b0141e', thigh='#18161a', shin='#18161a', boot='#141014', sole='#3a2a2c', tw=13, tee='#e8e2d4', legL=17),
    'db': dict(paint=dribbles, W=26, H=34, neck=20, hx=-1, sleeve='#16121a', torso='#16121a', trim='#9aff2a', thigh='#16121a', shin='#16121a', boot='#16121a', sole='#9aff2a', tw=11, stripe='#9aff2a', legL=17),
}
GLV = (246, 242, 234, 255)

def ik(a, b, l1, l2, bend):
    """two-bone limb from a to target b; bend +1 bends the joint forward (+x), -1 back"""
    dx, dy = b[0] - a[0], b[1] - a[1]; d = math.hypot(dx, dy) or 0.001
    if d > l1 + l2: k = (l1 + l2) / d; b = (a[0] + dx * k, a[1] + dy * k); dx, dy, d = b[0] - a[0], b[1] - a[1], l1 + l2
    x = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = math.sqrt(max(0, l1 * l1 - x * x))
    mx, my = a[0] + dx * x / d, a[1] + dy * x / d; px, py = -dy / d, dx / d
    j1 = (mx + px * h * bend, my + py * h * bend); j2 = (mx - px * h * bend, my - py * h * bend)
    j = j1 if (j1[0] - mx) * bend >= (j2[0] - mx) * bend else j2
    return a, j, b

def line(dr, p, q, w, col): dr.line([p, q], fill=col, width=w); r = w / 2 - 0.5; dr.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=col); dr.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=col)

def frame(k, pose):
    C = CHAR[k]; im = Image.new('RGBA', (FW * 2, FH * 2), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    S = 2  # drawn at 2x, then the outline and shrink keep the pixels solid
    ox, oy = FW, FH * 2 - 2
    lean = math.radians(pose.get('lean', 0)); dy = pose.get('dy', 0)
    L = C['legL']; hip = (0, -L + dy); sh = (hip[0] + math.sin(lean) * 13, hip[1] - math.cos(lean) * 13)
    def T(p): return (ox + p[0] * S, oy + p[1] * S)
    def limb(a, tgt, l1, l2, bend, w, c1, c2=None, end=None, endr=0, stripe=None):
        a2, j, b = ik(a, tgt, l1, l2, bend)
        line(dr, T(a2), T(j), w * S, hexc(c1)); line(dr, T(j), T(b), w * S, hexc(c2 or c1))
        if stripe:
            for f in (0.35, 0.7): q = (a2[0] + (j[0] - a2[0]) * f, a2[1] + (j[1] - a2[1]) * f); dr.ellipse([T(q)[0] - w, T(q)[1] - w * 0.6, T(q)[0] + w, T(q)[1] + w * 0.6], fill=hexc(stripe))
        return b
    fF = pose.get('ff', (4, 0)); fB = pose.get('fb', (-4, 0)); hF = pose.get('hf', (6, 6)); hB = pose.get('hb', (3, 7))
    def foot(p): return (hip[0] + p[0], p[1] + min(0, dy) * 0 if False else p[1])
    def boot(b, back):
        col = hexc(C['boot']); x, y = T(b); dr.rounded_rectangle([x - 3 * S + 2, y - 2 * S, x + 4 * S + 2, y + 1 * S], radius=2, fill=col); dr.rectangle([x - 3 * S + 2, y + 0.5 * S, x + 4 * S + 2, y + 1.2 * S], fill=hexc(C['sole']))
    # back arm, back leg
    bA = (sh[0] - 2, sh[1] + 1); b = limb(bA, (bA[0] + hB[0], bA[1] + hB[1]), 6, 6, -1, 3, C['sleeve'], stripe=C.get('stripe')); x, y = T(b); dr.ellipse([x - 3 * S, y - 3 * S, x + 3 * S, y + 3 * S], fill=shade(GLV, 0.85))
    bl = limb((hip[0] - 1, hip[1]), (hip[0] + fB[0], fB[1] - 1), L / 2, L / 2, 1, 4, C['thigh'], C['shin']); boot(bl, 1)
    # the torso
    tw = C['tw']; cx, cy = (hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2
    poly = [(hip[0] - tw / 2 + 1, hip[1] + 1), (hip[0] + tw / 2 - 1, hip[1] + 1), (sh[0] + tw / 2, sh[1]), (sh[0] - tw / 2, sh[1])]
    dr.polygon([T(p) for p in poly], fill=hexc(C['torso']))
    if C.get('tee'): dr.polygon([T(p) for p in [(hip[0] + 1, hip[1]), (hip[0] + 4, hip[1]), (sh[0] + 4, sh[1] + 1), (sh[0] + 1, sh[1] + 1)]], fill=hexc(C['tee'])); dr.rectangle([T((hip[0] - tw / 2, hip[1] - 2))[0], T((0, hip[1] - 2))[1], T((hip[0] + tw / 2, 0))[0], T((0, hip[1] + 1))[1]], fill=hexc(C['trim']))
    if k == 'jz':
        dr.polygon([T(p) for p in [(hip[0] - 6, hip[1] - 2), (hip[0] + 6, hip[1] - 2), (hip[0] + 8, hip[1] + 4), (hip[0] - 8, hip[1] + 4)]], fill=hexc('#1c161c')); dr.line([T((hip[0] - 8, hip[1] + 4)), T((hip[0] + 8, hip[1] + 4))], fill=hexc('#c4121c'), width=S)
        for f in (0.3, 0.55, 0.8): q = (hip[0] + (sh[0] - hip[0]) * f + 2, hip[1] + (sh[1] - hip[1]) * f); dr.line([T((q[0] - 1, q[1] - 1)), T((q[0] + 1, q[1] + 1))], fill=hexc('#c4121c'), width=S)
    if k == 'db': q = (cx + 2.5, cy - 1); x, y = T(q); dr.ellipse([x - 3 * S, y - 3 * S, x + 3 * S, y + 3 * S], fill=hexc('#9aff2a')); dr.rectangle([x - S, y - S, x - S + 1, y], fill=hexc('#16121a')); dr.rectangle([x + S - 1, y - S, x + S, y], fill=hexc('#16121a'))
    # front leg
    fl = limb((hip[0] + 1, hip[1]), (hip[0] + fF[0], fF[1] - 1), L / 2, L / 2, 1, 4, C['thigh'], C['shin']); boot(fl, 0)
    # the head
    hd = head_of(C['paint'], C['W'], C['H'], 's', C['neck']); hd2 = hd.resize((hd.width * S, hd.height * S), Image.NEAREST)
    ha = pose.get('hrot', 0) + pose.get('lean', 0) * 0.4
    if ha: hd2 = hd2.rotate(-ha, resample=Image.NEAREST, expand=True)
    hx, hy = T((sh[0] + C['hx'], sh[1] + 2)); im.alpha_composite(hd2, (int(hx - hd2.width / 2), int(hy - hd2.height)))
    # front arm
    fA = (sh[0] + 1, sh[1] + 1); h = limb(fA, (fA[0] + hF[0], fA[1] + hF[1]), 6, 6, -1, 3, C['sleeve'], stripe=C.get('stripe')); x, y = T(h); dr.ellipse([x - 3.3 * S, y - 3.3 * S, x + 3.3 * S, y + 3.3 * S], fill=GLV)
    if pose.get('prop') == 'spanner': g = hexc('#c8ccd4'); dr.line([T((h[0], h[1])), T((h[0] + 7, h[1] - 9))], fill=g, width=2 * S); dr.ellipse([T((h[0] + 5, h[1] - 12))[0], T((h[0] + 5, h[1] - 12))[1], T((h[0] + 10, h[1] - 7))[0], T((h[0] + 10, h[1] - 7))[1]], outline=g, width=S + 1); dr.line([T((h[0] + 2, h[1] - 3)), T((h[0] + 5, h[1] - 7))], fill=hexc('#7dff3a'), width=S)
    if pose.get('prop') == 'chain': g = hexc('#c8ccd4'); pts = [T((h[0] + i * 3, h[1] + math.sin(i * 1.3) * 2)) for i in range(8)]; dr.line(pts, fill=g, width=S)
    if pose.get('prop') == 'flame':
        for i, (dx, r) in enumerate(((6, 3), (11, 4), (16, 3))): x, y = T((h[0] + dx, h[1] - 1)); dr.ellipse([x - r * S, y - r * S, x + r * S, y + r * S], fill=hexc('#5ad81a')); dr.ellipse([x - r * S / 2, y - r * S / 2, x + r * S / 2, y + r * S / 2], fill=hexc('#d8ff9a'))
    # shrink back to the game's pixels and outline
    sm = im.resize((FW, FH), Image.NEAREST); px = sm.load()
    for y in range(FH):
        for x in range(FW):
            if px[x, y][3] < 128: px[x, y] = (0, 0, 0, 0)
            else: px[x, y] = px[x, y][:3] + (255,)
    P = Pix(FW, FH); P.im = sm; P.p = sm.load(); P.outline(); sm = P.im
    if pose.get('rot'): sm = sm.rotate(pose['rot'], resample=Image.NEAREST, center=(FW / 2, FH - 6), expand=False)
    return sm

def poses(k):
    heavy = k == 'bw'; fast = k == 'db'
    G = dict(hf=(6, 4), hb=(4, 6)); A = {}
    A['idle'] = [dict(G, dy=d) for d in (0, 1, 1, 0)]
    A['walk'] = [dict(G, ff=(6 * math.sin(i / 8 * 6.283), -2 * max(0, math.sin(i / 8 * 6.283))), fb=(-6 * math.sin(i / 8 * 6.283), -2 * max(0, -math.sin(i / 8 * 6.283))), dy=abs(math.sin(i / 8 * 6.283)) * -1 + 1, hf=(4 - 3 * math.sin(i / 8 * 6.283), 6), hb=(2 + 3 * math.sin(i / 8 * 6.283), 7)) for i in range(8)]
    A['run'] = [dict(lean=12, ff=(9 * math.sin(i / 6 * 6.283), -4 * max(0, math.sin(i / 6 * 6.283))), fb=(-9 * math.sin(i / 6 * 6.283), -4 * max(0, -math.sin(i / 6 * 6.283))), hf=(5 - 6 * math.sin(i / 6 * 6.283), 4), hb=(3 + 6 * math.sin(i / 6 * 6.283), 4), dy=-1) for i in range(6)]
    pr = 'spanner' if heavy else None
    A['jab'] = [dict(G, hf=(5, 4), prop=pr), dict(G, hf=(13, 1), lean=4, prop=pr), dict(G, hf=(9, 3), prop=pr)]
    A['cross'] = [dict(G, hb=(2, 4), lean=-3), dict(G, hb=(14, 0), hf=(2, 7), lean=10), dict(G, hb=(9, 2), lean=5)]
    kick = dict(lean=-8, hf=(3, 2), hb=(-3, 4))
    A['kick'] = [dict(kick, ff=(6, -5)), dict(kick, ff=(15, -12), lean=-12), dict(kick, ff=(9, -6))]
    A['rh'] = [dict(kick, ff=(8, -10), lean=-12), dict(kick, ff=(15, -19), lean=-18), dict(kick, ff=(10, -12), lean=-12)]
    A['upper'] = [dict(G, dy=3, hf=(3, 9), lean=6), dict(dy=-2, hf=(7, -10), hb=(0, 6), lean=-4, ff=(3, -2)), dict(dy=-3, hf=(5, -15), hb=(-2, 5), lean=-6, ff=(3, -3))]
    A['sweep'] = [dict(dy=6, ff=(6, 0), fb=(-5, 0), hf=(4, 8), hb=(-4, 10), lean=10), dict(dy=7, ff=(17, 0), fb=(-5, 0), hf=(-2, 10), hb=(-6, 11), lean=18), dict(dy=6, ff=(12, 0), fb=(-5, 0), hf=(2, 9), hb=(-5, 10), lean=12)]
    A['crouch'] = [dict(G, dy=6, ff=(5, 0), fb=(-5, 0), lean=8)]
    A['cjab'] = [dict(dy=6, ff=(5, 0), fb=(-5, 0), lean=10, hf=(13, 2), hb=(3, 6), prop=pr)]
    A['block'] = [dict(hf=(5, -3), hb=(4, -1), lean=-4)]
    A['cblock'] = [dict(dy=6, ff=(5, 0), fb=(-5, 0), hf=(5, -3), hb=(4, -1))]
    A['jump'] = [dict(G, dy=2, ff=(4, 0), fb=(-4, 0)), dict(hf=(4, -6), hb=(-2, -4), ff=(4, -5), fb=(-3, -3)), dict(hf=(6, 2), hb=(2, 4), ff=(5, -6), fb=(-2, -5))]
    A['jkick'] = [dict(hf=(2, 2), hb=(-4, 3), ff=(15, -7), fb=(-3, -6), lean=-10)]
    A['jpunch'] = [dict(hf=(13, 4), hb=(2, 5), ff=(4, -6), fb=(-3, -5), lean=8, prop=pr)]
    A['hurt'] = [dict(lean=-14, hf=(-2, 7), hb=(-5, 6), hrot=-8), dict(lean=-20, hf=(-4, 6), hb=(-6, 5), hrot=-12, dy=1)]
    A['fall'] = [dict(lean=-10, hf=(-6, -4), hb=(-8, -2), ff=(8, -6), fb=(4, -4), rot=55)]
    A['lie'] = [dict(G, rot=88, ff=(4, 0), fb=(-4, 0))]
    A['getup'] = [dict(dy=6, ff=(5, 0), fb=(-5, 0), hf=(6, 10), hb=(2, 9), lean=20)]
    A['grab'] = [dict(hf=(12, 3), hb=(11, 5), lean=8)]
    A['knee'] = [dict(hf=(11, 4), hb=(10, 6), lean=6, ff=(6, -3)), dict(hf=(10, 5), hb=(9, 7), lean=12, ff=(9, -10))]
    A['throw'] = [dict(hf=(-4, -10), hb=(-6, -8), lean=-18, ff=(6, 0)), dict(hf=(12, -8), hb=(10, -6), lean=14, ff=(8, 0), fb=(-7, 0))]
    fp = 'flame' if fast else 'chain' if k == 'jz' else 'spanner'
    A['fire'] = [dict(G, hb=(2, 3), lean=-4), dict(hf=(14, 1), hb=(10, 3), lean=10, prop=fp), dict(hf=(11, 2), hb=(7, 4), lean=6)]
    A['rise'] = [dict(dy=-4, hf=(8, -12), hb=(0, 4), ff=(4, -4), lean=-6, prop=pr), dict(dy=-6, hf=(4, -16), hb=(-2, 2), ff=(2, -6), fb=(-2, -3), lean=-10, prop=pr)]
    A['dash'] = [dict(lean=26, hf=(12, 2), hb=(-6, 4), ff=(8, -2), fb=(-10, -2), prop='flame' if fast else pr)]
    A['pound'] = [dict(dy=-3, hf=(4, -10), hb=(-2, -8), ff=(4, -4), fb=(-4, -3)), dict(dy=6, hf=(8, 12), hb=(-3, 11), ff=(6, 0), fb=(-6, 0), lean=16)]
    A['super'] = [dict(hf=(8, -12), hb=(-6, -12), ff=(6, 0), fb=(-6, 0), lean=-6)]
    A['win'] = [dict(hf=(3, -14), hb=(3, 6), dy=0), dict(hf=(4, -15), hb=(3, 5), dy=1)]
    A['dizzy'] = [dict(G, lean=-8, hrot=10, hf=(2, 9), hb=(-2, 9)), dict(G, lean=8, hrot=-10, hf=(4, 9), hb=(0, 9))]
    return A

if __name__ == '__main__':
    frames = {}
    for k, C in CHAR.items():
        for an, L in poses(k).items():
            for i, p in enumerate(L): frames['sk_%s_%s%d' % (k, an, i)] = frame(k, p)
        # the HUD face: the front head in a 26x26 box
        P = Pix(C['W'], C['H']); C['paint'](P, 'd', 0); P.outline(); hd = P.im.crop((0, 0, C['W'], C['neck'] + 2))
        hud = Image.new('RGBA', (26, 26), (0, 0, 0, 0)); hud.alpha_composite(hd.crop((max(0, (hd.width - 26) // 2), max(0, hd.height - 26), max(0, (hd.width - 26) // 2) + min(26, hd.width), hd.height)), (max(0, (26 - hd.width) // 2), max(0, 26 - hd.height))); frames['hud_' + k] = hud
    ss = Image.open(os.path.join(HERE, '..', 'survivors', 'ss246-sheet.png')).convert('RGBA'); sj = json.load(open(os.path.join(HERE, '..', 'survivors', 'ss246-spr.json')))
    for src, dst in (('sv_cork', 's_cork'), ('sv_spanner', 's_spanner'), ('sv_gflame', 's_gflame')): r = sj[src]; frames[dst] = ss.crop((r[0], r[1], r[0] + r[2], r[1] + r[3]))
    SW = 1024; x = y = rowh = 0; spr = {}
    for n in sorted(frames):
        im = frames[n]
        if x + im.width > SW: x = 0; y += rowh + 1; rowh = 0
        spr[n] = [x, y, im.width, im.height]; x += im.width + 1; rowh = max(rowh, im.height)
    sheet = Image.new('RGBA', (SW, y + rowh))
    for n, r in spr.items(): sheet.paste(frames[n], (r[0], r[1]))
    sheet.save(os.path.join(HERE, 'sk250-sheet.png'), optimize=True); json.dump(spr, open(os.path.join(HERE, 'sk250-spr.json'), 'w'), separators=(',', ':'))
    if len(sys.argv) > 1:
        keys = [n for n in sorted(frames) if n.startswith('sk_')]
        cols = 16; prev = Image.new('RGBA', (cols * FW * 2, ((len(keys) + cols - 1) // cols) * FH * 2), (58, 48, 54, 255))
        for i, n in enumerate(keys): im = frames[n].resize((FW * 2, FH * 2), Image.NEAREST); prev.paste(im, ((i % cols) * FW * 2, (i // cols) * FH * 2), im)
        prev.save(sys.argv[1])
    print('ok', len(spr), sheet.size)
