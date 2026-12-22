"""Beards, hats, glasses: what goes on a head besides its hair."""
from hair import *
def beard(h, col, L=.16, w=1., thick=.030, tache=True, seed=7, wave=.0, pts=None, braid=None, rows=6, lk=.034, slot=2, part='beard', tacheL=1., chinonly=False, **o):
    """a full beard in locks. L: how far it hangs under the chin (in head heights)"""
    P = h.P; k = h.hk; F_ = h.face_; p = h.M.part(part, **{**dict(kind='hair', rough=.6, tris=2400, res=.0092, scale=1.15, bone='jaw', cav=.55, pc=.45, pf=5, pf2=40, pc2=.05, sheen=.25, inside=.02, slot=slot, k=.012, kc=.015, twin=not wave, relax=14), **o}); p.col(col, tone(col, -.22), [1, 0]); p.noise('lock', 1, .0042); R = np.random.RandomState(seed)
    with p:
        dk = (tone(col, -.15), tone(col, -.3))
        if chinonly: p.chain([P(.055 * w, .040, .150), P(0, .020, .165)], [.022, .030], n=5, k=.03, bone='jaw', col=dk)
        else: p.chain([P(.188 * w, .24, .010), P(.165 * w, .12, .055), P(.085 * w, .030, .130), P(0, .012, .150)], [.016, .030, .040, .042], n=11, k=.03, bones=['head', 'jaw', 'jaw', 'jaw'], col=dk)
        ax = P(0, 0, .010)
        for r in range(rows):
            t = r / (rows - 1); n = 9 - int(2 * t)
            for i in range(n):
                f = (i + .5 * (r % 2)) / (n - 1); ph = math.radians(4 + 84 * f); hi = np.interp(f, (0, .22, .40, .7, 1.), (.070, .092, .165, .205, .275)); lo = np.interp(f, (0, .5, 1.), (-.010, .010, .120)); y = hi + (lo - hi) * t
                if chinonly and f > .30: continue
                dr = V(math.sin(ph), 0, math.cos(ph)); q, g = hit(F_, V(0, CH + y * k, ax[2]) + dr * .6, -dr, .6)
                if q is None: continue
                dn = np.interp(f, (0, .4, 1.), (1., .62, .16)); ln = (.050 + (L * .60 + .04) * t ** 1.3 * dn) * k * R.uniform(.85, 1.15); d = nrm(V(-q[0] * 1.1 * t + jitter(R, .02), -1, g[2] * .22 * (1 - t) + .10 * t * (1 - f))); u = nrm(g * V(1, .3, 1)); a = q - g * .004; m = a + d * ln * .5 + u * (.016 + .016 * t) * k; e = a + d * ln + u * (.010 + .012 * t) * k + V(jitter(R, .008), 0, jitter(R, .008)); rr = lk * k * (.75 + .35 * t) * R.uniform(.85, 1.15) * (1 - .25 * f); p.lock([a, m, e], [rr * .8, rr, .0050], up=lambda q_, u=u: u, flat=(1.2, .62), n=8, lines=2.8, bone='jaw' if f < .75 else 'head', k=.012, kc=.012, col=(tone(col, R.uniform(-.10, .12)), tone(col, -.25)))
        if tache: moustache(h, p, col, tacheL)
    h.beard_ = p; return p
def moustache(h, p, col, L=1., r=.021, droop=.0, curl=.0, full=1.):
    """two sweeps of locks out from under the nose"""
    k = h.hk; F_ = h.face_
    for i, (y, o_, f) in enumerate(((.150, .012, 1.), (.143, .018, .92), (.136, .010, .80))):
        pts = [(.006, y), (.045, y - .002), (.085 * L * f, y - .022 - droop * .5), (.112 * L * f, y - .038 - droop + curl * .045)]; Q = []
        for x, yy in pts: q, g = h.on(F_, min(x, .16), yy); Q.append(q + g * (o_ + .006) * k + V(max(0, x - .16), 0, 0))
        p.lock(Q, [r * .7 * full * k, r * full * k, r * .75 * full * k, .0045], up=(0, .2, 1), flat=(1.1, .8), n=11, lines=2.6, bone='head', k=.010, kc=.010, col=(tone(col, (.06, 0, -.10)[i]), tone(col, -.22)))
def tache_only(h, col, **o):
    p = h.M.part('tache', kind='hair', rough=.6, tris=520, res=.0070, scale=1.3, bone='head', cav=.5, sheen=.25, inside=0, slot=2, k=.010, twin=True); p.col(col, tone(col, -.22), [1, 0]); p.noise('lock', 1, .0038)
    with p: moustache(h, p, col, **o)
    return p
