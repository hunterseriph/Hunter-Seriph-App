"""The people on the street. Sixteen of them made pale, so the game can give each a skin, hair and clothes of any colour,
and take hats, glasses, beards and jackets off or put them on (the parts with a group)."""
from drops import *
from family import hoop, bare_legs
from odd import shoulders_m
from women import shoulders
from folk import heels, tie_
from men import feet
SK = '#f2ccae'; HR = '#d9cdbb'; W = '#ece9e4'; W2 = '#dcd8d2'
def lite(h, k=.62):
    """fewer triangles: there are a lot of these people about"""
    for p in h.M.parts: p.o['tris'] = int(p.o['tris'] * (k if p.name not in ('face', 'eyes') else .72))
    h.M.o['q'] = 78; return h
def grp(h, name, *parts):
    for p in h.M.parts:
        if p.name in parts or any(p.name.startswith(q + '_') for q in parts): p.o['group'] = name
def added(h, name, fn):
    """what fn makes can be worn or not"""
    n = len(h.M.parts); t = getattr(h, 'top_', None); r = fn(); [p.o.__setitem__('group', name) for p in h.M.parts[n:]]; h.top_ = t; return r
def phones(h, col='#2a2a32'):
    """headphones over the hair"""
    P = h.P; k = h.hk; b = h.M.part('phones', kind='plain', rough=.3, coat=.6, tris=700, res=.0095, bone='head', twin=True, inside=0, slot=0, scale=.8, cav=.2, lod=.6); b.col(col, tone(col, -.3)); Q = [P(0, .365, -.03) + V(math.sin(t) * .268, math.cos(t) * .290, 0) * k for t in np.linspace(0, 1.75, 20)]; [b.limb(x, y, .020, .020, (1.5, .55), side=nrm((x + y) / 2 - P(0, .365, -.03)), k=.006) for x, y in zip(Q, Q[1:])]; c = P(.248, .262, -.035); b.cyl(c - V(.028, 0, 0), c + V(.040, 0, 0), .078, .070, rd=.014, k=.006); b.ring(c - V(.026, 0, 0), .058, .024, axis=(1, 0, 0), k=.006, col=('#17171c', '#0c0c10')); return b
def ponytail(h, col, L=.62, at=(.0, .47, -.275), seed=2, wave=.02, **o):
    """combed back and tied up"""
    p = cap(h, col, front=.515, back=.06, side=.215, thick=.018, **{**dict(tris=2600), **o}); S_ = p.S; P = h.P; k = h.hk; M = h.M; R = np.random.RandomState(seed); M.bone('hairB1', 'head', P(at[0], at[1], at[2])); M.bone('hairB2', 'hairB1', P(at[0], at[1] - .26, at[2] - .09)); c = P(*at)
    for r, el in enumerate((66, 44, 22, 2, -14)):
        n = (9, 13, 15, 13, 9)[r]
        for i in range(n):
            az = -165 + 330 * (i + .5 * (r % 2)) / (n - 1); q = S_(az, el, 1.03); y = (q[1] - CH) / k; a = abs(az)
            if (a < 60 and y < .50) or (60 <= a < 112 and y < .25): continue
            m = S_(math.copysign(min(179, a + (180 - a) * .5), az), el + (30 - el) * .5, 1.055); e = lerp(m, c, .72); p.lock([q, S_(math.copysign(a + (180 - a) * .22, az), el + (30 - el) * .2, 1.05), m, e], [.012, .030, .032, .016], up=S_.up, flat=(1.2, .5), n=9, lines=2.8, bone='head', col=(tone(col, R.uniform(-.10, .08)), tone(col, -.26)))
    t = h.M.part('tie', kind='cloth', rough=.6, tris=160, res=.0090, bone='head', inside=0, slot=3, scale=.6, lod=.4); t.col('#d8d4ce'); t.ring(c + V(0, .006, -.012), .038, .020, axis=nrm(V(0, .35, -1)))
    for i in range(11): a = 2 * math.pi * i / 11; u = V(math.cos(a) * .040, math.sin(a) * .028, 0); l = L * R.uniform(.86, 1.05); w = V(math.cos(i * 2.1), 0, math.sin(i * 2.1)) * wave; p.lock([c + u * .5 + V(0, 0, .01), c + u * 1.2 + V(0, .030, -.075), c + u * 1.7 + V(0, -.14 * L / .6, -.125) + w, c + u * 1.3 + V(0, -l * .72, -.105) - w, c + u * .5 + V(0, -l, -.070)], [.020, .036, .044, .036, .006], up=lambda q: nrm(V(q[0], 0, q[2] + .2)), flat=(1.2, .7), n=13, lines=3., bones=['head', 'hairB1', 'hairB1', 'hairB2', 'hairB2'], k=.014, col=(tone(col, R.uniform(-.10, .08)), tone(col, -.26)))
    return p
