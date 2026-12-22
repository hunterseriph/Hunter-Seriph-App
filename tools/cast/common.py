"""Bodies the bosses share: skeletons, muscle, hands, teeth, fur, chains, skulls."""
import ctypes, math
import numpy as np
from sculpt import *
import sculpt as S
def lerp(a, b, t): return V(a) * (1 - t) + V(b) * t
def scatter(p, n, lo, hi, seed=1, keep=None, depth=.05, off=0):
    """points sitting on the part as it stands so far, inside a box: (point, normal) pairs"""
    R = np.random.RandomState(seed); c = p.c1(); out = []; lo = V(lo); hi = V(hi)
    for _ in range(40):
        q = (R.rand(n * 6, 3) * (hi - lo) + lo).astype(F).copy(order='C'); d = np.zeros(len(q), F); g = np.zeros_like(q)
        for it in range(6): L.evalN(ctypes.byref(c), len(q), fp(q), fp(d), 1); L.gradN(ctypes.byref(c), len(q), fp(q), fp(g), ctypes.c_float(.01), 1); q -= g * d[:, None] * .9
        q = q.copy(order='C'); L.evalN(ctypes.byref(c), len(q), fp(q), fp(d), 1); ok = (abs(d) < .006) & (q >= lo - .02).all(1) & (q <= hi + .02).all(1)
        for a, b in zip(q[ok], g[ok]):
            if keep is None or keep(a, b): out.append((V(a), V(b)))
        if len(out) >= n: break
    R.shuffle(out); return out[:n]
def spread(pts, d):
    """thin the points so none are nearer than d"""
    out = []
    for a, b in pts:
        if all(np.linalg.norm(a - q[0]) > d for q in out): out.append((a, b))
    return out
def nearbone(M, p, names=None):
    """the nearest bone (as a line to its child) to a point"""
    best = None; bd = 1e9
    for i, n in enumerate(M.names):
        if names and n not in names: continue
        kids = [j for j, q in enumerate(M.par) if q == i]; a = V(M.pos[i]); ends = [V(M.pos[j]) for j in kids] or [a]
        for b in ends:
            ab = b - a; t = np.clip(np.dot(p - a, ab) / (np.dot(ab, ab) + 1e-9), 0, 1); d = np.linalg.norm(p - a - ab * t)
            if d < bd - 1e-6: bd = d; best = n
    return best
def tufts(M, p, n, lo, hi, ln, r, down=(0, -1, 0), lift=.5, seed=1, gap=0, bones=None, keep=None, jit=.35, k=.012, **o):
    """locks of fur or spikes growing out of the part"""
    R = np.random.RandomState(seed + 7); P = scatter(p, n, lo, hi, seed, keep)
    if gap: P = spread(P, gap)
    for a, g in P:
        d = nrm(g * lift + V(down) * (1 - lift) + R.randn(3) * jit * .5); l = ln * R.uniform(.65, 1.3); q = r * R.uniform(.8, 1.2); b = nearbone(M, a, bones); m = a + d * l * .55; e = m + nrm(d + V(down) * .35) * l * .5
        p.limb(a - g * q * .4, m, q, q * .62, bone=b, k=k, **o); p.limb(m, e, q * .62, .0015, bone=b, k=.004, **o)
    return P
def teeth(p, pts, ln, r, dirs, bone, col=('#d8cda8', '#8a7448'), alt=1, **o):
    for i, a in enumerate(pts):
        d = nrm(dirs if np.ndim(dirs) == 1 else dirs[i]); l = ln[i % len(ln)] if isinstance(ln, (list, tuple)) else ln; p.limb(a, V(a) + d * l, r, r * .12, bone=bone, k=.003, kc=.004, col=col, n=[0, 0, 0, 0, 0], **o)
