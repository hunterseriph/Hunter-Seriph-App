from common import *
def make():
    M = Model('hotload'); s = 1.0; Y = 1.55
    for n, p, a in (('hips', None, (0, Y, 0)), ('chest', 'hips', (0, Y + .10, 0)), ('head', 'chest', (0, Y + .15, .1)), ('jaw', 'hips', (0, Y - .20, -.20))): M.bone(n, p, a)
    M.bones('armL chest 1.12 %f .10\nforeL armL 1.92 %f .20\nhandL foreL 2.12 .62 .75' % (Y + .30, Y + .15)); M.bones('legL hips .52 .72 -.10\nshinL legL .72 .46 .10\nfootL shinL .74 .12 .02')
    r = M.part('crust', rough=.88, cav=.8, pf=2, pc=.4, pf2=12, pc2=.3, tris=7600, res=.026, edge=.3, edgeC='#6a5a50', inside=0, glow=3.2, glowT=.16); r.noise('plates', 2.3, .075, geo=True, w=.24); r.noise('fbm', 3.5, .06, geo=True); r.noise('pits', 9, .025); r.noise('ridge', 12, .014); r.noise('fbm', 26, .008); r.col('#241a18', '#100b0a', [1, 1, 1, 1, 1]); c = V(0, Y, 0)
    r.ball(c, 1.10, bone='hips', k=.1); r.cut('ball', c + V(0, .62, .30), (.80, .60, .75), bone='hips', k=.10); r.cut('chain', [c + V(-.74, -.06, .72), c + V(-.40, -.32, .96), c + V(0, -.38, 1.06), c + V(.40, -.32, .96), c + V(.74, -.06, .72)], [.12, .29, .37, .29, .12], bone='hips', k=.04)
    with r:
        r.limb(c + V(.06, .24, 1.02), c + V(.66, .56, .74), .135, .12, bone='head', k=.08); r.ball(c + V(.62, -.02, .72), (.24, .22, .22), bone='hips', k=.10); r.cut('ball', c + V(.36, .16, .98), (.30, .19, .24), rot(0, 14, 24), bone='head', k=.04)
        A = M.p('armL'); E = M.p('foreL'); W = M.p('handL'); r.ball(A + V(.0, .06, 0), (.36, .36, .34), bone='armL', k=.08); r.limb(A, E, .26, .24, bone='armL', k=.05); r.ball(E, .30, bone='foreL', k=.05); r.limb(E, W, .27, .33, bone='foreL', k=.05); r.ball(W + V(0, -.10, .10), (.42, .38, .44), bone='handL', k=.05)
        for i in range(4): o = W + V(.24 - .17 * i, -.14, .42); r.limb(o, o + V(-.0, -.24, .12), .125, .105, bone='handL', k=.03); r.limb(o + V(0, -.24, .12), o + V(0, -.36, -.06), .105, .08, bone='handL', k=.03)
        r.limb(W + V(-.34, .0, .20), W + V(-.40, -.22, .36), .11, .08, bone='handL', k=.04); r.limb(M.p('legL'), M.p('shinL'), .30, .26, bone='legL', k=.06); r.limb(M.p('shinL'), M.p('footL'), .26, .26, bone='shinL', k=.05); r.ball(M.p('footL') + V(0, .02, .10), (.32, .20, .40), bone='footL', k=.05)
        for i, (x, y, z, l) in enumerate(((.50, .85, .05, .50), (.78, .55, -.25, .42), (.25, .92, -.35, .62), (.62, .60, -.62, .40))): o = c + V(x, y, z) * .95; d = nrm(V(x, y * 1.1, z)); r.limb(o, o + d * l, .14, .01, bone='chest', k=.06)
    for i, (y, z, l) in enumerate(((.55, -.95, .5), (.0, -1.08, .45))): o = c + V(0, y, z) * .95; r.limb(o, o + nrm(V(0, y + .3, z)) * l, .14, .01, bone='chest', k=.06)
    r.limb(c + V(-.44, -.72, .66), c + V(.44, -.72, .66), .20, .20, bone='jaw', k=.12); r.limb(c + V(-.44, -.72, .66), c + V(-.74, -.36, .40), .20, .16, bone='jaw', k=.08); r.limb(c + V(.44, -.72, .66), c + V(.74, -.36, .40), .20, .16, bone='jaw', k=.08)
    # what is inside: a ball of molten load, showing through every crack
    m = M.part('lava', rough=.35, coat=.4, cav=.4, tris=3400, res=.030, inside=.10, glow=3.0, glowT=.03, pf=3, pc=.5, pc2=.25); m.noise('fbm', 4, .05, geo=True); m.noise('plates', 5, .03, w=.3); m.noise('fbm', 12, .02); m.col('#ff8a14', '#e02c04', [1, 1, 1, 0, 0]); m.ball(c, 1.02, bone='hips');
    m.ball(c + V(0, .60, .12), (.62, .34, .58), bone='chest', k=.1)
    with m: m.limb(A, E, .245, .225, bone='armL'); m.limb(E, W, .255, .315, bone='foreL'); m.ball(W + V(0, -.10, .10), (.40, .36, .42), bone='handL'); m.limb(M.p('legL'), M.p('shinL'), .28, .24, bone='legL'); m.limb(M.p('shinL'), M.p('footL'), .24, .24, bone='shinL')
    R_ = np.random.RandomState(6)
    for i in range(11): a = R_.rand() * 6.28; q = R_.rand() ** .5 * .55; o = c + V(math.cos(a) * q, .82, .10 + math.sin(a) * q); l = R_.uniform(.35, .85); m.chain([o, o + V(R_.randn() * .05, l * .5, R_.randn() * .05), o + V(R_.randn() * .12, l, R_.randn() * .12 - .05)], [.13, .085, .005], bone='head', n=7, k=.06, col=('#ffc838', '#ff7a10'))
    drips(M, m, 16, c + V(-1.1, -1.1, .2), c + V(1.1, -.2, 1.2), .22, .042, seed=5, gap=.18, k=.05, keep=lambda a, g: g[1] < .1)
    e = M.part('eyes', rough=.2, glow=4, glowT=.01, tris=240, res=.012, inside=0, cav=0); e.col('#ffe070', '#ffd040', Z5)
    with e: e.ball(c + V(.36, .155, .93), (.19, .105, .12), rot(0, 14, 24), bone='head'); e.paint('ball', c + V(.34, .15, 1.03), (.022, .09, .06), rot(0, 0, 10), col=('#200400',), kc=.012, bone='head')
    t = M.part('teeth', rough=.5, cav=.7, tris=900, res=.014, inside=0, edge=.4, edgeC='#8a7468', dirt=.4, glow=2, glowT=.35); t.noise('ridge', 12, .010); t.col('#3a2a26', '#1a1210', [1, 0, 0, 0, 0])
    for i in range(11): a = -1 + i / 5; x = a * .62; y = -.20 + .17 * a * a - .06; z = 1.02 - .30 * a * a; l = .30 if i in (2, 8) else .22 - .05 * (i % 2); t.limb(c + V(x, y + .10, z - .02), c + V(x * .97, y - l + .04, z + .02), .072, .004, bone='head', k=.01); t.limb(c + V(x * .94 + .05, -.62 + .26 * a * a, z - .06), c + V(x * .94 + .05, -.62 + .26 * a * a + l * .9, z), .066, .004, bone='jaw', k=.01)
    return M
