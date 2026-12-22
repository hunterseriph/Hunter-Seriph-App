"""The boss sculptor's Python side: a model is bones and parts, a part is shapes blended together with its own colours and
surface. build() turns it into a light skinned mesh with baked colour, normal and shadow maps in one .bin file. See bosses/*.py."""
import ctypes, io, json, math, os, struct, subprocess, sys, tempfile
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SO = os.environ.get('SCULPT_SO', os.path.join(tempfile.gettempdir(), 'sculpt.so'))
if not os.path.exists(SO) or os.path.getmtime(SO) < os.path.getmtime(HERE + '/sculpt.c'):
    subprocess.check_call(['gcc', '-O3', '-march=native', '-ffast-math', '-shared', '-fPIC', '-o', SO, HERE + '/sculpt.c', '-lm', '-lpthread'])
L = ctypes.CDLL(SO); NT = os.cpu_count() or 2
F = np.float32; fp = lambda a: a.ctypes.data_as(ctypes.POINTER(ctypes.c_float))
class CP(ctypes.Structure):
    _fields_ = [('np', ctypes.c_int), ('nn', ctypes.c_int), ('pr', ctypes.c_void_p), ('nz', ctypes.c_void_p)] + [(n, ctypes.c_float) for n in 'cav edge dirt blood pf pc pf2 pc2'.split()] + [('edgeC', ctypes.c_float * 3), ('dirtC', ctypes.c_float * 3), ('bloodC', ctypes.c_float * 3)] + [(n, ctypes.c_float) for n in 'dirtY bloodF bloodT rough metal glow glowT coat geoAmp allAmp'.split()]
PD = np.dtype([('i', 'i4', 4), ('k', 'f4', 4), ('m', 'f4', 12), ('p', 'f4', 12), ('bs', 'f4', 4), ('at', 'f4', 12)])
ND = np.dtype([('i', 'i4', 2), ('f', 'f4', 8)])
NK = dict(fbm=1, ridge=2, plates=3, scales=4, strand=5, warts=6, dents=7, folds=8, veins=9, cuts=10, pits=11, drips=12, weave=13, bands=14)
def C(h):
    if not isinstance(h, str): return np.array(h, F)
    h = h.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h; return np.array([(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)], F)
