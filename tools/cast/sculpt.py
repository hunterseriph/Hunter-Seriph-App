"""The cast sculptor's Python side (grown out of tools/bosses): a model is bones and parts, a part is shapes blended together
with its own colours and surface. build() turns it into a light skinned mesh with baked colour, normal and shadow maps in one
.bin file, with lighter copies of the triangles for far away. Sizes here are twice life: 1 is half a metre in the game.
A part made with twin=True is the same on both sides: only its left half is cut out and painted, so it gets twice the detail."""
import ctypes, io, json, math, os, struct, subprocess, sys, tempfile
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SO = os.environ.get('SCULPT_SO', os.path.join(tempfile.gettempdir(), 'cast_sculpt.so'))
if not os.path.exists(SO) or os.path.getmtime(SO) < os.path.getmtime(HERE + '/sculpt.c'):
    subprocess.check_call(['gcc', '-O3', '-march=native', '-ffast-math', '-shared', '-fPIC', '-o', SO, HERE + '/sculpt.c', '-lm', '-lpthread'])
L = ctypes.CDLL(SO); NT = os.cpu_count() or 2
F = np.float32; fp = lambda a: a.ctypes.data_as(ctypes.POINTER(ctypes.c_float))
class CP(ctypes.Structure):
    _fields_ = [('np', ctypes.c_int), ('nn', ctypes.c_int), ('pr', ctypes.c_void_p), ('nz', ctypes.c_void_p)] + [(n, ctypes.c_float) for n in 'cav edge dirt blood pf pc pf2 pc2'.split()] + [('edgeC', ctypes.c_float * 3), ('dirtC', ctypes.c_float * 3), ('bloodC', ctypes.c_float * 3)] + [(n, ctypes.c_float) for n in 'dirtY bloodF bloodT rough metal glow glowT coat geoAmp allAmp'.split()] + [('twin', ctypes.c_int), ('gn', ctypes.c_int * 3), ('all', ctypes.c_void_p), ('gs', ctypes.c_void_p), ('gi', ctypes.c_void_p), ('go', ctypes.c_float * 3), ('gc', ctypes.c_float), ('lo', ctypes.c_float * 3), ('hi', ctypes.c_float * 3)]
PD = np.dtype([('i', 'i4', 4), ('k', 'f4', 4), ('m', 'f4', 12), ('p', 'f4', 12), ('bs', 'f4', 4), ('at', 'f4', 12)])
ND = np.dtype([('i', 'i4', 2), ('f', 'f4', 8)])
NK = dict(fbm=1, ridge=2, plates=3, scales=4, strand=5, warts=6, dents=7, folds=8, veins=9, cuts=10, pits=11, drips=12, weave=13, bands=14, lock=15)
KIND = dict(cloth=0, skin=1, hair=2, eye=3, leather=4, metal=5, glow=6, plain=7); WV = dict(none=0, cotton=1, denim=2, grain=3, knit=4, twill=5, fur=6)
def C(h):
    if not isinstance(h, str): return np.array(h, F)
    h = h.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h; return np.array([(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)], F)
V = lambda *a: np.array(a[0] if len(a) == 1 else a, float)
def bary(P, R):
    """a dot somewhere on each triangle"""
    a, b = R.rand(len(P)), R.rand(len(P)); k = a + b > 1; a[k] = 1 - a[k]; b[k] = 1 - b[k]; return (P * np.stack([1 - a - b, a, b], 1)[..., None]).sum(1)
def nrm_(a): return a / (np.linalg.norm(a, axis=1, keepdims=True) + 1e-12)
def nrm(v): v = np.asarray(v, float); return v / (np.linalg.norm(v) + 1e-12)
def rot(ax=0, ay=0, az=0):
    """degrees; turned about x, then y, then z"""
    a, b, c = np.radians([ax, ay, az]); X = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]); Y = np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]]); Z = np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]]); return Z @ Y @ X
def along(d, side=(0, 0, 1)):
    """a frame whose y runs along d and whose z is as near to side as it can be"""
    y = nrm(d); z = np.asarray(side, float) - y * np.dot(side, y)
    if np.linalg.norm(z) < 1e-4: z = np.array([1., 0, 0]) - y * y[0]
    z = nrm(z); return np.stack([np.cross(y, z), y, z], 1)
