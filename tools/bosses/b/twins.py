from common import *
def clown(M, p, c, s, R, bone, jaw, mk):
    P = lambda x, y, z: c + R @ V(x, y, z) * s; o = dict(bone=bone); p.col('#e8e0d8', '#c0b4b0', mk)
    p.ball(P(0, .02, 0), V(.142, .172, .155) * s, R, k=.03, **o); p.ball(P(0, -.09, .035), V(.112, .085, .11) * s, R, k=.04, **o); p.limb(P(-.065, .055, .130), P(.065, .055, .130), .024 * s, .024 * s, k=.03, **o); p.limb(P(0, .03, .145), P(0, -.02, .165), .022 * s, .03 * s, k=.02, **o)
    for g in (1, -1):
        p.ball(P(g * .072, -.035, .115), V(.045, .038, .035) * s, R, k=.025, **o); p.cut('ball', P(g * .055, .030, .145), V(.036, .028, .034) * s, R, k=.012, kc=.018, col=('#1a0a10', '#3a0c14'), n=Z5, **o); p.ball(P(g * .148, .0, -.01), V(.02, .045, .032) * s, R, k=.012, **o)
        p.paint('ball', P(g * .055, .030, .14), V(.052, .085, .05) * s, R, col=('#2a50c0', '#14286a') if g > 0 else ('#c02030', '#5a0a14'), kc=.02, n=Z5, w=.9, **o)
    # a grin cut from ear to ear
    p.cut('chain', [P(-.128, .005, .055), P(-.085, -.072, .118), P(0, -.100, .150), P(.085, -.072, .118), P(.128, .005, .055)], [.012 * s, .026 * s, .032 * s, .026 * s, .012 * s], bone=bone, n=12, k=.008, kc=.022, col=('#7a0810', '#28040a'), nn=0) if 0 else p.chain([P(-.128, .005, .055), P(-.085, -.072, .118), P(0, -.100, .150), P(.085, -.072, .118), P(.128, .005, .055)], [.012 * s, .026 * s, .032 * s, .026 * s, .012 * s], bone=bone, n=12, k=.008, kc=.024, col=('#9a0a14', '#28040a'), op=1)
    p.limb(P(-.05, -.158, .085), P(.05, -.158, .085), .040 * s, .040 * s, bone=jaw, k=.035); return P