def horseshoe(h, col, top_=.40, low=.09, thick=.020, seed=8, n=120, **o):
    """what's left on a bald man: round the back from ear to ear, combed down"""
    P = h.P; k = h.hk; S_ = Scalp(h); p = h.M.part('hair', **{**dict(kind='hair', rough=.65, tris=2300, res=.0095, bone='head', twin=True, inside=0, slot=2, cav=.5, sheen=.35, k=.014, lod=.7), **o}); p.col(col, tone(col, -.3), [1, 0]); p.noise('lock', 1, .004); R = np.random.RandomState(seed)
    p.ball(S_.c, S_.r + V(thick, thick, thick) * k * .55, k=.01, n=[0, 1, 0, 0, 0]); p.cut('box', P(0, top_ + .5, 0), V(.8, .5, .8), rot(-10), rd=.002, k=.045, kc=.001); p.cut('box', P(0, low - .5, 0), V(.8, .5, .8), rot(8), rd=.002, k=.03, kc=.001); p.cut('box', P(0, .3, .062 + .5), V(.8, .8, .5), rot(-6), rd=.002, k=.035, kc=.001)
    with p: p.cut('ball', P(.225, .245, -.030), V(.05, .075, .058) * k, k=.02, kc=.001)
    for i in range(n):
        az = R.uniform(74, 180); e0 = R.uniform(-4, 20) + (4 if az < 95 else 0); L_ = R.uniform(16, 30); q = lambda t: S_(az + 10 * t * (1 if az < 120 else .3), e0 - L_ * t, 1.05 + .035 * math.sin(t * 2.6)); a = [q(t) for t in (0, .35, .7, 1.)]; y = (a[1][1] - CH) / k
        if y > top_ - .02 or (74 < az < 104 and .165 < (a[2][1] - CH) / k < .30 and az > 84): continue
        p.lock(a, [.010, .026, .024, .005], up=S_.up, flat=(1.2, .5), n=8, lines=2.8, bone='head', col=(tone(col, R.uniform(-.12, .08)), tone(col, -.30)))
    return ears_out(h, p)
def bun(h, col, seed=3, at=(0, .545, -.215), r=.085, **o):
    """scraped back into a bun"""
    p = cap(h, col, front=.51, back=.06, side=.215, thick=.016, **{**dict(tris=2400), **o}); S_ = p.S; P = h.P; k = h.hk; R = np.random.RandomState(seed); c = P(*at)
    for r_, el in enumerate((60, 38, 16, -6)):
        n = (9, 13, 15, 11)[r_]
        for i in range(n):
            az = -165 + 330 * (i + .5 * (r_ % 2)) / (n - 1); q = S_(az, el, 1.03); y = (q[1] - CH) / k; a = abs(az)
            if (a < 60 and y < .495) or (60 <= a < 112 and y < .25): continue
            m = S_(math.copysign(min(179, a + (180 - a) * .5), az), el + (48 - el) * .5, 1.05); p.lock([q, S_(math.copysign(a + (180 - a) * .22, az), el + (48 - el) * .2, 1.045), m, lerp(m, c, .7)], [.012, .030, .032, .016], up=S_.up, flat=(1.2, .5), n=9, lines=2.8, bone='head', col=(tone(col, R.uniform(-.10, .08)), tone(col, -.26)))
    for i in range(16): d = nrm(R.randn(3)); x = nrm(np.cross(d, V(0, .5, -1))); y = np.cross(d, x); Q = [c + (d * math.cos(t) + x * math.sin(t)) * r * k for t in np.linspace(0, 2.2, 6)]; p.lock(Q, [.012, .026, .030, .028, .010], up=lambda q: nrm(q - c), flat=(1.2, .6), n=9, lines=2.6, bone='head', col=(tone(col, R.uniform(-.10, .08)), tone(col, -.26)))
    p.ball(c, r * k * .92); return p
def curls(h, col, r=.30, n=150, curl=.036, seed=4, low=.10, front=.50, **o):
    """a big round head of curls (or, with small ones, an afro)"""
    p = cap(h, col, front=front, back=low, side=.24, thick=.02, **{**dict(tris=3600), **o}); S_ = p.S; P = h.P; k = h.hk; R = np.random.RandomState(seed); vol = r / .25; g = (1 + 5 ** .5) / 2
    for i in range(n):
        y = 1 - 1.55 * (i + .5) / n; ph = 2 * math.pi * i / g; s_ = math.sqrt(max(0, 1 - y * y)); d = V(s_ * math.sin(ph), y, s_ * math.cos(ph)); q = S_.c + S_.r * d * vol; yy = (q[1] - CH) / k; a = abs(math.degrees(math.atan2(d[0], d[2])))
        if (a < 58 and yy < front - .01) or (58 <= a < 100 and yy < .27) or yy < low: continue
        x = nrm(np.cross(d, V(R.randn(3)))); z = np.cross(d, x); c = q - d * .02; Q = [c + (x * math.cos(t) + z * math.sin(t)) * curl * (1 - .25 * t / 5) * k + d * .010 * t * k for t in np.linspace(0, 5.2, 8)]; p.ball(lerp(S_.c, q, .90), curl * 1.5 * k, k=.03); p.chain(Q, [.021 * curl / .036, .024 * curl / .036, .020 * curl / .036, .008], n=12, k=.010, bone='head', col=(tone(col, R.uniform(-.12, .10)), tone(col, -.32)))
    return p
