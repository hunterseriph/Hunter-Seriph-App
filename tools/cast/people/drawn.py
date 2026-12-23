"""Greebo and Shithead Laboozie, made from Hunter's own drawings of them: the same faces, clothes, boots and proportions.
Places on a face are given in the drawing's own dots, so they can be read straight off the picture."""
from odd import *
ART = os.path.join(HERE, 'art') + '/'
class Trace:
    """puts what is drawn at a dot of the picture on to the front of the head: dot (cx, cy) is at c in the model, and a dot is u wide there"""
    def __init__(s, h, f, cx, cy, u, c): s.h = h; s.f = f; s.cx = cx; s.cy = cy; s.u = u; s.c = V(c)
    def xy(s, x, y): return V(s.c[0] + (x - s.cx) * s.u, s.c[1] + (s.cy - y) * s.u, 0)
    def at(s, x, y): p = s.xy(x, y); return hit(s.f, p + V(0, 0, 1.6), -Zf, 2.6)
    def line(s, part, pts, w, bone='head', n=None, up=.003, **o):
        """a line of ink through the dots: w, how thick it is (in dots) along the way"""
        n = n or max(8, len(pts) * 5); P = curve([(a, b, 0) for a, b in pts], n)[:, :2]; q = np.interp(np.linspace(0, len(w) - 1, n), range(len(w)), w) * s.u / 2; Z = [s.at(x, y) for x, y in P]; Z = [(z[0] + z[1] * up, r) for z, r in zip(Z, q) if z[0] is not None]
        for (a, r1), (b, r2) in zip(Z, Z[1:]): part.limb(a, b, max(r1, .0035), max(r2, .0035), bone=bone, k=.002, **o)
    def eye(s, n, x, y, rx, ry, lean, pup, I, lw=8.5, white='#fffdf8'):
        """tall and white with a thick edge, lying on the head as it curves; pup: the big black pupil (x, y, rx, ry in dots), with a bite out of its right side"""
        M = s.h.M; q, g = s.at(x, y); B = along_z(nrm(g * V(.7, .4, 1))) @ rot(0, 0, lean); u = s.u; b = 'eye' + n; rx, ry = rx * u, ry * u; Rz = rot(0, 0, lean)
        for a in ('eye', 'lid'): M.pos[M.names.index(a + n)] = tuple(q)
        M.pos[M.names.index('brow' + n)] = tuple(q + V(0, ry * 1.4, 0)); M.bone('pup' + n, b, q); W = M.part('white' + n, kind='plain', rough=.16, coat=.9, tris=420, res=.0095, scale=1.2, bone=b, cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.8); W.col(white, tone(white, -.03)); W.like(s.f, .012, bone=b); W.keep('cyl', q - V(0, 0, .16), q + V(0, 0, .30), 1., rd=.0, flat=(rx, ry), side=Rz @ V(0, 1, 0), k=.004, kc=.001); m = 32; w = lw * u / 2; e_ = q * V(1, 1, 0)
        E_ = []
        for i in range(m): a = 2 * math.pi * i / m; c, _ = hit(s.f, e_ + Rz @ V(math.cos(a) * rx, math.sin(a) * ry, 0) + V(0, 0, 1.6), -Zf, 2.6); E_.append(c if c is not None else E_[-1])
        for a, c in zip(E_, E_[1:] + E_[:1]): I.limb(a + V(0, 0, .006), c + V(0, 0, .006), w, w, bone=b, k=.002)
        px, py, pa, pb = pup[0] * u, -pup[1] * u, pup[2] * u, pup[3] * u; pc, _ = hit(W, e_ + Rz @ V(px, py, 0) + V(0, 0, 1.6), -Zf, 2.6); K = [p for p in M.parts if p.name == 'pups']; K = K[0] if K else M.part('pups', kind='plain', rough=.2, coat=.7, tris=520, res=.0080, scale=.9, bone='eyeL', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.8); K.col(INK, INK); K.ball(pc + B @ V(0, 0, .004), V(pa, pb, .016), B, bone='pup' + n, k=.001); [K.cut('tri', pc + B @ V(pa * .16, pb * .08, z), pc + B @ V(pa * 1.7, pb * .80, z), pc + B @ V(pa * 1.7, -pb * .34, z), .006, k=.001, kc=.001) for z in np.arange(-.030, .046, .008)]; s.h.eyeq.append((q, B, rx, ry))
def bones_to(h, **o):
    """move a joint (and the one on the other side)"""
    M = h.M
    for n, p in o.items():
        M.pos[M.names.index(n)] = tuple(p); h.q[n] = V(p)
        if n.endswith('L'): M.pos[M.names.index(n[:-1] + 'R')] = tuple(V(p) * V(-1, 1, 1)); h.q[n[:-1] + 'R'] = V(p) * V(-1, 1, 1)
def turn(p, R, to, s=1.):
    """everything a part is made of, made bigger, turned about the middle and then moved"""
    if s != 1: lift(p, (0, 0, 0), (0, 0, 0), s)
    for r in p.pr: m = np.array(r['m'], float).reshape(3, 4); I = m[:, :3] @ R.T; r['m'][:] = np.hstack([I, (m[:, 3] - I @ to)[:, None]]).ravel(); r['bs'][:3] = R @ np.array(r['bs'][:3], float) + to
def feet(h, out, x, ball, ankle=.34):
    """big feet, toes turned out: where the ankle and the ball of the foot are, and what turns a shoe made at the middle into the left one"""
    R = rot(0, out, 0); to = V(x + .012, 0, .022); bones_to(h, footL=V(x, ankle, -.03), toeL=R @ V(0, .06, ball) + to); return R, to
def round_(p, c, y, n, r=.9, a0=0):
    """dots on the outside of a shoe all the way round, at a height, and which way each faces"""
    out = []
    for i in range(n): a = a0 + 2 * math.pi * i / n; d = V(math.sin(a), 0, math.cos(a)); q, _ = hit(p, V(c[0], y, c[2]) + d * r, -d, r); out += [(q, d)] if q is not None else []
    return out
