from common import *
def make():
    s = 1.0; M = Model('wasp'); Y = 1.9
    for n, p, a in (('hips', None, (0, Y, -.12)), ('spine', 'hips', (0, Y + .10, .02)), ('chest', 'spine', (0, Y + .28, .18)), ('neck', 'chest', (0, Y + .52, .40)), ('head', 'neck', (0, Y + .62, .52)), ('jaw', 'head', (0, Y + .48, .68)), ('ab1', 'hips', (0, Y - .05, -.34)), ('ab2', 'ab1', (0, Y - .30, -.80)), ('ab3', 'ab2', (0, Y - .70, -1.12)), ('sting', 'ab3', (0, Y - 1.14, -1.16))): M.bone(n, p, a)
    M.bones('armL chest .34 %f .34\nforeL armL .78 %f .70\nhandL foreL .62 %f 1.30' % (Y + .30, Y + .62, Y + .28)); M.bones('w1L chest .16 %f -.02\nw2L chest .15 %f -.14' % (Y + .56, Y + .44))
    for i, (z, dx, dz) in enumerate(((.20, .62, .38), (.0, .70, -.12))): M.bones('g%dL chest .24 %f %f\nk%dL g%dL %f %f %f' % (i + 1, Y + .08, z, i + 1, i + 1, .24 + dx * .62, Y + .22, z + dz * .6))
    b = M.part('shell', rough=.30, coat=.55, cav=.5, pf=2.5, pc=.35, pf2=20, pc2=.2, tris=4300, res=.013, edge=.35, edgeC='#c8923a', dirt=.4, dirtC='#0a0402', inside=.03); b.noise('fbm', 6, .020, geo=True); b.noise('scales', 24, .007); b.noise('cuts', 14, .005); b.noise('strand', 60, .010, s_=.2, ax=(0, 0, 1)); b.noise('pits', 26, .005); b.col('#1a100c', '#0c0706', [1, 1, .6, 0, .5])
    b.ball((0, Y + .30, .16), (.30, .32, .38), rot(-24), bone='chest', k=.05, n=[1, .2, .3, 1, 0], col=('#2a1a10', '#140c08')); b.ball((0, Y + .06, -.10), (.13, .13, .20), bone='hips', k=.05)
    for i in range(3): b.ring((0, Y + .30 + i * .10 - .02, .30 - i * .13), .29 - .02 * i, .035, axis=(0, .55, 1), bone='chest', k=.03, col=('#d89a20', '#8a5208'))
    # the abdomen: gold and black plates, each over the next, down to the sting
    P = curve([(0, Y - .02, -.26), (0, Y - .16, -.62), (0, Y - .46, -1.00), (0, Y - .86, -1.18), (0, Y - 1.22, -1.14)], 10); R_ = [.17, .33, .42, .45, .43, .38, .31, .22, .13, .06]; bn = ['ab1', 'ab1', 'ab1', 'ab2', 'ab2', 'ab2', 'ab3', 'ab3', 'ab3']
    for i in range(9): d = nrm(P[i + 1] - P[i]); m = (P[i] + P[i + 1]) / 2; c = ('#e0a022', '#a8640c') if i % 2 else ('#120a08', '#1e120c'); b.limb(P[i] - d * .03, P[i + 1] + d * .02, R_[i] * 1.04, R_[i + 1] * .98, bone=bn[i], k=.012, kc=.012, col=c, n=[.6, .6, .5, 0, .6]); b.ring(P[i + 1] - d * .015, R_[i + 1] * 1.0, .030, axis=d, bone=bn[i], k=.02, col=c)
    # head: long, cruel, crowned
    h = V(0, Y + .64, .60); b.ball(h, (.185, .235, .165), rot(-18), bone='head', k=.03, n=[.5, .4, .3, .3, 0]); b.ball(h + V(0, -.15, .10), (.11, .13, .10), bone='head', k=.05); b.ball(h + V(0, .10, .10), (.12, .10, .08), bone='head', k=.04, col=('#c88a1c', '#7a4a08'))
    with b:
        b.chain([h + V(.055, -.21, .14), h + V(.17, -.30, .20), h + V(.16, -.42, .28), h + V(.02, -.47, .33)], [.042, .040, .030, .004], bone='jaw', n=10, k=.02, col=('#c88a1c', '#5a2c08')); b.limb(h + V(.12, -.375, .245), h + V(.06, -.36, .27), .016, .002, bone='jaw', k=.006); b.limb(h + V(.155, -.31, .21), h + V(.08, -.29, .235), .016, .002, bone='jaw', k=.006)
        b.chain([h + V(.06, .15, .12), h + V(.14, .30, .28), h + V(.30, .34, .42), h + V(.46, .22, .52), h + V(.50, .08, .54)], [.026, .022, .019, .016, .010], bone='head', n=16, k=.012)
        # scythe arms
        A = M.p('armL'); E = M.p('foreL'); W = M.p('handL'); b.ball(A, .085, bone='armL', k=.03); b.limb(A, E, .062, .050, bone='armL', k=.02); b.ball(lerp(A, E, .5), V(.055, .17, .075), along(E - A), bone='armL', k=.03); b.ball(E, .066, bone='foreL', k=.02); b.limb(E, W, .050, .045, bone='foreL', k=.02); b.ball(W, .056, bone='handL', k=.02)
        for i in range(5): t = .15 + i * .17; o = lerp(E, W, t); b.limb(o, o + V(-.10, -.12, .05), .020, .001, bone='foreL', k=.012, col=('#c88a1c', '#5a2c08'))
        for i in (1, 2):
            G = M.p('g%dL' % i); K = M.p('k%dL' % i); d = V(K[0] - G[0], 0, K[2] - G[2]); F_ = K + V(d[0] * .25, -.62, d[2] * .5); b.ball(G, .06, bone='g%dL' % i, k=.02); b.limb(G, K, .046, .036, bone='g%dL' % i, k=.02); b.ball(K, .045, bone='k%dL' % i, k=.015); b.limb(K, F_, .036, .018, bone='k%dL' % i, k=.015); b.limb(F_, F_ + V(.03, -.20, .06), .018, .004, bone='k%dL' % i, k=.01)
            for j in range(4): o = lerp(K, F_, .2 + j * .2); b.limb(o, o + V(.05, -.05, -.05), .012, .001, bone='k%dL' % i, k=.006)
    bl = M.part('blades', rough=.22, metal=.35, coat=.6, cav=.4, tris=1100, res=.009, inside=.02, edge=.5, edgeC='#fff0c0', blood=.6, bloodT=.14, bloodF=2); bl.noise('cuts', 12, .005); bl.noise('strand', 18, .006, s_=.15, ax=(0, 0, 1)); bl.col('#b87818', '#3a1a08', [1, 1, 0, 0, 0])
    with bl: W = M.p('handL'); bl.chain([W, W + V(-.02, .10, .36), W + V(-.10, .02, .74), W + V(-.24, -.26, 1.06)], [.055, .066, .055, .003], (.32, 1), bone='handL', n=16, k=.012, side=(0, 1, 0)); bl.limb(W + V(0, .02, .02), W + V(.02, .20, -.12), .03, .002, bone='handL', k=.01)
    P9 = M.p('sting'); bl.chain([P9 + V(0, .06, .0), P9 + V(0, -.22, .10), P9 + V(0, -.52, .34)], [.085, .052, .002], bone='sting', n=12, k=.02)
    with bl:
        for i in range(3): o = P9 + V(.03, -.14 - i * .09, .06 + i * .055); bl.limb(o, o + V(.05, .07, -.03), .016, .001, bone='sting', k=.008)
    # wings: a skin of smoked glass on thick veins
    w = M.part('wings', rough=.12, coat=1, cav=.8, tris=2600, res=.0105, inside=0, pf=5, pc=.4, pc2=.2, relax=2); w.noise('plates', 7, .006, w=.10); w.col('#8a96a0', '#4a4a5a', [1, 0, 0, 0, 0])
    def wing(o, tip, back, bone, n=6):
        L0 = [o + (tip - o) * t + (back - o) * (.42 * math.sin(math.pi * min(1, t * .95)) + .06 * t) for t in np.linspace(.12, 1, 8)]; lead = [o + (tip - o) * t + V(0, .06 * math.sin(math.pi * t), .05 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 9)]
        for i in range(7): w.tri(lead[i], lead[i + 1], L0[i], .013, bone=bone, k=.004); w.tri(lead[i + 1], L0[i], L0[i + 1], .013, bone=bone, k=.004)
        w.tri(lead[7], lead[8], L0[7], .013, bone=bone, k=.004); w.chain(lead, [.030, .022, .010], bone=bone, n=12, k=.008, col=('#2a1a10', '#120a06'), n_=0) if 0 else None
        for i in range(8): w.limb(lead[i], lead[i + 1], .030 - .003 * i, .027 - .003 * i, bone=bone, k=.006, col=('#2a1a10', '#120a06'), n=Z5)
        for i in range(0, 8, 1): w.limb(lead[max(0, i - 1)], L0[i], .017, .013, bone=bone, k=.004, col=('#3a2616', '#1a0e08'), n=Z5)
    with w: wing(V(.14, Y + .56, -.02), V(1.95, Y + 1.62, -.30), V(1.05, Y + .20, -1.05), 'w1L'); wing(V(.13, Y + .44, -.14), V(1.35, Y + .62, -1.02), V(.62, Y - .20, -1.30), 'w2L')
    e = M.part('eyes', rough=.1, coat=1, glow=2.6, glowT=.02, tris=420, res=.008, inside=0, cav=.8); e.noise('scales', 60, .006); e.col('#e81410', '#7a0406', [1, 0, 0, 0, 0])
    with e: e.ball(h + V(.135, .055, .055), (.075, .135, .098), rot(-14, 24, -14), bone='head')
    for i in (-1, 0, 1): e.ball(h + V(i * .045, .185, .115), .017, bone='head')
    g = M.part('crown', rough=.22, metal=1, cav=.5, tris=900, res=.007, inside=.01, edge=.5, edgeC='#fff0b8', dirt=.5, dirtC='#3a1e04'); g.noise('dents', 26, .004); g.col('#e0a820', '#8a5a0a', [1, 0, 0, 0, 0]); c = h + V(0, .215, -.03); ax = nrm(V(0, 1, -.28)); Rc = along(ax); g.ring(c, .135, .022, axis=ax, bone='head'); g.ring(c + ax * .035, .140, .012, axis=ax, bone='head', k=.01)
    for i in range(9): a = 2 * math.pi * i / 9; d = Rc @ V(math.sin(a), 0, math.cos(a)); l = .30 if i == 0 else .17 + .06 * (i % 2); g.limb(c + d * .135, c + d * .165 + ax * l, .030, .003, (1, .4), side=d, bone='head', k=.012); g.ball(c + d * .148 + ax * .012, .019, bone='head', k=.002, kc=.003, col=('#c01020', '#5a0408'))
    # fur ruff
    b.col('#d8a030', '#6a3c0c', [.4, 0, 0, 1, 0]); tufts(M, b, 130, V(-.36, Y + .26, .02), V(.36, Y + .72, .52), .16, .020, down=(0, -.3, -1), lift=.5, seed=5, gap=.062, bones=['chest', 'neck'], keep=lambda a, g: a[1] > Y + .30)
    return M
