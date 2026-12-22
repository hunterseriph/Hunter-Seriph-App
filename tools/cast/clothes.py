"""Clothes: each piece is its own solid with a cut hem, its folds, seams and fastenings."""
from human import *
TOPM = dict(chest=((0, 1.86, -.005), (.310, .30, .212)), waist=((0, 1.54, .005), (.268, .29, .192)), hips=((0, 1.30, 0), (.288, .24, .218)))
TOPF = dict(chest=((0, 1.86, -.012), (.262, .27, .180)), waist=((0, 1.57, -.002), (.208, .24, .160)), hips=((0, 1.29, -.008), (.292, .25, .226)))
def ridges(p, a, b, r, n, amp, seed=1, side=Zf, k=.03, arc=.8, tilt=.5, bone=None, skew=0.):
    """folds gathered round a limb between a and b (r its radius): at an elbow, a knee, over a boot"""
    R = np.random.RandomState(seed); d = nrm(V(b) - V(a)); s = nrm(V(side) - d * np.dot(side, d)); o = np.cross(d, s)
    for i in range(n):
        t = (i + .5 + R.uniform(-.3, .3)) / n; c = lerp(a, b, t); th = R.uniform(-1.2, 1.2) + skew; sp = arc * R.uniform(.7, 1.25); tl = R.uniform(-tilt, tilt); q = []
        for u in np.linspace(-1, 1, 6): g = th + u * sp; q.append(c + (s * math.cos(g) + o * math.sin(g)) * r * (1.0 - .10 * abs(u) ** 2) + d * (u * tl * r * .8))
        p.chain(q, [amp * .2, amp, amp * 1.15, amp, amp * .2], n=7, k=k, bone=bone)
def seam(p, pts, r=.0035, col=None, n=None, bone=None, stitch=0, scol=None, on=None):
    """a sewn line: a groove with stitches beside it"""
    if on is not None: pts = [snapto(on, q) for q in curve(pts, n or len(pts) * 4)]
    C_ = curve(pts, n or len(pts) * 4); p.det = True
    for i in range(len(C_) - 1): p.cut('limb', C_[i], C_[i + 1], r, r, k=.004, kc=.003, bone=bone, col=col)
    if stitch:
        for i in range(0, len(C_) - 1): a = C_[i]; b = lerp(C_[i], C_[i + 1], .62); p.limb(a + V(0, stitch, 0), b + V(0, stitch, 0), r * .55, r * .55, k=.001, kc=.002, col=scol)
    p.det = False
def snapto(p, q, it=8):
    c = p.c1(); x = np.array(q, F).copy(); d = np.zeros(1, F); g = np.zeros(3, F)
    for _ in range(it): L.evalN(ctypes.byref(c), 1, fp(x), fp(d), 1); L.gradN(ctypes.byref(c), 1, fp(x), fp(g), ctypes.c_float(.006), 1); x = (x - g * d[0] * .9).astype(F).copy()
    return V(x)
def normals(p, Q):
    """which way the surface faces near each point"""
    c = p.c1(); x = np.array(Q, F).copy(order='C'); g = np.zeros_like(x); L.gradN(ctypes.byref(c), len(x), fp(x), fp(g), ctypes.c_float(.012), 1); return [nrm(V(q)) for q in g]
def torso(p, h, m, off=0., belly=0., bust=1., k=.09, tuck=False):
    f = h.fat; O = V(off, off, off)
    for n in ('hips', 'waist', 'chest'):
        c, r = m[n]
        if tuck and n == 'hips': c = V(0, 1.36, 0); r = V(.219, .15, .159) if h.fem else V(.240, .15, .162)
        e = V(.10 * f, 0, .12 * f) if n != 'chest' else V(.05 * f, 0, .05 * f); p.ball(c, V(r) + O + e, bone=dict(hips='hips', waist='spine', chest='chest')[n], k=k)
    if belly: p.ball(V(0, 1.50, .06 + .05 * belly), V(.215 + .06 * belly, .235 + .02 * belly, .175 + .075 * belly) + O, bone='spine', k=.10)
    with p:
        w = h.sh; p.limb(V(.0, 2.095, -.02), V(w - .045, 2.072, -.012), .108 + off if not h.fem else .092 + off, .094 + off if not h.fem else .076 + off, bone='chest', k=.07); p.limb(V(.055, 2.215, -.050), V(w * .78, 2.120, -.022), .060 + off, .066 + off, bone='chest', k=.06)
        if h.fem and bust: p.ball(V(.104, 1.862, .110), V(.108, .100, .098) * (.75 + .25 * bust) + O, bone='chest', k=.05)
        if not h.fem: p.ball(V(.110, 1.93, .100), V(.150, .120, .085) + O, rot(0, 14, -6), bone='chest', k=.10)
    nr = .100 if h.fem else .124; p.limb(V(0, 2.11, -.055), V(0, 2.262, -.078), .150 + off, nr + off * .5, bone='chest', k=.05)
def fold_(p, Q, r, bone, k=.020):
    """a crease pulled across the cloth: found on the cloth itself, so only a soft ridge of it shows"""
    Q = [snapto(p, q) for q in curve(Q, 9)]; N = normals(p, Q); n = len(Q); R = [r * (.35 + .65 * math.sin(math.pi * min(1, (i + .6) / (n - .2)))) for i in range(n)]; p.chain([q - u * s * .30 for q, u, s in zip(Q, N, R)], R, n=n, k=k, bone=bone)
def hollow(p, hem, t=.030, up=.05):
    """the inside of a hem: cut out to follow the cloth, whatever its shape there"""
    a = hit(p, V(.95, hem + .025, 0), V(-1, 0, 0), .95)[0]; f = hit(p, V(0, hem + .025, .95), -Zf, .95)[0]; b = hit(p, V(0, hem + .025, -.95), Zf, .95)[0]
    if a is None or f is None or b is None: return
    x = a[0] - t; z = (f[2] - b[2]) / 2 - t; c = (f[2] + b[2]) / 2; m = 1.
    for i in range(1, 24): # nowhere so wide that it breaks through
        an = 2 * math.pi * i / 24; d = V(math.sin(an), 0, math.cos(an)); q = hit(p, V(0, hem + .025, c) + d * .95, -d, .95)[0]
        if q is not None: m = min(m, (np.linalg.norm(q - V(0, hem + .025, c)) - t) * math.hypot(d[0] / x, d[2] / z))
    x *= m; z *= m; p.cut('cyl', V(0, hem - .2, c), V(0, hem + up, c), x, x - .008, rd=.012, flat=(1, z / x), k=.006, kc=.001)
