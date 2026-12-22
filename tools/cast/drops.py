"""The droplet people, Cumhead's own kind: a fat drop for a head with its tip curled over and a little drop flicking off,
a face drawn in ink, white cartoon gloves, chunky boots."""
from clothes import *
from heads import *
INK = '#0c060a'; WH = '#fffaf0'; GLV = '#f6f2ea'; SLV = '#c8ccd4'
def drop_head(h, col, r=.62, curl=1., glaze=None, drip=True, coat=.75, name='drophead', c=None, up=1., wid=1.06, hi=True):
    """the head itself, smooth and glossy"""
    M = h.M; h.f['toon'] = dict(pup=round(.022 * r / .62, 4)); h.r = r; h.c = c = V(0, CH + r * .95, 0) if c is None else V(c); p = h.face_ = M.part(name, kind='plain', rough=.30, coat=coat, tris=3000, res=.0145 * r / .62, scale=1.0, bone='head', k=.05, kc=.05, cav=0, pc=.4, pf=1.4, pc2=.012, slot=1, sheen=.06, inside=.05, relax=4); p.col(col, tone(col, -.05)); s = lambda x, y, z=0: c + V(x, y, z) * r
    p.ball(c, V(wid, 1., .97) * r); T = [s(0, .20), s(.0, .52), s(-.015 * curl, .86), s(-.075 * curl, 1.16), s(-.190 * curl, 1.40), s(-.330 * curl, 1.55)]; T = [V(q[0], c[1] + (q[1] - c[1]) * up, q[2]) for q in T]; p.chain(T, [.90 * r, .70 * r, .40 * r, .195 * r, .085 * r, .010 * r], n=20, k=.10 * r)
    if glaze: p.paint('ball', s(-.75, .25, .1), V(.55, .95, .60) * r, col=(glaze, tone(glaze, .1)), w=.75, kc=.30 * r)
    p.paint('ball', s(0, -.95, 0), V(1.1, .55, 1.1) * r, col=tone(col, -.18), w=.55, kc=.35 * r); h.tip = T[-1]
    if hi: p.paint('ball', s(.655, .10, .70), V(.040, .085, .12) * r, rot(0, 0, -4), col=tone(col, .85), w=.9, kc=.02 * r)
    if drip:
        q = T[-1] + V(-.085 * curl, .165, 0) * r; M.bone('drip', 'head', q); d = M.part('drip', kind='plain', rough=.25, coat=.9, tris=260, res=.0130, scale=.7, bone='drip', cav=0, pc2=0, slot=1, inside=0, solo=True, lod=.5, twin=False); d.col(col, tone(col, -.05)); d.chain([q + V(.090 * curl, -.155, 0) * r, q + V(.030 * curl, -.05, 0) * r, q + V(-.035 * curl, .070, 0) * r], [.012 * r, .085 * r, .135 * r], n=8, k=.03)
    return p
