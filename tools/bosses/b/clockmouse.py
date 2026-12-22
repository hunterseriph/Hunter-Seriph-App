from common import *
def make():
    s = 1.7; M = Model('clockmouse'); q = quad(M, s=s, L_=1.05, h=.62, hh=.66, w=.30, neck=.34, nup=.10, tail=6, tl=1.35, tup=.02, back=.10); CH = q['chest']; HD = q['head']; H = q['hips']; SP = q['spine']; N = q['neck']
    M.bone('key', 'spine', SP + V(0, .42, -.02) * s); wz = -.50 * s; M.bones('whL hips %f %f %f' % (.40 * s, .335 * s, wz)); M.bone('gearA', 'chest', V(.285 * s, .80 * s, .02 * s)); M.bone('gearB', 'spine', V(.31 * s, .70 * s, -.21 * s))
    m = M.part('plate', rough=.36, metal=.92, cav=.45, pf=2.2, pc=.4, pf2=20, pc2=.18, tris=4300, res=.015, edge=.55, edgeC='#d6d2cc', dirt=.75, dirtC='#3a1a0a', dirtY=.5, inside=.03); m.noise('dents', 5, .020, geo=True); m.noise('cuts', 12, .005); m.noise('fbm', 40, .002); m.noise('pits', 22, .006); m.noise('bands', 7, .010, geo=True, ax=(0, .1, 1)); m.col('#6c6c74', '#4a4048', [1, 1, 1, .8, 0])
    # a hull of riveted plates
    m.ball(SP + V(0, .02, -.02) * s, V(.33, .33, .56) * s, bone='spine', k=.05, n=[1, 1, 1, .8, 1]); m.ball(H + V(0, .02, .04) * s, V(.31, .31, .34) * s, bone='hips', k=.05, n=[1, 1, 1, .8, 1]); m.ball(CH + V(0, -.03, .06) * s, V(.31, .31, .34) * s, bone='chest', k=.05, n=[1, 1, 1, .8, 1])
    m.cut('ball', V(.34, .74, -.10) * s, V(.13, .19, .29) * s, bone='spine', k=.012, kc=.02, col=('#1a1210', '#2a1408'), n=[.4, .5, .5, 1, 0]) # one side torn open on the works
    for i in range(5): m.limb(CH + V(0, -.05, .24 + i * .055) * s, CH + V(0, -.05, .27 + i * .055) * s, (.215 - .012 * i) * s, (.205 - .012 * i) * s, bone='neck', k=.004)
    f = nrm(V(0, -.20, 1)); up = nrm(V(0, 1, .2)); c = HD + V(0, .05, .04) * s; m.ball(c, V(.185, .175, .20) * s, rot(10), bone='head', k=.03); m.limb(c + f * .08 * s, c + f * .37 * s, .150 * s, .052 * s, side=up, bone='head', k=.02); m.ring(c + f * .10 * s, .150 * s, .014 * s, axis=f, bone='head', k=.006); m.ring(c + f * .24 * s, .100 * s, .012 * s, axis=f, bone='head', k=.006)
    m.cut('limb', c + f * .06 * s - V(0, .12, 0) * s, c + f * .40 * s - V(0, .068, 0) * s, .055 * s, .022 * s, (1.6, 1), side=up, bone='head', k=.006, kc=.012, col=('#1a0c08', '#3a1408'), n=Z5)
    j = c + V(0, -.12, .02) * s; jf = nrm(V(0, -.34, 1)); M.pos[M.names.index('jaw')] = tuple(j); m.limb(j, j + jf * .30 * s, .085 * s, .032 * s, (1.1, .55), side=up, bone='jaw', k=.02); m.ball(j, V(.13, .045, .05) * s, bone='jaw', k=.02)
    with m:
        m.cut('ball', c + V(.115, .045, .125) * s, .056 * s, bone='head', k=.008, kc=.015, col=('#140a08', '#2a0e06'), n=Z5); e = c + V(.13, .13, -.04) * s; d = nrm(V(.62, .85, -.1)); Re = along(d, (.35, -.05, 1)); m.cyl(e + d * .145 * s - Re[:, 2] * .018 * s, e + d * .145 * s + Re[:, 2] * .018 * s, .150 * s, .150 * s, rd=.01, bone='head', k=.02); m.ring(e + d * .145 * s + Re[:, 2] * .012 * s, .145 * s, .018 * s, axis=Re[:, 2], bone='head', k=.006)
        A = q['armL']; E = q['foreL']; W = q['handL']; m.ball(A, V(.115, .14, .14) * s, bone='armL', k=.02); m.box(lerp(A, E, .5), V(.05, .13, .065) * s, along(E - A), rd=.02, bone='armL', k=.01); m.box(lerp(E, W, .45), V(.045, .15, .055) * s, along(W - E), rd=.02, bone='foreL', k=.01); m.ball(V(W[0], .075 * s, W[2] + .03 * s), V(.095, .07, .12) * s, bone='handL', k=.02)
        m.box(V(.30, .47, -.50) * s, V(.055, .10, .18) * s, rot(0, 0, 8), rd=.03, bone='hips', k=.02)
    # brass: joints, rivets, claws, key, wheels
    b = M.part('brass', rough=.28, metal=.95, cav=.5, pf=4, pc=.35, tris=4200, res=.010, edge=.5, edgeC='#ffe9a8', dirt=.65, dirtC='#2c1606', inside=.03, pc2=.15); b.noise('dents', 20, .004); b.noise('cuts', 24, .003); b.col('#c8922c', '#7a4c12', [1, 1, 0, 0, 0])
    with b:
        for P_, bn, r in ((q['armL'], 'armL', .062), (q['foreL'], 'foreL', .070), (q['handL'] + V(0, .01, 0) * s, 'handL', .05)): b.cyl(P_ - V(.075, 0, 0) * s, P_ + V(.085, 0, 0) * s, r * s, r * s, rd=.01, bone=bn); b.gear(P_ + V(.088, 0, 0) * s, .008 * s, r * .55 * s, .012 * s, 6, axis=(1, 0, 0), bone=bn)
        A = q['armL']; E = q['foreL']; W = q['handL']; b.limb(A + V(.03, -.02, -.08) * s, E + V(.03, .03, -.055) * s, .016 * s, .016 * s, bone='armL'); b.limb(A + V(.03, -.02, -.08) * s, lerp(A, E, .5) + V(.03, 0, -.068) * s, .028 * s, .028 * s, bone='armL')
        for i in range(4): x = W[0] + (i - 1.5) * .046 * s; t = V(x, .06 * s, W[2] + .13 * s); b.chain([t, t + V((i - 1.5) * .006, .018, .06) * s, V(x + (i - 1.5) * .01 * s, .004, W[2] + .27 * s)], [.020 * s, .015 * s, .002], bone='handL', n=6, k=.006)
        wc = M.p('whL'); b.ring(wc, .285 * s, .042 * s, axis=(1, 0, 0), bone='whL', k=.01); b.gear(wc, .022 * s, .305 * s, .040 * s, 22, axis=(1, 0, 0), hole=.255 * s, bone='whL', k=.008); b.cyl(wc - V(.06, 0, 0) * s, wc + V(.075, 0, 0) * s, .060 * s, .050 * s, rd=.012, bone='whL', k=.01); b.ball(wc + V(.08, 0, 0) * s, .035 * s, bone='whL', k=.01)
        for i in range(6): a = math.pi * i / 3; b.limb(wc, wc + V(0, math.cos(a), math.sin(a)) * .27 * s, .022 * s, .017 * s, bone='whL', k=.012)
    b.cyl(V(-.42, .335, -.50) * s, V(.42, .335, -.50) * s, .035 * s, .035 * s, bone='hips')
    k0 = M.p('key'); b.cyl(k0 - V(0, .14, 0) * s, k0 + V(0, .20, 0) * s, .034 * s, .034 * s, bone='key', k=.01); b.ring(k0 - V(0, .05, 0) * s, .05 * s, .02 * s, bone='key', k=.01); b.ring(k0 + V(0, .10, 0) * s, .042 * s, .014 * s, bone='key', k=.008)
    for g in (1, -1): b.ring(k0 + V(g * .125, .30, 0) * s, .098 * s, .028 * s, axis=(0, 0, 1), bone='key', k=.03)
    b.ball(k0 + V(0, .22, 0) * s, V(.06, .05, .036) * s, bone='key', k=.03)
    for nm, r, n in (('gearA', .125, 14), ('gearB', .155, 18)): g = M.p(nm); b.gear(g, .018 * s, r * s, .022 * s, n, axis=(1, 0, 0), hole=.03 * s, bone=nm); b.ring(g, r * .72 * s, .010 * s, axis=(1, 0, 0), bone=nm, k=.004); b.cyl(g - V(.05, 0, 0) * s, g + V(.03, 0, 0) * s, .03 * s, .03 * s, bone=nm)
    for i in range(4): b.limb(V(.20, .56 + i * .11, -.33) * s, V(.20, .60 + i * .09, .14) * s, .014 * s, .014 * s, bone='spine') # pipes behind the gears
    c2 = c
    for zc, R_, y0, bn, bone_ in ((-.30, .335, .70, 0, 'spine'), (-.02, .335, .70, 0, 'spine'), (.24, .312, .69, 0, 'chest'), (-.56, .300, .68, 0, 'hips')):
        for i in range(15): a = 2 * math.pi * i / 15; m.ball(V(math.sin(a) * R_ * 1.0, y0 + math.cos(a) * R_, zc) * s, .017 * s, bone=bone_, k=.002, kc=.004, col=('#c8922c', '#7a4c12'), n=Z5, det=False)
    p = M.part('pink', rough=.55, cav=.4, tris=900, res=.011, inside=.01, dirt=.6, dirtC='#2a1010', pc2=.2); p.noise('fbm', 14, .008); p.noise('bands', 30, .010, ax=(0, 0, 1)); p.col('#e0808c', '#9a4450', [1, 0, 0, 0, 0])
    with p: p.ball(e + d * .145 * s + Re[:, 2] * .024 * s, V(.118, .118, .018) * s, Re, bone='head')
    p.ball(c + f * .415 * s, V(.044, .040, .038) * s, bone='head')
    p.chain(q['tail'], [.055 * s, .040 * s, .026 * s, .012 * s], bones=['tail%d' % (i + 1) for i in range(6)], n=30, col=('#c86a72', '#7a343c'), **{}) if 0 else p.chain(q['tail'], [.055 * s, .040 * s, .026 * s, .012 * s], ['tail%d' % (i + 1) for i in range(6)], n=30, col=('#c86a72', '#7a343c')); t9 = q['tail'][-1]; b.ball(t9, V(.05, .05, .09) * s, bone='tail6', k=.01)
    for i in range(6): a = math.pi * i / 3; b.limb(t9, t9 + V(math.cos(a) * .10, math.sin(a) * .10, -.05) * s, .018 * s, .001, bone='tail6', k=.006)
    t = M.part('teeth', rough=.3, metal=.8, tris=600, res=.006, inside=0, dirt=.5, blood=.5, bloodT=.2, bloodF=8); t.col('#c4c4cc', '#7a7a84')
    for g in (1, -1):
        for i in range(6): r = (.045 + .010 * (5 - i)) * s; teeth(t, [c + f * (.12 + .046 * i) * s + V(0, -.078 + .010 * i * .6, 0) * s + V(g * (r + .022 * s), -.02 * s, 0)], .055 * s, .014 * s, V(0, -1, .12), 'head', col=('#c4c4cc', '#7a7a84')); teeth(t, [j + jf * (.09 + .036 * i) * s + V(g * (r + .008 * s), .012 * s, 0)], .050 * s, .012 * s, V(0, 1, .12), 'jaw', col=('#c4c4cc', '#7a7a84'))
        teeth(t, [c + f * .385 * s + V(g * .018, -.040, 0) * s], .11 * s, .015 * s, V(0, -1, -.05), 'head', col=('#e8e0c8', '#a89868'))
    y = M.part('fire', rough=.4, glow=3.6, glowT=.05, tris=420, res=.008, inside=0, cav=0, pc2=.3, pf2=9); y.noise('fbm', 12, .01); y.col('#ff8a18', '#ff3c06', [1, 0, 0, 0, 0])
    with y: y.ball(c + V(.115, .045, .125) * s, .046 * s, bone='head')
    y.ball(V(.08, .74, -.10) * s, V(.10, .13, .22) * s, bone='spine')
    return M
