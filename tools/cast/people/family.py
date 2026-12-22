"""Jizzelle, Big Wad, Dribbles and Spermaid: Cumhead's own kind, from his pictures of them."""
from drops import *
from women import shoulders
RED = '#c4121c'; BLK = '#1a161b'; LIME = '#9aff2a'
def px(x, y): return ((x - 64) / 64 * .82, -(y - 64) / 64 * .82 + .033)
def pxs(*q): return [px(a, b) for a, b in q]
def pic(n=256): im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); return im, ImageDraw.Draw(im)
def fishnet(h, f=13., w=.13, col='#140a0e'):
    """crossed lines wound round each leg"""
    c = C(col); x0 = h.hip
    def d(P, N, o): a = np.arctan2(P[:, 0] - x0, P[:, 2]) * .11; y = P[:, 1]; k = np.zeros(len(P)); [np.maximum(k, np.clip((w - abs(((a * s + y) * f) % 1 - .5) * 2) * 14, 0, 1), out=k) for s in (1, -1)]; k = k[:, None]; o[:, 3:6] = o[:, 3:6] * (1 - k) + c * k
    return d
def bare_legs(h, col, top_=1.30, low=.25, dye=None, **o):
    p = h.M.part('legs', **{**dict(kind='skin', wv='none', rough=.5, coat=.08, tris=1300, res=.0115, k=.04, twin=True, cav=.05, pc=.4, slot=1, sig=.05, sheen=.1, bone='legL', inside=.03), **o}); p.col(col, tone(col, -.06)); G = h.q['legL']; K = h.q['shinL']; T = V(K[0], .16, -.01); s = 1.0 if h.fem else 1.1
    p.limb(G + V(-.004, .02, 0), K, .122 * s, .078 * s, bone='legL'); p.ball(lerp(G, K, .35) + V(.012, 0, .012), V(.112, .22, .112) * s, bone='legL', k=.05); p.limb(K, T, .078 * s, .052 * s, bone='shinL'); p.ball(lerp(K, T, .30) - V(0, 0, .024), V(.070, .16, .070) * s, bone='shinL', k=.05); p.ball(K + V(0, .004, .022), V(.062, .066, .060) * s, bone='shinL', k=.03); p.ball(V(0, 1.30, 0), V(.24, .13, .17), bone='hips', k=.05); p.cut('box', V(0, top_ + .5, 0), V(.9, .5, .9), k=.004)
    if dye: p.o['dye'] = dye
    h.legs_ = p; return p
def bow(h, at, col=RED, s=1., n=None, part='bow', bone='head'):
    """a ribbon bow: two full loops, a knot, two tails"""
    p = h.M.part(part, kind='cloth', wv='cotton', rough=.45, coat=.15, sheen=.6, tris=1000, res=.0095, bone=bone, cav=.4, inside=0, solo=True, slot=0, scale=.9, lod=.7); p.col(col, tone(col, -.25), [1, 0]); p.noise('folds', 26, .004, True, ax=(1, .2, 0), w=1.5); n = nrm(n if n is not None else V(at[0], .15, .55)); B = along_z(n); c = V(at); f = lambda x, y, z: c + B @ V(x, y, z) * s; up = lambda q: n
    for g in (1, -1): p.lock([f(.012 * g, .004, .012), f(.085 * g, .062, .034), f(.165 * g, .058, .022), f(.176 * g, -.018, .012), f(.095 * g, -.048, .020), f(.012 * g, -.006, .012)], [.022, .040, .046, .044, .036, .022], up=up, flat=(1.15, .42), n=18, lines=0, bone=bone, k=.014); p.ball(f(.112 * g, .006, .010), V(.070, .044, .020) * s, B, k=.02, col=(tone(col, -.35), tone(col, -.45)), kc=.02); p.lock([f(.012 * g, -.014, .012), f(.050 * g, -.090, .024), f(.085 * g, -.165, .016)], [.022, .030, .036], up=up, flat=(1.15, .30), n=9, lines=0, bone=bone, k=.010)
    p.ball(c + n * .024 * s, V(.030, .036, .026) * s, B, k=.012); return p
def hoop(h, c, r, t=.0085, axis=(1, 0, 0), part='rings', bone='head'):
    nm = [p.name for p in h.M.parts]; p = h.M.parts[nm.index(part)] if part in nm else h.M.part(part, kind='metal', rough=.18, metal=1., tris=700, res=.0068, scale=.6, bone=bone, inside=0, solo=True, slot=0, lod=.5, cav=.1, norags=False)
    if part not in nm: p.col(SLV, tone(SLV, -.2))
    p.ring(c, r, t, axis=axis, bone=bone, k=.001); return p
