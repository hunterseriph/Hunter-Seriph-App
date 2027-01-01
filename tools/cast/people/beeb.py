"""Uncle Beeb as he really looks: bald with a creased brow, a full brown beard, a big black headset with a green ring, a black T-shirt
with his tavern's raven on it. From the two pictures he was sent in (1 January 2027). The Viking in trades.py is the old one."""
from clothes import *
from heads import *
from raven import raven, shirt
from PIL import ImageFont
import os
SK = '#e2a48c'; BR = '#583c2c'; RED = '#84502f'; ASH = '#8f7b69'
def headset(h, col='#1b1b20', ring='#46d812', part='phones'):
    """a big gaming headset: a wide padded band over the crown, a steel slider, a fat cup each side with a ring that glows
    and the short level line across the middle of it"""
    M = h.M; P = h.P; k = h.hk; c = P(0, .345, -.030); f = h.face_; o_ = dict(bone='head', twin=True, inside=0, slot=0)
    b = M.part(part, kind='leather', wv='grain', rough=.42, coat=.35, tris=1500, res=.0092, scale=1., cav=.3, lod=.7, **o_); b.col(col, tone(col, -.35))
    Q = []
    for t in np.linspace(0, 1.48, 12):
        d = V(math.sin(t), math.cos(t), -.03); g, n = hit(f, c + d * 1.2, -nrm(d), 1.4); Q.append(g + nrm(n) * (.020 + .016 * (t / 1.48) ** 2) * k)
    Q = curve(Q, 30)
    for x, y in zip(Q, Q[1:]): b.limb(x, y, .030 * k, .030 * k, (1.55, .62), side=nrm((x + y) / 2 - c), k=.010)
    # the strip of harder plastic along the top of the pad
    for x, y in zip(Q[:-5], Q[1:-4]): u = nrm((x + y) / 2 - c) * .0145 * k; b.limb(x + u, y + u, .0185 * k, .0185 * k, (1.7, .45), side=u, k=.004, kc=.003, col=('#2c2c34', '#15151a'), n=Z5)
    cu = P(.248, .268, -.030)
    with b:
        b.limb(Q[-1] + V(.004, .02, 0), cu + V(.012, .075, 0) * k, .020 * k, .017 * k, (1.5, .55), side=(1, 0, 0), k=.006, kc=.003, col=('#8e939c', '#4a4d55'), n=Z5)
        b.ball(cu + V(-.020, -.004, 0) * k, V(.040, .118, .100) * k, k=.010); b.cyl(cu - V(.012, 0, 0) * k, cu + V(.048, 0, 0) * k, .108 * k, .090 * k, rd=.018 * k, flat=(1., 1.14), side=(0, 1, 0), k=.008)
        b.ring(cu + V(.030, 0, 0) * k, .092 * k, .0085 * k, axis=(1, 0, 0), k=.004, kc=.003, col=('#3a3a44', '#1c1c22'), n=Z5)
        for i in range(3): a = math.radians(24 + 20 * i); b.cut('limb', cu + V(.030, math.cos(a) * .104, math.sin(a) * .094) * k, cu + V(.030, math.cos(a + .2) * .104 - .05, math.sin(a + .2) * .094) * k, .0045 * k, .0035 * k, k=.003, kc=.004, col='#08080a')
    l_ = M.part(part + 'g', kind='glow', glow=1.5, rough=.3, tris=260, res=.0062, solo=True, scale=.7, lod=.8, cav=.1, **o_); l_.col(ring, tone(ring, -.1), g=1.); l_.ring(cu + V(.0510, 0, 0) * k, .058 * k, .0082 * k, axis=(1, 0, 0), k=.002)
    d_ = M.part(part + 'b', kind='glow', glow=1.7, rough=.3, tris=90, res=.0050, solo=True, scale=.9, lod=1., cav=0, pc2=0, norags=False, **o_); d_.col(ring, tone(ring, .1), g=1.); d_.box(cu + V(.0530, 0, 0) * k, V(.0070, .0088, .0300) * k, rd=.0035 * k)
    # the little mic on its arm, turned up out of the way
    return b
def brow_lines(h):
    """the deep folds over the nose and across the forehead: the first thing you see of him"""
    p = h.face_; P = h.P; k = h.hk; d = blend(h.skin, '#7a2e22', .34); p.det = True; o = dict(k=.013, kc=.010, col=d); at = lambda x, y, u=.0: (lambda q, g: q + g * u)(*h.on(p, x, y))
    with p:
        p.cut('chain', [at(.016, .372, .001), at(.021, .402, .002), at(.030, .432, .004)], [.0040, .0062, .0015], n=9, **o)
        for i, (y, a, w) in enumerate(((.440, .010, 1.), (.478, .016, .85))): p.cut('chain', [at(0, y - a * 1.5, .003), at(.045, y - a * .1, .003), at(.092, y + a * .5, .003), at(.132, y - a * .3, .004)], [.0068 * w, .0072 * w, .0056 * w, .001], n=12, **o)
    p.det = False
    with p:
        p.ball(at(.040, .458, -.014), V(.040, .011, .017) * k, rot(0, 0, 14), k=.020); p.ball(at(.046, .416, -.012), V(.036, .013, .018) * k, rot(0, 0, 12), k=.022); p.ball(at(.0065, .392, -.010), V(.008, .026, .012) * k, k=.010)