def top(h, col, part='top', sleeve=1., neck='crew', hem=1.17, loose=1., belly=0., bust=1., fold=1., wv='cotton', trim=None, cuff=None, r=1., twin=True, kind='cloth', collar=None, vneck=0., noseam=False, tuck=False, gather=None, hw=0., **o):
    """a shirt, jumper or jacket body. sleeve: 0 none, .5 to the elbow, 1 to the wrist"""
    M = h.M; q = h.q; p = M.part(part, **{**dict(kind=kind, wv=wv, rough=.86, sheen=.30, tris=2500, res=.0100, k=.05, kc=.012, twin=twin, cav=.26, pc=.35, pf=3, pf2=22, pc2=.035, slot=3, sig=.05, bone='chest', norags=True, inside=.035), **o}); p.col(col, tone(col, -.08), [1, 1, 1]); p.noise('folds', 7.5, .0042 * fold, True, ax=(.35, 1, .25), w=3.2); p.noise('folds', 13, .0024 * fold, False, ax=(-.5, .8, .5), w=3.5); p.noise('fbm', 5, .006 * fold, True); tr = trim or tone(col, -.12)
    m = TOPF if h.fem else TOPM; torso(p, h, m, .016 * loose, belly, bust, tuck=tuck); hem = 1.34 if tuck else hem
    if not tuck and .95 < hem < 1.24: # it hangs straight past the hips, over the top of the trousers
        r_ = m['hips'][1]; wd = max(h.hip + (.146 if h.fem else .142) + .030 * h.fat, r_[0] + .10 * h.fat) + .010 + .008 * loose + hw; h.hemw = wd; zd = r_[2] + .008 + .12 * h.fat; p.cyl(V(0, hem - .06, -.004), V(0, 1.240, -.004), wd, wd * .985, rd=.05, flat=(1, zd / wd), bone='hips', k=.07); p.o['cover'] = p.o['cover'] or ('legs', 'bust', 'arms', 'hands', 'sleeves')
    p.o['cover'] = p.o['cover'] or ('bust', 'arms', 'hands', 'sleeves')
    A = q['armL']; E = q['foreL']; W = q['handL']; d = h.ad; a_ = h.armk * r; ru = ((.074, .068, .056) if h.fem else (.096, .083, .066)); S0 = lambda t: A + d * .96 * t; L1 = sleeve * .96
    if sleeve > 0:
        with p:
            r0 = (ru[0] + .020 * loose) * a_; r1 = (ru[1] + .018 * loose) * a_; r2 = (ru[2] + .016 * loose) * a_; p.ball(A + V(-.026, -.040, 0), V(r0 * .90, r0 * 1.02, r0 * .94), along(d), bone='delL', k=.07)
            if sleeve <= .56: e = S0(sleeve + .10); p.limb(A + d * .06, e, r0 * .97, (r0 * .55 + r1 * .45) * 1.05, bone='armL', k=.06)
            else: p.limb(A + d * .06, E, r0 * .97, r1, bone='armL', k=.06); p.limb(E, S0(sleeve + .06), r1, r2, bone='foreL', k=.05); p.ball(E - Zf * .018, r1 * .92, bone='foreL', k=.04)
    # what a body does to cloth: gathers at the waist, pulls from the armpit, bunches at the elbow
    if fold:
        with p:
            f_ = fold; g_ = fold if gather is None else gather
            for i, (y, z_, a0) in enumerate((((1.47, .175, .7), (1.55, .175, .9)) if tuck else ((1.40, .185, .8), (1.50, .175, 1.0), (1.33, .19, .6))) if g_ else ()): x0 = .05 + .02 * i; c = m['waist'][1][0]; fold_(p, [V(x0, y - .015, z_ + .02 + .14 * belly), V(c * .62, y + .012, z_ * .90 + .10 * belly), V(c * 1.02, y + .030, .02)], .0085 * g_ * a0, 'spine')
            w_ = m['chest'][1][0]
            for y0, z0, dx in ((1.96, .075, .20), (1.90, .095, .16), (1.95, -.075, .20), (1.88, -.085, .16)) if g_ else (): fold_(p, [V(w_ * .97, y0, z0 * .5), V(w_ * .84, y0 - .030, z0 * 1.5), V(w_ * .84 - dx * .55, y0 - .085, z0 * 2.2)], .0062 * g_, 'chest')
            if sleeve > .56: ridges(p, S0(.40), S0(.62), r1 * .98, 6, .013 * f_, 4, side=Zf, bone='foreL', k=.022); ridges(p, S0(sleeve - .22), S0(sleeve - .02), r2 * .99, 5, .011 * f_, 9, bone='foreL', k=.02)
            elif sleeve > 0: ridges(p, S0(.06), S0(sleeve - .06), r0 * .97, 4, .010 * f_, 6, bone='armL', k=.025)
    # hems and openings, cut clean and hollow
    c, r_ = m['hips']; p.cut('box', V(0, hem - .5, 0), V(.9, .5, .9), rd=.002, k=.006 if not tuck else .05, kc=.001); (None if tuck else hollow(p, hem))
    if sleeve > 0:
        with p: e = S0(sleeve); Q = along(d); p.cut('box', e + d * .25, V(.25, .25, .25), Q, rd=.002, k=.006, kc=.001); rr = (r0 * .55 + r1 * .45) * 1.05 if sleeve <= .56 else r2; p.cut('cyl', e - d * .05, e + d * .2, rr - .025, k=.005, kc=.001)
    if not noseam:
        with p:
            if sleeve > 0: e = S0(sleeve); band(p, e - d * .032, d, (rr + .002), .0028, tone(col, -.35), 'foreL' if sleeve > .56 else 'armL')
        hemline(p, m, hem + .035, tone(col, -.35))
    if cuff:
        with p: e = S0(sleeve); p.cyl(e - d * .050, e - d * .001, rr + .007, rr + .005, rd=.006, bone='foreL' if sleeve > .56 else 'armL', k=.004, kc=.003, col=(cuff, tone(cuff, -.1)), n=Z5); p.cut('cyl', e - d * .06, e + d * .05, rr - .010, k=.003, kc=.001)
    p.sleeve_r = rr if sleeve > 0 else 0; p.r0 = r0 if sleeve > 0 else 0; h.top_ = p; h.hem = hem; h.tucked = tuck; neckline(h, p, neck, tr, vneck, collar); return p
def level(p, c, ax, r, up=.004):
    """no cloth stands up behind the collar: flat along its edge (r from the middle), and falling away behind it"""
    for q, n in ((c + ax * up, ax), (c + ax * up + V(0, .30 * r, -r * .96), nrm(V(0, .76, -.65)))): p.keep('box', q - n * 5, V(5, 5, 5), along(n), rd=.002, k=.008, kc=.001)
def band(p, c, d, r, t, col, bone):
    """a row of stitches round a sleeve or a leg"""
    p.det = True; p.cut('ring', c, r, t * 1.15, axis=d, bone=bone, k=.003, kc=.005, col=col, n=Z5); p.det = False
def hemline(p, m, y, col):
    """the row of stitches along the bottom: found on the cloth itself"""
    p.det = True; Q = []
    for i in range(57):
        a = math.pi * i / 56; d = V(math.sin(a), 0, math.cos(a)); g, _ = hit(p, V(0, y, 0) + d * .8, -d, .8)
        if g is not None: Q.append(g)
    with p:
        for i in range(len(Q) - 1): p.cut('limb', Q[i], Q[i + 1], .0034, .0034, k=.003, kc=.005, col=col, n=Z5)
    p.det = False
def neckline(h, p, neck, col, v=0., collar=None):
    P = h.P; F_ = h.fem; nr = (.080 if F_ else .104) + .020; c = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30)); k = .010
    if neck == 'crew' or neck == 'high':
        up = .075 if neck == 'high' else .0; level(p, c, ax, nr + .013, -.014); p.cut('cyl', c - ax * .10, c + ax * .4, nr, nr + .03, k=.006, kc=.001)
        for i in range(1 if neck == 'crew' else 3): p.ring(c + ax * (.030 * i - .004), nr + .012, .0185 if neck == 'crew' else .018, axis=ax, bone='neck' if i else 'chest', k=.006, kc=.004, col=(col, tone(col, -.08)), n=Z5)
        if neck == 'crew': band(p, c - ax * .022, ax, nr + .028, .0025, tone(col, -.35), 'chest')
    elif neck == 'v':
        d = .20 + v; a = V(nr * .98, 2.255, 0); b = V(.004, 2.20 - d, 0); E_ = {g: [hit(p, lerp(a, b, t) * V(g, 1, 1) + V(0, 0, .9), -Zf, 1.)[0] for t in np.linspace(.16, 1, 7)] for g in (1, -1)}; level(p, c, ax, nr + .022); p.cut('cyl', c - ax * .10, c + ax * .4, nr, nr + .03, k=.006, kc=.001); [p.cut('tri', V(-nr * .92, 2.26, z), V(nr * .92, 2.26, z), V(0, 2.215 - d, z), .018, k=.003, kc=.001) for z in np.arange(.02, .44, .021)]
        for g in (1, -1):
            if g > 0 or not p.o['twin']: Q = [snapto(p, q * V(g, 1, 1)) for q in (V(.02, 2.285, -.160), V(nr * .75, 2.275, -.125), V(nr * 1.05, 2.262, -.05), V(nr * 1.08, 2.245, .02))] + [q for q in E_[g] if q is not None]; p.mir = bool(p.o['twin']); p.chain(Q, [.0150] * 4, n=22, bone='chest', k=.014, kc=.003, col=(col, tone(col, -.08))); p.mir = False
        if 'bust' not in [q.name for q in h.M.parts]: # the skin in the opening
            s = h.M.part('bust', kind='skin', wv='grain', rough=.52, coat=.05, tris=760, res=.0110, k=.05, twin=True, cav=.05, pc=.5, pf=4, pc2=.03, slot=1, sig=.05, sheen=.08, scale=.9, bone='chest', inside=0); s.col(h.skin, blend(h.skin, '#c86a4a', .08)); h.fleshed(s); torso(s, h, TOPF if F_ else TOPM, .0, 0, 1.); h.necked(s)
            with s: s.limb(V(.030, 2.150, .062), V(.215, 2.160, .024), .012, .010, bone='chest', k=.03)
            s.keep('box', V(0, 2.09, .20), V(nr + .02, .20 + .5 * d, .26), k=.004, kc=.001)
    elif neck == 'open': level(p, c, ax, nr + .024); p.cut('cyl', c - ax * .10, c + ax * .4, nr + .008, nr + .04, k=.006, kc=.001)
    if collar: shirt_collar(h, p, collar if isinstance(collar, str) else col, nr)
