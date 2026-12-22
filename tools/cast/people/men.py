"""Nattyboro, Judgement, Stacked Fate, Master Bates and Jessiah."""
from clothes import *
from heads import *
from women import robe, band_
def fangs(h, up=True, l=.034, x=.030):
    p = h.M.part('fangs', kind='plain', rough=.2, coat=.6, tris=60, res=.0045, bone='head' if up else 'jaw', twin=True, inside=0, solo=True, slot=0, lod=.3, scale=.6); p.col('#f6f0e2'); m = h.mouth; a = m + V(x, .008 if up else -.006, .000); p.limb(a, a + V(0, -l if up else l, .010), .0066, .0014); return p
def natty():
    h = Human('natty', skin='#d9d6dc', hs=1.75, sh=.37); h.face(eye=(.098, .288, .064), op=(26, 20), roll=6, iris='#e01018', nose=(1.05, 1.1, .2), nosew=.85, jaw=.90, chin=1.0, cheek=.88, smile=.5, lipc='#8a3a48', blush=0, bags=.7, brow=.8, lidc='#a08aa0', elf=.8, long=1.03); h.brows('#0e0c12', w=1.05, arch=1.1, ang=.6); fangs(h); C1 = '#121018'
    p = cap(h, C1, front=.515, back=.14, side=.24, thick=.018, tris=2200); k = h.hk; S_ = p.S
    p.lock([h.P(0, .455, .232), h.P(0, .505, .205), h.P(0, .580, .080)], [.006, .030, .040], up=S_.up, flat=(1.2, .5), n=7, lines=3, bone='head')
    with p:
        for i in range(8): az = 6 + i * 11.5; fr = 1 - i / 8; a = S_(az, 44 - i * 3.5, 1.02); p.lock([a, S_(az * 1.05, 66, 1.12 + .03 * fr), S_(az * 1.5 + 20, 74, 1.13), S_(120 + az * .4, 40, 1.11), S_(150 + az * .15, 4, 1.09)], [.018, .036, .038, .036, .012], up=S_.up, flat=(1.25, .55), n=17, lines=3.2, bone='head', col=(tone(C1, .06 + .02 * (i % 3)), tone(C1, -.3)))
        for i in range(4): az = 88 + i * 20; p.lock([S_(az, 34, 1.08), S_(az + 8, 6, 1.10), S_(az + 14, -22, 1.07)], [.030, .034, .008], up=S_.up, flat=(1.2, .6), n=8, lines=3, bone='head')
    ears_out(h, p)
    top(h, '#f4f1ee', sleeve=0., neck='open', tuck=True, part='shirt', slot=0, fold=.4); jacket(h, '#17151c', open_=.135, open2=.10, hem=1.10, lapcol='#0c0a10', collar='lapel', buttons=2, bcol='#8a1018', pockets=False, wv='twill'); jabot(h); h.hands(col='#d9d6dc', nails='#2a1a24'); trousers(h, '#131118', wv='twill'); belt(h, '#0c0a0e', '#c8ccd4'); cape(h, '#8a0c18', L_=1.92, w=.42, collar=.24); shoes(h, '#101014', '#08080a', 'smart', lace=None); return h
def jabot(h, col='#f6f3ee', gem='#c8101c'):
    """ruffles at the throat with a red stone"""
    p = h.M.part('jabot', kind='cloth', wv='cotton', rough=.8, sheen=.4, tris=2000, res=.0088, bone='chest', twin=True, cav=.5, inside=0, slot=0, scale=1.); p.col(col, tone(col, -.18)); z = .235; f_ = lambda y: hit(h.top_, V(0, y, .8), -Zf, .9)[0][2]
    for i, (y, w) in enumerate(((1.950, .098), (2.015, .100), (2.080, .094), (2.145, .080), (2.200, .062))): z0 = f_(y - .03); [p.limb(V(.13 * w * j, y, z0 + .006 + .005 * i), V(math.sin(math.radians(13 * j)) * w * 1.10, y - .092 * math.cos(math.radians(13 * j)) + .006 * (j % 2), z0 + .020 + .005 * i - .003 * j * j - .012 * (j % 2)), .0135, .0245, (1., .9), side=(0, 0, 1), k=.004) for j in (range(4) if p.o['twin'] else range(-3, 4))]
    p.ring(V(0, 2.215, -.03), .120, .022, axis=nrm(V(0, 1, .30)), bone='neck', k=.012); g = h.M.part('gem', kind='eye', rough=.08, coat=1., tris=120, res=.0075, bone='chest', inside=0, solo=True, slot=0, scale=.7, lod=.4, twin=True); g.col(gem, tone(gem, -.4)); g.ball(hit(p, V(0, 2.185, .8), -Zf, .9)[0] + V(0, 0, .006), (.022, .027, .014)); return p
