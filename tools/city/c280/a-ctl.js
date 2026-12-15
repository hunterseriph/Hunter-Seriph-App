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