def jizzelle():
    D = dict(lu=.37, ll=.34, tor=.37, shW=.17, hipW=.09, au=.215, al=.19, arm=.04, hand=.072, leg=.06, neck=.03); SK = '#f4c6cc'; h = Human('jizzelle', fem=1, skin=SK, hs=1.65); f = drop_head(h, SK, r=.62)
    toon_face(h, eyes=((*px(46, 62), .111, .143, .032, -.032), (*px(84, 60), .111, .143, .032, -.032)), brows=((pxs((34, 32), (46, 26), (58, 30)), [.006, .0115, .007]), (pxs((72, 28), (86, 23), (98, 30)), [.007, .0115, .006])), mouth=(pxs((50, 92), (66, 98.5), (86, 91)), [.010, .016, .014]), lashes=1., nose=(.50, -.13), open_=(.05, -.40, .125, .085)); h.line(pxs((83, 87), (90, 90), (88, 96)), [.006, .012, .006])
    for (q, B, rx, ry) in h.eyeq: f.paint('ball', q + B @ V(0, ry * .72, 0), V(rx * 1.30, ry * .62, .06), B, col=('#ff86c4', '#f070b0'), w=.85, kc=.022)
    for x, y in (px(27, 84), px(101, 81)): q, g = h.on2(x, y); f.paint('ball', q, V(.080, .050, .05), col='#ff7aa0', w=.5, kc=.035)
    R = np.random.RandomState(1); [f.paint('ball', h.on2(*px(24 + a, 92 + b))[0], .0085, col='#dc7882', w=.6, kc=.004) for a, b in ((0, 0), (6, 4), (-2, 6), (78, -2), (83, 2))]
    bow(h, h.c + V(-.46, .52, .27), RED, 1.25, n=V(-.75, .30, .62)); [hoop(h, h.c + V(g * .548, -.375, .06), .094, .0115, axis=(1, 0, .35 * g)) for g in (1, -1)]
    # her chest, the corset with its red lacing, the skirt over a red one
    sb = shoulders(h, 1.98); q = top(h, BLK, sleeve=0., neck='open', tuck=False, hem=1.36, loose=.9, bust=1.35, fold=.25, wv='twill', kind='cloth', part='corset', slot=0, rough=.5); h.top_ = q; q.cut('box', V(0, 1.965 + .5, 0), V(.9, .5, .9), rot(-4), rd=.002, k=.012, kc=.004, col=RED); q.cut('ball', V(0, 1.965, .20), V(.050, .050, .20), k=.03, kc=.004, col=RED)
    with q:
        q.cut('ball', h.q['armL'] + V(-.015, -.035, 0), V(.095, .130, .110), along(h.ad), k=.03, kc=.004, col=RED)
        for xs in ((.060, .056, .054), (.150, .140, .165)): Q = [snapto(q, V(x, y, .25)) for x, y in zip(xs, (1.86, 1.62, 1.40))]; q.chain(Q, [.0085] * 3, n=9, k=.004, kc=.003, col=RED)
        for i in range(6): y = 1.44 + i * .072; a = snapto(q, V(.048, y, .3)); b = snapto(q, V(-.048, y + .058, .3)); m = snapto(q, (a + b) / 2 + V(0, 0, .02)) + V(0, 0, .004); q.chain([a, m, b], [.0068] * 3, n=6, k=.002, kc=.002, col=RED); q.ball(a, .0085, k=.002, kc=.002, col=SLV)
    r0 = u_width(h, 1.44) + .014; gown(h, BLK, part='skirt', top_=1.47, low=1.045, r0=r0, r1=.46, folds=16, amp=.030, pw=1.1, th=.075, slot=0, wv='twill', oval=.86); gown(h, RED, part='skirt2', top_=1.42, low=.985, r0=r0 - .01, r1=.475, folds=22, amp=.028, pw=1.1, th=.075, slot=0, oval=.86, tris=1500); belt(h, RED, None, y=1.462, w=.012, on=q, off=.014, part='waistline')
    s_ = h.M.parts[[p.name for p in h.M.parts].index('skirt')]; E = lambda x, y: (lambda g: g if g is not None else V(x, y, .25))(hit(s_, V(x, y, .9), -Zf, 1.)[0]) + V(0, 0, .014); [hoop(h, E(g * .20, 1.32), .034, .0070, axis=(0, 0, 1), part='chainr', bone='skF1') for g in (1, -1)]; links(h, E(-.20, 1.29), E(.20, 1.29), sag=.13, link=.017, bone='skF1'); links(h, E(.22, 1.30), E(.36, 1.17), sag=.05, link=.015, bone='skL1')
    # the cropped jacket
    j = jacket(h, BLK, part='jacket', open_=.215, open2=.235, hem=1.70, off=.030, collar='stand', sleeve=.80, lining='#7a0c14', cuff=RED, pockets=False, slot=0, fold=.8, lapcol=BLK); jacket_trim(h, j, .215, 1.70, RED, .235); badge(h, j); h.arms(frm=.76); bare_legs(h, SK, dye=fishnet(h), low=.4)
    b = h.M.part('garter', kind='leather', rough=.4, coat=.3, tris=420, res=.0085, twin=True, bone='legL', inside=0, slot=0, scale=.7, wfrom=h.legs_, lod=.5); b.col('#141014', '#0a080a'); b.like(h.legs_, .008, bone='legL'); b.keep('box', V(0, .905, 0), V(.6, .022, .6), k=.004); hoop(h, V(h.hip, .905, .128), .026, .0055, axis=(0, 0, 1), part='chainr', bone='legL'); hoop(h, V(-h.hip, .905, .128), .026, .0055, axis=(0, 0, 1), part='chainr', bone='legR')
    bu = [p for p in h.M.parts if p.name == 'bust'][0]; ck = links(h, V(-.140, 2.240, .002), V(.140, 2.240, .002), sag=.075, link=.019, bone='neck', part='choker', out=2.6, on=bu, n=13); ge = h.M.part('gem', kind='eye', rough=.06, coat=1., tris=160, res=.0075, bone='chest', inside=0, solo=True, slot=0, scale=.8, lod=.5); ge.col('#d0101c', '#700810'); z = hit([p for p in h.M.parts if p.name == 'bust'][0], V(0, 2.10, .8), -Zf, .9)[0]; ge.ball(z + V(0, 0, .010), (.030, .036, .020)); hoop(h, z + V(0, 0, .006), .036, .0075, axis=(0, 0, 1), part='chainr', bone='chest')
    gloves(h); w = h.wrist; [links(h, w + V(0, .0, .062) * 1, w + V(0, .0, -.062), sag=g * .02, link=.014, bone='handL', part='brace', out=2.) for g in (1, -1)]; platform(h, '#141015', RED, RED, top_=.52, straps=True); return h.fit(**D)