def tee(h, sleeve=.38, neck='crew', hem=1.13, loose=1.3, trim=None, slot=3, **o): t = top(h, W, sleeve=sleeve, neck=neck, hem=hem, loose=loose, slot=slot, trim=trim or W2, **o); (h.arms(frm=max(0, sleeve - .04)) if sleeve < .9 else None); return t
def jeans(h, **o): return trousers(h, W, **{**dict(slot=4, stitch='#cfc8ba'), **o})
def cm1():
    """a slim lad in a tee"""
    h = Human('cm1', skin=SK, hs=1.6); h.face(w=.97, jaw=1.02, chin=1.02, nose=(1., 1.05, 0), lips=(.9, 1.), smile=.6, op=(34, 26), iris='#5a7a9a', eye=(.098, .288, .067)); h.brows(HR, w=1.15, arch=.4); crop(h, HR); tee(h, r=.78, loose=1.); h.hands(); jeans(h, fit=1.02); shoes(h, W, '#f0ece4', 'trainer')
    added(h, 'cap', lambda: capp(h, W, slot=7)); added(h, 'bn', lambda: beanie(h, [W], slot=7, part='bean')); added(h, 'gl', lambda: glasses(h, '#26262e')); added(h, 'bd', lambda: beard(h, HR, L=.05, rows=4, thick=.02)); added(h, 'hp', lambda: phones(h)); added(h, 'jk', lambda: jacket(h, W, open_=.120, open2=.17, hem=1.10, off=.050, collar='stand', slot=6, zip_='#c8ccd4', fold=1.1)); return lite(h)
def cm2():
    """forty odd, shirt and chinos"""
    h = Human('cm2', skin=SK, hs=1.65, fat=.35, sh=.39); h.face(w=1.06, jaw=1.12, cheek=1.15, chin=1.05, brow=.8, nose=(1.1, 1.15, 0), nosew=1.2, lips=(.8, .85), smile=.2, op=(38, 28), iris='#5a4024', age=.7, eye=(.098, .288, .063)); h.brows(HR, w=1.4, arch=.2); short_hair(h, HR, ln=.085, sweep=.8, part=.2, seed=12, messy=.1); t = top(h, W, sleeve=1., neck='open', hem=1.30, tuck=True, loose=1., belly=1.1, collar=W, slot=3, wv='cotton', cuff=W2); L_ = trousers(h, W, wv='twill', fit=1.14, slot=4); belt(h, '#3a2418', '#c8a040', on=L_, y=1.395, off=.016); h.hands(); shoes(h, W, '#3a3028', 'smart')
    added(h, 'gl', lambda: glasses(h, '#3a2a1e', shape='square')); added(h, 'ms', lambda: tache_only(h, HR, L=1.05, full=1.1)); added(h, 'wc', lambda: waistcoat(h, W, belly=1.1, slot=6)); added(h, 'jk', lambda: jacket(h, W, open_=.105, open2=.16, hem=1.08, off=.044, belly=1.1, collar='lapel', slot=6, buttons=2, bcol='#4a3a2a')); added(h, 'ti', lambda: tie_(h, t, '#8a2030')); return lite(h)
def cm3():
    """an old fella in a cardigan"""
    h = Human('cm3', skin=SK, hs=1.55, fat=.3, arm=.92, sh=.36); h.face(w=.99, long=1.03, cheek=1.0, jaw=1.02, chin=1.12, nose=(1.25, 1.35, -.4), nosew=1.2, lips=(.6, .7), smile=.5, op=(38, 32), roll=-2, iris='#6a8a9a', age=1.5, bags=.8, ear=1.2, blush=.6); h.brows(HR, w=1.55, arch=.7, ang=-.2); f = h.face_; P = h.P; horseshoe(h, HR, seed=8)
    t = top(h, W, sleeve=1., neck='open', hem=1.30, tuck=True, loose=.7, belly=.8, collar=W, slot=3, snug=1); L_ = trousers(h, W, wv='twill', fit=1.18, slot=4); belt(h, '#3a2416', '#a8a8a0', on=L_, y=1.395, off=.014); jacket(h, W, open_=.105, open2=.16, hem=1.12, off=.036, belly=.8, collar='band', wide=.020, wv='knit', buttons=4, bcol='#5a4a3a', cuff=W2, slot=6, lining='#a8a49c', part='cardi'); h.hands(); shoes(h, W, '#3a3028', 'smart', big=1.06); added(h, 'gl', lambda: glasses(h, '#8a7a50', gold=True, y=-.010, z=.012)); added(h, 'cap', lambda: flat_cap(h, W)); return lite(h)
def flat_cap(h, col):
    P = h.P; k = h.hk; p = h.M.part('hat', kind='cloth', wv='twill', rough=.9, sheen=.4, tris=1000, res=.0100, bone='head', twin=True, inside=0, slot=7, cav=.3, scale=1.); p.col(col, tone(col, -.12), [1, 1]); p.noise('fbm', 6, .005, True); p.ball(P(0, .475, -.010), V(.262, .125, .300) * k, rot(8)); p.ball(P(0, .490, .135), V(.215, .070, .170) * k, rot(16), k=.05); p.cut('box', P(0, .425 - .5, 0), V(.8, .5, .8), rot(5), rd=.002, k=.010, kc=.001); p.fan([P(0, .435, .16)] + [P(math.sin(a) * .170, .438 - .030 * math.sin(a) ** 2, .19 + math.cos(a) * .120) for a in np.linspace(-1.4, 1.4, 11)], .012, k=.02, bone='head'); return p