def chef_hat(h, col='#f6f2ea', tilt=6, H_=.26, puff=1., band='#ffffff', part='hat', **o):
    P = h.P; k = h.hk; p = h.M.part(part, **{**dict(kind='cloth', wv='cotton', rough=.85, sheen=.35, tris=1500, res=.0115, bone='head', twin=True, cav=.35, slot=0, inside=.03, scale=1., k=.03), **o}); p.col(col, tone(col, -.06), [1, 1]); p.noise('folds', 11, .004, False, ax=(1, .3, .4), w=2.2); p.noise('fbm', 5, .008, True); R_ = rot(-tilt, 0, 0); c = P(0, .470, -.040); u = R_ @ V(0, 1, 0); B = np.array(R_); p.cyl(c, c + u * .135 * k, .226 * k, .232 * k, rd=.008, flat=(1, 1.10), side=R_ @ Zf, k=.006, col=(band, tone(band, -.05)), n=[.2, 0]); top = c + u * .16 * k
    n = 9
    for i in range(n * 2):
        a = math.pi * 2 * i / (n * 2); d = B @ V(math.sin(a), 0, math.cos(a) * 1.06); p.ball(top + d * .175 * k * puff + u * .070 * k, V(.092, .108, .092) * k * puff, along(u, d), k=.022)
    p.ball(top + u * (.090) * k, V(.235, .125, .245) * k * puff, B, k=.05); p.ball(top + u * .150 * k + B @ V(.03, 0, -.02), V(.17, .085, .17) * k * puff, B, k=.06); h.hat_ = p; return p
def top_hat(h, col='#1c1a20', band='#c8963a', H_=.34, gem=None, brim=.36, part='hat', tilt=7, **o):
    P = h.P; k = h.hk; p = h.M.part(part, **{**dict(kind='cloth', wv='grain', rough=.5, sheen=.5, coat=.05, tris=1500, res=.0110, bone='head', twin=gem is None, cav=.25, slot=0, inside=.03, scale=1., k=.012), **o}); p.col(col, tone(col, .06), [1, 0]); p.noise('fbm', 6, .006, True); B = rot(-tilt, 0, 0); u = B @ V(0, 1, 0); c = P(0, .455, -.045); f = (1, 1.12); p.cyl(c, c + u * H_ * k, .222 * k, .262 * k, rd=.016, flat=f, side=B @ Zf); p.cyl(c - u * .010 * k, c + u * .014 * k, brim * k, brim * k, rd=.011, flat=f, side=B @ Zf, k=.03)
    with p: p.ball(c + B @ V(brim * .93, .022, 0) * k, V(.050, .026, .20) * k, B @ rot(0, 0, 24), k=.04)
    p.cut('cyl', c - u * .1 * k, c + u * .02 * k, .19 * k, flat=f, side=B @ Zf, k=.01, kc=.001); p.cyl(c + u * .018 * k, c + u * .090 * k, .2290 * k, .2375 * k, rd=.006, flat=f, side=B @ Zf, k=.003, kc=.003, col=(band, tone(band, -.15)), n=Z5)
    if gem: g = c + u * .055 * k + B @ V(.03, 0, .262) * k; p.ball(g, V(.034, .034, .020) * k, B, k=.002, kc=.002, col=gem, n=Z5); p.ring(g, .034 * k, .008 * k, axis=B @ Zf, k=.002, kc=.002, col=('#f0cc60', '#b08030'), n=Z5)
    h.hat_ = p; return p
