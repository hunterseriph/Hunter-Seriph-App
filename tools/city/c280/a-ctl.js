/* ---------- update 280 (his ask): the controller laid out his way, melee weapons with their own movesets, L2 blocks,
   the bag and the shops restyled, people who do not walk through each other and move more naturally.
   - Controller (PlayStation names, Xbox in brackets): O (B) tap to roll, hold to run; X (A) jump; Triangle (Y) gets in a car
     and out; Square (X) talks, opens doors and uses things; R2 (RT) fires or swings; L2 (LT) aims a gun or blocks with a
     melee weapon; L1 (LB) next weapon. Every button name on screen follows the controller you have (PlayStation symbols
     for a PlayStation pad, letters for an Xbox one, keys on a keyboard). ---------- */
(function () {
  /* ---- which controller, and what each button is called on it ---- */
  function psPad() { var g = KIT.gamepad; return !!(g && /054c|playstation|dualsense|dualshock|wireless controller|ps[345]/i.test(g.id || '')); }
  var PSN = { A: '✕', B: '○', X: '□', Y: '△', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2', 'LB/RB': 'L1/R1', LS: 'L3', RS: 'R3' };
  window.PADN280 = function (n) { return psPad() ? (PSN[n] || n) : n; };
  var ACT = { // [Xbox name, key, touch button]
    car: ['Y', 'F', '△'], use: ['X', 'E', '△'], jump: ['A', 'SPACE', '✕'], run: ['B', 'SHIFT', '○'], fire: ['RT', 'C', 'R2'], aim: ['LT', 'Q', 'L2'], swap: ['LB', 'G', 'L1'] };
  window.BTN280 = function (k) { var a = ACT[k] || [k, k, k]; if (KIT.gamepad) return PADN280(a[0]); if (typeof TOUCHUI === 'function' && TOUCHUI()) return a[2]; return a[1]; };
  KEYY = function () { return BTN280('use'); };
  /* the city's own words name the Xbox buttons ("press A", "(A)", "B / ESC"): with a PlayStation pad they say the shapes */
  var TXR = [[/\(A\)/g, '(✕)'], [/\b(PRESS|HOLD|HIT|TAP|Press|Hold|Hit|Tap|press|hold|hit|tap) A\b/g, '$1 ✕'], [/\bA \/ ENTER\b/g, '✕ / ENTER'], [/\bB \/ ESC\b/g, '○ / ESC'], [/\bA: NEXT\b/g, '✕: NEXT'],
    [/\bLB \/ RB\b/g, 'L1 / R1'], [/\bLB RB\b/g, 'L1 R1'], [/\(LB \/ LT \/ Q\)/g, '(L1 / L2 / Q)']];
  window.PSTXT280 = function (s) { if (typeof s !== 'string' || !psPad()) return s; for (var i = 0; i < TXR.length; i++) s = s.replace(TXR[i][0], TXR[i][1]); return s; };
  var kt = KIT.text; KIT.text = function (s) { if (typeof s === 'string' && KIT.gamepad) { var a = Array.prototype.slice.call(arguments); a[0] = PSTXT280(s); return kt.apply(this, a); } return kt.apply(this, arguments); };
  var to = toast; toast = function (s) { if (typeof s === 'string' && KIT.gamepad) { var a = Array.prototype.slice.call(arguments); a[0] = PSTXT280(s); return to.apply(this, a); } return to.apply(this, arguments); };
  /* ---- the buttons' jobs: Square (use) also does what Triangle used to do for doors, people and things; O is also "back" ---- */
  var KP = KIT.pressed, KH = KIT.held; KIT.pressedRaw = KP; KIT.heldRaw = KH;
  KIT.pressed = function (k) { if (k === 'y') return KP.call(KIT, 'y') || KP.call(KIT, 'use'); if (k === 'b') return KP.call(KIT, 'b') || KP.call(KIT, 'run');
    if (k === 'x') return KP.call(KIT, 'x') || (!!P && P.state !== 'car' && gpPressed(7)); return KP.apply(KIT, arguments); };
  KIT.held = function (k) { if (k === 'y') return KH.call(KIT, 'y') || KH.call(KIT, 'use'); if (k === 'b') return KH.call(KIT, 'b') || KH.call(KIT, 'run');
    if (k === 'x') return KH.call(KIT, 'x') || (!!P && P.state !== 'car' && gpHeld(7)); return KH.apply(KIT, arguments); };
  /* the touch buttons: PlayStation shapes to match; the CAR button still does doors and people on a phone (there is no Square there) */
  function touchLabels() { try { var L = ['○', '✕', 'R2', '△', 'L2', 'L1'], b = document.querySelectorAll('#acts .pbtn span'); for (var i = 0; i < b.length && i < L.length; i++) b[i].textContent = L[i]; } catch (e) {} }
  touchLabels();

  /* ---------- melee: every melee weapon has its own moveset. R2 strings the combo (press again as a hit lands); out of a
     sprint or a roll it does a running attack. Big finishers knock people down. ---------- */
  // wind = wind-up, act = the hit, rec = recovery (seconds); dmg x the weapon's damage; reach in m; lunge m/s while it hits; pose; kd = knocks down
  var MV = {
    fists: [{ n: 'jab', wind: 0.08, act: 0.08, rec: 0.18, dmg: 0.8, reach: 1.45, lunge: 1.5, pose: 'jabL' }, { wind: 0.1, act: 0.08, rec: 0.22, dmg: 1.0, reach: 1.55, lunge: 2, pose: 'crossR' },
      { wind: 0.14, act: 0.1, rec: 0.28, dmg: 1.3, reach: 1.45, lunge: 1.5, pose: 'hookL' }, { wind: 0.2, act: 0.1, rec: 0.45, dmg: 2.0, reach: 1.45, lunge: 1, pose: 'upper', kd: 1 }],
    knife: [{ wind: 0.08, act: 0.08, rec: 0.16, dmg: 0.8, reach: 1.6, lunge: 1.5, pose: 'slashR' }, { wind: 0.08, act: 0.08, rec: 0.18, dmg: 0.9, reach: 1.6, lunge: 1.5, pose: 'slashL' },
      { wind: 0.14, act: 0.08, rec: 0.3, dmg: 1.5, reach: 1.85, lunge: 3, pose: 'stab' }],
    bat: [{ wind: 0.22, act: 0.12, rec: 0.3, dmg: 1.0, reach: 2.1, lunge: 1.5, pose: 'swingR' }, { wind: 0.2, act: 0.12, rec: 0.32, dmg: 1.0, reach: 2.1, lunge: 1.5, pose: 'swingL' },
      { wind: 0.34, act: 0.1, rec: 0.55, dmg: 1.7, reach: 2.2, lunge: 1, pose: 'over', kd: 1 }],
    sausage: [{ wind: 0.26, act: 0.16, rec: 0.34, dmg: 1.0, reach: 2.3, lunge: 1.5, pose: 'swingR' }, { wind: 0.24, act: 0.16, rec: 0.36, dmg: 1.0, reach: 2.3, lunge: 1.5, pose: 'swingL' },
      { wind: 0.4, act: 0.1, rec: 0.6, dmg: 1.8, reach: 2.4, lunge: 0.8, pose: 'over', kd: 1, ring: 2.8 }] };
  var RUNMV = { fists: { wind: 0.12, act: 0.14, rec: 0.4, dmg: 1.8, reach: 1.6, lunge: 7, pose: 'crossR', kd: 1 }, knife: { wind: 0.1, act: 0.14, rec: 0.38, dmg: 1.6, reach: 1.9, lunge: 7.5, pose: 'stab' },
    bat: { wind: 0.18, act: 0.14, rec: 0.5, dmg: 1.5, reach: 2.2, lunge: 6, pose: 'swingR', kd: 1 }, sausage: { wind: 0.2, act: 0.16, rec: 0.5, dmg: 1.4, reach: 2.4, lunge: 6, pose: 'over', kd: 1 } };
  window.MOVES280 = MV;
  function setOf(w) { return MV[w] || (WPN[w] && WPN[w].swing ? MV.bat : MV.fists); }
  function startMove(w, i, run) { var S = setOf(w), m = run ? (RUNMV[w] || RUNMV.fists) : S[i % S.length]; P.mv280 = { w: w, i: run ? 0 : i % S.length, m: m, t: 0, hit: 0, buf: 0, run: run }; P.atkT = m.wind + m.act + m.rec; P.cool = 0; sfx.play('swing'); }
  function strike(M) { var W0 = WPN[M.w] || WPN.fists, m = M.m, mult = m.dmg * (M.run ? 1 : 1), dmg = W0.dmg * mult, f = [Math.sin(P.a), Math.cos(P.a)], hitAny = false;
    meleeHit({ n: W0.n, melee: 1, dmg: dmg, range: m.reach, swing: W0.swing }); // the city's own hit: people, cars, bikes, buffs
    if (m.kd || m.ring) PEDS.forEach(function (p) { if (p.dead || p.inVeh || p.god) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz), inR = m.ring && d < m.ring;
      if (!inR && (d > m.reach + 0.3 || ((dx * f[0] + dz * f[1]) / (d || 1) < 0.3 && d > 0.8))) return; if (inR && d > m.reach + 0.3) hurtPed(p, dmg * 0.5, P, [dx / (d || 1), 0.3, dz / (d || 1)]);
      if (!p.dead && !p.ctl) { p.downT = 1.3; p.vy = 2.6; p.vx = dx / (d || 1) * 5; p.vz = dz / (d || 1) * 5; } hitAny = true; });
    if (m.ring) { CAM.shake = Math.max(CAM.shake, 0.6); addFx({ k: 'smoke', x: P.x + f[0] * 1.2, y: P.y + 0.1, z: P.z + f[1] * 1.2, vy: 0.6, life: 0.6 }); sfx.play('boom'); }
    else if (m.kd) CAM.shake = Math.max(CAM.shake, 0.3); }
  /* R2 with a melee weapon goes here instead of the old single swing */
  var sw = stepWeapon; stepWeapon = function (dt, mi) { var W0 = WPN[P.wpn], E = P.er279;
    if (!W0 || !W0.melee || P.swim) { P.mv280 = null; P.block280 = 0; return sw.apply(this, arguments); }
    P.cool -= dt; P.kick = Math.max(0, P.kick - dt * 6); P.aim = 0; P.target = null;
    var free = !G.cut && !G.talk && P.state === 'foot', press = (KIT.pressed('x') || gpPressed(7)) && free, rolling = E && (E.st === 'roll' || E.st === 'back');
    P.block280 = free && !P.mv280 && !rolling && P.ground && (KIT.held('lb') || gpHeld(6)) ? 1 : 0;
    var M = P.mv280;
    if (M) { M.t += dt; var m = M.m, T = m.wind + m.act + m.rec; P.atkT = Math.max(0.001, T - M.t);
      if (press && M.t > m.wind * 0.5) M.buf = 1;
      if (!M.hit && M.t >= m.wind) { M.hit = 1; strike(M); }
      if (M.buf && M.t >= m.wind + m.act + m.rec * 0.35 && !M.run) startMove(M.w, M.i + 1, false); // the next hit of the combo
      else if (M.buf && M.t >= m.wind + m.act + m.rec * 0.35 && M.run) startMove(M.w, 1, false);
      else if (M.t >= T) { P.mv280 = null; P.atkT = 0; }
      if (rolling) { P.mv280 = null; P.atkT = 0; } }
    else if (press && !P.block280) { var fast = (E && E.wasSprint) || (E && E.st === '' && E.lastRoll !== undefined && E.lastRoll > G.t - 0.35) || P.sp > 5; startMove(P.wpn, 0, fast); }
    else P.atkT = 0;
    if (E && rolling) E.lastRoll = G.t; };
  /* moving while you swing: a step into each hit, turning a little in the wind-up; blocking walks */
  var ef = ERFOOT279; ERFOOT279 = function (dt, mi, held, mul) { var r = ef.apply(this, arguments), E = P.er279, M = P.mv280;
    if (M && E && E.st === '' && P.ground) { var m = M.m, w = M.t < m.wind, a = M.t < m.wind + m.act; if (w && mi.m > 0.3) P.a += clamp(angDiff(P.a, Math.atan2(mi.x, mi.z)), -6.3 * dt, 6.3 * dt);
      var lg = w ? m.lunge * 0.35 : a ? m.lunge : 0; P.vx = Math.sin(P.a) * lg; P.vz = Math.cos(P.a) * lg; E.spd = lg; E.mvA = P.a; P.sp = lg; }
    else if (P.block280 && E && E.st === '') { var s = Math.hypot(P.vx, P.vz), cap = 1.5; if (s > cap) { P.vx *= cap / s; P.vz *= cap / s; E.spd = cap; } P.sp = Math.min(s, cap); }
    return r; };
  /* L2 blocks: hits from in front (fists, bats, claws, bites) do a tenth of the damage and only rock you; bullets still hurt */
  var sh0 = shoot; shoot = function () { G.shot280 = 1; try { return sh0.apply(this, arguments); } finally { G.shot280 = 0; } };
  var hp1 = hurtPlayer; hurtPlayer = function (dmg, by) { if (P && P.block280 && by && typeof by === 'object' && !G.shot280 && by.x !== undefined) { var a = Math.atan2(by.x - P.x, by.z - P.z);
      if (Math.abs(angDiff(P.a, a)) < 1.4) { var r = hp1.call(this, dmg * 0.1, by); P.hurtT = Math.min(P.hurtT, 0.1); P.x -= Math.sin(a) * 0.25; P.z -= Math.cos(a) * 0.25; sfx.play('hit'); addFx({ k: 'spark', x: P.x + Math.sin(a) * 0.5, y: P.y + 1.3, z: P.z + Math.cos(a) * 0.5, life: 0.25 }); return r; } }
    return hp1.apply(this, arguments); };
  /* the poses: each move goes from where the arms were, to its wind-up, through the hit, and back */
  var PZ = {
    jabL: [{ sh0: [0.7, 0.15, 0], el0: 1.7, tw: -0.15 }, { sh0: [1.55, 0, 0], el0: 0.1, tw: 0.3, ln: 0.1 }, 1],
    crossR: [{ sh1: [0.7, 0.15, 0], el1: 1.7, tw: 0.2 }, { sh1: [1.55, -0.05, 0], el1: 0.1, tw: -0.45, ln: 0.18 }, 1],
    hookL: [{ sh0: [0.9, 0.9, 0], el0: 1.5, tw: -0.3 }, { sh0: [1.35, -0.3, 0.3], el0: 1.4, tw: 0.55 }, 1],
    upper: [{ sh1: [0.2, 0.2, 0], el1: 1.5, ln: 0.25, tw: 0.2 }, { sh1: [2.5, 0, 0], el1: 1.3, ln: -0.2, tw: -0.3 }, 1],
    slashR: [{ sh1: [1.2, 0.9, -0.3], el1: 1.0, tw: 0.35 }, { sh1: [1.3, -0.7, 0.3], el1: 0.3, tw: -0.5, ln: 0.12 }],
    slashL: [{ sh1: [1.3, -0.7, 0.3], el1: 1.3, tw: -0.4 }, { sh1: [1.2, 0.9, -0.3], el1: 0.3, tw: 0.45, ln: 0.1 }],
    stab: [{ sh1: [0.5, 0.2, 0], el1: 1.9, tw: 0.25 }, { sh1: [1.5, 0, 0], el1: 0.05, tw: -0.25, ln: 0.25 }],
    swingR: [{ sh1: [2.6, -0.5, -0.4], el1: 1.3, tw: -0.45, sh0: [1.2, -0.2, 0], el0: 1.0 }, { sh1: [0.7, 0.4, 0.5], el1: 0.2, tw: 0.45, ln: 0.15, sh0: [0.6, 0.3, 0], el0: 0.6 }],
    swingL: [{ sh1: [1.0, 0.9, 0.4], el1: 1.2, tw: 0.5, sh0: [0.8, 0.4, 0], el0: 0.8 }, { sh1: [1.2, -0.8, -0.4], el1: 0.2, tw: -0.5, ln: 0.12, sh0: [1.1, -0.3, 0], el0: 0.5 }],
    over: [{ sh1: [3.0, 0.1, 0], el1: 1.2, sh0: [2.9, -0.1, 0], el0: 1.2, ln: -0.15 }, { sh1: [0.8, 0, 0], el1: 0.2, sh0: [0.8, 0, 0], el0: 0.2, ln: 0.35 }] };
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function L(a, b, t) { return a + (b - a) * t; }
  function poseMove(Q, M) { var m = M.m, z = PZ[m.pose] || PZ.crossR, A = z[0], B = z[1], kw = sm(M.t / m.wind), ks = sm((M.t - m.wind) / m.act), kr = sm((M.t - m.wind - m.act) / m.rec);
    var rest = { sh0: Q.sh[0].slice(), sh1: Q.sh[1].slice(), el0: Q.el[0], el1: Q.el[1], tw: Q.twist || 0, ln: Q.lean || 0 };
    if (z[2]) { rest.sh0 = [0.8, 0.2, 0]; rest.el0 = 1.7; rest.sh1 = [0.8, 0.2, 0]; rest.el1 = 1.7; } // fists up
    function val(k) { var r = rest[k], a = A[k] !== undefined ? A[k] : r, b = B[k] !== undefined ? B[k] : a;
      if (Array.isArray(r)) return r.map(function (x, i) { var av = a[i] !== undefined ? a[i] : x, bv = b[i] !== undefined ? b[i] : av; return L(L(L(x, av, kw), bv, ks), x, kr); });
      return L(L(L(r, a, kw), b, ks), r, kr); }
    Q.sh[0] = val('sh0'); Q.sh[1] = val('sh1'); Q.el[0] = val('el0'); Q.el[1] = val('el1'); Q.twist = val('tw'); Q.lean = val('ln'); }
  function poseBlock(Q, W0) { if (W0.mesh) { Q.sh[1] = [1.5, -0.2, 0.9]; Q.el[1] = 1.2; Q.sh[0] = [1.3, -0.3, 0]; Q.el[0] = 1.4; } else { Q.sh[0] = [1.45, 0.35, 0.3]; Q.sh[1] = [1.45, 0.35, -0.3]; Q.el[0] = Q.el[1] = 2.0; } Q.lean = 0.12; Q.hp = 0.15; }
  var po = poseOfPlayer; poseOfPlayer = function () { var Q = po.apply(this, arguments), E = P.er279; if (P.state !== 'foot' || P.swim || (E && (E.st === 'roll' || E.st === 'back'))) return Q;
    if (P.mv280) poseMove(Q, P.mv280); else if (P.block280) poseBlock(Q, WPN[P.wpn] || WPN.fists); return Q; };

  /* ---------- people: they do not walk through each other (or you), step round each other, turn smoothly,
     and the ones fighting you circle and wind up before they hit (so a roll or a block can beat it) ---------- */
  var CELL = 2, GRID = {};
  function movable(p) { return !p.dead && !p.inVeh && !p.ctl && !p.fixY && !p.pole253 && !p.seat && !(p.downT > 0) && !p.sit && p.state !== 'idle' && p.state !== 'event'; }
  function solid(p) { return !p.dead && !p.inVeh && !(p.downT > 0) && !p.pole253; }
  var sp0 = stepPeds; stepPeds = function (dt) { var r = sp0.apply(this, arguments); try { people(dt); } catch (e) {} return r; };
  function people(dt) { GRID = {}; var near = [], i, j, p, q, ins = G.interior;
    for (i = 0; i < PEDS.length; i++) { p = PEDS[i]; if (!solid(p)) continue; if (ins ? !p.inside : p.inside) continue; if (dist2(p.x, p.z, P.x, P.z) > 90 * 90) continue; near.push(p); var k = Math.floor(p.x / CELL) + ',' + Math.floor(p.z / CELL); (GRID[k] = GRID[k] || []).push(p); }
    for (i = 0; i < near.length; i++) { p = near[i];
      // a hit that was wound up lands now, if you are still there and in front
      if (p.hitAt280 > 0) { p.hitAt280 -= dt; if (p.hitAt280 <= 0 && P.state === 'foot' && !p.dead && !(p.downT > 0)) { var dd = Math.hypot(P.x - p.x, P.z - p.z), fa = Math.abs(angDiff(p.a, Math.atan2(P.x - p.x, P.z - p.z))); if (dd < 1.8 && fa < 1.2) hurtPlayer(p.hitD280, p); } }
      if (p.state === 'fight' && !p.wpn && Math.hypot(P.x - p.x, P.z - p.z) < 3) p.a += clamp(angDiff(p.a, Math.atan2(P.x - p.x, P.z - p.z)), -7 * dt, 7 * dt); // squared up to you
      if (!movable(p)) continue;
      var cx = Math.floor(p.x / CELL), cz = Math.floor(p.z / CELL), f = [Math.sin(p.a), Math.cos(p.a)], spd = Math.hypot(p.vx, p.vz), ax = 0, az = 0;
      for (var gx = cx - 1; gx <= cx + 1; gx++) for (var gz = cz - 1; gz <= cz + 1; gz++) { var C = GRID[gx + ',' + gz]; if (!C) continue;
        for (j = 0; j < C.length; j++) { q = C[j]; if (q === p) continue; var dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz) || 0.001, min = 0.66;
          if (d < min) { var push = (min - d) * (movable(q) ? 0.5 : 1); ax += dx / d * push; az += dz / d * push; } // apart
          if (spd > 0.5 && d < 2.2) { var fw = -(dx * f[0] + dz * f[1]), lat = -(dx * f[1] - dz * f[0]); if (fw > 0 && Math.abs(lat) < 0.75) { var side = lat > 0 ? -1 : 1; if (Math.abs(lat) < 0.05) side = p.id < 0.5 ? 1 : -1; p.vx += f[1] * side * 2.2 * dt * (2.2 - d); p.vz += -f[0] * side * 2.2 * dt * (2.2 - d); if (fw < 1) { p.vx *= 1 - dt * 2; p.vz *= 1 - dt * 2; } } } } } // step round someone in the way
      if (P.state === 'foot' && !P.swim) { var px = p.x - P.x, pz = p.z - P.z, pd = Math.hypot(px, pz) || 0.001; if (pd < 0.7) { ax += px / pd * (0.7 - pd); az += pz / pd * (0.7 - pd); } } // not through Cumhead either
      if (ax || az) { var nx = p.x + ax, nz = p.z + az, c = collide(nx, nz, 0.3, p.y, 1.7); nx += c.x; nz += c.z; if (!isWaterK(kAt(nx, nz))) { p.x = nx; p.z = nz; } } } }
})();