def groove(p, c, y, r=.005, col='#3a3634', n=44):
    Q = [q for q, _ in round_(p, c, y, n)]; p.det = True; [p.cut('limb', a, b, r, r, k=.003, kc=.004, col=col, n=Z5, bone='toeL' if (a[2] + b[2]) / 2 > .24 else 'footL') for a, b in zip(Q, Q[1:] + Q[:1])]; p.det = False
def star_badge(n=160):
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.ellipse((4, 4, n - 5, n - 5), fill='#16131a'); d.ellipse((12, 12, n - 13, n - 13), fill='#f2efea'); c = n / 2; d.polygon([(c + math.sin(math.pi * i / 5) * n * (.30 if i % 2 == 0 else .125), c - math.cos(math.pi * i / 5) * n * (.30 if i % 2 == 0 else .125)) for i in range(10)], fill='#16131a'); return im
SOLE = [(z, float(np.interp(z, (-.130, -.035, .075, .180, .280, .375), (.150, .143, .150, .171, .185, .182))), 'toeL' if z > .24 else 'footL') for z in np.linspace(-.130, .375, 17)]
def hightops(h, out=20, x=.30, s=1.12):
    """black canvas high tops: white toes, fat white laces, silver eyelets, a star on the ankle and a thick white sole with teeth"""
    WHT = '#f4f1ec'; K_ = '#19161c'; R, to = feet(h, out, x, .27 * s); p = h.M.part('shoes', kind='cloth', wv='twill', rough=.62, sheen=.12, coat=.06, tris=3000, res=.0105, k=.03, kc=.004, twin=True, cav=.2, pc=.3, pf=6, pc2=.03, slot=0, bone='footL', sig=.05, scale=1.75); p.col(K_, tone(K_, .06)); C0 = V(0, 0, .12); so = dict(k=.05, kc=.003, col=(WHT, '#dcd8d2'), n=Z5)
    p.ball(V(0, .270, .330), V(.168, .130, .200), bone='toeL', k=.03); p.limb(V(0, .320, .250), V(0, .440, .040), .158, .146, bone='footL', k=.06); p.ball(V(0, .320, -.105), V(.142, .175, .138), bone='footL', k=.05); p.limb(V(0, .420, -.040), V(0, .700, -.030), .140, .150, bone='footL', k=.05); p.cut('box', V(0, .960, 0), V(.4, .32, .5), rot(-7), rd=.01, k=.012, kc=.001); p.cut('cyl', V(0, .54, -.03), V(0, .80, -.03), .118, k=.012, kc=.001); p.ring(V(0, .622, -.032), .140, .024, axis=nrm(V(0, 1, .12)), k=.012, col=(tone(K_, .10), K_))
    p.paint('ball', V(0, .215, .520), V(.250, .190, .215), col=(WHT, '#e4e0da'), kc=.006)
    for z, r, bn in SOLE: p.cyl(V(0, 0, z), V(0, .205, z), r * 1.02, r * .99, rd=.016, bone=bn, **so)
    p.cut('box', V(0, -.5, 0), V(.9, .5, .9), rd=.001, k=.004, kc=.001); p.cut('box', V(0, 0, .015), V(.5, .040, .055), rd=.006, k=.008, kc=.004, col='#c8c4be')
    p.paint('box', V(0, .152, .12), V(.6, .0095, .6), col='#26232a', kc=.003)
    for q, d in round_(p, C0, .05, 34): (p.cut('box', V(q[0], .035, q[2]), V(.0085, .062, .022), along(V(0, 1, 0), d), rd=.003, k=.004, kc=.005, col='#8a8680', n=Z5) if abs(q[2] - .015) > .075 else None)
    # five fat laces straight across, and the ring each one goes through
    for i in range(5):
        t = i / 4; C_ = lerp(V(0, .40, .300), V(0, .60, .105), t); w = .104 - .014 * t; dn = nrm(V(0, -1, -.75)); Q = [hit(p, C_ + V(a * w, 0, 0) - dn * .5, dn, .9)[0] for a in (-1, -.55, 0, .55, 1)]
        if any(q is None for q in Q): continue
        K = curve(Q, 11); [p.limb(a, b, .0225, .0225, (1.1, .9), side=-dn, k=.004, kc=.003, bone='footL', col=(WHT, '#e2deda'), n=[.1, 0]) for a, b in zip(K, K[1:])]
        for e in (Q[0], Q[-1]): g = nrm(V(e[0] * 3, .10, .10)); p.ring(e + g * .008, .021, .0070, axis=g, k=.002, kc=.002, col=('#d4d8de', '#8a8e96'), bone='footL', n=Z5)
    turn(p, R, to, s); B = star_badge()
    for g in (1, -1): d = R @ V(g, 0, -.10); q, n = hit(p, R @ V(0, .43, -.055) * s + to + d * .45, -d, .45); p.decal(B, q, along_z(nrm(n * V(1, .3, 1))), .14, .14, .06, wear=0)
    p.cut('box', V(-.5, .3, 0), V(.5, .9, .9), rd=.001, k=.002, kc=.001); h.shoe = p; return p