def beanie(h, cols, H_=1., part='hat', low=.44, back=.30, knit=26, slouch=0., roll=True, twin=True, bobble=None, **o):
    """a knitted hat in rings of colour from the rim up"""
    P = h.P; k = h.hk; S_ = Scalp(h); p = h.M.part(part, **{**dict(kind='cloth', wv='knit', rough=.95, sheen=.5, tris=1500, res=.0105, bone='head', twin=twin, cav=.3, slot=0, inside=.03, scale=1.05, k=.02, kc=.006), **o}); cols = cols if isinstance(cols, (list, tuple)) else [cols]; p.col(cols[-1], tone(cols[-1], -.12), [1, 1]); p.noise('folds', knit * 2.4, .0022, False, ax=(0, 1, .25), w=.4); p.noise('fbm', 5, .007, True); t = .040; B = rot(-11, 0, 0); c = S_.c; u = B @ V(0, 1, 0)
    p.ball(c + V(0, .010 + slouch * .02, -.012 - slouch * .04) * k, (S_.r + V(t, t + .035 + .10 * (H_ - 1), t + slouch * .05) * k), k=.05, bone='head'); p.ball(P(0, .41, .060), V(.165 + t, .150 + t, .152 + t) * k, k=.08)
    if slouch: p.ball(P(0, .50 + .05 * slouch, -.20 - .06 * slouch), V(.20, .16, .17) * k * (1 + .2 * slouch), k=.10)
    f0 = P(0, low, .20); b0 = P(0, back, -.28); mid = (f0 + b0) / 2; d = nrm(f0 - b0); n_ = nrm(np.cross(d, V(1, 0, 0))) * 1.; n_ = n_ if n_[1] > 0 else -n_; Q = np.stack([V(1, 0, 0), n_, np.cross(V(1, 0, 0), n_)], 1); p.cut('box', mid - n_ * .5, V(.8, .5, .8), Q, rd=.002, k=.012, kc=.001); m = len(cols)
    if m > 1:
        for i, cc in enumerate(cols[:-1]): a = mid + n_ * (.055 + .072 * i) * k; p.paint('box', a, V(.7, .036 * k, .7), Q, col=(cc, tone(cc, -.12)), kc=.006)
    if roll:
        for i in range(26): a = 2 * math.pi * i / 26; e = V(math.sin(a), 0, math.cos(a)); g, _ = hit(p, mid + n_ * .034 * k + Q @ (e * .8), -(Q @ e), .8); p.rim = getattr(p, 'rim', []) + ([g] if g is not None else [])
        r_ = p.rim
        for a, b in zip(r_, r_[1:] + r_[:1]): p.limb(a, b, .030 * k, .030 * k, (1.35, .75), side=nrm((a - mid) * V(1, 1, 1)), k=.010, kc=.006, col=(cols[0], tone(cols[0], -.12)), bone='head')
    if bobble:
        R = np.random.RandomState(1); c = P(0, .675 + .06 * (H_ - 1), -.05); p.ball(c, .050 * k, k=.01, col=bobble); [p.limb(c, c + nrm(R.randn(3)) * .075 * k, .014, .005, k=.006, col=(bobble, tone(bobble, -.2))) for _ in range(60)]
    h.hat_ = p; return p
def star(p, at, n, r=.034, col='#e8c050', bone=None):
    """a sheriff's star of six points"""
    B = along_z(n); Q = [V(at) + B @ V(math.sin(i * math.pi / 5) * (r if i % 2 == 0 else r * .46), math.cos(i * math.pi / 5) * (r if i % 2 == 0 else r * .46), .004) for i in range(10)]
    for a, b in zip(Q, Q[1:] + Q[:1]): p.tri(V(at) + V(n) * .009, a, b, .0045, k=.001, kc=.003, col=(col, tone(col, -.3)), bone=bone or p.bone)
