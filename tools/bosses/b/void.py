from common import *
def make():
    M = Model('void', tex=1024); Y = 2.7; Ro = 1.35; c = V(0, Y, 0)
    for n, p, a in (('hips', None, (0, Y, 0)), ('head', 'hips', (0, Y + .22, .4)), ('jaw', 'hips', (0, Y - .40, .2)), ('ring', 'hips', (0, Y, 0))): M.bone(n, p, a)
    T = []; n = 8
    for i in range(n): # eight limbs of nothing
        a = math.pi / n + 2 * math.pi * i / n; u = V(math.sin(a), math.cos(a), 0); zz = .15 if i % 2 else -.25; P = [c + u * 1.20 + V(0, 0, -.25), c + u * 2.05 + V(0, .08, zz), c + u * 2.85 + V(0, .0, zz + .35), c + u * 3.55 + V(0, -.10, zz + .85), c + u * 4.05 + V(0, -.2, zz + 1.45)]; T.append(P); [M.bone('t%d_%d' % (i + 1, k + 1), 'hips' if k == 0 else 't%d_%d' % (i + 1, k), P[k]) for k in range(4)]
    b = M.part('orb', rough=.12, coat=1, cav=.5, pf=1.6, pc=.45, pf2=6, pc2=.25, tris=5200, res=.028, inside=.02, dirt=.2, glow=2.6, glowT=0, edge=.25, edgeC='#5a30a8'); b.noise('fbm', 2.4, .05, geo=True); b.noise('ridge', 5, .024); b.noise('veins', 4, .035); b.noise('fbm', 14, .008); b.col('#0e0a18', '#1c1034', [1, 1, 1, 1, 0]); b.ball(c, (Ro, Ro, Ro * .86), bone='hips', k=.1); b.limb(c + V(-.62, .62, .78), c + V(.62, .62, .78), .16, .16, bone='head', k=.2)
    b.cut('ball', c + V(0, .24, 1.10), (.60, .46, .42), bone='head', k=.08, kc=.08, col=('#2a0616', '#0c0208'), n=Z5); b.cut('chain', [c + V(-.78, -.38, .74), c + V(-.42, -.60, .98), c + V(0, -.68, 1.10), c + V(.42, -.60, .98), c + V(.78, -.38, .74)], [.07, .20, .25, .20, .07], bone='hips', n=14, k=.04, kc=.07, col=('#4a0a1c', '#14020a')); b.limb(c + V(-.50, -1.02, .74), c + V(.50, -1.02, .74), .20, .20, bone='jaw', k=.18)
    E_ = []
    for i in range(9): a = math.radians(-126 + i * 31.5); p_ = c + V(math.sin(a) * 1.02, math.cos(a) * .98 + .02, .66 + .05 * math.cos(a)); d = nrm(V(math.sin(a) * .8, math.cos(a) * .8, .9)); r = .125 - .012 * (i % 3); E_.append((p_, d, r)); b.ball(p_ - d * .02, r * 1.35, bone='head', k=.06); b.cut('ball', p_ + d * r * .5, r * 1.02, bone='head', k=.02, kc=.03, col=('#1c0a2a', '#0a0412'), n=Z5)
    cr = b; R_ = np.random.RandomState(4)
    # stars, a very long way down
    b.det = True; cc = b.c_()
    for i in range(130): d = nrm(V(R_.randn(3))); x = (c + d * Ro).astype(F)[None].copy(order='C'); L.snapN(ctypes.byref(cc), 1, fp(x), 5); q = R_.uniform(.006, .020); b.ball(V(x[0]), q, bone='hips', k=.002, kc=.01, col=[('#ffffff', '#ffffff'), ('#c8a0ff', '#c8a0ff'), ('#80c0ff', '#80c0ff')][i % 3], n=Z5, g=1)
    b.det = False
    t = M.part('limbs', rough=.2, coat=.9, cav=.55, pf=1.8, pc=.45, tris=7600, res=.030, inside=.03, pc2=.2, edge=.25, edgeC='#6a3ac0', glow=2.4, glowT=0); t.noise('bands', 5, .024, ax=(.6, .6, .5)); t.noise('fbm', 5, .03, geo=True); t.noise('veins', 6, .022); t.noise('ridge', 12, .010); t.col('#120c1e', '#241440', [1, 1, 1, 1, 0])
    for i, P in enumerate(T):
        bn = ['t%d_%d' % (i + 1, k + 1) for k in range(4)]; t.chain(P, [.32, .24, .185, .13, .015], bn, n=22, k=.05); Q = curve(P, 24)
        for k in range(5, 23, 2): d = nrm(Q[k + 1 if k < 23 else k] - Q[k - 1]); u = nrm(V(0, 0, 1) - d * d[2]); rr = np.interp(k / 23 * 4, range(5), [.32, .24, .185, .13, .015]); t.limb(Q[k] - u * rr * .7, Q[k] - u * (rr + .16 + .06 * (k % 4)) + d * .10, rr * .32, .004, bone=bn[min(3, int(k / 24 * 4))], k=.03)
        for k in (7, 11, 15): d = nrm(Q[k + 1] - Q[k - 1]); u = nrm(V(0, 0, 1) - d * d[2]); rr = np.interp(k / 23 * 4, range(5), [.32, .24, .185, .13, .015]); t.ball(Q[k] + u * rr * .80, rr * .42, bone=bn[min(3, int(k / 24 * 4))], k=.02, col=('#ffd040', '#e09010'), n=Z5, g=.9); t.paint('ball', Q[k] + u * rr * 1.24, (rr * .10, rr * .30, rr * .14), bone=bn[min(3, int(k / 24 * 4))], col=('#0a0408',), n=Z5, g=0, kc=.012)
    r = M.part('ring', rough=.10, coat=1, cav=.5, pf=3, pc=.4, tris=2600, res=.028, inside=.01, glow=2.4, glowT=.05, pc2=.15); r.noise('plates', 4, .030, w=.2, geo=True); r.noise('fbm', 9, .014); r.noise('cuts', 5, .012); r.col('#8030f0', '#4410a8', [1, 1, 1, 0, 0]); r.ring(c + V(0, 0, .10), 1.42, .150, axis=(0, 0, 1), bone='ring', k=.03)
    for i in range(24): a = 2 * math.pi * i / 24; u = V(math.sin(a), math.cos(a), 0); r.limb(c + u * 1.50 + V(0, 0, .12), c + u * (1.72 + .10 * (i % 2)) + V(0, 0, .22), .062, .004, bone='ring', k=.02)
    e = M.part('eyes', rough=.04, coat=1, tris=1500, res=.018, inside=0, cav=.25, glow=2.8, glowT=0, pc2=.05); e.noise('veins', 7, .008); e.col('#fff2e0', '#e8c0b0', [1, 0, 0, 0, 0], g=.18); o = c + V(0, .24, .82); e.ball(o, (.50, .40, .36), bone='head'); e.paint('ball', o + V(0, 0, .33), (.17, .27, .16), col=('#e01418', '#8a0408'), n=Z5, g=1, kc=.04, bone='head'); e.paint('ball', o + V(0, 0, .35), (.045, .215, .16), col=('#050104',), n=Z5, g=0, kc=.02, bone='head')
    for p_, d, rr in E_: e.ball(p_, rr, bone='head', col=('#ffd84a', '#f0a018'), n=[.6, 0, 0, 0, 0], g=.8); e.paint('ball', p_ + d * rr, (rr * .16, rr * .55, rr * .3), col=('#0a0204',), n=Z5, g=0, kc=.014, bone='head')
    k = M.part('teeth', rough=.3, coat=.5, tris=1200, res=.014, inside=0, dirt=.6, dirtC='#3a1a3a', cav=.5); k.col('#ece0cc', '#a4907c')
    for i in range(15): a = -1 + i / 7; x = a * .72; y = -.62 + .24 * a * a; z = 1.08 - .33 * a * a; l = (.30 if i in (3, 11) else .20) * (1 - .3 * a * a); k.limb(c + V(x, y + .21 - .10 * a * a, z), c + V(x, y + .21 - .10 * a * a - l, z + .03), .050, .003, bone='hips', k=.004); k.limb(c + V(x * .95 + .04, y - .24 + .10 * a * a, z - .06), c + V(x * .95 + .04, y - .24 + .10 * a * a + l * .85, z - .01), .046, .003, bone='jaw', k=.004)
    return M