def workboots(h, out=20, x=.27, s=1.12):
    """tan work boots: a padded brown collar, gold laces through brass rings, white double stitching, a pale welt and a thick brown sole with lugs"""
    TN = '#d98a34'; SL = '#8a5a40'; WL = '#e2ac5c'; BR = '#46312a'; R, to = feet(h, out, x, .28 * s); p = h.M.part('shoes', kind='leather', wv='grain', rough=.52, coat=.14, inside=0, tris=3600, res=.0105, k=.03, kc=.004, twin=True, cav=.18, pc=.35, pf=4, pc2=.04, slot=0, bone='footL', sig=.05, scale=1.75, sheen=.12); p.col(TN, '#c47526'); C0 = V(0, 0, .12)
    p.ball(V(0, .320, .335), V(.172, .150, .205), bone='toeL', k=.03, col=('#e09540', TN)); p.limb(V(0, .325, .240), V(0, .420, .030), .162, .152, bone='footL', k=.06); p.ball(V(0, .330, -.100), V(.150, .180, .146), bone='footL', k=.05); p.limb(V(0, .400, -.040), V(0, .700, -.030), .150, .162, bone='footL', k=.05); p.cut('box', V(0, .930, 0), V(.4, .32, .5), rot(6), rd=.01, k=.012, kc=.001); p.cut('cyl', V(0, .50, -.03), V(0, .80, -.03), .130, k=.012, kc=.001)
    for z, r, bn in SOLE: p.cyl(V(0, 0, z), V(0, .175, z), r * 1.05, r * 1.06, rd=.010, bone=bn, k=.05, kc=.003, col=(SL, tone(SL, -.18)), n=Z5)
    for z, r, bn in SOLE: p.cyl(V(0, .172, z), V(0, .222, z), r * 1.075, r * 1.05, rd=.014, bone=bn, k=.05, kc=.003, col=(WL, tone(WL, -.10)), n=Z5)
    p.cut('box', V(0, -.5, 0), V(.9, .5, .9), rd=.001, k=.004, kc=.001); p.cut('box', V(0, 0, .010), V(.5, .070, .060), rd=.010, k=.010, kc=.004, col=tone(SL, -.45))
    for q, d in round_(p, C0, .05, 26): (p.cut('box', V(q[0], .030, q[2]), V(.013, .062, .032), along(V(0, 1, 0), d), rd=.004, k=.005, kc=.006, col=tone(SL, -.5), n=Z5) if abs(q[2] - .010) > .085 else None)
    p.det = True # the stitches round the welt
    for (a, _), (b, _) in zip(round_(p, C0, .216, 60)[::2], round_(p, C0, .216, 60)[1::2]): p.limb(a, b, .0036, .0036, k=.001, kc=.002, col='#b07a34', bone='toeL' if a[2] > .24 else 'footL', n=Z5)
    p.det = False
    # the padded collar round the back, and the tongue in front
    Q = [V(math.sin(a) * .158, .535 - .020 * math.cos(a), -.030 + math.cos(a) * .158) for a in np.radians(np.linspace(62, 298, 17))]; [p.limb(a, b, .046, .046, k=.010, kc=.004, bone='footL', col=(BR, tone(BR, -.25)), n=[.2, 0]) for a, b in zip(Q, Q[1:])]; p.ball(V(0, .625, .105), V(.080, .085, .030), rot(-14), bone='footL', k=.012, col=('#c47526', '#a86420'))
    G = []
    for i in range(3): # rings and crossed laces
        y0 = .365 + .088 * i; G.append([hit(p, V(g * (.094 + .006 * i), y0 + .16, .75), nrm(V(0, -.28, -1)), 1.)[0] for g in (1, -1)])
    for a in G:
        for e in a: g = nrm(e - V(0, e[1], -.05)); p.ring(e + g * .003, .0205, .0075, axis=g, k=.002, kc=.002, col=('#f0d060', '#a87a20'), bone='footL', n=Z5); p.ball(e + g * .001, .012, k=.001, kc=.002, col='#2a1a0c', bone='footL', n=Z5)
    LC = ('#e8a624', '#b87814'); fw = nrm(V(0, -.28, -1)); on_ = lambda q: hit(p, q - fw * .4, fw, .8)[0]; lace = lambda a, b, up=.012: [p.limb(u, v, .0135, .0135, k=.002, kc=.002, bone='footL', col=LC, n=[.3, 0]) for K in [[a - fw * .010] + [on_(lerp(a, b, s)) - fw * up for s in (.25, .5, .75)] + [b - fw * .010]] for u, v in zip(curve(K, 9), curve(K, 9)[1:])]
    lace(G[0][0], G[0][1]); [(lace(G[i][0], G[i + 1][1]), lace(G[i][1], G[i + 1][0], .024)) for i in range(2)]; lace(G[2][0], G[2][1], .018)
    # the seam from the heel down to the front of the laces, stitched twice in white
    p.det = True
    for g in (1, -1):
        L_ = [snapto(p, V(g * .22, y, z)) for y, z in ((.485, -.150), (.445, -.060), (.400, .060), (.350, .170), (.372, .215))]; L_ = curve(L_, 22); [p.cut('limb', a, b, .0055, .0055, k=.003, kc=.003, col='#7a4614', bone='footL') for a, b in zip(L_, L_[1:])]
        for dy in (-.020, -.040): S_ = curve([snapto(p, q + V(0, dy, 0)) for q in L_[1::3]], 34); [p.limb(a, b, .0042, .0042, k=.001, kc=.002, col='#fbf4e4', bone='footL', n=Z5) for a, b in zip(S_[::2], S_[1::2])]
    p.det = False; turn(p, R, to, s); p.cut('box', V(-.5, .3, 0), V(.5, .9, .9), rd=.001, k=.002, kc=.001); h.shoe = p; return p
def nose_edge(T, N, x, y, rx, ry, a0, a1, n=26):
    """the line round a nose, where it stands on the face"""
    out = []
    for a in np.radians(np.linspace(a0, a1, n)): p = T.xy(x + rx * math.cos(a), y - ry * math.sin(a)) + V(0, 0, 1.6); z = [q for q in (hit(N, p, -Zf, 2.6), hit(T.f, p, -Zf, 2.6)) if q[0] is not None]; q = max(z, key=lambda q: q[0][2]); out.append(q[0] + q[1] * .004)
    return out
def puff_hat(h, T, col='#f6f3ee'):
    """the chef's hat off the drawing: a tall band leaning to one side with three big puffs"""
    p = h.M.part('hat', group='ht', kind='cloth', wv='cotton', rough=.8, sheen=.35, tris=2200, res=.0125, bone='head', twin=False, cav=.3, slot=0, inside=.03, scale=.95, k=.03, kc=.01); p.col(col, tone(col, -.07), [1, 1]); p.noise('folds', 7, .004, False, ax=(1, .2, .3), w=2.); p.noise('fbm', 4, .008, True); u = T.u; b = T.xy(458, 292) + V(0, 0, -.03); t = T.xy(432, 190) + V(0, 0, -.03); p.cyl(b, t, 132 * u, 122 * u, rd=.012, flat=(1, .86), side=Zf, k=.006, col=(tone(col, .1), tone(col, -.05)), n=[.2, 0])
    for x, y, r, z in ((282, 172, 88, .10), (372, 118, 96, .13), (500, 92, 84, .10), (300, 160, 84, -.19), (400, 104, 92, -.23), (492, 100, 78, -.17), (246, 178, 62, -.05), (548, 98, 48, -.04)): p.ball(T.xy(x, y) + V(0, 0, z - .03), V(1, .96, .94) * r * u, k=.035)
    p.ball(T.xy(395, 130) + V(0, 0, -.04), V(150, 82, 120) * u, k=.05); p.cut('cyl', b - nrm(t - b) * .2, b + nrm(t - b) * .02, 122 * u, k=.006, flat=(1, .86), side=Zf); h.hat_ = p; return p