def biped(M, s=1., sh=.27, hip=.125, leg=.94, torso=.62, arm=.68, neck=.12, spread_=50, hunch=0., fore=.52, armb=16, extra='', knee=.02, wpn=True):
    """a two legged skeleton, feet at y 0. Sizes are for a person of about 1.85 m times s."""
    H = lambda *a: V(a) * s; hy = leg; hu = hunch; sp = .30 * torso; ch = .62 * torso; q = {}
    q['hips'] = H(0, hy, 0); q['spine'] = H(0, hy + sp * .55, -.02 * hu); q['chest'] = H(0, hy + ch, -.02 + .10 * hu); q['neck'] = H(0, hy + torso * (1 - .05 * hu), -.03 + .30 * hu); q['head'] = q['neck'] + H(0, neck * (1 - .35 * hu), .03 + neck * .8 * hu)
    a = math.radians(spread_); d = V(math.sin(a), -math.cos(a), .0); q['armL'] = H(sh, hy + torso * .91 - .03 * hu, -.02 + .20 * hu); q['foreL'] = q['armL'] + d * arm * fore * .9 * s; f = rot(-armb, 0, 0) @ d; q['handL'] = q['foreL'] + f * arm * (1 - fore) * .9 * s
    q['legL'] = H(hip, hy - .04, 0); q['shinL'] = H(hip * 1.12, leg * .50, knee); q['footL'] = H(hip * 1.18, leg * .085, -.03); q['toeL'] = H(hip * 1.22, .025, .13)
    for n, par in (('hips', None), ('spine', 'hips'), ('chest', 'spine'), ('neck', 'chest'), ('head', 'neck'), ('jaw', 'head')): M.bone(n, par, q.get(n, q['head'] + H(0, .04, .02)))
    M.bones(chr(10).join('%s %s %f %f %f' % (n, par, *q[n]) for n, par in (('armL', 'chest'), ('foreL', 'armL'), ('handL', 'foreL'), ('legL', 'hips'), ('shinL', 'legL'), ('footL', 'shinL'))))
    q['fd'] = f; q['palmL'] = q['handL'] + f * .085 * s; q['s'] = s
    for n in list(q):
        if n.endswith('L') and n not in ('fd',): q[n[:-1] + 'R'] = q[n] * V(-1, 1, 1)
    if wpn: M.bone('wpn', 'handR', q['palmR'])
    return q
def hand(p, q, s, r=.02, fist=False, claw=0, side='L', splay=1., clawcol=('#1a1512', '#3a2c20'), long=1., **o):
    """a hand on the end of an arm: palm, four fingers and a thumb, open or shut round a grip that runs along z"""
    sg = 1 if side == 'L' else -1; f = q['fd'] * V(sg, 1, 1); w = q['hand' + side]; b = 'hand' + side; z = nrm(V(0, 0, 1) - f * f[2]); out = np.cross(z, f) * 1.; out = out if out[0] * sg > 0 else -out; c = w + f * .075 * s # out: the back of the hand
    p.limb(w - f * .02 * s, w + f * .04 * s, .032 * s, .036 * s, (1, .75), side=out, bone=b, **o); p.box(c, (.042 * s, .05 * s, .016 * s), np.stack([z, f, np.cross(z, f)], 1), rd=.014 * s, bone=b, k=.02 * s, **o)
    for i in range(4):
        zz = (.034 - .0225 * i) * s; a = c + f * .045 * s + z * zz; l = (.075, .083, .078, .062)[i] * s * long
        if fist: e = a + f * .03 * s - out * .022 * s; e2 = e - f * .012 * s - out * .036 * s; e3 = e2 - f * .038 * s - out * .002 * s; P = [a, e, e2, e3]
        else: sp = z * (1.5 - i) * .012 * s * splay; e = a + f * l * .5 + sp - out * .006 * s; e2 = e + f * l * .38 + sp * .7 - out * .022 * s * long; e3 = e2 + f * l * .28 + sp * .3 - out * .03 * s * long; P = [a, e, e2, e3]
        for j in range(3): p.limb(P[j], P[j + 1], r * s * (1.0 - .08 * j), r * s * (.93 - .1 * j), bone=b, k=.010 * s, **o)
        for j in (0, 1): p.ball(P[j] + out * .004 * s, r * s * 1.13, bone=b, k=.008 * s, **o)
        if claw: g = nrm(P[3] - P[2]) ; g2 = nrm(g - out * .35); p.limb(P[3] - g * .006 * s, P[3] + g * claw * s * .5, r * s * .72, r * s * .45, bone=b, k=.004, kc=.006, col=clawcol, n=[0, 0, 0, 0, 0]); p.limb(P[3] + g * claw * s * .5, P[3] + g * claw * s * .5 + g2 * claw * s * .6, r * s * .45, .001, bone=b, k=.003, kc=.004, col=clawcol, n=[0, 0, 0, 0, 0])
    a = w + f * .035 * s + z * .034 * s; e = a + (z * .035 + f * .035 - out * .012) * s; e2 = e + ((f * .03 - out * .045 - z * .01) if fist else (f * .045 + z * .008 - out * .02)) * s; p.limb(a, e, r * 1.15 * s, r * s, bone=b, k=.012 * s, **o); p.limb(e, e2, r * s, r * .82 * s, bone=b, k=.008 * s, **o)
    if claw: g = nrm(e2 - e); p.limb(e2, e2 + g * claw * s * .8, r * s * .65, .001, bone=b, k=.004, kc=.004, col=clawcol, n=[0, 0, 0, 0, 0])
