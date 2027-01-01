from common import *
def skullflag(w=420, h=420, bg=(0, 0, 0, 0)):
    """a skull over two crossed claws, for his sail"""
    from PIL import ImageDraw
    im = Image.new('RGBA', (w, h), bg); d = ImageDraw.Draw(im); c = '#e8dcc0'; k = '#16131a'; x = w / 2
    for g in (1, -1): d.line([(x - g * 165, 380), (x + g * 150, 235)], fill=c, width=30); d.ellipse([x + g * 150 - 46, 190, x + g * 150 + 46, 282], fill=c); d.polygon([(x + g * 150, 236), (x + g * 214, 172), (x + g * 226, 250)], fill=k); d.ellipse([x - g * 165 - 22, 358, x - g * 165 + 22, 402], fill=c)
    d.ellipse([x - 104, 36, x + 104, 232], fill=c); d.rounded_rectangle([x - 62, 190, x + 62, 276], 18, fill=c)
    for g in (1, -1): d.ellipse([x + g * 46 - 30, 112, x + g * 46 + 30, 172], fill=k)
    d.polygon([(x, 170), (x - 16, 204), (x + 16, 204)], fill=k); [d.line([(x + i * 24, 226), (x + i * 24, 276)], fill=k, width=7) for i in (-1, 0, 1)]; return im
