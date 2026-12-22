from common import *
def make():
    M = Model('rot'); R_ = np.random.RandomState(7)
    for n, p, a in (('hips', None, (0, .3, 0)), ('spine', 'hips', (0, 1.25, -.10)), ('chest', 'spine', (0, 1.95, -.22)), ('neck', 'chest', (0, 2.60, -.12)), ('head', 'neck', (0, 3.05, .22)), ('jaw', 'head', (0, 3.00, .30))): M.bone(n, p, a)
    for i in range(8): a = 2 * math.pi * i / 8 + math.pi / 8; M.bone('pet%d' % i, 'head', V(math.sin(a) * .34, 3.05 + math.cos(a) * .34, .30))
    Va = [V(.62, .95, .32), V(1.25, 1.50, .55), V(1.75, 1.35, 1.10), V(2.05, .80, 1.65), V(2.15, .35, 2.15)]; Vb = [V(.80, .70, -.10), V(1.55, 1.05, -.05), V(2.15, .75, .25), V(2.55, .30, .55)]
    for nm, P in (('va', Va), ('vb', Vb)):
        for sd, g in (('L', 1), ('R', -1)):
            for i in range(len(P)): M.bone('%s%s%d' % (nm, sd, i + 1), 'hips' if i == 0 else '%s%s%d' % (nm, sd, i), P[i] * V(g, 1, 1))
    m = M.part('mound', rough=.78, cav=.65, pf=2, pc=.4, pf2=14, pc2=.25, tris=4200, res=.024, dirt=.5, dirtC='#120c06', coat=.15, inside=.05); m.noise('fbm', 2.6, .10, geo=True); m.noise('strand', 9, .030, s_=.3, geo=True); m.noise('warts', 7, .035, w=.35); m.noise('fbm', 22, .012); m.noise('veins', 7, .02); m.col('#3f5a20', '#22300f', [1, 1, 1, 1, .6])
    m.half((0, 0, 0), (1.12, .95, 1.05), cut=-.05, bone='hips', k=.1); m.ball((.55, .35, .45), (.55, .50, .50), bone='hips', k=.15); m.ball((-.55, .32, .35), (.58, .52, .55), bone='hips', k=.15); m.ball((0, .55, -.45), (.70, .60, .50), bone='hips', k=.15)
    for i in range(16): a = 2 * math.pi * i / 16; r = 1.0 + .1 * math.sin(i * 3); d = V(math.sin(a), 0, math.cos(a)); m.chain([d * r * .8 + V(0, .35, 0), d * (r + .28) + V(0, .10, 0), d * (r + .62) + V(.10 * math.sin(i), .0, .08)], [.13, .085, .015], bone='hips', n=8, k=.08, col=('#4a3a20', '#281e10'))
    # the stalk: three trunks twisted together
    S_ = curve([(0, .55, -.05), (0, 1.25, -.12), (0, 1.95, -.24), (0, 2.55, -.18), (0, 2.95, .10)], 34); m.chain(S_, [.30, .22, .19, .17, .19], ['spine', 'spine', 'chest', 'neck'], n=22, k=.05)
    for g in (0, 2.09, 4.19): m.chain([S_[i] + V(math.cos(g + i * .20), 0, math.sin(g + i * .20)) * (.20 - .06 * i / 34) for i in range(34)], [.12, .085, .075, .070, .06], ['hips', 'spine', 'spine', 'chest', 'neck', 'neck'], n=34, k=.035)
    th = lambda P, n, r, l, bn, sd: [m.limb(P[i], P[i] + nrm(V(R_.randn(3))) * l, r, .001, bone=bn(i), k=.02, col=('#6a5a2a', '#2a1c0c'), n=Z5) for i in range(2, len(P) - 1, n)]
    th(S_, 2, .030, .24, lambda i: ['spine', 'chest', 'neck'][min(2, i // 12)], 0)
    with m:
        for nm, P, r in (('vaL', Va, .135), ('vbL', Vb, .105)):
            Q = curve([V(.35, .75, .10)] + P, 24); m.chain(Q, [r * 1.5, r * 1.1, r * .95, r * .8, r * .7], ['hips'] + ['%s%d' % (nm, i + 1) for i in range(len(P) - 1)], n=24, k=.03); m.chain([Q[i] + V(math.cos(i * .8), math.sin(i * .8), 0) * r * .8 for i in range(24)], [r * .55, r * .5, r * .4], ['hips'] + ['%s%d' % (nm, i + 1) for i in range(len(P) - 1)], n=30, k=.02)
            for i in range(3, 23, 2): b = ('hips' if i < 4 else '%s%d' % (nm, min(len(P) - 1, 1 + int((i - 4) / 20 * (len(P) - 1))))); u = nrm(V(math.sin(i * 2.1), 1.1, math.cos(i * 1.7))); m.limb(Q[i], Q[i] + u * r * 2.1, r * .26, .001, bone=b, k=.015, col=('#6a5a2a', '#2a1c0c'), n=Z5)
            if nm == 'vaL': # a snapping trap on the end of each long vine
                e = P[-1]; d = nrm(P[-1] - P[-2]); u = nrm(V(0, 1, 0) - d * d[1]); x = np.cross(u, d); bn = 'vaL5'
                for g in (1, -1): dd = nrm(d + u * g * .55); m.ball(e + dd * .24, V(.17, .055, .26), np.stack([x, np.cross(dd, x), dd], 1), bone=bn, k=.03, col=('#8a2a4a', '#4a1228'), n=[0, 0, .3, 1, 1]); [m.limb(e + dd * (.20 + .30 * math.cos(q) * .9) + x * math.sin(q) * .165, e + dd * (.22 + .30 * math.cos(q)) + x * math.sin(q) * .15 - u * g * .13, .015, .001, bone=bn, k=.006, col=('#e0d4a0', '#8a7440'), n=Z5) for q in np.linspace(-1.4, 1.4, 7)]
    # the flower: a mouth with petals
    f = M.part('flower', rough=.45, coat=.35, cav=.6, pf=3, pc=.45, pf2=16, pc2=.2, tris=4300, res=.016, inside=.02, blood=.35, bloodT=.35); f.noise('veins', 9, .016); f.noise('strand', 14, .010, s_=.2, ax=(0, 1, 0)); f.noise('fbm', 8, .014, geo=True); f.noise('warts', 14, .010, w=.3); f.col('#a02a6a', '#541038', [1, .6, 1, .5, 0]); c = V(0, 3.05, .26); ax = nrm(V(0, -.10, 1)); Rf = np.stack([V(1, 0, 0), np.cross(ax, V(1, 0, 0)), ax], 1); f.ball(c - ax * .06, V(.42, .42, .24), Rf, bone='head', k=.06, col=('#3f5a20', '#22300f'))
    for i in range(8):
        a = 2 * math.pi * i / 8 + math.pi / 8; d = Rf @ V(math.sin(a), math.cos(a), 0); t = Rf @ V(math.cos(a), -math.sin(a), 0); o = c + d * .36 + ax * .06; e = o + d * .34 + ax * .16; tip = e + d * .28 - ax * .02; b = 'pet%d' % i; N_ = nrm(ax - d * .35); Rp = np.stack([t, d, np.cross(t, d)], 1)
        f.ball(o + d * .14 + ax * .04, V(.19, .24, .045), np.stack([t, nrm(d + ax * .3), np.cross(t, nrm(d + ax * .3))], 1), bone=b, k=.03); f.ball(e + d * .06, V(.215, .20, .040), np.stack([t, nrm(d + ax * .1), np.cross(t, nrm(d + ax * .1))], 1), bone=b, k=.05); f.limb(e + d * .10, tip, .075, .012, (1, .45), side=ax, bone=b, k=.05); f.limb(o, e + d * .1 + ax * .035, .028, .012, bone=b, k=.03, col=('#d8549a', '#8a2a5a'))
    f.ring(c + ax * .16, .345, .105, axis=ax, bone='head', k=.05, col=('#c4182c', '#6a0814')); f.cut('ball', c + ax * .20, V(.30, .30, .34), Rf, bone='head', k=.03, kc=.04, col=('#5a0610', '#180204'), n=[0, 0, 0, .6, 0])
    t = M.part('teeth', rough=.35, coat=.4, tris=1500, res=.010, inside=0, dirt=.7, dirtC='#3a200a', blood=.6, bloodT=.2, bloodF=6); t.col('#e4d8a8', '#9a8448')
    for r, n, l, z, tr, ph in ((.315, 20, .20, .20, .030, 0), (.27, 16, .15, .06, .026, .2), (.20, 12, .11, -.06, .020, .1)): ringteeth(t, c + ax * z, Rf, r, n, l, tr, 'head', inward=.72, phase=ph)
    u = M.part('tongues', rough=.3, coat=.8, tris=600, res=.012, inside=0, cav=.5); u.noise('warts', 26, .008, w=.7); u.col('#d8485a', '#7a141e', [1, 0, 0, 0, 0])
    for x, l in ((-.08, .55), (.10, .72), (.0, .40)): u.chain([c - ax * .02 + V(x * .5, 0, 0), c + ax * .30 + V(x, -.08, 0), c + ax * (.30 + l * .5) + V(x * 2, -.22 - l * .3, 0), c + ax * (.36 + l * .45) + V(x * 2.6, -.40 - l * .5, 0)], [.055, .045, .034, .008], bone='jaw', n=12)
    e = M.part('eyes', rough=.06, coat=1, tris=1300, res=.011, inside=0, cav=.2, glow=2.4, glowT=0); e.noise('veins', 14, .005); e.col('#e8d878', '#b8942a', [1, 0, 0, 0, 0], g=.35)
    for x, y, z, r in ((.50, .72, .70, .15), (-.44, .78, .72, .165), (.05, .86, .62, .10), (.86, .42, .52, .10), (-.92, .46, .38, .115), (-.12, .40, .98, .12), (.42, .30, .98, .085)):
        o = V(x, y, z); d = nrm(V(x * .6, .30, z)); m.ball(o - d * .03, r * 1.25, bone='hips', k=.05); m.cut('ball', o + d * r * .35, r * 1.02, bone='hips', k=.02, kc=.03, col=('#1a0c06', '#0a0504'), n=Z5); e.ball(o + d * r * .12, r, bone='hips'); e.paint('ball', o + d * r * 1.12, V(r * .30, r * .62, r * .30), bone='hips', col=('#100a04',), g=0, kc=.012)
    w = M.part('pods', rough=.3, coat=.8, tris=800, res=.012, inside=.02, cav=.5, glow=1.6, glowT=.12); w.noise('warts', 18, .010, w=.8); w.col('#a878e0', '#5a2c9a', [1, 0, 0, 0, 0])
    for x, y, z, r in ((.78, .20, .78, .13), (-.70, .18, .80, .15), (.20, .62, .88, .07), (-.62, .98, .30, .10), (.62, 1.02, .22, .11), (.0, 1.55, .06, .08), (.12, 2.15, -.08, .07)): w.ball((x, y, z), V(r, r * 1.15, r), bone='hips' if y < 1.2 else 'spine' if y < 2 else 'chest', k=.03)
    return M