def cm4():
    """a lad in a hoodie"""
    h = Human('cm4', skin=SK, hs=1.62, sh=.385); h.face(w=.98, jaw=1.0, chin=.98, nose=(.95, 1.0, .1), nosew=1.25, lips=(1.15, 1.2), smile=.3, op=(36, 26), iris='#3a2618', eye=(.099, .287, .068)); h.brows(HR, w=1.2, arch=.3); ears_out(h, curls(h, HR, r=.268, n=190, curl=.021, seed=6, low=.17, front=.485)); t = top(h, W, sleeve=1., neck='open', hem=1.10, loose=1.8, r=1.12, cuff=W2, slot=3); hood_down(h, t, W, .124); pouch(t, W, y=1.36); strings(h, t, '#f8f8f8', L_=.20); L_ = trousers(h, W, wv='cotton', fit=1.16, slot=4, seams=False, ruck=1.3, cuff=.12); h.hands(); shoes(h, W, '#f0ece4', 'trainer', big=1.05); added(h, 'hp', lambda: phones(h, '#c4121c')); added(h, 'gl', lambda: glasses(h, '#141416', lens='#101014', shape='shades')); return lite(h)
def cm5():
    """a big fella in a polo and shorts"""
    h = Human('cm5', skin=SK, hs=1.78, fat=1., arm=1.32, sh=.43, hip=.215, head=1.04); h.face(w=1.12, long=.97, jaw=1.25, cheek=1.45, chin=.95, brow=.8, nose=(1., 1.1, 0), nosew=1.35, lips=(.9, 1.), smile=.7, op=(36, 28), iris='#4a6a4a', blush=.7, neck=1.35, eye=(.099, .290, .061)); h.brows(HR, w=1.45, arch=.4); crop(h, HR, front=.480, w=1.10); t = top(h, W, sleeve=.42, neck='open', hem=1.12, loose=1.5, belly=2.1, r=1.12, collar=W, slot=3, trim=W2); h.arms(frm=.38, r=1.05); L_ = trousers(h, W, wv='twill', fit=1.36, short=.66, slot=4); calves(h); h.hands(); shoes(h, W, '#f0ece4', 'trainer', big=1.12); added(h, 'cap', lambda: capp(h, W, slot=7)); added(h, 'bd', lambda: beard(h, HR, L=.13, rows=6)); added(h, 'gl', lambda: glasses(h, '#26262e', shape='square')); return lite(h)
def calves(h, r=1.12):
    p = h.M.part('calves', kind='skin', wv='grain', rough=.52, coat=.05, tris=700, res=.0115, twin=True, bone='shinL', slot=1, inside=.03, sheen=.1, cav=.05, sig=.05); p.col(h.skin, tone(h.skin, -.06)); K = h.q['shinL']; T = V(K[0], .15, -.01); p.limb(K + V(0, .22, 0), K, .105 * r, .090 * r, bone='legL'); p.limb(K, T, .088 * r, .060 * r, bone='shinL', k=.02); p.ball(lerp(K, T, .32) - V(0, 0, .026), V(.080, .17, .080) * r, bone='shinL', k=.05); s_ = h.M.part('socks', kind='cloth', wv='knit', rough=.9, sheen=.3, tris=300, res=.0110, twin=True, bone='shinL', slot=0, inside=.02, scale=.7, lod=.5); s_.col('#f0eee8', '#d8d4cc'); s_.limb(lerp(K, T, .62), T - V(0, .04, 0), .078 * r, .066 * r, bone='shinL'); return p
def cm6():
    """a rocker"""
    h = Human('cm6', skin=SK, hs=1.68, sh=.385); h.face(w=.98, long=1.04, jaw=1.08, chin=1.1, brow=1., nose=(1.15, 1.2, 0), lips=(.8, .9), smile=-.1, op=(38, 27), iris='#6a8a5a', age=.3, eye=(.097, .289, .063)); h.brows(HR, w=1.35, arch=.2, ang=.3); long_hair(h, HR, L=.40, part_x=0., wave=.024, locks=11, seed=14, vol=1.03); beard(h, HR, L=.12, rows=6); t = top(h, W, sleeve=.16, neck='crew', hem=1.10, loose=1.1, r=.80, slot=3); jacket(h, W, open_=.13, open2=.19, hem=1.17, off=.034, collar='lapel', kind='leather', wv='grain', rough=.38, coat=.45, slot=6, fold=1.2); L_ = trousers(h, W, fit=.98, slot=4, stitch='#cfc8ba'); belt(h, '#17141a', SLV, on=L_, y=1.39, off=.014); h.hands(); shoes(h, W, '#2a2620', 'boot', lace='#8a8478', low=True); added(h, 'gl', lambda: glasses(h, '#141416', lens='#101014', shape='shades')); return lite(h)