def make():
    """Captain Crabs: a crab as big as a house, wearing the front half of a ship"""
    M = Model('crabs'); Y = 1.04
    for n, p, a in (('hips', None, (0, .5, 0)), ('spine', 'hips', (0, Y, 0)), ('chest', 'spine', (0, Y + .36, -.20)), ('head', 'chest', (0, Y + .24, .42)), ('jaw', 'head', (0, Y - .06, .70))): M.bone(n, p, a)
    TA = [V(.92, Y + .02, .42), V(1.48, Y + .30, .62), V(1.92, Y + .58, .90), V(2.12, Y + .56, 1.28), V(2.06, Y + .42, 1.62)]; TB = [V(.98, Y - .08, -.02), V(1.56, Y + .44, -.06), V(2.14, Y + .24, -.10), V(2.50, Y - .44, -.06)]; TC = [V(.82, Y - .08, -.46), V(1.30, Y + .40, -.78), V(1.76, Y + .20, -1.06), V(2.02, Y - .46, -1.16)]
    for nm, P in (('ta', TA), ('tb', TB), ('tc', TC)):
        for sd, g in (('L', 1), ('R', -1)):
            for i in range(len(P)): M.bone('%s%s%d' % (nm, sd, i + 1), 'spine' if i == 0 else '%s%s%d' % (nm, sd, i), P[i] * V(g, 1, 1))
    c = M.part('shell', rough=.34, coat=.85, cav=.6, pf=1.8, pc=.45, pf2=8, pc2=.22, tris=9000, res=.019, dirt=.55, dirtC='#2a1410', dirtY=.35, inside=.03, edge=.35, edgeC='#ffb070', soft=1.1, blood=.2, bloodT=.34, bloodC='#2a3a5a')
    c.noise('warts', 9, .012, geo=False, w=.4); c.noise('fbm', 3.5, .022, geo=True); c.noise('pits', 15, .006); c.noise('bands', 11, .006, ax=(0, 1, .3)); c.noise('fbm', 22, .003); c.col('#b83618', '#4c0e18', [1, 1, 1, 0, 1]); W9 = ('#ecc89a', '#b07848')
    c.ball((0, Y + .02, .02), (1.20, .46, .88), bone='spine', k=.08); c.ball((0, Y + .20, -.06), (.98, .42, .74), bone='spine', k=.14); c.ball((0, Y - .20, .04), (1.00, .32, .74), bone='spine', k=.10, col=W9); c.ball((0, .74, 0), (.66, .22, .52), bone='hips', k=.12, col=W9)
    for i in range(5): c.cut('ring', V(0, Y - .20, .02), .70 - .0 * i, .012, axis=rot(0, 0, 0) @ V(0, 1, 0), sx=1.05, bone='spine', k=.01) if i == 0 else c.cut('limb', V(-.5 + .1 * i, Y - .52 + .012 * i, -.3 + .18 * i), V(.5 - .1 * i, Y - .52 + .012 * i, -.3 + .18 * i), .012, .012, bone='spine', k=.01, col=('#a06a3a', '#7a4a24'))
    with c:
        for i in range(6): # a saw along the edge of him
            a = .30 + i * .24; p0 = V(math.sin(a) * 1.15, Y + .06, math.cos(a) * .84); o = nrm(V(math.sin(a), .12, math.cos(a))); c.limb(p0 - o * .08, p0 + o * (.17 - .012 * i), .085, .006, bone='spine', k=.025, col=('#f0a060', '#8a2a14'))
        # a brow you could land a boat on, and a cheek either side of the mouth
        c.limb(V(.10, Y + .36, .70), V(.62, Y + .30, .62), .12, .09, bone='spine', k=.07); c.ball(V(.44, Y - .04, .76), (.20, .22, .16), bone='spine', k=.07)
        # two legs a side that walk, and one that just stands there
        for nm, P, tip, r in (('tbL', TB, V(2.66, .0, .02), .135), ('tcL', TC, V(2.16, .0, -1.20), .120)):
            bs = ['%s%d' % (nm, i + 1) for i in range(4)]; Q = [V(P[0][0] * .74, P[0][1], P[0][2] * .8)] + P + [tip]
            for i in range(len(Q) - 1):
                b = bs[max(0, min(3, i - 1))]; ra = r * (1.15, 1.25, 1.0, .82, .60)[i]; rb = r * (1.05, .92, .80, .62, .06)[i]; c.limb(Q[i], Q[i + 1], ra, rb, (1, .72), bone=b, k=.03)
                if i: c.ball(Q[i], r * (1.1, 1.22, 1.02, .84, .66)[i], bone=b, k=.03, col=('#e8743a', '#7a1a14'))
        Q = [V(.80, Y - .14, .40), V(1.30, Y + .22, .62), V(1.66, Y - .04, .88), V(1.84, Y - .58, 1.02), V(1.92, .0, 1.08)]
        for i in range(4): c.limb(Q[i], Q[i + 1], .135 - .022 * i, (.115, .095, .070, .006)[i], (1, .72), bone='hips', k=.03); c.ball(Q[i], .135 - .018 * i, bone='hips', k=.03, col=('#e8743a', '#7a1a14'))
    # the claws: the good one is on his left and it is half as big again
    HN = {}
    for sd, g, z in (('L', 1, 1.34), ('R', -1, .98)):
        P = [p * V(g, 1, 1) for p in TA]; Q = [V(P[0][0] * .72, P[0][1] - .02, P[0][2] * .8)] + P; nm = 'ta' + sd
        for i in range(5): b = '%s%d' % (nm, max(1, i)); r = (.20, .175, .165, .17, .18)[i] * (1 + (z - 1) * .5); c.limb(Q[i], Q[i + 1], r, r * (.92 if i < 3 else 1.0), (1, .82), bone=b, k=.035); c.ball(Q[i + 1], r * 1.10, bone='%s%d' % (nm, i + 1), k=.03, col=('#e8743a', '#7a1a14'))
        b = nm + '5'; d = nrm(V(-g * .42, -.06, 1)); u = nrm(V(-g * .10, 1, .05) - d * np.dot(V(-g * .10, 1, .05), d)); x = np.cross(u, d); R9 = np.stack([x, u, d], 1); e = P[-1]; q = z * .36; o = e + d * q * .95; HN[sd] = (o, d, u, x, q, b)
        c.ball(o, V(q * .66, q * .92, q * 1.16), R9, bone=b, k=.06); c.ball(o + d * q * .25 - u * q * .35, V(q * .60, q * .66, q * .95), R9, bone=b, k=.07); c.ball(o + x * g * q * .30 + u * q * .1, V(q * .40, q * .70, q * .90), R9, bone=b, k=.08)
        K = [o + d * q * .75 - u * q * .48, o + d * q * 1.55 - u * q * .62, o + d * q * 2.20 - u * q * .36, o + d * q * 2.62 + u * q * .10]; c.chain(K, [q * .46, q * .38, q * .24, q * .035], (1, .78), bone=b, n=14, k=.04, side=x)
        h = o + d * q * .62 + u * q * .52; M.bone('pin' + sd, b, h); J = [h - d * q * .10, h + d * q * .58 + u * q * .58, h + d * q * 1.34 + u * q * .66, h + d * q * 1.98 + u * q * .30]; c.chain(J, [q * .36, q * .33, q * .22, q * .03], (1, .78), bone='pin' + sd, n=14, k=.03, side=x); c.ball(h, q * .34, bone='pin' + sd, k=.03, col=('#e8743a', '#7a1a14'))
        for i in range(6): t = (i + .7) / 6.6; a = curve(K, 30)[int(t * 29)]; n9 = nrm(u + d * .1); r = q * (.115 - .012 * abs(i - 2)); c.ball(a + n9 * q * (.44 - .30 * t), (r, r * 1.3, r), R9, bone=b, k=.012, kc=.03, col=('#fff0d0', '#c8a070')); a = curve(J, 30)[int(t * 29)]; c.ball(a - n9 * q * (.31 - .22 * t), (r, r * 1.3, r), R9, bone='pin' + sd, k=.012, kc=.03, col=('#fff0d0', '#c8a070'))
        for i in range(5): a = -1.1 + i * .55; c.limb(o + (u * math.cos(a) + x * g * math.sin(a) * .7) * q * .86 - d * q * .2, o + (u * math.cos(a) + x * g * math.sin(a) * .7) * q * 1.18 - d * q * .1, q * .13, q * .02, bone=b, k=.03, col=('#f0a060', '#8a2a14'))
    # the face: a slot for a mouth and everything under it
    f = V(0, Y + .04, .84); c.cut('ball', f + V(0, -.07, .02), (.36, .150, .24), bone='head', k=.04, kc=.06, col=('#5a0e18', '#1a0408'), n=Z5)
    with c: c.ball(f + V(.16, -.26, .04), (.16, .13, .13), bone='jaw', k=.05); c.limb(f + V(.30, -.18, .0), f + V(.10, -.30, .12), .07, .05, bone='jaw', k=.04); c.chain([V(.30, Y + .28, .60), V(.33, Y + .56, .72), V(.36, Y + .80, .82)], [.10, .075, .085], bone='head', n=8, k=.05)
    for a, g in scatter(c, 26, V(-1.2, Y + .1, -.9), V(1.2, Y + .6, .7), 5, lambda a, g: g[1] > .3): r = .035 + .03 * ((abs(a[0]) * 17) % 1); c.limb(a - g * .01, a + g * r * 1.1, r, r * .62, bone='spine', k=.006, kc=.006, col=('#d8ccb4', '#8a7a64'), n=Z5); c.cut('ball', a + g * r * 1.15, r * .42, bone='spine', k=.003, kc=.004, col=('#1a1210',), n=Z5)
    # the ship: her bow, upside down and pointing at the sky behind him
    A = V(0, Y + .46, -.22); B = V(0, Y + 1.46, -2.30); ax = nrm(B - A); Ln = np.linalg.norm(B - A); up = nrm(V(0, 1, 0) - ax * ax[1]); rx = lambda t: 1.06 * (1 - t) ** .62 + .05; ry = lambda t: .74 * (1 - t) ** .70 + .08
    hp = lambda t, a, o=0: A + ax * Ln * t + V(1, 0, 0) * math.sin(a) * (rx(t) + o) + up * math.cos(a) * (ry(t) + o)
    w = M.part('wood', rough=.78, cav=.7, pf=3, pc=.4, pf2=20, pc2=.25, tris=6200, res=.018, inside=.03, dirt=.8, dirtC='#1a1208', dirtY=.2, edge=.35, edgeC='#c8a878'); w.noise('strand', 14, .010, ax=ax); w.noise('cuts', 7, .012); w.noise('fbm', 5, .010, geo=True); w.noise('pits', 18, .006); w.col('#7a5232', '#3a2416', [1, 1, 1, 1, 0])
    N9 = 15
    for i in range(N9): # planks, one over the next
        a = -1.95 + 3.9 * i / (N9 - 1); P = [hp(t, a, .0 + .012 * (i % 2)) for t in (0, .2, .42, .64, .84, .99)]; cl_ = [('#8a5c38', '#42291a'), ('#70492c', '#352014'), ('#7e6244', '#3c2c1e')][(i * 7) % 3]
        for j in range(5): t = (0, .2, .42, .64, .84, .99)[j]; r = (rx(t) + ry(t)) * .5 * 3.9 / N9 * .60; r2 = (rx((.2, .42, .64, .84, .99, 1)[j]) + ry((.2, .42, .64, .84, .99, 1)[j])) * .5 * 3.9 / N9 * .60; o = nrm(P[j] - (A + ax * Ln * t)); w.limb(P[j], P[j + 1], r + .012, r2 + .012, (1, .34), side=o, bone='chest', k=.006, kc=.008, col=cl_)
        l = .16 + .34 * ((i * 5) % 7) / 6; o = nrm(P[0] - A); s_ = (rx(0) + ry(0)) * .5 * 3.9 / N9 * .58; w.box(P[0] - ax * l * .5 + o * .02, (s_ * .92, l * .62, .030), along(-ax + o * (.10 + .1 * (i % 3)), o), rd=.01, taper=.25 if i % 2 else -.1, bone='chest', k=.004, kc=.006, col=cl_)
    w.limb(A + ax * .1, B - ax * .1, .78, .06, (1.1, .78), side=up, bone='chest', k=.02, col=('#2a1a10', '#140c08')); w.chain([hp(.10, 0, .10), hp(.45, 0, .12), hp(.80, 0, .12), B + up * .12, B + ax * .30 + up * .30], [.060, .065, .07, .075, .05], bone='chest', n=14, k=.01, col=('#5a3a22', '#2a180e')) # her keel, along the top
    for a in (-1.35, 1.35): w.chain([hp(t, a, .09) for t in (.0, .3, .6, .9)], [.055, .055, .05, .035], bone='chest', n=10, k=.008, col=('#a07a2a', '#5a3e12'))
    m0 = V(.04, Y + 1.02, -.62); m1 = V(.26, Y + 3.10, -.86); md = nrm(m1 - m0); w.cyl(m0, m1, .095, .065, rd=.01, bone='chest', col=('#8a6a48', '#4a3424')); ya = lerp(m0, m1, .74); yd = nrm(V(1, .10, .05)); w.limb(ya - yd * .92, ya + yd * .98, .035, .035, bone='chest', col=('#8a6a48', '#4a3424')); w.ball(ya, .085, bone='chest', k=.03, col=('#8a6a48', '#4a3424')); w.cyl(lerp(m0, m1, .90), lerp(m0, m1, .965), .17, .21, rd=.01, bone='chest', col=('#70492c', '#352014')); w.cut('cyl', lerp(m0, m1, .925), lerp(m0, m1, 1.0), .15, .19, bone='chest', k=.004)
    for g in (1, -1): w.box(V(g * .70, Y + .80, -.10), (.12, .10, .30), rot(-8, g * 10, 0), rd=.03, bone='chest', k=.01) # what the guns sit on
    # brass and iron: two cannon, an anchor, the tap
    b = M.part('brass', rough=.26, metal=.95, cav=.55, pf=4, pc=.35, tris=4200, res=.012, inside=.02, dirt=.7, dirtC='#1c2a20', edge=.5, edgeC='#ffe8a8'); b.noise('dents', 14, .004); b.noise('cuts', 20, .003); b.col('#c08a2c', '#6a4312', [1, 1, 0, 0, 0])
    for g in (1, -1):
        c0 = V(g * .70, Y + .90, -.42); c1 = V(g * .80, Y + 1.04, .44); d = nrm(c1 - c0); b.cyl(c0, c1, .150, .108, rd=.02, bone='chest', k=.01); b.ball(c0 - d * .02, .150, bone='chest', k=.02); b.ball(c0 - d * .19, .05, bone='chest', k=.03); [b.ring(c0 + d * t, r, .020, axis=d, bone='chest', k=.006) for t, r in ((.06, .150), (.34, .134), (.62, .118), (.85, .112))]; b.cut('cyl', c1 - d * .20, c1 + d * .1, .070, .074, bone='chest', k=.004, col=('#120c0a',), n=Z5)
    o, d, u, x, q, bn = HN['L']; t0 = o + u * q * .30 + x * q * .74 - d * q * .05; b.cyl(t0 - x * .08, t0 + x * .16, .060, .060, rd=.01, bone=bn); b.ring(t0 + x * .05, .068, .018, axis=x, bone=bn); b.limb(t0 + x * .15, t0 + x * .17 - u * .22, .040, .034, bone=bn, k=.02); b.cyl(t0 + x * .17 - u * .22, t0 + x * .17 - u * .27, .046, .050, rd=.006, bone=bn); b.cyl(t0 + x * .10, t0 + x * .10 + u * .16, .022, .022, bone=bn); b.limb(t0 + x * .10 + u * .17 - d * .10, t0 + x * .10 + u * .17 + d * .10, .026, .026, bone=bn) # the seventh tap, done up with rope
    an = V(-1.12, Y + .36, -.66); b.ring(an + V(0, .30, 0), .06, .016, axis=(0, 0, 1), bone='chest', col=('#5a5c62', '#2c2a2e')); b.limb(an + V(0, .25, 0), an - V(0, .34, 0), .034, .038, bone='chest', col=('#5a5c62', '#2c2a2e')); b.limb(an + V(-.16, .17, 0), an + V(.16, .17, 0), .024, .024, bone='chest', col=('#5a5c62', '#2c2a2e'))
    for g in (1, -1): b.chain([an - V(0, .34, 0), an + V(g * .14, -.32, 0), an + V(g * .25, -.18, 0)], [.038, .036, .022], bone='chest', n=8, k=.01, col=('#5a5c62', '#2c2a2e')); b.limb(an + V(g * .19, -.15, 0), an + V(g * .29, -.14, 0), .010, .040, bone='chest', k=.01, col=('#5a5c62', '#2c2a2e'))
    cap(b, V(-.86, Y + .98, -.50), an + V(0, .36, 0), .02, 'chest', n=8, sag=.03, th=.014, link=.05, col=('#5a5c62', '#2c2a2e')); b.ring(V(.43, Y + .70, .84), .055, .013, axis=(.3, 0, 1), bone='head') # an earring, on a crab
    # cloth: what is left of the sail, the hat, the patch
    k = M.part('cloth', rough=.9, cav=.5, pf=3, pc=.35, pf2=26, pc2=.14, tris=4400, res=.014, inside=0, dirt=.7, dirtC='#4a4030', sheen=.35, norags=1); k.noise('folds', 6, .020, geo=True, ax=(1, .1, 0), w=2); k.noise('weave', 90, .003); k.noise('fbm', 8, .006); k.col('#232028', '#121014', [1, 1, 1, 0, 0])
    top = [ya + yd * (-.82 + i * .2714) - V(0, .03, 0) for i in range(7)]; ln = [.52, 1.02, .86, 1.20, 1.04, 1.26, .62]; bot = [p_ + V(.02 * math.sin(i * 2), -l, .12 + .10 * math.sin(i * 1.1)) for i, (p_, l) in enumerate(zip(top, ln))]; mid = [lerp(a, b9, .5) + V(0, 0, .16) for a, b9 in zip(top, bot)]
    for i in range(6):
        for p_, q_ in ((top, mid), (mid, bot)): k.tri(p_[i], p_[i + 1], q_[i], .013, bone='chest', k=.006); k.tri(p_[i + 1], q_[i + 1], q_[i], .013, bone='chest', k=.006)
    k.cut('ball', mid[1] + V(.02, -.12, 0), (.07, .11, .2), bone='chest', k=.006); k.cut('ball', mid[5] + V(-.08, .22, 0), (.05, .08, .2), bone='chest', k=.006); k.decal(skullflag(), mid[3] + V(-.02, .08, .0), rot(4, 2, 5), w=.86, h=.86, d=.30, wear=.3)
    fl = m1 - md * .02; [k.tri(fl, fl - V(0, .30, 0), fl + V(-.56, -.13 - .02 * s_, -.10), .012, bone='chest', col=('#a01420', '#4a0810')) for s_ in (0,)]
    HC = ('#1d2e5c', '#0c142c'); h = V(.0, Y + .90, .36); k.ball(h + V(0, .14, -.02), (.36, .32, .34), bone='head', k=.03, col=HC); Rh = rot(-4)
    for i, yw in enumerate((0, 125, -125)): Rb = Rh @ rot(0, yw, 0); n_ = Rb @ V(0, 0, 1); k.box(h + Rb @ V(0, .09, .40), (.54, .19, .024), Rb @ rot(-24), rd=.02, bone='head', k=.05, col=HC)
    k.ball(h + V(0, -.04, 0), (.55, .05, .53), bone='head', k=.03, col=HC); k.ball(h + V(0, -.12, -.04), (.34, .16, .30), bone='head', k=.05, col=('#17131a', '#0a080c'))
    eR = V(-.37, Y + .93, .88); k.ball(eR + V(0, 0, .035), (.185, .165, .17), bone='head', k=.01, col=('#17131a', '#0a080c')); k.ring(eR + V(0, .02, -.02), .172, .020, axis=nrm(V(.5, .9, .25)), bone='head', k=.006, col=('#17131a', '#0a080c'))
    b.chain([h + Rh @ rot(0, 0, 0) @ V(x_, .09 + .190, .40 + .085) for x_ in (-.53, 0, .53)], [.026, .026, .026], bone='head', n=8); [b.chain([h + Rh @ rot(0, yw, 0) @ V(x_, .09 + .190, .40 + .085) for x_ in (-.53, 0, .53)], [.026, .026, .026], bone='head', n=8) for yw in (125, -125)]
    bo = M.part('bone', rough=.5, cav=.7, tris=900, res=.009, inside=0, dirt=.6, dirtC='#3a2414'); bo.noise('fbm', 14, .004); bo.noise('cuts', 20, .004); skull(bo, h + Rh @ V(0, .13, .465), 1.20, Rh @ rot(-20), jaw='head')
    for i in range(7): a = -1 + i / 3.0; gd = i == 4; bo.limb(f + V(a * .25, .055 - .02 * a * a, .12 - .05 * a * a), f + V(a * .25, -.055 - .03 * (i % 2), .15 - .05 * a * a), .040, .020, (1, .7), bone='head', k=.004, kc=.004, col=('#f0c040', '#a07010') if gd else ('#e8dcb8', '#a08850'), n=Z5)
    for i in range(6): a = -1 + i / 2.5; bo.limb(f + V(a * .22, -.20, .12 - .05 * a * a), f + V(a * .22, -.10 + .02 * (i % 2), .15 - .05 * a * a), .036, .018, (1, .7), bone='jaw', k=.004, kc=.004, col=('#e8dcb8', '#a08850'), n=Z5)
    # the beard is weed; the moustache is his own
    g9 = M.part('weed', rough=.5, coat=.5, cav=.5, pf=4, pc=.5, tris=3000, res=.013, inside=.01, dirt=.3, soft=1); g9.noise('folds', 14, .010, geo=True, ax=(0, 1, 0), w=2); g9.noise('fbm', 18, .004); g9.col('#3a5a2a', '#16260f', [1, 1, 0, 0, 0]); R_ = np.random.RandomState(4)
    for i in range(13): x_ = -.36 + i * .06; z_ = .93 - .5 * x_ * x_; l = .74 - .9 * abs(x_) * .6 + R_.uniform(-.08, .10); s_ = R_.uniform(-.06, .06); g9.chain([V(x_, Y - .22, z_), V(x_ * 1.1 + s_, Y - .22 - l * .4, z_ + .10), V(x_ * 1.25 - s_, Y - .22 - l * .75, z_ + .05), V(x_ * 1.3 + s_, Y - .22 - l, z_ + .10)], [.042, .046, .034, .008], (1, .6), bone='jaw', n=12, k=.006)
    for g in (1, -1): g9.chain([f + V(g * .02, .085, .17), f + V(g * .22, .065, .17), f + V(g * .42, .02, .10), f + V(g * .60, .10, .06), f + V(g * .62, .24, .06), f + V(g * .50, .26, .08)], [.050, .066, .055, .040, .030, .014], bone='head', n=18, k=.015, col=('#1c1614', '#0c0808'))
    for i, (a, yy, z_) in enumerate(((.9, Y + 1.10, -.5), (-.7, Y + 1.25, -.62), (.5, Y + 1.50, -.9))): g9.chain([V(a, yy, z_), V(a * 1.16, yy - .22, z_ + .04), V(a * 1.18, yy - .50, z_ + .02)], [.06, .07, .015], (1, .4), side=(a, 0, 0), bone='chest', n=8, k=.01)
    e = M.part('eyes', rough=.06, coat=1, tris=520, res=.011, inside=0, cav=.15, glow=1.2, glowT=0); e.noise('veins', 9, .006); e.col('#fff0c0', '#e0a050', [1, 0, 0, 0, 0], g=.18); eL = V(.37, Y + .93, .88); e.ball(eL, .165, bone='head'); e.paint('ball', eL + V(-.02, -.01, .155), V(.075, .085, .05), col=('#ff8a10', '#a03a04'), n=Z5, g=.9, kc=.014, bone='head'); e.paint('ball', eL + V(-.02, -.01, .165), V(.022, .060, .04), col=('#050204',), n=Z5, g=0, kc=.008, bone='head')
    c.half(eL + V(0, .02, -.005), V(.190, .185, .185), cut=.02, R=rot(18, 0, -16), bone='head', k=.02)
    rp = M.part('rope', rough=.95, cav=.6, tris=1500, res=.010, inside=0, dirt=.5); rp.noise('strand', 30, .006, ax=(0, 1, 0)); rp.col('#b09a6a', '#6a5430', [1, 0, 0, 0, 0])
    for a, b9 in ((lerp(m0, m1, .88), hp(.30, 1.2, .1)), (lerp(m0, m1, .88), hp(.30, -1.2, .1)), (lerp(m0, m1, .95), B + up * .1), (ya - yd * .88, hp(.10, -1.0, .1)), (ya + yd * .94, hp(.10, 1.0, .1))): rp.chain([a, lerp(a, b9, .5) - V(0, .05, 0), b9], [.014, .014, .014], bone='chest', n=8)
    [rp.ring(t0 + x * (.0 + .035 * i) - x * .03, .084, .018, axis=nrm(x + u * .12 * (-1) ** i), bone=bn) for i in range(3)]
    return M