def body(p, q, m=1., belly=0., fat=0., chest=1., waist=1., armr=1., legr=1., foot=True, sides='LR', abs_=1., toes=0, clawcol=('#1a1512', '#3a2c20')):
    """muscle over the skeleton: m how strong, fat how soft"""
    s = q['s']; k = .04 * s; H = q['hips']; SP = q['spine']; CH = q['chest']; N = q['neck']; r = lambda x: x * s * (1 + .6 * fat)
    hd = nrm(CH - H); up = nrm(N - CH); fw = nrm(np.cross(V(1, 0, 0), up)); Rch = np.stack([V(1, 0, 0), up, fw], 1); Rh = np.stack([V(1, 0, 0), hd, nrm(np.cross(V(1, 0, 0), hd))], 1); w = abs(q['armL'][0])
    p.ball(H + V(0, -.01, 0) * s, (r(.155) * waist, r(.13), r(.12)), Rh, bone='hips', k=k); p.ball(SP, (r(.158) * waist, r(.17), r(.118)), Rh, bone='spine', k=k * 1.4); p.ball(lerp(SP, CH, .55), (r(.17) * waist, r(.15), r(.125)), Rh, bone='spine', k=k * 1.6)
    if belly: p.ball(lerp(H, CH, .42) + V(0, -.02, .05 * belly) * s, (r(.15) * (1 + belly * .8), r(.17) * (1 + belly * .5), r(.13) * (1 + belly * 1.1)), bone='spine', k=k * 1.6)
    p.ball(CH + up * .06 * s, (w * .80 * chest, r(.20), r(.145) * chest), Rch, bone='chest', k=k * 1.4); p.limb(N - up * .07 * s, q['head'] - up * .01 * s, r(.078) * (.8 + .3 * m), r(.068) * (.8 + .3 * m), bone='neck', k=k)
    p.mir = 'L' in sides and 'R' in sides
    if p.mir or 'L' in sides:
        A = q['armL']; E = q['foreL']; W = q['handL']; ad = nrm(E - A); fd = q['fd']; bz = V(0, 0, 1)
        p.ball(CH + V(w * .40, .085 * s, 0) + fw * .098 * s * chest, (w * .47, .088 * s * m, .058 * s * (.7 + .5 * m)), Rch @ rot(0, 14, -8), bone='chest', k=.03 * s) # chest muscle
        p.limb(CH + V(w * .62, -.10 * s, -.035 * s), CH + V(w * .72, .10 * s, -.05 * s), .055 * s * m, .075 * s * m, bone='chest', k=.05 * s) # the V of the back
        p.limb(N + V(.02 * s, .0, -.045 * s), A + V(-.01 * s, .045 * s, -.02 * s), .058 * s * (.5 + .7 * m), .046 * s * (.5 + .7 * m), bone='chest', k=.05 * s) # neck to shoulder
        p.ball(A + V(.012, .008, 0) * s + ad * .02 * s, (.078 * s * m, .098 * s * m, .084 * s * m), along(ad), bone='armL', k=.035 * s)
        L_ = np.linalg.norm(E - A); p.limb(A, E, r(.058) * armr, r(.047) * armr, bone='armL', k=k); p.ball(A + ad * L_ * .52 + bz * .022 * s, (.046 * s * m * armr, L_ * .30, .046 * s * m * armr), along(ad), bone='armL', k=.02 * s); p.ball(A + ad * L_ * .50 - bz * .026 * s, (.050 * s * m * armr, L_ * .34, .042 * s * m * armr), along(ad), bone='armL', k=.02 * s)
        L2 = np.linalg.norm(W - E); p.limb(E, W, r(.046) * armr, r(.032) * armr, bone='foreL', k=k); p.ball(E + fd * L2 * .30 + V(.010, 0, .012) * s, (.050 * s * m * armr, L2 * .32, .046 * s * m * armr), along(fd), bone='foreL', k=.022 * s); p.ball(E - bz * .03 * s, .030 * s, bone='foreL', k=.02 * s)
        G = q['legL']; K = q['shinL']; T = q['footL']; ld = nrm(K - G); sd = nrm(T - K); LL = np.linalg.norm(K - G); SL = np.linalg.norm(T - K)
        p.limb(G + V(0, .02, 0) * s, K, r(.092) * legr, r(.060) * legr, bone='legL', k=.06 * s); p.ball(G + ld * LL * .42 + V(.012, 0, .030) * s, (.068 * s * m * legr, LL * .38, .062 * s * m * legr), along(ld), bone='legL', k=.035 * s); p.ball(G + ld * LL * .74 + V(-.030, 0, .034) * s, (.034 * s * m, LL * .13, .032 * s * m), along(ld), bone='legL', k=.02 * s); p.ball(G + ld * LL * .74 + V(.036, 0, .030) * s, (.032 * s * m, LL * .15, .030 * s * m), along(ld), bone='legL', k=.02 * s); p.ball(G + ld * LL * .48 - V(0, 0, .036) * s, (.062 * s * m * legr, LL * .36, .050 * s * m * legr), along(ld), bone='legL', k=.03 * s); p.ball(H + V(.07, -.05, -.07) * s, (.082 * s * (.6 + .5 * m), .09 * s, .075 * s * (.6 + .5 * m)), bone='hips', k=.035 * s)
        p.ball(K + V(0, .005, .034) * s, (.042 * s, .048 * s, .036 * s), bone='shinL', k=.018 * s); p.limb(K, T, r(.056) * legr, r(.036) * legr, bone='shinL', k=.04 * s); p.ball(K + sd * SL * .30 - V(-.004, 0, .034) * s, (.052 * s * m * legr, SL * .28, .050 * s * m * legr), along(sd), bone='shinL', k=.025 * s)
        if foot: ftt(p, q, s, r(.036), toes, clawcol)
    p.mir = False
    if abs_ > 0: # belly muscles
        for i in range(3):
            c = lerp(CH, H, .20 + i * .27) + fw * (.118 - .006 * i) * s * (1 + belly * .8)
            p.mir = True; p.ball(c + V(.034, 0, 0) * s, (.034 * s, .036 * s, .024 * s * abs_), Rh, bone='spine' if i else 'chest', k=.012 * s); p.mir = False