def halo(h, col='#ffd84a'):
    p = h.M.part('halo', kind='glow', rough=.3, glow=2.2, tris=420, res=.0100, bone='head', twin=True, inside=0, solo=True, slot=0, lod=.8, scale=.6); p.col(col, tone(col, .3), g=1.); p.ring(h.P(0, .800, -.03), .205, .020, axis=nrm(V(0, 1, .18)), k=.001); return p
def judge():
    h = Human('judge', skin='#7a4a2e', hs=1.8); h.face(eye=(.098, .288, .064), op=(26, 22), iris='#4a2c14', white='#efe8dc', nose=(1., 1.15, 0), nosew=1.35, lips=(1.1, 1.3), lipc='#6a3a30', smile=.4, jaw=1.02, brow=.8); h.brows('#1a120e', w=1.2, arch=.3); beard(h, '#1c1410', L=.06, rows=6, lk=.026, thick=.018); W_ = '#f2f0ee'
    p = h.M.part('hood', kind='cloth', wv='cotton', rough=.75, sheen=.5, tris=1700, res=.0105, bone='head', twin=True, cav=.3, inside=.02, slot=0, k=.03); p.col(W_, '#d8d6e0', [1, 0]); p.noise('folds', 12, .004, False, ax=(.8, .5, .3), w=2.); S_ = Scalp(h); t = .030; p.ball(S_.c, S_.r + V(t, t, t), k=.05); p.ball(h.P(0, .41, .058), V(.165 + t, .148 + t, .150 + t), k=.08); p.cut('ball', h.P(0, .14, .30), V(.245, .325, .30), k=.03, kc=.02, col='#b8b0d0'); p.cut('box', h.P(0, .20 - .5, 0), V(.8, .5, .8), rot(14), rd=.002, k=.02, kc=.001); ears_out(h, p, 1.05)
    with p: # the band tied behind, its tails on the back
        p.lock([h.P(.20, .425, .08), h.P(.245, .400, -.06), h.P(.12, .36, -.29), h.P(.01, .345, -.315)], [.020, .024, .024, .020], up=S_.up, flat=(1.2, .45), n=12, lines=0, bone='head', k=.01); p.lock([h.P(.012, .345, -.315), h.P(.045, .20, -.345), h.P(.060, -.02, -.355), h.P(.075, -.20, -.345)], [.020, .036, .040, .034], up=(0, 0, -1), flat=(1.2, .26), n=12, lines=0, bone='head', k=.01)
    band_(h, '#6a58b0', y=.445, w=.020, tilt=12, on=p); halo(h); r = robe(h, W_, trim='#c8c4d0', inner=None, sash_=None, low=.05, wide=1.3, r1=.42, cross=False, wv='cotton'); two_tone(h, '#17151a'); neck_v(h); sash(h, '#e0b43a', y=1.47, w=.036, on=r, off=.020, twin=True); h.hands(); shoes(h, '#17151a', '#0c0a0e', 'smart', lace=None); scroll(h); return h