def pipingbag(h, side='R'):
    """the piping bag in his right hand: tied at the top, fat in the middle, a metal nozzle and a drip of filling"""
    g = -1 if side == 'R' else 1; q = h.q['hand' + side]; f = h.ad * V(g, 1, 1); s = h.hs * h.gbig; out = nrm(np.cross(Zf, h.ad)); out = (out if out[0] > 0 else -out) * V(g, 1, 1); c = q + f * .100 * s - out * .052 * s; ax = nrm(V(0, 0, 1) + f * .10); L_ = 1.16; P_ = lambda t: c + ax * (.56 - t) * L_ # t: 0 at the ruffle, 1 at the drip
    p = h.M.part('bag', kind='cloth', wv='none', rough=.42, coat=.3, sheen=.25, tris=1500, res=.0115, bone='hand' + side, one='hand' + side, inside=0, slot=0, group='bag', twin=False, cav=.35, scale=.9, k=.03, kc=.006); W_ = '#f4f1ec'; p.col(W_, '#dcd9d6', [1, 1]); p.noise('folds', 10, .006, False, ax=nrm(ax + V(.3, 0, 0)), w=1.); x = nrm(np.cross(ax, V(.2, 1, .1))); y = np.cross(ax, x)
    for i in range(14): a = 2 * math.pi * i / 14; d = x * math.cos(a) + y * math.sin(a); p.limb(P_(.175) + d * .040, P_(.005 + .02 * (i % 2)) + d * .150, .022, .030, k=.018) # the ruffle over the tie
    p.limb(P_(.10), P_(.20), .070, .055, k=.03); p.ring(P_(.195), .060, .018, axis=ax, k=.006, col=('#e8e4de', '#c8c4be'), n=Z5); p.chain([P_(.22), P_(.30), P_(.40), P_(.52), P_(.66), P_(.80)], [.070, .118, .140, .120, .090, .056], n=16, k=.05); p.limb(P_(.795), P_(.945), .054, .022, k=.004, kc=.002, col=('#d0d4da', '#8e929a'), n=Z5); p.cut('limb', P_(.93), P_(1.0), .012, .014, k=.003, kc=.003, col='#3a3634'); CR = ('#fbe6b4', '#f0cc84'); p.limb(P_(.935), P_(.985), .014, .012, k=.006, kc=.003, col=CR, n=Z5); p.ball(P_(1.015), V(.026, .026, .036), along_z(ax), k=.016, kc=.003, col=CR, n=Z5); return p
def camo(P, cols=('#566636', '#9c8655', '#2a2a24', '#664630'), f=3.9):
    """woodland camouflage in long ragged patches, as it is drawn"""
    def vn(q, seed): # smooth noise from a hash
        i = np.floor(q).astype(np.int64); u = q - i; u = u * u * (3 - 2 * u); r = 0.
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1): z = ((i[:, 0] + a) * 374761393 + (i[:, 1] + b) * 668265263 + (i[:, 2] + c) * 1440670441 + seed * 982451653) & 0xffffffff; z = ((z ^ (z >> 13)) * 1274126177) & 0xffffffff; z = z ^ (z >> 16); r = r + (z % 65536) / 65535. * (u[:, 0] if a else 1 - u[:, 0]) * (u[:, 1] if b else 1 - u[:, 1]) * (u[:, 2] if c else 1 - u[:, 2])
        return r
    q = P.astype(float) * V(1, 1.9, 1) * f; n = lambda s, k=1.: vn(q * k + s * 7.3, s) * .62 + vn(q * k * 2.3 + s * 3.1, s + 11) * .27 + vn(q * k * 6.1 + s, s + 23) * .11; k = np.tile(C(cols[0]), (len(P), 1)); k[n(1) > .545] = C(cols[1]); k[n(3, 1.25) > .640] = C(cols[3]); k[n(2, 1.15) > .625] = C(cols[2]); return k