def make():
    h = Human('beeb', skin=SK, hs=1.95, fat=.34, arm=1.34, sh=.452, hip=.206)
    f = h.face(w=1.03, long=1.04, jaw=1.16, chin=1.05, cheek=1.06, brow=1.5, eye=(.095, .290, .0565), op=(21, 20), roll=6.5, lashc='#4a3024', iris='#587482', nose=(1.12, 1.25, -.1), nosew=1.28, lips=(.75, 1.05), lipc='#c9766c', smile=.05, blush=.75, age=.55, bags=.42, ear=0, neck=1.34)
    f.o.update(rough=.44, coat=.14); P = h.P; k = h.hk
    with f:
        # shaved to the skin, with the shadow of where it would grow, running down into the beard
        f.paint('ball', P(.205, .330, -.060), V(.085, .115, .150) * k, col=blend(SK, '#5a4438', .50), w=.50, kc=.060); f.paint('ball', P(.10, .215, -.245), V(.15, .12, .09) * k, col=blend(SK, '#5a4438', .50), w=.42, kc=.06)
        f.paint('ball', P(.190, .215, .030), V(.050, .075, .060) * k, col=blend(SK, BR, .55), w=.62, kc=.040)
    f.paint('ball', P(0, .215, .285), V(.042, .040, .04) * k, col=blend(SK, '#d84a3a', .45), w=.45, kc=.025)
    brow_lines(h); h.brows('#5c4032', w=1.0, arch=-.10, ang=.66, y=-.014, long=1.10)
    # the beard: dark ash at the sides, warm in the middle, going wispy at the ends
    b = beard(h, BR, L=.075, rows=9, lk=.0285, thick=.038, w=1.03, tris=3400, tache=False, twin=False, pc2=.10)
    with b:
        moustache(h, b, '#644737', 1.02, r=.0165, droop=.010, full=.95)
    R = np.random.RandomState(12); F_ = h.face_
    with b:
        for i in range(15):
            x = .008 + .0100 * i + R.uniform(-.004, .004); q, g = h.on(F_, min(x, .135), .052 + .10 * max(0, x - .05)); 
            if q is None: continue
            ln = (.176 - .50 * max(0, x - .06)) * R.uniform(.80, 1.10); u = nrm(V(g[0] * .8, .1, 1)); a = q + g * .012; m = a + V(x * .02, -ln * .52, .020 + R.uniform(-.004, .010)); e = a + V(-x * .12 + R.uniform(-.016, .016), -ln, .006 + R.uniform(-.010, .016)); c_ = blend(BR, (RED, ASH, RED, BR, RED)[i % 5], R.uniform(.15, .55))
            b.lock([a, m, e], [.022 * k, .020 * k, .0030], up=lambda q_, u=u: u, flat=(1.15, .6), n=10, lines=2.8, bone='jaw', k=.010, kc=.010, col=(c_, tone(c_, -.28)))
    headset(h)
    # a black T-shirt, washed a hundred times, over a big chest and a landlord's belly
    import clothes; M0 = clothes.TOPM; clothes.TOPM = {n: (c, V(r) * V(*w)) for (n, (c, r)), w in zip(M0.items(), ((1.10, 1, 1.06), (1.17, 1, 1.08), (1.23, 1.02, 1.12)) if list(M0)[0] == 'hips' else ((1.23, 1.02, 1.12), (1.17, 1, 1.08), (1.10, 1, 1.06)))}
    t = top(h, '#1d1c21', sleeve=.43, hem=1.08, loose=1.25, belly=.18, neck='crew', wv='cotton', twin=False, fold=.80, r=.95, tris=4600); z = hit(t, V(0, 1.74, .9), -Zf, 1.1)[0]; t.decal(shirt(768), V(0, 1.690, z[2]), None, .60, .60, .24, wear=.08)
    zb = hit(t, V(0, 1.84, -.9), Zf, 1.1)[0]; t.decal(back(768), V(0, 1.725, zb[2]), np.diag([-1., 1., -1.]), .66, .66, .24, wear=.08)
    clothes.TOPM = M0
    h.arms(frm=.36, r=1.13); h.hands(); trousers(h, '#23262f', wv='denim', fit=1.22, part='legs', stitch='#4a4e5a')
    shoes(h, '#17161a', '#0c0b0e', 'boot', lace='#4a4650', big=1.16); return h
def back(n=768):
    """the back of his shirt, which is what you look at when you play as him: the raven big, and BEEB over it"""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = ImageFont.truetype(os.environ.get('ANTON', '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'), int(n * .245)); d.text((n / 2, n * .145), 'BEEB', font=f, fill='#cdb9a8', anchor='mm'); im.alpha_composite(raven(int(n * .74), '#a8443c', '#3a1614', '#cdb9a8'), (int(n * .14), int(n * .27))); return im