def edge(h, p, v, nr, col):
    """the ribbed edge of a V neck, lying on the cloth"""
    Q = [snapto(p, q) for q in curve([V(.02, 2.285, -.160), V(nr * 1.05, 2.262, -.06), V(nr * .92, 2.205, .080), V(.006, 2.015 - v, .20)], 12)]; p.chain(Q, [.013] * 4, n=14, bone='chest', k=.005, kc=.003, col=(col, tone(col, -.08)))
def lift(p, q, up=.010, it=5):
    """the spot q, moved out if it lies in the cloth or too near to it"""
    c = p.c1(); x = np.array(q, F).copy(); d = np.zeros(1, F); g = np.zeros(3, F)
    for _ in range(it):
        L.evalN(ctypes.byref(c), 1, fp(x), fp(d), 1)
        if d[0] >= up - .0005: break
        L.gradN(ctypes.byref(c), 1, fp(x), fp(g), ctypes.c_float(.010), 1); x = (x + g * (up - d[0])).astype(F).copy()
    return V(x)
def strip(p, A, B, th=.0085, **o):
    """cloth between two rows of points"""
    for a, b, c, d in zip(A, A[1:], B, B[1:]): p.tri(a, b, c, th, **o); p.tri(b, d, c, th, **o)
def shirt_collar(h, p, col, nr, w=.070):
    """a stand, shut at the throat, with the collar folded down over it to its two points (snug: close to the neck, to sit inside a cardigan)"""
    sn = p.o.get('snug', 0); u = .011 if sn else .020; w = w * (.86 if sn else 1)
    c = V(0, 2.255, -.036); ax = nrm(V(0, 1, .22)); o = dict(bone='neck', kc=.003, col=(col, tone(col, -.07)), n=[.3, 0, 0, 0, 0])
    p.cyl(c - ax * .10, c + ax * .036, nr + .021, nr + .018, rd=.006, k=.030, **o); p.cut('cyl', c - ax * .16, c + ax * .12, nr + .003, nr + .006, k=.003, kc=.001); z = lambda x, y: hit(p, V(x, y, .8), -Zf, .9)[0]
    tip = z(.070 if sn else .090, 2.140 if sn else 2.128); tip = tip + V(0, .004, u - .004) if tip is not None else V(.090, 2.13, .17); T = []; B = []
    for a in (180, 160, 140, 120, 100, 80, 62, 46, 30, 9): t = math.radians(a); d = V(math.sin(t), 0, math.cos(t)); T.append(c + ax * .042 + d * (nr + .016)); B.append(lift(p, T[-1] + d * (.006 if sn else .040) - V(0, w, 0), u))
    e = B[5]; B[6] = lift(p, lerp(e, tip, .36), u); B[7] = lift(p, lerp(e, tip, .70), u - .002); B[8] = tip; B[9] = T[9] + V(.004, -.014, .004)
    T, B = curve(T, 28), curve(B, 28); M_ = [(a + b) / 2 + n * .004 for a, b, n in zip(T, B, normals(p, B))]
    with p: strip(p, T, M_, .0080, k=.0008, **o); strip(p, M_, B, .0080, k=.0008, **o)
def trousers(h, col, part='legs', fit=1., cuff=.105, wv='denim', fold=1., rise=1.42, flare=0., pockets=True, stitch=None, seams=True, kind='cloth', ruck=1., slot=4, short=0., gather=None, into=0., slant=-15., **o):
    """trousers or jeans: fit, how wide; cuff, how high they stop; short, shorts that stop at this height; into, tucked into boots that end at this height"""
    M = h.M; q = h.q; F_ = h.fem; p = M.part(part, **{**dict(kind=kind, wv=wv, rough=.9, sheen=.22, tris=2300, res=.0105, k=.05, kc=.012, twin=True, cav=.30, pc=.4, pf=3.5, pf2=24, pc2=.05, slot=slot, sig=.05, bone='hips', norags=True, inside=.035, cover=('top', 'bust', 'corset', 'shirt') if getattr(h, 'tucked', 0) else ('bust',), side=True), **o}); p.col(col, tone(col, .06), [1, 1, 1]); p.noise('folds', 8, .0040 * fold, True, ax=(.3, 1, .4), w=3.); p.noise('fbm', 6, .006 * fold, True); p.noise('folds', 15, .0020 * fold, False, ax=(.5, .8, -.4), w=3.5)
    G = q['legL']; K = q['shinL']; T = V(q['footL'][0], .10, -.030); f = h.fat; w = fit
    p.ball(V(0, 1.30, .0), V(.272 + .10 * f, .170, .200 + .10 * f) if F_ else V(.268 + .10 * f, .165, .196 + .12 * f), bone='hips', k=.06); p.ball(V(0, 1.42, 0), V(.225 if F_ else .262, .11, .172 if F_ else .188) + V(.10 * f, 0, .12 * f), bone='hips', k=.05)
    with p:
        rt = (.142 if F_ else .138) * (.6 + .4 * w) + .03 * f; rk = (.092 if F_ else .100) * w; ra = ((.074 if F_ else .084) + .05 * flare) * w; p.ball(V(.105, 1.245, -.085), V(.130, .130, .125) * (1 + .3 * f) * (1.03 if F_ else .94), bone='hips', k=.05); p.limb(G + V(-.012, -.02, .004), K, rt, rk, bone='legL', k=.055); p.limb(K, T, rk, ra, bone='shinL', k=.05); p.ball(lerp(K, T, .22) - Zf * .022, V(.082, .16, .082) * w, bone='shinL', k=.04); p.ball(K + Zf * .012, rk * .98, bone='shinL', k=.04)
        if fold:
            f_ = fold; g_ = fold if gather is None else gather
            if g_: fold_(p, [V(.05, 1.215, .22), V(.15, 1.240, .20), V(.27, 1.30, .09)], .0085 * g_, 'hips'); fold_(p, [V(.09, 1.150, .18), V(.17, 1.135, .19), V(.30, 1.19, .07)], .0080 * g_, 'legL'); fold_(p, [V(.09, 1.125, -.18), V(.18, 1.085, -.18), V(.29, 1.12, -.06)], .0060 * g_, 'legL')
            if not short: ridges(p, K + V(0, .10, 0), K - V(0, .12, 0), rk * .99, 6, .012 * f_, 3, side=Zf, bone='shinL', k=.024)
            if into: rb = lerp(ra, rk, (into - .10) / (K[1] - .10)); ridges(p, V(T[0], into + .15, -.016), V(T[0], into + .025, -.022), rb + .010, int(6 * ruck), .0165 * f_ * ruck, 8, bone='shinL', k=.02, arc=1.2)
            elif not short: ridges(p, V(T[0], .34, -.024), V(T[0], cuff + .025, -.026), (ra + .004), int(7 * ruck), .0145 * f_ * ruck, 8, bone='shinL', k=.018, arc=1.1)
        if not short and not into and flare < .3 and cuff < .16: p.ball(V(T[0], .185, -.062), V(ra * .97, .165, .088 * (w * .5 + .5)), rot(9), bone='shinL', k=.07) # it breaks over the heel of the shoe
        y = short or into or cuff; sl = 0 if short or into or flare >= .3 else slant; hn = rot(sl) @ V(0, 1, 0); p.cut('box', V(h.hip, y, -.03 if sl else 0) - hn * .3, V(.3, .3, .4), rot(sl), rd=.002, k=.03 if into else .006, kc=.001); a, b = (K, T) if not short else (G, K); t = np.clip((a[1] - y) / (a[1] - b[1]), 0, 1); rr = (rk * (1 - t) + ra * t) if not short else (rt * (1 - t) + rk * t); zc = a[2] * (1 - t) + b[2] * t; (p.cyl(V(T[0], y - .10, zc), V(T[0], y + .05, zc), .062, .066, bone='shinL', k=.012) if into else p.cut('cyl', V(h.hip, y - .1, zc), V(h.hip, y + .05, zc), rr - .019, k=.005, kc=.001))
    p.cut('box', V(0, rise + .3, 0), V(.6, .3, .6), rd=.002, k=.008, kc=.001)
    st = stitch or tone(col, -.4)
    if seams:
        with p:
            Q = [snapto(p, x) for x in curve([V(.262, 1.40, .0), V(.31, 1.25, 0), V(h.hip + rt * .95, 1.00, 0), V(h.hip + rk, .62, .0), V(h.hip + ra, .16, -.01)], 20)]; p.det = True
            for i in range(len(Q) - 1): p.cut('limb', Q[i], Q[i + 1], .0032, .0032, k=.004, kc=.003, col=tone(col, -.35))
            p.det = False; None if into else band(p, V(h.hip, y, lerp(a, b, t)[2]) + hn * .034, hn, rr + .003, .0026, st, 'shinL')
            if pockets: seam(p, [V(.140, 1.405, .20), V(.165, 1.345, .20), V(.250, 1.300, .13)], .0036, st, n=9, bone='hips', on=p); seam(p, [V(.05, 1.35, -.24), V(.17, 1.345, -.24)], .0034, st, n=5, on=p); seam(p, [V(.05, 1.35, -.24), V(.06, 1.22, -.26), V(.11, 1.195, -.26), V(.165, 1.22, -.26), V(.17, 1.345, -.24)], .0030, st, n=14, on=p)
        seam(p, [V(0, 1.40, .24), V(0, 1.30, .25), V(0, 1.16, .20)], .0036, st, n=8, on=p); seam(p, [V(0, 1.40, -.24), V(0, 1.25, -.24), V(0, 1.14, -.14)], .0036, st, n=8, on=p)
    p.cut('box', V(0, .45, 0), V(.022, .50, .8), k=.006, kc=.001); p.o['apart'] = True; p.o['drape'] = not short and not into; h.legs_ = p; h.rise = rise; h.cuffr = rr; return p
