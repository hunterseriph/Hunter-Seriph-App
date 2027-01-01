from common import *
def make():
    """The Coaster: the whole ride, torn up off its own legs, footings and all, and running on best bitter"""
    s = 1.5; M = Model('coaster'); q = quad(M, s=s, L_=1.34, h=.88, hh=.82, w=.34, neck=.42, nup=.04, tail=6, tl=1.80, tup=.02, back=.05, fw=.40); CH = q['chest']; HD = q['head']; H = q['hips']; SP = q['spine']; N = q['neck']; T = q['tail']; I3 = np.eye(3)
    wf = CH + V(.36, -.16, .02) * s; wb = H + V(.35, -.13, .06) * s; M.bones('wfL chest %f %f %f' % tuple(wf)); M.bones('wbL hips %f %f %f' % tuple(wb))
    r = M.part('paint', rough=.16, metal=.25, coat=1, cav=.5, pf=2, pc=.25, pf2=16, pc2=.12, tris=8600, res=.0165, edge=.35, edgeC='#f0c0a0', dirt=.6, dirtC='#200a08', dirtY=.5, inside=.03, blood=.0); r.noise('dents', 7, .008, geo=True); r.noise('cuts', 12, .005); r.noise('fbm', 30, .002); r.col('#b3101a', '#5a060c', [1, 1, 1, 0, 0]); BK = ('#1a1418', '#0a080a'); CR = ('#f0e2c4', '#b8a684')
    g9 = M.part('gold', rough=.22, metal=.95, cav=.5, pf=4, pc=.3, tris=3600, res=.0115, edge=.5, edgeC='#fff0b8', dirt=.55, dirtC='#2c1606', inside=.015); g9.noise('dents', 20, .003); g9.col('#d09a30', '#7a4c12', [1, 0, 0, 0, 0])
    st = M.part('steel', rough=.24, metal=.95, cav=.5, pf=4, pc=.3, tris=4600, res=.0125, edge=.4, edgeC='#ffffff', dirt=.55, dirtC='#3a1c0c', inside=.015); st.noise('dents', 16, .003); st.noise('cuts', 22, .003); st.col('#b8bcc4', '#686a72', [1, 1, 0, 0, 0])
    le = M.part('seats', rough=.45, coat=.35, cav=.6, tris=2400, res=.015, inside=.02, dirt=.4); le.noise('folds', 9, .008, geo=True, ax=(1, 0, 0), w=2); le.noise('fbm', 24, .003); le.col('#221a1e', '#0e0a0c', [1, 1, 0, 0, 0])
    bl = M.part('bulbs', rough=.3, glow=3.2, glowT=.05, tris=900, res=.012, inside=0, cav=0); bl.col('#ffe08a', '#ffb030')
    def car(c, R, L_, W, Hh, bone, n=2, nose=0):
        P = lambda x, y, z: c + R @ V(x, y, z); r.box(P(0, Hh * .40, 0), (W, Hh * .40, L_ * .5), R, rd=.05 * s, bone=bone, k=.03); r.ball(P(0, Hh * .36, L_ * .46), (W * .96, Hh * .40, L_ * .20), R, bone=bone, k=.05); r.ball(P(0, Hh * .52, -L_ * .46), (W * .92, Hh * .50, L_ * .13), R, bone=bone, k=.05); r.cut('box', P(0, Hh * .86, -.02), (W * .80, Hh * .44, L_ * .38), R, rd=.03 * s, bone=bone, k=.012, kc=.02, col=BK)
        for g in (1, -1):
            r.limb(P(g * W * .96, Hh * .84, -L_ * .44), P(g * W * .98, Hh * .62, L_ * .46), .030 * s, .022 * s, bone=bone, k=.02, col=BK); r.paint('limb', P(g * W, Hh * .40, -L_ * .50), P(g * W, Hh * .26, L_ * .46), .055 * s, .012 * s, col=CR, kc=.008, bone=bone) # a cream stripe down each side
            g9.chain([P(g * W * 1.01, Hh * .58, -L_ * .50), P(g * W * 1.04, Hh * .46, 0), P(g * W * .92, Hh * .48, L_ * .52)], [.012 * s] * 3, bone=bone, n=8); g9.chain([P(g * W * .98, Hh * .10, -L_ * .48), P(g * W * 1.02, Hh * .10, L_ * .40)], [.014 * s] * 2, bone=bone, n=4)
            for i in range(5): bl.ball(P(g * W * 1.03, Hh * .70 - .03 * i * Hh, L_ * (-.38 + .19 * i)), .018 * s, bone=bone)
            for i in range(n // 2 if n > 1 else 1): z = -L_ * .18; le.box(P(g * W * .38, Hh * .92, z), (W * .30, Hh * .44, .036 * s), R @ rot(-10), rd=.03 * s, bone=bone, k=.02); le.ball(P(g * W * .38, Hh * 1.42, z - .03 * s), (W * .24, .065 * s, .045 * s), R, bone=bone, k=.02); le.box(P(g * W * .38, Hh * .50, z + .13 * s), (W * .30, .035 * s, .12 * s), R @ rot(-6), rd=.02 * s, bone=bone, k=.02)
        # the bar that is supposed to hold you in, up and out like a spine
        a = P(-W * .74, Hh * .70, L_ * .10); b = P(W * .74, Hh * .70, L_ * .10); st.chain([a, P(-W * .78, Hh * 1.45, L_ * .02), P(-W * .40, Hh * 1.92, -.02 * s), P(W * .40, Hh * 1.92, -.02 * s), P(W * .78, Hh * 1.45, L_ * .02), b], [.019 * s] * 6, bone=bone, n=20); le.limb(P(-W * .46, Hh * 1.92, -.02 * s), P(W * .46, Hh * 1.92, -.02 * s), .036 * s, .036 * s, bone=bone, k=.01)
        for g in (1, -1): st.ball(P(g * W * .76, Hh * .70, L_ * .10), .036 * s, bone=bone, k=.006)
    car(CH + V(0, -.16, .03) * s, rot(-4), .52 * s, .285 * s, .30 * s, 'chest'); car(H + V(0, -.14, .05) * s, rot(3), .50 * s, .275 * s, .29 * s, 'hips')
    for i, (a, b, k) in enumerate(((1, 2, .86), (3, 4, .76), (5, 6, .66))): c = lerp(T[a], T[b], .1); car(c - V(0, .13, 0) * s * k, rot(2), .46 * s * k, .265 * s * k, .28 * s * k, 'tail%d' % min(6, a + 1))
    # couplings, and what is left of the brakes
    for a, b, bn in ((CH + V(0, -.05, -.26) * s, SP + V(0, -.06, .0) * s, 'spine'), (SP + V(0, -.06, 0) * s, H + V(0, -.05, .34) * s, 'spine'), (T[0] + V(0, -.05, -.06) * s, T[1] + V(0, -.05, .1) * s, 'tail1'), (T[2] + V(0, -.05, .02) * s, T[3] + V(0, -.05, .08) * s, 'tail3'), (T[4] + V(0, -.05, .02) * s, T[5] + V(0, -.05, .06) * s, 'tail5')):
        st.limb(a, b, .050 * s, .050 * s, bone=bn); [st.ring(lerp(a, b, t), .060 * s, .020 * s, axis=nrm(b - a), bone=bn) for t in (.2, .5, .8)]
    # the boiler: a barrel of best, roped over the middle of it, with pipes going everywhere
    w = M.part('keg', rough=.7, cav=.6, tris=1500, res=.014, inside=.02, dirt=.6, dirtC='#1a0e06', edge=.3, edgeC='#c8a070'); w.noise('strand', 14, .006, ax=(1, 0, 0)); w.noise('cuts', 9, .006); w.col('#8a5a32', '#4a2a16', [1, 1, 0, 0, 0]); k0 = SP + V(0, .17, -.01) * s
    w.cyl(k0 - V(.27, 0, 0) * s, k0 + V(0, 0, 0) * s, .165 * s, .205 * s, rd=.02, bone='spine', k=.03); w.cyl(k0, k0 + V(.27, 0, 0) * s, .205 * s, .165 * s, rd=.02, bone='spine', k=.03); [st.ring(k0 + V(x, 0, 0) * s, (.210 - abs(x) * .14) * s, .016 * s, axis=(1, 0, 0), bone='spine') for x in (-.21, -.10, .10, .21)]
    w.decal(text_img('BEEB', 300, 200, fg='#f0c860'), k0 + V(.275, .0, 0) * s, rot(0, 90, 0), w=.24 * s, h=.15 * s, d=.05, wear=.2); w.decal(text_img('BEEB', 300, 200, fg='#f0c860'), k0 - V(.275, .0, 0) * s, rot(0, -90, 0), w=.24 * s, h=.15 * s, d=.05, wear=.2)
    with g9:
        g9.chain([k0 + V(.15, .15, .10) * s, k0 + V(.20, .26, .22) * s, CH + V(.22, .30, -.14) * s, CH + V(.24, .16, -.06) * s], [.026 * s] * 4, bone='spine', n=12); g9.chain([k0 + V(.14, -.10, -.14) * s, k0 + V(.26, -.10, -.26) * s, H + V(.30, .20, .30) * s, H + V(.27, .10, .16) * s], [.024 * s] * 4, bone='spine', n=12)
    g9.cyl(k0 + V(0, .18, 0) * s, k0 + V(0, .30, 0) * s, .045 * s, .045 * s, rd=.006, bone='spine'); g9.cyl(k0 + V(0, .28, 0) * s, k0 + V(0, .40, 0) * s, .060 * s, .085 * s, rd=.006, bone='spine'); g9.limb(k0 + V(-.08, .235, .04) * s, k0 + V(.08, .235, .04) * s, .018 * s, .018 * s, bone='spine')
    f9 = M.part('foam', rough=.5, coat=.4, cav=.4, tris=900, res=.016, inside=.0, glow=.0); f9.noise('warts', 9, .018, geo=True, w=.6); f9.col('#fff6e0', '#e0c890', [1, 0, 0, 0, 0]); R_ = np.random.RandomState(3)
    for i in range(12): a = R_.uniform(0, 6.28); f9.ball(k0 + V(.055 * math.cos(a), .40 + R_.uniform(0, .10), .055 * math.sin(a)) * s, R_.uniform(.03, .06) * s, bone='spine', k=.02)
    for g, z in ((.16, .05), (-.12, -.09)): f9.chain([k0 + V(g, .20, z) * s, k0 + V(g * 1.15, .10, z * 2.4) * s, k0 + V(g * 1.2, -.05, z * 2.9) * s], [.045 * s, .035 * s, .016 * s], bone='spine', n=8, k=.02)
    # the legs: the struts it used to stand on, still bolted to the footings it pulled up
    b = M.part('struts', rough=.5, metal=.4, cav=.6, pf=3, pc=.3, tris=5200, res=.0125, edge=.45, edgeC='#8a3a18', dirt=.8, dirtC='#4a1e0c', dirtY=.4, inside=.01); b.noise('dents', 14, .004); b.noise('cuts', 16, .004); b.noise('pits', 22, .004); b.col('#ece2cc', '#a89a80', [1, 1, 1, 0, 0])
    def truss(a, c, w0, w1, bone, n=4, r_=.020, side=(0, 0, 1)):
        R = along(c - a, side); K = [(1, .6), (-1, .6), (0, -1.1)]; F_ = lambda k, t: lerp(a, c, t) + (R[:, 0] * K[k][0] + R[:, 2] * K[k][1]) * (w0 + (w1 - w0) * t) * s
        for k in range(3): b.limb(F_(k, 0), F_(k, 1), r_ * s, r_ * s, bone=bone, k=.006)
        for i in range(n):
            for k in range(3): b.limb(F_(k, i / n), F_((k + 1) % 3, (i + 1) / n), r_ * .62 * s, r_ * .62 * s, bone=bone, k=.005)
        for t in (0, 1): [b.limb(F_(k, t), F_((k + 1) % 3, t), r_ * .9 * s, r_ * .9 * s, bone=bone, k=.006) for k in range(3)]
    z = M.part('footing', rough=.95, cav=.7, pf=3, pc=.4, tris=2000, res=.018, inside=.02, dirt=.7, dirtC='#3a2a1c', edge=.3, edgeC='#d8d4cc'); z.noise('pits', 9, .016, geo=True); z.noise('fbm', 5, .020, geo=True); z.noise('cuts', 7, .010); z.col('#98948c', '#5e5a54', [1, 1, 1, 0, 0])
    with b, g9, st, z:
        A = q['armL']; E = q['foreL']; W = q['handL']; truss(A + V(0, .05, 0) * s, E, .085, .070, 'armL', 3, .022); truss(E, W + V(0, .02, 0) * s, .072, .055, 'foreL', 3, .020)
        G = q['legL']; K = q['shinL']; J = q['hockL']; F_ = q['footL']; truss(G + V(0, .05, .02) * s, K, .095, .070, 'legL', 3, .022); truss(K, J, .070, .050, 'shinL', 3, .020); truss(J, F_ + V(0, .03, 0) * s, .050, .050, 'hockL', 2, .020)
        for P_, bn, rr in ((A, 'armL', .090), (E, 'foreL', .078), (G, 'legL', .100), (K, 'shinL', .078), (J, 'hockL', .060)): st.cyl(P_ - V(.10, 0, 0) * s, P_ + V(.10, 0, 0) * s, rr * s, rr * s, rd=.01, bone=bn); g9.gear(P_ + V(.115, 0, 0) * s, .010 * s, rr * .60 * s, .014 * s, 6, axis=(1, 0, 0), bone=bn)
        for c, bn, m in ((W, 'handL', 1.1), (F_, 'footL', 1.0)):
            c = V(c[0], .085 * s, c[2] + .03 * s); z.box(c, V(.135, .085, .175) * s * m, rot(0, 6, 0), rd=.03, taper=-.10, bone=bn, k=.02); z.cut('ball', c + V(.12, .07, .14) * s * m, .085 * s, bone=bn, k=.02); z.cut('ball', c + V(-.11, -.02, -.16) * s * m, .070 * s, bone=bn, k=.02); st.box(c + V(0, .092, 0) * s * m, V(.095, .010, .115) * s * m, rd=.006, bone=bn)
            for x, y in ((.07, .085), (-.07, .085), (.07, -.085), (-.07, -.085)): st.cyl(c + V(x, .09, y) * s * m, c + V(x, .128, y) * s * m, .014 * s, .014 * s, rd=.003, bone=bn)
            for i, x in enumerate((-.08, .0, .08)): st.chain([c + V(x, -.01, .16) * s * m, c + V(x * 1.2, .035 - .02 * i, .24) * s * m, c + V(x * 1.5, -.05 + .01 * i, .31) * s * m], [.013 * s, .012 * s, .009 * s], bone=bn, n=7) # torn rebar, for toes
        # wheels: three on a bogie, either side, still looking for a rail
        for bn, c, rr in (('wfL', wf, .105), ('wbL', wb, .105)):
            st.ring(c, rr * s, .026 * s, axis=(1, 0, 0), bone=bn); st.cyl(c - V(.022, 0, 0) * s, c + V(.022, 0, 0) * s, rr * .98 * s, rr * .98 * s, rd=.01, bone=bn); g9.gear(c + V(.030, 0, 0) * s, .012 * s, rr * .52 * s, .02 * s, 8, axis=(1, 0, 0), bone=bn)
            for i in range(5): a = i * 1.2566; st.cut('cyl', c + V(-.05, math.cos(a) * rr * .68, math.sin(a) * rr * .68) * s, c + V(.05, math.cos(a) * rr * .68, math.sin(a) * rr * .68) * s, .020 * s, .020 * s, bone=bn, k=.004)
    # the face: two lamps, a grin made of bumper, and horns that really are horns
    c = HD + V(0, -.02, .10) * s; f = nrm(V(0, -.05, 1)); Rh = rot(3); P = lambda x, y, zz: c + Rh @ V(x, y, zz) * s
    r.ball(P(0, .02, -.10), V(.30, .24, .30) * s, Rh, bone='head', k=.05); r.ball(P(0, .01, .10), V(.285, .215, .34) * s, Rh, bone='head', k=.06); r.limb(N + V(0, -.03, -.06) * s, P(0, .0, -.2), .20 * s, .22 * s, bone='neck', k=.05, col=BK); r.ball(P(0, .15, -.02), V(.10, .11, .36) * s, Rh, bone='head', k=.03, col=BK) # a fin down the middle
    for i in range(4): st.ring(lerp(N + V(0, -.03, -.06) * s, P(0, .0, -.2), i / 3.4), .205 * s, .020 * s, bone='neck', axis=(0, 0, 1))
    grin = [P(-.295, .02, .12), P(-.245, -.075, .28), P(-.125, -.118, .395), P(0, -.128, .428), P(.125, -.118, .395), P(.245, -.075, .28), P(.295, .02, .12)]; r.cut('chain', grin, [.030 * s, .070 * s, .088 * s, .092 * s, .088 * s, .070 * s, .030 * s], bone='head', n=24, k=.014, kc=.03, col=('#3a0408', '#120204'))
    r.paint('ball', P(0, .10, .34), V(.07, .15, .2) * s, Rh, col=CR, kc=.01, bone='head', n=Z5)
    j0 = P(0, -.14, -.02); M.pos[M.names.index('jaw')] = tuple(j0); low = [P(-.285, -.10, .06), P(-.240, -.185, .24), P(-.125, -.228, .365), P(0, -.238, .400), P(.125, -.228, .365), P(.240, -.185, .24), P(.285, -.10, .06)]; st.chain(low, [.036 * s, .050 * s, .056 * s, .058 * s, .056 * s, .050 * s, .036 * s], (1, .8), bone='jaw', n=24, k=.02); r.ball(P(0, -.20, .10), V(.24, .07, .26) * s, Rh, bone='jaw', k=.04, col=BK); st.chain([x + V(0, .165, .008) * s for x in low], [.020 * s] * 7, bone='head', n=24)
    tt = M.part('teeth', rough=.18, metal=.85, cav=.5, tris=1300, res=.0085, inside=0, dirt=.5, blood=.4, bloodT=.25, bloodF=7); tt.col('#e0e2e8', '#8a8c94', [0, 0, 0, 0, 0]); Gu = curve(grin, 27); Gl = curve(low, 27)
    for i in range(2, 25, 2): a = abs(i - 13) / 13; l = (.095 - .035 * a) * (1.25 if i in (8, 18) else 1); u = Gu[i] + V(0, .055, .012) * s; tt.limb(u, u + V(0, -l, .012) * s, .021 * s, .003 * s, bone='head', k=.003); v = Gl[min(i + 1, 26)] + V(0, .035, .0) * s; tt.limb(v, v + V(0, l * .9, .012) * s, .021 * s, .003 * s, bone='jaw', k=.003)
    ey = M.part('lamps', rough=.08, coat=1, glow=2.6, glowT=0, tris=520, res=.011, inside=0, cav=.1); ey.col('#fff2b0', '#ffb020', g=.9)
    with st, ey, r, g9, le:
        e = P(.165, .085, .335); d = nrm(Rh @ V(.22, .06, 1)); st.ring(e, .084 * s, .020 * s, axis=d, bone='head', k=.006); st.cyl(e - d * .10 * s, e, .082 * s, .084 * s, rd=.01, bone='head'); ey.ball(e - d * .012 * s, .070 * s, bone='head'); ey.paint('ball', e + d * .050 * s + V(-.014, -.004, 0) * s, V(.017, .040, .03) * s, col=('#1a0404',), n=Z5, g=0, kc=.006, bone='head'); r.half(e - d * .004 * s, V(.096, .096, .096) * s, cut=.018 * s, R=along(nrm(V(-.66, 1, .24)), (0, 0, 1)), bone='head', k=.01, col=BK) # lids, and it is cross
        h0 = P(.17, .20, .02); g9.chain([h0, h0 + V(.10, .10, .02) * s, h0 + V(.20, .16, .14) * s, h0 + V(.23, .19, .30) * s], [.024 * s, .027 * s, .031 * s, .040 * s], bone='head', n=14, k=.01); e2 = h0 + V(.23, .19, .30) * s; g9.cyl(e2 - V(.0, .006, .03) * s, e2 + V(.012, .012, .10) * s, .040 * s, .088 * s, rd=.008, bone='head', k=.01); g9.cut('cyl', e2 + V(.004, .004, .03) * s, e2 + V(.014, .014, .13) * s, .026 * s, .082 * s, bone='head', k=.004, col=('#3a1a08',), n=Z5); g9.ball(h0, .040 * s, bone='head', k=.01)
        g9.cyl(H + V(.17, -.06, -.16) * s, H + V(.25, .02, -.36) * s, .030 * s, .046 * s, rd=.006, bone='hips'); g9.cut('cyl', H + V(.22, -.01, -.29) * s, H + V(.26, .03, -.40) * s, .030 * s, .040 * s, bone='hips', k=.003, col=('#2a0a04',), n=Z5)
    for i in range(9): x = -.24 + i * .06; bl.ball(P(x, .205 - 1.1 * x * x, .24 - 1.4 * x * x), .016 * s, bone='head')
    r.decal(text_img('THE COASTER', 512, 120, fg='#f6ead0'), CH + V(.29, .02, .03) * s, rot(0, 90, 0), w=.50 * s, h=.115 * s, d=.09, wear=.25); r.decal(text_img('THE COASTER', 512, 120, fg='#f6ead0'), CH + V(-.29, .02, .03) * s, rot(0, -90, 0), w=.50 * s, h=.115 * s, d=.09, wear=.25)
    # a bit of its own track, still hanging off the back like a sting
    t0 = T[6] + V(0, -.06, -.02) * s; t1 = t0 + V(.02, .12, -.34) * s; t2 = t0 + V(.06, .44, -.56) * s; t3 = t0 + V(.02, .74, -.42) * s
    for g in (1, -1): st.chain([t0 + V(g * .085, 0, 0) * s, t1 + V(g * .085, 0, 0) * s, t2 + V(g * .080, 0, 0) * s, t3 + V(g * .065, .05 * (g > 0), 0) * s], [.020 * s, .020 * s, .019 * s, .010 * s], bone='tail6', n=14)
    Tk = curve([t0, t1, t2, t3], 9); [b.limb(Tk[i] + V(-.13, 0, 0) * s, Tk[i] + V(.13, .01 * (-1) ** i, 0) * s, .019 * s, .019 * s, bone='tail6') for i in range(1, 8)]
    return M