def camo_cloth(P, N, o): o[:, 3:6] = camo(P) * (.36 + .64 * o[:, 6:7]) * (o[:, 3:6].mean(1, keepdims=True) / (o[:, 3:6].mean() + 1e-6)) ** .5
def greebo():
    """a cream pie in a golden crust, a chef's hat over one eye, long black apron with his sign on it, white gloves, high tops and a piping bag"""
    z_ = 1.12; D = {**{k: v * z_ for k, v in dict(lu=.21, ll=.27, tor=.385, neck=.015, shW=.185, hipW=.150, au=.190, al=.170, hand=.09, ft=.15, hl=.12).items()}, 'fk': .6, 'hab': .14}; h = Human('greebo', skin='#f6f2ea', hs=1.8, fat=1.0, sh=.37, hip=.30); h.gbig = 1.28; M = h.M; u = .002665; c = V(0, CH + .394, .03); h.eyeq = []; h.f['toon'] = dict(pup=.010, grin=2)
    P1 = '#f2a53a'; P2 = '#c8741c'; CR = '#fff2cf'; CR2 = '#fbe4b0'; f = M.part('pie', kind='plain', rough=.5, coat=.16, tris=4200, res=.0110, bone='head', twin=True, k=.04, kc=.012, cav=.12, pc=.4, pf=5, pf2=22, pc2=.03, slot=0, inside=0, scale=1.25); f.col(P1, P2, [.6, .3]); f.noise('fbm', 14, .005); f.noise('pits', 26, .002); h.face_ = f; h.c = c; h.r = .4875
    f.cyl(c + V(0, 0, -.215), c + V(0, 0, .030), .455, .560, rd=.03, flat=(1, .815), side=(0, 1, 0), k=.03)
    f.ball(c + V(0, 0, -.205), (.395, .320, .050), k=.02); f.ring(c + V(0, 0, -.225), .30, .012, axis=(0, 0, 1), side=(0, 1, 0), sx=1.22, k=.02)
    n = 34
    for i in range(n): # the crimps all round the edge, each leaning on the next
        a = 2 * math.pi * (i + .5) / n; d = nrm(V(math.sin(a) * .455, math.cos(a) * .560, 0)); q = c + V(math.sin(a) * .562, math.cos(a) * .458, .038); f.ball(q, V(.064, .060, .084), along(d, Zf), k=.026, col=(tone(P1, .12 * (i % 2)), P2))
    f.ball(c + V(0, 0, .070), (.505, .402, .150), k=.010, kc=.010, col=(CR, CR2), n=[.2, 0]); f.ball(c + V(0, .0, .100), (.455, .355, .150), k=.12, kc=.02, col=(CR, '#fbe4ae'), n=[.1, 0]); el = lambda a, r: hit(f, c * V(1, 1, 0) + V(math.sin(a) * .505 * r, math.cos(a) * .402 * r, 1.4), -Zf, 2.)[0]
    with f: # piped round the edge in long curls
        for i in range(9): a = math.radians(6 + 20 * i); Q = [el(a - .16, .97), el(a + .02, .93), el(a + .22, .84), el(a + .40, .74)]; f.chain(Q, [.014, .027, .024, .008], n=8, k=.040, kc=.020, bone='head', col=('#fffaf0', CR)); Q = [el(a - .10, .88), el(a + .10, .84), el(a + .27, .74)]; [f.paint('limb', x, y, .012, .012, col='#f2d596', w=.7, kc=.018) for x, y in zip(Q, Q[1:])]
    T = Trace(h, f, 530, 420, u, c); N_ = M.part('nose', kind='plain', rough=.4, coat=.35, tris=360, res=.0095, scale=1., bone='head', cav=0, pc2=.02, inside=0, solo=True, slot=0, lod=.6); N_.col('#fef1cc', CR2, [0, 0]); q, g = T.at(637, 478); N_.ball(q + V(0, 0, .010), V(38, 28, 40) * u, k=.001); N_.paint('ball', q + V(-.030, .035, .085), V(.045, .022, .04), rot(0, 0, 14), col='#fffaf0', kc=.02); I = h.ink = ink_part(h); I.o['tris'] = 2400; I.col(INK, INK)
    T.eye('R', 500, 392, 47, 56, 5, (-22, 10, 27, 42), I); T.eye('L', 638, 404, 45, 52, 4, (-19, 8, 25, 41), I)
    T.line(I, [(480, 327), (490, 313), (508, 307), (526, 312), (538, 324)], [5, 9, 10, 9, 4], bone='browR'); T.line(I, [(603, 357), (622, 350), (648, 332)], [6, 11, 8], bone='browL'); T.line(I, [(437, 431), (449, 424), (474, 427), (498, 440)], [4, 8, 8, 5])
    NO = nose_edge(T, N_, 637, 478, 38.5, 28.5, 128, -170); w_ = np.interp(np.linspace(0, 1, 26), [0, .15, .85, 1], [2, 8.5, 8.5, 3]) * u / 2; [I.limb(a, b, x, y, bone='head', k=.002) for a, b, x, y in zip(NO, NO[1:], w_, w_[1:])]
    # the grin: one line from cheek to nose, open at one end with his tongue hanging out
    M.bone('mopen', 'head', T.at(510, 482)[0]); m = M.part('mopen', kind='plain', rough=.3, coat=.55, tris=900, res=.0085, bone='mopen', inside=0, solo=True, slot=0, cav=0, pc2=0, scale=1.1); m.col(INK, INK); L1 = curve([(452, 456, 0), (466, 473, 0), (486, 486, 0), (512, 498, 0), (542, 505, 0)], 11); L2 = curve([(453, 462, 0), (463, 492, 0), (484, 512, 0), (514, 516, 0), (542, 507, 0)], 11); o = lambda p, e=.003: (lambda z: z[0] + z[1] * e)(T.at(p[0], p[1]))
    for a, b, a2, b2 in zip(L1, L1[1:], L2, L2[1:]): m.tri(o(a), o(b), o(a2), .008, k=.001); m.tri(o(b), o(b2), o(a2), .008, k=.001)
    q, g = T.at(480, 511); B = along_z(nrm(g * V(.5, .4, 1))) @ rot(0, 0, -16); m.col('#ee2a1e', '#c4160e'); m.ball(q + B @ V(0, 0, .006), V(22, 23.5, 10) * u, B, k=.001); m.col(INK, INK); m.limb(q + B @ V(.004, .034, .024), q + B @ V(.005, -.006, .032), .0056, .0038, k=.001); R_ = [q + B @ V(math.cos(a) * 23.5 * u, math.sin(a) * 25 * u, .008) for a in np.radians(np.linspace(158, 384, 20))]; # it hangs from under the smile: nothing of it shows over the line
    [m.limb(a, b, .0115, .0115, k=.001) for a, b in zip(R_, R_[1:])]
    T.line(m, [(449, 452), (465, 472), (486, 486), (520, 501), (560, 510), (604, 509)], [7, 10, 10, 9, 8, 4], bone='mopen', up=.012); T.line(m, [(429, 465), (436, 454), (452, 447), (478, 450)], [4, 8, 8, 4], bone='mopen')
    puff_hat(h, T)
    # black from the neck down, and the apron over it
    K_ = '#1b181e'; tp = top(h, K_, sleeve=1., neck='open', hem=1.17, loose=1.8, belly=1.2, slot=0, cuff='#26222a'); a = M.part('apron', kind='cloth', wv='twill', rough=.8, sheen=.18, tris=2400, res=.0115, twin=False, bone='hips', inside=0, slot=0, cav=.25, pc2=.03, scale=1.55, norags=True, cover=('top',)); A1 = '#1e1b21'; a.col(A1, tone(A1, .05), [1, 0]); a.noise('folds', 5, .004, True, ax=(1, .15, .3), w=2.); y0, y1 = 2.235, 1.106; rx, rz = .470, .400; a.skirt(V(0, y0, -.01), y0 - y1, 1., 1.58, folds=7, amp=.022, th=.042, pw=1.05, arc=1.40, oval=(rx, rz)); a.cut('box', V(0, y1 - .2, 0), V(1.2, .21, 1.2), rd=.002, k=.006, kc=.001)
    at = lambda th, y, p=a: hit(p, V(0, y, 0) + V(math.sin(th), 0, math.cos(th)) * 1.4, V(-math.sin(th), 0, -math.cos(th)), 1.3)
    for y, r in ((y0 - .055, .0042), (y1 + .060, .0042)): L_ = [at(t, y)[0] for t in np.linspace(-1.32, 1.32, 60)]; a.det = True; [a.cut('limb', x, z, r, r, k=.003, kc=.004, col='#0a080c', n=Z5) for x, z in zip(L_, L_[1:]) if x is not None and z is not None]; a.det = False
    G = Image.open(ART + 'greebos_apron.png'); a.decal(G, at(0, 1.77)[0], None, .860, .655, .5, wear=0)
    def sway(v): # held at the chest, hung from the hips, pushed about by the legs
        N = M.names; X = np.zeros((len(v), len(N)), F); ix = N.index; y = v[:, 1]; s_ = lambda a, b, t: (lambda z: z * z * (3 - 2 * z))(np.clip((t - a) / (b - a), 0, 1)); ch = s_(1.55, 1.95, y); sp = s_(1.30, 1.60, y) * (1 - ch); lg = (1 - s_(1.10, 1.36, y)) * .5; l = s_(-.45, .45, v[:, 0]); X[:, ix('chest')] = ch; X[:, ix('spine')] = sp; r = 1 - ch - sp; X[:, ix('hips')] = r * (1 - lg); X[:, ix('legL')] = r * lg * l; X[:, ix('legR')] = r * lg * (1 - l); return X
    a.skin = sway; kt = M.part('rings', kind='metal', rough=.22, metal=1., tris=300, res=.0075, bone='chest', inside=0, solo=True, slot=0, twin=True, scale=.7, lod=.5, cav=.1); kt.col('#dfe2e6', '#9a9ea6'); q, g = at(1.02, 2.115); kt.ring(q + g * .006, .046, .0125, axis=g, k=.001)
    t = M.part('ties', kind='cloth', wv='cotton', rough=.8, sheen=.2, tris=900, res=.0100, bone='chest', inside=0, slot=0, twin=False, wfrom=tp, scale=.7, lod=.6, cav=.3); t.col('#232027', '#100e13')
    for s_ in (1, -1): t.chain([(q + g * .012) * V(s_, 1, 1), V(.40 * s_, 2.21, .16), V(.30 * s_, 2.29, -.08), V(0, 2.31, -.22)], [.030, .034, .034, .034], n=12, k=.01)
    b_, bg = at(-1.36, 1.60); b_ = b_ + V(-.02, 0, -.03); t.ball(b_, (.050, .052, .050), k=.02); [t.chain([b_, b_ + V(-.055, .075 * s_, -.045), b_ + V(-.060, .150 * s_, -.110), b_ + V(-.020, .100 * s_, -.110), b_], [.022, .046, .050, .036, .022], n=10, k=.02) for s_ in (1, -1)]; t.chain([b_, b_ + V(-.030, -.16, .020), b_ + V(-.045, -.34, .030)], [.026, .036, .040], n=8, k=.02); wb = [at(x, 1.60, tp)[0] for x in np.linspace(math.pi * .40, math.pi * 1.60, 22)]; [t.limb(x + nrm(x * V(1, 0, 1)) * .010, y + nrm(y * V(1, 0, 1)) * .010, .026, .026, (1, .7), side=nrm(x * V(1, 0, 1)), k=.006) for x, y in zip(wb, wb[1:]) if x is not None and y is not None]
    gloves(h, big=h.gbig, index=True); trousers(h, K_, wv='twill', fit=1.10, cuff=.40, slot=0, seams=False, pockets=False, ruck=.3, fold=.5).o['drape'] = False; hightops(h, out=20, x=.30); pipingbag(h); h.f.update(hsc=1.6, own=1, bag=1, full=1, bare=round((.394 + .475) * 1.6 * .5 * z_, 3)); # bare: how far his head goes up without the hat, which comes off in a car
    return h.fit(sc=.5 * z_, **D)
