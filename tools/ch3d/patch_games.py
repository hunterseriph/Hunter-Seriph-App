"""Update 287: Cumhead's V3 model (www/games/ch3d.js + www/assets/cumhead-v3.glb) in Psycho Nightmare, Cumhead Kart and
Battle Loads (Cum City Nights gets it from tools/city/c287/inject287.py). Safe to run again: each game's block is replaced."""
import os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
G = os.path.join(ROOT, 'www', 'games')
B, E = '/* ==== ch3d begin ==== */', '/* ==== ch3d end ==== */'
def patch(name, reps, block):
    F = os.path.join(G, name); s = open(F, encoding='utf-8').read()
    if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
    for a, b in reps:
        if b in s: continue   # already done (b can contain a)
        assert s.count(a) == 1, (name, a[:80], s.count(a)); s = s.replace(a, b)
    i = s.rindex('</script>'); s = s[:i] + B + '\n' + block + '\n' + E + '\n' + s[i:]
    open(F, 'w', encoding='utf-8').write(s); print(name, 'patched')
TAG = ('<script src="profile.js"></script>', '<script src="profile.js"></script>\n<script src="ch3d.js"></script>')

# ---- Psycho Nightmare: the same old rig as Cum City Nights ----
patch('psycho-nightmare.html', [TAG,
  ("function drawRig(rig, x, y, z, yaw, P, o) {\n  o = o || {}; var D = rig.D,", "function drawRig(rig, x, y, z, yaw, P, o) {\n  if (window.CHRIG && rig === RIGS.cumhead) { var ch287 = CHRIG(rig, x, y, z, yaw, P, o); if (ch287) return ch287; }\n  o = o || {}; var D = rig.D,")],
r'''/* update 287 (his ask: Cumhead's V3 model is his permanent 3D model, in all the 3D games): Cumhead is drawn with it
   wherever the game draws him, lit by the basement's lamps and his torch; whatever he holds sits in his real hand. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.CHRIG = function (rig, x, y, z, yaw, P, o) { o = o || {}; if (!CH3D.ok()) return null; var o2 = {}; for (var k in o) o2[k] = o[k]; if (o.head) o2.hideHead = 1;
    var out = CH3D.rig(rig, x, y, z, yaw, P, o2, { MD: MD, MM: MM, pose0: pose0 }); if (!out) return null;
    var fl = o.flash, tint = o.tint, al = o.alpha, rim = window.RIMK === undefined ? 1 : RIMK;
    if (o.held && out.hand) R3.draw(o.held, ATT, { m: MM(out.hand, MD(0, 0, 0, 0, o.heldP || 0, 0)), flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (o.heldL && out.handL) R3.draw(o.heldL, ATT, { m: out.handL, flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (!o.noShadow) R3.draw(RIGS.shadow, ATT, { m: MD(x, 0, z, 0, 0, 0, 1.1 * (o.sc || 1)), soft: 1, lit: false, alpha: 0.85, warp: 0 });
    return out; };
}''')

# ---- Cumhead Kart: Cumhead in the driver's seat, hands on the wheel ----
patch('cumhead-kart.html', [TAG,
  ("function driver3D(m, k, fr) {\n  var ce = R3.cam && R3.cam.eye; DLOD =", "function driver3D(m, k, fr) {\n  if (k.c.id === 'cumhead' && window.KARTCH && KARTCH(k, fr)) return;\n  var ce = R3.cam && R3.cam.eye; DLOD =")],
r'''/* update 287 (his ask: Cumhead's V3 model is his permanent 3D model, in all the 3D games): Cumhead drives with it. He sits
   in the seat, his feet on the pedals, his gloves closed round the wheel and turning it as he steers, breathing (his own
   Idle). Lit by the course's sun and light. In the garage and the character pick too. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.KARTCH = function (k, fr) { if (!CH3D.ok()) return false;
    var o = fr.P(0, 0, 0), a = fr.P(1, 0, 0), b = fr.P(0, 1, 0), c = fr.P(0, 0, 1), F = [a[0] - o[0], a[1] - o[1], a[2] - o[2]], S = [b[0] - o[0], b[1] - o[1], b[2] - o[2]], U = [c[0] - o[0], c[1] - o[1], c[2] - o[2]];
    var Mw = new Float32Array([-S[0], -S[1], -S[2], 0, U[0], U[1], U[2], 0, F[0], F[1], F[2], 0, o[0], o[1], o[2], 1]);   // his +x is his left (the kart's -side), +y up, +z forward
    var t = window.RACE ? RACE.t : KIT.t, L = CH3D.clip('Idle', t), W = {}, N = CH3D.node, M0 = CH3D.fk(L), hp = CH3D.pt(M0[N('Hips')], [0, 0, 0]), K = 1.3, seat = [0, 0.52 / K, -0.3 / K], rt = N('Root');   // update 289: a touch bigger, as the kart drivers are, so his hands reach the wheel
    L[rt] = { t: [L[rt].t[0] + seat[0] - hp[0], L[rt].t[1] + seat[1] - hp[1], L[rt].t[2] + seat[2] - hp[2]], r: L[rt].r, s: L[rt].s };
    var wob = Math.sin((k.steerVis || 0) * 1.2) * 0.06;
    [-1, 1].forEach(function (sd) { var side = sd < 0 ? 'L' : 'R', lx = -sd;   // the kart's -side is his left
      CH3D.ik(L, W, N('Thigh.' + side), N('Shin.' + side), N('Foot.' + side), [lx * 0.13 / K, 0.1 / K, 0.4 / K], [lx * 0.2, 1.2, 0.5]);
      CH3D.ik(L, W, N('UpperArm.' + side), N('Forearm.' + side), N('Hand.' + side), [-(sd * 0.14 + sd * wob) / K, (0.62 + sd * wob) / K, 0.4 / K], [lx * 0.6, 0.2, -0.2]);
      CH3D.grip(L, side, 1); });
    var Lk = fr.L || [1, 1, 1]; CH3D.draw(L, W, CH3D.mul(Mw, CH3D.trs([0, 0, 0], [0, 0, 0, 1], [K, K, K])), { sunD: window.SUN || [0.35, 0.85, 0.4], sunC: [Lk[0] * 1.6, Lk[1] * 1.6, Lk[2] * 1.6], amb: [Lk[0] * 0.42, Lk[1] * 0.42, Lk[2] * 0.42] }); return true; };
  /* update 289: in a race the drivers are built once and kept, so the old droplet head built before his model had loaded
     stayed on top of him. In a race he's now never put in that store: he's drawn after the track, live, every frame. */
  var CHQ = [], d289 = driver3D;
  driver3D = function (m, k, fr) { if (k.c.id === 'cumhead' && CH3D.ok() && window.RACE && RACE.karts && RACE.karts.indexOf(k) >= 0 && !(RACE.ghosts && k !== RACE.me)) { CHQ.push([k, fr]); return; } return d289(m, k, fr); };
  drawRace = (function (orig) { return function () { CHQ = []; var r = orig.apply(this, arguments); CHQ.forEach(function (q) { KARTCH(q[0], q[1]); }); return r; }; })(drawRace);
}''')