def ink_part(h): return h.M.part('ink', kind='plain', rough=.35, coat=.35, tris=1700, res=.0072, scale=.8, bone='head', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.8, norags=False)
def toon_face(h, eyes=((-.23, .03, .118, .141, .035, -.035), (.255, .06, .118, .141, .035, -.035)), brows=None, mouth=None, lashes=0, w=.0115, nose=None, lid=None, open_=(0, -.36, .16, .12), shadow=None, pie=1, white=WH, mw=1., wink=None):
    """eyes: (x, y, rx, ry, pupil x, pupil y) in the head's radii as you look at it; brows and mouth: lines of points"""
    M = h.M; f = h.face_; r = h.r; c = h.c; k = r / .62; on = lambda x, y: hit(f, V(c[0] + x * r * 1.06, c[1] + y * r, 1.2), -Zf, 1.6); w = w * k
    for n, e in zip('RL', eyes): q, g = on(e[0], e[1]); M.pos[M.names.index('eye' + n)] = tuple(q); M.pos[M.names.index('lid' + n)] = tuple(q); M.pos[M.names.index('brow' + n)] = tuple(q + V(0, .2, 0) * r); M.bone('pup' + n, 'eye' + n, q)
    W = M.part('eyes', kind='plain', rough=.18, coat=.9, tris=520, res=.0110 * k, scale=1.2, bone='eyeL', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.8); W.col(white, tone(white, -.03)); I = h.ink = ink_part(h); I.col(INK, INK); h.eyeq = []
    for n, e in zip('RL', eyes):
        q, g = on(e[0], e[1]); B = along_z(nrm(g * V(.55, .35, 1))); rx, ry = e[2] * k, e[3] * k; b = 'eye' + n; h.eyeq.append((q, B, rx, ry)); m = 26
        if wink == n: continue
        W.ball(q - B[:, 2] * .012, V(rx, ry, .038 * k), B, bone=b, k=.001)
        for i in range(m): a0, a1 = (2 * math.pi * j / m for j in (i, i + 1)); P_ = lambda a: q + B @ V(math.cos(a) * rx * 1.02, math.sin(a) * ry * 1.02, .012 - .02 * abs(math.cos(a)) ** 3 * abs(q[0]) / r); t = 1 + .35 * max(0, math.sin((a0 + a1) / 2)); I.limb(P_(a0), P_(a1), w * t, w * t, bone=b, k=.002)
        px, py = e[4] * k, e[5] * k; pc = q + B @ V(px, py, .018 * k); I.ball(pc, V(rx * .66, ry * .66, .016 * k), B, bone='pup' + n, k=.001)
        if pie: s_ = -1; W.tri(pc + B @ V(rx * .02, ry * .02, .018 * k), pc + B @ V(s_ * rx * .66, ry * .44, .016 * k), pc + B @ V(s_ * rx * .08, ry * .74, .016 * k), .0045 * k, bone='pup' + n, k=.0005)
    if lashes:
        for (q, B, rx, ry), n, sd in zip(h.eyeq, 'RL', (-1, 1)):
            if wink == n: continue # a shut eye has its own
            for a, l in ((22, .062), (40, .074), (60, .070)): t = math.radians(a if sd > 0 else 180 - a); u = V(math.cos(t), math.sin(t), 0); a0 = q + B @ (u * V(rx, ry, 1)); I.chain([a0, a0 + B @ (u * l * .55 * k * lashes + V(0, .006, .010)), a0 + B @ (u * l * k * lashes + V(0, .022, .010) * k)], [w * .95, w * .85, w * .45], n=5, bone='eye' + n, k=.002)
    line = lambda pts, ws, bone='head', part=I, up_=.004: part.chain([(lambda z: z[0] + z[1] * up_)(on(x, y)) for x, y in curve([(a, b_, 0) for a, b_ in pts], 12)[:, :2]], [max(q_, .0085) * k for q_ in ws], n=16, bone=bone, k=.003)
    h.line = line; h.on2 = on
    for n, b_ in zip('RL', brows or ()): line(b_[0], b_[1], bone='brow' + n)
    if mouth: line(*mouth)
    if nose: b_ = on(nose[0], nose[1]); f.ball(b_[0] - b_[1] * .02 * k, V(.088, .076, .090) * k * (nose[2] if len(nose) > 2 else 1), k=.05 * k); z = nose[2] if len(nose) > 2 else 1; line([(nose[0] + .040 * z, nose[1] + .135 * z), (nose[0] + .165 * z, nose[1] + .045 * z), (nose[0] + .120 * z, nose[1] - .110 * z), (nose[0] - .02 * z, nose[1] - .135 * z)], [.004, .0105, .0105, .004])
    if open_:
        x, y, a, b_ = open_; q, g = on(x, y); M.bone('mopen', 'head', q + V(0, b_ * .8 * k, 0)); B = along_z(g); O_ = M.part('mopen', kind='plain', rough=.4, coat=.3, tris=360, res=.0105 * k, scale=.7, bone='mopen', cav=0, pc2=0, inside=0, solo=True, slot=0, lod=.5); O_.col(INK, INK); O_.half(q + V(0, b_ * .8 * k, 0), (a * 1.10 * k, b_ * 1.95 * k, .040 * k), 0, B @ rot(180, 0, 0), k=.004); O_.col('#7a0c18', '#5a0810'); O_.half(q + V(0, b_ * .72 * k, 0) + g * .010, (a * .98 * k, b_ * 1.74 * k, .040 * k), 0, B @ rot(180, 0, 0), k=.001, kc=.002); O_.paint('ball', q - V(0, b_ * .72 * k, 0) + g * .03, V(a * .62, b_ * .52, .06) * k, col=('#f07a90', '#e06078'), kc=.006)
    return I
