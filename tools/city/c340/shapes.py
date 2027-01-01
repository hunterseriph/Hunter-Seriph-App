"""Cuts the tavern's shapes for tavern.js: the letters of its sign, the raven, the thorns. python3 shapes.py > shapes.js
Each shape: {p: [x, y, ...] in thousandths, t: [corner numbers, three to a triangle], e: [[start, how many], ...] its edges, for the sides}"""
import json, math, os, sys
import numpy as np, mapbox_earcut as ec
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon, MultiPolygon, LineString
from shapely.ops import unary_union
from shapely.validation import make_valid
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../../cast')
from raven import BODY, spl
def parts(g):
    if g.geom_type == 'Polygon': return [g]
    return [p for p in getattr(g, 'geoms', []) for p in parts(p)] if g.geom_type != 'Polygon' else [g]
def pack(g, tol=.0015, mn=1e-5):
    P = []; T = []; E = []
    for poly in parts(g):
        poly = poly.simplify(tol)
        if poly.area < mn or poly.geom_type != 'Polygon': continue
        rings = [np.array(poly.exterior.coords)[:-1]] + [np.array(r.coords)[:-1] for r in poly.interiors]; V = np.vstack(rings).astype(np.float64); ends = np.cumsum([len(r) for r in rings]).astype(np.uint32); tri = ec.triangulate_float64(V, ends); b = len(P) // 2
        for a, c, d in tri.reshape(-1, 3):
            A, C, D = V[a], V[c], V[d]; s = (C[0] - A[0]) * (D[1] - A[1]) - (C[1] - A[1]) * (D[0] - A[0]); T += [int(a + b), int(c + b), int(d + b)] if s > 0 else [int(a + b), int(d + b), int(c + b)]
        q = b
        for i, r in enumerate(rings):
            ar = sum(r[k][0] * r[(k + 1) % len(r)][1] - r[(k + 1) % len(r)][0] * r[k][1] for k in range(len(r))); E.append([q, len(r), 1 if (ar > 0) == (i == 0) else -1]); q += len(r)
        P += [int(round(v * 1000)) for v in V.reshape(-1)]
    return dict(p=P, t=T, e=E)
def glyph(f, ch):
    gs = f.getGlyphSet(); pen = DecomposingRecordingPen(gs); gs[f.getBestCmap()[ord(ch)]].draw(pen); C = []; c = []; up = f['head'].unitsPerEm
    for op, a in pen.value:
        if op == 'moveTo': c = [a[0]]
        elif op == 'lineTo': c.append(a[0])
        elif op == 'qCurveTo':
            pts = list(a); on = c[-1]; seq = []
            for i, p in enumerate(pts[:-1]): e = pts[-1] if i == len(pts) - 2 else ((p[0] + pts[i + 1][0]) / 2, (p[1] + pts[i + 1][1]) / 2); seq.append((p, e))
            for p, e in seq: c += [((1 - t) ** 2 * on[0] + 2 * (1 - t) * t * p[0] + t * t * e[0], (1 - t) ** 2 * on[1] + 2 * (1 - t) * t * p[1] + t * t * e[1]) for t in (.34, .67, 1.)]; on = e
        elif op == 'curveTo':
            o, (p1, p2, p3) = c[-1], a; c += [tuple((1 - t) ** 3 * o[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k] for k in (0, 1)) for t in (.25, .5, .75, 1.)]
        elif op in ('closePath', 'endPath') and len(c) > 2: C.append(np.array(c) / up)
    g = None
    for q in sorted(C, key=lambda q: -abs(Polygon(q).area)):
        s = make_valid(Polygon(q)); g = s if g is None else g.symmetric_difference(s)
    return g, gs[f.getBestCmap()[ord(ch)]].width / up
def word(f, t, gap=1.03):
    x = 0; L = []
    for ch in t:
        if ch == ' ': x += .24; continue
        g, w = glyph(f, ch); L.append((ch, x)); x += w * gap
    return L, x
f = TTFont(HERE + '/../../cast/art/pirata.ttf'); out = {}; G = {}
for ch in sorted(set("Beebs Tavern") - {' '}): g, w = glyph(f, ch); G[ch] = pack(g, .003)
L, W = word(f, 'Beebs Tavern'); out['G'] = G; out['W'] = [[c, round(x * 1000)] for c, x in L]; out['WW'] = round(W * 1000)
# the raven: body, feathers of the throat, legs, all in one outline; y up, its feet at 0
T = lambda P: [(x, 1 - y) for x, y in P]; S = [Polygon(T(spl(BODY, 6)))]
for x, y, a, l in ((.655, .345, 62, .050), (.660, .385, 70, .055), (.655, .430, 76, .052), (.645, .480, 84, .050), (.630, .530, 92, .050), (.605, .585, 102, .048), (.570, .640, 112, .046), (.525, .692, 122, .044), (.470, .735, 128, .040), (.690, .302, 50, .040), (.112, .952, 128, .05), (.085, .955, 140, .05)):
    t = math.radians(a); u = np.array((math.cos(t), math.sin(t))); s = np.array((-u[1], u[0])) * .016; c = np.array((x, y)) - u * .02; S.append(Polygon(T([c + s, c + u * l, c - s])))