def belt(h, col='#2a1a12', buckle='#c8a040', y=None, w=.030, on=None, off=.012, bk=(.040, .030), part='belt', **o):
    """a belt that follows whatever is under it"""
    M = h.M; u = on or h.legs_; y = y or h.rise - .028; p = M.part(part, **{**dict(kind='leather', wv='grain', rough=.52, coat=.12, tris=700, res=.0085, twin=True, slot=0, bone='hips', wfrom=u, cav=.2, inside=0, scale=.8, lod=.8, cover=('top', 'shirt', 'bust', 'corset') if getattr(h, 'tucked', 0) and not on else ('bust',), side=True), **o}); p.col(col, tone(col, -.15)); p.like(u, off, bone='hips'); p.keep('box', V(0, y, 0), V(h.hip + .27, w, .52), k=.006, kc=.001)
    if buckle:
        zs = [(lambda g: g[2] if g is not None else None)(hit(p, V(0, y + e, .8), -Zf, .9)[0]) for e in (0, min(w, bk[1]) * .8, -min(w, bk[1]) * .8)]; z = max(q for q in zs if q is not None); a_ = math.atan2(zs[1] - zs[2], 2 * min(w, bk[1]) * .8) if None not in zs else 0; R_ = rot(math.degrees(a_)); n_ = R_ @ Zf; c0 = V(0, y, z); b = M.part(part + 'b', kind='metal', rough=.28, metal=1., tris=220, res=.0065, twin=True, bone='hips', slot=0, inside=0, solo=True, lod=.4, scale=1.1); b.col(buckle, tone(buckle, -.2)); b.box(c0 + n_ * .005, V(bk[0], bk[1], .009), R_, rd=.006, k=.002); b.cut('box', c0 + n_ * .014, V(bk[0] - .011, bk[1] - .011, .010), R_, rd=.003, k=.002); b.limb(c0 + n_ * .009, c0 + n_ * .011 + V(bk[0] - .004, 0, 0), .0045, .0045, k=.002)
    return p
def shoes(h, col='#c4121c', sole='#f0ece4', kind='trainer', lace='#f4f0e8', toe=None, part='shoes', slot=5, big=1., top_=.19, low=False, kind_=None, **o):
    """trainers, boots or smart shoes, made once and turned over for the other foot"""
    M = h.M; q = h.q; x = h.hip + .012; b = big; lt = kind in ('boot', 'smart', 'work'); p = M.part(part, **{**dict(kind='leather', wv='grain', rough=.38 if lt else .6, coat=.35 if lt else .12, tris=1500, res=.0085, k=.02, kc=.006, twin=True, cav=.25, pc=.35, pf=6, pc2=.05, slot=slot, bone='footL', sig=.03, scale=1.0, sheen=.1), **o}); p.col(col, tone(col, -.12)); p.noise('fbm', 9, .0025, True); (p.o.update(kind='metal', wv='none', metal=.9, rough=.32, coat=0., sheen=0.) if kind_ == 'metal' else None); X = lambda dx, y, z: V(x + dx * b, y, z * b)
    hh = .050 if kind in ('boot', 'work') else .030; bn = 'toeL'
    # the sole: a print with a heel, a little wider than the shoe
    S_ = dict(k=.012, kc=.003, col=(sole, tone(sole, -.1)), n=Z5)
    sole_(p, X, hh, b, S_, kind)
    # the upper
    p.ball(X(.004, hh + .040, .125), V(.082 * b, .058, .092 * b), bone=bn, k=.03, col=(toe or col, tone(toe or col, -.12))); p.limb(X(0, hh + .052, .06), X(0, hh + .082, -.055), .068 * b, .072 * b, (1.02, 1), bone='footL', k=.05); p.ball(X(0, hh + .055, -.085), V(.066 * b, .070, .062 * b), bone='footL', k=.03)
    sl = .87 if kind in ('boot', 'work') and not low and top_ <= .3 else 1.; p.limb(X(0, hh + .10, -.040), X(0, top_ + .05, -.030), .072 * b * (sl + 1) / 2, .074 * b * sl, bone='footL', k=.04) # the ones worn under trousers are slim
    if kind in ('boot', 'work') and top_ > .3: p.o['cover'] = p.o['cover'] or ('legs',); p.o['side'] = p.o['tight'] = True
    if kind in ('boot', 'work') and not low: p.limb(X(0, .16, -.03), X(0, top_ + .16, -.018), .074 * b * sl, .082 * b * sl, bone='shinL', k=.03); y1 = top_ + .115
    else: y1 = top_
    p.cut('box', X(0, y1 + .3, -.03), V(.3, .3, .4), rot(-6, 0, 0), rd=.002, k=.008, kc=.001); p.cut('cyl', X(0, y1 - (.016 if low else .06), -.03), X(0, y1 + .1, -.02), .062 * b * sl, k=.008, kc=.001)
    p.ring(X(0, y1 - .010, -.028), .068 * b * sl, .012, axis=nrm(V(0, 1, .06)), bone='shinL' if kind in ('boot', 'work') and not low else 'footL', k=.010, col=(tone(col, -.18), tone(col, -.3)))
    p.cut('box', V(x, -.5, 0), V(.5, .5, .8), rd=.001, k=.002, kc=.001)
    # the tongue, the laces, the seams
    if lace:
        n = 6 if kind in ('boot', 'work') and not low else 4; p.ball(X(0, hh + .098, .045), V(.036 * b, .024, .055 * b), rot(28), bone='footL', k=.012, col=tone(col, -.2))
        for i in range(n):
            t = i / (n - 1); c = V(0, hh + .090 + .075 * t if n == 4 else hh + .088 + .20 * t, (.092 - .058 * t if n == 4 else .092 - .075 * min(1, t * 1.7))); bn2 = 'footL' if c[1] < .22 else 'shinL'
            for g in (-1, 1): a = snapto(p, X(-.034 * g, c[1], c[2] + .02)); e = snapto(p, X(.034 * g, c[1] + (.012 if n == 4 else .022), c[2] + .014)); m_ = snapto(p, X(0, c[1] + .008, c[2] + .03)) + V(0, .004, .004); p.chain([a, m_, e], [.0062] * 3, n=5, k=.002, kc=.002, bone=bn2, col=(lace, tone(lace, -.15)))
    h.shoe = p; return p