def make():
    s = 1.62; M = Model('twins'); q = biped(M, s=s, sh=.37, hip=.17, leg=.84, torso=.66, arm=.74, neck=.10, hunch=.35, spread_=52, armb=20); H = q['hips']; SP = q['spine']; CH = q['chest']; N = q['neck']
    # move the first head aside and hang a second beside it; two more arms from the middle
    for n, a in (('neck', N + V(.17, -.02, 0) * s), ('head', N + V(.225, .10, .05) * s), ('jaw', N + V(.225, .06, .09) * s)): M.pos[M.names.index(n)] = tuple(a)
    M.bone('neck2', 'chest', N + V(-.17, -.02, 0) * s); M.bone('head2', 'neck2', N + V(-.225, .10, .05) * s); M.bone('jaw2', 'head2', N + V(-.225, .06, .09) * s)
    A2 = V(.30, 0, .06) * s + V(0, SP[1] + .18 * s, 0); E2 = A2 + V(.22, -.20, .16) * s; W2 = E2 + V(.06, -.12, .26) * s; M.bones('brmL chest %f %f %f\nboreL brmL %f %f %f\nbandL boreL %f %f %f' % (*A2, *E2, *W2)); M.bone('wpn2', 'handL', q['palmL']); M.bone('wpn3', 'bandR', W2 * V(-1, 1, 1) + V(-.01, -.03, .08) * s); M.bone('wpn4', 'bandL', W2 + V(.01, -.03, .08) * s)
    p = M.part('skin', rough=.5, coat=.2, cav=.6, pf=4, pc=.35, pf2=20, pc2=.18, tris=3000, res=.011, dirt=.5, dirtC='#2a1018', blood=.6, bloodT=.24, bloodF=3.4, bloodC='#8a0a14', inside=.02); p.noise('plates', 26, .004, w=.10); p.noise('fbm', 12, .008); p.noise('veins', 14, .006); p.noise('cuts', 12, .006); mk = [1, 1, .4, .6, 0]
    h1 = N + V(.235, .17, .07) * s; h2 = N + V(-.235, .17, .07) * s; P1 = clown(M, p, h1, s * 1.12, rot(4, 12, -14), 'head', 'jaw', mk); P2 = clown(M, p, h2, s * 1.12, rot(-6, -12, 16), 'head2', 'jaw2', mk); p.col('#d8ccc4', '#a89890', mk); p.limb(N + V(.10, -.08, -.02) * s, h1 - V(.01, .08, .03) * s, .085 * s, .075 * s, bone='neck', k=.04); p.limb(N + V(-.10, -.08, -.02) * s, h2 - V(-.01, .08, .03) * s, .085 * s, .075 * s, bone='neck2', k=.04)
    g_ = M.part('gloves', rough=.7, cav=.5, tris=2300, res=.011, dirt=.7, dirtC='#5a1a14', blood=.9, bloodT=.08, bloodF=4, inside=.01); g_.noise('folds', 30, .006, ax=(0, 1, .3)); g_.noise('fbm', 14, .006); g_.col('#e8e4dc', '#b8b0a4', [1, 1, 0, 0, 0])
    for sd in 'LR': hand(g_, q, s * 1.15, r=.024, fist=True, side=sd)
    with g_: # small hands of the middle arms
        d = nrm(W2 - E2); c = W2 + d * .06 * s; g_.ball(c, V(.055, .045, .065) * s, along(d) @ rot(90), bone='bandL', k=.02); 
        for i in range(4): g_.chain([c + V(.045, .028 - i * .022, .02) * s, c + V(.055, .026 - i * .022, .07) * s, c + V(.005, .022 - i * .022, .085) * s], [.019 * s, .018 * s, .015 * s], bone='bandL', n=6, k=.01)
        g_.limb(W2 - d * .05 * s, W2 + d * .01 * s, .052 * s, .048 * s, bone='bandL', k=.02)
    # two jumpers sewn in to one: red check, blue stripe
    j = M.part('jumper', rough=.9, cav=.55, pf=3, pc=.3, pf2=30, pc2=.12, tris=3400, res=.014, dirt=.75, dirtC='#22100c', blood=.6, bloodT=.22, inside=.03, sheen=.35); j.noise('folds', 20, .012, geo=True, ax=(.2, 1, 0), w=2.2); j.noise('weave', 120, .003); j.noise('fbm', 6, .012, geo=True); j.noise('cuts', 7, .010); j.col('#b8202a', '#7a0e18', [1, 1, 1, 1, 0])
    j.ball(SP + V(0, .02, .02) * s, V(.265, .26, .195) * s, bone='spine', k=.08); j.ball(CH + V(0, .06, -.01) * s, V(.355, .20, .185) * s, bone='chest', k=.08); j.ball(H + V(0, .05, .01) * s, V(.24, .11, .18) * s, bone='hips', k=.05)
    with j: A = q['armL']; E = q['foreL']; W = q['handL']; j.ball(A, V(.10, .11, .10) * s, bone='armL', k=.05); j.limb(A, E, .092 * s, .078 * s, bone='armL', k=.04); j.limb(E, W - q['fd'] * .02 * s, .078 * s, .066 * s, bone='foreL', k=.03); j.ring(W - q['fd'] * .02 * s, .060 * s, .020 * s, axis=q['fd'], bone='foreL', k=.02); j.ball(A2, .085 * s, bone='brmL', k=.05); j.limb(A2, E2, .075 * s, .062 * s, bone='brmL', k=.03); j.limb(E2, W2 - nrm(W2 - E2) * .04 * s, .062 * s, .052 * s, bone='boreL', k=.02); j.ring(W2 - nrm(W2 - E2) * .05 * s, .050 * s, .016 * s, axis=W2 - E2, bone='boreL', k=.015); j.ring(N + V(.17, .0, .02) * s, .085 * s, .028 * s, axis=(-.3, 1, .2), bone='neck', k=.03)
    for i in range(-7, 8): # the pattern, painted in bands
        if i % 2: continue
        y = SP[1] + (.10 + i * .062) * s; j.paint('box', V(-.45 * s, y, 0), V(.45, .016, .6) * s, col=('#1c3a7a', '#122450'), kc=.012, bone='spine', n=[1, 1, 1, 1, 0], w=.95)
    for i in range(6): j.paint('box', V((.045 + i * .075) * s, SP[1] + .2 * s, 0), V(.016, .55, .6) * s, col=('#2a0608', '#180406'), kc=.012, bone='spine', n=[1, 1, 1, 1, 0], w=.75); y = SP[1] + (-.14 + i * .095) * s; j.paint('box', V(.45 * s, y, 0), V(.45, .016, .6) * s, col=('#2a0608', '#180406'), kc=.012, bone='spine', n=[1, 1, 1, 1, 0], w=.75)
    j.det = True # the join down the middle
    for sg in (1, -1):
        for i in range(13):
            y = H[1] + (.02 + i * .056) * s; x = np.array([[0, y, sg * .3 * s]], F); cc = j.c_(); L.snapN(ctypes.byref(cc), 1, fp(x), 8); m = V(x[0]); b = nearbone(M, m, ['hips', 'spine', 'chest']); j.limb(m + V(-.034, .008, 0) * s, m + V(0, .0, sg * .006) * s, .0058 * s, .0058 * s, bone=b, k=.001, kc=.003, col=('#e8dcb8',), n=Z5); j.limb(m + V(0, 0, sg * .006) * s, m + V(.034, -.008, 0) * s, .0058 * s, .0058 * s, bone=b, k=.001, kc=.003, col=('#e8dcb8',), n=Z5)
    j.det = False
    t = M.part('trousers', rough=.88, cav=.55, pf=3, pc=.3, pf2=30, pc2=.12, tris=1500, res=.014, dirt=.8, dirtC='#22140c', dirtY=.6, inside=.03, sheen=.3); t.noise('folds', 18, .016, geo=True, ax=(.1, 1, 0), w=2.4); t.noise('weave', 140, .002); t.noise('fbm', 7, .012, geo=True); t.col('#4a6a2a', '#2c421a', [1, 1, 1, 0, 0]); t.ball(H + V(0, -.02, .01) * s, V(.235, .13, .18) * s, bone='hips', k=.05)
    with t: G = q['legL']; K = q['shinL']; T = q['footL']; t.limb(G, K, .130 * s, .115 * s, bone='legL', k=.05); t.limb(K, T + V(0, .07, 0) * s, .118 * s, .125 * s, bone='shinL', k=.03); t.ring(T + V(0, .06, 0) * s, .110 * s, .026 * s, bone='shinL', k=.03)
    for i in range(9): x = -.24 + i * .06; t.paint('box', V(x * s, .5 * s, 0), V(.012, .6, .5) * s, col=('#d8b83a', '#8a7018'), kc=.01, bone='hips', n=[1, 1, 1, 0, 0], w=.8)
    b = M.part('bits', rough=.35, coat=.7, cav=.5, tris=2700, res=.011, inside=.015, dirt=.5, dirtC='#1a0a08', blood=.4, bloodT=.3); b.noise('fbm', 12, .006); b.noise('cuts', 16, .005); b.col('#a81820', '#5a0a10', [1, 1, 0, 0, 0])
    with b: b.ball(V(T[0], .055 * s, .0), V(.075, .055, .085) * s, bone='footL', k=.03); b.ball(V(T[0] + .01 * s, .062 * s, .155 * s), V(.092, .066, .115) * s, bone='footL', k=.03)
    for P, bn, c1, c2, tw in ((P1, 'head', '#2a58c8', '#e8c028', 8), (P2, 'head2', '#d01828', '#e8e0d0', -8)):
        b.ball(P(0, .008, .192), V(.036, .034, .034) * s, bone=bn, k=.004, col=('#e01018', '#8a060c'), n=Z5); a = P(0, .165, -.02); ax = nrm(P(.02, .5, -.09) - a)
        for i in range(6): b.cyl(a + ax * .33 * s * i / 6, a + ax * .33 * s * (i + 1) / 6, .100 * s * (1 - i / 6) + .002, .100 * s * (1 - (i + 1) / 6) + .002, rd=.001, bone=bn, k=.002, kc=.004, col=(c1, c1) if i % 2 else (c2, c2), n=[1, .5, 0, 0, 0])
        for i in range(7): a_ = 2 * math.pi * i / 7; b.ball(a + ax * .345 * s + V(math.cos(a_) * .025, abs(math.sin(i)) * .02, math.sin(a_) * .025) * s, .024 * s, bone=bn, k=.006, col=('#e8e0d0', '#b8a898'), n=[1, 0, 0, 0, 0])
        for sg in (1, -1): # tufts of hair
            for i in range(6): v = V(sg * (.125 + .02 * (i % 2)), .07 - i * .026, -.03 - .03 * (i % 3)); o = P(*v); u = nrm(o - P(0, .03, -.02)); b.ball(o + u * .035 * s, V(.052, .048, .052) * s, bone=bn, k=.03, col=('#d86a10', '#7a3206') if bn == 'head' else ('#1c8a4a', '#0c4222'), n=[2.2, .3, 0, 0, 0])
    e = M.part('eyes', rough=.1, coat=1, glow=2.8, glowT=0, tris=280, res=.006, inside=0, cav=0); e.col('#ffe860', '#ffb020', Z5, g=1)
    for P, bn in ((P1, 'head'), (P2, 'head2')):
        for sg in (1, -1): a = P(sg * .055, .030, .132); e.ball(a, .024 * s, bone=bn); e.paint('ball', P(sg * .055, .030, .155), .009 * s, col=('#100404',), g=0, kc=.004, bone=bn)
    th = M.part('teeth', rough=.3, coat=.4, tris=900, res=.005, inside=0, dirt=.7, dirtC='#5a3a10', blood=.6, bloodT=.2, bloodF=9); th.col('#e8dca0', '#b09a50')
    for P, bn, jb in ((P1, 'head', 'jaw'), (P2, 'head2', 'jaw2')):
        for i in range(11): a = -1 + i * .2; x = a * .112; y = -.098 + .095 * abs(a) ** 2.2; z = .140 - .075 * abs(a) ** 2; teeth(th, [P(x, y + .030, z)], .034 * s, .0105 * s, P(0, -1, .1) - P(0, 0, 0), bn, col=('#e8dca0', '#b09a50')); teeth(th, [P(x + .008, y - .030, z)], .028 * s, .0095 * s, P(0, 1, .1) - P(0, 0, 0), bn if abs(a) > .7 else jb, col=('#e8dca0', '#b09a50'))
    k = M.part('knives', rough=.2, metal=.95, cav=.5, tris=1500, res=.008, inside=.012, edge=.5, edgeC='#ffffff', blood=.9, bloodT=.08, bloodF=2.4, dirt=.4); k.noise('cuts', 14, .003); k.noise('dents', 14, .003); k.col('#b0b0b8', '#6a6a74', [1, 1, 0, 0, 0])
    for bn, L_, w in (('wpn', .78, .062), ('wpn2', .78, .062), ('wpn3', .46, .044), ('wpn4', .46, .044)): o = M.p(bn); k.limb(o - V(0, 0, .11) * s, o + V(0, 0, .10) * s, .027 * s, .023 * s, bone=bn, col=('#d01828', '#6a0a12'), n=Z5); k.box(o + V(0, 0, .115) * s, V(.018, .062, .014) * s, rd=.006, bone=bn, k=.004); k.blade(o + V(0, 0, .11) * s, o + V(0, .02, L_) * s, w * s, .012 * s, tip=.4, curve=.05, side=(1, 0, 0), pw=.6, bone=bn, k=.004)
    return M
