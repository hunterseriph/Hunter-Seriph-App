from common import *
def make():
    M = Model('stag', tex=1024); q = biped(M, s=1.42, sh=.32, hip=.145, hunch=.8, spread_=44, neck=.20, armb=22, leg=.86, torso=.70, arm=.76, wpn=False); s = 1.42
    HD = q['head']
    p = M.part('fur', rough=.93, cav=.6, pf=1.6, pc=.35, pf2=30, pc2=.3, dirt=.5, dirtC='#0c0705', dirtY=.5, tris=5200, res=.017, blood=.45, bloodT=.34, bloodF=1.6, sheen=.35)
    p.noise('strand', 34, .012, s_=.16, ax=(0, 1, .1)); p.noise('strand', 9, .024, geo=True, s_=.3, ax=(0, 1, 0)); p.noise('fbm', 5, .02, geo=True); p.noise('ridge', 40, .004); p.noise('veins', 9, .010)
    p.col('#4a2a16', '#2a160c', [1, 1, .6, .4, 0]); body(p, q, m=1.32, chest=1.22, waist=1.12, armr=1.25, legr=1.2, abs_=.7, toes=.07)
    # bare stitched skin over the chest and belly
    CH = q['chest']; SP = q['spine']; p.paint('ball', CH + V(0, -.05, .24), (.27, .30, .15), col=('#8a5a48', '#5e3028'), n=[.05, .1, .5, .8, .8], kc=.05); p.paint('ball', SP + V(0, 0, .17), (.19, .24, .14), col=('#8a5a48', '#5a2c26'), n=[.05, .1, .5, .8, .8], kc=.05)
    for sd in 'LR': hand(p, q, s, r=.026, claw=.10, side=sd, splay=1.7, long=1.45)
    # a deer's head sewn on: long muzzle, brow, ears
    f = nrm(V(0, -.30, 1)); up = nrm(V(0, 1, .3)); c = HD + V(0, .05, .02) * s
    p.col('#5a3018', '#3a1e10', [.6, .4, .3, .5, 0]); p.ball(c, V(.082, .092, .115) * s, rot(16), bone='head', k=.05); p.limb(c + f * .04 * s, c + f * .235 * s - V(0, .01, 0), .068 * s, .040 * s, (.92, 1), side=up, bone='head', k=.05); p.ball(c + f * .255 * s + V(0, .004, 0), V(.040, .034, .038) * s, rot(16), bone='head', k=.02)
    p.limb(HD - V(0, .05, .07), c - V(0, .02, .05), .105 * s, .085 * s, bone='neck', k=.07)
    p.paint('ball', c + f * .285 * s + V(0, .012, 0), V(.036, .034, .03) * s, col=('#0c0808', '#1c1212'), n=[0, 0, 0, .6, 0], kc=.02)
    with p:
        p.ball(c + V(.058, .045, .055) * s, V(.028, .018, .046) * s, rot(20, 30, 0), bone='head', k=.018); p.ball(c + f * .10 * s + V(.040, -.012, 0) * s, V(.028, .03, .06) * s, rot(16, 12), bone='head', k=.025)
        p.cut('ball', c + V(.070, .012, .068) * s, .021 * s, bone='head', k=.012, kc=.012, col=('#120404', '#200606'), n=[0] * 5); p.cut('ball', c + f * .288 * s + V(.020, .008, .008) * s, V(.009, .012, .014) * s, rot(0, 30), bone='head', k=.006, kc=.004, col=('#080404',), n=[0] * 5)
        e = c + V(.078, .05, -.03) * s; d = nrm(V(1, .15, -.25)); p.limb(e, e + d * .07 * s, .018 * s, .036 * s, (1, .45), side=(0, 0, 1), bone='head', k=.02); p.limb(e + d * .07 * s, e + d * .175 * s, .036 * s, .006 * s, (1, .45), side=(0, 0, 1), bone='head', k=.02); p.cut('ball', e + d * .085 * s + V(0, 0, .022) * s, V(.018, .062, .02) * s, along(d), bone='head', k=.008, kc=.008, col=('#8a4a40', '#4a201c'), n=[.2, 0, 0, 0, 0])
    # split cheeks and jaw full of teeth
    j = c - V(0, .055, .0) * s; jf = nrm(V(0, -.62, 1)); M.pos[M.names.index('jaw')] = tuple(c + V(0, -.045, .0) * s)
    p.limb(j - V(0, 0, .02) * s, j + jf * .20 * s, .040 * s, .022 * s, (1.35, .7), side=up, bone='jaw', k=.03); p.cut('limb', c + f * .05 * s - V(0, .05, 0) * s, c + f * .27 * s - V(0, .052, 0) * s, .024 * s, .016 * s, (1.5, 1), side=up, bone='head', k=.012, kc=.012, col=('#3a0608', '#6a1012'), n=[0, 0, 0, .3, 0])
    tp = M.part('teeth', rough=.35, tris=700, res=.005, inside=0, coat=.4, dirt=.6, dirtC='#5a3418', blood=.6, bloodT=.2, bloodF=9)
    for sg in (1, -1):
        U = [c + f * (.09 + .032 * i) * s + V(sg * (.046 - .0035 * i), -.042, 0) * s for i in range(6)]; teeth(tp, U, [.030 * s, .04 * s, .026 * s], .0085 * s, V(0, -1, .2), 'head'); D = [j + jf * (.06 + .028 * i) * s + V(sg * (.044 - .003 * i), .014, 0) * s for i in range(5)]; teeth(tp, D, [.026 * s, .036 * s], .008 * s, V(0, 1, .25), 'jaw')
    # mane
    p.col('#24140a', '#120a06', [1, .6, .2, .5, 0]); N = q['neck']
    tufts(M, p, 260, N + V(-.36, -.42, -.42), HD + V(.36, .10, .06), .21, .030, down=(0, -1, -.35), lift=.42, seed=4, gap=.052, bones=['neck', 'chest', 'head'], keep=lambda a, g: a[2] < N[2] + .02 + (HD[1] - a[1]) * .1 and a[1] > CH[1] - .02)
    tufts(M, p, 60, V(-.5, .15, -.4), V(.5, .75, -.02), .12, .020, lift=.35, seed=9, gap=.07, bones=['shinL', 'shinR', 'legL', 'legR'], keep=lambda a, g: g[2] < .1); tufts(M, p, 60, q['foreL'] + V(-.2, -.35, -.2), q['foreL'] + V(.3, .1, .1), .12, .019, lift=.35, seed=11, gap=.06, bones=['foreL'], keep=lambda a, g: g[2] < .2); tufts(M, p, 60, q['foreR'] + V(-.3, -.35, -.2), q['foreR'] + V(.2, .1, .1), .12, .019, lift=.35, seed=12, gap=.06, bones=['foreR'], keep=lambda a, g: g[2] < .2)
    # eyes
    ey = M.part('eyes', rough=.12, glow=2.6, glowT=.06, tris=160, res=.006, inside=0, cav=0, pc2=.05, coat=1); ey.col('#ffb020', '#ff7a10')
    with ey: ey.ball(c + V(.062, .014, .062) * s, .0195 * s, bone='head')
    # antlers: a big crown of them
    a = M.part('antler', rough=.55, cav=.6, tris=2300, res=.011, dirt=.5, dirtC='#1c0f06', pf=6, inside=0, edge=.35, edgeC='#efe2c0', blood=.35, bloodT=.4); a.noise('strand', 22, .007, s_=.12, ax=(.3, 1, 0)); a.noise('warts', 60, .004, w=.4); a.col('#8a6a44', '#4e3520', [1, .7, 0, 0, 0])
    with a:
        b = c + V(.040, .070, -.01) * s; P = curve([b, b + V(.12, .12, -.06) * s, b + V(.27, .27, -.08) * s, b + V(.33, .46, .02) * s, b + V(.27, .62, .12) * s], 13); a.chain(P, [.028 * s, .024 * s, .019 * s, .013 * s, .003 * s], bone='head', n=22, k=.01); a.ring(b + V(.006, .012, 0) * s, .024 * s, .010 * s, axis=(.6, 1, -.2), bone='head', k=.012)
        for i, dx, ln in ((2, V(.05, .35, 1), .20), (4, V(.5, .7, .7), .25), (6, V(1, .5, .25), .26), (8, V(.8, .8, -.3), .22), (9, V(-.2, .7, .8), .19), (11, V(.9, .6, .2), .13)):
            e = P[i]; d = nrm(dx); m = e + d * ln * .55 * s; t = m + nrm(d + V(0, .7, 0)) * ln * .5 * s; a.chain([e, m, t], [.017 * s, .012 * s, .002 * s], bone='head', n=7, k=.012)
    # the sewing: thick black thread round the neck, down the chest and over the belly
    t = p; p.det = True; t.col('#0c0a0a', '#1e1818', [0] * 5)
    def sew(P, w, bone):
        P = curve(P, 40)
        for i in range(2, len(P) - 2, 3):
            d = nrm(P[i + 1] - P[i - 1]); g = np.zeros((1, 3), F); x = P[i].astype(F)[None].copy(order='C'); L.snapN(ctypes.byref(cc), 1, fp(x), 6); L.gradN(ctypes.byref(cc), 1, fp(x), fp(g), ctypes.c_float(.01), 1); sd = nrm(np.cross(d, g[0])); m = V(x[0]); g = V(g[0]); b = bone or nearbone(M, m); a_ = m + sd * w; b_ = m - sd * w; A = m + g * .010
            t.limb(a_ - g * .012, A, .008, .008, bone=b, k=.001, kc=.003); t.limb(A, b_ - g * .012, .008, .008, bone=b, k=.001, kc=.003)
    cc = p.c_(); z = .26; sew([CH + V(0, .13, z), CH + V(.02, 0, z + .03), SP + V(0, .05, z), SP + V(-.02, -.10, z), q['hips'] + V(0, 0, .22)], .034, None); sew([CH + V(-.05, .10, z), CH + V(-.17, .02, z), CH + V(-.27, -.02, .18)], .028, 'chest'); n0 = lerp(N, HD, .55); sew([n0 + .15 * s * V(math.sin(a_), -.1 * math.cos(a_), math.cos(a_)) for a_ in np.linspace(-2.6, 2.6, 9)], .034, 'neck')
    p.det = False
    # rusted chains and a collar of nails he broke out of
    m = M.part('iron', rough=.42, metal=.85, cav=.5, tris=1300, res=.009, inside=0, edge=.5, edgeC='#b8a894', dirt=.7, dirtC='#4a1e0a', pf=7, pc=.4); m.noise('dents', 30, .004); m.noise('pits', 40, .003); m.col('#4a4440', '#5a3018', [1, .8, 0, 0, 0])
    with m:
        w = q['handL'] - q['fd'] * .035 * s; m.cyl(w - q['fd'] * .035 * s, w + q['fd'] * .03 * s, .058 * s, .053 * s, rd=.008, bone='foreL'); m.cut('cyl', w - q['fd'] * .05 * s, w + q['fd'] * .05 * s, .044 * s, .044 * s, bone='foreL', k=.003); m.ring(w + V(.03, -.055, 0) * s, .02 * s, .006 * s, axis=(0, 0, 1), bone='foreL')
    wl = q['handL'] - q['fd'] * .035 * s + V(.03, -.08, 0) * s; cap(m, wl, wl - V(-.01, .34, 0), .02, 'foreL', n=12, sag=0, link=.05, th=.008); wl = wl * V(-1, 1, 1); cap(m, wl, wl - V(.01, .22, 0), .02, 'foreR', n=8, sag=0, link=.05, th=.008)
    return M
