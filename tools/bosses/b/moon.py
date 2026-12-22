from common import *
def make():
    M = Model('moon', tex=2048, mq=42, q=72); Y = 3.4; Rm = 2.0
    for n, p, a in (('hips', None, (0, Y, 0)), ('head', 'hips', (0, Y + .4, .4)), ('jaw', 'hips', (0, Y - .35, -.35))): M.bone(n, p, a)
    M.bones('handL hips 3.05 2.35 1.10\nfi1L handL 3.30 2.05 1.95\nfi2L handL 3.05 2.02 2.05\nfi3L handL 2.80 2.05 1.98\nthL handL 2.55 2.20 1.45')
    r = M.part('rock', rough=.85, cav=.8, pf=1.2, pc=.45, pf2=7, pc2=.3, tris=11000, res=.040, edge=.35, edgeC='#ff9a80', dirt=.6, dirtC='#2a0406', inside=0, glow=3.4, glowT=0); r.noise('fbm', 1.6, .09, geo=True); r.noise('ridge', 3.2, .05, geo=True); r.noise('pits', 4.5, .05, geo=True); r.noise('fbm', 9, .022); r.noise('plates', 2.6, .035, w=.08); r.col('#b01c1c', '#6a0a0e', [1, 1, 1, 1, .7]); c = V(0, Y, 0); r.ball(c, Rm, bone='hips', k=.1)
    R_ = np.random.RandomState(11)
    for i in range(34): # craters, rims and all
        d = nrm(V(R_.randn(3))); a = R_.uniform(.10, .46) * (1 if d[2] < .55 else .5); o = c + d * Rm
        if d[2] > .45 and abs(d[0]) < .75 and d[1] < .55: continue
        r.ring(o - d * a * .10, a, a * .22, axis=d, bone='hips', k=a * .35); r.cut('ball', o + d * a * .38, a * .98, bone='hips', k=a * .25, kc=a * .3, col=('#7a0c10', '#3a0406'))
    # brow, sockets, a grin wide enough to eat a street
    with r: r.limb(c + V(.16, .52, 1.92), c + V(1.15, .92, 1.42), .25, .22, bone='head', k=.16); r.cut('ball', c + V(.68, .34, 1.66), (.46, .30, .42), rot(0, 20, 20), bone='head', k=.07, kc=.12, col=('#1a0204', '#0a0102')); r.ball(c + V(1.12, -.22, 1.36), (.42, .36, .36), bone='hips', k=.22)
    r.limb(c + V(0, .30, 1.98), c + V(0, -.05, 2.06), .14, .20, bone='head', k=.16); r.cut('chain', [c + V(-1.32, -.12, 1.18), c + V(-.78, -.62, 1.66), c + V(0, -.78, 1.92), c + V(.78, -.62, 1.66), c + V(1.32, -.12, 1.18)], [.14, .44, .56, .44, .14], bone='hips', n=16, k=.06, kc=.12, col=('#5a0406', '#180102'))
    r.chain([c + V(-1.22, -.62, .80), c + V(-.80, -1.22, 1.22), c + V(0, -1.42, 1.44), c + V(.80, -1.22, 1.22), c + V(1.22, -.62, .80)], [.34, .36, .38, .36, .34], bone='jaw', n=16, k=.16)
    r.det = True # light in the cracks
    cc = r.c_()
    for i in range(30):
        d = nrm(V(R_.randn(3))); pts = [c + d * Rm]; t = nrm(np.cross(d, V(R_.randn(3))))
        for k in range(6): x = (pts[-1] + t * .22 + np.cross(d, t) * R_.uniform(-.14, .14)).astype(F)[None].copy(order='C'); L.snapN(ctypes.byref(cc), 1, fp(x), 5); pts.append(V(x[0]))
        for k in range(6): r.limb(pts[k], pts[k + 1], .030 * (1 - k * .13), .026 * (1 - k * .13), bone='hips', k=.01, kc=.03, col=('#ff5a14', '#ff2a08'), n=Z5, g=1)
    r.det = False
    # two hands of broken moon
    with r:
        h = M.p('handL'); r.ball(h, (.52, .38, .56), rot(16), bone='handL', k=.10); r.ball(h + V(.05, .16, -.30), (.40, .34, .36), bone='handL', k=.12); r.ball(h + V(0, .10, -.72), (.24, .22, .26), bone='handL', k=.05); r.ball(h + V(.05, .02, -1.06), (.14, .12, .15), bone='handL', k=.0)
        for n, x in (('fi1L', .30), ('fi2L', .02), ('fi3L', -.26)): k0 = M.p(n); r.limb(h + V(x, -.02, .40), k0, .175, .155, bone='handL', k=.05); r.ball(k0, .175, bone=n, k=.03); r.limb(k0, k0 + V(.0, -.34, .26), .150, .115, bone=n, k=.03); r.limb(k0 + V(.0, -.34, .26), k0 + V(-.02, -.70, .20), .105, .008, bone=n, k=.03, col=('#3a0a0c', '#180406'))
        k0 = M.p('thL'); r.limb(h + V(-.32, -.02, .10), k0, .18, .15, bone='handL', k=.05); r.limb(k0, k0 + V(-.02, -.34, .34), .145, .10, bone='thL', k=.03); r.limb(k0 + V(-.02, -.34, .34), k0 + V(.06, -.66, .42), .095, .008, bone='thL', k=.03, col=('#3a0a0c', '#180406'))
    e = M.part('eyes', rough=.2, coat=.6, glow=3.6, glowT=0, tris=420, res=.025, inside=0, cav=.3, pf=6); e.noise('fbm', 7, .015); e.col('#ffd838', '#ff9a10', [1, 0, 0, 0, 0], g=1)
    with e: e.ball(c + V(.66, .33, 1.52), (.30, .20, .24), rot(0, 20, 20), bone='head'); e.paint('ball', c + V(.62, .32, 1.76), (.045, .19, .12), rot(0, 0, 8), col=('#1a0202',), n=Z5, g=0, kc=.03, bone='head')
    t = M.part('teeth', rough=.45, cav=.7, tris=1800, res=.026, inside=0, dirt=.7, dirtC='#3a1008', blood=.5, bloodT=.22, bloodF=1.5, edge=.3, edgeC='#fff4dc'); t.noise('ridge', 6, .012); t.noise('cuts', 5, .012); t.col('#dccfae', '#94825a', [1, 1, 0, 0, 0])
    for i in range(15): a = -1 + i / 7; x = a * 1.18; z = 1.90 - .68 * a * a; y = -.66 + .52 * a * a; l = (.62 if i in (3, 11) else .42 - .06 * (i % 2)) * (1 - .45 * abs(a) ** 3); t.limb(c + V(x, y + .40 - .16 * a * a, z - .02), c + V(x * .98, y + .40 - .16 * a * a - l, z + .04), .125, .006, bone='hips', k=.01); t.limb(c + V(x * .92 + .07, y - .52 + .20 * a * a, z - .30), c + V(x * .92 + .07, y - .52 + .20 * a * a + l * .95, z - .16), .115, .006, bone='jaw', k=.01)
    return M