def two_tone(h, dark):
    """his left side dark, his right side light, the line down the middle"""
    c = C(dark)
    c0 = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30))
    def f(P, N, o):
        d_ = P - c0; hh = d_ @ ax; ring = (hh > .0045) & (np.linalg.norm(d_ - hh[:, None] * ax, axis=1) < .156); keep = o[ring, 3:6].copy(); k = np.clip(P[:, 0] / .004 + .5, 0, 1)[:, None]; lum = o[:, 3:6].mean(1, keepdims=True); o[:, 3:6] = o[:, 3:6] * (1 - k) + c * (.55 + .7 * lum) * k; g = np.clip(1 - abs(P[:, 0]) / .010, 0, 1)[:, None] * (N[:, 2:3] > .2); o[:, 3:6] = o[:, 3:6] * (1 - g) + C('#d8a83a') * (.6 + .4 * o[:, 6:7]) * g; o[ring, 3:6] = keep
    for n in ('top', 'gown'):
        for p in h.M.parts:
            if p.name == n: p.o['dye'] = f; p.o['twin'] = False
def neck_v(h):
    p = h.top_; c = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30)); p.ring(c + ax * .012, .134, .018, axis=ax, bone='neck', k=.008, kc=.004, col=('#d8a83a', '#a87a20'), n=Z5)
def scroll(h):
    """a rolled judgement tucked in his sash"""
    p = h.M.part('scroll', kind='plain', rough=.8, tris=360, res=.0090, bone='hips', inside=0, slot=0, scale=.8, lod=.5); p.col('#ecdcb8', '#c8b088'); z = hit(h.top_, V(-.12, 1.5, .8), -Zf, .9)[0][2] + .030; a = V(-.215, 1.36, z - .035); b = V(-.055, 1.66, z + .012); p.cyl(a, b, .030, .030, rd=.006); d = nrm(b - a); [p.cyl(q - d * .008, q + d * .008, .034, .034, rd=.003, k=.002, kc=.002, col=('#c4121c', '#7a0a10')) for q in (lerp(a, b, .32), lerp(a, b, .68))]; [p.ball(q, .020, k=.004, kc=.003, col=('#5a3418', '#3a2010')) for q in (a - d * .01, b + d * .01)]; return p
def fate():
    h = Human('fate', skin='#1a1c1e', hs=1.75, sh=.39); h.face(eye=(.100, .290, .066), op=(20, 26), roll=12, iris='#9aff2a', white='#c8ff5a', nose=(.7, .7, 0), nosew=.9, smile=1.6, blush=0, lips=(.05, .05), lipc='#101214', jaw=.98, lidc='#0c0e10', mouthw=.5); e = [p for p in h.M.parts if p.name == 'eyes'][0]; e.o.update(kind='glow', glow=1.7); e.at[11] = 1; [r['at'].__setitem__(11, 1.) for r in e.pr]
    G = '#a8ff3a'; t = h.M.part('grin', kind='glow', rough=.4, glow=1.6, tris=420, res=.0052, bone='head', twin=True, inside=0, solo=True, slot=0, scale=1.); t.col(G, '#6ad01a', g=1.); f = h.face_
    t.o['twin'] = False; f.ball(h.P(0, .100, lz_(h) - .030), V(.115, .040, .042), k=.030)
    for i in range(8):
        x = (i - 3.5) * .0262; y = .099 + 1.7 * x * x; q, g = h.on(f, x, y); B = along_z(nrm(g + V(0, 0, .6)))
        for r_ in (1, -1):
            if (i + (r_ > 0)) % 2: t.box(q + V(0, .0122 * r_, .006), V(.0128, .0118, .0070), B, rd=.002, k=.0004)
    K = '#17171c'; P_ = '#4a2284'; p = h.M.part('hood', kind='cloth', wv='twill', rough=.85, sheen=.25, tris=2300, res=.0110, bone='head', twin=True, cav=.35, inside=0, slot=0, k=.04, sig=.08); p.col(K, tone(K, -.3), [1, 1]); p.noise('folds', 9, .004, False, ax=(.6, .8, .3), w=2.5); p.noise('fbm', 5, .006, True); S_ = Scalp(h); a = .062; p.ball(S_.c + V(0, .010, -.020), S_.r + V(a, a, a + .02), k=.05); p.ball(h.P(0, .42, .080), V(.165 + a, .150 + a, .170 + a), k=.08); p.limb(h.P(0, .20, -.05), h.P(0, -.10, -.045), .235, .215, (1, .95), k=.08, bone='neck'); p.limb(h.P(0, .52, -.12), h.P(0, .56, -.34), .16, .05, k=.10)
    c = h.P(0, .235, .300); p.paint('ball', c, V(.226, .306, .300), col=(P_, tone(P_, -.25)), kc=.004); p.cut('ball', c, V(.190, .270, .260), k=.03, kc=.003, col=('#0a0a0c', '#050506')); p.cut('ball', h.P(0, .27, .020), V(.225, .262, .240), k=.02, kc=.006, col=('#0a0a0c', '#050506'))
    r = robe(h, K, trim=P_, inner=None, sash_=None, low=.10, wide=1.2, r1=.38, cross=True, wv='twill'); belt(h, '#2a1a3a', '#a8ff3a', y=1.46, w=.034, on=r, off=.022); cards(h); h.hands(glove=P_); shoes(h, '#141418', '#0a0a0c', 'boot', lace='#4a2284'); return h
