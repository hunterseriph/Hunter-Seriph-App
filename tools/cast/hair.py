"""Hair: a cap that follows the skull and locks combed over it. A lock knows which way its own lines run."""
from human import *
class Scalp:
    """points on the skull: az round from the front (0) over the left (90) to the back (180), el up from the ears (90 is the crown)"""
    def __init__(s, h, w=1.): k = h.hk; s.c = h.P(0, .358, -.040); s.r = V(.216 * w, .234, .250) * k; s.h = h; s.k = k
    def __call__(s, az, el, r=1.03): a, e = math.radians(az), math.radians(el); return s.c + s.r * V(math.cos(e) * math.sin(a), math.sin(e), math.cos(e) * math.cos(a)) * r
    def up(s, q): d = (q - s.c) / (s.r * s.r); return nrm(d)
def cap(h, col, line=.0, thick=.020, front=.50, back=.10, side=.30, w=1., part='hair', cut=True, **o):
    """the hair lying on the head. front, side and back: how low it comes there"""
    S_ = Scalp(h, w); k = h.hk; p = h.M.part(part, **{**dict(kind='hair', rough=.55, coat=.03, tris=3000, res=.0095, scale=1.15, bone='head', cav=.55, pc=.45, pf=5, pf2=40, pc2=.05, sheen=.25, inside=.02, slot=2, k=.012, kc=.02, sig=.03, relax=16), **o}); p.col(col, tone(col, -.22), [1, 0, 0]); p.noise('lock', 1, .0042, geo=False); p.noise('strand', 26, .0035, ax=(0, 1, 0), s_=.12); p.S = S_
    p.ball(S_.c, S_.r + V(thick, thick, thick) * k, k=.01, n=[0, 1, 0, 0, 0]); p.ball(h.P(0, .41, .065), V(.165 * w + thick, .145 + thick, .150 + thick) * k, k=.07, n=[0, 1, 0, 0, 0])
    if cut:
        P = h.P; y = front; p.cut('ball', P(0, y - .40, .265), V(.196 * w, .40, .24) * k, k=.03, kc=.001); p.cut('box', P(0, side - .42, .10), V(.5, .40, .115) * k, rd=.05, k=.03, kc=.001); p.cut('box', P(0, back - .42, -.2), V(.5, .40, .32) * k, rd=.05, k=.03, kc=.001)
        with p: p.cut('ball', P(.225 * w, .262, -.035), V(.05, .068, .050) * k, k=.02, kc=.001); p.cut('ball', P(.158 * w, y - .155, .205), V(.080, .100, .115) * k, k=.03, kc=.001)
    return p
def jitter(R, a): return R.uniform(-a, a)
def long_hair(h, col, L=.62, part_x=.10, front=.30, wave=.0, locks=13, vol=1.06, w=.050, seed=3, bones=True, over=1., tipr=.010, az0=62, **o):
    """falls from a parting over the ears to the shoulders or lower. L: how far under the chin the ends hang, in the height of the head"""
    p = cap(h, col, front=.52, back=-.05, side=.20, cut=True, **o); S_ = p.S; R = np.random.RandomState(seed); k = h.hk; M = h.M
    if bones and 'hairB1' not in M.names: M.bone('hairB1', 'head', h.P(0, .12, -.27)); M.bone('hairB2', 'hairB1', h.P(0, -.18, -.29)); M.bone('hairL', 'head', h.P(.22, .22, .02)); M.bone('hairR', 'head', h.P(-.22, .22, .02))
    for ring in (0, 1):
        for sd in (1, -1):
            for i in range(locks):
                t = (i + .5 * ring) / (locks - 1); az = (az0 + (176 - az0) * t) * sd; tt = min(1, t); v = vol + .025 * ring; rootaz = az * (.55 + .45 * tt)
                a0 = S_(rootaz, 74 - 10 * tt, 1.03) + V(part_x * (1 - tt), 0, 0) * k; a1 = S_(az, 46, v + .01); a2 = S_(az, 12, v + .035); a3 = S_(az, -18, v + .045); ln = L * (.92 + .16 * R.rand()) * (1 - .10 * (1 - tt)); y1 = a3[1]; ye = CH - ln * .62 * k; x3, z3 = a3[0], a3[2]; back = tt > .55
                body = (V(x3 * (.98 if back else 1.02), 0, min(z3, -.235 * k) if back else max(z3, .02))); m1 = V(lerp(x3, body[0], .5), y1 + (ye - y1) * .40, lerp(z3, body[2], .5) - (.02 if back else 0)); m2 = V(body[0] * (.95 if back else 1.0), y1 + (ye - y1) * .74, body[2] - (.035 if back else -.05 * (1 - tt))); e = V(body[0] * (.86 if back else .92) + jitter(R, .02), ye, body[2] - (.02 if back else -.055 * (1 - tt)) + jitter(R, .015))
                if wave: m1 = m1 + V(math.cos(i * 2.1) * wave, 0, math.sin(i * 2.1) * wave); m2 = m2 - V(math.cos(i * 2.1) * wave, 0, math.sin(i * 2.1) * wave * .6)
                if ln < .1: continue
                r = w * k * (1.0 if ring == 0 else .72) * (.9 + .25 * R.rand()); sb = 'hairL' if sd > 0 else 'hairR'; bn = (['head', 'head', 'head', 'hairB1', 'hairB1', 'hairB2'] if back else ['head', 'head', 'head', sb, sb, sb]) if bones else None
                def up(q): c = V(0, min(q[1], S_.c[1]), -.02); return nrm((q - c) * V(1, 1 if q[1] > S_.c[1] else 0, 1))
                p.lock([a0, a1, a2, a3, m1, m2, e], [r * .55, r * .95, r * 1.05, r * 1.05, r * 1.0, r * .78, tipr * k * .6], up=up, flat=(1.35, .55), n=17, lines=3.2, bones=bn, bone='head', k=.012, kc=.012, col=(tone(col, R.uniform(-.10, .10)), tone(col, -.25)))
    return p
