"""The shopkeepers in his city who are plain folk under the hat: Saba, Joff, Elden, Uncle Beeb, Harold the Hatter."""
from clothes import *
from heads import *
def leaf(n=256, col='#7dff4a'):
    """seven pointed fingers of a leaf"""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = V(n / 2, n * .66)
    for a, l in ((0, .58), (32, .52), (-32, .52), (64, .40), (-64, .40), (98, .25), (-98, .25)):
        t = math.radians(a); u = V(math.sin(t), -math.cos(t)); s = V(u[1], -u[0]); P = [c]
        for k in range(1, 12): q = k / 12; w = math.sin(q * math.pi) ** .8 * .068 * n * (1 + .28 * (k % 2)); P.append(c + u * l * n * q + s * w)
        P.append(c + u * l * n)
        for k in range(11, 0, -1): q = k / 12; w = math.sin(q * math.pi) ** .8 * .068 * n * (1 + .28 * (k % 2)); P.append(c + u * l * n * q - s * w)
        d.polygon([tuple(p) for p in P], fill=col)
    d.line([tuple(c), (c[0] + 3, n * .92)], fill=col, width=int(n * .03)); return im
def saba():
    h = Human('saba', skin='#d9a27a', hs=1.75); h.face(eye=(.098, .288, .062), op=(20, 20), iris='#5a4020', nose=(1.05, 1.2, 0), nosew=1.15, smile=.8, age=.5, lips=(.8, .9)); h.brows('#c8c4bc', w=1.25, arch=.2); beard(h, '#c9c6c0', L=.62, thick=.04, rows=8, lk=.036); beanie(h, ['#1f9a3a', '#ffd21e', '#d8141c'], H_=1.25, low=.435, back=.22, slouch=.9); glasses(h, '#141416', lens='#0b0b0e', shape='shades', r=.066)
    with cap(h, '#b9b5ae', front=.44, back=.02, side=.12, tris=900) as p:
        for i in range(8): az = 78 + i * 13; q = p.S(az, -8, 1.06); p.lock([p.S(az, 14, 1.03), q, q + V(.02, -.16 - .02 * (i % 2), -.01)], [.022, .028, .006], up=p.S.up, flat=(1.2, .6), n=8, lines=2.6, bone='head')
    top(h, '#2f8a3a', sleeve=1., cuff='#1f6a2a', hem=1.10, loose=1.4, twin=False, part='top'); h.top_.decal(leaf(), V(0, 1.72, .22), None, .24, .24, .16, wear=.08); h.hands(); trousers(h, '#4a4a2e', wv='twill', fit=1.12); shoes(h, '#5a3a22', '#2a1a10', 'boot', lace='#c8b088'); return h
def joff():
    h = Human('joff', skin='#eab690', hs=1.75, fat=.25); h.face(eye=(.098, .286, .064), op=(26, 23), iris='#4a3018', nose=(1.05, 1.25, 0), nosew=1.35, jaw=1.12, cheek=1.2, smile=1., chin=1.1, blush=.6); h.brows('#2a1810', w=1.4, arch=.4); tache_only(h, '#2a1810', L=1.25, curl=1.3, full=1.25); crop(h, '#2a1810', front=.455); chef_hat(h, puff=1.02)
    chef_top(h, '#f4f0e8', '#c4121c', belly=.8); kerchief(h, '#c4121c'); h.hands(); trousers(h, '#2c3248', wv='twill', fit=1.1); sash(h, '#c4121c', y=1.43, w=.062, knot=38, on=h.top_); shoes(h, '#17151a', '#0e0c10', 'smart', lace=None); return h
def chef_top(h, col, btn, belly=0., hem=1.12):
    """a double breasted chef's jacket with a stand collar"""
    p = top(h, col, sleeve=1., cuff=tone(col, -.04), hem=hem, loose=1.25, belly=belly, neck='open', wv='twill', noseam=False); c = V(0, 2.245, -.036); ax = nrm(V(0, 1, .30)); p.ring(c + ax * .012, .128, .020, axis=ax, bone='neck', k=.008, kc=.004, col=(col, tone(col, -.06)), n=Z5); p.ring(c + ax * .040, .126, .017, axis=ax, bone='neck', k=.008, kc=.004, col=(col, tone(col, -.06)), n=Z5)
    for i in range(4):
        y = 2.02 - i * .165; g, n = hit(p, V(.082, y, .8), -Zf, .9)
        with p: p.ball(g + n * .004, V(.0175, .0175, .012), along_z(n), bone='chest' if y > 1.7 else 'spine', k=.002, kc=.003, col=(btn, tone(btn, -.2)), n=Z5)
    with p: seam(p, [V(.135, 2.13, .3), V(.140, 1.7, .3), V(.125, hem + .03, .3)], .0036, tone(col, -.3), n=12, on=p)
    return p