# ---- Battle Loads: Cumhead sat in his pod's cockpit, hands on the controls ----
patch('battle-loads.html', [TAG,
  ("function podMesh(r) { if (PODM[r.id]) return PODM[r.id];", "function podMesh(r) { var pk287 = r.id + (r.id === 'cumhead' && window.CH3D && CH3D.ok() ? '3d' : ''); if (PODM[pk287]) return PODM[pk287];"),
  ("  ellF(m, 0, hy + hs * 0.65, -0.1, hs, hs * 0.95, hs, H, 'f_' + r.face, hs * 0.95, hs * 0.4, 16, 16);", "  if (pk287 === r.id) ellF(m, 0, hy + hs * 0.65, -0.1, hs, hs * 0.95, hs, H, 'f_' + r.face, hs * 0.95, hs * 0.4, 16, 16); /* update 287: Cumhead's own model sits here instead */"),
  ("PODM[r.id] = { m: m.upload(), g: g.upload() };", "PODM[pk287] = { m: m.upload(), g: g.upload() };"),
  ("TAILM[r.id] = t.upload(); return PODM[r.id]; }", "TAILM[r.id] = t.upload(); return PODM[pk287]; }"),
  ("R3.draw(M.m, ATT, { m: m, rim: 0.4 });", "R3.draw(M.m, ATT, { m: m, rim: 0.4 }); if (o.r.id === 'cumhead' && window.BLCH) BLCH(m, o);")],
r'''/* update 287 (his ask: Cumhead's V3 model is his permanent 3D model, in all the 3D games): Cumhead rides in his pod with
   it, sat in the cockpit with his gloves closed on the controls, lit by the tunnel. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.BLCH = function (Mw, o) { if (!CH3D.ok()) return false;
    var L = CH3D.clip('Idle', G.t + (o.i || 0)), W = {}, N = CH3D.node, M0 = CH3D.fk(L), hp = CH3D.pt(M0[N('Hips')], [0, 0, 0]), seat = [0, 0.08, -0.24], rt = N('Root'), K = 1.35;   // a little bigger than life, as the old big droplet head was
    L[rt] = { t: [L[rt].t[0] + seat[0] - hp[0], L[rt].t[1] + seat[1] - hp[1], L[rt].t[2] + seat[2] - hp[2]], r: L[rt].r, s: L[rt].s };
    ['L', 'R'].forEach(function (side) { var lx = side === 'L' ? 1 : -1;
      CH3D.ik(L, W, N('Thigh.' + side), N('Shin.' + side), N('Foot.' + side), [lx * 0.13, -0.12, 0.28], [lx * 0.2, 0.9, 0.4]);
      CH3D.ik(L, W, N('UpperArm.' + side), N('Forearm.' + side), N('Hand.' + side), [lx * 0.2, 0.34, 0.2], [lx * 0.6, 0.1, -0.3]);
      CH3D.grip(L, side, 1); });
    CH3D.draw(L, W, CH3D.mul(Mw, CH3D.trs([0, 0, 0], [0, 0, 0, 1], [K, K, K])), {}); return true; };
}''')