def sole_(p, X, hh, b, o, kind):
    """a shoe's sole: heel, waist and ball, cut flat underneath, with a line round it"""
    for (z, r, bn) in ((-.100, .079, 'footL'), (-.055, .074, 'footL'), (-.005, .073, 'footL'), (.045, .080, 'footL'), (.095, .086, 'toeL'), (.140, .080, 'toeL')): p.cyl(X(.002 + (.004 if z > .08 else 0), .0, z), X(.002 + (.004 if z > .08 else 0), hh, z), r * b, r * b * .985, rd=.010, bone=bn, **{**o, 'k': .03})
    if kind in ('boot', 'work', 'smart'): p.cut('box', X(0, .006, -.012), V(.2, .012, .030), rd=.004, k=.006, kc=.001)
def apron(h, col='#c4121c', logo=None, tie=None, w=.165, top_=1.93, low=.86, pocket=True, part='apron', slot=6, th=.012, strap=True, bow=True, **o):
    """a bib apron: bib, skirt, straps and a bow behind"""
    M = h.M; u = h.top_; o = {**dict(kind='cloth', wv='twill', rough=.88, sheen=.15, slot=slot, cav=.2, pc2=.04, inside=0), **o}; tie = tie or tone(col, -.18); p = M.part(part, **{**dict(tris=900, res=.0095, twin=logo is None, bone='chest', wfrom=u, scale=1.0 if logo is None else 1.9), **o}); p.col(col, tone(col, -.08), [1, 0, 0]); p.noise('folds', 9, .0025, False, ax=(.6, .7, .2)); p.like(u, th, bone='chest'); p.keep('box', V(0, (1.33 + top_) / 2, .3), V(w, (top_ - 1.33) / 2, .3), rd=.02, k=.010, kc=.001)
    if logo is not None: z = hit(p, V(0, 1.72, .8), -Zf, .9)[0][2]; p.decal(logo, V(0, 1.72, z), None, .20, .20, .12, wear=.05)
    s = M.part(part + 's', **{**dict(tris=800, res=.0100, twin=True, bone='hips', scale=.9, wfrom=h.legs_), **o}); s.col(col, tone(col, -.08), [1, 0, 0]); s.noise('folds', 9, .003, True, ax=(1, .15, .3), w=2.); r = u_width(h, 1.44) + .012; hw = max(u_width(h, 1.28), h.hip + .15) + .022; fz = hit(u, V(0, 1.44, .8), -Zf, .9)[0][2] + .016; s.skirt(V(0, 1.440, -.004), 1.440 - low, 1., 1 + (hw / r - 1) / .70, folds=8, amp=.030, th=.055, pw=.28, arc=1.42, oval=(r, max(fz, r * .78))); s.cut('box', V(0, low - .2, 0), V(.8, .2, .8), rd=.002, k=.006, kc=.001)
    if pocket:
        c = hit(s, V(0, 1.12, .8), -Zf, .9)[0]; s.box(c + V(0, 0, -.002), V(.115, .085, .014), rot(-4), rd=.008, k=.006, col=(tone(col, -.05), tone(col, -.12))); s.det = True; s.cut('box', c + V(0, .068, .012), V(.112, .0022, .006), rot(-4), rd=.001, k=.002, kc=.002, col=tone(col, -.4)); s.cut('box', c + V(0, 0, .012), V(.0022, .070, .006), rot(-4), rd=.001, k=.002, kc=.002, col=tone(col, -.4)); s.det = False
    t = M.part(part + 't', **{**dict(tris=420, res=.0085, twin=True, bone='hips', wfrom=u, scale=.7, lod=.6), **{**o, 'wv': 'cotton'}}); t.col(tie, tone(tie, -.12)); t.like(u, .030, bone='hips'); t.like(s, .008, bone='hips'); t.keep('box', V(0, 1.435, 0), V(.6, .022, .6), k=.008, kc=.001)
    if strap or bow:
        g = M.part(part + 'k', **{**dict(tris=600, res=.0080, twin=True, bone='chest', scale=.7, lod=.6), **{**o, 'wv': 'cotton'}}); g.col(tie, tone(tie, -.12))
        if strap: nr = .104 if h.fem else .128; Q = [snapto(u, q) for q in curve([V(w * .82, top_ - .02, .22), V(w * .80, 2.06, .20), V(nr + .02, 2.20, .06)], 8)] + [V(nr * .92, 2.285, -.07), V(nr * .45, 2.300, -.150), V(0, 2.300, -.165)]; nrm_ = lambda q: nrm((q - V(0, 2.0, -.02)) * V(1, .4, 1)); g.lock([q + nrm_(q) * .010 for q in Q], [.020] * len(Q), up=nrm_, flat=(1.1, .32), n=26, lines=0, k=.004, bones=['chest'] * 6 + ['neck'])
        if bow:
            z = hit(t, V(0, 1.435, -.8), Zf, .9)[0][2] - .010; g.ball(V(0, 1.435, z - .008), (.022, .024, .018), bone='hips'); f = lambda q: V(0, 0, -1.)
            g.lock([V(.008, 1.437, z - .008), V(.055, 1.485, z - .030), V(.115, 1.470, z - .018), V(.085, 1.425, z - .006), V(.010, 1.432, z - .006)], [.013, .020, .022, .018, .012], up=f, flat=(1.1, .35), n=16, lines=0, bone='hips', k=.004); g.lock([V(.008, 1.430, z - .008), V(.045, 1.33, z - .022), V(.060, 1.20, z - .018)], [.014, .019, .021], up=f, flat=(1.1, .32), n=9, lines=0, bone='hips', k=.004)
    return p
def u_width(h, y):
    """how wide the shirt is at a height"""
    q, _ = hit(h.top_, V(.52, y, 0), V(-1, 0, 0), .5); return q[0] if q is not None else .26