def capp(h, col, peak=None, badge=None, part='hat', hard=False, H_=0., slot=0, back=False, logo=None, **o):
    """a cap with a peak. hard: a policeman's, with a wide crown"""
    P = h.P; k = h.hk; S_ = Scalp(h); g_ = -1 if back else 1; p = h.M.part(part, **{**dict(kind='cloth', wv='twill', rough=.8, sheen=.3, tris=1400, res=.0105, bone='head', twin=logo is None, cav=.25, slot=slot, inside=.03, scale=1., k=.02, kc=.006), **o}); p.col(col, tone(col, -.1), [1, 1]); p.noise('fbm', 5, .004, True); t = .034; pk = peak or tone(col, -.1); lo = .425
    p.ball(S_.c + V(0, .006, -.006) * k, S_.r + V(t, t + H_, t) * k, k=.05); p.ball(P(0, .41, .062), V(.165 + t, .148 + t, .150 + t) * k, k=.08); p.cut('box', P(0, lo - .5, 0), V(.8, .5, .8), rot(-7, 0, 0), rd=.002, k=.010, kc=.001)
    if hard:
        c = P(0, .500, -.030); u = rot(-7) @ V(0, 1, 0); B = rot(-7); p.cyl(c - u * .055 * k, c + u * .030 * k, .258 * k, .262 * k, rd=.008, flat=(1, 1.10), side=B @ Zf, k=.006, kc=.004, col=(tone(col, -.25), tone(col, -.35))); p.ball(c + u * .078 * k, V(.330, .060, .345) * k, B @ rot(-6), k=.03); p.ball(c + u * .100 * k + B @ V(0, .035, .16) * k, V(.18, .055, .13) * k, B @ rot(-18), k=.06)
        if badge: b = c + B @ V(0, .045, .315) * k; star(p, b + B @ V(0, 0, .006), B @ nrm(V(0, .25, 1)), .050 * k, badge, 'head'); p.ball(b + B @ V(0, .002, .010) * k, .013 * k, k=.002, kc=.002, col='#fff0c0', n=Z5)
    hw = S_.r[0] / k + t - .010; hz = S_.r[2] / k + t; zr = lambda x: max(hz * math.sqrt(max(.0, 1 - (x / hw) ** 2)) - .046, .062 + (.150 + t) * math.sqrt(max(0, 1 - (x / (.165 + t)) ** 2))); rim = lambda z: lo + .010 + z * math.tan(math.radians(7)); rows = [] # the peak grows out of the edge of the crown and curls down at its sides
    for a in np.linspace(-1.52, 1.52, 23):
        s_, c_ = math.sin(a), max(0, math.cos(a)); xr, xo = .186 * s_, .204 * s_; z1 = zr(xr); z2 = max(z1 + .004, .118 + c_ ** .8 * (.250 if not hard else .195)); y1 = rim(z1); D_ = 2.0 * xo * xo + (.060 if not hard else .085) * c_; rows.append([P(lerp(xr * .86, xo, max(0, w_)), y1 - D_ * max(0, w_) ** 1.5, g_ * (z1 + (z2 - z1) * w_ - (.030 if w_ < 0 else 0))) for w_ in (-.01, .0, .36, .70, 1.)])
    pp = h.M.part(part + 'p', **{**dict(kind='leather' if hard else 'cloth', wv='none' if hard else 'twill', rough=.25 if hard else .8, coat=.8 if hard else 0, tris=800, res=.0070, bone='head', twin=True, slot=slot, inside=0, scale=.9, lod=.8), **o}); pp.col('#101014' if hard else pk, tone(pk, -.12))
    for A_, B_ in zip(rows, rows[1:]): [(pp.tri(A_[i], A_[i + 1], B_[i], .0105 * k, k=.0015, bone='head'), pp.tri(A_[i + 1], B_[i + 1], B_[i], .0105 * k, k=.0015, bone='head')) for i in range(4)]
    if not hard: p.ball(P(0, .622 + H_, -.045), V(.016, .010, .016) * k, k=.004, col=pk)
    if logo is not None: q, g = hit(p, P(0, .505, .8), -Zf, 1.); p.decal(logo, q, along_z(g), .17 * k, .17 * k * logo.height / logo.width, .1, wear=.05)
    h.hat_ = p; return p
def glasses(h, col='#1a1a1e', lens=None, shape='round', r=.062, gold=False, y=0., part='glasses', dark=None, z=.0, **o):
    """round, square or big shades; lens: a colour for the glass, dark ones hide the eyes"""
    k = h.hk; e = h.eye + V(0, y, 0); M = h.M; p = M.part(part, **{**dict(kind='metal' if gold else 'leather', rough=.25, metal=1. if gold else 0., coat=.7, tris=700, res=.0058, bone='head', twin=True, inside=0, scale=.9, solo=True, slot=0, lod=.6), **o}); p.col(col, tone(col, -.1)); f = e + V(0, 0, h.er + .030 + z); w_ = .0068 if gold else .0095; tw = rot(0, 9, 0)
    if shape == 'round': p.ring(f, r * k, w_, axis=tw @ Zf, k=.002)
    else:
        wx, wy = (r * 1.22, r * .82) if shape == 'shades' else (r * 1.12, r * .86); c = [V(-wx * .92, wy * .86, 0), V(wx, wy, 0), V(wx * .94, -wy * .55, 0), V(wx * .55, -wy, 0), V(-wx * .55, -wy, 0), V(-wx * .92, -wy * .40, 0)]
        for a, b in zip(c, c[1:] + c[:1]): p.limb(f + tw @ a * k, f + tw @ b * k, w_, w_, k=.004)
    p.chain([f + tw @ V(-r * (1.0 if shape == 'round' else 1.05), .016, 0) * k, V(0, f[1] + .024, f[2] + .012)], [w_, w_ * .95], n=5, k=.003); s_ = f + tw @ V(r * (1.0 if shape == 'round' else 1.18), .024, 0) * k; p.chain([s_, V(.222 * k, f[1] + .030, .06), V(.240 * k, f[1] + .036, -.030), V(.236 * k, f[1] - .010, -.075)], [w_, w_ * .9, w_ * .9, w_ * .8], n=10, k=.003)
    if lens: g = M.part(part + 'g', kind='plain', rough=.08, coat=1., tris=260, res=.0070, bone='head', twin=True, inside=0, scale=.8, solo=True, slot=0, lod=.7); g.col(lens, tone(lens, -.3)); rr = V(r * .98, r * .98, .016) if shape == 'round' else V(r * 1.14, r * .86, .016); g.ball(f + V(0, -.002 if shape != 'round' else 0, -.002), rr * k, tw, k=.002)
    h.glass_ = p; return p