def laboozie():
    """a swirl of brown with a big smile, a black hoodie, baggy camouflage trousers and tan work boots"""
    D = dict(lu=.40, ll=.40, tor=.50, neck=.04, shW=.250, hipW=.135, au=.235, al=.220, hand=.09, ft=.15, hl=.12, fk=.6, hab=.14); B1 = '#935026'; B2 = '#7c3f1b'; DK = '#5a2a0e'; h = Human('laboozie', skin=B1, hs=1.8, fat=1.05, sh=.47, hip=.27); h.gbig = 1.32; M = h.M; u = .002089; h.eyeq = []; h.f['toon'] = dict(pup=.010)
    f = h.face_ = M.part('poo', kind='plain', rough=.27, coat=.75, tris=4600, res=.0125, bone='head', k=.03, kc=.04, cav=.1, pc=.4, pf=1.6, pc2=.012, slot=0, inside=.05, scale=1.1, twin=False, relax=6, sheen=.05); f.col(B1, B2); T = Trace(h, f, 506, 560, u, V(0, CH - .015, .02)); E_ = lambda x, y, a, b, d, z=0., R=None, **o: f.ball(T.xy(x, y) + V(0, 0, z * u + .02), V(a, b, d) * u, R, **o)
    E_(500, 452, 264, 106, 222); E_(505, 350, 206, 100, 178, k=.05); E_(706, 494, 74, 60, 118, 10, k=.030); E_(708, 384, 66, 62, 116, 4, k=.018); E_(300, 420, 70, 96, 130, k=.05) # the bottom roll, and where the swirl doubles at the side
    E_(507, 254, 206, 62, 176, k=.016); E_(640, 262, 78, 66, 120, 10, k=.030); E_(380, 250, 82, 58, 120, k=.03); E_(497, 146, 126, 60, 112, k=.016); E_(556, 140, 72, 54, 84, k=.03)
    tip = [T.xy(x, y) + V(0, 0, .02) for x, y in ((432, 152), (438, 112), (462, 76), (470, 48), (456, 27), (431, 17))]; f.chain(tip, [64 * u, 52 * u, 33 * u, 20 * u, 10 * u, 3.5 * u], n=18, k=.030, bone='head'); f.ball(T.xy(548, 372) + V(0, 0, .02 + 92 * u), V(158, 172, 140) * u, k=.09) # smooth in front, where the face is
    [f.paint('ball', T.xy(x, y) + V(0, 0, z), V(a, b, .5), col=DK, w=.62, kc=.10) for x, y, a, b, z in ((330, 520, .34, .060, .1), (600, 556, .42, .050, .1), (400, 306, .24, .016, .15), (420, 200, .20, .014, .1), (735, 440, .12, .010, .1), (735, 320, .12, .012, .1))]
    for x, y, a, b, r in ((372, 336, 34, 13, 24), (402, 217, 26, 10, 20), (556, 134, 27, 15, -36), (736, 356, 14, 26, 24), (735, 462, 16, 9, -10), (668, 226, 26, 11, -38), (470, 62, 7, 22, -14)): q, g = T.at(x, y); f.paint('ball', q, V(a * u, b * u, .06), along_z(g) @ rot(0, 0, r), col=tone(B1, .42), w=.62, kc=.022) # where the light catches it
    q, g = T.at(652, 420); N_ = M.part('nose', kind='plain', rough=.27, coat=.75, tris=420, res=.0100, scale=1., bone='head', cav=0, pc2=.012, inside=0, solo=True, slot=0, lod=.6, sheen=.05); N_.col(tone(B1, .06), B1); N_.ball(q + V(0, 0, .012), V(50, 38, 46) * u, k=.001); N_.paint('ball', q + V(.010, .045, .10), V(.036, .016, .04), rot(0, 0, 8), col=tone(B1, .5), w=.7, kc=.016)
    I = h.ink = ink_part(h); I.o['tris'] = 2400; I.col(INK, INK); T.eye('R', 497, 336, 53, 67, 4, (-18, 15, 33, 45), I, 9.5); T.eye('L', 648, 332, 45, 64, 2, (-15, 16, 29, 44), I, 9.5)
    T.line(I, [(456, 252), (470, 232), (492, 222), (514, 226), (529, 240)], [6, 15, 18, 15, 5], bone='browR'); T.line(I, [(606, 240), (620, 225), (640, 220), (655, 232), (661, 246)], [5, 14, 17, 13, 5], bone='browL'); T.line(I, [(427, 396), (438, 386), (462, 382), (486, 390), (506, 400)], [4, 8, 9, 8, 5])
    T.line(I, [(602, 404), (612, 394), (630, 385)], [4, 8, 7]); NO = nose_edge(T, N_, 652, 420, 50.5, 38.5, 92, -158); w_ = np.interp(np.linspace(0, 1, 26), [0, .15, .85, 1], [3, 10, 10, 3]) * u / 2; [I.limb(a, b, x, y, bone='head', k=.002) for a, b, x, y in zip(NO, NO[1:], w_, w_[1:])]
    T.line(I, [(448, 427), (464, 450), (490, 471), (526, 486), (566, 491), (608, 487), (646, 474)], [7, 10, 11, 11, 11, 10, 5]); T.line(I, [(430, 440), (437, 426), (456, 418), (481, 425)], [4, 9, 9, 4])
    q, g = T.at(556, 497); M.bone('mopen', 'head', q); B = along_z(g); O_ = M.part('mopen', kind='plain', rough=.4, coat=.3, tris=360, res=.0095, scale=.7, bone='mopen', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.5); O_.col(INK, INK); O_.half(q, V(72, 62, 14) * u, 0, B @ rot(180, 0, 0), k=.003); O_.col('#7a0c18', '#5a0810'); O_.half(q - V(0, .006, 0) + g * .010, V(64, 53, 14) * u, 0, B @ rot(180, 0, 0), k=.001, kc=.002); O_.paint('ball', q - V(0, 46 * u, 0) + g * .03, V(40, 22, 30) * u, col=('#f07a90', '#e06078'), kc=.006)
    hoodie(h); L_ = trousers(h, '#6a6a4a', wv='twill', fit=2.38, cuff=.560, slant=9, ruck=0, fold=1.1, slot=0); L_.o['tris'] += 1100; L_.o['scale'] = 1.25; L_.o['drape'] = False; L_.cut('box', V(0, -.2, 0), V(.9, .40, .9), k=.004, kc=.001); x = h.hip; o = dict(bone='shinL', k=.030)
    with L_: # it all piles up on the boots
        for y, r, t_, s_, dz, zt in ((.634, .216, .054, 10, .0, .24), (.725, .212, .050, -8, .014, .16), (.820, .216, .036, 10, .0, .10)): L_.ring(V(x + .004, y, -.020 + dz), r, t_, axis=nrm(V(math.sin(math.radians(s_)), 1, zt)), **o)
        L_.cut('box', V(0, .47, 0), V(.030, .52, .6), k=.008, kc=.001); L_.limb(V(x, .42, -.010), V(x, .74, -.005), .134, .140, bone='shinL', k=.004) # the legs never touch, and there is something in the boots when his ankles bend
        q, n = hit(L_, V(.80, 1.02, .16), nrm(V(-1, 0, -.22)), .8); B = along_z(nrm(n * V(1, 0, 1))); c_ = q + B[:, 2] * .022; bx = dict(bone='legL'); L_.box(c_ - V(0, .02, 0), (.150, .185, .046), B, rd=.022, k=.010, **bx); L_.box(c_ + V(0, .135, 0) + B[:, 2] * .010, (.160, .056, .048), B, rd=.016, k=.004, **bx); L_.det = True; Z_ = B[:, 2]
        for a, b, w in ((V(-.158, .078, 0), V(.158, .078, 0), .0055), (V(-.050, .070, 0), V(-.050, -.185, 0), .0042), (V(.050, .070, 0), V(.050, -.185, 0), .0042)): P_ = [snapto(L_, c_ + B @ (lerp(a, b, t) * V(1, 1, 0)) + Z_ * .06) for t in np.linspace(0, 1, 9)]; [L_.cut('limb', u_, v_, w, w, k=.003, kc=.004, col='#14140e', **bx) for u_, v_ in zip(P_, P_[1:])]
        L_.det = False
    L_.o['dye'] = camo_cloth; gloves(h, big=h.gbig); workboots(h, out=20, x=.27); h.f.update(hsc=1.35); return h.fit(**D)