def gloves(h, cuff=None, col=GLV, big=1., cuffr=1., index=False):
    """white cartoon gloves: three fat fingers and a thumb, three lines on the back, a rolled cuff; index: the first finger can point by itself"""
    M = h.M; [M.bones('%s %s %f %f %f' % (n, p_, *M.pos[M.names.index(o_)])) for n, p_, o_ in ((('idxL', 'handL', 'fingL'), ('idtL', 'idxL', 'tipL')) if index else ())]; q = h.q; f = h.ad; W = q['handL']; z = Zf; s = h.hs * big; out = nrm(np.cross(z, f)); out = out if out[0] > 0 else -out; p = h.hand_ = M.part('hands', kind='cloth', wv='cotton', rough=.7, sheen=.25, tris=1500, res=.0100, scale=1.0, k=.022, kc=.01, bone='handL', twin=True, cav=.2, pc2=.03, sig=.02, slot=0); p.col(col, tone(col, -.05)); Q = lambda a, b, c: W + (f * a + z * b + out * c) * s
    p.limb(Q(-.03, 0, 0), Q(.03, 0, 0), .040 * s, .048 * s, (1, .82), side=out, k=.03); p.ball(Q(.078, .0, .002), V(.054, .060, .034) * s, np.stack([z, f, np.cross(z, f)], 1), k=.03); p.ring(Q(-.028, 0, 0), .046 * s * cuffr, .0165 * s, axis=f, k=.010, col=(cuff or col, tone(cuff or col, -.08)), kc=.004)
    for i in range(3):
        zz = .036 - .036 * i; l = (.082, .090, .076)[i]; a = Q(.115, zz, .002); c1, c2 = .22, .62; sp = (1 - i) * .10; d1 = nrm(f * math.cos(c1) - out * math.sin(c1) + z * sp); d2 = nrm(f * math.cos(c1 + c2) - out * math.sin(c1 + c2) + z * sp * .5); r = .0215 * s; b1 = a + d1 * l * .52 * s; b2 = b1 + d2 * l * .48 * s; own = index and i == 0; p.limb(a - d1 * .02 * s, b1, r, r * 1.02, bone='idxL' if own else 'fingL', k=.012); p.limb(b1, b2, r * 1.02, r * .98, bone='idtL' if own else 'tipL', k=.008)
    a = Q(.038, .038, -.006); d1 = nrm(f * .55 + z * .80 - out * .22); b1 = a + d1 * .050 * s; d2 = nrm(f * .90 + z * .38 - out * .22); p.limb(a, b1, .024 * s, .0225 * s, bone='thumbL', k=.02); p.limb(b1, b1 + d2 * .038 * s, .0225 * s, .021 * s, bone='thumbL', k=.008)
    for i in range(3): g = [snapto(p, Q(x, .026 * (1 - i), .06)) for x in (.052, .075, .098)]; p.det = True; [p.cut('limb', u, v, .0040 * s, .0040 * s, k=.004, kc=.004, col='#6a625c') for u, v in zip(g, g[1:])]; p.det = False
    h.wrist = Q(-.03, 0, 0); return p