def elden():
    h = Human('elden', skin='#e2ab86', hs=1.8, fat=.1); h.face(eye=(.096, .290, .062), op=(24, 22), iris='#5a3a1a', nose=(1., 1.15, 0), nosew=1.2, jaw=1.1, brow=1., smile=.5); h.brows('#3a2414', w=1.4, arch=.1, ang=.3); beard(h, '#4a2e1a', L=.20, rows=7); chef_hat(h, puff=1.02); crop(h, '#4a2e1a', front=.455)
    chef_top(h, '#f6f3ec', '#2a2a30'); kerchief(h, '#c4121c'); h.hands(); trousers(h, '#2c3248', wv='twill'); shoes(h, '#17151a', '#0e0c10', 'smart', lace=None); return h
def helm(h, col='#9aa0a8', part='hat'):
    """a riveted iron cap with two great horns"""
    P = h.P; k = h.hk; S_ = Scalp(h); p = h.M.part(part, kind='metal', rough=.36, metal=.85, tris=1600, res=.0100, bone='head', twin=True, cav=.4, slot=0, inside=.03, edge=.35, edgeC='#d8dce0', k=.02, kc=.006); p.col(col, tone(col, -.25), [1, 0]); p.noise('dents', 9, .0035, False); t = .045; p.ball(S_.c + V(0, .006, -.006) * k, S_.r + V(t, t + .02, t) * k, k=.05); p.ball(P(0, .41, .060), V(.165 + t, .148 + t, .150 + t) * k, k=.08); lo = P(0, .400, 0); p.cut('box', lo - V(0, .5, 0), V(.8, .5, .8), rot(-6), rd=.002, k=.008, kc=.001); B = rot(-6)
    rim = []
    for i in range(25): a = math.pi * i / 24; e = B @ V(math.sin(a), 0, math.cos(a)); g, _ = hit(p, lo + V(0, .030, 0) + e * .8, -e, .8); rim.append(g)
    G = ('#b88a3a', '#7a5520')
    with p:
        for a, b in zip(rim, rim[1:]): p.limb(a, b, .026, .026, (1.5, .55), side=nrm((a - lo) * V(1, 0, 1)), k=.004, kc=.004, col=G, n=Z5)
        for i in range(2, 24, 3): p.ball(rim[i] + nrm((rim[i] - lo) * V(1, 0, 1)) * .013, .011, k=.002, kc=.002, col=('#e0c070', '#a07a30'), n=Z5)
        r = [hit(p, P(0, .33, -.03) + d * .9, -d, .9)[0] for d in (B @ V(0, math.sin(t_), math.cos(t_)) for t_ in np.linspace(.32, math.pi - .32, 12))]
    for a, b in zip(r, r[1:]): p.limb(a, b, .028, .028, (1.4, .5), side=nrm(a - P(0, .33, -.03)), k=.004, kc=.004, col=G, n=Z5)
    n_ = h.M.part(part + 'n', kind='plain', rough=.42, coat=.25, tris=700, res=.0095, bone='head', twin=True, cav=.4, inside=.02, slot=0, k=.012); n_.col('#efe4c8', '#c8b088', [1, 0]); n_.noise('bands', 26, .0030, False, ax=(.6, .6, 0)); base = P(.235, .47, -.03); n_.cyl(base - V(.05, .012, 0), base + V(.022, .006, 0), .066 * k, .062 * k, k=.004, kc=.003, col=G, n=Z5); n_.chain([base, base + V(.115, .010, 0), base + V(.215, .095, .010), base + V(.245, .215, .030), base + V(.205, .330, .055)], [.056 * k, .050 * k, .038 * k, .022 * k, .003], n=16, k=.012); n_.paint('ball', base + V(.21, .32, .05), .07, col=('#5a4430', '#3a2a1c'), kc=.07); h.hat_ = p; return p
