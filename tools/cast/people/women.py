"""Kaya, Ali, Bonjo and T."""
from clothes import *
from heads import *
def label(t, fg='#c4121c', bg='#f8f2e6', w=256, h=110, font='DejaVuSans-Bold.ttf', rim=None):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.rounded_rectangle((2, 2, w - 3, h - 3), 22, fill=bg, outline=rim or fg, width=7); im.alpha_composite(text_img(t, w, h, fg=fg, font=font)); return im
def kaya():
    h = Human('kaya', fem=1, skin='#f0c2a2', hs=1.7); h.face(eye=(.100, .285, .072), op=(29, 23), lash=.75, iris='#4a7a4a', lips=(1.15, 1.2), lipc='#b8303a', nose=(.85, .85, .5), nosew=.80, jaw=.88, chin=.88, smile=1., freck=26); h.brows('#7a2a14', w=.75, arch=.7, ang=-.5, y=.010)
    C1 = '#a63a18'; p = long_hair(h, C1, L=.62, part_x=.07, wave=.030, locks=12, vol=1.08, seed=6, az0=58, over=1.); fringe(h, p, C1, n=6, a=44, low=.44, sweep=1.2, split=-.35, seed=2)
    top(h, '#c4181f', sleeve=.62, neck='v', vneck=-.03, trim='#f4e8d8', cuff='#f4e8d8', hem=1.12); h.arms(frm=.60); h.hands(nails='#c4181f'); trousers(h, '#2a2c38', wv='twill'); apron(h, '#f4eee2', logo=label("Kaya's"), tie='#c4181f', top_=1.90, w=.150); shoes(h, '#6a3a22', '#2a1a12', 'boot', lace='#d8c0a0'); return h
def ali():
    h = Human('ali', fem=1, skin='#e8b694', hs=1.7); h.face(eye=(.099, .285, .070), op=(29, 23), lash=.7, iris='#5a3a1c', lips=(1.1, 1.2), lipc='#c4485a', nose=(.9, .9, .3), nosew=.88, jaw=.92, chin=.92, smile=1.2); h.brows('#3a2014', w=.85, arch=.7, ang=-.4, y=.008); C1 = '#4a2a18'; p = long_hair(h, C1, L=.70, part_x=0., wave=.012, locks=12, seed=12, az0=62)
    band_(h, '#2f9a3a', knot=True); top(h, '#3a9a40', sleeve=.40, cuff='#2a7a30'); h.arms(frm=.38); h.hands(nails='#3a9a40'); trousers(h, '#4c4e34', wv='twill'); apron(h, '#f2ecdc', logo=garlic(), tie='#2f8a3a', top_=1.92, w=.158); shoes(h, '#5a3a24', '#2a1a10', 'boot', lace='#c8b088'); return h
def garlic(n=440):
    """a bulb of garlic"""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); k = n / 220; E = lambda x0, y0, x1, y1, c: d.ellipse((x0 * k, y0 * k, x1 * k, y1 * k), fill=c); G = '#5a9a3a'; O = '#7a5a8a'; W_ = '#fbf4e6'
    for g in (0, 9): c = O if g == 0 else W_; [E(x0 + g, y0 + g, x1 - g, y1 - g, c) for x0, y0, x1, y1 in ((22, 84, 118, 200), (102, 84, 198, 200), (62, 78, 158, 208))]; d.polygon([((110 + x * (1 - g / 40)) * k, (y + g * .8) * k) for x, y in ((-46, 104), (-17, 70), (-11, 26), (11, 26), (17, 70), (46, 104))], fill=c)
    [d.arc((x0 * k, 88 * k, x1 * k, 214 * k), a0, a1, fill='#b89ac0', width=int(4 * k)) for x0, x1, a0, a1 in ((74, 146, 100, 262), (74, 146, 278, 80), (44, 176, 120, 240), (44, 176, 300, 60))]; d.line([(110 * k, 34 * k), (118 * k, 12 * k), (140 * k, 4 * k)], fill=G, width=int(9 * k)); d.line([(106 * k, 34 * k), (96 * k, 14 * k)], fill=G, width=int(8 * k)); return im