# -------------------------------------------------------------------------------------------- over the shirt
COVER = ('top', 'arms', 'hands', 'tee', 'shirt', 'bust', 'legs', 'corset', 'tie', 'singlet', 'waistcoat', 'jabot')
def jacket(h, col, part='jacket', open_=.085, hem=1.12, off=.020, collar='lapel', sleeve=1., lining=None, lapcol=None, cuff=None, fold=1., belly=0., wv='twill', slot=6, buttons=None, bcol='#c8a040', zip_=None, pockets=True, twin=True, fur=None, open2=None, lap=None, wide=0., **o):
    """a coat over the shirt, open at the front: how wide at the neck (open_) and at the hem (open2)"""
    M = h.M; q = h.q; p = M.part(part, **{**dict(kind='cloth', wv=wv, rough=.86, sheen=.25, tris=2900, res=.0105, k=.05, kc=.008, twin=twin, cav=.26, pc=.35, pf=3, pf2=20, pc2=.04, slot=slot, sig=.05, bone='chest', norags=True, inside=.03, cover=COVER), **o}); p.col(col, tone(col, -.08), [1, 1, 1]); p.noise('folds', 7., .0045 * fold, True, ax=(.4, 1, .2), w=3.); p.noise('folds', 12, .0024 * fold, False, ax=(-.5, .8, .5), w=3.5); p.noise('fbm', 5, .006 * fold, True); m = TOPF if h.fem else TOPM; torso(p, h, m, .018 + off, belly, 1.); A = q['armL']; E = q['foreL']; d = h.ad; a_ = h.armk; ru = ((.074, .068, .056) if h.fem else (.096, .083, .066)); S0 = lambda t: A + d * .96 * t; ln = lining or tone(col, -.35)
    r_ = m['hips'][1]
    if 1.08 <= hem < 1.26: wd = max(getattr(h, 'hemw', 0), h.hip + (.146 if h.fem else .142) + .030 * h.fat, r_[0] + .10 * h.fat) + .016 + off; zd = r_[2] + .020 + off + .12 * h.fat; p.cyl(V(0, hem - .06, -.004), V(0, 1.270, -.004), wd, wd * .985, rd=.05, flat=(1, zd / wd), bone='hips', k=.07)
    if hem < 1.08: p.limb(V(0, 1.20, 0), V(0, hem - .06, 0), r_[0] + .045 + off, r_[0] + .065 + off, (1, (r_[2] + .05) / (r_[0] + .045)), bone='hips', k=.05)
    if sleeve > 0:
        with p:
            r0 = (ru[0] + .030) * a_; r1 = (ru[1] + .029) * a_; r2 = (ru[2] + .028) * a_; p.ball(A + V(-.022, -.034, 0), V(r0 * .94, r0 * 1.04, r0 * .97), along(d), bone='delL', k=.07); p.limb(A + d * .06, E, r0 * .98, r1, bone='armL', k=.06); p.limb(E, S0(sleeve + .06), r1, r2, bone='foreL', k=.05); p.ball(E - Zf * .018, r1 * .92, bone='foreL', k=.04)
            if fold: ridges(p, S0(.36), S0(.64), r1 * .99, 7, .015 * fold, 14, side=Zf, bone='foreL', k=.024); ridges(p, S0(sleeve - .24), S0(sleeve - .03), r2, 5, .013 * fold, 19, bone='foreL', k=.02)
    if fold:
        with p:
            for y, z_, a0 in ((1.40, .19, .9), (1.52, .18, 1.0), (1.30, .20, .7)): c = m['waist'][1][0] + off; p.chain([V(.10, y - .02, z_), V(c * .70, y + .012, z_ * .86), V(c * 1.04, y + .034, .02), V(c * .7, y + .02, -z_ * .9)], [.003, .013 * fold * a0, .012 * fold * a0, .004], n=9, k=.035, bone='spine')
    # the opening, the hem, the cuffs, all hollow
    o2 = open2 if open2 is not None else open_ * 1.3; xe = lambda y: lerp(open_, o2, np.clip((2.42 - y) / (2.42 - hem + .1), 0, 1)); yb = lap or (1.80 if hem > 1.4 or h.fem else 1.72); lw = max(.050, min(.098 if h.fem else .112, h.sh - .135 - xe(2.06))); LQ = lapel_lines(h, p, xe, .118 if h.fem else .142, lw) if collar == 'lapel' else None; front_cut(p, open_, o2, hem)
    p.cut('box', V(0, hem - .5, 0), V(.9 if hem < 1.3 else .42, .5, .9), rd=.002, k=.006, kc=.001); hr = (r_[0] + (.045 if hem < 1.08 else 0) + off); p.cut('cyl', V(0, hem - .2, 0), V(0, hem + .10, 0), hr - .008, hr - .018, flat=(1, (r_[2] + .01) / r_[0]), k=.006, kc=.002, col=ln)
    nr = (.118 if h.fem else .142) + wide; c = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30)); level(p, c, ax, nr + .022, .008); p.cut('cyl', c - ax * .10, c + ax * .4, nr, nr + .03, k=.006, kc=.001)
    if sleeve > 0:
        with p:
            e = S0(sleeve); Q = along(d); p.cut('box', e + d * .25, V(.25, .25, .25), Q, rd=.002, k=.006, kc=.001); p.cut('cyl', e - d * .06, e + d * .2, r2 - .017, k=.005, kc=.002, col=ln); band(p, e - d * .035, d, r2 + .003, .0028, tone(col, -.4), 'foreL')
            if cuff: p.cyl(e - d * .055, e - d * .001, r2 + .008, r2 + .006, rd=.006, bone='foreL', k=.004, kc=.003, col=(cuff, tone(cuff, -.1)), n=Z5); p.cut('cyl', e - d * .07, e + d * .05, r2 - .010, k=.003, kc=.001)
    p.sleeve_r = r2 if sleeve > 0 else 0; h.jacket_ = p; lc = lapcol or tone(col, -.06); L_ = dict(bone='chest', k=.008, kc=.004, col=(lc, tone(lc, -.08)), n=[.3, 0, 0])
    if collar == 'lapel': pass
    elif collar == 'band': p.ring(c + ax * .002, nr + .010, .0145, axis=ax, bone='chest', k=.006, kc=.004, col=(lc, tone(lc, -.10)), n=Z5); front_cut(p, open_, o2, hem)
    elif collar == 'stand': p.ring(c + ax * .012, nr + .012, .020, axis=ax, bone='neck', k=.008, kc=.004, col=(lc, tone(lc, -.08)), n=Z5); p.ring(c + ax * .042, nr + .012, .018, axis=ax, bone='neck', k=.008, kc=.004, col=(lc, tone(lc, -.08)), n=Z5); front_cut(p, open_, o2, hem)
    elif collar == 'hood': hood_down(h, p, lc, nr)
    elif collar == 'fur':
        R = np.random.RandomState(2)
        with p:
            Q = curve([V(.0, 2.27, -.200), V(.12, 2.27, -.15), V(.215, 2.20, -.03), V(.18, 2.10, .14), V(open_ + .06, 1.94, .225)], 16)
            for i in range(15): p.limb(Q[i], Q[i + 1], .046, .046, bone='chest', k=.02, kc=.006, col=fur or '#c8b090', n=Z5)
    if pockets and hem < 1.28: # a short jacket has nowhere to put them
        with p: Q = [snapto(p, x) for x in (V(o2 + .06, 1.36, .22), V(o2 + .155, 1.35, .17))]; flap(p, Q, col)
    if zip_ or buttons:
        with p:
            n = buttons or 26; y1 = yb - .035 if collar == 'lapel' else 2.10
            for i in range(n):
                t = (i + .5) / n; y = y1 + (hem + .06 - y1) * t; x = lerp(open_, o2, np.clip((2.42 - y) / (2.42 - hem + .1), 0, 1)); g = snapto(p, V(x + (.030 if buttons else .008), y, .23))
                if buttons: p.ball(g + V(0, 0, .004), (.012, .012, .008), bone='chest' if y > 1.66 else 'spine' if y > 1.38 else 'hips', k=.002, kc=.003, col=(bcol, tone(bcol, -.2)), n=Z5)
                elif zip_: p.box(g + V(0, 0, .004), (.007, .010, .005), rd=.002, bone='chest' if y > 1.66 else 'spine' if y > 1.38 else 'hips', k=.002, kc=.002, col=(zip_, tone(zip_, -.25)), n=Z5)
    h.lapel_ = lapels(h, p, LQ, lc, xe, yb, lw) if collar == 'lapel' else None
    return p
def flap(p, Q, col): p.chain(Q, [.011, .011], n=4, k=.005, kc=.003, bone='spine', col=(tone(col, -.14), tone(col, -.2)))
def front_cut(p, a, b, hem, kc=.002, **o):
    """the front opening of a coat: a wide at the neck, b at the hem"""
    y0, y1 = hem - .1, 2.42; m = (a + b) / 2; p.cut('box', V(0, (y0 + y1) / 2, .41), V(m, (y1 - y0) / 2, .39), rd=.002, taper=(a - b) / (a + b), slab=1, k=.006, kc=kc, **o)
def lapel_lines(h, p, xe, nr, w):
    """where a coat's collar lies: found on its whole front, before that is cut open. xe(y): how far out the edge of the front is"""
    def on(x, y, up): q, n = hit(p, V(x, y, .95), -Zf, 1.1); return lift(p, V(x, y, .02), up) if q is None else q + n * up
    c = V(0, 2.262, -.045); ax = nrm(V(0, 1, .26)); T = []; B = []
    for a in (180, 160, 140, 120, 100, 80): t = math.radians(a); d = V(math.sin(t), 0, math.cos(t)); T.append(c + ax * .034 + d * (nr + .010)); B.append(lift(p, T[-1] + d * .036 - V(0, .070, 0), .024))
    T += [on(xe(2.165) + .008, 2.170, .017), on(xe(2.09) + .000, 2.090, .018)]; B += [lift(p, V(min(xe(2.1) + w + .020, h.sh - .125), 2.145, .095), .034), on(xe(2.06) + w * .88, 2.082, .024)]
    T, B = curve(T, 25), curve(B, 25); B = np.array([lift(p, q, .028) for q in B])
    for _ in range(3): B[1:-1] = B[1:-1] * .5 + (B[:-2] + B[2:]) * .25
    return T, B
