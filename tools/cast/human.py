"""People for the city: one body that every person is made from, dressed and given a face by a few words.
Sizes are twice life (1 is half a metre in the game): feet at y 0, hips 1.32, shoulders 2.13, chin 2.36, crown about 3."""
from common import *
import sculpt as S
from PIL import ImageDraw, ImageFilter
CH = 2.36                                            # the chin
Zf = V(0, 0, 1)
def tone(h, k):
    """a colour lighter (k over 0) or darker"""
    r, g, b = (int(h.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)); f = (lambda c: int(c + (255 - c) * k)) if k > 0 else (lambda c: int(c * (1 + k))); return '#%02x%02x%02x' % (f(r), f(g), f(b))
def blend(a, b, t):
    A = [int(a.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)]; B = [int(b.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)]; return '#%02x%02x%02x' % tuple(int(x + (y - x) * t) for x, y in zip(A, B))
class Human:
    """h = Human('amy', fem=1, skin='#f0c0a0'); h.head(...); h.top(...); h.legs(...); h.build()"""
    def __init__(s, name, fem=0, skin='#e8b592', fat=0., arm=1., sh=None, hip=None, spread=42, hs=1.5, head=1., tex=1024, extra='', **o):
        M = s.M = Model(name, tex=tex, q=80, mq=64, sc=.5, **o); s.fem = fem; s.skin = skin; s.fat = fat; s.armk = arm; s.hs = hs; s.hk = head
        s.sh = sh or (.325 if fem else .38); s.hip = hip or (.19 if fem else .18); b = lambda n, p, x, y, z: M.bone(n, p, (x, y, z))
        b('hips', None, 0, 1.32, 0); b('spine', 'hips', 0, 1.50, -.01); b('chest', 'spine', 0, 1.80, -.02); b('neck', 'chest', 0, 2.24, -.04); b('head', 'neck', 0, CH, -.02)
        s.f = {}; q = s.q = {'s': 1.}; a = math.radians(spread); s.ad = d = V(math.sin(a), -math.cos(a), 0); s.spread = spread
        q['armL'] = V(s.sh, 2.134, -.01); q['foreL'] = q['armL'] + d * .50; q['handL'] = q['foreL'] + d * .46; q['fd'] = d; q['legL'] = V(s.hip, 1.28, 0); q['shinL'] = V(s.hip, .62, .0); q['footL'] = V(s.hip, .13, -.03); q['toeL'] = V(s.hip, .045, .13)
        s.head_bones(); H = q['handL']
        M.bones('\n'.join('%s %s %f %f %f' % (n, p, *c) for n, p, c in (('delL', 'chest', q['armL']), ('armL', 'chest', q['armL']), ('foreL', 'armL', q['foreL']), ('handL', 'foreL', H), ('fingL', 'handL', H + d * .118 * hs + V(0, 0, 0)), ('tipL', 'fingL', H + d * .160 * hs), ('thumbL', 'handL', H + d * .035 * hs + Zf * .036 * hs), ('legL', 'hips', q['legL']), ('shinL', 'legL', q['shinL']), ('footL', 'shinL', q['footL']), ('toeL', 'footL', q['toeL']))))
        for n in list(q):
            if n.endswith('L'): q[n[:-1] + 'R'] = q[n] * V(-1, 1, 1)
        q['hips'] = V(0, 1.32, 0); q['spine'] = V(0, 1.5, -.01); q['chest'] = V(0, 1.8, -.02); q['neck'] = V(0, 2.24, -.04); q['head'] = V(0, CH, -.02)
    def head_bones(s):
        """where the eyes and the jaw are: asked for before the face is made, so faces can move them"""
        M = s.M; k = s.hk; s.eye = V(.098 * k, CH + .285 * k, .128 * k); s.er = .068 * k; M.bone('jaw', 'head', (0, CH + .19 * k, .0)); e = s.eye
        for n in ('eyeL', 'lidL', 'browL'): c = e if n != 'browL' else e + V(0, .10, .05) * k; M.bone(n, 'head', c); M.bone(M.other_(n), 'head', c * V(-1, 1, 1))
    def P(s, x, y, z): return V(x * s.hk, CH + y * s.hk, z * s.hk)
    def eyes_at(s, x=.098, y=.285, z=.128, r=.068):
        M = s.M; k = s.hk; s.eye = e = V(x * k, CH + y * k, z * k); s.er = r * k
        for n in ('eyeL', 'lidL', 'browL'): c = e if n != 'browL' else e + V(0, .10, .05) * k; M.pos[M.names.index(n)] = tuple(c); M.pos[M.names.index(M.other_(n))] = tuple(c * V(-1, 1, 1))
    # ---------------------------------------------------------------- the face
    def on(s, p, x, y, z0=.6, d=V(0, 0, -1)):
        """the point of the part in front of (x, y), and which way it faces"""
        return hit(p, s.P(x, y, 0) * V(1, 1, 0) + V(0, 0, z0), d)
    def face(s, w=1., long=1., jaw=1., chin=1., cheek=1., brow=None, nose=(1., 1., 0.), nosew=1., lips=(1., 1.), lipc=None, smile=.5, mouthw=1., eye=(.098, .285, .068), op=(32, 27), roll=4., iris='#4a7ab0', white='#f4f0ea', lash=.0, lashc='#1a1010', shadow=None, blush=.35, ear=1., age=0., stub=None, freck=0, neck=1., pores=0., neckc=None, bags=0., irisr=.60, elf=0, lidc=None):
        """a whole head without its hair. Everything is a number round 1 or a colour."""
        s.eyes_at(eye[0], eye[1], .128 - (.002 if s.fem else 0), eye[2]); M = s.M; k = s.hk; sk = s.skin; fem = s.fem; P = s.P; brow = (.12 if fem else .55) if brow is None else brow; lipc = lipc or blend(sk, '#b03a3a', .42 if fem else .24); s.fp = dict(op=op, roll=roll)
        p = s.face_ = M.part('face', kind='skin', wv='grain', rough=.52, coat=.06, tris=5600, res=.0058, scale=2.1, k=.035, kc=.03, bone='head', pf=3.2, pc=.5, pf2=26, pc2=.035, cav=.05, twin=True, sig=.022, slot=1, sheen=.10); red = blend(sk, '#c03a2a', .20); p.col(sk, blend(sk, '#c86a4a', .08), [1, 0, 0])
        if pores: p.noise('fbm', 30, .0004 * pores)
        # the skull and the mask of the face
        p.ball(P(0, .358, -.040), (.216 * w * k, .234 * k * long, .250 * k)); p.ball(P(0, .235, .040), (.180 * w * k, .205 * k * long, .160 * k), k=.07); p.ball(P(0, .41, .065), (.165 * w * k, .145 * k, .150 * k), k=.07)
        with p:
            p.ball(P(.104 * w, .190, .088), V(.062 * cheek, .056 * cheek, .064 * cheek) * k, k=.12); p.chain([P(.128 * w * (.6 + .4 * jaw), .195, -.02), P(.092 * w * jaw, .088, .045), P(.030 * jaw, .040, .118)], [.048 * k, .046 * k, .042 * k], bones=['jaw'], n=9, k=.075); p.limb(P(.03, .352, .205), P(.150 * w, .345, .150), .026 * k * (.35 + .8 * brow), .025 * k * (.35 + .8 * brow), k=.055)
        p.ball(P(0, .040 - .010 * (chin - 1), .142 + .014 * (chin - 1)), V(.046 * chin, .036 * chin, .042) * k, bone='jaw', k=.05); p.ball(P(0, .112, .122), V(.078, .056, .062) * k, k=.07)
        s.nk_ = neck; s.fw = w; s.fe = (ear, elf); s.neck_(p)
        # eyes: hollows, lids, the opening
        E = s.eye; r = s.er; rl = r * 1.145; Rz = rot(0, 0, roll); Ru = Rz @ rot(-op[0], 0, 0); Rd = Rz @ rot(180 + op[1], 0, 0); s.Ru = Ru; s.Rd = Rd; lc = lidc or blend(sk, '#a0503a', .16)
        with p:
            p.cut('ball', E + V(.010 if fem else .004, -.004 if fem else .002, .102 if fem else .080) * k, V(.074, .046 if fem else .050, .052) * k, k=.07, kc=.03, col=blend(sk, '#9a4a38', .10)); p.cut('ball', E + V(0, 0, .05), V(r * .92, r * .80, .09), k=.012, kc=.01)
            p.half(E, (rl, rl, rl), 0, Ru, bone='lidL', k=.014, kc=.02, col=(lc, shadow or lc)); p.half(E, (rl * .99, rl * .99, rl * .99), 0, Rd, bone='head', k=.022, kc=.02, col=lc)
            if shadow: p.paint('ball', E + V(.01, .050, .035) * k, V(.075, .036, .06) * k, col=shadow, w=.75, kc=.018)
            if bags: p.paint('ball', E + V(0, -.062, .05) * k, V(.05, .014, .03) * k, col=blend(sk, '#6a3a5a', .5), w=bags, kc=.015)
            p.cut('ball', E, r * 1.012, k=.002, kc=.003, col=blend(sk, '#7a2a20', .4))
        # the nose
        nl, nn, tip = nose; ny = .188 - .022 * (nl - 1); nz = .252 + .030 * (nn - 1); p.chain([P(0, .325, .182), P(0, .262, .218 + .012 * (nn - 1)), P(0, ny + .012, nz)], [.015 * k * nosew ** .7, .016 * k * nosew ** .7, .025 * k * nosew ** .5], n=7, k=.030); p.ball(P(0, ny + tip * .012, nz + .006), V(.032 * nosew, .029, .030) * k, k=.022, col=(blend(sk, red, .5), red), kc=.03)
        with p: p.ball(P(.031 * nosew, ny - .006, nz - .026), V(.021 * nosew, .019, .024) * k, k=.018, col=red, kc=.02); p.cut('limb', P(.013 * nosew, ny - .030, nz - .002), P(.020 * nosew, ny - .018, nz - .018), .0058 * k, .0068 * k, k=.008, kc=.004, col=blend(sk, '#4a1814', .7))
        # the mouth: made a little open; the game shuts it and opens it to talk
        fu, fl = lips; mw = .070 * mouthw; my = .102; dy = .018 * smile; sf = lambda x, y: s.on(p, x, y)[0][2] / k; z0, z1, z2 = sf(0, my), sf(mw * .72, my), sf(mw * 1.06, my + dy); lz = z0; s.mouth = P(0, my, lz); up = [P(0, my + .0110, z0 + .001), P(.018, my + .0150, z0 + .000), P(mw * .72, my + .009 + dy * .35, z1 - .001), P(mw * 1.06, my + .003 + dy, z2 - .003)]; lo = [P(0, my - .0165, z0 - .004), P(.024, my - .0160, z0 - .004), P(mw * .74, my - .009 + dy * .45, z1 - .004), P(mw * 1.04, my + .000 + dy, z2 - .004)]
        with p:
            p.chain(up, [.0095 * fu * k, .0105 * fu * k, .0085 * fu * k, .0040 * k], n=8, bones=['head'], soft=.3, k=.012, kc=.008, col=(lipc, tone(lipc, -.12))); p.chain(lo, [.0125 * fl * k, .0125 * fl * k, .0095 * fl * k, .0040 * k], n=8, bones=['jaw'], soft=.3, k=.012, kc=.008, col=(tone(lipc, .10), lipc)); p.ball(P(mw * 1.16, my + .003 + dy, z2 - .020), .009 * k, k=.035, col=sk)
            if age > .3: p.cut('limb', P(mw * 1.32, my + .045, sf(mw * 1.32, my + .045) + .002), P(mw * 1.42, my - .005, sf(mw * 1.42, my - .005) + .003), .004, .003, k=.02, kc=.01, col=blend(sk, red, .4))
        p.cut('chain', [P(-mw * .98, my + .0015 + dy, z2 + .003), P(-mw * .6, my + .0005 + dy * .4, z1 + .006), P(0, my - .0015, z0 + .008), P(mw * .6, my + .0005 + dy * .4, z1 + .006), P(mw * .98, my + .0015 + dy, z2 + .003)], [.0050 * k, .0064 * k, .0068 * k, .0064 * k, .0050 * k], n=17, k=.006, kc=.004, col='#4a0f12'); p.cut('ball', P(0, my - .003, lz - .045), V(mw * .90, .020, .046) * k, k=.010, kc=.006, col=('#3a080c', '#240406'))
        # ears
        if ear:
            with p:
                A = P(.212 * w, .262, -.028); R_ = rot(0, 62, 0) @ np.eye(3); u = V(math.sin(math.radians(24)), 0, -math.cos(math.radians(24))); v_ = V(0, 1, .0); e_ = ear * k; Q = lambda a, b, c=0: A + (u * a + v_ * b + np.cross(u, v_) * c) * e_
                p.ball(Q(.028, .006, -.004), V(.034, .052, .009) * e_, np.stack([u, v_, np.cross(u, v_)], 1), k=.012, col=blend(sk, red, .4)); C_ = [Q(.002, .030, .004), Q(.014, .058 + elf * .02, .006), Q(.042 + elf * .02, .064 + elf * .07, .008), Q(.060, .036, .010), Q(.056, .004, .010), Q(.038, -.030, .008), Q(.018, -.050, .004)]
                p.chain(C_, [.0085 * e_, .0100 * e_, .0105 * e_, .0105 * e_, .0100 * e_, .0095 * e_, .0125 * e_], n=16, k=.006, col=(blend(sk, red, .35), red)); p.chain([Q(.040, .034, .006), Q(.036, .010, .008), Q(.024, -.016, .007)], [.006 * e_, .007 * e_, .006 * e_], n=6, k=.008); p.cut('ball', Q(.018, .002, .012), V(.014, .022, .014) * e_, np.stack([u, v_, np.cross(u, v_)], 1), k=.008, kc=.01, col=blend(sk, '#8a2a20', .5)); p.ball(Q(.002, -.004, .010), .009 * e_, k=.008)
        # paint: blush, a redder nose, stubble, freckles, the marks of the years
        with p:
            if blush: p.paint('ball', P(.122 * w, .190, .165), V(.045, .038, .05) * k, col=blend(sk, '#e0483a', .55), w=blush, kc=.045)
        if stub: p.paint('ball', P(0, .065, .10), V(.165 * jaw, .085, .15) * k, col=blend(sk, stub, .55), w=.75, kc=.05); p.paint('ball', P(0, .150, .215), V(.055, .020, .05) * k, col=blend(sk, stub, .5), w=.6, kc=.02)
        if age: s.age_(p, age)
        if freck: s.freckles(p, freck)
        s.eyeballs(iris, white, irisr); s.lashes(lash, lashc); s.teeth_(mw, lz); return p
    def neck_(s, p):
        """the neck. A bare chest is given the very same one, so the head and the chest meet along it without a line"""
        P = s.P; k = s.hk; n = s.nk_ * k ** .3; p.limb(P(0, -.20, -.035), P(0, .13, -.045), (.088 if s.fem else .108) * n, (.080 if s.fem else .104) * n, (1, .96), bone='neck', k=.05)
        if not s.fem: p.limb(P(0, -.02, .058), P(0, -.05, .056), .022, .018, bone='neck', k=.03)
        with p: p.limb(P(.045, -.17, .045), P(.115, .10, -.05), .020, .024, bone='neck', k=.035)
    def fleshed(s, p):
        """the skin of the face for another part (before anything is added to it)"""
        if hasattr(s, 'nk_'): p.o.update(rough=.52, coat=.06, pf=3.2, pc=.5, pf2=26, pc2=.035, cav=.05, sheen=.10); p.col(s.skin, blend(s.skin, '#c86a4a', .08), [1, 0, 0])
        return p
    def necked(s, p, k=.05):
        """and its neck, or a stump of one for a head that has none"""
        if hasattr(s, 'nk_'): s.neck_(p); p.o['neck'] = s.face_.name
        else: p.limb(V(0, 2.18, -.045), V(0, 2.36, -.055), .084 if s.fem else .106, .082 if s.fem else .104, bone='neck', k=k)
        return p
    def age_(s, p, a):
        P = s.P; k = s.hk; d = blend(s.skin, '#6a2a1a', .35); p.det = True; o = dict(k=.010, kc=.008, col=d)
        with p:
            p.cut('chain', [P(.045, .192, .24), P(.078, .150, .218), P(.092, .108, .185)], [.002, .0045 * a, .002], n=9, **o)
            for i, y in enumerate((.425, .455, .485)): p.cut('chain', [P(0, y, .30), P(.06, y + .006, .26), P(.115, y - .004, .19)], [.003 * a, .0032 * a, .001], n=9, **o)
            for i in range(3): e = s.eye + V(.076, -.004 + (i - 1) * .016, .030) * k; p.cut('limb', e, e + V(.034, (i - 1) * .016, -.030) * k, .0028 * a, .001, **o)
            p.cut('chain', [s.eye + V(-.045, -.060, .062) * k, s.eye + V(.005, -.072, .070) * k, s.eye + V(.055, -.052, .050) * k], [.001, .0035 * a, .001], n=9, **o)
        p.det = False
    def freckles(s, p, n, seed=5):
        R = np.random.RandomState(seed); p.det = True
        for i in range(n):
            x = abs(R.normal(0, .09)) + .01; y = .205 + R.normal(0, .022); q, g = s.on(p, x, y)
            if q is not None: p.paint('ball', q, R.uniform(.0030, .0055), col=blend(s.skin, '#8a4420', .6), w=.7, kc=.003)
        p.det = False
    def eyeballs(s, iris, white, ir=.60):
        E = s.eye; r = s.er; p = s.M.part('eyes', kind='eye', rough=.10, coat=1., tris=700, res=.008, scale=3.4, bone='eyeL', twin=True, cav=0, pc2=0, pc=.2, inside=0, lod=.6, solo=False, slot=0); p.col(white, tone(white, -.02)); p.ball(E, r); toe = V(math.sin(math.radians(3)) * -1, 0, math.cos(math.radians(3)))
        p.paint('ball', E + V(.0, r * .95, r * .55), r * .55, col=tone(white, -.45), w=.55, kc=r * .5); p.ball(E + toe * r * .40, r * .655, k=.01, kc=.0001)
        F0 = E + toe * r; a = r * 2 * math.sin(math.asin(min(.99, ir)) / 2); p.paint('ball', F0, a, col=tone(iris, -.72), kc=.004 * r / .068); p.paint('ball', F0, a * .84, col=tone(iris, .12), kc=.010 * r / .068); p.paint('ball', F0 + V(0, .4 * a, 0), a * .75, col=tone(iris, -.35), w=.5, kc=.02); p.paint('ball', F0, a * .40, col='#050406', kc=.003); s.iris_(p, E, r, toe, iris, ir); return p
    def iris_(s, p, E, r, toe, col, ir=.60): p.decal(iris_img(col), E + toe * r * .8, along_z(toe), r * 2 * ir, r * 2 * ir, r, wear=0)
    def lashes(s, amt, col):
        """a dark line on the edge of the lid, and long lashes when asked for"""
        E = s.eye; r = s.er; p = s.M.part('lash', kind='plain', rough=.6, tris=460 if amt > .3 else 200, res=.0050, scale=1.2, bone='lidL', twin=True, cav=0, pc2=0, inside=0, solo=True, lod=.5, slot=0, norags=False); p.col(col); R_ = s.Ru; rl = r * 1.165; Q = lambda f, y=0, q=rl: E + R_ @ V(math.cos(f) * q, y, math.sin(f) * q); n = 13; F_ = [math.radians(10 + 160 * i / (n - 1)) for i in range(n)]; w = [.0032 + (.0040 * min(1, amt * 1.4) + .0012) * (1 - i / (n - 1)) ** .8 for i in range(n)]
        for i in range(n - 1): p.limb(Q(F_[i], -.001), Q(F_[i + 1], -.001), w[i], w[i + 1], k=.002)
        if amt > .3:
            for j in range(7): f = math.radians(9 + j * 13); a = Q(f); d = nrm(R_ @ V(math.cos(f) * 1.1, .30 + .10 * j / 6, math.sin(f))); l = (.036 - .0030 * j) * (.55 + .6 * amt); u = R_ @ V(0, 1, 0); m = a + d * l * .55; e = m + (d * .55 + u * .85) * l * .5; p.limb(a, m, .0040, .0030, k=.003); p.limb(m, e, .0030, .0007, k=.002)
        return p
    def teeth_(s, mw, lz):
        P = s.P; k = s.hk; p = s.M.part('teeth', kind='plain', rough=.25, coat=.5, tris=150, res=.0065, scale=.8, bone='head', twin=True, inside=0, cav=.1, solo=True, lod=.3, slot=0); p.col('#efe8da', '#e2d8c4'); z = lz - .017
        R_ = lambda x: P(x, .1130 + x * x * .6, z - x * x * 5.5); p.chain([R_(-.055), R_(-.028), R_(0), R_(.028), R_(.055)], [.0085 * k, .0105 * k, .0110 * k, .0105 * k, .0085 * k], flat=(1., .55), n=9, k=.004); p.det = True
        for x in (0, .0165, .033, .048): p.cut('limb', R_(x) + V(0, .02, .006), R_(x) + V(0, -.02, .006), .0011, .0011, k=.003, kc=.002, col='#b8a890')
        p.det = False
        t = s.M.part('tongue', kind='skin', rough=.35, coat=.4, tris=80, res=.010, scale=.5, bone='jaw', twin=True, inside=0, solo=True, lod=.2, slot=0); t.col('#b8484e', '#9a3038'); t.ball(P(0, .078, lz - .058), V(.036, .010, .048) * k); return p
    def brows(s, col='#3a2418', w=1., arch=.5, ang=0., y=0., long=1., f=None, up=0.):
        """eyebrows: thick or thin, arched, angry (ang over 0) or worried"""
        p = s.M.part('brows', kind='hair', rough=.6, tris=420, res=.0052, scale=1.6, bone='browL', twin=True, inside=0, cav=.5, solo=True, lod=.5, slot=2, sheen=.2); p.col(col, tone(col, .12), [1, 0, 0]); p.noise('lock', 1, .0016); F_ = f or s.face_; xs = [.040, .078, .125, .168 * (.9 + .1 * long)]; ys = [.378 - .016 * ang, .388 + .004 * arch - .006 * ang, .395 + .012 * arch + .006 * ang, .372 + .016 * ang]; pts = []; nr = []
        for a, b in zip(xs, ys): q, g = s.on(F_, a, b + y); pts.append(q + g * .004); nr.append(g)
        g = nrm(sum(nr)); rs = [.0095 * w, .0130 * w, .0105 * w, .0030]
        p.lock(pts, rs, up=lambda m: g, flat=(1., .62), n=14, lines=2.6, k=.003)
        return p
    # ---------------------------------------------------------------- hands
    def hands(s, col=None, glove=None, r=.0215, curl=.55, nails=None, slot=1, **o):
        """both hands, made once: a palm, four fingers and a thumb, hanging easy; the game closes them round things"""
        sk = col or s.skin; M = s.M; h = s.hs; f = s.ad; W = s.q['handL']; z = Zf; out = nrm(np.cross(z, f)); out = out if out[0] > 0 else -out; g = glove; p = s.hand_ = M.part('hands', **{**dict(kind='leather' if g else 'skin', wv='grain', rough=.5 if g else .52, coat=.05, tris=1300, res=.0085, scale=1.15, k=.018, kc=.02, bone='handL', twin=True, cav=.10, pc=.5, pf=4, pc2=.03, sig=.016, slot=slot, sheen=.08), **o}); red = blend(sk, '#c03a2a', .22); p.col(g or sk, (tone(g, -.06) if g else blend(sk, red, .4))); q = lambda a, b, c: W + (f * a + z * b + out * c) * h
        p.limb(q(-.045, 0, 0), q(.03, 0, 0), .0295 * h, .034 * h, (1, .78), side=out, k=.02); p.box(q(.072, -.001, .001), (.040 * h, .048 * h, .0165 * h), np.stack([z, f, np.cross(z, f)], 1), rd=.0155 * h, k=.022); p.ball(q(.055, .030, -.008), V(.016, .030, .016) * h, along(nrm(f + z * .25), out), k=.02); p.ball(q(.075, -.026, -.007), V(.014, .034, .014) * h, along(f, out), k=.018)
        for i in range(4):
            zz = .0345 - .0228 * i; l = (.076, .084, .078, .062)[i]; sp = (1.5 - i) * .010; a = q(.114 - (.004 if i in (0, 3) else 0), zz, .001); c1 = curl * .30; c2 = curl * .85; d1 = nrm(f * math.cos(c1) - out * math.sin(c1) + z * sp * 6); d2 = nrm(f * math.cos(c1 + c2) - out * math.sin(c1 + c2) + z * sp * 3); d3 = nrm(f * math.cos(c1 + c2 * 1.7) - out * math.sin(c1 + c2 * 1.7)); b1 = a + d1 * l * .46 * h; b2 = b1 + d2 * l * .32 * h; b3 = b2 + d3 * l * .24 * h; rr = r * (1.02, 1.05, 1.0, .90)[i] * h * .5 * 1.12
            p.limb(a - d1 * .015 * h, b1, rr * 1.08, rr, bone='fingL', k=.010); p.limb(b1, b2, rr, rr * .94, bone='tipL', k=.007); p.limb(b2, b3, rr * .94, rr * .84, bone='tipL', k=.006); p.ball(b1 + out * .002 * h, rr * 1.06, bone='fingL', k=.006)
            if not g: n_ = nrm(np.cross(np.cross(d3, out), d3)); p.ball(b3 + n_ * rr * .55 + d3 * rr * .15, V(rr * .62, rr * .75, rr * .30), np.stack([np.cross(d3, n_), d3, n_], 1), bone='tipL', k=.003, kc=.003, col=nails or blend(sk, '#ffd8c8', .55))
        a = q(.030, .030, -.004); d1 = nrm(f * .62 + z * .72 - out * .20); b1 = a + d1 * .046 * h; d2 = nrm(f * .92 + z * .32 - out * .22); b2 = b1 + d2 * .036 * h; rr = r * h * .5 * 1.32; p.limb(a, b1, rr * 1.12, rr, bone='thumbL', k=.014); p.limb(b1, b2, rr, rr * .82, bone='thumbL', k=.007)
        if not g: n_ = nrm(z * .8 - f * .4 + out * .35); p.ball(b2 + n_ * rr * .5, V(rr * .62, rr * .8, rr * .32), np.stack([np.cross(d2, n_), d2, n_], 1), bone='thumbL', k=.003, kc=.003, col=nails or blend(sk, '#ffd8c8', .55))
        s.wrist = q(-.045, 0, 0); return p
    def arms(s, frm=0., to=1., r=1., into=None, **o):
        """bare arms, from (0 the shoulder) to (1 the wrist), in the same piece as the hands' skin"""
        q = s.q; A = q['armL']; E = q['foreL']; W = q['handL']; d = s.ad; m = r * s.armk; p = into or s.M.part('arms', **{**dict(kind='skin', wv='grain', rough=.52, coat=.05, tris=900, res=.012, k=.03, twin=True, cav=.05, pc=.5, pf=4, pc2=.03, slot=1, sig=.05, sheen=.08, scale=.95), **o}); sk = s.skin; S0 = lambda t: A + d * .96 * t; F_ = s.fem; mk = p.mir
        if into: p.o['tris'] += 700; p.mir = True
        else: p.col(sk, blend(sk, '#c86a4a', .10))
        if frm < .5: p.limb(S0(max(frm, 0) - .04), E, (.074 if F_ else .084) * m, (.060 if F_ else .068) * m, bone='armL')
        if frm < .3 and not F_: p.ball(lerp(A, E, .5) + Zf * .014, V(.058, .13, .058) * m, along(d), bone='armL', k=.03)
        p.limb(E if frm < .5 else S0(frm), W, (.060 if F_ else .068) * m, (.043 if F_ else .050) * m, bone='foreL', k=.03); p.ball(lerp(E, W, .28) + V(.006, 0, .008), V(.056 if F_ else .066, .14, .054 if F_ else .062) * m, along(d), bone='foreL', k=.03); p.ball(E - Zf * .030, .036 * m, bone='foreL', k=.03); p.mir = mk
        return p
    # ---------------------------------------------------------------- other sizes
    def fit(s, sc=.5, thick=1., **D):
        """stretch the finished person on to other bones: D as the game's old rigs give them (metres), sc how much of life size"""
        D = {**dict(neck=.05, hand=.055), **D}; s.D = D; M = s.M; M.o['sc'] = sc; k = 1 / sc; hy = (D['lu'] + D['ll']) * k; t0 = hy + .02 * k; new = {}; ix = {n: i for i, n in enumerate(M.names)}; old = {n: V(M.pos[i]) for n, i in ix.items()}; ho = 1.32; to = 1.36; kt = (D['tor'] * k) / .90; hd = t0 + (D['tor'] + D['neck']) * k; ya = lambda y: t0 + (y - to) * kt if y > to else hy + (y - ho); d = s.ad; shy = t0 + D['tor'] * .86 * k; A = V(D['shW'] * k, shy, -.01); E = A + d * D['au'] * k; W = E + d * D['al'] * k; ku = D['au'] * k / .50; kf = D['al'] * k / .46; kl = D['lu'] * k / .66; ks = (hy - .02 * k - D['lu'] * k) / .62; hx = D['hipW'] * k
        def one(n): # where a bone goes, which way it is stretched and how much
            q = old[n]; b = n[:-1] + 'L' if n.endswith('R') and n not in ('hair',) else n; g = -1 if n.endswith('R') and b in ix else 1; q = q * V(g, 1, 1); par = M.names[M.par[ix[n]]] if M.par[ix[n]] >= 0 else None
            if b == 'hips': r = (V(0, hy, 0), V(0, 1, 0), 1.)
            elif b == 'spine' or b == 'chest' or b == 'neck': r = (V(q[0], ya(q[1]), q[2]), V(0, 1, 0), kt)
            elif b in ('armL', 'delL'): r = (A, d, ku)
            elif b == 'foreL': r = (E, d, kf)
            elif b == 'legL': r = (V(hx, hy - .02 * k, 0), V(0, 1, 0), kl)
            elif b == 'shinL': r = (V(hx, hy - .02 * k - D['lu'] * k, 0), V(0, 1, 0), ks)
            elif b == 'head': r = (V(q[0], hd, q[2]), V(0, 1, 0), 1.)
            elif b == 'footL': r = (V(hx, q[1], q[2]), V(0, 1, 0), 1.)
            else: # everything else rides on its parent, as it was
                pp, pd, pk = one(par); o = old[n] - old[par]; o = o * V(-1, 1, 1) if g < 0 else o; al = np.dot(o, pd); o = o + pd * al * (pk - 1); r = (pp * V(g, 1, 1) + o, pd, pk if b.startswith(('sk', 'cape')) else 1.); r = (r[0], r[1], r[2])
            return (r[0] * V(g, 1, 1), r[1] * V(g, 1, 1), r[2])
        new = {n: one(n) for n in M.names}
        def post(v, g, T, WW):
            out = np.zeros_like(v, float)
            for n, i in ix.items():
                w = WW[:, i:i + 1] / (WW.sum(1, keepdims=True) + 1e-9)
                if not (w > 0).any(): continue
                p, dr, ks_ = new[n]; dr = nrm(dr); q = v - old[n]; a = q @ dr; th = thick if n not in ('head',) else 1.; q = q * th + np.outer(a * (ks_ - th), dr) if th != 1 else q + np.outer(a * (ks_ - 1), dr); out += w * (p + q)
            for n, i in ix.items(): M.pos[i] = tuple(float(x) for x in new[n][0])
            return out.astype(F), g, T
        M.o['post'] = post; s.sh = D['shW'] / .5; s.hip = D['hipW'] / .5; s.f['D'] = D; return s
    # ---------------------------------------------------------------- the end
    def build(s, out=None, **o): s.M.o['head'] = dict(mouth=[round(float(x) * .5, 4) for x in s.mouth] if hasattr(s, 'mouth') else 0, lid=list(s.fp['op']) if hasattr(s, 'fp') else 0, **{**dict(D=dict(lu=.33, ll=.33, tor=.45, shW=s.sh * .5, hipW=s.hip * .5, au=.25, al=.23, hand=.055, neck=.05), spread=s.spread, fem=int(bool(s.fem)), palm=round(.035 * s.hs * s.M.o.get('sc', .5) / .5, 4)), **s.f}); return s.M.build(out, **o)