def band_(h, col, y=.475, w=.034, tilt=14, knot=False, part='band', on=None):
    """a band round the head, over the hair"""
    p = h.M.part(part, kind='cloth', wv='cotton', rough=.8, sheen=.3, tris=700, res=.0085, bone='head', twin=not knot, cav=.3, inside=0, slot=0, scale=.9); p.col(col, tone(col, -.14), [1, 0]); p.noise('folds', 40, .003, True, ax=(0, 1, .3), w=1.5); u = on or h.M.parts[[q.name for q in h.M.parts].index('hair')]; B = rot(tilt, 0, 0); p.like(u, .011, bone='head'); p.like(h.face_, .012, bone='head'); p.keep('box', h.P(0, y, 0), V(.6, w * h.hk, .6), B, rd=.004, k=.010, kc=.001); 
    if knot:
        d = nrm(V(.86, .28, .42)); c = hit(p, h.P(0, y, -.02) + d * .7, -d, .7)[0]
        if c is not None: q = h.M.part(part + 'k', kind='cloth', wv='cotton', rough=.8, sheen=.3, tris=420, res=.0085, bone='head', cav=.3, inside=0, slot=0, scale=.9); q.col(col, tone(col, -.14)); q.ball(c + d * .012, V(.030, .032, .026), k=.01); q.lock([c + d * .02, c + V(.050, .050, .02), c + V(.062, .120, .0)], [.014, .030, .012], up=(.4, 0, 1), flat=(1.1, .4), n=7, lines=0, k=.006, bone='head'); q.lock([c + d * .02, c + V(.075, .012, .03), c + V(.135, .040, .015)], [.014, .030, .010], up=(0, .4, 1), flat=(1.1, .4), n=7, lines=0, k=.006, bone='head')
    return p
def rose(h, at, col='#d8101c', part='rose', bone='head', s=1., leaf_='#2f7a2a'):
    """a rose: petals wound round each other"""
    p = h.M.part(part, kind='cloth', rough=.55, sheen=.5, tris=700, res=.0068, bone=bone, cav=.6, inside=0, solo=True, slot=0, scale=1.2, lod=.6); p.col(col, tone(col, -.45)); f = nrm(V(at[0] * .9, .25, .8)); B = along_z(f); c = V(at)
    for r_, n, z, w in ((.044, 5, .000, .030), (.030, 4, .012, .026), (.016, 3, .022, .020)):
        for i in range(n): a = 2 * math.pi * i / n + r_ * 40; d = V(math.cos(a), math.sin(a), 0); p.ball(c + B @ (d * r_ + V(0, 0, z)) * s, V(w, .0085, w * .95) * s, B @ np.stack([V(-math.sin(a), math.cos(a), 0), nrm(d + V(0, 0, -.55)), nrm(np.cross(V(-math.sin(a), math.cos(a), 0), nrm(d + V(0, 0, -.55))))], 1), k=.003, kc=.004)
    p.ball(c + B @ V(0, 0, .024) * s, .012 * s, k=.004)
    for a in (2.4, .6): d = V(math.cos(a), math.sin(a), -.1); p.ball(c + B @ (d * .066) * s, V(.034, .018, .006) * s, B @ rot(0, 0, math.degrees(a)), k=.003, kc=.003, col=(leaf_, tone(leaf_, -.3)))
    return p
def bonjo():
    h = Human('bonjo', fem=1, skin='#f2cdb4', hs=1.7); h.face(eye=(.100, .285, .071), op=(27, 22), roll=7, lash=.95, iris='#5a2a7a', lips=(1.15, 1.25), lipc='#c4102a', shadow='#6a3a8a', nose=(.85, .85, .3), nosew=.78, jaw=.85, chin=.85, smile=.7); h.brows('#141018', w=.72, arch=.9, ang=.1, y=.008); C1 = '#17131f'; p = long_hair(h, C1, L=.95, part_x=.0, locks=13, seed=22, az0=60, vol=1.07); fringe(h, p, C1, n=7, a=44, low=.44, seed=8)
    P1 = '#5a2a8c'; robe(h, P1, trim='#3a1a62', inner='#f4f0ea', sash_='#c8141f', low=.10); h.hands(nails='#c8141f'); shoes(h, '#141018', '#0c0a10', 'smart', lace=None); a = h.P(.205, .43, .10); rose(h, a); return h