def lz_(h): return h.mouth[2]
def cards(h):
    """a deck on the belt and three cards fanned beside it"""
    p = h.M.part('cards', kind='plain', rough=.35, coat=.4, tris=300, res=.0080, bone='hips', inside=0, slot=0, scale=1.1, lod=.5); c = hit(h.top_, V(-.16, 1.40, .8), -Zf, .9)[0] + V(0, 0, .030)
    for i in range(3): a = -26 + i * 24; B = rot(0, -14, a); p.box(c + B @ V(0, .055, .006 * i), V(.036, .052, .0045), B, rd=.004, k=.001, kc=.001, col=(('#e8e4dc', '#4a2284', '#1a1a20')[i], ('#c8c4bc', '#3a1a6a', '#101014')[i])); p.paint('ball', c + B @ V(0, .055, .006 * i + .006), (.016, .022, .006), B, col=('#c4121c', '#a8ff3a', '#ffd84a')[i], kc=.003)
    return p
def bates():
    h = Human('bates', skin='#e2ae88', hs=1.8, sh=.38); h.face(eye=(.098, .288, .062), op=(18, 18), iris='#3a2414', nose=(.95, 1., 0), nosew=1.15, smile=.55, jaw=1.0, lips=(.9, 1.)); h.brows('#4a3018', w=1.1, arch=.3); C1 = '#5a3a1e'; p = cap(h, C1, front=.44, back=.10, side=.26, thick=.022, tris=2400); S_ = p.S
    for ring in (0, 1): # one bowl, one pair of scissors
        n = 20
        for i in range(n):
            az = -180 + 360 * (i + .5 * ring) / n; low = np.interp(abs(az), (0, 55, 75, 110, 160, 180), (.440, .425, .315, .250, .130, .120)); a = S_(az * .9, 80, 1.04); b = S_(az, 42, 1.12); c = S_(az, 16, 1.145 + .075 * math.exp(-((abs(az) - 98) / 24) ** 2)); e = c.copy(); e[1] = CH + low * h.hk + jitter(np.random.RandomState(i + 40 * ring), .006); c2 = lerp(b, e, .6) + S_.up(c) * .012; r = .044 * (1 if ring == 0 else .75); p.lock([a, b, c2, e], [r * .6, r, r, .013], up=S_.up, flat=(1.3, .5), n=12, lines=3, bone='head', k=.010, kc=.012, col=(tone(C1, .08 * ((i + ring) % 3 - 1)), tone(C1, -.25)))
    glasses(h, '#17171c', lens='#0c1018', shape='shades', r=.064); M1 = '#7a1a34'; r = robe(h, M1, trim='#c89a3a', inner=None, sash_=None, low=.62, wide=1.35, r1=.345, sleeve=.80, cross=True, wv='twill', folds=6); h.arms(frm=.78); trousers(h, '#4a1222', wv='twill', fit=1.35, flare=.5, cuff=.17, seams=False, ruck=.4); sash(h, '#e0b03a', y=1.46, w=.048, on=r, knot=8, tails=.40, off=.020); h.hands(); feet(h); beads(h); return h