def beeb():
    h = Human('beeb', skin='#e6a884', hs=1.95, fat=.45, arm=1.18, sh=.42); h.face(eye=(.098, .290, .062), op=(26, 22), iris='#3a6a8a', nose=(1., 1.35, 0), nosew=1.45, jaw=1.15, cheek=1.25, smile=1., blush=.9, brow=1.); C1 = '#c8581a'; h.brows(C1, w=1.6, arch=.4); beard(h, C1, L=.58, rows=8, lk=.040, thick=.045, tacheL=1.2, w=1.04); helm(h)
    p = cap(h, C1, front=.42, back=-.02, side=.10, tris=1100)
    with p:
        for i in range(9): az = 76 + i * 13; q = p.S(az, -10, 1.07); p.lock([p.S(az, 14, 1.03), q, q + V(.012, -.13 - .03 * (i % 2), -.01)], [.024, .032, .006], up=p.S.up, flat=(1.2, .6), n=8, lines=2.6, bone='head')
    ears_out(h, p)
    top(h, '#6e4a2a', sleeve=1., hem=.98, loose=1.5, belly=1.1, neck='v', vneck=-.05, trim='#c89a4a', wv='twill', cuff='#4a3018'); h.hands(); trousers(h, '#4a3524', wv='twill', fit=1.18, part='legs'); belt(h, '#2a1a10', '#d8a83a', y=1.40, w=.046, on=h.top_, off=.016, bk=(.066, .052)); fur(h); shoes(h, '#1c1816', '#0e0c0c', 'boot', lace='#8a7a5a', big=1.08); return h
def fur(h, col='#8a7258', tip='#d8c8a8'):
    """a fur mantle over the shoulders"""
    p = h.M.part('fur', kind='hair', rough=.8, tris=2200, res=.0120, bone='chest', twin=True, cav=.6, slot=0, inside=0, sheen=.4, k=.02, wfrom=h.top_, sig=.06); p.col(col, tone(col, -.3), [1, 0]); p.noise('lock', 1, .005); R = np.random.RandomState(4); w = h.sh; P0 = lambda a, t: V(math.sin(a) * (.150 + (w + .02) * t), 2.265 - .20 * t ** 1.5, -.045 + math.cos(a) * (.150 + .150 * t))
    p.like(h.top_, .030); p.keep('box', V(0, 2.045 + .5, 0), V(.9, .5, .9), rd=.002, k=.02, kc=.001); p.cut('cyl', V(0, 2.0, -.045), V(0, 2.6, -.045), .145, .165, k=.02, kc=.001)
    with p:
        for t in (.25, .55, .85):
            for i in range(9): a, b = (math.radians(12 + (x) * 19) for x in (i, i + 1)); p.limb(P0(a, t), P0(b, t), .060, .060, k=.05, bone='armL' if t > .8 and 3 < i < 7 else 'chest')
        spots = []
        for t in (.30, .55, .80, 1.0):
            n = int(9 + 9 * t)
            for i in range(n): a = math.radians(6 + 174 * (i + R.rand() * .5) / n); q = P0(a, t); u = nrm(V(math.sin(a), .7, math.cos(a))); s_ = snapto(p, q + u * .060); spots.append((t, a, q, u, s_ if np.linalg.norm(s_ - q) < .16 else q + u * .05))
        for t, a, q, u, s_ in spots:
            d = nrm(V(math.sin(a), -1.1, math.cos(a) * .9) + R.randn(3) * .25); p.lock([s_, s_ + d * .055 + u * .012, s_ + d * .115], [.026, .025, .004], up=lambda x, u=u: u, flat=(1.1, .7), n=6, lines=2.4, bone='armL' if t > .75 and 55 < math.degrees(a) < 125 else 'chest', k=.012, col=(blend(col, tip, R.rand() * .8), tone(col, -.35)))
    return p
def harold():
    h = Human('harold', skin='#e4b08a', hs=1.75); C1 = '#8a5426'; h.face(eye=(.098, .288, .062), op=(28, 24), iris='#7a5a20', nose=(1.1, 1.3, 0), nosew=1.05, smile=1.1, jaw=.95); h.brows(C1, w=1.15, arch=.7); beard(h, C1, L=.66, rows=8, lk=.036); glasses(h, '#e0b040', lens=None, r=.070, gold=True); top_hat(h, '#211c22', '#c8963a', gem='#8a3aff', H_=.40)
    under_hat(h, long_hair(h, C1, L=.34, locks=9, az0=74, wave=.012, seed=8), .465); top(h, '#c07a32', sleeve=1., collar=True, neck='open', cuff='#d89a50', loose=1.2, hem=1.12); waistcoat(h, '#8e1620', trim='#e0b040', v=.26, buttons=4, bcol='#f0c850'); h.hands(); trousers(h, '#4a3226', wv='twill'); shoes(h, '#1a1618', '#0e0c0c', 'smart', lace=None); return h