def robe(h, col, trim=None, inner=None, sash_=None, low=.08, sleeve=.94, wide=1.25, r1=.40, hem=1.30, belly=0., knot=30, cross=True, wv='cotton', folds=8, ptop='top', twin=True, slot=3, sw=.060):
    """a wrapped robe: a body with wide sleeves crossed over at the front, a long skirt and a sash"""
    M = h.M; t = trim or tone(col, -.3); p = top(h, col, sleeve=sleeve, neck='open', hem=hem, loose=1.5, r=wide, belly=belly, wv=wv, part=ptop, twin=False if cross else twin, slot=slot, fold=1.1); nr = .100 if h.fem else .124
    if cross:
        st_ = M.part('stole', kind='cloth', wv=wv, rough=.75, sheen=.35, tris=1500, res=.0090, bone='chest', inside=0, slot=0, cav=.3, scale=.95, wfrom=p, sig=.05, lod=.7); st_.col(t, tone(t, -.12), [1, 0]); st_.noise('folds', 12, .003, True, ax=(.6, .7, .3), w=2.)
        for g in (-1, 1): # the left side lies over the right
            Q = [snapto(p, q) for q in curve([V(g * .0, 2.190, -.240), V(g * (nr + .030), 2.195, -.175), V(g * (nr + .078), 2.185, -.050), V(g * (nr + .060), 2.150, .060), V(g * (nr - .005), 2.050, .185), V(g * .030, 1.880, .23), V(-g * .080, 1.70, .22), V(-g * .140, 1.50, .19)], 22)]; ln = (.052 if g > 0 else .044)
            if inner and g > 0: p.paint('tri', V(-nr - .02, 2.30, .10), V(nr + .02, 2.30, .10), V(0, 1.865, .26), .10, col=(inner, tone(inner, -.06)), kc=.006)
            nq = normals(p, Q)
            for _ in range(3): nq = [nrm(sum(nq[max(0, i - 3):i + 4])) for i in range(len(nq))]
            for _ in range(2): Q = [Q[0]] + [(a + b * 2 + c_) / 4 for a, b, c_ in zip(Q, Q[1:], Q[2:])] + [Q[-1]]
            m_ = len(Q); of = [(.010 + .012 * (g > 0)) - .034 * max(0, (i - (m_ - 4)) / 3) for i in range(m_)]
            st_.lock([q + u * o_ for q, u, o_ in zip(Q, nq, of)], [ln] * (m_ - 1) + [ln * .85], up=lambda q, Q=np.array(Q), nq=np.array(nq): nq[np.argmin(np.linalg.norm(Q - q, axis=1))], flat=(1., .26), n=26, lines=0, bone='chest', k=.004)
    if sleeve > .5:
        e = h.q['armL'] + h.ad * .96 * sleeve
        for g in (1, -1): X = V(g, 1, 1); p.cyl(e * X - h.ad * X * .045, e * X, p.sleeve_r + .006, p.sleeve_r + .010, rd=.005, bone='foreL' if g > 0 else 'foreR', k=.004, kc=.003, col=(t, tone(t, -.12)), n=Z5); p.cut('cyl', e * X - h.ad * X * .07, e * X + h.ad * X * .05, p.sleeve_r - .014, k=.003, kc=.001)
    gown(h, col, top_=1.46, low=low, r1=r1, folds=folds, trim=t, wv=wv, slot=slot)
    if sash_: sash(h, sash_, y=1.47, w=sw, knot=knot, on=p, tails=.46, off=.020)
    return p