def hoodie(h, col='#242126'):
    """thick and black: the hood bunched round the neck, a big front pocket, cords through metal rings, ribbed cuffs and hem"""
    tp = top(h, col, sleeve=1., neck='open', hem=1.335, loose=3.8, belly=.65, r=1.26, wv='cotton', slot=0, noseam=True, gather=.7); tp.o.update(tris=3200, scale=1.1); D2 = (tone(col, -.10), tone(col, -.22)); c = V(0, 1.47, .015); w = [hit(tp, V(0, 1.47, .015) + d * 1.2, -d, 1.2)[0] for d in (V(1, 0, 0), V(0, 0, 1), V(0, 0, -1))]
    with tp: # it hangs over the band at the bottom, and over the cuffs
        A = h.q['armL']; d = h.ad; e = A + d * .96; e = e - d * .090; tp.ball(e - d * .185, V(tp.r0 * .98, .110, tp.r0 * .98), along(d), bone='foreL', k=.05); rc = .122; tp.cut('cyl', e - d * .080, e + d * .3, .40, k=.03, kc=.004, bone='foreL'); tp.cyl(e - d * .110, e + d * .004, rc, rc, rd=.010, bone='foreL', k=.008, kc=.004, col=D2, n=[.1, 0]); tp.cut('cyl', e - d * .03, e + d * .05, rc - .022, k=.004, kc=.001, bone='foreL')
        tp.det = True; [tp.cut('limb', e - d * .080 + r, e + d * .002 + r, .0042, .0042, k=.004, kc=.004, col=tone(col, -.45), bone='foreL') for i in range(22) for r in (along(d) @ V(math.sin(i * math.pi / 11), 0, math.cos(i * math.pi / 11)) * rc,)]; tp.det = False
    rib = h.M.part('rib', kind='cloth', wv='knit', rough=.85, sheen=.25, tris=900, res=.0105, twin=True, bone='hips', wfrom=tp, inside=0, slot=0, cav=.3, scale=.9, lod=.7); rib.col(*D2); rib.like(tp, .003, bone='hips'); rib.keep('box', V(0, 1.375, 0), V(.62, .046, .62), rd=.01, k=.012, kc=.001); rib.det = True; [rib.cut('limb', q - V(0, .040, 0), q + V(0, .040, 0), .0050, .0050, k=.004, kc=.005, col=tone(col, -.5)) for q, _ in round_(rib, V(0, 0, 0), 1.375, 64, 1.) if q[0] > -.02]; rib.det = False
    # the pocket, wide at the bottom, with its two slanted openings
    g, n = hit(tp, V(0, 1.68, 1.2), -Zf, 1.3); tp.box(g + V(0, 0, -.030), (.315, .150, .060), rot(-3), rd=.02, taper=-.20, bone='spine', k=.010, kc=.004, col=(tone(col, .05), tone(col, -.06))); tp.det = True
    for P_ in ([(-.252, .148), (.252, .148)], [(.252, .148), (.330, .010), (.372, -.146)], [(.372, -.146), (-.372, -.146)]):
        for s_ in ((1, -1) if P_[0][0] > 0 and P_[1][0] > .3 else (1,)): Q = [snapto(tp, V(x * s_, 1.68 + y, 1.2 - .3 + g[2] - .55)) for x, y in ((lerp(V(P_[i][0], P_[i][1], 0), V(P_[i + 1][0], P_[i + 1][1], 0), t)[:2]) for i in range(len(P_) - 1) for t in np.linspace(0, 1, 9))]; [tp.cut('limb', a, b, .0060, .0060, k=.004, kc=.004, col=tone(col, -.6), bone='spine') for a, b in zip(Q, Q[1:])]
    tp.det = False
    hd = h.hood_ = h.M.part('hood', kind='cloth', wv='cotton', rough=.86, sheen=.3, tris=1500, res=.0115, twin=True, bone='chest', wfrom=tp, inside=.02, slot=0, cav=.3, scale=.95, k=.03); hd.col(col, tone(col, -.08), [1, 1]); hd.noise('folds', 9, .006, True, ax=(.5, .8, .3), w=2.)
    with hd: hd.chain([V(.004, 2.075, .335), V(.120, 2.190, .315), V(.280, 2.285, .180), V(.330, 2.315, -.020), V(.250, 2.315, -.215), V(.110, 2.300, -.305), V(0, 2.290, -.325)], [.050, .066, .086, .098, .108, .116, .118], n=26, k=.02, bone='chest'); hd.chain([V(.030, 2.030, .345), V(.150, 2.130, .330), V(.340, 2.220, .150), V(.400, 2.235, -.040), V(.290, 2.215, -.270), V(0, 2.190, -.380)], [.030, .048, .062, .070, .080, .090], n=22, k=.02, bone='chest'); hd.chain([V(.13, 2.20, -.33), V(.09, 2.03, -.40), V(0, 1.95, -.39)], [.080, .090, .080], n=8, k=.06, bone='chest')
    s = h.M.part('strings', kind='cloth', rough=.6, tris=700, res=.0075, twin=True, bone='chest', inside=0, wfrom=tp, scale=.7, lod=.5, slot=0); s.col('#1a171c', '#0e0c10'); q, g = hit(hd, V(.128, 2.155, 1.2), -Zf, 1.3); u = tp if q is None else hd; fr = lambda x, y: max((z for z in (hit(hd, V(x, y, 1.2), -Zf, 1.3)[0], hit(tp, V(x, y, 1.2), -Zf, 1.3)[0]) if z is not None), key=lambda z: z[2]) + V(0, 0, .015); Q = [q + g * .012] + [fr(x, y) for x, y in ((.132, 2.10), (.137, 2.03), (.140, 1.95))]; s.chain(Q, [.0165] * 4, n=12, k=.003); e = Q[-1]; s.ball(e - V(0, .004, 0), (.024, .018, .024), k=.004); s.limb(e - V(0, .020, 0), e - V(0, .070, -.002), .0150, .0135, k=.002, kc=.002, col=('#d4d8de', '#8a8e96'), n=Z5); s.ring(q + g * .004, .030, .0090, axis=g, k=.002, kc=.002, col=('#d4d8de', '#8a8e96'), n=Z5); return tp
