from common import *
def make():
    s = 1.0; M = Model('cake'); B = [('hips', None, (0, .25, 0)), ('spine', 'hips', (0, 1.15, 0)), ('chest', 'spine', (0, 2.05, 0)), ('head', 'chest', (0, 2.75, 0)), ('jaw', 'hips', (0, .52, -.45))]
    for n, p, a in B: M.bone(n, p, a)
    M.bones('armL spine .82 1.72 .10\nforeL armL 1.42 1.30 .22\nhandL foreL 1.78 .92 .62'); M.bone('wpn', 'handR', (-1.80, .90, .72)); M.bone('wpnL', 'handL', (1.80, .90, .72))
    c = M.part('sponge', rough=.88, cav=.7, pf=2.4, pc=.35, pf2=18, pc2=.3, tris=3000, res=.020, dirt=.4, dirtC='#3a1a08', blood=.35, bloodT=.35, inside=.05); c.noise('pits', 15, .022); c.noise('fbm', 5, .05, geo=True); c.noise('pits', 34, .010); c.noise('fbm', 40, .008); c.noise('bands', 2.6, .03, geo=True); c.col('#c98f4a', '#8e5522', [1, .8, 1, 1, .6])
    T = ((0, 1.02, 1.12, 'hips'), (1.02, 1.92, .84, 'spine'), (1.92, 2.70, .56, 'chest'))
    for y0, y1, r, b in T: c.cyl((0, y0 + .02, 0), (0, y1 - .02, 0), r, r * .96, rd=.09, bone=b, k=.03)
    # the bottom tier is all mouth
    c.cut('ball', (0, .50, .98), (.98, .30, .62), bone='hips', k=.05, kc=.06, col=('#5a0a12', '#2a0408'), n=[.2, .4, 0, .8, 0]); c.cut('ball', (0, .50, .55), (.70, .24, .62), bone='hips', k=.05, kc=.05, col=('#3a0408', '#140204'), n=[0, .4, 0, .5, 0])
    c.cut('box', (.55, 2.35, .42), (.36, .5, .3), rot(0, 38, 14), rd=.02, bone='chest', k=.02, kc=.03) # a slice already gone
    # icing: thick, white-pink, running
    i = M.part('icing', rough=.30, coat=.55, cav=.35, pf=3, pc=.4, pf2=9, pc2=.1, tris=5200, res=.017, inside=.03, dirt=.25, dirtC='#6a2a30', blood=.5, bloodT=.36, bloodF=1.8, bloodC='#7a0a14'); i.noise('fbm', 4, .035, geo=True); i.noise('fbm', 16, .010); i.noise('folds', 14, .010, ax=(0, 1, 0), w=1.5); i.col('#f2dcd4', '#e0a8b4', [1, 1, .7, 0, 0])
    for y0, y1, r, b in T:
        i.cyl((0, y1 - .10, 0), (0, y1 + .06, 0), r * 1.03, r * .98, rd=.07, bone=b, k=.04); i.ring((0, y1 - .05, 0), r * 1.0, .075, bone=b, k=.05)
        n = int(r * 26); R_ = np.random.RandomState(int(y1 * 10))
        for k in range(n):
            a = 2 * math.pi * k / n; d = V(math.sin(a), 0, math.cos(a)); l = R_.uniform(.12, .42) * (1 if not (b == 'hips' and abs(math.sin(a / 2)) < .45) else .45); t = d * r * 1.035 + V(0, y1 - .06, 0); w = R_.uniform(.045, .075); i.limb(t, t - V(0, l, 0) + d * .02, w * 1.15, w * .8, bone=b, k=.04); i.ball(t - V(0, l, 0) + d * .025, (w * .95, w * 1.2, w * .95), bone=b, k=.02)
            if b != 'chest' or k % 2: i.ball(d * r * .97 + V(0, y1 + .10, 0), (.075, .070, .075), bone=b, k=.03); i.ball(d * r * .97 + V(0, y1 + .17, 0), (.045, .06, .045), bone=b, k=.03)
    i.ring((0, .09, 0), 1.12, .10, bone='hips', k=.05)
    for k in range(20): a = 2 * math.pi * k / 20; d = V(math.sin(a), 0, math.cos(a)); i.ball(d * 1.20 + V(0, .085, 0), (.12, .10, .12), bone='hips', k=.04)
    # lips of icing round the mouth, a jaw of it below
    for k in range(27):
        a = -1.02 + 2.04 * k / 26; d = V(math.sin(a), 0, math.cos(a)); y = .50 + .285 * math.sqrt(max(0, 1 - (a / 1.05) ** 2)); i.ball(d * 1.10 + V(0, y, 0), (.085, .062, .085), bone='hips', k=.05); y = .50 - .270 * math.sqrt(max(0, 1 - (a / 1.05) ** 2)); i.ball(d * 1.12 + V(0, y, .02), (.09, .068, .09), bone='jaw', k=.05)
    with i: # arms of twisted cream
        P = [V(.70, 1.66, .06), V(.95, 1.70, .10), M.p('foreL') + V(.02, .06, 0), M.p('handL') - V(.06, -.06, .06)]; i.chain(P, [.20, .165, .135, .13], ['armL', 'armL', 'foreL', 'foreL'], n=26, k=.03)
        q0 = curve(P, 40)
        for g in (0, 2.1, 4.2):
            pts = []
            for k in range(2, 40): d = nrm(q0[min(k + 1, 39)] - q0[k - 1]); x = nrm(np.cross(d, (0, 1, .2))); z = np.cross(d, x); a = g + k * .42; r = .165 - .045 * k / 40; pts.append(q0[k] + (x * math.cos(a) + z * math.sin(a)) * r)
            i.chain(pts, [.055, .045, .04], ['armL', 'armL', 'foreL', 'foreL'], n=40, k=.02)
        h = M.p('handL'); i.ball(h + V(0, -.01, .04), (.17, .15, .17), bone='handL', k=.05)
        for k in range(3): i.chain([h + V(.10, .06 - k * .075, .06), h + V(.12, .05 - k * .08, .18), h + V(-.02, .03 - k * .08, .24)], [.055, .05, .035], bone='handL', n=6, k=.02)
    # teeth: broken sugar, and candy canes for fangs
    t = M.part('teeth', rough=.32, coat=.6, cav=.4, tris=1500, res=.012, inside=0, dirt=.4, dirtC='#5a2a10', blood=.6, bloodT=.2, bloodF=5); t.noise('ridge', 14, .008); t.col('#f0e2c0', '#b8925a', [1, 0, 0, 0, 0]); R_ = np.random.RandomState(5)
    for k in range(17):
        a = -.88 + 1.76 * k / 16; d = V(math.sin(a), 0, math.cos(a)); y = .50 + .27 * math.sqrt(max(0, 1 - (a / 1.02) ** 2)); l = R_.uniform(.15, .27); t.limb(d * 1.03 + V(0, y, 0), d * 1.045 + V(0, y - l, 0), .060, .004, (1, .8), side=d, bone='hips', k=.01); y = .50 - .255 * math.sqrt(max(0, 1 - ((a + .05) / 1.02) ** 2)); l = R_.uniform(.12, .24); t.limb(d * 1.02 + V(.03, y, 0), d * 1.06 + V(.03, y + l, 0), .056, .004, (1, .8), side=d, bone='jaw', k=.01)
    u = M.part('tongue', rough=.3, coat=.7, tris=500, res=.014, inside=0, cav=.5); u.noise('warts', 26, .010, w=.7); u.noise('fbm', 8, .02); u.col('#c8384a', '#7a141e', [1, 1, 0, 0, 0]); u.chain([(0, .36, .35), (.02, .40, .85), (.05, .30, 1.22), (.10, .10, 1.42)], [.26, .24, .19, .07], (1.2, .42), bone='jaw', n=12, side=(0, 1, .2))
    # mad googly eyes on the middle tier, one bigger than the other
    e = M.part('eyes', rough=.06, coat=1, tris=900, res=.010, inside=0, cav=.2, glow=2.2, glowT=0, pc2=.05); e.noise('veins', 10, .008); e.col('#f4efe0', '#e0c8b8', [1, 0, 0, 0, 0], g=.08)
    for x, y, r, dx, dy in ((-.34, 1.50, .235, .35, -.25), (.33, 1.44, .175, -.4, .1)): a = V(x, y, math.sqrt(.84 ** 2 - x * x) * .985); d = nrm(V(x, 0, a[2])); e.ball(a, r, bone='spine'); v = nrm(d + V(dx * .7, dy * .7, 0)); e.paint('ball', a + v * r, r * .52, col=('#c81010', '#6a0404'), n=Z5, g=.7, kc=.02, bone='spine'); e.paint('ball', a + v * r * 1.02, r * .27, col=('#050202', '#050202'), n=Z5, g=0, kc=.012, bone='spine')
    # candles, wax, and the cherry (it is a heart)
    x = M.part('candles', rough=.45, coat=.3, tris=1500, res=.012, inside=.02, glow=3.6, glowT=.60, pc2=.08); x.noise('drips', 14, .012)
    for k in range(7):
        a = 2 * math.pi * k / 7 + .2; r = .40 if k else 0; b = V(math.sin(a) * r, 2.72, math.cos(a) * r); l = .34 + .12 * math.sin(k * 2.2); 
        for j in range(5): x.cyl(b + V(0, l * j / 5, 0), b + V(0, l * (j + 1) / 5, 0), .040, .040, rd=.006, bone='head', k=.004, kc=.006, col=('#c02858', '#8a1838') if j % 2 else ('#e8c8d0', '#c898a8'), n=[1, 0, 0, 0, 0])
        x.limb(b + V(0, l + .015, 0), b + V(.02, l + .16, 0), .032, .003, bone='head', k=.004, kc=.004, col=('#ffd878', '#ffb030'), n=Z5)
    h = M.part('heart', rough=.14, coat=1, tris=420, res=.012, inside=0, cav=.5, pc2=.2); h.noise('veins', 8, .02); h.noise('fbm', 9, .012); h.col('#c00c1c', '#5a0410', [1, 1, 0, 0, 0]); h.ball((.05, 2.88, .24), (.13, .15, .12), rot(0, 0, 20), bone='head', k=.03); h.ball((-.04, 2.93, .25), (.10, .11, .10), bone='head', k=.04); h.chain([(.0, 3.0, .24), (.05, 3.12, .22), (.16, 3.18, .20)], [.035, .026, .018], bone='head', n=8)
    # a carving knife and fork the size of oars
    w = M.part('silver', rough=.16, metal=1, cav=.35, tris=1500, res=.010, inside=.03, edge=.4, edgeC='#ffffff', dirt=.45, dirtC='#2a1a10', blood=.75, bloodT=.12, bloodF=1.6, bloodC='#5a0408'); w.noise('cuts', 10, .004); w.noise('dents', 9, .006); w.col('#c4c6cc', '#7c7e88', [1, 1, 0, 0, 0]); g = M.p('wpn'); w.limb(g - V(0, 0, .34), g + V(0, 0, .20), .055, .045, (.7, 1), side=(1, 0, 0), bone='wpn', k=.01, col=('#5a2a14', '#2c1408'), n=[.4, .4, 0, 0, 0]); w.ball(g + V(0, 0, .22), (.05, .09, .04), bone='wpn', k=.01); w.blade(g + V(0, .02, .22), g + V(0, .02, 1.95), .150, .022, tip=.28, curve=.03, side=(1, 0, 0), pw=.55, bone='wpn', k=.004)
    g = M.p('wpnL'); w.limb(g - V(0, 0, .34), g + V(0, 0, .85), .052, .034, bone='wpnL', k=.01); w.box(g + V(0, 0, .95), (.19, .030, .07), rd=.03, bone='wpnL', k=.05)
    for k in range(4): X = -.165 + .11 * k; w.limb(g + V(X, 0, .98), g + V(X, .02, 1.62), .028, .006, bone='wpnL', k=.02)
    return M