def t():
    h = Human('t', fem=1, skin='#f4cdb6', hs=1.7); h.face(eye=(.101, .285, .073), op=(30, 24), roll=6, lash=1., iris='#8a4ab8', lips=(1.25, 1.35), lipc='#e01a6a', shadow='#d868a8', nose=(.82, .8, .5), nosew=.76, jaw=.84, chin=.84, smile=1., blush=.6); h.brows('#5a2a80', w=.7, arch=1., ang=-.3, y=.012); C1 = '#6a34a4'; C2 = '#f268b4'; p = long_hair(h, C1, L=.62, part_x=0., wave=.026, locks=12, seed=31, az0=60); fringe(h, p, C1, n=6, a=42, low=.44, sweep=-1.1, split=.3, seed=4)
    b = h.M.part('bun', kind='hair', rough=.55, tris=900, res=.0095, bone='head', cav=.5, sheen=.25, inside=.02, slot=2, k=.012, twin=True); b.col(C2, tone(C2, -.2), [1, 0]); b.noise('lock', 1, .004); c = h.P(0, .665, -.075)
    b.ball(c, V(.105, .090, .105), k=.02)
    with b:
        for i in range(7): a = math.radians(i * 30); d = V(math.sin(a), 0, math.cos(a)); b.lock([c - V(0, .085, 0) + d * .055, c + d * .112, c + d * .072 + V(0, .086, 0), c + V(0, .098, 0) - d * .02], [.022, .030, .026, .010], up=lambda q: nrm(q - c), flat=(1.2, .6), n=9, lines=2.6, bone='head')
    b.ring(c - V(0, .080, 0), .072, .018, k=.004, col=('#ffd0e8', '#e890c0'), n=Z5); D1 = '#ec4a9a'; q = top(h, D1, sleeve=0., neck='open', tuck=True, loose=1.1, bust=1.25, fold=.6); q.cut('box', V(0, 2.075 + .5, 0), V(.9, .5, .9), rot(-5), rd=.002, k=.012, kc=.002, col=tone(D1, .35)); q.cut('ball', V(0, 2.075, .16), V(.055, .040, .20), k=.03, kc=.01, col=tone(D1, .35)); off_shoulder(h, q, tone(D1, .10)); h.arms(frm=0., into=shoulders(h, 2.06)); gown(h, D1, top_=1.42, low=.035, r1=.56, folds=11, amp=.065, trim='#ffb0d8', sheen=.6, oval=.9); sash(h, '#ffb0d8', y=1.42, w=.040, on=q); h.hands(nails='#e01a6a'); shoes(h, '#ffb0d8', '#f0609a', 'smart', lace=None); return h
def off_shoulder(h, p, col):
    """a frill that goes round the arms below the shoulder"""
    A = h.q['armL'] + h.ad * .085
    with p:
        p.cut('ball', h.q['armL'] + V(-.015, -.035, 0), V(.095, .120, .110), along(h.ad), k=.03, kc=.01, col=tone(col, .3)); Q = [V(-.02, 2.000, .222), V(.10, 2.030, .205), V(.21, 2.050, .155), A + V(.012, -.005, .100), A + V(.082, .030, .010), A + V(.010, .000, -.095), V(.20, 2.050, -.150), V(.08, 2.045, -.180)]
        pass
    f = h.M.part('frill', kind='cloth', wv='cotton', rough=.75, sheen=.45, tris=1000, res=.0095, bone='chest', twin=True, inside=0, slot=0, cav=.35, scale=.95, sig=.05, lod=.7); f.col(col, tone(col, -.12), [1, 0]); f.noise('folds', 14, .004, True, ax=(1, .3, .3), w=2.)
    with f: f.lock(Q, [.034, .042, .046, .052, .054, .052, .046, .040], up=lambda q: nrm((q - V(0, q[1] - .02, 0)) * V(1, 1, 1.2)), flat=(1.15, .30), n=22, lines=0, bones=['chest', 'chest', 'chest', 'armL', 'armL', 'armL', 'chest', 'chest'], k=.012)
def shoulders(h, low=2.06, tuck=False):
    """bare shoulders and the top of the chest, in with the skin"""
    p = h.M.part('bust', kind='skin', wv='grain', rough=.52, coat=.05, tris=1750, res=.0115, k=.05, twin=True, cav=.05, pc=.5, pf=4, pc2=.03, slot=1, sig=.05, sheen=.08, scale=.95, bone='chest'); sk = h.skin; p.col(sk, blend(sk, '#c86a4a', .08)); h.fleshed(p); torso(p, h, TOPF if h.fem else TOPM, 0., 0, 1.0, tuck=tuck); h.necked(p, .04); p.cut('box', V(0, low - 1.06, 0), V(.9, 1., .9), rd=.01, k=.01, kc=.001)
    with p: p.ball(h.q['armL'] + V(-.022, -.030, 0), V(.074, .086, .078), along(h.ad), bone='delL', k=.06); p.limb(V(.030, 2.150, .070), V(.215, 2.165, .030), .012, .010, bone='chest', k=.03)
    return p
