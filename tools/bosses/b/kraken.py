from common import *
def make():
    M = Model('kraken'); Y = 1.35
    for n, p, a in (('hips', None, (0, .4, 0)), ('spine', 'hips', (0, Y, 0)), ('chest', 'spine', (0, Y + .45, 0)), ('head', 'chest', (0, Y + .85, .0)), ('jaw', 'head', (0, Y + .72, .30))): M.bone(n, p, a)
    TA = [V(.62, Y + .05, .10), V(1.10, Y + .85, .12), V(1.55, Y + 1.35, .35), V(2.00, Y + 1.30, .90), V(2.25, Y + .85, 1.40)]; TB = [V(.70, Y, -.40), V(1.45, Y + .35, -.55), V(2.05, Y + .10, -.40), V(2.55, Y - .50, -.10)]; TC = [V(.30, Y, -.75), V(.55, Y + .80, -1.05), V(.95, Y + 1.45, -1.05), V(1.35, Y + 1.70, -.70)]
    for nm, P in (('ta', TA), ('tb', TB), ('tc', TC)):
        for sd, g in (('L', 1), ('R', -1)):
            for i in range(len(P)): M.bone('%s%s%d' % (nm, sd, i + 1), 'spine' if i == 0 else '%s%s%d' % (nm, sd, i), P[i] * V(g, 1, 1))
    c = M.part('flesh', rough=.24, coat=.9, cav=.45, pf=2, pc=.4, pf2=12, pc2=.10, tris=6800, res=.020, dirt=.3, dirtC='#7a5a3a', inside=.03, soft=1.3, blood=.18, bloodT=.4, bloodC='#8a3a30'); c.noise('fbm', 4, .03, geo=True); c.noise('ridge', 9, .010); c.noise('warts', 9, .016, w=.25); c.noise('drips', 6, .02, geo=True); c.noise('veins', 6, .014); c.col('#ecdfb8', '#c9b07c', [1, 1, 1, .6, 1])
    h = V(0, Y + 1.02, .0); c.ball(h, (.70, .82, .66), bone='head', k=.08); c.ball(h + V(0, .30, -.14), (.62, .70, .62), bone='head', k=.1); c.limb((0, Y - .1, 0), (0, Y + .7, 0), .62, .56, bone='chest', k=.1); c.ball(h + V(0, -.50, .20), (.50, .28, .44), bone='jaw', k=.08); c.limb(h + V(-.42, .22, .50), h + V(.42, .22, .50), .10, .10, bone='head', k=.10)
    with c:
        c.cut('ball', h + V(.265, -.02, .60), (.200, .175, .20), bone='head', k=.05, kc=.06, col=('#7a3a2c', '#2a100c'), n=Z5); c.limb(h + V(.08, .105, .665), h + V(.46, .205, .50), .115, .10, bone='head', k=.06); c.limb(h + V(.08, -.20, .64), h + V(.42, -.21, .50), .06, .05, bone='head', k=.06); c.ball(h + V(.44, -.20, .36), (.20, .22, .22), bone='head', k=.10)
        for nm, P, r in (('taL', TA, .20), ('tbL', TB, .165), ('tcL', TC, .15)):
            bs = ['%s%d' % (nm, i + 1) for i in range(len(P) - 1)]; Q = [V(P[0][0] * .55, Y - .35, P[0][2] * .5)] + P; c.chain(Q, [r * 1.5, r * 1.25, r, r * .82, r * .66, r * .60], bs, n=26, k=.05); e = P[-1]; d = nrm(P[-1] - P[-2]); u = nrm(V(0, 1, 0) - d * d[1] + V(0, .01, 0)); x = np.cross(u, d); lb = '%s%d' % (nm, len(P)); q = r * .85; c.ball(e + d * q * .7, V(q * 1.15, q * .55, q * 1.2), np.stack([x, u, d], 1), bone=lb, k=.05)
            for i in range(4): o = e + d * q * 1.5 + x * (i - 1.5) * q * .55; c.chain([o, o + d * q * 1.1 + x * (i - 1.5) * q * .22 + u * q * .15, o + d * q * 1.9 + x * (i - 1.5) * q * .28 - u * q * .35], [q * .34, q * .28, q * .13], bone=lb, n=8, k=.03)
            o = e + d * q * .3 - x * q * 1.0; c.chain([o, o - x * q * .7 + d * q * .5, o - x * q * .9 + d * q * 1.1 - u * q * .2], [q * .36, q * .28, q * .14], bone=lb, n=7, k=.03)
    # a slit of a mouth that opens on rows of teeth
    c.cut('chain', [h + V(-.40, -.42, .50), h + V(-.20, -.47, .62), h + V(0, -.48, .66), h + V(.20, -.47, .62), h + V(.40, -.42, .50)], [.06, .115, .135, .115, .06], bone='head', k=.03, kc=.05, col=('#6a1018', '#200408'))
    drips(M, c, 46, V(-2.5, Y - .5, -1.2), V(2.5, Y + 1.9, 1.3), .26, .040, seed=4, gap=.20, k=.03, keep=lambda a, g: g[1] < -.25 and abs(a[0]) > .2)
    drips(M, c, 14, h + V(-.6, -.7, .1), h + V(.6, -.25, .8), .20, .032, seed=9, gap=.12, k=.03, keep=lambda a, g: g[1] < .0)
    s_ = M.part('suckers', rough=.3, coat=.8, cav=.6, tris=1700, res=.012, inside=.01); s_.col('#e0a090', '#9a5a50')
    for nm, P, r in (('taL', TA, .20), ('tbL', TB, .165)):
        Q = curve([V(P[0][0] * .55, Y - .35, P[0][2] * .5)] + P, 30); rr = np.interp(np.linspace(0, 5, 30), range(6), [r * 1.5, r * 1.25, r, r * .82, r * .66, r * .60])
        for i in range(9, 29, 2): d = nrm(Q[min(i + 1, 29)] - Q[i - 1]); u = nrm(V(-.25, -1, .45) - d * np.dot(V(-.25, -1, .45), d)); x = np.cross(d, u); b = '%s%d' % (nm, min(len(P) - 1, 1 + int(i / 30 * (len(P) - 1)))); s_.mir = True; [s_.ring(Q[i] + u * rr[i] * .86 + x * g * rr[i] * .42, rr[i] * .27, rr[i] * .11, axis=nrm(u + x * g * .4), bone=b) for g in (1, -1)]; s_.mir = False
    e = M.part('eyes', rough=.05, coat=1, tris=520, res=.013, inside=0, cav=.15, glow=1.2, glowT=0); e.noise('veins', 9, .006); e.col('#f4f0e4', '#dcc8b8', [1, 0, 0, 0, 0], g=.12)
    with e: e.ball(h + V(.265, -.02, .50), .185, bone='head'); e.paint('ball', h + V(.245, -.03, .685), .072, col=('#c81408', '#7a0804'), n=Z5, g=.8, kc=.02, bone='head'); e.paint('ball', h + V(.243, -.03, .69), V(.022, .060, .03), col=('#050204', '#050204'), n=Z5, g=0, kc=.010, bone='head')
    t = M.part('teeth', rough=.35, coat=.4, tris=900, res=.010, inside=0, dirt=.7, dirtC='#4a2a10', blood=.4, bloodT=.25); t.col('#e8dcb0', '#a08a50')
    for i in range(15): a = -1 + i / 7.0; x = a * .40; z = .60 - .15 * a * a; teeth(t, [h + V(x, -.375 + .035 * a * a, z)], .15, .029, V(0, -1, .12), 'head', col=('#e8dcb0', '#a08a50')); teeth(t, [h + V(x + .025, -.585 + .06 * a * a, z - .01)], .13, .026, V(0, 1, .12), 'jaw', col=('#e8dcb0', '#a08a50'))
    # the tub: old copper and oak, brim full of cream
    w = M.part('tub', rough=.62, cav=.7, pf=3, pc=.4, pf2=16, pc2=.22, tris=1900, res=.020, dirt=.7, dirtC='#1c0e06', inside=.05, edge=.3, edgeC='#c08a58'); w.noise('strand', 13, .014, s_=.12); w.noise('cuts', 8, .010); w.noise('fbm', 5, .02); w.col('#7a4422', '#42220f', [1, 1, 1, 0, 0]); n = 22
    for i in range(n): a = 2 * math.pi * i / n; d = V(math.sin(a), 0, math.cos(a)); tt = V(math.cos(a), 0, -math.sin(a)); up = nrm(V(0, 1, 0) + d * .10); w.box(d * 1.13 + V(0, .66, 0), V(.160, .66 + .03 * math.sin(i * 5), .075), np.stack([tt, up, np.cross(tt, up)], 1), rd=.02, bone='hips', k=.006)
    b = M.part('bands', rough=.32, metal=.95, cav=.5, tris=1500, res=.013, inside=.02, edge=.5, edgeC='#f0b080', dirt=.6, dirtC='#123a30'); b.noise('dents', 10, .010); b.noise('cuts', 14, .005); b.col('#b06a34', '#6a3a18', [1, 1, 0, 0, 0])
    for y, r in ((.14, 1.155), (.66, 1.21), (1.20, 1.265)): b.cyl((0, y - .06, 0), (0, y + .06, 0), r, r + .012, rd=.012, bone='hips'); b.cut('cyl', (0, y - .2, 0), (0, y + .2, 0), r - .05, r - .04, bone='hips', k=.003); [b.ball(V(math.sin(a) * (r + .01), y, math.cos(a) * (r + .01)), (.036, .036, .036), bone='hips', k=.006) for a in np.linspace(0, 2 * math.pi, 19)[:-1]]
    k = M.part('cream', rough=.2, coat=1, cav=.3, pf=2, pc=.4, tris=1900, res=.022, inside=.03, pc2=.06); k.noise('fbm', 4, .05, geo=True); k.noise('folds', 7, .02, geo=True, ax=(1, .1, .3)); k.col('#f4ead0', '#dcc8a0', [1, 1, 0, 0, 0]); k.cyl((0, 1.02, 0), (0, 1.32, 0), 1.10, 1.12, rd=.06, bone='hips', k=.05); k.ring((0, 1.34, 0), 1.20, .085, bone='hips', k=.08); R_ = np.random.RandomState(3)
    for i in range(17): a = 2 * math.pi * i / 17 + .1; d = V(math.sin(a), 0, math.cos(a)); l = R_.uniform(.25, .85); r = R_.uniform(.05, .10); k.limb(d * 1.27 + V(0, 1.33, 0), d * 1.29 + V(0, 1.33 - l, 0), r * 1.3, r * .8, bone='hips', k=.06); k.ball(d * 1.29 + V(0, 1.31 - l, 0), (r, r * 1.35, r), bone='hips', k=.03)
    for i in range(7): a = R_.rand() * 6.28; r = R_.uniform(1.35, 1.75); k.ball(V(math.sin(a) * r, .02, math.cos(a) * r), V(R_.uniform(.18, .34), .055, R_.uniform(.18, .3)), bone='hips', k=.05)
    return M