def feet(h, sandals=None, into=None):
    """bare feet; into: they grow out of these bare legs"""
    sk = h.skin; x = h.hip + (.010 if not into else 0); X = lambda a, y, z: V(x + a, y, z)
    if into: p = into; p.o['res'] = .0090; p.o['tris'] += 1300; p.o['sig'] = .032; p.limb(V(x, .24, -.012), X(0, .135, -.024), .052, .050, bone='shinL', k=.05); p.ball(X(0, .100, -.030), .050, bone='footL', k=.03)
    else: p = h.M.part('feet', kind='skin', wv='grain', rough=.52, coat=.05, tris=1300, res=.0085, k=.02, kc=.01, twin=True, cav=.12, pc=.5, pf=4, slot=1, bone='footL', sig=.03, sheen=.08, scale=1.); p.col(sk, blend(sk, '#c86a4a', .25)); p.limb(X(0, .30, -.02), X(0, .115, -.035), .058, .050, bone='shinL')
    p.ball(X(-.002, .055, -.085), V(.052, .058, .056), bone='footL'); p.limb(X(0, .110, -.030), X(-.006, .045, .090), .052, .046, (1.15, .85), bone='footL', k=.03); p.limb(X(.022, .040, -.06), X(.034, .034, .085), .036, .036, bone='footL', k=.03); p.limb(X(-.030, .036, .075), X(.045, .030, .070), .036, .030, bone='toeL', k=.03)
    for i, (dx, l, r) in enumerate(((-.042, .066, .027), (-.008, .064, .021), (.017, .056, .0195), (.040, .045, .0185), (.060, .030, .0175))):
        a = X(dx * .9, .032, .085 - i * .004); b = X(dx, r * .9, .118 + l - .02 * (i > 0)); p.limb(a, b, r * 1.05, r, bone='toeL', k=.012); p.ball(b + V(0, r * .72, r * .25), V(r * .62, r * .30, r * .66), rot(18), bone='toeL', k=.003, kc=.003, col=blend(sk, '#ffd8c8', .55))
    p.cut('box', V(x, -.5, 0), V(.5, .5, .8), rd=.001, k=.004, kc=.001); return p
def beads(h, col='#3a2010'):
    p = h.M.part('beads', kind='plain', rough=.3, coat=.6, tris=900, res=.0080, bone='chest', twin=True, inside=0, slot=0, scale=.8, wfrom=h.top_, lod=.5); p.col(col, tone(col, .15)); Q = [snapto(h.top_, q) for q in curve([V(.02, 2.27, -.14), V(.122, 2.24, -.02), V(.104, 2.15, .09), V(.052, 2.05, .19), V(0, 1.995, .22)], 14)]
    for i, q in enumerate(Q): p.ball(q + nrm(V(q[0], .2, q[2])) * .016, .0195, k=.002)
    g = h.M.part('bead', kind='metal', rough=.3, metal=.9, tris=120, res=.0080, bone='chest', twin=True, inside=0, slot=0, scale=1., wfrom=h.top_, lod=.5); g.col('#e0b03a', '#a87a20'); g.ball(Q[-1] + V(0, -.035, .020), .026, k=.002); return p