def ftt(p, q, s, r, toes=0, clawcol=('#1a1512', '#3a2c20')):
    T = q['footL']; o = q['toeL']; y = T[1]; p.limb(T, V(T[0], .032 * s, T[2] - .035 * s), r, .034 * s, bone='footL', k=.03 * s); p.limb(V(T[0], .034 * s, T[2] - .03 * s), V(o[0], .028 * s, o[2] - .02 * s), .034 * s, .030 * s, (1.25, .9), bone='footL', k=.03 * s); p.limb(T + V(0, -.01, .02) * s, V(o[0], .035 * s, o[2] - .05 * s), .036 * s, .028 * s, (1.3, .8), bone='footL', k=.03 * s)
    for i in range(3 if toes else 5):
        n = 3 if toes else 5; x = o[0] + (i - (n - 1) / 2) * (.034 if toes else .0195) * s; z = o[2] - abs(i - .8) * .007 * s; rr = (.024 if toes else .015 - .0012 * i + (.004 if i == 0 else 0)) * s
        p.limb((x, .024 * s, z - .03 * s), (x, rr * .95, z + .022 * s), rr * 1.05, rr, bone='footL', k=.012 * s)
        if toes: p.limb((x, rr, z + .025 * s), (x, .008 * s, z + (.045 + toes) * s), rr * .8, .001, bone='footL', k=.004, kc=.004, col=clawcol, n=[0, 0, 0, 0, 0])
def cap(p, a, b, r, bone, n=10, sag=.1, th=.006, link=.022, col=None, **o):
    """a hanging chain from a to b"""
    a = V(a); b = V(b); L_ = np.linalg.norm(b - a); m = max(3, int(n)); P = [lerp(a, b, t) - V(0, 1, 0) * sag * 4 * t * (1 - t) for t in np.linspace(0, 1, m)]
    for i in range(m - 1): c = (P[i] + P[i + 1]) / 2; d = nrm(P[i + 1] - P[i]); x = nrm(np.cross(d, (0, .3, 1))); z = np.cross(d, x); p.ring(c, link * .62, th, axis=x if i % 2 else z, side=d, sx=1, bone=bone, k=.001, **o)