def cm7():
    """a suit"""
    h = Human('cm7', skin=SK, hs=1.58, sh=.395); h.face(w=.97, long=1.02, jaw=1.12, chin=1.15, brow=.8, nose=(1.05, 1.15, 0), lips=(.75, .85), smile=.4, op=(36, 26), iris='#4a5a7a', eye=(.097, .289, .063)); h.brows(HR, w=1.25, arch=.3, ang=.2); short_hair(h, HR, ln=.10, sweep=.25, part=.25, seed=21, messy=.04, lift=.045); t = top(h, W, sleeve=1., neck='open', hem=1.30, tuck=True, loose=.5, collar=W, slot=3); tie_(h, t, '#a01c28'); L_ = trousers(h, W, wv='twill', fit=1.05, slot=6, seams=False); jacket(h, W, open_=.075, open2=.10, hem=1.06, off=.040, collar='lapel', slot=6, buttons=2, bcol='#3a3a40', cuff=None); h.hands(); shoes(h, W, '#2a2620', 'smart'); added(h, 'gl', lambda: glasses(h, '#17171c', shape='square')); added(h, 'bd', lambda: beard(h, HR, L=.04, rows=4, thick=.018)); return lite(h)
def cm8():
    """a builder"""
    h = Human('cm8', skin=SK, hs=1.78, fat=.25, arm=1.18, sh=.405); h.face(w=1.04, jaw=1.2, chin=1.1, cheek=1.05, brow=1., nose=(1.1, 1.15, 0), nosew=1.2, lips=(.8, .85), smile=.4, op=(37, 27), iris='#4a6a8a', stub='#6a5040', age=.5, eye=(.098, .288, .062)); h.brows(HR, w=1.5, arch=.3); crop(h, HR); t = top(h, W, sleeve=.72, neck='open', hem=1.12, loose=1.3, belly=.7, collar=W, slot=3, wv='twill', cuff=W2); h.arms(frm=.68, r=1.05); v = waistcoat(h, '#e8f030', belly=.7, open_=.05, v=.22, hem=1.16, slot=0, off=.026, trim='#c8d020', part='hivis'); v.o.update(wv='cotton', rough=.7); S_ = ('#dfe4ea', '#aab0b8'); [v.paint('box', V(0, y, 0), V(.8, .030, .8), rd=.001, col=S_, kc=.004) for y in (1.34, 1.50)]
    with v: v.paint('box', V(.205, 1.95, 0), V(.030, .42, .8), rd=.001, col=S_, kc=.004)
    L_ = trousers(h, W, wv='twill', fit=1.18, slot=4, ruck=1.2); belt(h, '#6a4426', '#c8a040', on=L_, y=1.39, off=.016, w=.036); h.hands(); shoes(h, W, '#3a3028', 'work', lace='#e8d8b0', big=1.12); P = h.P; k = h.hk; H_ = h.M.part('hat', kind='plain', rough=.28, coat=.6, tris=1400, res=.0100, bone='head', twin=True, inside=0, slot=7, cav=.2, scale=1.); H_.col('#f4f0ea', '#d8d4cc'); c = P(0, .415, -.025); H_.ball(c, V(.268, .262, .300) * k); H_.cut('box', c - V(0, .5, 0), V(.8, .5, .8), rot(-4), rd=.002, k=.006); H_.cyl(c - V(0, .008, 0), c + V(0, .012, 0), .285 * k, .275 * k, rd=.006, flat=(1., 1.14), k=.008); H_.ball(c + V(0, .004, .20), V(.200, .016, .175) * k, rot(9), k=.012); H_.limb(c + V(0, .262, -.12), c + V(0, .240, .14), .030, .030, (.9, .8), k=.03)
    with H_: H_.limb(c + V(.085, .240, -.12), c + V(.085, .215, .14), .014, .014, k=.02)
    return lite(h)
def cf1():
    """long hair, tee and jeans"""
    h = Human('cf1', fem=1, skin=SK, hs=1.45); h.face(w=.95, nose=(.92, .96, .3), lips=(1.15, 1.2), smile=.8, op=(33, 26), roll=5, iris='#5a7a4a', lash=.6, blush=.5, eye=(.099, .289, .071)); h.brows(HR, w=.95, arch=.9); long_hair(h, HR, L=.58, part_x=.05, wave=.020, locks=12, seed=31); tee(h, sleeve=.24, neck='v', vneck=.05, hem=1.16, loose=1.15, r=.84); h.hands(nails='#f0a0b0'); jeans(h, fit=.98); shoes(h, W, '#f0ece4', 'trainer'); added(h, 'jk', lambda: jacket(h, W, open_=.120, open2=.17, hem=1.22, off=.044, collar='lapel', slot=6, buttons=4, bcol='#c8a878', wv='denim')); added(h, 'gl', lambda: glasses(h, '#3a2a2e')); return lite(h)
def cf2():
    """off to the office"""
    h = Human('cf2', fem=1, skin=SK, hs=1.42); h.face(w=.96, nose=(1., 1., .1), lips=(1.2, 1.25), lipc='#c04050', smile=.4, op=(35, 27), roll=5, iris='#4a3a2a', lash=.8, shadow='#c09a90', blush=.4, eye=(.099, .289, .069)); h.brows(HR, w=1., arch=1., ang=.1); hr = long_hair(h, HR, L=.16, part_x=.09, wave=.0, locks=12, seed=41, vol=1.10); t = top(h, W, sleeve=1., neck='open', hem=1.32, tuck=True, loose=.5, collar=W, slot=3, wv='none'); t.o.update(sheen=.6, rough=.5); gown(h, W, part='skirt', top_=1.46, low=.74, r1=.335, folds=6, amp=.003, th=.060, slot=4, wv='twill', oval=.86, pw=.36); bare_legs(h, SK); h.hands(nails='#c03040'); heels(h, W); added(h, 'jk', lambda: jacket(h, W, open_=.090, open2=.12, hem=1.20, off=.036, collar='lapel', slot=6, buttons=1, bcol='#3a3a40')); added(h, 'gl', lambda: glasses(h, '#17171c', shape='square')); return lite(h)
