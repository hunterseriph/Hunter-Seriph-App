from common import *
def make():
    s = 1.55; M = Model('piegolem'); q = biped(M, s=s, sh=.44, hip=.21, leg=.60, torso=.80, arm=.92, neck=.05, hunch=.7, spread_=38, armb=20, wpn=False); H = q['hips']; CH = q['chest']; HD = q['head']
    c = M.part('crust', rough=.78, cav=.7, pf=2.2, pc=.35, pf2=11, pc2=.3, tris=3800, res=.018, dirt=.35, dirtC='#3a1c08', edge=.35, edgeC='#e8b866', sheen=.1)
    c.noise('fbm', 4, .05, geo=True); c.noise('plates', 6, .018, w=.10); c.noise('warts', 13, .016, w=.35); c.noise('fbm', 34, .008); c.noise('pits', 7, .03, geo=True); c.col('#b9752e', '#7d4517', [1, .8, .8, 1, .35])
    # great slabs of pastry for a body
    f = nrm(V(0, .12, 1)); R = along(f, (0, 1, 0)); C_ = CH + V(0, .02, .06)
    c.cyl(C_ - f * .20, C_ + f * .16, .50, .57, rd=.05, bone='chest', k=.05); c.ball(H + V(0, .16, -.02), V(.40, .36, .33), bone='spine', k=.12); c.ball(H + V(0, -.02, 0), V(.38, .25, .31), bone='hips', k=.1); c.ball(CH + V(0, .22, -.20), V(.50, .34, .30), bone='chest', k=.12)
    for i in range(26): a = 2 * math.pi * i / 26; p = C_ + f * .165 + R @ V(math.cos(a) * .565, 0, math.sin(a) * .565); c.ball(p, V(.068, .05, .05), R @ rot(0, -math.degrees(a), 0), bone='chest', k=.02, n=[.4, .1, .3, 1, 0])
    c.cut('cyl', C_ + f * .10, C_ + f * .4, .47, .50, bone='chest', k=.02, kc=.03, col=('#7a3a12', '#4a1c08'), n=[.4, 0, 0, .5, 0])
    lt = M.part('lattice', rough=.42, coat=.35, cav=.6, pf=5, pc=.35, pf2=16, pc2=.25, tris=1500, res=.011, inside=.03, edge=.3, edgeC='#f0c070'); lt.noise('fbm', 22, .006); lt.noise('pits', 26, .005); lt.noise('warts', 22, .006, w=.3); lt.col('#c98a3c', '#8a4e1a', [1, 1, 1, 0, 0])
    for i in range(-2, 3): # the lattice over the filling
        for ax in (0, 1):
            o = i * .19; l = math.sqrt(max(.01, .50 ** 2 - o * o)); u = rot(0, 0, 0) @ V(1, 0, 0); w = np.cross(f, V(1, 0, 0)); d1 = nrm(u + w * (1 if ax else -1)); d2 = np.cross(f, d1); m = C_ + f * (.135 + (.034 if (i + ax) % 2 else .006)) + d2 * o; bb = np.stack([d1, f, np.cross(d1, f)], 1)
            if ax and i == 1: lt.box(m - d1 * l * .62, V(l * .36, .026, .050), bb, rd=.02, bone='chest', k=.012); continue
            lt.box(m, V(l, .026, .050), bb, rd=.02, bone='chest', k=.012)
    with c:
        A = q['armL']; E = q['foreL']; W = q['handL']; c.limb(A + V(.02, .02, 0), E, .20, .15, bone='armL', k=.06); c.ball(E, .165, bone='foreL', k=.05); c.limb(E, W, .15, .20, bone='foreL', k=.06); c.ball(lerp(E, W, .5) + V(.05, 0, -.03), V(.17, .22, .18), bone='foreL', k=.05)
        G = q['legL']; K = q['shinL']; T = q['footL']; c.limb(G, K, .22, .17, bone='legL', k=.06); c.limb(K, T, .175, .19, bone='shinL', k=.05); c.ball(K + V(0, .02, .06), .15, bone='shinL', k=.04); c.ball(V(T[0], .09, .07), V(.21, .13, .28), bone='footL', k=.06)
        for i in range(12): a = 2 * math.pi * i / 12; c.ball(V(T[0] + math.cos(a) * .20, .05, .07 + math.sin(a) * .27), V(.06, .055, .06), bone='footL', k=.02)
    # a pie for a head, with a face broken in to it
    hf = nrm(V(0, -.12, 1)); hc = HD + V(0, .12, .10); Rh = along(hf, (0, 1, 0)); c.cyl(hc - hf * .14, hc + hf * .10, .19, .275, rd=.03, bone='head', k=.04); c.ball(hc + hf * .10, V(.26, .24, .10), bone='head', k=.03)
    for i in range(18): a = 2 * math.pi * i / 18; c.ball(hc + hf * .10 + Rh @ V(math.cos(a) * .275, 0, math.sin(a) * .275), V(.05, .042, .036), Rh @ rot(0, -math.degrees(a), 0), bone='head', k=.014, n=[.3, .1, .3, 1, 0])
    with c: c.cut('limb', hc + hf * .20 + V(.05, .035, 0), hc + hf * .19 + V(.15, .085, 0), .038, .030, bone='head', k=.02, kc=.02, col=('#3a0a06', '#1c0402'), n=[.4, .4, 0, .4, 0])
    c.cut('chain', [hc + hf * .19 + V(x, y, 0) for x, y in ((-.19, -.03), (-.10, -.085), (0, -.07), (.09, -.10), (.19, -.025))], [.018, .042, .05, .042, .018], bone='head', k=.018, kc=.02, col=('#3a0a06', '#1c0402'), n=[.6, .4, 0, .4, 0])
    j = M.names.index('jaw'); M.pos[j] = tuple(hc + V(0, -.06, -.05))
    # the filling: dark cherries in syrup, running out of every crack
    g = M.part('filling', rough=.16, coat=1, cav=.5, pf=5, pc=.4, tris=2100, res=.015, inside=.06, pc2=.25); g.noise('warts', 9, .045, geo=True, w=.85); g.noise('fbm', 14, .012); g.noise('veins', 9, .01); g.col('#7a0812', '#3a0208', [1, 1, .6, 0, 0])
    g.cyl(C_ + f * .02, C_ + f * .095, .47, .48, rd=.04, bone='chest', k=.03); g.ball(hc + hf * .06, V(.22, .19, .10), bone='head', k=.02)
    drips(M, g, 16, C_ + V(-.4, -.55, .05), C_ + V(.4, -.12, .45), .22, .034, seed=3, bones=['chest'], gap=.09, keep=lambda a, g: g[2] > .3)
    for i in range(7): x = (i - 3) * .052; g.limb(hc + hf * .165 + V(x, -.075, 0), hc + hf * .17 + V(x * 1.02, -.13 - .05 * abs(math.sin(i * 2.3)), 0), .020, .011, bone='head', k=.02)
    with g:
        A = q['armL']; W = q['handL']; fd = q['fd']; g.cyl(W + fd * .20, W + fd * .30, .22, .20, rd=.05, bone='handL', k=.03); g.ball(q['foreL'] + V(.02, .0, .14), V(.09, .10, .04), bone='foreL', k=.02); g.ball(q['shinL'] + V(-.02, -.14, .15), V(.07, .12, .04), bone='shinL', k=.02)
    drips(M, g, 9, q['handL'] + V(-.3, -.5, -.3), q['handL'] + V(.35, .1, .3), .16, .028, seed=5, bones=['handL'], gap=.10); drips(M, g, 9, q['handR'] + V(-.35, -.5, -.3), q['handR'] + V(.3, .1, .3), .16, .028, seed=6, bones=['handR'], gap=.10)
    # baking tins on the fists and shoulders
    t = M.part('tin', rough=.34, metal=.9, cav=.4, tris=2100, res=.012, edge=.5, edgeC='#e0dcd4', dirt=.7, dirtC='#3a1a0c', pf=4, pc=.4, inside=.05); t.noise('dents', 8, .02, geo=True); t.noise('cuts', 14, .006); t.noise('fbm', 30, .003); t.col('#8a8a90', '#54525a', [1, .8, 1, 0, 0])
    with t:
        W = q['handL']; fd = q['fd']; Rf = along(fd); t.cyl(W - fd * .02, W + fd * .26, .20, .285, rd=.012, bone='handL', k=.01); t.cut('cyl', W + fd * .06, W + fd * .5, .195, .30, bone='handL', k=.006); t.ring(W + fd * .262, .287, .020, axis=fd, bone='handL', k=.01)
        for i in range(22): a = 2 * math.pi * i / 22; d = Rf @ V(math.cos(a), 0, math.sin(a)); t.limb(W + fd * .0 + d * .205, W + fd * .25 + d * .282, .013, .017, bone='handL', k=.012)
        A = q['armL']; up = nrm(V(.55, .8, .0)); t.cyl(A - up * .02, A + up * .15, .30, .20, rd=.012, bone='armL', k=.01); t.ring(A - up * .02, .305, .022, axis=up, bone='armL', k=.01)
        for i in range(20): a = 2 * math.pi * i / 20; d = along(up) @ V(math.cos(a), 0, math.sin(a)); t.limb(A - up * .01 + d * .303, A + up * .14 + d * .207, .017, .013, bone='armL', k=.012)
    # carving forks stuck in his back
    for x, y, a, l in ((-.24, .42, -28, .55), (.05, .52, 6, .66), (.30, .38, 30, .5)):
        d = rot(0, 0, -a) @ nrm(V(0, .78, -.62)); b = CH + V(x, y * .55, -.36); t.limb(b, b + d * l * .5, .014, .018, bone='chest', k=.004); w = V(1, 0, 0) - d * d[0]; w = nrm(w); t.box(b + d * l * .54, V(.05, .03, .012), np.stack([w, d, np.cross(w, d)], 1), rd=.01, bone='chest', k=.02)
        for i in (-1, 0, 1): t.limb(b + d * l * .56 + w * i * .044, b + d * l * .92 + w * i * .044, .011, .005, bone='chest', k=.012)
    e = M.part('eyes', rough=.3, glow=3.2, glowT=.05, tris=140, res=.006, inside=0, cav=0, pc2=.1); e.col('#ff9a20', '#ff5a08')
    with e: e.ball(hc + hf * .165 + V(.098, .058, 0), V(.038, .022, .02), rot(0, 0, 26), bone='head')
    return M