Z5 = [0, 0, 0, 0, 0]
def quad(M, s=1., L_=1.25, h=.95, hh=None, w=.24, neck=.45, nup=.35, tail=5, tl=.9, tup=.1, digi=.16, back=0., fw=None):
    """a four legged skeleton: s size, L_ hip to shoulder, h shoulder height, hh hip height"""
    hh = hh or h; q = {'s': s}; H = lambda *a: V(a) * s; fw = fw or w
    q['hips'] = H(0, hh, -L_ * .5); q['spine'] = H(0, (h + hh) / 2 + back * .7, -L_ * .18); q['chest'] = H(0, h * 1.02 + back, L_ * .20); q['neck'] = H(0, h * 1.10, L_ * .48); q['head'] = q['neck'] + H(0, neck * nup, neck * math.sqrt(1 - nup * nup)); q['jaw'] = q['head'] + H(0, -.05, .04)
    q['armL'] = H(fw, h * .84, L_ * .42); q['foreL'] = H(fw * 1.12, h * .47, L_ * .34); q['handL'] = H(fw * 1.12, h * .12, L_ * .42); q['legL'] = H(w * .85, hh * .90, -L_ * .46); q['shinL'] = H(w * 1.1, hh * .54, -L_ * .34); q['hockL'] = H(w * 1.1, hh * .29, -L_ * .34 - digi * 1.6); q['footL'] = H(w * 1.1, hh * .07, -L_ * .34 - digi * .9)
    for n, par in (('hips', None), ('spine', 'hips'), ('chest', 'spine'), ('neck', 'chest'), ('head', 'neck'), ('jaw', 'head')): M.bone(n, par, q[n])
    M.bones(chr(10).join('%s %s %f %f %f' % (n, par, *q[n]) for n, par in (('armL', 'chest'), ('foreL', 'armL'), ('handL', 'foreL'), ('legL', 'hips'), ('shinL', 'legL'), ('hockL', 'shinL'), ('footL', 'hockL'))))
    P = [q['hips'] + H(0, .02 + tup * i * tl / max(tail, 1), -.12 - tl * i / max(tail, 1)) for i in range(tail + 1)]; q['tail'] = P
    for i in range(tail): M.bone('tail%d' % (i + 1), 'hips' if i == 0 else 'tail%d' % i, P[i])
    for n in list(q):
        if n.endswith('L'): q[n[:-1] + 'R'] = q[n] * V(-1, 1, 1)
    return q
def qbody(p, q, m=1., belly=.3, waist=.24, chest=.31, neck=.17, thin=1., paw=.085, claw=.06, toes=4, clawcol=('#15100e', '#3a2c22'), deep=1.15):
    """muscle for a beast on four legs"""
    s = q['s']; H = q['hips']; S_ = q['spine']; CH = q['chest']; N = q['neck']; k = .09 * s
    p.ball(H + V(0, -.02, .02) * s, V(waist * .95, waist * 1.02, .30) * s, bone='hips', k=k); p.ball(S_ + V(0, -.05, 0) * s, V(waist * .92 + belly * .1, waist * .95 + belly * .2, .36) * s, bone='spine', k=k * 1.4); p.ball(CH + V(0, -.07, .06) * s, V(chest, chest * deep, .40) * s, rot(-8), bone='chest', k=k * 1.4); p.limb(CH + V(0, .0, .16) * s, q['head'] - V(0, .02, .02) * s, neck * 1.45 * s, neck * s, (.92, 1.1), side=(0, 1, 0), bone='neck', k=k)
    with p:
        A = q['armL']; E = q['foreL']; W = q['handL']; p.ball(A + V(-.02, .03, -.02) * s, V(.10 * m, .20, .15 * m) * s, rot(14), bone='armL', k=.08 * s); p.limb(A, E, .095 * s * m * thin, .062 * s * m * thin, bone='armL', k=.06 * s); p.ball(lerp(A, E, .5) - V(0, 0, .045) * s, V(.06 * m, .14, .07 * m) * s * thin, bone='armL', k=.04 * s)
        p.limb(E, W, .064 * s * m * thin, .042 * s * thin, bone='foreL', k=.04 * s); p.ball(lerp(E, W, .28) + V(.008, 0, .012) * s, V(.056 * m, .13, .056 * m) * s * thin, bone='foreL', k=.03 * s); p.ball(E - V(0, -.01, .045) * s, .042 * s * thin, bone='foreL', k=.03 * s)
        G = q['legL']; K = q['shinL']; J = q['hockL']; T = q['footL']; p.ball(G + V(-.02, .0, .04) * s, V(.11 * m, .22, .19 * m) * s, rot(-22), bone='legL', k=.08 * s); p.limb(G, K, .12 * s * m * thin, .070 * s * thin, bone='legL', k=.06 * s); p.limb(K, J, .066 * s * m * thin, .036 * s * thin, bone='shinL', k=.05 * s); p.ball(lerp(K, J, .3) - V(0, 0, .02) * s, V(.05 * m, .13, .055 * m) * s * thin, bone='shinL', k=.03 * s); p.limb(J, T, .037 * s * thin, .036 * s * thin, bone='hockL', k=.03 * s); p.ball(J - V(0, 0, .01) * s, .04 * s * thin, bone='hockL', k=.02 * s)
        for c, b in ((W, 'handL'), (T, 'footL')):
            c = V(c[0], paw * .5 * s, c[2]); p.ball(c + V(0, 0, .035) * s, V(paw, paw * .55, paw * 1.15) * s, bone=b, k=.03 * s); p.limb(W if b == 'handL' else T, c, .045 * s * thin, paw * .55 * s, bone=b, k=.04 * s)
            for i in range(toes):
                x = (i - (toes - 1) / 2) / (toes / 2) * paw * .80; z = paw * 1.05 - abs(x) * .35; t = c + V(x, -paw * .10, z) * s; p.limb(c + V(x * .8, 0, z - .06) * s, t, paw * .30 * s, paw * .27 * s, bone=b, k=.014 * s)
                if claw: p.limb(t + V(0, .005, paw * .12) * s, t + V(x * .15, .012, claw * .6) * s, paw * .15 * s, paw * .10 * s, bone=b, k=.004, kc=.004, col=clawcol, n=Z5); p.limb(t + V(x * .15, .012, claw * .6) * s, V(t[0] + x * .25 * s, .004 * s, t[2] + claw * 1.15 * s), paw * .10 * s, .001, bone=b, k=.003, kc=.004, col=clawcol, n=Z5)