def jessiah():
    h = Human('jessiah', skin='#8a8c98', hs=1.9, sh=.40, arm=1.06); h.face(eye=(.098, .288, .064), op=(22, 24), roll=8, iris='#bfeaff', white='#e8f8ff', nose=(.95, 1., 0), nosew=1.05, smile=.2, jaw=1.05, chin=1.1, blush=0, lipc='#5a4a54', brow=.9, bags=.5); e = [p for p in h.M.parts if p.name == 'eyes'][0]; e.o.update(kind='glow', glow=1.3); [r['at'].__setitem__(11, 1.) for r in e.pr]
    I = '#7c818c'; p = h.M.part('helm', kind='metal', rough=.40, metal=.85, tris=2600, res=.0100, bone='head', twin=True, cav=.45, inside=.02, slot=0, edge=.4, edgeC='#c8ccd4', k=.03, kc=.006, dirt=.35, dirtC='#2a2422'); p.col(I, tone(I, -.25), [1, 0]); p.noise('dents', 8, .0035, False); S_ = Scalp(h); a = .046; p.ball(S_.c + V(0, .008, -.004), S_.r + V(a, a + .010, a), k=.05); p.ball(h.P(0, .41, .060), V(.165 + a, .148 + a, .152 + a), k=.08); p.limb(h.P(0, .26, -.030), h.P(0, -.02, -.030), .262, .240, (1, 1.05), k=.05)
    p.cut('ball', h.P(0, .26, .0), V(.235, .275, .262), k=.02, kc=.01, col='#1a1a20'); p.cut('box', h.P(0, .085, .28), V(.105, .200, .20), rd=.03, k=.012, kc=.004, col='#3a3c44'); p.cut('box', h.P(0, .285, .28), V(.190, .052, .20), rd=.03, k=.012, kc=.004, col='#3a3c44'); p.cut('box', h.P(0, -.06 - .5, 0), V(.8, .5, .8), rot(8), rd=.002, k=.01, kc=.002)
    Q = [hit(p, h.P(0, .33, -.03) + d * .9, -d, .9)[0] for d in (V(0, math.sin(t), math.cos(t)) for t in np.linspace(.42, math.pi - .1, 13))]
    for a_, b in zip(Q, Q[1:]): p.limb(a_, b, .020, .020, (1., .9), side=nrm(a_ - h.P(0, .33, -.03)), k=.012)
    with p:
        for y, x in ((.40, .15), (.40, .23), (.16, .20), (.05, .19)): g, n = hit(p, h.P(x, y, .6), -Zf, .9); (p.ball(g + n * .003, .012, k=.003, kc=.003, col=('#b8bcc8', '#6a6e78'), n=Z5) if g is not None else None)
    f = h.M.part('plume', kind='hair', rough=.6, tris=1100, res=.0100, bone='head', cav=.5, sheen=.3, inside=0, slot=0, k=.012, twin=True, scale=.9); R1 = '#b8141e'; f.col(R1, tone(R1, -.4), [1, 0]); f.noise('lock', 1, .005); M = h.M
    for i in range(9): t = i / 8; q = Q[2 + int(t * 9)]; u = nrm(q - h.P(0, .30, -.03)); bk = nrm(np.cross(V(1, 0, 0), u)) * -1; bk = bk if bk[2] < 0 or bk[1] < -.5 else -bk; f.lock([q - u * .01, q + u * .085 + bk * .02, q + u * (.150 - .03 * abs(t - .4)) + bk * .080, q + u * .120 + bk * .165], [.026, .034, .032, .008], up=(1, 0, 0), flat=(1.3, 1.0), n=9, lines=3, bone='head', col=(tone(R1, .06 * (i % 3 - 1)), tone(R1, -.4)))
    N = '#2a2e3c'; top(h, N, sleeve=.98, neck='high', hem=1.02, loose=1.2, wv='knit', trim='#1c1e28', cuff='#1c1e28'); armour(h, I); sash(h, '#a8121e', y=1.44, w=.060, knot=-34, on=h.top_, tails=.50, off=.024); h.hands(glove='#2c2a30'); trousers(h, '#2a2430', wv='twill', fit=1.05); greaves(h, I); shoes(h, '#26242a', '#121014', 'boot', lace='#5a5a64'); return h