def fringe(h, p, col, n=8, a=48, low=.40, sweep=0., w=.042, seed=5, split=None, vol=1.10):
    """hair cut over the forehead: a, how far round it goes; low, where it stops (the brows are at .39)"""
    S_ = p.S; R = np.random.RandomState(seed); k = h.hk
    for ring in (0, 1):
        for i in range(n):
            t = i / (n - 1) * 2 - 1; az = t * a + (a / n if ring else 0); y = low + R.uniform(-.012, .012); sw = sweep * 22
            if split is not None: az2 = az + (14 if t > split else -14); y = low + .10 * (1 - abs(t - split)) * .6
            else: az2 = az + sw
            a0 = S_(az * .8, 78, 1.03); a1 = S_(az + sw * .3, 56, vol); a2 = S_(az + sw * .7, 34, vol + .02); e = S_(az2, 14, vol + .015); e[1] = CH + y * k; r = w * k * (1 if ring == 0 else .7) * R.uniform(.85, 1.15); p.lock([a0, a1, a2, e], [r * .6, r, r * .92, .0055], up=S_.up, flat=(1.3, .52), n=11, lines=3., bone='head', k=.010, kc=.012, col=(tone(col, R.uniform(-.06, .14)), tone(col, -.2)))
    return p
def short_hair(h, col, ln=.10, vol=1.0, sweep=.55, front=.495, back=.16, side=.24, lift=.055, seed=4, w=.029, rows=9, part=0., messy=.25, **o):
    """a short cut: rows of short locks lying the way it is combed. sweep: how far over to one side; lift: how high the front stands"""
    p = cap(h, col, front=front, back=back, side=side, thick=.016, **{**dict(tris=2600), **o}); S_ = p.S; k = h.hk; R = np.random.RandomState(seed)
    for r in range(rows):
        el = 84 - r * (84 + 14) / (rows - 1); n = max(4, int(27 * math.cos(math.radians(max(el, 0))) + 3))
        for i in range(n):
            az = 360 * (i + .5 * (r % 2)) / n + jitter(R, 5); az = (az + 180) % 360 - 180; q = S_(az, el, 1.03); y = (q[1] - CH) / k; z = q[2] / k; a = abs(az)
            if (a < 62 and y < front - .01) or (62 <= a < 118 and y < side + .05) or (a >= 118 and y < back + .03): continue
            u = S_.up(q); top = np.clip((el - 25) / 45, 0, 1); fr = np.clip((60 - a) / 60, 0, 1) * np.clip((el - 20) / 30, 0, 1); down = nrm(V(0, -1, 0) + u * u[1]); fwd = nrm(V(sweep * (1 if az * 1 >= part else -.4 if part else 1), 0, .85) - u * np.dot(V(sweep, 0, .85), u)); d = nrm(down * (1 - top) + fwd * top + R.randn(3) * messy * .35); l = ln * k * vol * R.uniform(.8, 1.2) * (1 + .5 * fr) * (.62 if el > 72 else 1.); a0 = q - u * .006; m1 = q + d * l * .5 + u * (.012 + lift * fr * .9) * k; e = q + d * l + u * (.006 + lift * fr * 1.1 - .010 * (1 - fr)) * k
            p.lock([a0, m1, e], [w * k * .75, w * k * (.8 + .2 * R.rand()), .0045], up=lambda x, u=u: u, flat=(1.15, .60), n=7, lines=2.6, bone='head', k=.010, kc=.012, col=(tone(col, R.uniform(-.12, .10)), tone(col, -.28)))
    return ears_out(h, p)
def crop(h, col, front=.47, back=.12, side=.24, thick=.012, burn=True, **o):
    """cut right down: only the cap, with its nap showing"""
    p = cap(h, col, front=front, back=back, side=side, thick=thick, **{**dict(tris=1300), **o}); p.noise('strand', 60, .0030, ax=(0, 1, .2), s_=.2); p.pr[0]['at'][6:11] = (0, 1, 1, 0, 0); p.pr[1]['at'][6:11] = (0, 1, 1, 0, 0); k = h.hk
    if burn:
        a, b = (hit(h.face_, h.P(.5, y, z), V(-1, 0, 0), .5)[0] for y, z in ((.350, -.004), (.215, .010)))
        with p: p.limb(a, b, .032 * k, .019 * k, (1., .42), side=(1, 0, 0), k=.012, n=[0, 1, 1])
    return ears_out(h, p)
def ears_out(h, p, big=1.):
    """the hair is cut round the ears, so the whole ear shows"""
    e, elf = getattr(h, 'fe', (1., 0)); k = h.hk
    if not e: return p
    with p: p.cut('ball', h.P(.212 * h.fw + .018, .264 + .038 * elf, -.054 - .012 * elf), V(.062, (.072 + .036 * elf) * e, (.053 + .014 * elf) * e) * k * big, k=.012, kc=.001)
    return p
def under_hat(h, p, y=.47, tilt=-7):
    """nothing of the hair may come up through the hat"""
    p.cut('box', h.P(0, y + .5, 0), V(.9, .5 * h.hk, .9), rot(tilt, 0, 0), rd=.002, k=.02, kc=.001); return p