def jacket_trim(h, j, o, hem, col, o2=None):
    """a line of colour down both edges of the opening and along the bottom"""
    with j:
        Q = []
        for y in np.linspace(2.12, hem + .012, 10): x = lerp(o, o2 or o, (2.42 - y) / (2.42 - hem + .1)); g = hit(j, V(x + .020, y, .8), -Zf, .9)[0]; Q.append(snapto(j, V(x + .003, y, (g[2] if g is not None else .2))))
        j.chain(Q, [.0095] * 4, n=14, k=.003, kc=.003, bone='chest', col=(col, tone(col, -.2)))
        P_ = []
        for a in np.linspace(28, 180, 14): d = V(math.sin(math.radians(a)), 0, math.cos(math.radians(a))); g = hit(j, V(0, hem + .016, 0) + d * .8, -d, .8)[0]; P_ += [g] if g is not None else []
        for a, b in zip(P_, P_[1:]): j.limb(a, b, .0095, .0095, k=.003, kc=.003, bone='chest', col=(col, tone(col, -.2)))
def badge(h, j):
    im = Image.new('RGBA', (256, 170), '#12040a'); d = ImageDraw.Draw(im); d.rectangle((6, 6, 249, 163), outline='#d8b050', width=9); a = text_img('THE\nDROP', 220, 112, fg='#f0c860'); im.alpha_composite(a, (18, 14)); a = text_img('NIGHTCLUB', 220, 34, fg='#e0b858'); im.alpha_composite(a, (18, 124)); z, n = hit(j, V(-.235, 1.955, .8), -Zf, .9)
    if z is None: return
    b = h.M.part('badge', kind='metal', rough=.35, metal=.3, tris=80, res=.0090, bone='chest', inside=0, solo=True, slot=0, scale=2.2, lod=.5, cav=0, pc2=0); b.col('#12040a'); B = along_z(n); b.box(z + n * .008, (.062, .041, .007), B, rd=.004); b.decal(im, z + n * .012, B, .122, .080, .03, wear=0)
def skull_pic(n=300):
    im, d = pic(n); k = n / 128; e = lambda x, y, a, b, c: d.ellipse(((x - a) * k, (y - b) * k, (x + a) * k, (y + b) * k), fill=c); I = '#17121a'; e(64, 54, 40, 37, I); d.rounded_rectangle((42 * k, 74 * k, 86 * k, 108 * k), 6 * k, fill=I); e(49, 56, 11, 12.5, '#e8e0d0'); e(79, 56, 11, 12.5, '#e8e0d0'); d.polygon([(64 * k, 68 * k), (57 * k, 81 * k), (71 * k, 81 * k)], fill='#e8e0d0'); [d.rectangle(((47 + i * 9.2) * k, 90 * k, (51 + i * 9.2) * k, 104 * k), fill='#e8e0d0') for i in range(4)]; return im
def plaid(n=256, a='#a8141e', b='#1a0a0e', c='#e8a0a0'):
    im = Image.new('RGBA', (n, n), a); o = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(o); s = n // 4
    for i in range(0, n, s): d.rectangle((i, 0, i + s * .42, n), fill=(*[int(b[j:j + 2], 16) for j in (1, 3, 5)], 150)); im.alpha_composite(o); o = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(o); d.rectangle((0, i, n, i + s * .42), fill=(*[int(b[j:j + 2], 16) for j in (1, 3, 5)], 150)); im.alpha_composite(o); o = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(o); d.line((i + s * .72, 0, i + s * .72, n), fill=(*[int(c[j:j + 2], 16) for j in (1, 3, 5)], 130), width=4); d.line((0, i + s * .72, n, i + s * .72), fill=(*[int(c[j:j + 2], 16) for j in (1, 3, 5)], 130), width=4)
    im.alpha_composite(o); return im
def plaid_dye(f=6.5, a='#a8141e', b='#1c0a0e', c='#e09898', tilt=.0):
    A, B_, C_ = C(a), C(b), C(c)
    def d(P, N, o): u = np.arctan2(P[:, 0], P[:, 2]) * .32 * f; v = P[:, 1] * f; k = (((u % 1) < .42) * .5 + ((v % 1) < .42) * .5)[:, None]; l = np.maximum(abs((u % 1) - .72) < .035, abs((v % 1) - .72) < .035)[:, None] * .5; q = A * (1 - k) + B_ * k; q = q * (1 - l) + C_ * l; o[:, 3:6] = q * (.35 + .65 * o[:, 6:7]) * (.8 + .2 * o[:, 3:6].mean(1, keepdims=True) / (o[:, 3:6].mean() + 1e-6))
    return d