def cf3():
    """curls and a summer dress"""
    h = Human('cf3', fem=1, skin=SK, hs=1.45); h.face(w=.97, nose=(.92, .95, .3), nosew=1.2, lips=(1.4, 1.45), lipc='#c04a58', smile=1., op=(32, 26), roll=5, iris='#5a3a20', lash=.8, blush=.6, eye=(.099, .289, .072)); h.brows(HR, w=1., arch=1.); curls(h, HR, r=.330, n=120, curl=.046, seed=9, low=-.02, front=.505); sb = shoulders(h, 2.02); h.arms(frm=0., into=sb); q = top(h, W, sleeve=0., neck='open', hem=1.40, tuck=False, loose=1.15, slot=3, bust=1.1); q.cut('box', V(0, 1.985 + .5, 0), V(.9, .5, .9), rot(-4), rd=.002, k=.012, kc=.004, col=W2)
    with q: q.cut('ball', h.q['armL'] + V(-.015, -.035, 0), V(.095, .130, .110), along(h.ad), k=.03, kc=.004, col=W2); a, _ = hit(q, V(.135, 1.955, .8), -Zf, .9); b, _ = hit(q, V(.115, 1.955, -.8), Zf, .9); dress_straps(h, sb, a, b, W)
    h.top_ = q; gown(h, W, part='dress', top_=1.52, low=.62, r1=.42, folds=10, amp=.030, th=.070, slot=3); sash(h, W2, y=1.498, w=.036, on=q, off=.034, slot=6); bare_legs(h, SK); h.hands(nails='#e86a80'); shoes(h, W, '#d8c8b0', 'smart', big=.92); added(h, 'ho', lambda: [hoop(h, h.P(g * .250, .175, -.005), .040, .0055) for g in (1, -1)]); added(h, 'gl', lambda: glasses(h, '#141416', lens='#1a1014', shape='shades', r=.068)); return lite(h)
def dress_straps(h, sb, a, b, col, slot=3):
    """thin straps that lie on the shoulder all the way over, from the front of the dress (a) to the back of it (b)"""
    Q = np.array([snapto(sb, x) for x in curve([a + V(0, .05, 0), V(.137, 2.12, .13), V(.136, 2.23, .02), V(.130, 2.17, -.11), b + V(0, .05, 0)], 30)]); N = np.array(normals(sb, Q)); E = np.vstack([[a + V(0, -.02, 0)], Q + N * .017, [b + V(0, -.02, 0)]]); N = np.vstack([[N[0]], N, [N[-1]]])
    for _ in range(12): E[1:-1] = E[1:-1] * .5 + (E[:-2] + E[2:]) * .25; N[1:-1] = N[1:-1] * .5 + (N[:-2] + N[2:]) * .25
    for i in range(3, len(E) - 3): c = snapto(sb, E[i]); n = normals(sb, [c])[0]; E[i] += n * max(0, .0165 - float(np.dot(E[i] - c, n)))
    for _ in range(3): E[1:-1] = E[1:-1] * .5 + (E[:-2] + E[2:]) * .25
    g = h.M.part('straps', kind='cloth', wv='cotton', rough=.85, sheen=.3, tris=620, res=.0080, twin=True, inside=0, slot=slot, bone='chest', scale=.7, lod=.6); g.col(col, tone(col, -.12)); up = lambda q: nrm(N[int(np.argmin(np.linalg.norm(E - q, axis=1)))]); g.lock(list(E), [.021] * len(E), up=up, flat=(1.1, .45), n=44, lines=0, k=.004, bones=['chest']); return g
def cf4():
    """out for a run"""
    h = Human('cf4', fem=1, skin=SK, hs=1.45, arm=.98); h.face(w=.95, nose=(.95, 1., .2), lips=(1., 1.1), smile=.6, op=(33, 26), roll=4, iris='#4a80a0', lash=.45, blush=.9, eye=(.099, .289, .069)); h.brows(HR, w=1., arch=.7); ponytail(h, HR); sb = shoulders(h, 2.00); h.arms(frm=0., into=sb); q = top(h, W, sleeve=0., neck='open', hem=1.205, tuck=False, loose=1.15, slot=3, bust=1.05, wv='knit', noseam=True); q.o.update(rough=.5); q.cut('ball', V(0, 2.16, .10), V(.115, .150, .20), k=.02, kc=.004, col=W2)
    with q: q.cut('ball', h.q['armL'] + V(.012, .0, 0), V(.105, .180, .120), along(h.ad), k=.03, kc=.004, col=W2)
    h.top_ = q; trousers(h, W, wv='knit', fit=.92, slot=4, seams=False, pockets=False, ruck=.4, fold=.5); h.hands(); shoes(h, W, '#f0ece4', 'trainer', big=1.02); added(h, 'hp', lambda: phones(h, '#f0f0f4')); added(h, 'cap', lambda: capp(h, W, slot=7)); added(h, 'jk', lambda: jacket(h, W, open_=.095, open2=.13, hem=1.18, off=.040, collar='stand', slot=6, zip_='#c8ccd4', wv='knit')); return lite(h)