def tailp(p, q, r0, r1, n=18, **o):
    P = q['tail']; p.chain(P, [r0, (r0 * 2 + r1) / 3, r1], bones=['tail%d' % (i + 1) for i in range(len(P) - 1)], n=n, **o)
def skull(p, c, s, R=None, bone='head', jaw='jaw', col=('#cfc09a', '#8f7a52'), n=(.6, .5, 0, 0, 0), teeth_=True, grin=1., dark=('#120a08', '#1c100c')):
    """a skull about .24*s tall, looking along R's z"""
    R = np.eye(3) if R is None else R; P = lambda x, y, z: c + R @ V(x, y, z) * s; k = .014 * s; o = dict(bone=bone, k=k); p.col(*col, n)
    p.ball(P(0, .045, -.018), V(.079, .080, .098) * s, R, **o); p.ball(P(0, .012, .042), V(.062, .052, .048) * s, R, **o); p.limb(P(0, -.045, .052), P(0, -.082, .050), .040 * s, .034 * s, (1.05, .78), side=R[:, 2], **o); keep = p.mir; p.mir = True if abs(c[0]) < 1e-6 and abs(R[0, 2]) < 1e-6 else False
    S_ = (1,) if p.mir else (1, -1)
    for g in S_:
        p.limb(P(g * .012, .030, .082), P(g * .062, .024, .062), .013 * s, .014 * s, bone=bone, k=.012 * s); p.limb(P(g * .056, -.018, .062), P(g * .072, -.006, .010), .013 * s, .008 * s, bone=bone, k=.012 * s); p.cut('ball', P(g * .031, .006, .083), V(.023, .021, .032) * s, R @ rot(0, 10 * g, -8 * g), bone=bone, k=.007 * s, kc=.012 * s, col=dark, n=Z5); p.cut('limb', P(g * .007, -.016, .088), P(g * .012, -.034, .092), .005 * s, .009 * s, bone=bone, k=.004 * s, kc=.006 * s, col=dark, n=Z5); p.cut('ball', P(g * .072, -.040, .020), V(.022, .034, .034) * s, R, bone=bone, k=.02 * s, kc=.02 * s)
    if teeth_:
        for i in range(5):
            x = .006 + i * .0105; z = .088 - i * i * .0022
            for g in S_: p.limb(P(g * x, -.076, z), P(g * x, -.098, z + .002), .0056 * s, .0046 * s, (1, .8), side=R[:, 2], bone=bone, k=.002 * s, kc=.004 * s, col=('#e4d9b8', '#a8905c'), n=Z5)
    for g in S_:
        p.limb(P(g * .064, -.050, .002), P(g * .060, -.092, .008), .012 * s, .015 * s, bone=jaw, k=.01 * s); p.limb(P(g * .060, -.094, .010), P(g * .018, -.132 , .080), .014 * s, .016 * s, bone=jaw, k=.014 * s)
        if teeth_:
            for i in range(5): x = .005 + i * .0098; z = .085 - i * i * .0022; p.limb(P(g * x, -.124 + i * .002, z), P(g * x, -.1045 + i * .001, z), .0052 * s, .0042 * s, (1, .8), side=R[:, 2], bone=jaw, k=.002 * s, kc=.004 * s, col=('#e4d9b8', '#a8905c'), n=Z5)
    p.limb(P(-.016, -.134, .080), P(.016, -.134, .080), .015 * s, .015 * s, bone=jaw, k=.012 * s); p.mir = keep