def patch(p, at, w, hh, im, d=-Zf):
    """a square of cloth sewn on"""
    q, n = hit(p, V(at) - V(d) * .6, d, 1.2); B = along_z(n); p.decal(im, q, B, w, hh, .10, wear=.05); p.det = True; c = [q + B @ V(x * w / 2, y * hh / 2, 0) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for a, b in zip(c, c[1:] + c[:1]):
        for t in np.linspace(.06, .94, 7): m = snapto(p, lerp(a, b, t)); e = nrm(b - a) * .012; p.limb(m - e, m + e, .0034, .0034, k=.001, kc=.002, bone=p.bone, col='#d8c8b8')
    p.det = False
def rip(p, at, w, d=-Zf, col='#3a3034'):
    q, n = hit(p, V(at) - V(d) * .6, d, 1.2); B = along_z(n); p.cut('ball', q, (w, .016, .020), B @ rot(0, 0, 8), k=.008, kc=.006, col=(col, tone(col, -.4))); p.det = True; [p.limb(q + B @ V(x * w, .014, .004), q + B @ V(x * w * 1.05, -.014, .004), .0026, .0026, k=.001, kc=.002, col='#8a8084') for x in np.linspace(-.8, .8, 6)]; p.det = False
def bigwad():
    D = dict(lu=.37, ll=.37, tor=.47, shW=.25, hipW=.125, au=.27, al=.24, arm=.066, hand=.092, leg=.088, neck=.035); SK = '#ddd0bc'; LTH = '#1a161c'; h = Human('bigwad', skin=SK, hs=1.85, arm=1.22, sh=.43, hip=.205, fat=.55); f = drop_head(h, SK, r=.72, coat=.45)
    toon_face(h, eyes=((*px(46, 63), .105, .118, .024, -.030), (*px(84, 63), .105, .118, -.024, -.030)), pie=0, brows=((pxs((23, 37), (43, 40), (61, 52)), [.012, .034, .012]), (pxs((105, 37), (85, 40), (67, 52)), [.012, .034, .012])), mouth=(pxs((46, 104), (54, 95), (66, 92.5), (78, 95), (86, 101)), [.008, .019, .020, .019, .008]), nose=(.52, -.15, 1.05), open_=(.02, -.42, .115, .070))
    I = h.ink; E = h.M.part('lids', kind='plain', rough=.30, coat=.45, tris=360, res=.0105, bone='browL', cav=0, pc2=0, inside=0, solo=True, slot=1, lod=.7, scale=.8); E.col(SK, tone(SK, -.08))
    for (q, B, rx, ry), n, g in zip(h.eyeq, 'RL', (1, -1)): Bz = B @ rot(0, 0, -20 * g); E.half(q - B[:, 2] * .006, (rx * 1.16, ry * 1.16, .066), ry * .20, Bz, bone='brow' + n, k=.004); I.limb(q + Bz @ V(-rx * 1.06, ry * .20, .046), q + Bz @ V(rx * 1.06, ry * .20, .046), .0135, .0135, bone='brow' + n, k=.002); W = [p for p in h.M.parts if p.name == 'eyes'][0]; W.ball(q + B @ V(-rx * .02 + g * .012, -.012, .040), (.020, .020, .010), B, bone='pup' + n, k=.001)
    for a, b in ((pxs((60, 29), (62, 39)), [.006, .009]), (pxs((68, 29), (66, 39)), [.006, .009])): h.line(a, b)
    sc_ = h.M.part('scar', kind='plain', rough=.5, tris=260, res=.0085, bone='head', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.4, scale=.7); sc_.col('#8a5a4c', '#6a4038'); [h.line(a, [.005, .012, .005], part=sc_, up_=.002) for a in (pxs((22, 76), (28, 82), (34, 88)), pxs((34, 76), (28, 82), (22, 88)))]
    R = np.random.RandomState(3)
    for i in range(70): x, y = R.uniform(36, 94), R.uniform(103, 122); q, g = h.on2(*px(x, y)); (f.paint('ball', q, .0070, col='#5a463c', w=.75, kc=.004) if q is not None else None)
    # the mohawk, from his brow over the top and down the back
    m = h.M.part('mohawk', kind='hair', rough=.5, tris=2800, res=.0112, bone='head', cav=.5, sheen=.3, inside=0, slot=0, k=.016, scale=.9, lod=.8); C1 = '#c8121e'; m.col(C1, tone(C1, -.45), [1, 0]); m.noise('lock', 1, .006); n = 27
    for i in range(n):
        t = i / (n - 1); a = math.radians(42 + 172 * t); d = V(0, math.sin(a), math.cos(a)); q, g = hit(f, h.c + d * 1.9, -d, 1.9); 
        if q is None: continue
        g = V(0, g[1], g[2]) if abs(g[0]) < .5 else nrm(V(0, d[1], d[2])); g = nrm(g + d * .5); ln = (.20 + .19 * math.sin(min(1, .12 + t * 1.1) * math.pi)) * (1.10 if i % 2 else .94)
        for x in (-1, 0, 1): b = q + V(x * .030, 0, 0) - g * .022; dd = nrm(g + V(x * .22, 0, 0) + V(0, .16, -.20 * t)); m.lock([b, b + dd * ln * .55, b + dd * ln * (1.05 - .18 * abs(x))], [.044, .037, .0055], up=(1, 0, 0), flat=(1.05, .85), n=6, lines=2.6, bone='head', col=(tone(C1, .10 * ((i + x) % 3 - 1)), tone(C1, -.45)))
    for y, z, r in ((.02, .06, .072), (.22, -.03, .058), (-.17, .14, .050)): e, g = hit(f, h.c + V(-1.4, y * .72, z), V(1, 0, 0), 1.4); hoop(h, e + V(-.004, -r * .3, 0), r, .0125)
    a, g = h.on2(.30, -.41); d = nrm(V(.62, -.06, .60)); c = h.M.part('cig', kind='plain', rough=.7, tris=160, res=.0085, bone='head', inside=0, solo=True, slot=0, scale=.7, lod=.6, cav=0); c.col('#f6f2ea'); c.cyl(a - d * .02, a + d * .30, .0225, .0225, rd=.004); c.paint('cyl', a - d * .05, a + d * .075, .04, col=('#d88a3a', '#b86a24'), kc=.003); c.paint('ball', a + d * .315, .040, col=('#4a4442', '#ff6a20'), kc=.01); e = h.M.part('ember', kind='glow', glow=2.5, tris=40, res=.0085, bone='head', inside=0, solo=True, slot=0, scale=.4, lod=.4); e.col('#ff5a18', g=1.); e.ball(a + d * .302, .0205)
    # the skull tee, the leather over it
    t = top(h, '#e4ded0', sleeve=0., neck='crew', hem=1.18, loose=1.2, belly=.6, twin=False, part='tee', slot=0, fold=.8); z = hit(t, V(0, 1.80, .9), -Zf, 1.)[0][2]; t.decal(skull_pic(), V(0, 1.80, z), None, .36, .36, .16, wear=.10); [rip(t, (x, y, 0), .045, col='#8a7a70') for x, y in ((-.12, 1.42), (.10, 1.36), (.02, 1.30))]
    j = jacket(h, LTH, open_=.200, open2=.235, hem=1.16, off=.040, belly=.6, collar='lapel', sleeve=.97, kind='leather', wv='grain', rough=.34, coat=.55, slot=0, lining='#0c0a0e', buttons=6, bcol=SLV, pockets=True, fold=1.15); J = lambda x, y: max((hit(w, V(x, y, .9), -Zf, 1.) for w in (j, h.lapel_)), key=lambda r: -9 if r[0] is None else r[0][2])
    sp = []
    for g in (1, -1):
        for i, (x, y, zz) in enumerate(((.20, 2.27, .02), (.27, 2.24, .03), (.34, 2.20, .035), (.41, 2.14, .03), (.24, 2.25, -.07), (.33, 2.20, -.06))): q, n_ = hit(j, V(x * g, 2.6, zz), V(0, -1, 0), .7); sp += [(q, nrm(n_ + V(g * .25, .4, 0)))] if q is not None else []
        for x, y in ((.205, 2.115), (.250, 2.02), (.215, 1.93)): q, n_ = J(x * g, y); sp += [(q, nrm(n_ + V(g * .35, .4, 0)))] if q is not None else []
    spikes(h, sp, l=.095, r=.026); badges(h, J)
    trousers(h, '#19161b', wv='denim', fit=1.42, flare=.1, cuff=.20, twin=False, ruck=1.2, slot=0, stitch='#3a343c'); L_ = h.legs_; P_ = plaid(); L_.bone = 'legL'; patch(L_, (.22, .98, 0), .16, .15, P_); L_.bone = 'legR'; patch(L_, (-.20, .92, 0), .17, .15, P_); L_.bone = 'shinL'; patch(L_, (.20, .52, 0), .13, .15, P_); L_.bone = 'shinR'; patch(L_, (-.21, .50, 0), .14, .15, P_); L_.bone = 'legR'; rip(L_, (-.23, .72, 0), .075); L_.bone = 'legL'; rip(L_, (.24, .74, 0), .080); L_.bone = 'shinL'; rip(L_, (.22, .38, 0), .06); L_.bone = 'hips'
    belt(h, '#0e0c10', SLV, y=1.40, w=.036, on=h.legs_, off=.016, bk=(.066, .050)); waist_shirt(h); links(h, V(-.10, 1.36, .30), V(-.36, 1.28, .05), sag=.20, link=.024); gloves(h, cuffr=1.05); bracelet(h); platform(h, '#17141a', '#3a2a2c', RED, big=1.42, top_=.30, hh=.10, grey='#6a6a74', studs=False); return h.fit(thick=1.08, **D)
def badges(h, J):
    b = h.M.part('badges', kind='metal', rough=.25, metal=.2, coat=.8, tris=420, res=.0085, bone='chest', inside=0, solo=True, slot=0, scale=1.1, lod=.4, cav=.1); b.col('#c4121c')
    for x, y, r, c1, c2 in ((.29, 1.96, .040, '#c4121c', '#f1e7d0'), (-.29, 1.97, .038, '#1a2a6a', '#f1e7d0'), (-.27, 1.84, .034, '#f1e7d0', '#c4121c')):
        q, n = J(x, y)
        if q is None: continue
        B = along_z(n); b.ball(q + n * .006, V(r, r, .012), B, k=.001, kc=.001, col=c1); b.paint('ball', q + n * .018, V(r * .50, r * .50, .014), B, col=c2, kc=.002)
def waist_shirt(h):
    """the plaid shirt tied round his waist"""
    p = h.M.part('plaid', kind='cloth', wv='twill', rough=.85, sheen=.3, tris=1500, res=.0115, bone='hips', cav=.4, inside=0, slot=0, k=.02, sig=.05); p.col('#a8141e', tone('#a8141e', -.1), [1, 0]); p.noise('folds', 12, .006, True, ax=(1, .3, .2), w=2.2); p.like(h.legs_, .030, bone='hips'); p.keep('box', V(0, 1.30, -.26), V(.7, .115, .36), rd=.03, k=.03, kc=.001); q, n = hit(h.legs_, V(.6, 1.36, .16), nrm(V(-1, 0, -.45)), .8); c = q + n * .03; p.ball(c, V(.050, .054, .044), k=.02)
    for a, l, w in ((V(.05, -1, .10), .46, .085), (V(.16, -1, -.12), .40, .075)): d = nrm(a); p.lock([c, c + d * l * .45 + n * .03, c + d * l], [.034, w * .8, w], up=n, flat=(1.1, .28), n=10, lines=0, bone='legL', k=.02)
    p.o['dye'] = plaid_dye(); return p
def bracelet(h):
    p = h.M.part('cuffs', kind='leather', wv='grain', rough=.35, coat=.4, tris=420, res=.0095, bone='foreR', inside=0, slot=0, scale=.8, lod=.5, solo=True); p.col('#120e12', '#080608'); X = V(-1, 1, 1); d = h.ad * X; a = h.wrist * X - d * .085; r = h.jacket_.sleeve_r + .012; p.cyl(a - d * .040, a + d * .040, r, r, rd=.008); p.cut('cyl', a - d * .1, a + d * .1, r - .012, k=.003); s_ = np.cross(d, Zf)
    for i in range(10): t = 2 * math.pi * i / 10; p.ball(a + (Zf * math.cos(t) + s_ * math.sin(t)) * (r + .002), .0125, k=.002, kc=.002, col=(SLV, tone(SLV, -.3)))
def smiley(n=360, col=LIME):
    im, d = pic(n); k = n / 128; c = lambda x, y, r: ((x - r) * k, (y - r) * k, (x + r) * k, (y + r) * k); L_ = lambda q, w: d.line([(a * k, b * k) for a, b in q], fill=col, width=int(w * k), joint='curve'); d.ellipse(c(64, 50, 34), outline=col, width=int(5.5 * k))
    for i in range(12): a = i / 12 * 6.283; L_([(64 + math.cos(a) * 34, 50 + math.sin(a) * 34), (64 + math.cos(a) * 42, 50 + math.sin(a) * 42)], 5.5)
    for x in (50, 78): L_([(x - 7, 36), (x + 7, 50)], 5); L_([(x + 7, 36), (x - 7, 50)], 5)
    L_([(43, 64), (50, 57), (57, 65), (64, 57), (71, 65), (78, 57), (85, 64)], 5)
    for x, y, l in ((40, 80, 20), (62, 84, 32), (84, 80, 14)): d.rounded_rectangle(((x - 3.5) * k, y * k, (x + 3.5) * k, (y + l) * k), 3 * k, fill=col); d.ellipse(c(x, y + l, 5.5), fill=col)
    return im
def spiral_pic(n=256):
    im = Image.new('RGBA', (n, n), LIME); d = ImageDraw.Draw(im); c = n / 2
    for r in (.92, .62, .32): d.ellipse((c - r * c, c - r * c, c + r * c, c + r * c), outline='#10180a', width=int(n * .062))
    d.ellipse((c - .10 * c, c - .10 * c, c + .10 * c, c + .10 * c), fill='#10180a'); return im
def sign_pic(kind, n=200):
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = n / 2
    if kind == 'star': P_ = [(c + math.cos(-math.pi / 2 + i * math.pi / 5) * (.36 if i % 2 else .88) * c, c * 1.05 + math.sin(-math.pi / 2 + i * math.pi / 5) * (.36 if i % 2 else .88) * c) for i in range(10)]; d.line(P_ + P_[:2], fill=LIME, width=int(n * .075), joint='curve')
    else: s = n / 4.4; [d.rectangle((s * .2 + x * s, s * .2 + y * s, s * .2 + (x + 1) * s, s * .2 + (y + 1) * s), fill=LIME) for x in range(4) for y in range(4) if (x + y) % 2]
    return im
def dribbles():
    D = dict(lu=.29, ll=.29, tor=.36, shW=.19, hipW=.095, au=.215, al=.19, arm=.046, hand=.074, leg=.07, neck=.025); SK = '#f2cf9e'; h = Human('dribbles', skin=SK, hs=1.7, fat=.25); f = drop_head(h, SK, r=.62)
    toon_face(h, eyes=((*px(46, 66), .111, .135, -.040, -.016), (*px(84, 64), .111, .135, -.040, -.016)), brows=((pxs((38, 47), (48, 42.5), (60, 45)), [.007, .015, .010]), (pxs((70, 45), (84, 41), (98, 46)), [.010, .016, .007])), mouth=(pxs((42, 93), (48, 88), (55, 94), (62, 88), (68, 94), (74, 88), (81, 94), (87, 89)), [.010, .016, .016, .016, .016, .016, .010]), nose=(.50, -.14), open_=None); t = h.M.part('tongue', kind='skin', rough=.25, coat=.7, tris=260, res=.0090, bone='jaw', inside=0, solo=True, slot=0, scale=.9, lod=.6); q, g = h.on2(*px(61, 97)); t.col('#ff8aa8', '#f07090'); B = along_z(g); t.ball(q + g * .012 - V(0, .022, 0), V(.066, .072, .024), B, k=.01); t.ball(q + g * .020 - V(0, .062, -.004), V(.062, .058, .026), B, k=.02); t.cut('limb', q + g * .044, q + g * .040 - V(0, .080, 0), .006, .005, k=.006, kc=.005, col='#c44a6a')
    for x, y in (px(27, 86), px(101, 83)): q, g = h.on2(x, y); f.paint('ball', q, V(.072, .046, .05), col='#e8906a', w=.45, kc=.035)
    [f.paint('ball', h.on2(*px(a, b))[0], .0088, col='#c8825a', w=.6, kc=.004) for a, b in ((25, 80), (31, 85), (23, 88), (101, 78), (106, 83))]
    # the goggles up on his forehead
    s_ = h.M.part('strap', kind='leather', wv='grain', rough=.45, coat=.3, tris=1000, res=.0110, bone='head', inside=0, slot=0, scale=.8, lod=.7); s_.col('#1c1a1e', '#0e0c10'); Q = []
    for i in range(41): a = 2 * math.pi * i / 40; y = .43 * 2 + .15 * math.cos(a); d = V(math.sin(a), 0, math.cos(a)); g, n = hit(f, V(0, CH + y, 0) + d * 1.2, -d, 1.2); Q.append((g, n))
    for (a, n1), (b, n2) in zip(Q, Q[1:]): s_.limb(a + n1 * .010, b + n2 * .010, .054, .054, (1., .30), side=n1, k=.004); [s_.limb(a + n1 * .020 + V(0, g_ * .038, 0), b + n2 * .020 + V(0, g_ * .038, 0), .0125, .0125, k=.003, kc=.002, col=LIME) for g_ in (1, -1)]
    g, n = Q[30]; B = along_z(n); k_ = h.M.part('buckles', kind='metal', rough=.25, metal=1., tris=300, res=.0095, bone='head', inside=0, solo=True, slot=0, scale=.7, lod=.4); k_.col(SLV, tone(SLV, -.25)); k_.box(g + n * .026, (.080, .078, .012), B, rd=.006); k_.cut('box', g + n * .036, (.054, .052, .014), B, rd=.004, k=.003); k_.box(g + n * .030, (.010, .070, .010), B, rd=.004, k=.002)
    G = h.M.part('goggles', kind='metal', rough=.40, metal=.7, tris=1800, res=.0110, bone='head', inside=0, slot=0, scale=1.05, cav=.3, solo=True, lod=.8); G.col('#4a4a54', '#2c2c34'); gl_ = h.M.part('lens', kind='plain', rough=.08, coat=1., glow=.5, tris=200, res=.0110, bone='head', inside=0, solo=True, slot=0, scale=1.8, lod=.6, cav=0, pc2=0); gl_.col(LIME, LIME, g=.7); ends = []
    for g_ in (1, -1):
        o, n = hit(f, V(g_ * .236, CH + .94, 1.2), -Zf, 1.6); n = nrm(V(g_ * .20, .42, 1.)); B = along_z(n); R_ = .200; o = o - n * .02; G.cyl(o - n * .03, o + n * .135, R_ * .96, R_, rd=.012); G.ring(o + n * .140, R_ * .97, .042, axis=n, k=.012); G.cut('cyl', o + n * .125, o + n * .3, R_ * .80, k=.006); G.ring(o + n * .150, R_ * .80, .0165, axis=n, k=.002, kc=.002, col=(SLV, tone(SLV, -.2)))
        for i in range(8): a = 2 * math.pi * i / 8 + .3; q = o + B @ V(math.cos(a) * R_ * .98, math.sin(a) * R_ * .98, .180); G.ball(q, .0195, k=.002, kc=.002, col=(SLV, tone(SLV, -.25)))
        gl_.ball(o + n * .122, V(R_ * .80, R_ * .80, .026), B); gl_.decal(spiral_pic(), o + n * .15, B, R_ * 1.58, R_ * 1.58, .08, wear=0, glow=.5); ends.append(o + n * .10 - V(g_, 0, 0) * R_ * .95); G.box(o + V(g_ * R_ * 1.08, 0, 0) + n * .05, (.040, .062, .060), B, rd=.012, k=.01)
    G.limb(ends[0], ends[1], .038, .038, k=.02)
    # the long black tee, striped sleeves under it, trip pants with straps, pouches and a chain
    T_ = '#1a161c'; p = top(h, T_, sleeve=.40, neck='crew', trim=LIME, hem=1.06, loose=2.0, r=1.25, belly=.3, twin=False, part='tee', slot=0); z = hit(p, V(0, 1.80, .9), -Zf, 1.)[0][2]; p.decal(smiley(), V(0, 1.80, z), None, .40, .40, .16, wear=.04); m = TOPM; e = h.q['armL'] + h.ad * .96 * .40
    for g_ in (1, -1): X = V(g_, 1, 1); p.cyl(e * X - h.ad * X * .034, e * X - h.ad * X * .002, p.sleeve_r + .005, p.sleeve_r + .006, rd=.004, bone='armL' if g_ > 0 else 'armR', k=.003, kc=.002, col=(LIME, tone(LIME, -.15)), n=Z5); p.cut('cyl', e * X - h.ad * X * .06, e * X + h.ad * X * .05, p.sleeve_r - .016, k=.003, kc=.001)
    for y in (1.085, 1.140): p.paint('box', V(0, y, 0), V(.8, .014, .8), rd=.001, col=(LIME, tone(LIME, -.12)), kc=.003)
    s2 = h.M.part('stripes', kind='cloth', wv='cotton', rough=.85, sheen=.3, tris=900, res=.0105, twin=True, bone='foreL', inside=.02, slot=0, scale=.9, sig=.05); s2.col('#16121a', '#0e0a10', [1, 0]); s2.noise('folds', 13, .004, True, ax=h.ad, w=.8); A = h.q['armL']; E = h.q['foreL']; W = h.q['handL']; s2.limb(A + h.ad * .2, E, .092, .086, bone='armL'); s2.limb(E, W + h.ad * .01, .086, .070, bone='foreL', k=.04)
    for i in range(9): c = A + h.ad * (.36 + i * .070); s2.paint('box', c, V(.2, .018, .2), along(h.ad), rd=.001, col=(LIME, tone(LIME, -.12)), kc=.003)
    trousers(h, T_, wv='twill', fit=1.55, flare=.95, cuff=.085, seams=False, ruck=.6, slot=0, twin=False); L_ = h.legs_
    for g_, n in ((1, 'L'), (-1, 'R')):
        Q = [snapto(L_, V(g_ * (h.hip + .015), y, .4)) for y in np.linspace(1.16, .13, 12)]; [L_.limb(a, b, .030, .030, (1., .34), side=Zf, k=.003, kc=.003, bone='legL' if a[1] > .64 else 'shinL', col=(LIME, tone(LIME, -.15)), n=Z5) if g_ > 0 else L_.limb(a, b, .030, .030, (1., .34), side=Zf, k=.003, kc=.003, bone='legR' if a[1] > .64 else 'shinR', col=(LIME, tone(LIME, -.15)), n=Z5) for a, b in zip(Q, Q[1:])]
        u = h.M.part('pouch' + n, kind='cloth', wv='twill', rough=.75, sheen=.2, tris=300, res=.0105, bone='leg' + n, inside=0, slot=0, scale=1.3, solo=True, lod=.6); u.col('#262029', '#1a161c'); q, nn = hit(L_, V(g_ * .62, .90, .22), nrm(V(-g_, 0, -.36)), .7); B = along_z(nrm(nn * V(1, 0, 1))); c = q + B[:, 2] * .040; u.box(c, (.098, .125, .046), B, rd=.018); u.box(c + V(0, .098, 0) + B[:, 2] * .006, (.104, .040, .050), B, rd=.014, k=.004); u.box(c + V(0, .060, 0) + B[:, 2] * .008, (.105, .0075, .051), B, rd=.004, k=.002, kc=.002, col=LIME); u.decal(sign_pic('star' if g_ > 0 else 'check'), c - V(0, .035, 0) + B[:, 2] * .05, B, .12, .12, .05, wear=0); u.ball(c + V(0, .085, 0) + B[:, 2] * .056, .013, k=.002, kc=.002, col=SLV); q, nn = hit(L_, V(g_ * .62, .42, .02), V(-g_, 0, 0), .7); hoop(h, q + nn * .010, .045, .0095, part='chainr', bone='shin' + n)
    links(h, V(.22, 1.10, .27), V(.40, .95, .06), sag=.20, link=.020, bone='legL'); gloves(h); platform(h, '#141016', LIME, LIME, big=1.22, top_=.16, hh=.12, studs=False); return h.fit(**D)
def spermaid():
    D = dict(lu=.30, ll=.30, tor=.36, shW=.17, hipW=.08, au=.20, al=.19, arm=.045, hand=.055, leg=.06, neck=.03); SK = '#f6ead0'; h = Human('spermaid', fem=1, skin=SK, hs=1.45, sh=.33); f = drop_head(h, SK, r=.56, hi=False)
    toon_face(h, eyes=((-.27, .06, .100, .130, .020, -.020), (.27, .06, .112, .146, .020, -.022)), wink='R', brows=((((-.46, .33), (-.29, .43), (-.10, .36)), [.006, .014, .007]), (((.12, .42), (.29, .50), (.46, .40)), [.007, .014, .006])), mouth=(((-.20, -.27), (-.02, -.375), (.20, -.33), (.30, -.24)), [.008, .016, .016, .008]), lashes=.9, open_=(.04, -.36, .11, .08)); W = [p for p in h.M.parts if p.name == 'eyes'][0]
    h.line(((-.44, .02), (-.29, .115), (-.12, .03)), [.010, .018, .010], bone='head'); [h.line(((x, y), (x - .055, y + d_), (x - .10, y + d_ * 1.5)), [.010, .008, .002]) for x, y, d_ in ((-.44, .02, .02), (-.41, .055, .05))]; h.line(((.29, -.215), (.335, -.245), (.32, -.30)), [.005, .010, .005]); q, B, rx, ry = h.eyeq[1]; W.paint('ball', q + B @ V(.020, -.022, .02), V(rx * .84, ry * .84, .05), B, col=('#1aa8b0', '#108088'), kc=.004)
    for x, y in ((-.50, -.13), (.54, -.12)): q, g = h.on2(x, y); f.paint('ball', q, V(.075, .052, .05), col='#ff7a96', w=.55, kc=.03)
    b = shoulders(h, 2.3); b.pr = [r for r in b.pr if not (r['i'][1] == 1)]; b.o.update(tris=1700, kind='plain', rough=.32, coat=.6, slot=1); b.ball(V(0, 1.44, 0), V(.205, .20, .150), bone='hips', k=.08); h.arms(frm=0., into=b); b.cut('box', V(0, 1.37 - .5, 0), V(.4, .5, .4), k=.01, kc=.001); h.hands(kind='plain', rough=.32, coat=.6)
    s_ = h.M.part('bra', kind='cloth', wv='none', rough=.35, coat=.4, tris=700, res=.0090, twin=True, bone='chest', inside=0, slot=0, wfrom=b, scale=.9); K_ = '#17141a'; s_.col(K_, tone(K_, .15), [1, 0]); s_.noise('bands', 30, .0025, True, ax=(.8, .6, 0)); s_.like(b, .010, bone='chest'); s_.keep('ball', V(.112, 1.862, .150), (.112, .092, .20), k=.012); t_ = h.M.part('brab', kind='cloth', rough=.35, coat=.4, tris=420, res=.0085, twin=True, bone='chest', inside=0, slot=0, wfrom=b, scale=.7, lod=.6); t_.col(K_, tone(K_, .15)); t_.like(b, .008, bone='chest'); t_.keep('box', V(0, 1.845, 0), V(.345, .013, .6), k=.004)
    tail(h); return h.fit(**D)
def tail(h):
    """a mermaid's tail in teal scales, curling up behind her to a pink fin"""
    M = h.M; T1 = '#1f9fae'; T2 = '#12707e'; PK = '#f0287e'; pts = [V(0, 1.42, .0), V(0, 1.18, .015), V(0, .88, .045), V(0, .56, .040), V(0, .30, -.030), V(0, .155, -.190), V(0, .185, -.380), V(0, .330, -.510), V(0, .52, -.560)]; rs = [.252, .278, .245, .190, .148, .112, .080, .056, .040]; par = 'hips'
    for i, j in enumerate((2, 3, 4, 5, 6, 7)): M.bone('tail%d' % (i + 1), par, pts[j - 1]); par = 'tail%d' % (i + 1)
    p = M.part('tail', kind='plain', wv='none', rough=.24, coat=.75, tris=2600, res=.0120, twin=True, bone='hips', k=.05, kc=.02, cav=.55, pc=.45, pf=3, pc2=.05, slot=0, sig=.07, inside=.03, scale=1.05, sheen=.2); p.col(T1, T2, [1, 0]); p.noise('scales', 15, .0085, False, s_=.85); C_ = curve(pts, 34); q = np.interp(np.linspace(0, 8, 34), range(9), rs); bn = ['hips', 'hips', 'tail1', 'tail2', 'tail3', 'tail4', 'tail5', 'tail6']
    for i in range(33): p.limb(C_[i], C_[i + 1], q[i], q[i + 1], (1., .88), side=(0, 0, 1) if i < 16 else (0, 1, 0), bone=bn[min(7, int(i / 33 * 8))], k=.05)
    p.paint('box', V(0, .5, .30), V(.12, .9, .30), rd=.02, col=('#5ed0d8', '#2fa8b4'), w=.45, kc=.09); r = M.part('waistb', kind='plain', rough=.24, coat=.75, tris=500, res=.0100, twin=True, bone='hips', k=.010, cav=.4, slot=0, inside=0, scale=.8, lod=.7); r.col('#2fb4c2', T2)
    for i in range(9): a = math.pi * (i + .5) / 9; d = V(math.sin(a), 0, math.cos(a)); g, n = hit(p, V(0, 1.40, 0) + d * .6, -d, .6); r.ball(g + n * .004 - V(0, .02, 0), V(.052, .058, .020), along_z(n), k=.008)
    f = M.part('fin', kind='plain', rough=.3, coat=.6, tris=900, res=.0110, twin=True, bone='tail6', k=.02, cav=.5, pc=.4, slot=0, inside=0, scale=.9); f.col(PK, tone(PK, -.35), [1, 0]); f.noise('strand', 30, .005, ax=(.6, 1, -.2), s_=.1); b = pts[-1]
    with f:
        for a, l, w in ((14, .30, .055), (34, .36, .062), (56, .34, .058), (78, .25, .048)): t = math.radians(a); d = V(math.sin(t), math.cos(t) * .85, -.18); f.lock([b - V(0, .02, 0), b + d * l * .5, b + d * l * 1.05 + V(.02, -.03, 0)], [.030, w, .012], up=(0, .2, 1), flat=(1.2, .30), n=9, lines=2.2, bone='tail6', k=.02)
    return p