def hit(p, o, d, far=1.2):
    """where a line from o along d meets the part"""
    c = p.c1(); d = nrm(d); t = np.linspace(0, far, 200); q = (o + d * t[:, None]).astype(F).copy(order='C'); e = np.zeros(len(q), F); L.evalN(ctypes.byref(c), len(q), fp(q), fp(e), 1); w = np.nonzero(e < 0)[0]
    if not len(w): return None, None
    i = w[0]; a = t[max(i - 1, 0)]; b = t[i]
    for _ in range(18):
        m = (a + b) / 2; x = (o + d * m).astype(F).copy(); y = np.zeros(1, F); L.evalN(ctypes.byref(c), 1, fp(x), fp(y), 1); a, b = (a, m) if y[0] < 0 else (m, b)
    x = (o + d * b).astype(F).copy(); g = np.zeros(3, F); L.gradN(ctypes.byref(c), 1, fp(x), fp(g), ctypes.c_float(.004), 1); return V(x), V(g)
def along_z(z, up=(0, 1, 0)): z = nrm(z); x = nrm(np.cross(up, z)); return np.stack([x, np.cross(z, x), z], 1)
def iris_img(col, n=256, pupil=.40, ring=.16):
    """an eye's colour: rays, a dark rim, a lighter pool at the bottom, a black pupil"""
    y, x = np.mgrid[0:n, 0:n].astype(float); x = (x - n / 2 + .5) / (n / 2); y = (y - n / 2 + .5) / (n / 2); r = np.hypot(x, y); a = np.arctan2(y, x); c = np.array([int(col.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]); R = np.random.RandomState(4); ray = sum(np.sin(a * f + R.rand() * 6.3) * w for f, w in ((23, .5), (37, .35), (61, .3), (11, .3))); t = np.clip((r - pupil) / (1 - pupil), 0, 1); v = .95 + .26 * ray * (1 - t) * .8 + .75 * np.clip(y, -.35, 1) * (1 - abs(t - .5)); im = c[None, None] * np.clip(v, .3, 2.4)[..., None]; im = im + (1 - im) * (np.clip(y, 0, 1) * np.clip(1 - abs(t - .45) * 2, 0, 1) * .28)[..., None]; dk = np.clip((r - (1 - ring * 1.6)) / (ring * 1.6), 0, 1) ** 1.3; im = im * (1 - .88 * dk[..., None]); pp = 1 / (1 + np.exp((r - pupil) * 60)); im = im * (1 - pp[..., None]) + np.array([.012, .010, .012]) * pp[..., None]; al = np.clip((1 - r) * n / 10, 0, 1); out = (np.dstack([np.clip(im, 0, 1), al]) * 255).astype(np.uint8); return Image.fromarray(out, 'RGBA')