def cape_bones(M, par, top, w, h, z=0, rows=3, name='cape', bend=.08):
    for sd, g in (('L', 1), ('R', -1)):
        for i in range(rows): M.bone('%s%s%d' % (name, sd, i + 1), par if i == 0 else '%s%s%d' % (name, sd, i), V(top) + V(g * w * (.5 + .12 * i), -h * i / rows, z - bend * h * (i / rows)))
def cape_skin(M, top, w, h, par, rows=3, name='cape', hold=.10):
    ix = lambda n: M.names.index(n)
    def f(v):
        W = np.zeros((len(v), len(M.names)), F); t = np.clip((top[1] - v[:, 1]) / h, 0, 1) * rows; r = np.clip((v[:, 0] - top[0]) / (w * 1.0) * .5 + .5, 0, 1); r = r * r * (3 - 2 * r)
        for i in range(rows):
            k = np.clip(1 - abs(t - i - .5), 0, 1) if 0 < i < rows - 1 else np.clip(1.5 - t, 0, 1) if i == 0 else np.clip(t - rows + 1.5, 0, 1); W[:, ix('%sL%d' % (name, i + 1))] = k * r; W[:, ix('%sR%d' % (name, i + 1))] = k * (1 - r)
        a = np.clip(1 - t / rows / hold, 0, 1); W *= (1 - a)[:, None]; W[:, ix(par)] += a; return W
    return f
def skirt_bones(M, c, h, r, rows=2, par='hips', name='sk'):
    for n, d in (('F', (0, 0, 1)), ('B', (0, 0, -1)), ('L', (1, 0, 0)), ('R', (-1, 0, 0))):
        for i in range(rows): M.bone('%s%s%d' % (name, n, i + 1), par if i == 0 else '%s%s%d' % (name, n, i), V(c) + V(d) * r * (.8 + .3 * i) - V(0, h * i / rows, 0))
def skirt_skin(M, c, h, rows=2, par='hips', name='sk', hold=.16):
    ix = lambda n: M.names.index(n)
    def f(v):
        W = np.zeros((len(v), len(M.names)), F); t = np.clip((c[1] - v[:, 1]) / h, 0, 1) * rows; a = np.arctan2(v[:, 0] - c[0], v[:, 2] - c[2])
        for n, th in (('F', 0), ('L', math.pi / 2), ('B', math.pi), ('R', -math.pi / 2)):
            d = abs((a - th + math.pi) % (2 * math.pi) - math.pi); w = np.clip(1 - d / (math.pi / 2), 0, 1)
            for i in range(rows): k = (np.clip(1.5 - t, 0, 1) if i == 0 else np.clip(t - rows + 1.5, 0, 1)) if rows == 2 else (np.clip(1 - abs(t - i - .5), 0, 1)); W[:, ix('%s%s%d' % (name, n, i + 1))] += k * w
        b = np.clip(1 - t / rows / hold, 0, 1); W *= (1 - b)[:, None]; W[:, ix(par)] += b; return W
    return f
def rivets(p, pts, r, bone, col=('#b8a070', '#6a5030'), det=True):
    for a in pts: p.ball(a, (r, r, r), bone=bone, k=.002, kc=.003, col=col, n=Z5, det=det)
def drips(M, p, n, lo, hi, ln, r, seed=1, bones=None, gap=.05, keep=None, k=.02, **o):
    """runs of goo hanging off whatever is there"""
    R = np.random.RandomState(seed)
    for a, g in spread(scatter(p, n, lo, hi, seed, keep or (lambda a, g: g[1] < .35)), gap): l = ln * R.uniform(.4, 1.3); q = r * R.uniform(.7, 1.2); b = nearbone(M, a, bones); e = a - V(0, l, 0) + g * q * .5; p.limb(a, e, q * 1.1, q * .55, bone=b, k=k, **o); p.ball(e - V(0, q * .35, 0), (q * .85, q * 1.15, q * .85), bone=b, k=.012, **o)
def tentacle(p, pts, rs, bones, n=26, suck=0, sd=(0, -1, 0), scol=('#d8b0a8', '#8a5048'), **o):
    p.chain(pts, rs, bones=bones, n=n, **o)
    if suck:
        P = curve(pts, n * 2); q = np.interp(np.linspace(0, len(rs) - 1, n * 2), range(len(rs)), rs)
        for i in range(2, n * 2 - 2, 2):
            d = nrm(P[i + 1] - P[i - 1]); u = nrm(V(sd) - d * np.dot(sd, d)); x = np.cross(d, u); b = bones[min(int(i / (n * 2 - 1) * len(bones)), len(bones) - 1)]
            for g in (-1, 1): c = P[i] + u * q[i] * .82 + x * g * q[i] * .42; p.ring(c, q[i] * .26 * suck, q[i] * .10 * suck, axis=u, bone=b, k=.004, kc=.004, col=scol, n=Z5, det=q[i] < .05)
