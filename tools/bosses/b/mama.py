from common import *
def make():
    s = 1.72; M = Model('mama'); q = biped(M, s=s, sh=.34, hip=.20, leg=.50, torso=.74, arm=.66, neck=.02, hunch=.25, spread_=52, armb=24); H = q['hips']; CH = q['chest']; HD = q['head']; SP = q['spine']
    p = M.part('skin', rough=.42, coat=.28, cav=.45, pf=2.4, pc=.4, pf2=16, pc2=.14, dirt=.3, dirtC='#4a2010', tris=5200, res=.018, blood=.35, bloodT=.33, bloodF=2.6, bloodC='#8a1c20', soft=1.4, sig=.05)
    p.noise('veins', 7, .014); p.noise('fbm', 9, .010); p.noise('warts', 12, .010, w=.2); p.noise('fbm', 70, .0015); p.noise('ridge', 24, .004); p.col('#e08f92', '#b8595f', [.8, .7, .5, 1, .8])
    # rolls and rolls of fat
    p.ball(SP + V(0, .0, .10) * s, V(.40, .34, .34) * s, bone='spine', k=.12); p.ball(SP + V(0, -.08, .15) * s, V(.37, .19, .27) * s, bone='hips', k=.05); p.ball(H + V(0, -.02, -.02) * s, V(.34, .24, .28) * s, bone='hips', k=.10); p.ball(CH + V(0, .10, .0) * s, V(.36, .25, .25) * s, bone='chest', k=.12); p.ball(CH + V(0, .22, -.09) * s, V(.27, .16, .20) * s, bone='chest', k=.08)
    with p:
        p.ball(CH + V(.17, .0, .19) * s, V(.175, .16, .13) * s, rot(8, 14, -12), bone='chest', k=.035); p.ball(SP + V(.26, -.10, .02) * s, V(.17, .12, .20) * s, bone='spine', k=.04); p.ball(SP + V(.25, .10, -.04) * s, V(.16, .11, .19) * s, bone='spine', k=.04)
        p.cut('ball', CH + V(.19, -.035, .325) * s, .012 * s, bone='chest', k=.02, kc=.05, col=('#a04048', '#80303a'), n=[0, .3, 0, 1, 0])
        A = q['armL']; E = q['foreL']; W = q['handL']; d = nrm(E - A); fd = q['fd']
        for t, r in ((.05, .150), (.38, .155), (.72, .140)): p.ball(lerp(A, E, t), V(r, .105, r) * s, along(d), bone='armL', k=.022)
        for t, r in ((.10, .130), (.48, .132), (.84, .105)): p.ball(lerp(E, W, t), V(r, .085, r) * s, along(fd), bone='foreL', k=.020)
        G = q['legL']; K = q['shinL']; T = q['footL']
        for t, r in ((.05, .195), (.5, .185), (.95, .155)): p.ball(lerp(G, K, t), V(r, .11, r) * s, bone='legL', k=.022)
        for t, r in ((.35, .150), (.85, .125)): p.ball(lerp(K, T, t), V(r, .085, r) * s, bone='shinL', k=.020)
        p.ball(V(T[0], .055 * s, .035 * s), V(.095, .062, .15) * s, bone='footL', k=.03)
        for i in range(5): p.ball(V(T[0] + (i - 2) * .036 * s, .04 * s, (.175 - abs(i - 1) * .010) * s), (.024 if i == 0 else .019) * s, bone='footL', k=.01)
    for sd in 'LR': hand(p, q, s * 1.35, r=.026, fist=sd == 'R', side=sd, splay=1.6, long=.72)
    # a great wobbling baby's head
    c = HD + V(0, .20, .05) * s; p.ball(c, V(.255, .245, .245) * s, bone='head', k=.06); p.ball(c + V(0, .075, -.05) * s, V(.235, .20, .235) * s, bone='head', k=.05); p.ball(c + V(0, -.16, .09) * s, V(.17, .08, .13) * s, bone='jaw', k=.05, soft=1.5); p.ball(CH + V(0, .30, .06) * s, V(.23, .09, .19) * s, bone='neck', k=.05)
    with p:
        p.ball(c + V(.135, -.075, .155) * s, V(.092, .080, .080) * s, bone='head', k=.04, col=('#e8787c', '#c84850')); p.limb(c + V(.035, .075, .232) * s, c + V(.15, .105, .185) * s, .022 * s, .024 * s, bone='head', k=.03); p.cut('ball', c + V(.092, .032, .232) * s, V(.046, .037, .036) * s, rot(0, 20, -6), bone='head', k=.018, kc=.025, col=('#4a1420', '#1e060a'), n=Z5)
        p.ball(c + V(.245, -.005, -.01) * s, V(.028, .058, .048) * s, rot(0, 0, -10), bone='head', k=.014); p.cut('ball', c + V(.268, -.005, .012) * s, V(.012, .034, .024) * s, bone='head', k=.01, kc=.012, col=('#8a3840', '#5a1c24'), n=Z5)
    p.ball(c + V(0, -.012, .245) * s, V(.026, .022, .026) * s, bone='head', k=.02); p.ball(c + V(0, .225, .06) * s, V(.03, .02, .03) * s, bone='head', k=.03)
    hr = M.part('hair', rough=.55, cav=.5, tris=360, res=.008, inside=.01, pc2=.3); hr.noise('strand', 60, .006, s_=.15); hr.col('#7a4a1c', '#3a200c', [1, 0, 0, 0, 0]); b = c + V(0, .235, .07) * s; hr.chain([b, b + V(.01, .06, .05) * s, b + V(.0, .06, .12) * s, b + V(-.02, .0, .13) * s, b + V(-.02, -.02, .08) * s], [.020 * s, .018 * s, .015 * s, .012 * s, .003], bone='head', n=16, k=.01)
    # dead little eyes, far back
    e = M.part('eyes', rough=.08, coat=1, glow=3.0, glowT=.12, tris=260, res=.006, inside=0, cav=0); e.col('#0a0606', '#1a0c0c')
    with e: e.ball(c + V(.090, .030, .212) * s, .034 * s, bone='head'); e.ball(c + V(.090, .030, .238) * s, V(.012, .012, .010) * s, bone='head', k=.001, kc=.003, col=('#ff3020', '#ff3020'))
    # the dummy, gone in and never coming out
    d = M.part('dummy', rough=.22, coat=.8, cav=.3, tris=800, res=.007, inside=.01, dirt=.5, dirtC='#3a1c0c', pc2=.1); d.noise('cuts', 24, .004); d.col('#3a78c8', '#1c4890', [1, 0, 0, 0, 0]); m = c + V(0, -.095, .262) * s; d.ball(m, V(.090, .062, .020) * s, bone='head', k=.004); d.ball(m + V(0, 0, .022) * s, V(.036, .036, .022) * s, bone='head', k=.006, col=('#e8d048', '#a8841c')); d.ring(m + V(0, -.052, .044) * s, .046 * s, .012 * s, axis=(0, .25, 1), bone='head', k=.004, col=('#e8d048', '#a8841c'))
    with d: d.cut('ball', m + V(.058, .004, 0) * s, V(.012, .018, .05) * s, bone='head', k=.004)
    # nappy: heavy, stained, pinned with a spike
    n = M.part('nappy', rough=.9, cav=.5, pf=2.6, pc=.4, pf2=40, pc2=.12, tris=1900, res=.015, dirt=1, dirtC='#5a3208', dirtY=.62, inside=.035, blood=.75, bloodC='#6a4410', bloodT=.12, bloodF=2.4, sheen=.3); n.noise('folds', 26, .014, geo=True, ax=(.3, 1, .2), w=2.6); n.noise('weave', 170, .002); n.noise('fbm', 7, .03, geo=True); n.noise('quilt' if 0 else 'weave', 40, .006); n.col('#d8d0b8', '#b0a480', [1, 1, 1, .6, 0])
    n.ball(H + V(0, -.03, .03) * s, V(.415, .215, .37) * s, bone='hips', k=.06); n.ball(H + V(0, -.12, .02) * s, V(.27, .17, .27) * s, bone='hips', k=.08); n.cut('ball', SP + V(0, .11, .12) * s, V(.50, .22, .44) * s, bone='hips', k=.03); n.ring(H + V(0, .06, .04) * s, .375 * s, .034 * s, sx=1.06, bone='hips', k=.03)
    with n: n.cut('ball', q['legL'] + V(.10, -.20, .0) * s, V(.20, .20, .24) * s, bone='hips', k=.04); n.ring(q['legL'] + V(.02, -.035, 0) * s, .195 * s, .026 * s, axis=(.35, 1, 0), bone='legL', k=.03)
    # bow, rattle and pin
    b = M.part('bow', rough=.6, cav=.5, tris=700, res=.009, pc2=.2, dirt=.6, inside=.01, sheen=.5); b.noise('folds', 40, .010, ax=(1, .2, 0), w=2); b.col('#c81c3c', '#7a0c20', [1, 0, 0, 0, 0]); w = c + V(.07, .235, .02) * s; Rb = rot(0, 10, -18); b.ball(w, V(.034, .036, .034) * s, bone='head', k=.01)
    for g in (1, -1): b.ball(w + Rb @ V(g * .095, .02, 0) * s, V(.085, .058, .036) * s, Rb @ rot(0, 0, g * 14), bone='head', k=.012); b.cut('ball', w + Rb @ V(g * .115, .02, .026) * s, V(.045, .026, .022) * s, Rb @ rot(0, 0, g * 14), bone='head', k=.008); b.limb(w, w + Rb @ V(g * .075, -.11, .03) * s, .022 * s, .032 * s, (1, .3), bone='head', k=.012)
    x = M.part('rattle', rough=.4, cav=.6, tris=1700, res=.010, inside=.03, dirt=.7, dirtC='#2a1206', blood=.6, bloodT=.15, bloodF=3, edge=.3, edgeC='#f0e4c4'); x.noise('ridge', 16, .006); x.noise('cuts', 14, .006); x.col('#cbb98e', '#8a7348', [1, 1, 0, 0, 0]); g0 = q['palmR'] - V(0, 0, .10) * s; g1 = q['palmR'] + V(0, 0, .62) * s; x.limb(g0, g1, .030 * s, .027 * s, bone='wpn', k=.01); x.ball(g0, V(.048, .048, .04) * s, bone='wpn', k=.02); x.ball(lerp(g0, g1, .82), V(.042, .042, .03) * s, bone='wpn', k=.02)
    skull(x, g1 + V(0, .02, .13) * s, s * 1.45, rot(0, 90, 0), bone='wpn', jaw='wpn'); skull(x, g1 + V(0, .02, .13) * s, s * 1.45, rot(0, -90, 0), bone='wpn', jaw='wpn')
    i_ = M.part('iron', rough=.35, metal=.9, cav=.4, tris=700, res=.008, inside=.02, dirt=.6, dirtC='#4a1e08', edge=.4, edgeC='#d8d0c4'); i_.col('#77757c', '#44424a'); i_.ring(g1 + V(0, .02, .13) * s, .165 * s, .016 * s, axis=(0, 0, 1), bone='wpn')
    for k_ in range(10): a = 2 * math.pi * k_ / 10; u = V(math.cos(a), math.sin(a), 0); b0 = g1 + V(0, .02, .13) * s + u * .165 * s; i_.limb(b0, b0 + u * .10 * s, .019 * s, .001, bone='wpn', k=.004)
    P0 = H + V(-.05, .02, .375) * s; i_.limb(P0 - V(.09, .01, 0) * s, P0 + V(.09, .02, .0) * s, .009 * s, .008 * s, bone='hips'); i_.limb(P0 + V(-.09, -.03, .01) * s, P0 + V(.08, -.012, .012) * s, .008 * s, .007 * s, bone='hips'); i_.ball(P0 + V(.095, .005, .004) * s, V(.03, .03, .018) * s, bone='hips', k=.004); i_.ring(P0 + V(-.095, -.012, .004) * s, .016 * s, .007 * s, axis=(0, 0, 1), bone='hips')
    return M