def lapels(h, p, Q, col, xe, yb, w):
    """the collar, and two lapels: a second layer of the coat itself, cut to shape"""
    q = h.M.part('lapel', **{**{k: p.o[k] for k in 'kind wv rough coat sheen slot twin cav pc pf pf2 pc2 k'.split()}, 'tris': 2300, 'res': .0085, 'bone': 'chest', 'inside': 0, 'wfrom': p, 'borrow': (p.name,), 'norags': True, 'lod': .8}); q.col(col, tone(col, -.08), [.3, 0, 0]); q.like(p, .0115)
    y2 = 2.030; ym = (yb + y2) / 2; E = [(xe(2.09) - .06, 2.098), (xe(2.07) + w * .66, 2.074), (xe(y2) + w, y2), (xe(ym) + w * .74, ym), (xe(yb + .07) + w * .24, yb + .07), (xe(yb) - .01, yb - .012)]
    for (x0, y0), (x1, y1) in zip(E, E[1:]): n = nrm(V(-(y1 - y0), x1 - x0, 0)); q.keep('box', V((x0 + x1) / 2, (y0 + y1) / 2, 0) - n * 5, V(5, 5, 5), along(n), rd=.002, k=.003, kc=.001)
    q.keep('box', V(0, 1.9, 5.0), V(5, 5, 5), rd=.002, k=.003, kc=.001); T, B = Q; N = normals(p, B); M = [lift(p, (a + b) / 2 + n * .006, .029) for a, b, n in zip(T, B, N)]
    with q: strip(q, T, M, .0095, k=.0006); strip(q, M, B, .0095, k=.0006)
    return q
def hood_down(h, p, col, nr, inner=None):
    """a hood lying on the back, with its two strings at the front"""
    with p:
        Q = [V(.050, 2.205, nr + .030), V(nr + .035, 2.245, .035), V(nr + .060, 2.275, -.080), V(.085, 2.265, -.235), V(0, 2.245, -.275)]; p.chain(Q, [.030, .042, .052, .060, .062], n=18, k=.03, kc=.006, bone='chest', col=(col, tone(col, -.08)))
        p.chain([V(.10, 2.20, -.235), V(.055, 2.08, -.285), V(0, 2.02, -.285)], [.058, .060, .055], n=8, k=.05, kc=.006, bone='chest', col=(col, tone(col, -.1)))
def strings(h, on, col='#e8e4dc', L_=.16, tip='#c8ccd0'):
    p = h.M.part('strings', kind='cloth', rough=.7, tris=260, res=.0065, twin=True, bone='chest', inside=0, wfrom=on, scale=.6, lod=.3, slot=0); p.col(col, tone(col, -.15)); a = snapto(on, V(.052, 2.19, .15)) + V(0, 0, .010); b = snapto(on, V(.066, 2.19 - L_ * .55, .22)) + V(0, 0, .009); e = snapto(on, V(.060, 2.19 - L_, .24)) + V(0, 0, .009); p.chain([a, b, e], [.0062] * 3, n=8, k=.003); p.limb(e, e - V(0, .024, 0), .0072, .0066, k=.002, kc=.002, col=(tip, tone(tip, -.3))); return p
def pouch(p, col, y=1.42, w=.180, hh=.098):
    """the front pocket of a hoodie: wide at the bottom, with two slanted openings"""
    g, _ = hit(p, V(0, y, .9), -Zf, 1.); p.box(g - V(0, 0, .022), (w, hh, .042), rd=.012, taper=-.18, bone='spine', k=.010, kc=.004, col=(tone(col, .03), tone(col, -.08))); p.det = True; a, b = w * 1.18, w * .82; L_ = [(-b, hh), (b, hh), (w * 1.02, 0), (a, -hh), (-a, -hh), (-w * 1.02, 0), (-b, hh)]
    for (x0, y0), (x1, y1) in zip(L_, L_[1:]): Q = [hit(p, V(x0 + (x1 - x0) * t, y + y0 + (y1 - y0) * t, .9), -Zf, 1.)[0] for t in np.linspace(0, 1, 7)]; [p.cut('limb', u, v, .0042, .0042, k=.004, kc=.004, col=tone(col, -.45), bone='spine') for u, v in zip(Q, Q[1:]) if u is not None and v is not None]
    p.det = False
def waistcoat(h, col='#8a1a20', trim=None, buttons=5, bcol='#e0b84a', v=.30, hem=1.24, off=.016, slot=6, wv='twill', back=None, belly=0., part='waistcoat', open_=0., **o):
    """a sleeveless waistcoat over the shirt, buttoned (or open_)"""
    M = h.M; u = h.top_; p = M.part(part, **{**dict(kind='cloth', wv=wv, rough=.75, sheen=.35, tris=1700, res=.0100, k=.05, kc=.006, twin=True, cav=.22, pc=.35, pf=3, pc2=.04, slot=slot, bone='chest', wfrom=u, inside=.02, cover=COVER), **o}); p.col(col, tone(col, -.10), [1, 1]); p.noise('folds', 9, .003, False, ax=(.4, 1, .2), w=3.); p.noise('fbm', 5, .004, True); m = TOPF if h.fem else TOPM; torso(p, h, m, .016 + off + .012, belly, 1.); t = trim or tone(col, .18)
    if hem < 1.30 and getattr(h, 'hemw', 0) and not getattr(h, 'tucked', 0): wd = h.hemw + .012 + off; zd = m['hips'][1][2] + .020 + off + .12 * h.fat; p.cyl(V(0, hem - .06, -.004), V(0, 1.280, -.004), wd, wd * .985, rd=.05, flat=(1, zd / wd), bone='hips', k=.07)
    with p: p.cut('limb', V(h.sh + .010, 2.150, -.012), V(h.sh + .16, 1.90, -.01), .150, .170, k=.008, kc=.010, col=t)
    c = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30)); nr = .124 if h.fem else .150; level(p, c, ax, nr + .018); p.cut('cyl', c - ax * .12, c + ax * .4, nr, nr + .03, k=.006, kc=.008, col=t); p.cut('tri', V(-nr, 2.33, .04), V(nr, 2.33, .04), V(0, 2.24 - v - .13, .30), .10, k=.006, kc=.012, col=t)
    if open_: front_cut(p, open_ * .5, open_, hem, kc=.012, col=t)
    p.cut('box', V(0, hem - .5, 0), V(.9, .5, .9), rd=.002, k=.006, kc=.008, col=t)
    if not open_:
        with p: p.cut('tri', V(0, hem + .07, .3), V(.30, hem - .10, .3), V(0, hem - .10, .3), .2, k=.006, kc=.010, col=t)
        for i in range(buttons): y = 2.09 - v + (hem + .09 - 2.09 + v) * (i / (buttons - 1)); g = hit(p, V(0, y, .8), -Zf, .9)[0]; p.ball(g + V(0, 0, .002), (.0145, .0145, .009), bone='chest' if y > 1.7 else 'spine', k=.002, kc=.003, col=(bcol, tone(bcol, -.2)), n=Z5)
        seam(p, [V(0, 2.08 - v, .3), V(0, 1.6, .3), V(0, hem + .05, .3)], .0036, tone(col, -.4), n=12, on=p)
    h.waist_ = p; return p
def gown(h, col, part='gown', top_=1.50, low=.03, r0=None, r1=.44, folds=9, amp=.05, pw=.75, th=.080, slot=4, rows=2, trim=None, wv='cotton', rag=0., arc=0., oval=.86, sheen=.35, **o):
    """a long skirt from the waist to the ground (or as low as asked), hung on its own bones"""
    M = h.M; r0 = r0 or (u_width(h, top_) + .014 if hasattr(h, 'top_') else .25); H_ = top_ - low
    if 'skF1' not in M.names: skirt_bones(M, V(0, top_ - .10, 0), H_ - .10, r1 * .7, rows=rows)
    p = M.part(part, **{**dict(kind='cloth', wv=wv, rough=.8, sheen=sheen, tris=2600, res=.0115, k=.03, kc=.01, twin=True, cav=.3, pc=.35, pf=2.5, pc2=.04, slot=slot, bone='hips', inside=0, scale=.9, norags=True, cover=('legs', 'bust', 'top', 'corset')), **o}); p.col(col, tone(col, -.10), [1, 1]); p.noise('folds', 6, .004, False, ax=(1, .25, .4), w=2.5); p.noise('fbm', 4, .004, False); p.skirt(V(0, top_, 0), H_, 1., r1 / r0, folds=folds, amp=amp / r0, th=th, pw=pw, rag=rag, arc=arc, oval=(r0, r0 * oval), ph=math.pi / 2)
    if trim:
        p.paint('box', V(0, low + .010, 0), V(1.4, .058, 1.4), rd=.001, col=(trim, tone(trim, -.1)), kc=.005)
    p.skin = skirt_skin(M, V(0, top_ - .10, 0), H_ - .10, rows=rows); h.gown_ = p; return p