def platform(h, col='#121014', trim='#c4121c', lace='#c4121c', big=1.18, top_=.30, hh=.115, studs=True, part='shoes', slot=5, straps=False, grey=None):
    """big round toed platform boots with a coloured line round the sole, studs in it and crossed laces"""
    M = h.M; x = h.hip + .020; b = big; p = M.part(part, kind='leather', wv='grain', rough=.22, coat=.8, tris=2300, res=.0095, k=.02, kc=.004, twin=True, cav=.25, pc=.35, pf=6, pc2=.04, slot=slot, bone='footL', sig=.03, scale=1.05, sheen=.08); p.col(col, tone(col, -.2)); X = lambda a, y, z: V(x + a * b, y, z * b); so = dict(k=.03, kc=.003, n=Z5); fp_ = ((-.100, .086, 'footL'), (-.050, .082, 'footL'), (.005, .084, 'footL'), (.060, .094, 'footL'), (.115, .100, 'toeL'), (.150, .096, 'toeL'))
    for z, r, bn in fp_: dx = .004 if z > .08 else 0; p.cyl(X(dx, 0, z), X(dx, hh, z), r * b, r * b * .985, rd=.012, bone=bn, col=(tone(col, -.3), tone(col, -.4)), **so)
    p.ball(X(.004, hh + .052, .125), V(.092 * b, .076, .100 * b), bone='toeL', k=.03); p.limb(X(0, hh + .06, .05), X(0, hh + .10, -.055), .078 * b, .080 * b, bone='footL', k=.05); p.ball(X(0, hh + .06, -.085), V(.074 * b, .080, .068 * b), bone='footL', k=.03); y1 = hh + top_; p.limb(X(0, hh + .10, -.040), X(0, y1 + .04, -.026), .078 * b, .084 * b, bone='shinL' if top_ > .2 else 'footL', k=.04); p.cut('box', X(0, y1 + .5, 0), V(.4, .5, .4), rd=.002, k=.008, kc=.001); p.cut('cyl', X(0, y1 - .06, -.026), X(0, y1 + .1, -.026), .070 * b, k=.008, kc=.001); p.ring(X(0, y1 - .008, -.026), .078 * b, .012, k=.008, bone='shinL' if top_ > .2 else 'footL', col=(tone(trim, -.1) if straps else tone(col, .12), col)); p.cut('box', V(x, -.5, 0), V(.5, .5, .8), rd=.001, k=.002, kc=.001)
    if grey: p.paint('ball', X(.004, hh + .080, .170), V(.05, .030, .055) * b, col=grey, kc=.02)
    if studs:
        for i in range(17): a = math.radians(-150 + i * 18.75); d = V(math.sin(a), 0, math.cos(a)); g, _ = hit(p, X(0, hh * .74, .03) + d * .4, -d, .4); (p.ball(g, .0095, k=.002, kc=.002, bone='toeL' if g[2] > .1 else 'footL', col=(SLV, tone(SLV, -.3)), n=Z5) if g is not None else None)
    if lace:
        n = 5 if top_ < .34 else 9
        for i in range(n):
            t = i / (n - 1); y = hh + .105 + (top_ - .135) * t; bn = 'footL' if y < .27 else 'shinL'
            for g in (-1, 1): a = snapto(p, X(-.036 * g, y, .22 - .17 * min(1, t * 1.8))); e = snapto(p, X(.036 * g, y + (top_ - .1) / n * .9, .21 - .17 * min(1, t * 1.8))); m = snapto(p, (a + e) / 2 + V(0, .0, .03)) + V(0, .003, .004); p.chain([a, m, e], [.0068] * 3, n=5, k=.002, kc=.002, bone=bn, col=(lace, tone(lace, -.2)))
    if straps:
        for y in (y1 - .070, hh + .17): c = X(0, y, -.028); p.ring(c, .083 * b, .017, k=.006, kc=.004, bone='shinL', col=('#1e1a1e', '#0e0c0e'), n=Z5); g, _ = hit(p, c + V(.4, 0, .02), V(-1, 0, 0), .4); p.box(g + V(.002, 0, 0), (.008, .026, .024), rd=.004, k=.002, kc=.002, bone='shinL', col=(SLV, tone(SLV, -.3)), n=Z5); p.box(g + V(.007, 0, 0), (.008, .013, .012), rd=.003, k=.002, kc=.002, bone='shinL', col=('#1e1a1e', '#0e0c0e'), n=Z5)
    l_ = M.part(part + 'l', kind='leather', rough=.3, coat=.6, tris=520, res=.0095, twin=True, bone='footL', wfrom=p, inside=0, slot=0, scale=.9, lod=.6, cav=.1); l_.col(trim, tone(trim, -.15)); l_.like(p, .007, bone='footL'); l_.keep('box', V(x, hh * .72, .02), V(.4, hh * .13, .6), k=.004, kc=.001)
    h.shoe = p; return p
def links(h, a, b, sag=.1, link=.016, bone='hips', part='chain', col=SLV, n=None, out=.3, on=None):
    """a hanging chain: links turned one way then the other"""
    M = h.M; nm = [p.name for p in M.parts]
    if part in nm: p = M.parts[nm.index(part)]
    else: p = M.part(part, kind='metal', rough=.25, metal=1., tris=1100, res=.0068, scale=.7, bone=bone, inside=0, solo=True, slot=0, lod=.35, cav=.2, norags=False); p.col(col, tone(col, -.25))
    a, b = V(a), V(b); L_ = np.linalg.norm(b - a) + sag * 1.5; n = n or max(4, int(L_ / (link * 1.75))); P = [lerp(a, b, t) - V(0, 1, 0) * sag * 4 * t * (1 - t) + nrm(V((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2)) * sag * out * 4 * t * (1 - t) for t in np.linspace(0, 1, n)]
    if on is not None: P = [snapto(on, q) for q in P]; P = [q + u * link * .62 for q, u in zip(P, normals(on, P))]
    for i in range(n - 1): c = (P[i] + P[i + 1]) / 2; d = nrm(P[i + 1] - P[i]); x = nrm(np.cross(d, V(0, .3, 1))); z = np.cross(d, x); p.ring(c, link * .74, link * .23, axis=x if i % 2 else z, side=d, sx=1.0, bone=bone, k=.001)
    return p
def spikes(h, pts, l=.075, r=.020, bone='chest', part='spikes'):
    p = h.M.part(part, kind='metal', rough=.25, metal=1., tris=900, res=.0085, scale=.6, bone=bone, inside=0, solo=True, slot=0, lod=.5, cav=.1, norags=False); p.col(SLV, tone(SLV, -.25))
    for q, d in pts: b = bone if abs(q[0]) < h.sh - .02 else 'armL' if q[0] > 0 else 'armR'; d = nrm(d); p.cyl(q - d * .004, q + d * .010, r * 1.15, r, rd=.003, bone=b, k=.002); p.limb(q, q + d * l, r, .0022, bone=b, k=.002)
    return p