def curve(pts, n):
    """a smooth line through the points, n dots"""
    P = np.array(pts, float); m = len(P); out = []
    for t in np.linspace(0, m - 1, n):
        i = min(int(t), m - 2); f = t - i; a = P[max(i - 1, 0)]; b = P[i]; c = P[i + 1]; d = P[min(i + 2, m - 1)]
        out.append(0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return np.array(out)
def soft_fill(a, ok):
    """the gaps between the pieces, filled smoothly so they cost nothing to store"""
    import cv2
    a = a.astype(F); W = a.shape[0]; ps = [(a * ok[..., None], ok.astype(F))]
    while ps[-1][0].shape[0] > 4: x, w = ps[-1]; ps.append((x.reshape(x.shape[0] // 2, 2, -1, 2, x.shape[2]).mean((1, 3)), w.reshape(w.shape[0] // 2, 2, -1, 2).mean((1, 3))))
    x, w = ps[-1]; cur = x / np.maximum(w, 1e-6)[..., None]
    for x, w in ps[-2::-1]: n = x.shape[0]; up = np.stack([cv2.resize(cur[..., i], (n, n), interpolation=cv2.INTER_LINEAR) for i in range(cur.shape[2])], 2); m = np.minimum(w * 1.0, 1)[..., None]; cur = x / np.maximum(w, 1e-6)[..., None] * m + up * (1 - m)
    return cur
def halve(v, f, h):
    """the left half (x over 0) of a mesh, cut cleanly down the middle"""
    v = v.astype(np.float64); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); ln = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1); near = np.full(len(v), 1e9); np.minimum.at(near, e[:, 0], ln); np.minimum.at(near, e[:, 1], ln); v[abs(v[:, 0]) < np.minimum(near * .33, h * 2), 0] = 0
    s = np.sign(v[:, 0]); V_ = list(map(tuple, v)); out = []; cutp = {}
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in cutp: t = v[a, 0] / (v[a, 0] - v[b, 0]); p = v[a] * (1 - t) + v[b] * t; p[0] = 0; cutp[k] = len(V_); V_.append(tuple(p))
        return cutp[k]
    for t in f:
        q = s[t]
        if (q >= 0).all():
            if (q > 0).any(): out.append(tuple(t))
            continue
        if (q <= 0).all(): continue
        P = []
        for i in range(3):
            a, b = t[i], t[(i + 1) % 3]
            if s[a] >= 0: P.append(a)
            if s[a] * s[b] < 0: P.append(mid(a, b))
        for i in range(1, len(P) - 1): out.append((P[0], P[i], P[i + 1]))
    f = np.array(out, np.int64); v = np.array(V_); u, iv = np.unique(f, return_inverse=True); v = v[u]; f = iv.reshape(f.shape); ar = np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1); f = f[(ar > 1e-10) & (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; return v.astype(F).copy(order='C'), f.astype(np.int32)
def soft_pick(im, u, v, tx):
    """the picture at (u, v), made as coarse as the dots it is printed with (tx, a dot's share of its width), so its edges stay smooth"""
    from scipy.ndimage import map_coordinates
    q = np.asarray(im, np.float32).copy(); q[..., :3] *= q[..., 3:4]; H_, W_ = q.shape[:2]; n = max(3, int(round(1.1 / tx))); k = n / W_
    if k < 1: q = np.stack([np.asarray(Image.fromarray(q[..., i], 'F').resize((n, max(3, int(round(H_ * k)))), Image.BOX)) for i in range(4)], 2)
    H_, W_ = q.shape[:2]; r = np.stack([map_coordinates(q[..., i], [v * H_ - .5, u * W_ - .5], order=1, mode='nearest') for i in range(4)], 1); r[:, :3] /= np.maximum(r[:, 3:4], 1e-4); return np.clip(r, 0, 1)
class Part:
    def __init__(s, M, name, **o):
        s.M = M; s.name = name; s.pr = []; s.nz = []; s.dc = []; s.o = dict(cav=.35, edge=0, dirt=0, blood=0, pf=2.5, pc=.25, pf2=14, pc2=.12, edgeC='#c8c0b8', dirtC='#1a120c', bloodC='#4a0408', dirtY=0, bloodF=2.2, bloodT=.22, rough=.7, metal=0, glow=0, glowT=0, coat=0, tris=1500, res=.014, scale=1, k=.03, kc=.03, bone=None, soft=1, sig=.035, inside=.03, sheen=0, kind='cloth', slot=0, wv='none', twin=False, wfrom=None, group=None, cover=None); s.o.update(o)
        s.k = s.o['k']; s.kc = s.o['kc']; s.bone = s.o['bone'] or M.names[0]; s.mir = False; s.det = False; s.at = np.zeros(12, F); s.skin = None; s.col('#888')
    def noise(s, kind, f, amp, geo=False, s_=0, w=0, ax=(0, 1, 0), seed=0):
        r = np.zeros(1, ND)[0]; r['i'] = (NK[kind], int(geo)); r['f'] = (f, amp, s_, w, *nrm(ax), seed or len(s.nz) + 1); s.nz.append(r); return s
    def col(s, a, b=None, n=None, g=None):
        s.at[0:3] = C(a); s.at[3:6] = C(b if b is not None else a)
        if n is not None: s.at[6:11] = 0; s.at[6:6 + len(n)] = n
        if g is not None: s.at[11] = g
        return s
    def _add(s, t, R, c, p, rad, bone=None, k=None, kc=None, op=0, soft=None, w=1, cen=None, det=False, col=None, n=None, g=None):
        keep = s.at.copy()
        if col is not None: s.col(*(col if isinstance(col, (tuple, list)) else (col,)))
        if n is not None: s.at[6:11] = 0; s.at[6:6 + len(n)] = n
        if g is not None: s.at[11] = g
        bone = bone or s.bone
        def put(R, c, p, cen, bn):
            r = np.zeros(1, PD)[0]; r['i'] = (t, op, s.M.names.index(bn), int(det or s.det)); r['k'] = (s.k if k is None else k, max(1e-4, s.kc if kc is None else kc), w, s.o['soft'] if soft is None else soft)
            I = R.T; r['m'] = np.hstack([I, (-I @ c)[:, None]]).ravel(); r['p'][:len(p)] = p; r['bs'] = (*cen, rad); r['at'] = s.at; s.pr.append(r)
        R = np.eye(3) if R is None else np.asarray(R, float); c = np.asarray(c, float); cen = c if cen is None else np.asarray(cen, float); put(R, c, p, cen, bone)
        if s.mir:
            X = np.diag([-1., 1, 1]); q = list(p)
            if t == 8: q[0] *= -1; q[3] *= -1; q[6] *= -1
            if t == 5: q[5] = -q[5]
            if t == 9: q[4] = -q[4]
            put(X @ R @ X, X @ c, q, X @ cen, s.M.other(bone))
        s.at = keep; return s
    def like(s, part, off=.012, **o):
        """the shape of another part, a little fatter: clothes over clothes. Cut it to size with keep()"""
        return s._add(10, None, (0, 0, 0), (s.M.parts.index(part), off), 60., **o)
    def keep(s, f, *a, k=.012, **o):
        """only what is inside this shape stays"""
        return getattr(s, f)(*a, op=2, k=k, **o)
    def ball(s, c, r, R=None, **o):
        r = [r] * 3 if np.isscalar(r) else r; return s._add(0, R, c, r, max(r), **o)
    def limb(s, a, b, r1, r2, flat=(1, 1), side=(0, 0, 1), **o):
        a = V(a); b = V(b); d = b - a; h = np.linalg.norm(d); return s._add(1, along(d if h > 1e-6 else (0, 1, 0), side), a, (h, r1, r2, flat[0], flat[1]), h / 2 + max(r1, r2) * max(1, *flat), cen=(a + b) / 2, **o)
    def chain(s, pts, rs, bones=None, flat=(1, 1), n=None, **o):
        """one long limb through several points; bones: one, or a list spread along it"""
        if isinstance(bones, tuple) and not isinstance(bones[0], str): flat = bones; bones = None
        if isinstance(n, (list, tuple)): o['n'] = n; n = None
        bones = bones or o.pop('bone', None); o.pop('bone', None); n = n or max(len(pts) * 3, 4); P = curve(pts, n); q = np.interp(np.linspace(0, len(rs) - 1, n), range(len(rs)), rs)
        for i in range(n - 1): s.limb(P[i], P[i + 1], q[i], q[i + 1], flat, bone=(bones[min(int(i / (n - 1) * len(bones)), len(bones) - 1)] if isinstance(bones, (list, tuple)) else bones), **o)
        return s
    def lock(s, pts, rs, up=None, flat=(1.5, .62), n=None, lines=3., bone=None, bones=None, seed=None, **o):
        """a lock of hair through the points: wide and flat, lying the way up points at each step (a function, a direction, or the middle it grows round)"""
        n = n or max(6, len(pts) * 3); P = curve(pts, n); q = np.interp(np.linspace(0, len(rs) - 1, n), range(len(rs)), rs); s.nlock = getattr(s, 'nlock', 0) + 1; sd = (seed or s.nlock) % 97 + .37; y = 0.
        for i in range(n - 1):
            m = (P[i] + P[i + 1]) / 2; u = up(m) if callable(up) else (0, 0, 1) if up is None else up; l = np.linalg.norm(P[i + 1] - P[i]); b = bones[min(int(i / (n - 1) * len(bones)), len(bones) - 1)] if bones else bone
            k0 = len(s.pr); s.limb(P[i], P[i + 1], q[i], q[i + 1], flat, side=u, bone=b, **o)
            for r in s.pr[k0:]: r['p'][9] = sd; r['p'][10] = lines; r['p'][11] = y
            y += l
        return s
    def box(s, c, h, R=None, rd=.01, taper=0, slab=0, **o): return s._add(2, R, c, (*h, rd, taper, slab), np.linalg.norm(h) * (1 + abs(taper)), **o)
    def cyl(s, a, b, r1, r2=None, rd=.005, flat=(1, 1), side=(0, 0, 1), **o):
        a = V(a); b = V(b); r2 = r1 if r2 is None else r2; h = np.linalg.norm(b - a) / 2; return s._add(3, along(b - a, side), (a + b) / 2, (h, r1, r2, rd, flat[0], flat[1]), math.hypot(h, max(r1, r2) * max(1, *flat)), **o)
    def ring(s, c, R_, r, axis=(0, 1, 0), sx=1, side=(0, 0, 1), **o): return s._add(4, along(axis, side), c, (R_, r, sx), (R_ + r) * max(1, sx), **o)
    def skirt(s, c, h, r0, r1, folds=7, amp=.04, ph=0, th=.012, pw=1, rag=0, arc=0, R=None, oval=(0, 0), **o): return s._add(5, R, c, (h, r0, r1, folds, amp, ph, th, pw, rag, arc, *oval), (math.hypot(h * (1 + rag), max(r0, r1) + amp) + th) * max(1, *oval), **o)
    def gear(s, c, th, r, tooth, n, axis=(0, 1, 0), hole=0, sharp=.35, **o): return s._add(6, along(axis), c, (th, r, tooth, n, sharp, hole), math.hypot(th, r + tooth), **o)
    def half(s, c, r, cut=0, R=None, **o): return s._add(7, R, c, (*r, cut), max(r), **o)
    def tri(s, a, b, c, th=.008, **o):
        m = (V(a) + V(b) + V(c)) / 3; return s._add(8, None, (0, 0, 0), (*a, *b, *c, th), max(np.linalg.norm(V(q) - m) for q in (a, b, c)) + th, cen=m, **o)
    def blade(s, a, b, w, t, tip=.2, curve=0, side=(0, 0, 1), pw=.8, **o):
        a = V(a); b = V(b); h = np.linalg.norm(b - a); return s._add(9, along(b - a, side), a, (h, w, t, tip * h, curve, pw), h / 2 + w + abs(curve) * h, cen=(a + b) / 2, **o)
    def fan(s, pts, th=.008, bones=None, **o):
        """a skin stretched over a fan of points (the first is the middle)"""
        for i in range(1, len(pts) - 1): s.tri(pts[0], pts[i], pts[i + 1], th, **({**o, 'bone': bones[min(i - 1, len(bones) - 1)]} if bones else o))
        return s
    def decal(s, im, c, R=None, w=.3, h=.1, d=.1, wear=.2, glow=0):
        """a picture printed on to whatever lies in a box: R's x is its right, y its up, z out of the page"""
        s.dc.append((np.asarray(im.convert('RGBA')).astype(F) / 255, V(c), np.eye(3) if R is None else R, w, h, d, wear, glow)); return s
    def print_(s, P, N, res):
        for im, c, R, w, h, d, wear, gl in s.dc:
            q = (P - c) @ R; u = q[:, 0] / w + .5; v = .5 - q[:, 1] / h; m = (u > 0) & (u < 1) & (v > 0) & (v < 1) & (abs(q[:, 2]) < d) & ((N @ R[:, 2]) > .1)
            if not m.any(): continue
            t = soft_pick(im, u[m], v[m], math.sqrt(w * h / m.sum()) / w); a = t[:, 3:4] * np.clip(1 - wear * 2.2 * (1 - res[m, 6:7]) - wear * .35, 0, 1); res[m, 3:6] = res[m, 3:6] * (1 - a) + t[:, :3] ** 2.2 * (.75 + .25 * res[m, 6:7]) * a
            if gl: res[m, 7] = np.maximum(res[m, 7], a[:, 0] * gl)
    def cut(s, f, *a, **o): return getattr(s, f)(*a, op=1, **o)
    def paint(s, f, *a, w=1, **o): return getattr(s, f)(*a, op=3, w=w, **o)
    def c1(s):
        """the part on its own, to measure while it is being made"""
        if any(q['i'][0] == 10 for q in s.pr): s._all = [q.c_() for q in s.M.parts]; s._arr = (CP * len(s._all))(*s._all); L.setcur(ctypes.byref(s._arr)); return s._arr[s.M.parts.index(s)]
        return s.c_()
    def __enter__(s): s.mir = True; return s
    def __exit__(s, *a): s.mir = False
    def c_(s):
        P = np.array(s.pr, PD); N = np.array(s.nz, ND) if s.nz else np.zeros(1, ND); o = s.o; r = CP(); r.np = len(P); r.nn = len(s.nz); s._keep = (P, N); r.pr = P.ctypes.data; r.nz = N.ctypes.data
        for n in 'cav edge dirt blood pf pc pf2 pc2 dirtY bloodF bloodT rough metal glow glowT coat'.split(): setattr(r, n, float(o[n]))
        r.twin = int(bool(o['twin'])); r.lo = (ctypes.c_float * 3)(-99, -99, -99); r.hi = (ctypes.c_float * 3)(99, 99, 99)
        for n in ('edgeC', 'dirtC', 'bloodC'): setattr(r, n, (ctypes.c_float * 3)(*C(o[n])))
        mx = P['at'][:, 6:11].max(0) if len(P) else np.zeros(5); r.geoAmp = float(sum(abs(n['f'][1]) * mx[min(i, 4)] for i, n in enumerate(s.nz) if n['i'][1])); r.allAmp = float(sum(abs(n['f'][1]) * mx[min(i, 4)] for i, n in enumerate(s.nz))) + 1e-4; return r
class Model:
    def __init__(s, name, **o): s.name = name; s.names = []; s.par = []; s.pos = []; s.parts = []; s.o = dict(tex=1024, q=80); s.o.update(o)
    def bone(s, n, par, pos): s.names.append(n); s.par.append(s.names.index(par) if par else -1); s.pos.append(tuple(float(x) for x in pos)); return s
    def bones(s, txt):
        """name parent x y z per line; a name ending in L gets its R twin on the other side"""
        for l in txt.strip().split('\n'):
            q = l.split()
            if len(q) < 5: continue
            p = None if q[1] == '-' else q[1]; x, y, z = map(float, q[2:5]); s.bone(q[0], p, (x, y, z))
            if q[0].endswith('L') or q[0][:-1].endswith('L') and q[0][-1].isdigit(): s.bone(s.other_(q[0]), s.other_(p) if p and s.other_(p) in s.names else p, (-x, y, z))
        return s
    @staticmethod
    def other_(n):
        if n[-1] in 'LR': return n[:-1] + ('R' if n[-1] == 'L' else 'L')
        if len(n) > 1 and n[-2] in 'LR' and n[-1].isdigit(): return n[:-2] + ('R' if n[-2] == 'L' else 'L') + n[-1]
        return n
    def other(s, n): o = s.other_(n); return o if o in s.names else n
    def p(s, n): return V(s.pos[s.names.index(n)])
    def part(s, name, **o): q = Part(s, name, **o); s.parts.append(q); return q
    def arr(s):
        s._c = [p.c_() for p in s.parts]; A = (CP * len(s._c))(*s._c); s._A = A
        for i in range(len(A)): L.accel(ctypes.byref(A[i]), ctypes.byref(A), NT)
        return A
    def look(s, out, W=420, H=560, yaw=25, pitch=6, dist=None, at=None, fov=.36, tile=None):
        A = s.arr(); lo, hi = s.bounds(); c = (lo + hi) / 2 if at is None else V(at); dist = dist or max(hi[1] - lo[1], max(hi[0] - lo[0], (hi[2] - lo[2]) * .85) * H / W) * .56 / fov * .85 + (hi[2] - lo[2]) * .12; ims = []
        for yw in (tile or [yaw]):
            a, b = math.radians(yw), math.radians(pitch); f = -V(math.sin(a) * math.cos(b), math.sin(b), math.cos(a) * math.cos(b)); e = c - f * dist; r = nrm(np.cross(f, (0, 1, 0))); u = np.cross(r, f); buf = np.zeros((H, W, 3), np.uint8); g = [np.array(x, F) for x in (e, r, u, f)]
            L.render(A, len(s.parts), W, H, *[fp(x) for x in g], ctypes.c_float(fov), buf.ctypes.data_as(ctypes.c_void_p), NT); ims.append(buf)
        Image.fromarray(np.hstack(ims)).save(out); return out
    def bounds(s):
        lo = np.full(3, 1e9); hi = -lo
        for p in s.parts:
            for q in p.pr:
                if q['i'][1] == 0 and q['i'][0] != 10: lo = np.minimum(lo, q['bs'][:3] - q['bs'][3] * .8); hi = np.maximum(hi, q['bs'][:3] + q['bs'][3] * .8)
        lo[1] = max(lo[1], -.3); return lo, hi
    def mesh(s, i, res=None, tris=None):
        from skimage.measure import marching_cubes
        import pyfqmr
        p = s.parts[i]; A = s._A; c = A[i]; tw = p.o['twin']; h = res or p.o['res']; q = [x for x in p.pr if x['i'][1] == 0 and x['i'][0] != 10]
        if q: lo = np.min([x['bs'][:3] - x['bs'][3] for x in q], 0) - .03 - c.geoAmp * 2; hi = np.max([x['bs'][:3] + x['bs'][3] for x in q], 0) + .03 + c.geoAmp * 2
        else: lo = np.array([9.] * 3); hi = -lo
        for x in p.pr:
            if x['i'][0] == 10: r = s.parts[int(x['p'][0])]; w = [y for y in r.pr if y['i'][1] == 0 and y['i'][0] != 10] or [y for z in r.pr if z['i'][0] == 10 for y in s.parts[int(z['p'][0])].pr if y['i'][1] == 0 and y['i'][0] != 10]; lo = np.minimum(lo, np.min([y['bs'][:3] - y['bs'][3] for y in w], 0) - .06 - x['p'][1]); hi = np.maximum(hi, np.max([y['bs'][:3] + y['bs'][3] for y in w], 0) + .06 + x['p'][1])
        for x in p.pr: # what is kept only inside a shape cannot be bigger than the shape
            if x['i'][1] == 2 and x['bs'][3] < 9: lo = np.maximum(lo, x['bs'][:3] - x['bs'][3] - .03); hi = np.minimum(hi, x['bs'][:3] + x['bs'][3] + .03)
        if tw: lo[0] = max(lo[0], -4.5 * h) if lo[0] > -4.5 * h - .5 or True else lo[0]
        n = np.ceil((hi - lo) / h).astype(int) + 1
        while np.prod(n.astype(float)) > 9e7: h *= 1.15; n = np.ceil((hi - lo) / h).astype(int) + 1
        vol = np.zeros((n[2], n[1], n[0]), F); o = np.array(lo, F); L.grid(ctypes.byref(c), fp(o), ctypes.c_float(h), int(n[0]), int(n[1]), int(n[2]), fp(vol), NT)
        for ax in range(3): # nothing may run off the edge of the block
            sl = [slice(None)] * 3; sl[ax] = 0; vol[tuple(sl)] = 1; sl[ax] = -1; vol[tuple(sl)] = 1
        v, f, _, _ = marching_cubes(vol, 0.0, spacing=(h, h, h)); v = (v[:, ::-1] + lo); f = f[:, ::-1]
        if any(z['i'][0] == 11 and z['i'][1] for z in p.nz) or p.o.get('norags', True): # crumbs hanging in the air
            from scipy.sparse import coo_matrix
            from scipy.sparse.csgraph import connected_components
            _, lb = connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (len(v), len(v))), directed=False); n_ = np.bincount(lb[f[:, 0]]); ok_ = n_[lb[f[:, 0]]] > (max(200, .05 * n_.max()) if p.o.get('norags') else 24); f = f[ok_]; u, iv = np.unique(f, return_inverse=True); v = v[u]; f = iv.reshape(f.shape)
        T = tris or p.o['tris']; T = T // 2 + 40 if tw else T; S = pyfqmr.Simplify(); S.setMesh(v.astype(np.float64), f.astype(np.int32)); S.simplify_mesh(target_count=int(T), aggressiveness=p.o.get('agg', 5), preserve_border=False, verbose=False); v, f, _ = S.getMesh(); v = np.array(v, F).copy(order='C'); f = np.array(f, np.int32)
        if tw: v, f = halve(v, f, h)
        mid = abs(v[:, 0]) < 1e-6; L.snapN(ctypes.byref(c), len(v), fp(v), 3); 
        if tw: v[mid, 0] = 0; v[:, 0] = np.where(mid, 0, np.maximum(v[:, 0], 1e-5))
        g = np.zeros_like(v); L.gradN(ctypes.byref(c), len(v), fp(v), fp(g), ctypes.c_float(h * .8), 1)
        if tw: g[mid, 0] = 0; g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-9
        fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); d = (fn * g[f[:, 0]]).sum(1)
        if (d < 0).mean() > .5: f = f[:, ::-1].copy()
        return v, f, g
    def shell(s, v, g, inw, f, side):
        """the outside of a cloth as a cloud of dots with their directions. side: a belt, or a waistband, which only holds what is beside it"""
        from scipy.spatial import cKDTree
        f = f[~inw[f].any(1)]; N = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); ar = np.linalg.norm(N, axis=1) / 2; N = nrm_(N * np.where((N * g[f].sum(1)).sum(1) < 0, -1, 1)[:, None])
        if side: k = abs(N[:, 1]) < .6; f, N, ar = f[k], N[k], ar[k]
        if not len(f) or ar.sum() <= 0: return None
        R = np.random.RandomState(1); k = R.choice(len(f), int(min(60000, ar.sum() / 1.3e-4)) + 50, p=ar / ar.sum()); S = bary(v[f[k]], R); return cKDTree(S), S, N[k]
    def showing(s, v, g, inw, f, u, side):
        """where a part (its triangles u) still shows through the cloth f that lies over it: dots 6 mm apart on it that are outside"""
        q = s.shell(v, g, inw, f, side); u = u[~inw[u].any(1)]
        if q is None or not len(u): return ''
        kd, S, N = q; F = np.cross(v[u[:, 1]] - v[u[:, 0]], v[u[:, 2]] - v[u[:, 0]]); ar = np.linalg.norm(F, axis=1) / 2; F = nrm_(F * np.where((F * g[u].sum(1)).sum(1) < 0, -1, 1)[:, None]); R = np.random.RandomState(2); k = R.choice(len(u), int(ar.sum() / 1.4e-4) + 20, p=ar / ar.sum()); X = bary(v[u[k]], R); d, i = kd.query(X, k=6); e = X[:, None] - S[i]; h = (e * N[i]).sum(2); lat = np.linalg.norm(e - h[..., None] * N[i], axis=2).min(1); c = (F[k] * nrm_(N[i].mean(1))).sum(1); w = (lat < .012) & (h.min(1) > .002) & (h.mean(1) < (.035 if side else .11)) & (c > .4)
        if w.sum() < 5: return ''
        x = X[w] * .5; return '%d dots up to %.0f mm, about (%.2f %.2f %.2f)' % (w.sum(), h[w].mean(1).max() * 500, np.median(abs(x[:, 0])), np.median(x[:, 1]), np.median(x[:, 2]))
    def under(s, v, g, inw, f, m, mg, cap, pid, ADJ, DG, side=False, tight=False):
        """how each corner in m has to move to lie under a cloth (its triangles f), by a margin mg: measured against the outside of the finished cloth, and less near its edges, where it shows"""
        from scipy.spatial import cKDTree
        D = np.zeros((len(v), 3)); q = s.shell(v, g, inw, f, side)
        if q is None: return D
        kd, S, N = q
        d, i = kd.query(v[m], k=6); e = v[m][:, None] - S[i]; h = (e * N[i]).sum(2); lat = np.linalg.norm(e - h[..., None] * N[i], axis=2).min(1); w = 1 / (d + .004); h = (h * w).sum(1) / w.sum(1); n_ = (N[i] * w[..., None]).sum(1); n_ /= np.linalg.norm(n_, axis=1, keepdims=True) + 1e-9; c = (g[m] * n_).sum(1)
        near = (lat < .020) & (abs(h) < .11); on = near & (c > .40) & ~inw[m]; ix = np.nonzero(m)[0]; vis = ~near & ~inw[m]
        if not on.any(): return D
        fade = np.clip((cKDTree(v[m][vis]).query(v[m])[0] - .015) / .06, 0, 1) if vis.any() and not tight else np.ones(len(ix)); r0 = np.where(on, np.clip(h + .010, 0, cap), 0); r1 = np.where(on, np.clip(fade * (h + mg[m]), 0, cap), 0); fo = np.clip((.055 - h) / .02, 0, 1) if side else 1.; r0 = r0 * fo; r1 = r1 * fo; D[ix] = -n_ * np.maximum(r0, r1)[:, None]; E = np.zeros_like(D); E[ix] = -n_ * r0[:, None]; ON = np.zeros(len(v), bool); ON[ix] = on
        for _ in range(3): A = (ADJ @ D) / DG[:, None] * .8; D = np.where((ON & (np.linalg.norm(A, axis=1) > np.linalg.norm(D, axis=1)))[:, None], A, D)
        for q in np.unique(pid[m]): # the inside wall of a hem, and its rim, go with the outside
            o = np.nonzero(ON & (pid == q))[0]; z = ix[(pid[ix] == q) & ~on & (near | inw[ix])]
            if len(o) and len(z): dd, k = cKDTree(v[o]).query(v[z]); D[z] = D[o[k]] * np.clip((.10 - dd) / .03, 0, 1)[:, None]; E[z] = E[o[k]] * np.clip((.10 - dd) / .03, 0, 1)[:, None]; ON[z] = True
        for _ in range(2): E = np.where(ON[:, None], E, np.where(m[:, None], .6 * (ADJ @ E) / DG[:, None], 0)) # what shows beside it follows a little
        return np.where(ON[:, None], D, E)
    def carved(s, v, pid):
        """which corners are on a cut face (the inside wall of a hem or a cuff, a rim, the back of an opening) and not on the outside of the cloth"""
        out = np.zeros(len(v), bool)
        for i, p in enumerate(s.parts):
            m = np.nonzero(pid == i)[0]; q = [x for x in p.pr if x['i'][1] == 0]
            if not len(m) or not q or len(q) == len(p.pr): continue
            keep = p.pr, p._keep; p.pr = q; c = p.c_(); mine = p._keep; p.pr, p._keep = keep; a = v[m].astype(F).copy(order='C'); d = np.empty(len(m), F); L.evalN(ctypes.byref(c), len(m), fp(a), fp(d), 1); out[m] = d < -.007
        return out
    def build(s, out, size=None, log=True, lods=(1., .34, .10)):
        import xatlas, meshoptimizer as mo
        from scipy.spatial import cKDTree
        from scipy.ndimage import distance_transform_edt
        from scipy.sparse import coo_matrix
        fi = ctypes.POINTER(ctypes.c_uint); ff_ = ctypes.POINTER(ctypes.c_float); sz = ctypes.c_size_t; fn_ = mo.simplifier.lib.meshopt_simplifyWithAttributes; fn_.argtypes = [fi, fi, sz, ff_, sz, sz, ff_, sz, ff_, sz, ctypes.c_void_p, sz, ctypes.c_float, ctypes.c_uint, ff_]; fn_.restype = sz
        W = size or s.o['tex']; ms = []; PN = {p.name: p for p in s.parts}
        if 'legs' in PN and PN['legs'].o.get('drape') and 'shoes' in PN and not PN['shoes'].o['cover']: PN['legs'].o['cover'] = tuple(PN['legs'].o['cover'] or ()) + ('shoes',) # trousers hang over the boots, unless the boots go over them
        A = s.arr()
        for i, p in enumerate(s.parts):
            v, f, g = s.mesh(i); keep = np.zeros(len(v), bool)
            for j, q in enumerate(s.parts): # what is well inside another part is never seen
                if j == i or p.o['inside'] <= 0 or q.o['group'] or q.o.get('nohide') or (p.o['cover'] and q.name in p.o['cover']) or q.name in ('apron', 'aprons', 'apront'): continue
                d = np.zeros(len(v), F); L.evalN(ctypes.byref(A[j]), len(v), fp(v), fp(d), 1); keep |= d < -p.o['inside']
            f = f[~keep[f].all(1)]
            if not len(f): print('  nothing left of', p.name); f = np.zeros((1, 3), int)
            u, inv = np.unique(f, return_inverse=True); v = v[u].copy(order='C'); g = g[u].copy(order='C'); f = inv.reshape(f.shape).astype(np.uint32); ms.append((v, f, g))
        def smooth(v, f, n): # the pattern is cut on a smoothed copy, so folds and locks still come out in a few big pieces
            e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]], f[:, [1, 0]], f[:, [2, 1]], f[:, [0, 2]]]).astype(int); A_ = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(v), len(v))).tocsr(); A_.data[:] = 1; dg = np.asarray(A_.sum(1)).ravel()[:, None] + 1e-9; w = v.astype(float)
            for _ in range(n): w = w + .6 * (A_ @ w / dg - w)
            area = lambda x: np.linalg.norm(np.cross(x[f[:, 1]] - x[f[:, 0]], x[f[:, 2]] - x[f[:, 0]]), axis=1).sum(); return w * math.sqrt(area(v) / max(area(w), 1e-9))
        smo = [((smooth(v, f, p.o.get('relax', 10)) * p.o['scale']).astype(F), f) for (v, f, g), p in zip(ms, s.parts)]
        # a part that is all one colour (the ink lines of a drawn face) needs no pattern of its own: it takes its colour from the middle of one little square, so nothing from next door shows on it when the picture is small
        PLAIN = {}
        for i, p in enumerate(s.parts):
            if p.name not in ('ink', 'beads', 'fangs') or p.o['group'] or len(ms[i][1]) < 8: continue
            k = np.linspace(0, len(ms[i][0]) - 1, 400).astype(int); a = ms[i][0][k].astype(F).copy(order='C'); n = ms[i][2][k].astype(F).copy(order='C'); o = np.zeros((len(k), 8), F); L.bake((CP * 1)(A[i]), 1, 0, len(k), fp(a), fp(n), ctypes.c_float(.012), fp(o), NT)
            if o[:, 3:6].std(0).max() < (.02 if p.name == 'ink' else .09): PLAIN[i] = o.mean(0); sq = .085; smo[i] = (np.array([[0, 0, 0], [sq, 0, 0], [sq, sq, 0], [0, sq, 0]], F), np.array([[0, 1, 2], [0, 2, 3]], np.uint32))
        co = xatlas.ChartOptions(); co.max_iterations = 3; co.normal_deviation_weight = 1.2; co.roundness_weight = .02; co.straightness_weight = 3.; co.max_cost = 6.0; po = xatlas.PackOptions(); po.resolution = W; po.padding = max(2, W // 400); po.bilinear = True; po.create_image = False; po.bruteForce = False
        def pack(t):
            a = xatlas.Atlas(); [a.add_mesh(w, f) for w, f in smo]; po.texels_per_unit = t; a.generate(co, po, False); return a
        at = pack(0.); tpu = at.texels_per_unit * W / max(at.width, at.height); good = None
        for mul in (.94, 1.0, 1.06, 1.12, 1.18, 1.25, 1.33, 1.42, 1.55, 1.7, 1.9, 2.1, 2.3, 2.6): # as big as it will go and still fit on one sheet
            a2 = pack(tpu * mul)
            if a2.atlas_count > 1 or max(a2.width, a2.height) > W + 2:
                if good: break
                continue
            at = a2; good = mul
        if log: print('  sheet x%s %dx%d, %d pieces, use %.2f' % (good, at.width, at.height, at.chart_count, at.utilization))
        aw, ah = at.width, at.height; VV = []; FF = []; off = 0
        for i, (v, f, g) in enumerate(ms):
            vm, ix, uv = at[i]
            if i in PLAIN: PLAIN[i] = (PLAIN[i], uv); VV.append((v, g, np.repeat(uv.mean(0)[None], len(v), 0), np.full(len(v), i))); FF.append(f.astype(np.int64) + off); off += len(v); continue
            VV.append((v[vm], g[vm], uv, np.full(len(vm), i))); FF.append(ix.astype(np.int64) + off); off += len(vm)
        v, g, uv, pid = (np.concatenate([a[k] for a in VV]) for k in range(4)); f = np.concatenate(FF).astype(np.int32); uv = uv.astype(np.float64); q = max(aw, ah) / W; dots = lambda u: (u * [aw, ah] / q if uv.max() <= 1.001 else u / q).astype(F); uvp = dots(uv) # in dots
        e1 = v[f[:, 1]] - v[f[:, 0]]; e2 = v[f[:, 2]] - v[f[:, 0]]; d1 = uvp[f[:, 1]] - uvp[f[:, 0]]; d2 = uvp[f[:, 2]] - uvp[f[:, 0]]; det = d1[:, 0] * d2[:, 1] - d1[:, 1] * d2[:, 0]; det = np.where(abs(det) < 1e-9, 1e-9, det); tg = (e1 * d2[:, 1:2] - e2 * d1[:, 1:2]) / det[:, None]; bt = (e2 * d1[:, 0:1] - e1 * d2[:, 0:1]) / det[:, None]; T = np.zeros_like(v); Bt = np.zeros_like(v)
        for k in range(3): np.add.at(T, f[:, k], tg / (np.linalg.norm(tg, axis=1, keepdims=True) + 1e-9)); np.add.at(Bt, f[:, k], bt / (np.linalg.norm(bt, axis=1, keepdims=True) + 1e-9))
        T = T - g * (T * g).sum(1, keepdims=True); z_ = np.linalg.norm(T, axis=1) < 1e-6; T[z_] = np.cross(g[z_], np.where(abs(g[z_][:, 1:2]) > .9, [[1., 0, 0]], [[0, 1., 0]])); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; sg = np.where((np.cross(g, T) * Bt).sum(1) < 0, -1., 1.)
        ids = np.zeros((W, W), np.int32); bc = np.zeros((W, W, 2), F); tri = uvp[f].reshape(-1, 6).astype(F).copy(order='C'); L.rast(len(f), fp(tri), W, W, ids.ctypes.data_as(ctypes.c_void_p), fp(bc)); ok = ids >= 0; yy, xx = np.nonzero(ok); t = ids[ok]; b = bc[ok]; w3 = np.stack([1 - b.sum(1), b[:, 0], b[:, 1]], 1)[..., None]
        P = (v[f[t]] * w3).sum(1).astype(F); N = (g[f[t]] * w3).sum(1); N = (N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)).astype(F); TT = (T[f[t]] * w3).sum(1); TT -= N * (TT * N).sum(1, keepdims=True); TT /= np.linalg.norm(TT, axis=1, keepdims=True) + 1e-9; BB = np.cross(N, TT) * sg[f[t][:, 0]][:, None]; pp = pid[f[t][:, 0]]; res = np.zeros((len(P), 8), F)
        base = [i for i, p in enumerate(s.parts) if not p.o['group']]; AB = (CP * len(base))(*[A[i] for i in base]) # the shade in the creases comes from what everybody of this kind wears
        for i, p in enumerate(s.parts):
            m = np.nonzero(pp == i)[0]
            if not len(m): continue
            a = P[m].copy(order='C'); n = N[m].copy(order='C'); o = np.zeros((len(m), 8), F); c = A[i]
            if p.o['twin'] and not p.o.get('solo') and not p.o['group'] and any(s.parts[k].o.get('solo') and not s.parts[k].o['twin'] for k in base): b2 = [k for k in base if s.parts[k].o['twin'] or not s.parts[k].o.get('solo')]; B_ = (CP * len(b2))(*[A[k] for k in b2]); L.bake(B_, len(b2), b2.index(i), len(m), fp(a), fp(n), ctypes.c_float(.012 + 2.2 * c.allAmp), fp(o), NT) # both halves share one picture: no shadow on it from a thing that is only on one side
            elif p.o['group'] or p.o.get('solo'): B_ = (CP * 1)(c); L.bake(B_, 1, 0, len(m), fp(a), fp(n), ctypes.c_float(.012 + 2.2 * c.allAmp), fp(o), NT)
            else: L.bake(AB, len(base), base.index(i), len(m), fp(a), fp(n), ctypes.c_float(.012 + 2.2 * c.allAmp), fp(o), NT)
            p.print_(P[m], N[m], o)
            if p.o.get('dye'): # a print is looked up at eight spots in every dot, so its edges come out smooth
                tm = t[m]; far = lambda x: x * np.minimum(1, .012 / (np.linalg.norm(x, axis=1, keepdims=True) + 1e-9)); a1 = far(tg[tm]); b1 = far(bt[tm]); S = np.zeros_like(o)
                for x, y in ((-.56, -.19), (-.19, .56), (.56, .19), (.19, -.56), (-.31, .19), (.19, .31), (.31, -.19), (-.19, -.31)): o2 = o.copy(); p.o['dye']((P[m] + a1 * x + b1 * y).astype(F), N[m], o2); S += o2 / 8
                o[:] = S
            res[m] = o
        gn = res[:, :3]; tn = np.stack([(gn * TT).sum(1), (gn * BB).sum(1), (gn * N).sum(1)], 1); tn[:, 2] = np.maximum(tn[:, 2], .15); tn /= np.linalg.norm(tn, axis=1, keepdims=True); full = np.zeros((W, W, 7), F); full[yy, xx, :3] = np.clip(res[:, 3:6], 0, 1) ** (1 / 2.2); full[yy, xx, 3:5] = tn[:, :2] * .5 + .5; full[yy, xx, 5] = res[:, 6]; full[yy, xx, 6] = np.clip(res[:, 7], 0, 1)
        for o, u in PLAIN.values(): u = dots(u.astype(np.float64)); x0, y0 = np.floor(u.min(0)).astype(int); x1, y1 = np.ceil(u.max(0)).astype(int); full[y0:y1, x0:x1] = [*(np.clip(o[3:6], 0, 1) ** (1 / 2.2)), .5, .5, max(o[6], .9), min(max(o[7], 0), 1)]; ok[y0:y1, x0:x1] = True
        dist_, idx = distance_transform_edt(~ok, return_indices=True); near = full[idx[0], idx[1]]; full = np.where((dist_ < 4)[..., None], near, soft_fill(near, dist_ < 4)); full = (np.clip(full, 0, 1) * 255 + .5).astype(np.uint8)
        # which bones hold what
        nb = len(s.names); WW = np.zeros((len(v), nb), F)
        for i, p in enumerate(s.parts):
            m = np.nonzero(pid == i)[0]; a = v[m].astype(F).copy(order='C'); src = p.o['wfrom'] or p
            if p.o.get('one'): WW[m, s.names.index(p.o['one'])] = 1; continue
            if p.skin is not None: WW[m] = p.skin(a); continue
            w = np.zeros((len(m), nb), F); L.weights(ctypes.byref(A[s.parts.index(src)]), len(m), fp(a), nb, ctypes.c_float(p.o['sig']), fp(w)); WW[m] = w / (w.sum(1, keepdims=True) + 1e-9)
            if p.o.get('apart'): # trousers: under the crotch, one leg has nothing to do with the other
                mid = abs(a[:, 0]) < (1e-4 if p.o['twin'] else .012); k = np.clip((a[:, 1] - (a[mid, 1].min() if mid.any() else 0) + .10) / .10, 0, 1); w = WW[m]
                for sd, e_ in (((1, 'R'),) if p.o['twin'] else ((1, 'R'), (-1, 'L'))): z_ = np.nonzero(a[:, 0] * sd >= 0)[0]; J_ = [j for j, n_ in enumerate(s.names) if n_ in ('leg' + e_, 'shin' + e_, 'foot' + e_, 'toe' + e_)]; w[np.ix_(z_, J_)] *= k[z_][:, None]
                WW[m] = w / (w.sum(1, keepdims=True) + 1e-9)
        for i, p in enumerate(s.parts): # the chest and the head share a neck: along it they turn together
            if not p.o.get('neck') or p.o['neck'] not in PN: continue
            m = np.nonzero(pid == i)[0]; a = v[m].astype(F).copy(order='C'); j = s.parts.index(PN[p.o['neck']]); d = np.zeros(len(m), F); L.evalN(ctypes.byref(A[j]), len(m), fp(a), fp(d), 1); w = np.zeros((len(m), nb), F); L.weights(ctypes.byref(A[j]), len(m), fp(a), nb, ctypes.c_float(s.parts[j].o['sig']), fp(w)); w /= w.sum(1, keepdims=True) + 1e-9; k = np.clip(1.15 - abs(d) / .035, 0, 1)[:, None]; WW[m] = WW[m] * (1 - k) + w * k
        # the right hand side: the left one turned over, on the same patch of the picture
        VS = []; FS = []; off = 0; rng = []; ot = [s.names.index(s.other(n)) for n in s.names]
        for i, p in enumerate(s.parts):
            m = np.nonzero(pid == i)[0]; lo_ = m[0]; ff = f[(pid[f[:, 0]] == i)] - lo_; rec = [v[m], g[m], T[m], sg[m], uvp[m], WW[m], np.full(len(m), i)]
            if p.o['twin']:
                X = np.array([-1., 1, 1], F); r2 = [rec[0] * X, rec[1] * X, rec[2] * X, -rec[3], rec[4], rec[5][:, ot], rec[6]]; ff = np.concatenate([ff, ff[:, ::-1] + len(m)]); rec = [np.concatenate([x, y]) for x, y in zip(rec, r2)]
            VS.append(rec); FS.append(ff + off); off += len(rec[0])
        v, g, T, sg, uvp, WW, pid = (np.concatenate([r[k] for r in VS]) for k in range(7)); n = len(v); assert n < 65536
        for i, q in enumerate(s.parts): # a jacket bends the way the shirt inside it does
            if q.name not in ('jacket', 'waistcoat') and not q.o.get('borrow'): continue
            a = np.nonzero(pid == i)[0]; b = np.nonzero(np.isin(pid, [k for k, r in enumerate(s.parts) if r.name in (q.o.get('borrow') or ('top', 'shirt', 'tee', 'singlet', 'arms', 'bust')) and (not r.o['group'] or r.o['group'] == q.o['group']) and k != i]))[0]
            if not len(a) or not len(b): continue
            dd, k = cKDTree(v[b]).query(v[a], k=8); w = 1 / (dd + .006) * np.clip((g[b[k]] * g[a][:, None]).sum(2), 0, 1); t_ = np.clip((.13 - dd[:, 0]) / .06, 0, 1) * np.clip(w.sum(1) / 8, 0, 1); WW[a] = WW[a] * (1 - t_)[:, None] + (WW[b[k]] * (w / (w.sum(1, keepdims=True) + 1e-9))[..., None]).sum(1) * t_[:, None]
        # a coat goes over a shirt: what it hides is drawn in a little (if it can come off: only while it is worn), so nothing pokes through at a bend
        inw = s.carved(v, pid); NM = np.array([p.name for p in s.parts])[pid]; GR = np.array([bool(p.o['group']) for p in s.parts])[pid]
        if s.o.get('post'): v, g, T = s.o['post'](v, g, T, WW)
        _, wi, wf = np.unique(np.concatenate([np.round(v * 2e4), pid[:, None]], 1), axis=0, return_index=True, return_inverse=True); wf = wf.ravel(); vw, gw, pw, iw = v[wi].astype(float), g[wi].astype(float), pid[wi], inw[wi]; FW = [wf[a.astype(int)] if len(a) else np.zeros((0, 3), int) for a in FS]; ED = np.concatenate([np.concatenate([a[:, [0, 1]], a[:, [1, 2]], a[:, [2, 0]]]) for a in FW if len(a)]); ADJ = coo_matrix((np.ones(len(ED) * 2), (np.r_[ED[:, 0], ED[:, 1]], np.r_[ED[:, 1], ED[:, 0]])), (len(vw), len(vw))).tocsr(); ADJ.data[:] = 1; DG = np.asarray(ADJ.sum(1)).ravel() + 1e-9; limb_ = np.array([n.startswith(('arm', 'fore', 'del', 'hand')) for n in s.names])[WW[wi].argmax(1)]; OF = np.zeros((len(vw), 3)); OM = np.zeros(len(vw), int); moved = np.zeros((len(vw), 3))
        for j, q in enumerate(s.parts):
            if not q.o['cover'] or not len(FW[j]): continue
            m = np.isin(NM[wi], q.o['cover']) & (pw != j) & ~GR[wi]
            if not m.any(): continue
            sk = np.isin(NM[wi], ('bust', 'arms', 'hands')); D = s.under(vw, gw, iw, FW[j], m, np.where(sk, np.where(limb_, .036, .012) if q.o['group'] else .040, .026) + q.o.get('deep', 0.), q.o.get('squash', .055), pw, ADJ, DG, q.o.get('side'), q.o.get('tight')); c = np.linalg.norm(D, axis=1)
            if q.o['group'] and (m & sk).any() and (m & ~sk).any(): # skin goes in as far as the shirt on it does
                a, b = np.nonzero(m & sk)[0], np.nonzero(m & ~sk)[0]; dd, k = cKDTree(vw[b]).query(vw[a], k=min(14, len(b))); e = (c[b[k]] * (dd < .06)).argmax(1); k = k[np.arange(len(a)), e]; dd = dd[np.arange(len(a)), e]; w = (dd < .06) & (c[b[k]] > c[a]); D[a[w]] = D[b[k[w]]]; c = np.linalg.norm(D, axis=1)
            if q.o['group']: w = c > np.linalg.norm(OF, axis=1); OF[w] = D[w]; OM[c > .0008] |= 2 if q.o['group'] == 'wc' else 1
            else: vw = vw + D; moved = moved + D
        if log:
            for j, q in enumerate(s.parts):
                if not q.o['cover'] or not len(FW[j]): continue
                w = vw + OF * ((OM & (2 if q.o['group'] == 'wc' else 1)) > 0)[:, None] if q.o['group'] else vw
                for i, r in enumerate(s.parts):
                    if r.name in q.o['cover'] and i != j and not r.o['group'] and len(FW[i]):
                        z = s.showing(w, gw, iw, FW[j], FW[i], q.o.get('side'))
                        if z: print('  showing: %s through %s,' % (r.name, q.name), z)
        v = v + moved[wf]
        sc = s.o.get('sc', .5); v = v * sc; jo = np.argsort(-WW, 1)[:, :4]; jw = np.take_along_axis(WW, jo, 1); jw /= jw.sum(1, keepdims=True) + 1e-9; jq = np.round(jw * 255).astype(int); jq[:, 0] += 255 - jq.sum(1)
        IB = []; o0 = 0; rng = [[] for _ in s.parts]
        for li, k in enumerate(lods):
            for i, p in enumerate(s.parts):
                ff = FS[i].astype(np.uint32).ravel(); cnt = len(ff)
                if k < 1:
                    kk = max(k * p.o.get('lod', 1.), .02); u = np.unique(ff); pos = v[u].astype(F).copy(order='C'); nr = g[u].astype(F).copy(order='C'); ix = np.searchsorted(u, ff).astype(np.uint32); dst = np.zeros(cnt, np.uint32); tg_ = max(12, int(cnt / 3 * kk)) * 3
                    if p.o.get('lod', 1.) * (1 if li == 1 else .6) < .02: c2 = 0
                    else: c2 = mo.simplify_with_attributes(dst, ix, pos, nr, np.full(3, .25 if li == 1 else .08, F), target_index_count=tg_, target_error=.06 if li == 1 else .5)
                    if li > 1 and c2 > tg_ * 1.6: c3 = mo.simplify_sloppy(dst, ix, pos, target_index_count=tg_, target_error=.5); c2 = c3 if c3 else c2
                    ff = u[dst[:c2]].astype(np.uint32); cnt = c2
                if cnt: d2 = np.zeros(cnt, np.uint32); mo.optimize_vertex_cache(d2, ff, cnt, n); ff = d2
                IB.append(ff[:cnt]); rng[i] += [o0, int(cnt)]; o0 += int(cnt)
        ib = np.concatenate(IB).astype('<u2').tobytes(); lo = v.min(0); hi = v.max(0); ext = float(max(hi - lo)) / 2; mid = (lo + hi) / 2
        VB = np.zeros(n, np.dtype([('p', '<i2', 3), ('sh', 'u1'), ('wv', 'u1'), ('n', 'i1', 3), ('ks', 'i1'), ('t', 'i1', 4), ('uv', '<u2', 2), ('j', 'u1', 4), ('w', 'u1', 4), ('m', 'u1', 4)])); O = [p.o for p in s.parts]; pick = lambda fn: np.array([fn(o) for o in O])[pid]
        VB['p'] = np.round((v - mid) / ext * 32767); VB['n'] = np.round(g * 127); VB['t'][:, :3] = np.round(T * 127); VB['t'][:, 3] = sg * 127; VB['uv'] = np.clip(np.round(uvp / W * 65535), 0, 65535); VB['j'] = jo; VB['w'] = jq
        VB['sh'] = pick(lambda o: int(o['sheen'] * 255)); VB['wv'] = pick(lambda o: WV[o['wv']]); VB['ks'] = pick(lambda o: KIND[o['kind']] + 8 * o['slot']); VB['m'] = np.round(np.clip(np.stack([pick(lambda o: o['rough']), pick(lambda o: o['metal']), pick(lambda o: min(1, o['glow'] / 4)), pick(lambda o: o['coat'])], 1), 0, 1) * 255)
        def wb(a, q, **k): b = io.BytesIO(); Image.fromarray(a).save(b, 'WEBP', quality=q, method=6, **k); return b.getvalue()
        h2 = W // 2; small = lambda a: np.asarray(Image.fromarray(a).resize((h2, h2), Image.BOX)); maps = np.zeros((W + h2, W * 2), np.uint8); maps[:W, :W] = full[..., 3]; maps[:W, W:] = full[..., 4]; maps[W:, :h2] = small(full[..., 5]); maps[W:, h2:W] = small(full[..., 6]); col = wb(full[..., :3], s.o['q'], use_sharp_yuv=True); mp = wb(maps, s.o.get('mq', 62)); ob = np.concatenate([np.clip(np.round(OF[wf] / .060 * 127), -127, 127).astype('i1'), OM[wf][:, None].astype('i1')], 1).tobytes() if OM.any() else b''; vb = VB.tobytes(); ib += b'\0' * (-len(ib) % 4)
        head = dict(n=s.name, parts=[[p.name, r, p.o['group'] or 0] for p, r in zip(s.parts, rng)], v=n, i=o0, lods=len(lods), ext=round(ext, 5), mid=[round(float(x), 5) for x in mid], lo=[round(float(x), 3) for x in lo], hi=[round(float(x), 3) for x in hi], tex=W, bones=[[a, b, *[round(x * sc, 4) for x in c]] for a, b, c in zip(s.names, s.par, s.pos)], len=[len(vb), len(ib), len(col), len(mp)] + ([len(ob)] if ob else []), **(dict(uo=round(.060 / 127 * sc, 7)) if ob else {}), **s.o.get('head', {})); hj = json.dumps(head, separators=(',', ':')).encode(); hj += b' ' * (-len(hj) % 4)
        open(out, 'wb').write(b'CAST' + struct.pack('<I', len(hj)) + hj + vb + ib + col + mp + ob)
        if log: print(s.name, 'tris', [sum(r[k * 2 + 1] for r in rng) // 3 for k in range(len(lods))], 'verts', n, 'bones', nb, 'fill %.2f' % ok.mean(), 'KB', [round(x / 1024) for x in (len(vb), len(ib), len(col), len(mp))], '=', os.path.getsize(out) // 1024); print('  ' + ' '.join('%s %d' % (p.name, r[1] // 3) for p, r in zip(s.parts, rng)))
        if os.environ.get('DUMP'): Image.fromarray(full[..., :3]).save(out + '.col.png'); Image.fromarray(maps).save(out + '.map.png')
        return out