def armour(h, col, part='armour', plate=True, pauld=True, vamb=True, trim=None, **o):
    """a breastplate, shoulder plates and forearm guards"""
    M = h.M; u = h.top_; p = M.part(part, **{**dict(kind='metal', rough=.40, metal=.85, tris=2600, res=.0105, twin=True, cav=.45, inside=.02, slot=0, edge=.45, edgeC='#c8ccd4', k=.02, kc=.005, dirt=.35, dirtC='#2a2422', bone='chest', scale=1.05, sig=.05, cover=('top',)), **o}); p.col(col, tone(col, -.25), [1, 0]); p.noise('dents', 7, .0035, False); A = h.q['armL']; E = h.q['foreL']; d = h.ad; O_ = nrm(V(d[1], -d[0], 0)) * -1; t = trim or tone(col, -.45)
    if plate:
        p.like(u, .016); p.keep('box', V(0, 1.875, 0), V(.262, .275, .5), rd=.05, k=.02, kc=.001)
        with p: p.ball(V(.108, 1.935, .115), V(.160, .140, .125), rot(0, 14, -4), k=.05)
        p.ball(V(0, 1.76, .085), V(.225, .190, .172), k=.07); p.limb(V(0, 2.02, .235), V(0, 1.68, .250), .010, .010, k=.02); p.cut('cyl', V(0, 2.05, -.036), V(0, 2.6, -.036), .165, .215, k=.02, kc=.002)
        with p: p.cut('limb', A + V(-.010, .02, 0), A + V(.10, -.34, 0), .110, .150, k=.02, kc=.002)
    if pauld:
        with p:
            R0 = max(.112, getattr(u, 'r0', .112)) + .004
            for i in range(3): c = A + V(-.004, -.020, 0) + d * (.004 + .078 * i); r = .176 - .008 * i; B = np.stack([np.cross(O_, V(0, 0, 1)), O_, V(0, 0, 1)], 1); p.half(c, (R0 + .034 - .005 * i, r * .98, max(r * .92, R0 + .036 - .005 * i)), .018, B, bone='armL' if i else 'delL', k=.004, kc=.004)
            p.cut('limb', A + d * .035, E, R0, R0 * .92, k=.014, kc=.004, col='#1a1a20')
    if vamb:
        W = h.q['handL']; s0 = u.sleeve_r + .012
        with p:
            a, b = lerp(E, W, .22), lerp(E, W, .93); p.cyl(a, b, s0 + .018, s0 + .006, rd=.006, bone='foreL', k=.004); [p.ring(q, r, .0085, axis=d, bone='foreL', k=.005, kc=.004, col=(tone(col, .15), col)) for q, r in ((a, s0 + .020), (b, s0 + .010))]; p.cut('cyl', a - d * .1, b + d * .1, s0 - .004, s0 - .010, k=.004, kc=.004, col='#1a1a20')
            c = E - Zf * .055; p.ball(c, V(.060, .066, .046), along(d), bone='foreL', k=.006)
    return p
def greaves(h, col):
    p = h.M.part('greaves', kind='metal', rough=.40, metal=.85, tris=1100, res=.0105, twin=True, cav=.45, inside=0, slot=0, edge=.45, edgeC='#c8ccd4', k=.02, kc=.005, dirt=.4, dirtC='#2a2422', bone='shinL', scale=.95, cover=('legs',)); p.col(col, tone(col, -.25), [1, 0]); p.noise('dents', 7, .0035, False); K = h.q['shinL']; T = V(K[0], .30, -.01); p.limb(K - V(0, .06, -.014), T + V(0, 0, .006), .140, .124, k=.02); p.ball(K + V(0, .016, .036), V(.128, .122, .122), k=.010); p.ring(K + V(0, -.072, .010), .136, .012, k=.008); p.cut('limb', K + V(0, .3, -.012), T - V(0, .1, .012), .108, .098, k=.014, kc=.004, col='#1a1a20'); p.cut('box', V(K[0], 0, -.55), V(.4, 2, .5), k=.01, kc=.002); p.cut('box', V(K[0], T[1] - .5, 0), V(.4, .5, .4), k=.01, kc=.002); return p