def cf5():
    """somebody's nan"""
    h = Human('cf5', fem=1, skin=SK, hs=1.42, arm=.95, fat=.3, sh=.335); h.face(w=1.0, cheek=1.15, jaw=1.05, chin=1., nose=(1.1, 1.15, -.1), nosew=1.15, lips=(.9, .95), lipc='#b8505a', smile=1., op=(37, 32), roll=-1, iris='#6a8aa0', lash=.3, age=1.4, bags=.6, blush=.9, eye=(.098, .288, .064)); h.brows(HR, w=1., arch=.9, ang=-.3); bun(h, HR); t = top(h, W, sleeve=1., neck='crew', hem=1.30, tuck=True, loose=.7, bust=1.2, slot=3); gown(h, W, part='skirt', top_=1.47, low=.42, r1=.385, folds=10, amp=.016, th=.070, slot=4, wv='twill'); bare_legs(h, SK); jacket(h, W, open_=.105, open2=.16, hem=1.14, off=.036, collar='stand', wv='knit', buttons=4, bcol='#f0e8d8', cuff=W2, slot=6, lining='#a8a49c', part='cardi'); h.hands(); shoes(h, W, '#5a4a3a', 'smart', big=.98); added(h, 'gl', lambda: glasses(h, '#b08a40', gold=True, y=-.008, z=.012)); return lite(h)
def cf6():
    """a headscarf and a long coat"""
    h = Human('cf6', fem=1, skin=SK, hs=1.42); h.face(w=.95, nose=(1.02, 1.05, 0), lips=(1.15, 1.2), smile=.7, op=(34, 26), roll=6, iris='#5a3a1e', lash=.9, shadow='#b08a7a', blush=.4, eye=(.099, .289, .071), ear=0); h.brows('#3a2a22', w=1.05, arch=.9); h.M.parts[-1].o['slot'] = 0; P = h.P; f = h.M.part('scarf', kind='cloth', wv='cotton', rough=.7, sheen=.5, tris=2600, res=.0100, bone='head', twin=True, inside=0, slot=2, cav=.45, k=.05, sig=.05, scale=1.1); f.col(W, tone(W, -.22), [1, 0]); f.noise('folds', 11, .009, True, ax=(.5, 1, .4), w=2.); f.ball(P(0, .355, -.045), (.258, .282, .292)); f.limb(P(0, .16, -.05), P(0, -.05, -.045), .215, .190, (1.05, 1.), k=.08, bone='neck'); f.ball(P(0, .055, .090), (.150, .095, .110), k=.06, bone='neck'); f.cut('ball', P(0, .258, .235), (.186, .226, .220), k=.02, kc=.002); f.cut('ball', P(0, .30, .02), (.205, .235, .215), k=.01, kc=.002)
    r_ = [P(math.sin(a) * .190, .256 + math.cos(a) * .228, .150 + .05 * math.cos(a) - .050 * abs(math.sin(a))) for a in np.linspace(0, 2 * math.pi, 29)]; [f.limb(a, b, .024 if a[1] > CH + .22 else .031, .024 if b[1] > CH + .22 else .031, k=.016, bone='head' if a[1] > CH + .12 else 'jaw') for a, b in zip(r_, r_[1:])]; f.limb(V(-.20, 2.23, -.05), V(.05, 2.18, .13), .075, .085, (1.1, .6), side=(0, 1, .3), k=.05, bone='chest'); f.limb(V(.05, 2.18, .13), V(.17, 1.95, .19), .080, .055, (1.1, .45), side=(1, .6, 0), k=.05, bone='chest')
    t = top(h, W, sleeve=1., neck='high', hem=1.30, tuck=True, loose=.6, slot=6); h.top_ = t; robe_(h); trousers(h, W, wv='twill', fit=1.05, slot=4); h.hands(); shoes(h, W, '#5a4a3a', 'smart', big=.95); added(h, 'gl', lambda: glasses(h, '#3a2a2e')); return lite(h)
def robe_(h):
    """the skirts of a long coat, with a belt"""
    gown(h, W, part='coat', top_=1.53, low=.50, r1=.385, folds=8, amp=.016, th=.075, slot=6, wv='twill', pw=.5); t = h.top_; t.o['wv'] = 'twill'; sash(h, W2, y=1.50, w=.034, on=t, off=.018, slot=6, knot=18, tails=.34); [t.ball(q + n * .004, V(.015, .015, .010), along_z(n), k=.002, kc=.003, col=('#4a4038', '#2a241e'), n=Z5) for q, n in (hit(t, V(0, y, .8), -Zf, .9) for y in (2.0, 1.86, 1.72))]; return t