def ringteeth(p, c, R, r, n, ln, tr, bone, inward=.5, phase=0, sx=1, sy=1, col=('#e0d4b0', '#8a7448'), arc=None, jag=.3, seed=3):
    """teeth all round a hole facing R's z"""
    Q = np.random.RandomState(seed)
    for i in range(n):
        a = phase + (2 * math.pi * i / n if arc is None else arc[0] + (arc[1] - arc[0]) * i / max(1, n - 1)); d = V(math.cos(a) * sx, math.sin(a) * sy, 0); u = nrm(V(-math.cos(a), -math.sin(a), 0) * inward + V(0, 0, 1) * (1 - inward)); l = ln * (1 + jag * (Q.rand() * 2 - 1)); b = c + R @ (d * r); p.limb(b - R @ u * tr, b + R @ u * l * .5, tr, tr * .7, bone=bone, k=.003, kc=.004, col=col, n=Z5); p.limb(b + R @ u * l * .5, b + R @ (nrm(u + V(0, 0, .3)) * l), tr * .7, .001, bone=bone, k=.003, kc=.004, col=col, n=Z5)
def text_img(t, w=512, h=160, fg='#1a0a06', bg=None, font='DejaVuSans-Bold.ttf', size=None, grime=.3):
    from PIL import ImageDraw, ImageFont
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0) if bg is None else bg); d = ImageDraw.Draw(im); L_ = t.split('\n'); size = size or int(h / len(L_) * .8)
    fp_ = '/usr/share/fonts/truetype/dejavu/' + font
    while size > 8:
        f = ImageFont.truetype(fp_, size); ws = [d.textbbox((0, 0), x, font=f) for x in L_]
        if max(b[2] - b[0] for b in ws) < w * .94: break
        size -= 2
    H_ = sum(b[3] - b[1] for b in ws) + (len(L_) - 1) * size * .25; y = (h - H_) / 2
    for x, b in zip(L_, ws): d.text(((w - (b[2] - b[0])) / 2 - b[0], y - b[1]), x, font=f, fill=fg); y += b[3] - b[1] + size * .25
    return im
def scars(M, p, n, lo, hi, ln=.12, r=.012, seed=1, col=('#c09090', '#6a2a30'), noise=None, stitch=0, keep=None, bones=None, up=None):
    """raised lines lying on the skin (only in the baked detail); stitch: with thread across them"""
    R = np.random.RandomState(seed); p.det = True
    for a, g in scatter(p, n, lo, hi, seed, keep):
        t = nrm(np.cross(g, V(R.randn(3)) if up is None else V(up))); l = ln * R.uniform(.5, 1.3); b = nearbone(M, a, bones); w = np.cross(g, t); m = a + g * r * .1; bend = w * l * .12 * R.uniform(-1, 1); p.limb(m - t * l, m + bend, r * .3, r, bone=b, k=r, kc=r, col=col, n=noise or Z5); p.limb(m + bend, m + t * l, r, r * .3, bone=b, k=r, kc=r, col=col, n=noise or Z5)
        if stitch:
            for i in range(stitch): u = m + bend * (1 - abs(2 * i / max(1, stitch - 1) - 1)) + t * l * (2 * i / max(1, stitch - 1) - 1) * .85; p.limb(u - w * r * 2.4 - g * r * .3, u + w * r * 2.4 + g * r * .6, r * .38, r * .38, bone=b, k=.001, kc=.003, col=('#0c0a0a', '#1e1818'), n=Z5)
    p.det = False
def droplet(p, c, s, R=None, bone='head', curl=1., **o):
    """the family head: a fat drop with its tip curled over"""
    R = np.eye(3) if R is None else R; P = lambda x, y, z: c + R @ V(x, y, z) * s; p.ball(c, V(.30, .29, .285) * s, R, bone=bone, k=.05 * s, **o); T = [P(0, .06, 0), P(0, .27, -.01), P(-.01, .40, -.015), P(.05 * curl, .50, -.01), P(.125 * curl, .515, .0), P(.160 * curl, .465, .005)]; p.chain(T, [.265 * s, .150 * s, .092 * s, .066 * s, .054 * s, .036 * s], bone=bone, n=18, k=.05 * s, **o); return P
def bigmouth(p, P, s, R, w=.21, h=.085, y=-.10, z=.24, bone='head', deep=.12, col=('#5a0a12', '#1c0306')):
    p.cut('ball', P(0, y, z), V(w, h, deep) * s, R, bone=bone, k=.018 * s, kc=.022 * s, col=col, n=Z5)
