#!/usr/bin/env python3
"""Update 314: the lock-on movement (his ask: run while locked on, switch targets with the right stick, roll the way you
point). Changes the sources of updates 279 and 281 and the same lines in the game. Safe to run again."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CITY = os.path.dirname(HERE)
HTML = os.path.join(CITY, '..', '..', 'www', 'games', 'cum-city-nights.html')
A = 'c279/a-move.js'; B = 'c281/a-melee.js'
R = [
 # ---- 279: rolling, jumping, running and turning while locked on ----
 (A, """    if (wl > 0.15) { var ra = wa, side = 0; if (P.aim) { var la = aimYaw(), q = Math.round(angDiff(la, wa) / (Math.PI / 2)); ra = la + q * Math.PI / 2; side = Math.abs(q) === 1; P.a = la; } else P.a = wa;
      E.st = 'roll'; E.R = ER.roll; E.d = side ? ER.roll.side : ER.roll.d; E.ra = ra; }""",
     """    if (wl > 0.15) { P.a = wa; E.st = 'roll'; E.R = ER.roll; E.d = ER.roll.d; E.ra = wa; } /* update 314 (his ask): he turns the way the stick points and rolls that way, locked on or not (it was four ways round the enemy, always facing them) */"""),
 (A, """      if (P.aim) { var la = aimYaw(), q = Math.round(angDiff(la, wa) / (Math.PI / 2)); ja = la + q""",
     """      if (P.aim && P.lock280) { /* update 314: locked on he jumps the way the stick points; out of a run he stays turned that way */ if (sprint) { P.a = wa; E.runJ = 1; } else if (!walking) { var rl = Math.cos(angDiff(aimYaw(), wa)); sp = (rl > 0.707 ? ER.run : rl < -0.707 ? ER.back : ER.side) * mul; } }
      else if (P.aim) { var la = aimYaw(), q = Math.round(angDiff(la, wa) / (Math.PI / 2)); ja = la + q"""),
 (A, """  function jump(E, wl, wa, sprint, mul) { var sp = 0, ja = P.a;""", """  function jump(E, wl, wa, sprint, mul) { var sp = 0, ja = P.a; E.runJ = 0;"""),
 (A, """free = !G.cut && !G.talk && !(P.ragT > 0);
    E.landT""", """free = !G.cut && !G.talk && !(P.ragT > 0), lk = !!(P.aim && P.lock280 && P.target === P.lock280);
    E.landT"""),
 (A, """P.vx = Math.sin(P.a) * sk; P.vz = Math.cos(P.a) * sk; E.spd = sk;""", """P.vx = Math.sin(lk ? E.mvA : P.a) * sk; P.vz = Math.cos(lk ? E.mvA : P.a) * sk; E.spd = sk;"""),
 (A, """      sprint = held && E.hold >= ER.tap && wl > 0.15 && !P.aim && free;""", """      sprint = held && E.hold >= ER.tap && wl > 0.15 && (!P.aim || lk) && free && !(window.STAM315 && !STAM315('run', dt)); /* update 314 (his ask): he can run while locked on */"""),
 (A, None, None),
 (A, """    if (P.aim && E.st !== 'roll') P.a = aimYaw();""",
     """    E.turnT = E.st === 'roll' ? 0.3 : Math.max(0, (E.turnT || 0) - dt); if (P.ground && E.st !== 'squat') E.runJ = 0;
    if (P.aim && E.st !== 'roll' && !(lk && (sprint || E.st === 'skid' || E.runJ))) P.a = lk || E.turnT > 0 ? turn(P.a, aimYaw(), dt * 14) : aimYaw(); // update 314: out of a roll or a run he turns back to them instead of snapping round"""),
 # ---- 281: what can be locked on to, the flick to the next one, the camera ----
 (B, """  function lockable(p) { return p && !p.dead && !p.inVeh && p !== P && !(p.ctl && p.noLock) && dist2(p.x, p.z, P.x, P.z) < 22 * 22; }""",
     """  function lockable(p) { var R = (p && p.lockR) || 22; return p && !p.dead && !p.inVeh && p !== P && !(p.ctl && p.noLock) && dist2(p.x, p.z, P.x, P.z) < R * R; }
  function lockList() { var L = PEDS.filter(function (p) { return G.interior ? p.inside : !p.inside; }); return window.LOCKS315 ? L.concat(LOCKS315()) : L; } // update 314: bosses and the people you are fighting too"""),
 (B, """    PEDS.forEach(function (p) { if (!lockable(p) || (G.interior ? !p.inside : p.inside)) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz); if (d > 15 || d < 0.3) return;""",
     """    lockList().forEach(function (p) { if (!lockable(p)) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz); if (d > (p.lockR || 15) || d < 0.3) return;"""),
 (B, """  /* ---- melee goes here ---- */""",
     """  /* update 314 (his ask): flick the right stick to lock on to the next one that way (a swipe on a touch screen, a flick of
     the mouse with the mouse option on). The stick has to come back to the middle before it can flick again. */
  var FL = window.FLICK315 = { armed: 0, mx: 0, my: 0, cool: 0 };
  window.addEventListener('mousemove', function (e) { if (!P || !P.lock280 || !document.pointerLockElement || G.mode !== 'play') return; e.stopImmediatePropagation(); FL.mx += e.movementX || 0; FL.my += e.movementY || 0; }, true);
  function swapLock(dt) { var s = KIT.stick(1), m = s.on ? Math.hypot(s.x, s.y) : 0, dx = 0, dy = 0, L = P.lock280; FL.cool = Math.max(0, FL.cool - dt);
    if (m < 0.35) FL.armed = 1; else if (m > 0.6 && FL.armed) { FL.armed = 0; dx = s.x / m; dy = s.y / m; }
    var k = Math.exp(-dt * 9), mm2; FL.mx *= k; FL.my *= k; mm2 = Math.hypot(FL.mx, FL.my); if (!dx && !dy && mm2 > 70 && FL.cool <= 0) { dx = FL.mx / mm2; dy = FL.my / mm2; FL.mx = FL.my = 0; FL.cool = 0.35; }
    if (!dx && !dy) return; var aL = Math.atan2(L.x - CAM.x, L.z - CAM.z), dL = Math.hypot(L.x - CAM.x, L.z - CAM.z), best = null, bs = 1e9;
    lockList().forEach(function (p) { if (p === L || !lockable(p)) return; var vx = -angDiff(aL, Math.atan2(p.x - CAM.x, p.z - CAM.z)), vy = -(Math.hypot(p.x - CAM.x, p.z - CAM.z) - dL) * 0.05, l = Math.hypot(vx, vy) || 1e-6, c = (vx * dx + vy * dy) / l; if (c < 0.25) return; // left and right as you see them, up is further away
      var sc2 = l * (1.6 - c) + (p.hostile || p.angry || p.state === 'fight' || p.boss315 ? 0 : 0.35); if (sc2 < bs) { bs = sc2; best = p; } });
    if (best) { P.lock280 = best; sfx.play('tick'); } }
  /* ---- melee goes here ---- */"""),
 (B, """else { P.lock280 = findLock(); if (P.lock280) sfx.play('tick'); } }""", """else { P.lock280 = findLock(); FL.armed = 0; FL.mx = FL.my = 0; if (P.lock280) sfx.play('tick'); } } else if (P.lock280 && free) swapLock(dt);"""),
 (B, """CAM.free = 0; CAM.yaw += angDiff(CAM.yaw, la) * Math.min(1, dt * 6); CAM.pit += (-0.22 - CAM.pit) * Math.min(1, dt * 3); } return sc.apply(this, arguments); };""",
     """CAM.free = dt + 0.05; CAM.yaw += angDiff(CAM.yaw, la) * Math.min(1, dt * 6); CAM.pit += (-0.22 - CAM.pit) * Math.min(1, dt * 3);
      /* update 314: the view stays on them wherever you run, and the right stick only changes who you are locked on to */ var ks = KIT.stick; KIT.stick = function (i) { return i === 1 ? { x: 0, y: 0, on: false } : ks.apply(this, arguments); }; try { return sc.apply(this, arguments); } finally { KIT.stick = ks; } } return sc.apply(this, arguments); };"""),
 (B, """var s = R3.project(L.x, (L.y || 0) + 1.25, L.z);""", """var s = R3.project(L.x, (L.y || 0) + (L.lockY || 1.25), L.z);"""),
 # ---- the pit's stamina (only counts down there) and the poses other players are drawn with ----
 (A, """  function dodge(E, wl, wa) { E.t = 0; E.buf = 0;""", """  window.POSE279 = { roll: poseRoll, back: poseBack };
  function dodge(E, wl, wa) { if (window.STAM315 && !STAM315('roll')) { E.buf = 0; return; } E.t = 0; E.buf = 0;"""),
 (B, """  window.MOVES281 = MV;""", """  window.MOVES281 = MV; window.POSE281 = { move: function (Q, M) { return poseMove(Q, M); }, block: function (Q, W0) { return poseBlock(Q, W0); }, setOf: setOf };"""),
 (B, """      if (M.buf && M.t >= m.wind + m.act + m.rec * 0.4) {""", """      if (M.buf && M.t >= m.wind + m.act + m.rec * 0.4 && !(window.STAM315 && !STAM315(M.buf === 'h' ? 'heavy' : 'light'))) {"""),
 (B, """    else if (want && !P.block280) {""", """    else if (want && !P.block280 && !(window.STAM315 && !STAM315(want === 'h' ? 'heavy' : 'light'))) {"""),
 (B, """if (Q && Q.p281 && out && out.hand && P.mv280) {""", """if (Q && Q.p281 && !Q.far315 && out && out.hand && P.mv280) {"""),
]
def put(path, pairs, name):
    t = open(path, encoding='utf-8').read(); t0 = t; n = 0
    for old, new in pairs:
        if new in t and (old not in t or old in new): continue
        c = t.count(old)
        if c != 1: sys.exit('%s: found %d times: %s' % (name, c, old[:110]))
        t = t.replace(old, new); n += 1
    if t != t0: open(path, 'w', encoding='utf-8').write(t)
    print(name, n, 'changed')
# the line update 286 wrote differently in the game and in its own source
SRC_OLD = """      if (P.aim) { P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming: move where the stick says, facing where you aim"""
SRC_NEW = """      if (P.aim && !(lk && sprint)) { if (!lk && !(E.turnT > 0)) P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming: move where the stick says, facing where you aim
      else if (lk && free) { E.mvA = turn(E.mvA === undefined ? wa : E.mvA, wa, dt * ER.turnSprint); P.a = turn(P.a, E.mvA, dt * ER.turnRun); } // update 314: running while locked on he turns and runs where you point"""
GAM_OLD = """      if (am286) { P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming (and first person): move where the stick says, facing where you aim"""
GAM_NEW = """      if (am286 && !(lk && sprint)) { if (!lk && !(P.aim && E.turnT > 0)) P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming (and first person): move where the stick says, facing where you aim
      else if (lk && free) { E.mvA = turn(E.mvA === undefined ? wa : E.mvA, wa, dt * ER.turnSprint); P.a = turn(P.a, E.mvA, dt * ER.turnRun); } // update 314: running while locked on he turns and runs where you point"""
for f in (A, B):
    put(os.path.join(CITY, f), [(SRC_OLD, SRC_NEW) if o is None else (o, n) for ff, o, n in R if ff == f], f)
put(HTML, [(GAM_OLD, GAM_NEW) if o is None else (o, n) for ff, o, n in R], 'cum-city-nights.html')

# ---- his 3D model: walking sideways and backwards round the one he is locked on to, his legs go the way he is going ----
CH = os.path.join(CITY, '..', '..', 'www', 'games', 'ch3d.js'); C287 = 'c287/a-ch3d.js'
put(CH, [
 ("""  function walkL(ph, A, rn, jp) { rn = rn || 0;""", """  function walkL(ph, A, rn, jp, ly) { rn = rn || 0; ly = ly || 0; /* update 314: ly turns the hips and legs to the side he is stepping, the chest stays facing */"""),
 ("""    setG('Hips', qmul(qaa(Y, hy * (w + 0.6 * rn)),""", """    setG('Hips', qmul(qaa(Y, hy * (w + 0.6 * rn) + ly * 0.85),"""),
 ("""    setG('Chest', qmul(qaa(Y, cy * (w + 0.5 * rn)), qmul(qaa(X, lean), G.Chest)));""", """    setG('Chest', qmul(qaa(Y, cy * (w + 0.5 * rn) + ly * 0.15), qmul(qaa(X, lean), G.Chest)));"""),
 ("""var Lg = LEG[s], Ar = ARM[s], RY = qaa(Y, hy * (w + 0.6 * rn)), F = f[s], Cc = c[s];""", """var Lg = LEG[s], Ar = ARM[s], RY = qaa(Y, hy * (w + 0.6 * rn) + ly), F = f[s], Cc = c[s];"""),
 ("""if (v > 30) v = 0; tr.v += (v - tr.v) * Math.min(1, dt * 8); tr.x = x;""", """if (v > 30) v = 0; tr.v += (v - tr.v) * Math.min(1, dt * 8);
    var lyT = 0; if (o.strafe && v > 0.5) { var rl = Math.atan2(x - tr.x, z - tr.z) - yaw; rl = Math.atan2(Math.sin(rl), Math.cos(rl)); var ca = Math.cos(rl); if (ca < -0.35) tr.bk = 1; else if (ca > -0.1) tr.bk = 0; lyT = tr.bk ? Math.atan2(Math.sin(rl + Math.PI), Math.cos(rl + Math.PI)) : rl; lyT = Math.max(-1.25, Math.min(1.25, lyT)); } else if (!o.strafe) tr.bk = 0; tr.ly = (tr.ly || 0) + (lyT - (tr.ly || 0)) * Math.min(1, dt * 10);
    tr.x = x;"""),
 ("""tr.ph = ((tr.ph || 0) + dt * 6.2832 * cad) % 6.2832;""", """tr.ph = ((tr.ph || 0) + dt * 6.2832 * cad * (tr.bk ? -1 : 1) + 6.2832) % 6.2832;"""),
 ("""? walkL(tr.ph, WA, tr.rn) : c2""", """? walkL(tr.ph, WA, tr.rn, 0, tr.ly) : c2"""),
], 'ch3d.js')
W = [("""if (PL.air292 && tn - PL.air292 > 120) o2.air = 1; }""", """if (PL.air292 && tn - PL.air292 > 120) o2.air = 1; if (PL.lock280) o2.strafe = 1; /* update 314 */ }""")]
put(os.path.join(CITY, C287), W, C287); put(HTML, W, 'cum-city-nights.html (287)')