for x0, x1 in ((.405, .432), (.475, .505)):
    S.append(LineString(T([(x0, .735), (x1, .845), (x1 - .004, .915)])).buffer(.0095, cap_style=2))
    for a, b in ((.075, .925), (.052, .945), (-.050, .935)): S.append(LineString(T([(x1 - .004, .912), (x1 + a * .6, .915), (x1 + a, b)])).buffer(.006, cap_style=2))
out['R'] = pack(unary_union([make_valid(s) for s in S]), .0016)
LN = []
for row, (k, l, n_, wd) in enumerate(((.0, .46, 7, .030), (.055, .33, 6, .030), (.10, .20, 5, .030))):
    for i in range(n_): t = i / (n_ - 1); a = np.array((.505 - .012 * row, .285 + .035 * row)) + np.array((.085, .255)) * t * (1 - .15 * row); ang = math.radians(124 + 5 * row - 13 * t); u = np.array((math.cos(ang), math.sin(ang))); s = np.array((-u[1], u[0])); Q = l * (1 - .50 * t); LN.append(LineString(T([a + s * wd * .4, a + u * Q * .55 + s * wd * .62, a + u * Q * .92 + s * wd * .25, a + u * Q])).buffer(.0032, cap_style=2))
LN.append(LineString(T([(.868, .240), (.812, .226), (.752, .222), (.715, .232)])).buffer(.0035, cap_style=2)); LN.append(Polygon(T([(.682 + .012 * math.cos(a), .188 + .012 * math.sin(a)) for a in np.linspace(0, 6.1, 10)])))
out['RL'] = pack(unary_union(LN), .0016, 1e-6)
# thorns: a spear with two horns grown out of it, every edge barbed
S = [Polygon([(-.030, .02), (0, -.16), (.030, .02), (.022, .52), (.055, .56), (0, .78), (-.055, .56), (-.022, .52)])]
for g in (-1, 1):
    for r, a0, a1, w in ((.34, -84, 14, .030), (.20, -84, 30, .022)):
        A = np.radians(np.linspace(a0, a1, 14)); c = (0, .40); o = [(g * (c[0] + math.cos(a) * (r + w * (1 - i / 13) * .9)), c[1] + math.sin(a) * (r + w * (1 - i / 13))) for i, a in enumerate(A)]; n = [(g * (c[0] + math.cos(a) * (r - w * (1 - i / 13) * .9)), c[1] + math.sin(a) * (r - w * (1 - i / 13))) for i, a in enumerate(A)]; S.append(Polygon(o + n[::-1]))
        for a in (-62, -38, -14): q = math.radians(a); u = np.array((math.cos(q), math.sin(q))); v = np.array((-u[1], u[0])); b = np.array(c) + u * r; S.append(Polygon([(g * p[0], p[1]) for p in (b + v * .020, b + u * .085 + v * .03, b - v * .020)]))
    S.append(Polygon([(g * .02, .16), (g * .15, .24), (g * .02, .22)]))
out['TH'] = pack(unary_union([make_valid(s) for s in S]), .0016)
# the twig it sits on
S = [Polygon([(-.46, .00), (-.20, .030), (.10, .012), (.46, .040), (.47, .020), (.12, -.022), (-.18, -.010)])]
for x, d, l in ((-.36, 1, .07), (-.27, -1, .08), (-.12, -1, .11), (-.02, -1, .09), (.10, -1, .10), (.22, 1, .08), (.30, -1, .08), (.40, 1, .06)): S.append(Polygon([(x - .016, .005), (x + .020 * d, d * l), (x + .018, .010)]))
out['TW'] = pack(unary_union([make_valid(s) for s in S]), .0012)
js = '/* cut by shapes.py: the letters on the sign, the raven, the thorns. Do not edit by hand. */\nwindow.SHP340 = ' + json.dumps(out, separators=(',', ':')) + ';\n'
open(HERE + '/shapes.js', 'w').write(js); print(len(js), 'bytes', {k: len(v['t']) // 3 for k, v in out.items() if isinstance(v, dict) and 't' in v}, {k: len(v['t']) // 3 for k, v in G.items()})