V = lambda *a: np.array(a[0] if len(a) == 1 else a, float)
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
class Part:
    def __init__(s, M, name, **o):
        s.M = M; s.name = name; s.pr = []; s.nz = []; s.dc = []; s.o = dict(cav=.35, edge=0, dirt=0, blood=0, pf=2.5, pc=.25, pf2=14, pc2=.12, edgeC='#c8c0b8', dirtC='#1a120c', bloodC='#4a0408', dirtY=0, bloodF=2.2, bloodT=.22, rough=.7, metal=0, glow=0, glowT=0, coat=0, tris=1500, res=.014, scale=1, k=.03, kc=.03, bone=None, soft=1, sig=.035, inside=.03, sheen=0); s.o.update(o)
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
    def box(s, c, h, R=None, rd=.01, taper=0, **o): return s._add(2, R, c, (*h, rd, taper), np.linalg.norm(h) * (1 + abs(taper)), **o)
    def cyl(s, a, b, r1, r2=None, rd=.005, flat=(1, 1), side=(0, 0, 1), **o):
        a = V(a); b = V(b); r2 = r1 if r2 is None else r2; h = np.linalg.norm(b - a) / 2; return s._add(3, along(b - a, side), (a + b) / 2, (h, r1, r2, rd, flat[0], flat[1]), math.hypot(h, max(r1, r2) * max(1, *flat)), **o)
    def ring(s, c, R_, r, axis=(0, 1, 0), sx=1, side=(0, 0, 1), **o): return s._add(4, along(axis, side), c, (R_, r, sx), (R_ + r) * max(1, sx), **o)
    def skirt(s, c, h, r0, r1, folds=7, amp=.04, ph=0, th=.012, pw=1, rag=0, arc=0, R=None, **o): return s._add(5, R, c, (h, r0, r1, folds, amp, ph, th, pw, rag, arc), math.hypot(h * (1 + rag), max(r0, r1) + amp) + th, **o)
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
            y = np.clip((v[m] * im.shape[0]).astype(int), 0, im.shape[0] - 1); x = np.clip((u[m] * im.shape[1]).astype(int), 0, im.shape[1] - 1); t = im[y, x]; a = t[:, 3:4] * np.clip(1 - wear * 2.2 * (1 - res[m, 6:7]) - wear * .35, 0, 1); res[m, 3:6] = res[m, 3:6] * (1 - a) + t[:, :3] ** 2.2 * (.75 + .25 * res[m, 6:7]) * a
            if gl: res[m, 7] = np.maximum(res[m, 7], a[:, 0] * gl)
    def cut(s, f, *a, **o): return getattr(s, f)(*a, op=1, **o)
    def paint(s, f, *a, w=1, **o): return getattr(s, f)(*a, op=3, w=w, **o)
    def __enter__(s): s.mir = True; return s
    def __exit__(s, *a): s.mir = False
    def c_(s):
        P = np.array(s.pr, PD); N = np.array(s.nz, ND) if s.nz else np.zeros(1, ND); o = s.o; r = CP(); r.np = len(P); r.nn = len(s.nz); s._keep = (P, N); r.pr = P.ctypes.data; r.nz = N.ctypes.data
        for n in 'cav edge dirt blood pf pc pf2 pc2 dirtY bloodF bloodT rough metal glow glowT coat'.split(): setattr(r, n, float(o[n]))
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
    def arr(s): s._c = [p.c_() for p in s.parts]; return (CP * len(s._c))(*s._c)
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
                if q['i'][1] == 0: lo = np.minimum(lo, q['bs'][:3] - q['bs'][3] * .8); hi = np.maximum(hi, q['bs'][:3] + q['bs'][3] * .8)
        lo[1] = max(lo[1], -.3); return lo, hi
    def mesh(s, i, res=None, tris=None):
        from skimage.measure import marching_cubes
        import pyfqmr
        p = s.parts[i]; c = p.c_(); s._cc = c; h = res or p.o['res']; q = [x for x in p.pr if x['i'][1] == 0]; lo = np.min([x['bs'][:3] - x['bs'][3] for x in q], 0) - .05 - c.geoAmp * 2; hi = np.max([x['bs'][:3] + x['bs'][3] for x in q], 0) + .05 + c.geoAmp * 2
        n = np.ceil((hi - lo) / h).astype(int) + 1
        while np.prod(n.astype(float)) > 9e7: h *= 1.15; n = np.ceil((hi - lo) / h).astype(int) + 1
        vol = np.zeros((n[2], n[1], n[0]), F); o = np.array(lo, F); L.grid(ctypes.byref(c), fp(o), ctypes.c_float(h), int(n[0]), int(n[1]), int(n[2]), fp(vol), NT)
        for ax in range(3): # nothing may run off the edge of the block
            sl = [slice(None)] * 3; sl[ax] = 0; vol[tuple(sl)] = 1; sl[ax] = -1; vol[tuple(sl)] = 1
        v, f, _, _ = marching_cubes(vol, 0.0, spacing=(h, h, h)); v = (v[:, ::-1] + lo); f = f[:, ::-1] if True else f
        if any(z['i'][0] == 11 and z['i'][1] for z in p.nz) or p.o.get('norags'): # bits torn right off a cloth would hang in the air
            from scipy.sparse import coo_matrix
            from scipy.sparse.csgraph import connected_components
            _, lb = connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (len(v), len(v))), directed=False); n_ = np.bincount(lb[f[:, 0]]); ok_ = n_[lb[f[:, 0]]] > max(200, .05 * n_.max()); f = f[ok_]; u, iv = np.unique(f, return_inverse=True); v = v[u]; f = iv.reshape(f.shape)
        S = pyfqmr.Simplify(); S.setMesh(v.astype(np.float64), f.astype(np.int32)); T = tris or p.o['tris']; S.simplify_mesh(target_count=int(T), aggressiveness=5, preserve_border=False, verbose=False); v, f, _ = S.getMesh(); v = np.array(v, F).copy(order='C'); f = np.array(f, np.int32)
        L.snapN(ctypes.byref(c), len(v), fp(v), 2); g = np.zeros_like(v); L.gradN(ctypes.byref(c), len(v), fp(v), fp(g), ctypes.c_float(h * .8), 1)
        fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); d = (fn * g[f[:, 0]]).sum(1)
        if (d < 0).mean() > .5: f = f[:, ::-1].copy()
        return v, f, g
    def build(s, out, size=None, fast=False, log=True):
        import xatlas
        from scipy.ndimage import distance_transform_edt
        W = size or s.o['tex']; ms = []
        for i, p in enumerate(s.parts):
            v, f, g = s.mesh(i); keep = np.zeros(len(v), bool)
            for j, q in enumerate(s.parts): # what is well inside another part is never seen
                if j == i or p.o['inside'] <= 0: continue
                d = np.zeros(len(v), F); c = q.c_(); L.evalN(ctypes.byref(c), len(v), fp(v), fp(d), 1); keep |= d < -p.o['inside']
            f = f[~keep[f].all(1)]; u, inv = np.unique(f, return_inverse=True); v = v[u].copy(order='C'); g = g[u].copy(order='C'); f = inv.reshape(f.shape).astype(np.uint32); ms.append((v, f, g))
        at = xatlas.Atlas(); smo = []
        for (v, f, g), p in zip(ms, s.parts): # the pattern is cut on a smoothed copy, so rough fur still comes out in a few big pieces
            from scipy.sparse import coo_matrix
            n = len(v); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]], f[:, [1, 0]], f[:, [2, 1]], f[:, [0, 2]]]).astype(int); A_ = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); A_.data[:] = 1; dg = np.asarray(A_.sum(1)).ravel()[:, None] + 1e-9; w = v.astype(float)
            for it in range(p.o.get('relax', 14)): w = w + .6 * (A_ @ w / dg - w)
            area = lambda x: np.linalg.norm(np.cross(x[f[:, 1]] - x[f[:, 0]], x[f[:, 2]] - x[f[:, 0]]), axis=1).sum(); w *= math.sqrt(area(v) / max(area(w), 1e-9)); at.add_mesh((w * p.o['scale']).astype(F), f); smo.append((w, f, p))
        co = xatlas.ChartOptions(); co.max_iterations = 3; co.normal_deviation_weight = 1.2; co.roundness_weight = .02; co.straightness_weight = 3.; co.max_cost = 6.0; po = xatlas.PackOptions(); po.resolution = W; po.padding = max(2, W // 400); po.bilinear = True; po.create_image = False; po.bruteForce = False; at.generate(co, po, False)
        tpu = at.texels_per_unit * W / max(at.width, at.height); good = None
        for mul in (.94, 1.0, 1.06, 1.12, 1.18, 1.25, 1.33, 1.42): # as big as it will go and still fit on one sheet
            a2 = xatlas.Atlas(); [a2.add_mesh((w * p.o['scale'] ).astype(F), f) for w, f, p in smo]; po.texels_per_unit = tpu * mul; po.bruteForce = False; a2.generate(co, po, False)
            if a2.atlas_count > 1 or max(a2.width, a2.height) > W + 2:
                if good: break
                continue
            at = a2; good = mul
        if log: print('  sheet x%s %dx%d, %d pieces, use %.2f' % (good, at.width, at.height, at.chart_count, at.utilization))
        aw, ah = at.width, at.height; VV = []; FF = []; off = 0; info = []
        for i, (v, f, g) in enumerate(ms):
            vm, ix, uv = at[i]; VV.append((v[vm], g[vm], uv, np.full(len(vm), i))); FF.append(ix + off); info.append((s.parts[i].name, len(ix))); off += len(vm)
        v, g, uv, pid = (np.concatenate([a[k] for a in VV]) for k in range(4)); f = np.concatenate(FF).astype(np.int32); uv = uv.astype(np.float64); q = max(aw, ah) / W; uvp = (uv * [aw, ah] / q if uv.max() <= 1.001 else uv / q).astype(F) # in dots
        # tangents
        e1 = v[f[:, 1]] - v[f[:, 0]]; e2 = v[f[:, 2]] - v[f[:, 0]]; d1 = uvp[f[:, 1]] - uvp[f[:, 0]]; d2 = uvp[f[:, 2]] - uvp[f[:, 0]]; det = d1[:, 0] * d2[:, 1] - d1[:, 1] * d2[:, 0]; det = np.where(abs(det) < 1e-9, 1e-9, det); tg = (e1 * d2[:, 1:2] - e2 * d1[:, 1:2]) / det[:, None]; bt = (e2 * d1[:, 0:1] - e1 * d2[:, 0:1]) / det[:, None]; T = np.zeros_like(v); Bt = np.zeros_like(v)
        for k in range(3): np.add.at(T, f[:, k], tg / (np.linalg.norm(tg, axis=1, keepdims=True) + 1e-9)); np.add.at(Bt, f[:, k], bt / (np.linalg.norm(bt, axis=1, keepdims=True) + 1e-9))
        T = T - g * (T * g).sum(1, keepdims=True); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; sg = np.where((np.cross(g, T) * Bt).sum(1) < 0, -1., 1.)
        ids = np.zeros((W, W), np.int32); bc = np.zeros((W, W, 2), F); tri = uvp[f].reshape(-1, 6).astype(F).copy(order='C'); L.rast(len(f), fp(tri), W, W, ids.ctypes.data_as(ctypes.c_void_p), fp(bc)); A = s.arr(); im = np.zeros((W, W, 8), F); ok = ids >= 0; yy, xx = np.nonzero(ok); t = ids[ok]; b = bc[ok]; w3 = np.stack([1 - b.sum(1), b[:, 0], b[:, 1]], 1)[..., None]
        P = (v[f[t]] * w3).sum(1).astype(F); N = (g[f[t]] * w3).sum(1); N = (N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)).astype(F); TT = (T[f[t]] * w3).sum(1); TT -= N * (TT * N).sum(1, keepdims=True); TT /= np.linalg.norm(TT, axis=1, keepdims=True) + 1e-9; BB = np.cross(N, TT) * sg[f[t][:, 0]][:, None]; pp = pid[f[t][:, 0]]; res = np.zeros((len(P), 8), F)
        for i, p in enumerate(s.parts):
            m = np.nonzero(pp == i)[0]
            if not len(m): continue
            a = P[m].copy(order='C'); n = N[m].copy(order='C'); o = np.zeros((len(m), 8), F); c = A[i]; solo = s.o.get('solo'); L.bake((CP * 1)(c) if solo else A, 1 if solo else len(s.parts), 0 if solo else i, len(m), fp(a), fp(n), ctypes.c_float(.02 + 2.2 * c.allAmp), fp(o), NT); s.parts[i].print_(P[m], N[m], o); res[m] = o
        gn = res[:, :3]; tn = np.stack([(gn * TT).sum(1), (gn * BB).sum(1), (gn * N).sum(1)], 1); tn[:, 2] = np.maximum(tn[:, 2], .15); tn /= np.linalg.norm(tn, axis=1, keepdims=True); full = np.zeros((W, W, 7), F); full[yy, xx, :3] = np.clip(res[:, 3:6], 0, 1) ** (1 / 2.2); full[yy, xx, 3:5] = tn[:, :2] * .5 + .5; full[yy, xx, 5] = res[:, 6]; full[yy, xx, 6] = np.clip(res[:, 7], 0, 1)
        dist_, idx = distance_transform_edt(~ok, return_indices=True); near = full[idx[0], idx[1]]; full = np.where((dist_ < 4)[..., None], near, soft_fill(near, dist_ < 4)); full = (np.clip(full, 0, 1) * 255 + .5).astype(np.uint8)
        # skin
        nb = len(s.names); WW = np.zeros((len(v), nb), F)
        for i, p in enumerate(s.parts):
            m = np.nonzero(pid == i)[0]; a = v[m].astype(F).copy(order='C')
            if p.skin is not None: WW[m] = p.skin(a); continue
            c = p.c_(); w = np.zeros((len(m), nb), F); L.weights(ctypes.byref(c), len(m), fp(a), nb, ctypes.c_float(p.o['sig']), fp(w)); WW[m] = w
        jo = np.argsort(-WW, 1)[:, :4]; jw = np.take_along_axis(WW, jo, 1); jw /= jw.sum(1, keepdims=True) + 1e-9; jq = np.round(jw * 255).astype(int); jq[:, 0] += 255 - jq.sum(1)
        lo = v.min(0); hi = v.max(0); ext = float(max(hi - lo)) / 2; mid = (lo + hi) / 2; n = len(v); assert n < 65536
        VB = np.zeros(n, np.dtype([('p', '<i2', 3), ('_', '<i2'), ('n', 'i1', 4), ('t', 'i1', 4), ('uv', '<u2', 2), ('j', 'u1', 4), ('w', 'u1', 4), ('m', 'u1', 4)]))
        VB['p'] = np.round((v - mid) / ext * 32767); VB['n'][:, :3] = np.round(g * 127); VB['t'][:, :3] = np.round(T * 127); VB['t'][:, 3] = sg * 127; VB['uv'] = np.clip(np.round(uvp / W * 65535), 0, 65535); VB['j'] = jo; VB['w'] = jq
        mt = np.array([[p.o['rough'], p.o['metal'], min(1, p.o['glow'] / 4), p.o['coat']] for p in s.parts]); VB['m'] = np.round(np.clip(mt[pid], 0, 1) * 255); VB['_'] = [int(p.o['sheen'] * 255) for p in s.parts] and np.array([int(p.o['sheen'] * 32767) for p in s.parts])[pid]
        # order the triangles for the graphics chip: near ones together
        def wb(a, q, **k): b = io.BytesIO(); Image.fromarray(a).save(b, 'WEBP', quality=q, method=6, **k); return b.getvalue()
        h2 = W // 2; small = lambda a: np.asarray(Image.fromarray(a).resize((h2, h2), Image.BOX)); maps = np.zeros((W + h2, W * 2), np.uint8); maps[:W, :W] = full[..., 3]; maps[:W, W:] = full[..., 4]; maps[W:, :h2] = small(full[..., 5]); maps[W:, h2:W] = small(full[..., 6]); col = wb(full[..., :3], s.o['q']); mp = wb(maps, s.o.get('mq', 62)); ib = f.astype('<u2').tobytes(); vb = VB.tobytes(); ib += b'\0' * (-len(ib) % 4)
        rg = []; o0 = 0
        for nm_, c_n in info: rg.append([nm_, o0, c_n * 3]); o0 += c_n * 3
        head = dict(n=s.name, parts=rg, v=n, i=int(f.size), ext=round(ext, 5), mid=[round(float(x), 5) for x in mid], lo=[round(float(x), 3) for x in lo], hi=[round(float(x), 3) for x in hi], tex=W, bones=[[a, b, *[round(x, 4) for x in c]] for a, b, c in zip(s.names, s.par, s.pos)], len=[len(vb), len(ib), len(col), len(mp)]); hj = json.dumps(head, separators=(',', ':')).encode(); hj += b' ' * (-len(hj) % 4)
        open(out, 'wb').write(b'BOSS' + struct.pack('<I', len(hj)) + hj + vb + ib + col + mp)
        if log: print(s.name, 'tris', len(f), 'verts', n, 'bones', nb, 'fill %.2f' % ok.mean(), 'KB', [round(x / 1024) for x in (len(vb), len(ib), len(col), len(mp))], '=', os.path.getsize(out) // 1024, info)
        if os.environ.get('DUMP'): Image.fromarray(full[..., :3]).save(out + '.col.png'); Image.fromarray(maps).save(out + '.map.png')
        return out