def sash(h, col, y=1.46, w=.055, on=None, off=.016, knot=None, tails=.42, part='sash', slot=0, wv='cotton', **o):
    """a wide cloth belt, knotted at the side or front with its ends hanging"""
    u = on or h.top_; p = h.M.part(part, **{**dict(kind='cloth', wv=wv, rough=.75, sheen=.35, tris=900, res=.0092, twin=knot is None, slot=slot, bone='hips', wfrom=u, cav=.3, inside=0, scale=.9, lod=.8), **o}); p.col(col, tone(col, -.12), [1, 0]); p.noise('folds', 34, .0040, True, ax=(0, 1, .12), w=1.5); p.like(u, off, bone='hips')
    if hasattr(h, 'gown_') and h.gown_ is not u: p.like(h.gown_, off * .6, bone='hips')
    p.keep('box', V(0, y, 0), V(.7, w, .7), rd=.004, k=.012, kc=.001)
    if knot is not None:
        t = h.M.part(part + 'k', **{**dict(kind='cloth', wv=wv, rough=.75, sheen=.35, tris=700, res=.0092, slot=slot, bone='hips', cav=.3, inside=0, scale=.8, lod=.6), **o}); t.col(col, tone(col, -.12), [1, 0]); t.noise('folds', 22, .003, False, ax=(1, .1, .2), w=1.5); d = nrm(V(math.sin(math.radians(knot)), 0, math.cos(math.radians(knot)))); c = hit(p, V(0, y, 0) + d * .8, -d, .8)[0]; t.ball(c + d * .012, V(.036, .042, .030), along_z(d), k=.01); s_ = np.cross(V(0, 1, 0), d)
        for g, L_ in ((-1, tails), (1, tails * .86)): t.lock([c + d * .02, c + d * .045 + s_ * g * .030 - V(0, L_ * .35, 0), c + d * .050 + s_ * g * .052 - V(0, L_, 0)], [.020, .036, .044], up=lambda q, d=d: d, flat=(1.1, .28), n=9, lines=0, k=.008, bone='hips')
    return p
def cape(h, col, inner=None, L_=1.95, w=.40, part='cape', collar=None, slot=6, rows=3, wv='cotton', top_=2.22, trim=None, spread=.30, **o):
    """a cape from the shoulders, on its own bones; collar: how high it stands up behind the head"""
    M = h.M; cape_bones(M, 'chest', V(0, top_, -.14), w, L_, 0, rows); p = M.part(part, **{**dict(kind='cloth', wv=wv, rough=.78, sheen=.4, tris=2600, res=.0115, k=.02, kc=.01, twin=True, cav=.3, pc=.35, pc2=.04, slot=slot, bone='chest', inside=0, scale=.9, norags=True, solo=True), **o}); p.col(col, tone(col, -.12), [1, 1]); p.noise('folds', 5, .004, False, ax=(1, .15, .3), w=2.); p.noise('fbm', 4, .004, False); r = h.sh + .100
    p.skirt(V(0, top_ + .012, -.030), L_, 1., 1.0 + spread / r * 1.4, folds=9, amp=.11, th=.048, pw=.85, arc=2.02, R=rot(0, 180, 0), oval=(r, r * .62)); u = getattr(h, 'jacket_', None) or h.top_; T = []; M_ = []; B = []
    for a in (180, 163, 146, 129, 112, 95, 80, 66, 54): t = math.radians(a); d = V(math.sin(t), 0, math.cos(t)); e = V(math.sin(t) * r, 0, math.cos(t) * r * .62 - .012) * (1 if a > 64 else .97 if a > 60 else .90); T.append(V(0, 2.262, -.040) + d * .158 + V(0, -.05 * max(0, d[2]), 0)); B.append(V(0, top_ + .004, -.018) + e); M_.append(lift(u, lerp(T[-1], B[-1], .5) + V(0, .018, 0), .024))
    T, M_, B = curve(T, 25), curve(M_, 25), curve(B, 25)
    with p: strip(p, T, M_, .0125, bone='chest', k=.002); strip(p, M_, B, .0125, bone='chest', k=.006)
    if inner: p.o['dye'] = lambda P, N, o, c=C(inner): inside_dye(P, N, o, c)
    if collar:
        c = M.part(part + 'c', **{**dict(kind='cloth', wv=wv, rough=.78, sheen=.4, tris=900, res=.0100, k=.01, twin=True, cav=.25, slot=slot, bone='chest', inside=0, scale=.9), **o}); c.col(col, tone(col, -.12)); Q = []
        for i in range(8): a = math.radians(180 - i * 17.5); up_ = collar * (1 - .10 * (i / 7) ** 2 + (.16 if i == 7 else 0)); d = V(math.sin(a), 0, math.cos(a)); b = V(0, 2.215 - .02 * (i / 7), -.035) + d * .165; Q.append((b, b + d * (.075 + .06 * (i / 7)) + V(0, up_, 0)))
        with c:
            for (a, b), (e, f) in zip(Q, Q[1:]): c.tri(a, e, b, .0105, k=.008); c.tri(e, f, b, .0105, k=.008)
        if inner: c.o['dye'] = lambda P, N, o, ci=C(inner): inside_dye(P, N, o, ci)
    p.skin = cape_skin(M, V(0, top_, -.14), w, L_, 'chest', rows, hold=.10); return p
def inside_dye(P, N, o, c, mid=(0, -.02)):
    """the lining: whatever faces in towards the body gets the other colour"""
    d = np.stack([P[:, 0] - mid[0], P[:, 2] - mid[1]], 1); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; f = d[:, 0] * N[:, 0] + d[:, 1] * N[:, 2]; k = np.clip((-f - .05) * 6, 0, 1)[:, None]; o[:, 3:6] = o[:, 3:6] * (1 - k) + c * (.8 + .2 * o[:, 6:7]) * k
def kerchief(h, col='#c4121c', part='kerchief', **o):
    """a neckerchief with its knot at the front"""
    p = h.M.part(part, **{**dict(kind='cloth', wv='cotton', rough=.8, sheen=.3, tris=700, res=.0088, twin=True, bone='neck', inside=0, cav=.35, slot=0, scale=.9, lod=.7), **o}); p.col(col, tone(col, -.12), [1, 0]); p.noise('folds', 40, .003, True, ax=(.1, 1, .3), w=2.); c = V(0, 2.262, -.036); ax = nrm(V(0, 1, .34)); nr = .098 if h.fem else .122; p.ring(c + ax * .012, nr + .026, .026, axis=ax, k=.01); p.ring(c + ax * .038, nr + .012, .022, axis=ax, k=.012); f = c + V(0, -.036, nr + .046); p.ball(f, (.026, .024, .022), bone='chest', k=.012)
    with p: p.lock([f + V(.004, -.004, .004), f + V(.030, -.050, .022), f + V(.052, -.108, .026)], [.016, .026, .010], up=(0, 0, 1), flat=(1.1, .40), n=8, lines=0, bone='chest', k=.006)
    return p
def bow_tie(h, col='#c4121c', on=None, y=2.19, s=1., part='bowtie', **o):
    p = h.M.part(part, **{**dict(kind='cloth', wv='cotton', rough=.6, sheen=.4, tris=420, res=.0080, twin=True, bone='chest', inside=0, cav=.3, scale=1.7, lod=.6), **o}); p.col(col, tone(col, -.14)); z = hit(on or h.top_, V(0, y, .8), -Zf, .9)[0][2] + .010; p.ball(V(0, y, z + .008), V(.020, .022, .016) * s, k=.006)
    with p: p.lock([V(.008, y, z + .006), V(.045 * s, y + .002, z + .010), V(.085 * s, y, z - .002)], [.012 * s, .026 * s, .034 * s], up=(0, 0, 1), flat=(1., .40), n=7, lines=0, k=.006)
    return p
