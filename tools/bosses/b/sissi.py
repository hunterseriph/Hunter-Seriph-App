from common import *
def make():
    s = 1.66; M = Model('sissi'); q = biped(M, s=s, sh=.285, hip=.135, leg=.94, torso=.60, arm=.72, neck=.11, hunch=.25, spread_=46, armb=18, extra=''); H = q['hips']; SP = q['spine']; CH = q['chest']; N = q['neck']; HD = q['head']; skirt_bones(M, H + V(0, .10, 0) * s, .40 * s, .30 * s); W0 = SP + V(0, .02, 0) * s
    for i in range(4): M.bone('tlL%d' % (i + 1), 'head' if i == 0 else 'tlL%d' % i, HD + V(.13 + .05 * i, .20 - .13 * i, -.05 - .02 * i) * s)
    for i in range(4): M.bone('tlR%d' % (i + 1), 'head' if i == 0 else 'tlR%d' % i, HD + V(-.13 - .05 * i, .20 - .13 * i, -.05 - .02 * i) * s)
    l = M.part('leather', rough=.16, coat=1, cav=.5, pf=3, pc=.3, pf2=20, pc2=.15, tris=2900, res=.012, dirt=.25, dirtC='#3a1c28', inside=.025, edge=.25, edgeC='#6a4a5a'); l.noise('folds', 26, .004, ax=(.2, 1, .1), w=2.4); l.noise('fbm', 9, .006, geo=True); l.noise('cuts', 16, .003); l.noise('plates', 34, .002, w=.1); l.col('#140e14', '#0a070a', [1, 1, 1, 1, 0]); sk0 = M.part('pale', rough=.55, coat=.1, cav=.5, pf=3, pc=.4, pf2=18, pc2=.12, tris=2300, res=.014, dirt=.4, dirtC='#5a2a3a', blood=.4, bloodT=.33, inside=.02); sk0.noise('veins', 8, .010); sk0.noise('fbm', 10, .006); sk0.noise('ridge', 26, .003); sk0.noise('cuts', 9, .006); sk0.col('#d8c4c4', '#a88c94', [1, 1, 1, 1, 0]); body(sk0, q, m=1.12, chest=1.05, waist=.86, armr=1.08, legr=1.08, abs_=.7, foot=False)
    with l: A = q['armL']; E = q['foreL']; W = q['handL']; G = q['legL']; K = q['shinL']; T = q['footL']; l.limb(lerp(A, E, .62), E, .068 * s, .062 * s, bone='armL', k=.03); l.limb(E, W, .062 * s, .044 * s, bone='foreL', k=.03); l.ring(lerp(A, E, .60), .068 * s, .010 * s, axis=E - A, bone='armL', k=.01); l.limb(lerp(G, K, .45), K, .108 * s, .074 * s, bone='legL', k=.04); l.limb(K, T, .076 * s, .050 * s, bone='shinL', k=.03); l.ring(lerp(G, K, .44), .108 * s, .012 * s, axis=K - G, bone='legL', k=.01)
    for sd in 'LR': hand(l, q, s * 1.1, r=.019, side=sd, splay=1.5, long=1.2, claw=.065, clawcol=('#ff3a90', '#a01050'))
    MK = ('#5a1a58', '#34103a'); c = HD + V(0, .11, .045) * s; l.ball(c, V(.118, .150, .135) * s, bone='head', k=.03, col=MK); l.ball(c + V(0, -.10, .035) * s, V(.088, .065, .085) * s, bone='jaw', k=.035, col=MK); l.limb(c + V(0, .02, .125) * s, c + V(0, -.035, .145) * s, .017 * s, .024 * s, bone='head', k=.02, col=MK); l.limb(N + V(0, .06, .0) * s, c - V(0, .08, .02) * s, .078 * s, .084 * s, bone='neck', k=.02, col=MK); l.ring(N + V(0, .045, .01) * s, .082 * s, .014 * s, axis=(0, 1, .25), bone='neck', k=.01, col=('#140e14', '#0a070a'))
    with l:
        l.ball(c + V(.055, -.035, .085) * s, V(.042, .038, .04) * s, bone='head', k=.025, col=MK); l.limb(c + V(.02, .072, .118) * s, c + V(.085, .085, .085) * s, .013 * s, .011 * s, bone='head', k=.02, col=MK); l.cut('ball', c + V(.050, .028, .135) * s, V(.044, .040, .030) * s, bone='head', k=.006, kc=.008, col=('#e0c8c8', '#b08c98'), n=Z5)
        T = q['footL']; K = q['shinL']; l.limb(lerp(K, T, .2), T + V(0, .02, 0) * s, .085 * s, .058 * s, bone='shinL', k=.02); l.limb(T, V(T[0], .055 * s, .10 * s), .054 * s, .040 * s, bone='footL', k=.03); l.limb(V(T[0], .05 * s, .09 * s), V(T[0], .026 * s, .21 * s), .044 * s, .024 * s, bone='footL', k=.02); l.limb(V(T[0], .07 * s, -.05 * s), V(T[0], .002, -.075 * s), .030 * s, .010 * s, bone='footL', k=.01); l.box(V(T[0], .014 * s, .10 * s), V(.036, .014, .10) * s, rd=.008, bone='footL', k=.02)
        for i in range(5): l.ring(lerp(K, T, .25 + i * .15), (.083 - .006 * i) * s, .008 * s, bone='shinL', k=.004)
    l.det = True
    for i in range(12): y = c[1] + (.145 - i * .024) * s; l.limb(V(-.012 * s, y, c[2] - .128 * s), V(.012 * s, y - .008 * s, c[2] - .128 * s), .005 * s, .005 * s, bone='head', k=.001, col=('#e080b0',), n=Z5)
    l.det = False
    st = M.part('steel', rough=.2, metal=1, cav=.5, tris=1300, res=.006, inside=0, edge=.4, edgeC='#ffffff', dirt=.4); st.col('#c0bcc8', '#6a6674', Z5); m = c + V(0, -.075, .128) * s # a zip for a mouth, studs, buckles, a ring
    for i in range(13): x = (-.060 + i * .010) * s; z = m[2] + .016 * s - 3.2 * x * x / s; st.box(V(x, m[1] + .006 * s * (1 if i % 2 else -1), z), V(.0036, .0095, .006) * s, rd=.002, bone='head' if i % 2 else 'jaw', k=.001)
    st.box(V(.064 * s, m[1] - .012 * s, m[2] + .004 * s), V(.006, .020, .004) * s, rot(0, 30, 10), rd=.002, bone='head'); st.ring(N + V(0, .030, .098) * s, .022 * s, .0055 * s, axis=(0, .1, 1), bone='neck')
    with st:
        for i in range(5): a_ = .5 + i * .42; st.ball(N + V(math.sin(a_) * .093, .045, .012 + math.cos(a_) * .090) * s, .0105 * s, bone='neck', k=.002)
        for i in range(4): st.ball(c + V(.022 + i * .024, .122 - .012 * i, .092 - .020 * i) * s, .0085 * s, bone='head', k=.002); st.ball(lerp(q['armL'], q['foreL'], .60) + along(q['foreL'] - q['armL']) @ V(math.sin(i * 1.2 - .6) * .076, 0, math.cos(i * 1.2 - .6) * .076) * s, .011 * s, bone='armL', k=.002)
        for i in range(5): st.ball(lerp(q['legL'], q['shinL'], .44) + V(math.sin(i * .7 - 1.2) * .118, 0, math.cos(i * .7 - 1.2) * .118) * s, .011 * s, bone='legL', k=.002)
    l.det = True
    for sg in (1, -1): l.chain([c + V(sg * .012, .148, .05) * s, c + V(sg * .020, .09, .128) * s, c + V(sg * .018, -.02, .152) * s, c + V(sg * .020, -.050, .142) * s], [.004 * s] * 4, bone='head', n=16, k=.002, kc=.004, col=('#ff7ac0', '#e04a98'))
    l.det = False
    # the frock: satin, layer on layer of frills, a stained apron
    d = M.part('dress', rough=.30, coat=.35, cav=.6, pf=3, pc=.35, pf2=20, pc2=.10, tris=4300, res=.014, dirt=.45, dirtC='#4a1428', inside=.02, sheen=.5, blood=.3, bloodT=.36); d.noise('folds', 26, .010, geo=True, ax=(1, .1, .2), w=1.8); d.noise('fbm', 7, .008, geo=True); d.noise('cuts', 9, .006); d.noise('weave', 160, .001); d.col('#ee5a9c', '#b82a66', [1, 1, 1, 1, 0])
    d.ball(CH + V(0, .03, .0) * s, V(.215, .18, .170) * s, bone='chest', k=.05); d.ball(SP + V(0, .06, .0) * s, V(.165, .20, .140) * s, bone='spine', k=.05); d.cut('ball', N + V(0, .05, .06) * s, V(.15, .13, .16) * s, bone='chest', k=.02)
    with d: A = q['armL']; E = q['foreL']; d.ball(A + V(.02, .015, 0) * s, V(.135, .125, .135) * s, bone='armL', k=.03); d.ball(CH + V(.095, .045, .105) * s, V(.095, .085, .075) * s, bone='chest', k=.03)
    for k, (y, h, r0, r1, n) in enumerate(((.13, .34, .15, .44, 11), (.10, .42, .15, .47, 12))): d.skirt(H + V(0, y, 0) * s, h * s, r0 * s, r1 * s, folds=n, amp=.036 * s, ph=k * 1.3, th=.010 * s, pw=.62, rag=.03, bone='hips', k=.01)
    SK = skirt_skin(M, H + V(0, .13, 0) * s, .46 * s)
    def sk(pt):
        def f(v): c_ = pt.c_(); w = np.zeros((len(v), len(M.names)), F); L.weights(ctypes.byref(c_), len(v), fp(v), len(M.names), ctypes.c_float(.04), fp(w)); w /= w.sum(1, keepdims=True) + 1e-9; m = (v[:, 1] < H[1] + .13 * s) & (np.hypot(v[:, 0], v[:, 2]) < .60 * s); w[m] = SK(v[m]); return w
        return f
    d.skin = sk(d)
    w = M.part('lace', rough=.75, cav=.6, pf=5, pc=.3, tris=3300, res=.012, dirt=.7, dirtC='#6a4030', inside=.012, blood=.7, bloodT=.18, bloodF=2.6, sheen=.3); w.noise('folds', 40, .007, ax=(1, .2, .3), w=1.6); w.noise('weave', 90, .003); w.noise('fbm', 12, .006); w.col('#f2e8e4', '#cbb8b0', [1, 1, 1, 0, 0])
    for r_, y, n, rr in ((.445, -.205, 40, .032), (.475, -.315, 44, .034)):
        for i in range(n): a = 2 * math.pi * i / n; o = H + V(math.sin(a) * r_, y + .012 * math.sin(i * 2.6), math.cos(a) * r_) * s; w.ball(o, V(rr, .030, rr) * s, bone='hips', k=.016)
    w.skirt(H + V(0, .085, .01) * s, .36 * s, .155 * s, .43 * s, folds=5, amp=.014 * s, th=.012 * s, pw=.62, arc=.62, bone='hips', k=.01); w.ball(CH + V(0, -.045, .165) * s, V(.105, .13, .035) * s, rot(-6), bone='chest', k=.02); w.cyl(H + V(0, .115, 0) * s, H + V(0, .165, 0) * s, .166 * s, .160 * s, rd=.01, flat=(1, .88), bone='spine')
    for i in range(20): a = 2 * math.pi * i / 20; w.ball(N + V(math.sin(a) * .100, .055 + .008 * (i % 2), .012 + math.cos(a) * .096) * s, V(.026, .020, .026) * s, bone='neck', k=.012)
    with w:
        for i in range(14): a = 2 * math.pi * i / 14; dA = along(E - A) @ V(math.cos(a), 0, math.sin(a)); w.ball(A + nrm(E - A) * .115 * s + dA * .092 * s, V(.028, .022, .028) * s, bone='armL', k=.014)
        for i in range(12): a = 2 * math.pi * i / 12; dA = along(q['fd']) @ V(math.cos(a), 0, math.sin(a)); w.ball(q['handL'] - q['fd'] * .03 * s + dA * .050 * s, V(.022, .018, .022) * s, bone='foreL', k=.012)
        w.ball(H + V(.10, .14, -.185) * s, V(.10, .062, .034) * s, rot(0, 0, 18), bone='hips', k=.02); w.limb(H + V(.03, .12, -.19) * s, H + V(.10, -.14, -.36) * s, .026 * s, .040 * s, (1, .3), bone='hips', k=.02)
    w.ball(H + V(0, .14, -.195) * s, .036 * s, bone='hips', k=.012); w.ball(c + V(0, .155, .015) * s, V(.10, .035, .05) * s, bone='head', k=.02)
    for i in range(7): a = -.95 + i * .32; w.ball(c + V(math.sin(a) * .105, .165 + .03 * math.cos(a), .035) * s, V(.024, .030, .016) * s, bone='head', k=.012)
    w.skin = sk(w)
    h = M.part('hair', rough=.38, coat=.3, cav=.7, pf=3, pc=.4, tris=2100, res=.012, inside=.012, pc2=.2); h.noise('strand', 44, .010, s_=.12, ax=(0, 1, 0)); h.noise('fbm', 9, .008, geo=True); h.col('#e8c858', '#a87c1c', [1, 1, 0, 0, 0]); h.ball(c + V(0, .045, -.022) * s, V(.132, .140, .135) * s, bone='head', k=.03); h.cut('ball', c + V(0, -.02, .10) * s, V(.108, .165, .13) * s, bone='head', k=.02); h.cut('box', c + V(0, -.16, .0) * s, V(.2, .10, .2) * s, bone='head', k=.03)
    with h: P = [M.p('tlL%d' % i) for i in (1, 2, 3, 4)]; h.ball(P[0] - V(.01, 0, 0), .050 * s, bone='tlL1', k=.02); h.chain(P + [P[-1] + V(.03, -.15, .0) * s], [.050 * s, .062 * s, .056 * s, .044 * s, .006], ['tlL1', 'tlL2', 'tlL3', 'tlL4'], n=22, k=.02); [h.ball(lerp(P[int(t)], P[int(t) + 1], t % 1), .060 * s, bone='tlL%d' % (int(t) + 1), k=.02) for t in (.4, .8, 1.2, 1.6, 2.0, 2.4, 2.8)]
    b = M.part('bits', rough=.2, coat=.9, cav=.4, tris=1500, res=.007, inside=0, glow=2.6, glowT=0, pc2=.05); b.col('#ff3a8c', '#c01050', Z5, g=.1); m = c + V(0, -.078, .140) * s
    with b: # spiral eyes
        o = c + V(.048, .028, .118) * s; z = nrm(V(.38, .05, 1)); x = nrm(np.cross(V(0, 1, 0), z)); y = np.cross(z, x); b.ball(o, V(.036, .036, .016) * s, np.stack([x, y, z], 1), bone='head', col=('#1a0410', '#1a0410'), g=0)
        for i in range(26): a = i * .62; r = (.002 + .0013 * i) * s; b.ball(o + (x * math.cos(a) + y * math.sin(a)) * r + z * .0145 * s, .0045 * s, bone='head', k=.002, kc=.002, col=('#ff50b0', '#ff50b0'), g=1)
        b.ball(P[0] + V(-.01, .0, .02) * s, V(.022, .024, .024) * s, bone='tlL1', k=.005); b.ball(P[0] + V(.02, .035, .03) * s, V(.046, .030, .016) * s, rot(0, 0, 30), bone='tlL1', k=.01); b.ball(P[0] + V(-.025, .045, .03) * s, V(.040, .028, .016) * s, rot(0, 0, -40), bone='tlL1', k=.01)
    b.ball(CH + V(0, .085, .185) * s, V(.022, .022, .016) * s, bone='chest', k=.004)
    with b: b.ball(CH + V(.045, .09, .175) * s, V(.042, .028, .014) * s, rot(0, 0, 14), bone='chest', k=.01)
    return M