def cf7():
    """a punk"""
    h = Human('cf7', fem=1, skin=SK, hs=1.48); h.face(w=.95, nose=(.92, .96, .4), lips=(1.2, 1.25), lipc='#4a1a2a', smile=-.1, op=(37, 26), roll=6, iris='#6a9a8a', lash=1., shadow='#3a2a3a', blush=.2, eye=(.099, .289, .071)); h.brows(HR, w=.85, arch=1.1, ang=.45); crop(h, HR, side=.24, back=.10); f = h.face_; m = h.M.part('mohawk', kind='hair', rough=.5, tris=2200, res=.0100, bone='head', cav=.5, sheen=.3, inside=0, slot=2, k=.014, scale=1., lod=.8); m.col(HR, tone(HR, -.35), [1, 0]); m.noise('lock', 1, .005); S_ = Scalp(h); n = 17
    for i in range(n):
        t = i / (n - 1); a = math.radians(48 + 140 * t); d = V(0, math.sin(a), math.cos(a)); q = S_.c + S_.r * d * 1.0; g = nrm(d / S_.r); ln = (.10 + .15 * math.sin(min(1, .15 + t * 1.05) * math.pi)) * (1.1 if i % 2 else .94)
        for x in (-1, 0, 1): b = q + V(x * .022, 0, 0) - g * .012; dd = nrm(g + V(x * .22, 0, 0) + V(0, .10, -.18 * t)); m.lock([b, b + dd * ln * .55, b + dd * ln * (1 - .15 * abs(x))], [.030, .026, .005], up=(1, 0, 0), flat=(1.05, .85), n=6, lines=2.6, bone='head', col=(tone(HR, .08 * ((i + x) % 3 - 1)), tone(HR, -.35)))
    sb = shoulders(h, 2.10, tuck=True); sb.pr = [r for r in sb.pr if not (r['i'][1] == 1 and r['i'][0] == 2)]; h.arms(frm=0., into=sb); sb.cut('box', V(0, 1.34 - .5, 0), V(.5, .5, .5), k=.01, kc=.001); q = top(h, W, sleeve=0., neck='open', hem=1.62, tuck=False, loose=1.25, slot=3, bust=1.05); q.cut('ball', V(0, 2.17, .08), V(.110, .120, .20), k=.02, kc=.004, col=W2)
    with q: q.cut('ball', h.q['armL'] + V(.010, .0, 0), V(.100, .170, .120), along(h.ad), k=.03, kc=.004, col=W2)
    h.top_ = q; from family import rip; L_ = trousers(h, W, fit=.98, slot=4, stitch='#cfc8ba', twin=False); [rip(L_, (x, y, 0), w, col='#b8907a') for x, y, w in ((.20, .74, .06), (-.20, .80, .055), (.19, .98, .045), (-.19, .55, .05))]; belt(h, '#17141a', SLV, on=L_, y=1.40, off=.014); h.hands(nails='#17141a'); shoes(h, W, '#2a2620', 'boot', lace='#d8c840', low=True, big=1.08); spike_choker(h); added(h, 'jk', lambda: jacket(h, W, open_=.135, open2=.19, hem=1.47, off=.036, collar='lapel', kind='leather', wv='grain', rough=.38, coat=.45, slot=6)); return lite(h)
def spike_choker(h):
    ck = h.M.part('choker', kind='leather', rough=.35, coat=.5, tris=300, res=.0085, bone='neck', twin=True, inside=0, slot=0, scale=.7, lod=.5); ck.col('#0c0a0e'); ck.like(h.face_, .009, bone='neck'); ck.keep('box', V(0, 2.300, 0), V(.3, .020, .3), k=.003, kc=.001); sp = []
    for i in range(10): a = 2 * math.pi * i / 10; d = V(math.sin(a), 0, math.cos(a)); q, n = hit(ck, V(0, 2.300, -.04) + d * .4, -d, .4); sp += [(q, d)] if q is not None else []
    spikes(h, sp, l=.038, r=.012, bone='neck')
def cf8():
    """a big lass in a tunic"""
    h = Human('cf8', fem=1, skin=SK, hs=1.55, fat=.9, arm=1.3, sh=.37, hip=.225, head=1.03); h.face(w=1.10, long=.98, cheek=1.45, jaw=1.15, chin=.92, nose=(.92, .95, .3), nosew=1.15, lips=(1.2, 1.3), lipc='#c04a5a', smile=1.1, op=(33, 27), roll=5, iris='#4a7a6a', lash=.7, blush=.8, neck=1.2, eye=(.100, .289, .069), ear=0); h.brows(HR, w=1.05, arch=1.); hr = long_hair(h, HR, L=.34, part_x=.08, wave=.036, locks=12, seed=51, vol=1.05); t = top(h, W, sleeve=.55, neck='v', vneck=.07, hem=.98, loose=1.5, belly=2.0, bust=1.5, r=.80, slot=3); h.arms(frm=.51, r=1.05); trousers(h, W, wv='knit', fit=1.24, slot=4, seams=False, pockets=False, ruck=.6); h.hands(nails='#e05a70'); shoes(h, W, '#f0ece4', 'trainer', big=1.02); added(h, 'gl', lambda: glasses(h, '#5a2a3a')); added(h, 'jk', lambda: jacket(h, W, open_=.125, open2=.20, hem=1.12, off=.046, belly=2.0, collar='lapel', wv='denim', slot=6, sleeve=.95)); return lite(h)
