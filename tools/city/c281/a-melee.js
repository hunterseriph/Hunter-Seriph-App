/* ---------- update 281 (his ask): with a melee weapon (fists too) R1 is the light attack, R2 the heavy attack and R3
   locks on; the movesets look less cartoony.
   - Light (R1, C on a keyboard, the HIT button on a touch screen): each weapon's quick combo. Heavy (R2, V on a keyboard,
     hold HIT on a touch screen): each weapon's own heavy pair, slower, harder, they knock people down. Light into heavy
     and heavy into light both chain. Out of a sprint or a roll: a running light attack or a leaping heavy.
   - Lock on (R3, middle mouse or B on a keyboard): the camera keeps the person in view, Cumhead faces them, walks round
     them, rolls and jumps four ways round them; a red mark sits on them. R3 again lets go; it lets go by itself if they go
     down for good or get too far away.
   - The moves: every swing has a wind-up, a snap through the hit and a follow-through, with the whole body in it (the step
     in, the hips and shoulders turning, the knees bending, the head staying on the target), and a swish trail behind the
     weapon or the fist.
   - L2 still blocks with a melee weapon (update 280). ---------- */
(function () {
  // wind / act / rec in seconds; dmg x the weapon's damage; reach m; lunge m/s while it hits; pose; kd knocks down; ring = a shockwave radius; up = throws them up
  var MV = {
    fists: { light: [{ wind: 0.09, act: 0.07, rec: 0.17, dmg: 0.8, reach: 1.45, lunge: 1.6, pose: 'jabL' }, { wind: 0.1, act: 0.08, rec: 0.2, dmg: 1.0, reach: 1.55, lunge: 2.2, pose: 'crossR' },
        { wind: 0.13, act: 0.09, rec: 0.26, dmg: 1.25, reach: 1.45, lunge: 1.6, pose: 'hookL' }, { wind: 0.16, act: 0.1, rec: 0.34, dmg: 1.5, reach: 1.45, lunge: 1.2, pose: 'upper' }],
      heavy: [{ wind: 0.32, act: 0.1, rec: 0.42, dmg: 2.2, reach: 1.6, lunge: 2.6, pose: 'haymaker', kd: 1 }, { wind: 0.4, act: 0.1, rec: 0.5, dmg: 2.6, reach: 1.7, lunge: 1.2, pose: 'smash', kd: 1, ring: 1.8 }],
      run: { wind: 0.12, act: 0.14, rec: 0.36, dmg: 1.6, reach: 1.6, lunge: 7, pose: 'crossR', kd: 1 }, runH: { wind: 0.2, act: 0.16, rec: 0.5, dmg: 2.4, reach: 1.7, lunge: 7.5, pose: 'smash', kd: 1, hop: 1 } },
    knife: { light: [{ wind: 0.08, act: 0.08, rec: 0.15, dmg: 0.8, reach: 1.6, lunge: 1.6, pose: 'slashR' }, { wind: 0.08, act: 0.08, rec: 0.17, dmg: 0.9, reach: 1.6, lunge: 1.6, pose: 'slashL' },
        { wind: 0.12, act: 0.08, rec: 0.26, dmg: 1.3, reach: 1.85, lunge: 3, pose: 'stab' }],
      heavy: [{ wind: 0.3, act: 0.1, rec: 0.42, dmg: 2.3, reach: 2.0, lunge: 6, pose: 'thrust' }, { wind: 0.32, act: 0.2, rec: 0.45, dmg: 2.0, reach: 1.9, lunge: 1.5, pose: 'sweep', kd: 1, ring: 1.9 }],
      run: { wind: 0.1, act: 0.14, rec: 0.34, dmg: 1.5, reach: 1.9, lunge: 7.5, pose: 'stab' }, runH: { wind: 0.18, act: 0.16, rec: 0.48, dmg: 2.4, reach: 2.0, lunge: 8, pose: 'thrust', kd: 1, hop: 1 } },
    bat: { light: [{ wind: 0.2, act: 0.12, rec: 0.28, dmg: 1.0, reach: 2.1, lunge: 1.6, pose: 'swingR' }, { wind: 0.18, act: 0.12, rec: 0.3, dmg: 1.05, reach: 2.1, lunge: 1.6, pose: 'swingL' },
        { wind: 0.22, act: 0.12, rec: 0.34, dmg: 1.2, reach: 2.1, lunge: 1.8, pose: 'swingR' }],
      heavy: [{ wind: 0.4, act: 0.1, rec: 0.55, dmg: 2.0, reach: 2.2, lunge: 1.2, pose: 'over', kd: 1, ring: 1.6 }, { wind: 0.42, act: 0.12, rec: 0.6, dmg: 2.5, reach: 2.2, lunge: 1.4, pose: 'golf', kd: 1, up: 1 }],
      run: { wind: 0.16, act: 0.14, rec: 0.46, dmg: 1.4, reach: 2.2, lunge: 6, pose: 'swingR', kd: 1 }, runH: { wind: 0.22, act: 0.14, rec: 0.6, dmg: 2.4, reach: 2.3, lunge: 6.5, pose: 'over', kd: 1, hop: 1, ring: 1.8 } },
    sausage: { light: [{ wind: 0.24, act: 0.15, rec: 0.32, dmg: 1.0, reach: 2.3, lunge: 1.6, pose: 'swingR' }, { wind: 0.22, act: 0.15, rec: 0.34, dmg: 1.0, reach: 2.3, lunge: 1.6, pose: 'swingL' },
        { wind: 0.26, act: 0.15, rec: 0.36, dmg: 1.2, reach: 2.3, lunge: 1.8, pose: 'swingR' }],
      heavy: [{ wind: 0.44, act: 0.1, rec: 0.6, dmg: 2.1, reach: 2.4, lunge: 0.8, pose: 'over', kd: 1, ring: 2.8 }, { wind: 0.36, act: 0.26, rec: 0.55, dmg: 1.8, reach: 2.4, lunge: 1.2, pose: 'sweep', kd: 1, ring: 2.6 }],
      run: { wind: 0.18, act: 0.16, rec: 0.48, dmg: 1.3, reach: 2.4, lunge: 6, pose: 'swingR', kd: 1 }, runH: { wind: 0.24, act: 0.14, rec: 0.6, dmg: 2.4, reach: 2.4, lunge: 6.5, pose: 'over', kd: 1, hop: 1, ring: 2.8 } } };
  window.MOVES281 = MV; window.POSE281 = { move: function (Q, M) { return poseMove(Q, M); }, block: function (Q, W0) { return poseBlock(Q, W0); }, setOf: setOf };
  function setOf(w) { return MV[w] || (WPN[w] && WPN[w].swing ? MV.bat : MV.fists); }
  function startMove(w, heavy, i, run) { var S = setOf(w), L = heavy ? S.heavy : S.light, m = run ? (heavy ? S.runH : S.run) : L[i % L.length];
    P.mv280 = { w: w, heavy: heavy, i: run ? -1 : i % L.length, m: m, t: 0, hit: 0, buf: null, run: run }; P.atkT = m.wind + m.act + m.rec; P.cool = 0; TR.length = 0; }
  function strike(M) { var W0 = WPN[M.w] || WPN.fists, m = M.m, dmg = W0.dmg * m.dmg, f = [Math.sin(P.a), Math.cos(P.a)];
    sfx.play(M.heavy ? 'punch' : 'swing');
    meleeHit({ n: W0.n, melee: 1, dmg: dmg, range: m.reach, swing: W0.swing }); // the city's own hit: people, cars, bikes, buffs
    if (m.kd || m.ring) PEDS.forEach(function (p) { if (p.dead || p.inVeh || p.god) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz), inR = m.ring && d < m.ring;
      if (!inR && (d > m.reach + 0.3 || ((dx * f[0] + dz * f[1]) / (d || 1) < 0.3 && d > 0.8))) return; if (inR && d > m.reach + 0.3) hurtPed(p, dmg * 0.5, P, [dx / (d || 1), 0.3, dz / (d || 1)]);
      if (!p.dead && !p.ctl) { p.downT = 1.3; p.vy = m.up ? 6 : 2.6; p.vx = dx / (d || 1) * (m.up ? 2 : 5); p.vz = dz / (d || 1) * (m.up ? 2 : 5); } });
    if (m.ring) { CAM.shake = Math.max(CAM.shake, 0.6); for (var k = 0; k < 6; k++) { var a = k / 6 * Math.PI * 2; addFx({ k: 'smoke', x: P.x + f[0] * 1.1 + Math.sin(a) * 0.6, y: P.y + 0.1, z: P.z + f[1] * 1.1 + Math.cos(a) * 0.6, vy: 0.5, life: 0.6 }); } sfx.play('boom'); }
    else if (m.kd) CAM.shake = Math.max(CAM.shake, 0.35); else CAM.shake = Math.max(CAM.shake, 0.12); }
  /* ---- the buttons: R1 light, R2 heavy (V), R3 lock (middle mouse or B); on a touch screen tap HIT light, hold it heavy ---- */
  var mm = 0; document.addEventListener('mousedown', function (e) { if (e.button === 1) mm = 1; });
  var heavyK = 0, lockK = 0; window.addEventListener('keydown', function (e) { if (e.repeat) return; if (e.code === 'KeyV') heavyK = 1; if (e.code === 'KeyB') lockK = 1; }, true);
  var hitDown = 0, hitT = 0, hitFired = 0;
  function readBtns(dt) { var kbLight = KIT.pressedRaw ? KIT.pressedRaw('x') : KIT.pressed('x'), touch = typeof TOUCHUI === 'function' && TOUCHUI() && !KIT.gamepad, light = gpPressed(5), heavy = gpPressed(7) || heavyK, lock = gpPressed(11) || mm || lockK; heavyK = 0; lockK = 0; mm = 0;
    if (touch) { var h = KIT.heldRaw ? KIT.heldRaw('x') : KIT.held('x'); if (h) { if (!hitDown) { hitDown = 1; hitT = 0; hitFired = 0; } hitT += dt; if (!hitFired && hitT > 0.32) { hitFired = 1; heavy = true; } } else if (hitDown) { hitDown = 0; if (!hitFired) light = true; } }
    else if (kbLight) light = true;
    return { light: light, heavy: heavy, lock: lock }; }
  /* ---- lock on ---- */
  function lockable(p) { var R = (p && p.lockR) || 22; return p && !p.dead && !p.inVeh && p !== P && !(p.ctl && p.noLock) && dist2(p.x, p.z, P.x, P.z) < R * R; }
  function lockList() { var L = PEDS.filter(function (p) { return G.interior ? p.inside : !p.inside; }); return window.LOCKS315 ? L.concat(LOCKS315()) : L; } // update 314: bosses and the people you are fighting too
  function findLock() { var best = null, bs = -1e9, f = [Math.sin(CAM.yaw), Math.cos(CAM.yaw)];
    lockList().forEach(function (p) { if (!lockable(p)) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz); if (d > (p.lockR || 15) || d < 0.3) return; var dot = (dx * f[0] + dz * f[1]) / d; if (dot < 0.2) return;
      var s = dot * 2 - d / 15 + (p.hostile || p.angry || p.state === 'fight' ? 1 : 0); if (s > bs) { bs = s; best = p; } }); return best; }
  /* update 314 (his ask): flick the right stick to lock on to the next one that way (a swipe on a touch screen, a flick of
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
  /* ---- melee goes here ---- */
  var sw = stepWeapon; stepWeapon = function (dt, mi) { var W0 = WPN[P.wpn], E = P.er279, B = readBtns(dt);
    if (P.lock280 && (!lockable(P.lock280) || P.state !== 'foot' || !W0 || !W0.melee)) P.lock280 = null;
    if (!W0 || !W0.melee || P.swim) { P.mv280 = null; P.block280 = 0; return sw.apply(this, arguments); }
    var free = !G.cut && !G.talk && P.state === 'foot';
    if (B.lock && free) { if (P.lock280) { P.lock280 = null; sfx.play('back'); } else { P.lock280 = findLock(); FL.armed = 0; FL.mx = FL.my = 0; if (P.lock280) sfx.play('tick'); } } else if (P.lock280 && free) swapLock(dt);
    P.cool -= dt; P.kick = Math.max(0, P.kick - dt * 6); P.aim = 0; P.target = null;
    var rolling = E && (E.st === 'roll' || E.st === 'back'), want = free ? (B.heavy ? 'h' : B.light ? 'l' : null) : null;
    P.block280 = free && !P.mv280 && !rolling && P.ground && (KIT.held('lb') || gpHeld(6)) ? 1 : 0;
    var M = P.mv280;
    if (M) { M.t += dt; var m = M.m, T = m.wind + m.act + m.rec; P.atkT = Math.max(0.001, T - M.t);
      if (want && M.t > m.wind * 0.5) M.buf = want;
      if (!M.hit && M.t >= m.wind) { M.hit = 1; strike(M); }
      if (M.buf && M.t >= m.wind + m.act + m.rec * 0.4 && !(window.STAM315 && !STAM315(M.buf === 'h' ? 'heavy' : 'light'))) { var hv = M.buf === 'h', ni = M.run ? (hv ? 0 : 1) : hv === M.heavy ? M.i + 1 : (hv ? 0 : 1); startMove(M.w, hv, ni, false); } // the next hit of the combo
      else if (M.t >= T) { P.mv280 = null; P.atkT = 0; }
      if (rolling) { P.mv280 = null; P.atkT = 0; } }
    else if (want && !P.block280 && !(window.STAM315 && !STAM315(want === 'h' ? 'heavy' : 'light'))) { var fast = (E && E.wasSprint) || (E && E.st === '' && E.lastRoll !== undefined && E.lastRoll > G.t - 0.35); startMove(P.wpn, want === 'h', 0, !!fast); }
    else P.atkT = 0;
    if (E && rolling) E.lastRoll = G.t; };
  /* ---- moving: locked on you circle them; while you swing a step into each hit; blocking walks ---- */
  var ef = ERFOOT279; ERFOOT279 = function (dt, mi, held, mul) { var L = P.lock280, a0 = P.aim, t0 = P.target, r;
    if (L) { P.aim = 1; P.target = L; } try { r = ef.apply(this, arguments); } finally { if (L) { P.aim = a0; P.target = t0; } }
    var E = P.er279, M = P.mv280;
    if (M && E && E.st === '' && P.ground) { var m = M.m, w = M.t < m.wind, a = M.t < m.wind + m.act;
      if (L) P.a += clamp(angDiff(P.a, Math.atan2(L.x - P.x, L.z - P.z)), -9 * dt, 9 * dt); else if (w && mi.m > 0.3) P.a += clamp(angDiff(P.a, Math.atan2(mi.x, mi.z)), -6.3 * dt, 6.3 * dt);
      var lg = w ? m.lunge * 0.3 : a ? m.lunge : 0; if (L && Math.hypot(L.x - P.x, L.z - P.z) < 1.1) lg = 0; P.vx = Math.sin(P.a) * lg; P.vz = Math.cos(P.a) * lg; E.spd = lg; E.mvA = P.a; P.sp = lg;
      if (m.hop && !M.hopped && M.t > m.wind * 0.4) { M.hopped = 1; P.vy = 3.2; P.ground = 0; E.jump = 0; } }
    else if (P.block280 && E && E.st === '') { var s = Math.hypot(P.vx, P.vz), cap = 1.5; if (s > cap) { P.vx *= cap / s; P.vz *= cap / s; E.spd = cap; } P.sp = Math.min(s, cap); }
    return r; };
  /* the camera keeps the one you are locked on to in view */
  var sc = stepCamera; stepCamera = function (dt) { var L = P && P.lock280; if (L && P.state === 'foot' && !G.cut) { var la = Math.atan2(L.x - P.x, L.z - P.z); CAM.free = dt + 0.05; CAM.yaw += angDiff(CAM.yaw, la) * Math.min(1, dt * 6); CAM.pit += (-0.22 - CAM.pit) * Math.min(1, dt * 3);
      /* update 314: the view stays on them wherever you run, and the right stick only changes who you are locked on to */ var ks = KIT.stick; KIT.stick = function (i) { return i === 1 ? { x: 0, y: 0, on: false } : ks.apply(this, arguments); }; try { return sc.apply(this, arguments); } finally { KIT.stick = ks; } } return sc.apply(this, arguments); };
  var dh = drawHud; drawHud = function () { var r = dh.apply(this, arguments), L = P && P.lock280; if (L && G.mode === 'play') { var s = R3.project(L.x, (L.y || 0) + (L.lockY || 1.25), L.z); if (s) { var c = KIT.ctx, k = 1 + Math.sin(G.t * 8) * 0.12; c.save(); c.translate(s.x, s.y); c.rotate(Math.PI / 4); c.strokeStyle = '#ff2630'; c.lineWidth = 1.5; c.strokeRect(-4 * k, -4 * k, 8 * k, 8 * k); c.fillStyle = '#ff2630'; c.fillRect(-1, -1, 2, 2); c.restore(); } } return r; };
  /* L2 blocks: hits from in front (fists, bats, claws, bites) do a tenth of the damage and only rock you; bullets still hurt */
  var sh0 = shoot; shoot = function () { G.shot280 = 1; try { return sh0.apply(this, arguments); } finally { G.shot280 = 0; } };
  var hp1 = hurtPlayer; hurtPlayer = function (dmg, by) { if (P && P.block280 && by && typeof by === 'object' && !G.shot280 && by.x !== undefined) { var a = Math.atan2(by.x - P.x, by.z - P.z);
      if (Math.abs(angDiff(P.a, a)) < 1.4) { var r = hp1.call(this, dmg * 0.1, by); P.hurtT = Math.min(P.hurtT, 0.1); P.x -= Math.sin(a) * 0.25; P.z -= Math.cos(a) * 0.25; sfx.play('hit'); addFx({ k: 'spark', x: P.x + Math.sin(a) * 0.5, y: P.y + 1.3, z: P.z + Math.cos(a) * 0.5, life: 0.25 }); return r; } }
    return hp1.apply(this, arguments); };

  /* ---- the poses. Each move: from where Cumhead was, ease into the wind-up (A), snap through the hit (B), overshoot a
     little into the follow-through (C), then settle back. Arms (sh = [forward, out, roll], el = elbow), tw = shoulders
     turning (the hips follow at a third), ln = lean, y = crouch, hip / kn = the legs [left, right], hy = head. ---- */
  var STEP = { hip: [0.55, -0.35], kn: [0.55, 0.25], y: -0.1 }; // the step into a hit: left foot forward, right leg back
  function J(o, b) { var r = {}; for (var k in b) r[k] = b[k]; for (k in o) r[k] = o[k]; return r; }
  var PZ = {
    jabL: [{ sh0: [0.6, 0.2, 0], el0: 1.9, tw: -0.2, y: -0.04 }, J({ sh0: [1.55, 0.02, 0], el0: 0.05, tw: 0.35, ln: 0.12 }, STEP), { sh0: [1.5, 0, 0], el0: 0.15, tw: 0.4, ln: 0.14 }, 1],
    crossR: [{ sh1: [0.6, 0.25, 0], el1: 1.9, tw: 0.35, y: -0.06, hip: [0.2, -0.1], kn: [0.3, 0.2] }, J({ sh1: [1.55, -0.04, 0], el1: 0.05, tw: -0.6, ln: 0.2 }, STEP), { sh1: [1.5, -0.08, 0], el1: 0.12, tw: -0.68, ln: 0.24 }, 1],
    hookL: [{ sh0: [0.9, 1.0, 0], el0: 1.6, tw: -0.45, y: -0.06 }, J({ sh0: [1.35, -0.35, 0.4], el0: 1.45, tw: 0.7, ln: 0.12 }, STEP), { sh0: [1.25, -0.6, 0.45], el0: 1.45, tw: 0.85, ln: 0.1 }, 1],
    upper: [{ sh1: [0.15, 0.25, 0], el1: 1.55, ln: 0.35, tw: 0.3, y: -0.2, kn: [0.7, 0.7], hip: [0.5, 0.4] }, { sh1: [2.6, 0, 0], el1: 1.25, ln: -0.25, tw: -0.35, y: 0.04, kn: [0.1, 0.25], hip: [0.1, -0.2] }, { sh1: [2.8, 0, 0], el1: 1.1, ln: -0.3, tw: -0.4, y: 0.06 }, 1],
    haymaker: [{ sh1: [1.0, 1.25, -0.4], el1: 1.2, tw: 0.75, ln: -0.1, y: -0.1, hip: [0.25, -0.1], kn: [0.45, 0.3], sh0: [1.0, 0.1, 0], el0: 1.7 }, J({ sh1: [1.35, -0.55, 0.4], el1: 0.5, tw: -0.9, ln: 0.3 }, STEP), { sh1: [1.1, -0.9, 0.5], el1: 0.6, tw: -1.1, ln: 0.32 }, 1],
    smash: [{ sh0: [3.0, 0.15, 0], el0: 1.0, sh1: [3.0, 0.15, 0], el1: 1.0, ln: -0.25, y: 0.06, kn: [0.05, 0.05] }, { sh0: [0.9, 0.05, 0], el0: 0.3, sh1: [0.9, 0.05, 0], el1: 0.3, ln: 0.55, y: -0.32, kn: [1.0, 0.9], hip: [0.9, 0.5] }, { sh0: [0.6, 0.1, 0], el0: 0.4, sh1: [0.6, 0.1, 0], el1: 0.4, ln: 0.6, y: -0.36, kn: [1.1, 1.0], hip: [1.0, 0.6] }],
    slashR: [{ sh1: [1.2, 1.0, -0.35], el1: 1.1, tw: 0.45, y: -0.06 }, J({ sh1: [1.3, -0.75, 0.35], el1: 0.25, tw: -0.6, ln: 0.15 }, STEP), { sh1: [1.2, -1.0, 0.4], el1: 0.3, tw: -0.75, ln: 0.16 }],
    slashL: [{ sh1: [1.3, -0.8, 0.35], el1: 1.4, tw: -0.5, y: -0.06 }, J({ sh1: [1.2, 0.95, -0.35], el1: 0.25, tw: 0.55, ln: 0.12 }, STEP), { sh1: [1.1, 1.2, -0.4], el1: 0.3, tw: 0.7, ln: 0.12 }],
    stab: [{ sh1: [0.45, 0.25, 0], el1: 2.0, tw: 0.35, y: -0.08 }, J({ sh1: [1.5, 0, 0], el1: 0.02, tw: -0.35, ln: 0.3 }, STEP), { sh1: [1.55, -0.05, 0], el1: 0.02, tw: -0.4, ln: 0.34 }],
    thrust: [{ sh1: [0.3, 0.3, 0], el1: 2.1, tw: 0.55, ln: -0.05, y: -0.18, kn: [0.6, 0.5], hip: [0.4, 0.2] }, { sh1: [1.55, -0.02, 0], el1: 0.02, tw: -0.5, ln: 0.45, y: -0.22, hip: [0.85, -0.55], kn: [0.8, 0.15] }, { sh1: [1.6, -0.05, 0], el1: 0.02, tw: -0.55, ln: 0.5, y: -0.24 }],
    swingR: [{ sh1: [2.4, -0.55, -0.45], el1: 1.25, tw: -0.6, sh0: [1.4, -0.3, 0], el0: 1.1, y: -0.06, hip: [0.15, -0.1], kn: [0.3, 0.2] }, J({ sh1: [0.85, 0.45, 0.55], el1: 0.15, tw: 0.65, ln: 0.18, sh0: [0.7, 0.35, 0], el0: 0.6 }, STEP), { sh1: [0.75, 0.85, 0.6], el1: 0.25, tw: 0.95, ln: 0.16, sh0: [0.6, 0.6, 0], el0: 0.7 }],
    swingL: [{ sh1: [1.0, 1.0, 0.45], el1: 1.2, tw: 0.7, sh0: [0.8, 0.5, 0], el0: 0.9, y: -0.06 }, J({ sh1: [1.25, -0.8, -0.45], el1: 0.15, tw: -0.65, ln: 0.15, sh0: [1.1, -0.35, 0], el0: 0.5 }, STEP), { sh1: [1.15, -1.05, -0.5], el1: 0.25, tw: -0.9, ln: 0.14, sh0: [1.0, -0.5, 0], el0: 0.6 }],
    over: [{ sh1: [3.05, 0.1, 0], el1: 1.3, sh0: [2.95, -0.1, 0], el0: 1.3, ln: -0.3, y: 0.05, tw: 0.15 }, { sh1: [0.75, 0, 0], el1: 0.15, sh0: [0.75, 0, 0], el0: 0.15, ln: 0.5, y: -0.28, kn: [0.95, 0.85], hip: [0.85, 0.35] }, { sh1: [0.55, 0, 0], el1: 0.2, sh0: [0.55, 0, 0], el0: 0.2, ln: 0.56, y: -0.32, kn: [1.05, 0.95], hip: [0.95, 0.4] }],
    golf: [{ sh1: [0.2, -0.6, -0.3], el1: 0.3, sh0: [0.25, -0.5, 0], el0: 0.3, tw: -0.85, ln: 0.35, y: -0.18, kn: [0.6, 0.6], hip: [0.5, 0.5] }, { sh1: [2.7, 0.4, 0.5], el1: 0.6, sh0: [2.5, 0.3, 0], el0: 0.6, tw: 0.8, ln: -0.25, y: 0.02, kn: [0.1, 0.4], hip: [0.0, 0.3] }, { sh1: [2.9, 0.6, 0.6], el1: 0.8, sh0: [2.7, 0.5, 0], el0: 0.8, tw: 1.0, ln: -0.3, y: 0.04 }],
    sweep: [{ sh1: [1.2, 1.25, -0.4], el1: 0.6, tw: 1.0, ln: 0.2, y: -0.22, kn: [0.8, 0.7], hip: [0.6, 0.5], sh0: [0.8, -0.6, 0], el0: 0.6 }, { sh1: [1.2, -1.2, 0.4], el1: 0.2, tw: -1.25, ln: 0.25, y: -0.26, kn: [0.9, 0.8], hip: [0.7, 0.6], sh0: [0.8, 1.0, 0], el0: 0.4 }, { sh1: [1.1, -1.4, 0.45], el1: 0.3, tw: -1.35, ln: 0.22, y: -0.24 }] };
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function snap(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); } // fast into the hit
  function L(a, b, t) { return a + (b - a) * t; }
  function poseMove(Q, M) { var m = M.m, z = PZ[m.pose] || PZ.crossR, A = z[0], B = z[1], C = z[2] || B, ft = m.rec * 0.35;
    var kw = sm(M.t / m.wind), ks = snap((M.t - m.wind) / m.act), kf = sm((M.t - m.wind - m.act) / ft), kr = sm((M.t - m.wind - m.act - ft) / (m.rec - ft));
    var rest = { sh0: Q.sh[0].slice(), sh1: Q.sh[1].slice(), el0: Q.el[0], el1: Q.el[1], tw: Q.twist || 0, ln: Q.lean || 0, y: Q.y || 0, hip: Q.hip.slice(), kn: Q.kn.slice(), hy: Q.hy || 0 };
    if (z[3]) { rest.sh0 = [0.85, 0.22, 0]; rest.el0 = 1.8; rest.sh1 = [0.85, 0.22, 0]; rest.el1 = 1.8; } // fists up between punches
    function val(k) { var r = rest[k], a = A[k] !== undefined ? A[k] : r, b = B[k] !== undefined ? B[k] : a, c = C[k] !== undefined ? C[k] : b;
      if (Array.isArray(r)) return r.map(function (x, i) { var av = a[i] !== undefined ? a[i] : x, bv = b[i] !== undefined ? b[i] : av, cv = c[i] !== undefined ? c[i] : bv; return L(L(L(L(x, av, kw), bv, ks), cv, kf), x, kr); });
      return L(L(L(L(r, a, kw), b, ks), c, kf), r, kr); }
    Q.sh[0] = val('sh0'); Q.sh[1] = val('sh1'); Q.el[0] = val('el0'); Q.el[1] = val('el1'); Q.twist = val('tw'); Q.lean = val('ln'); Q.y = val('y'); Q.hip = val('hip'); Q.kn = val('kn');
    Q.hy = (Q.hy || 0) - Q.twist * 0.6; // the head stays on the target while the shoulders turn
    if (m.hop && P.vy > 0) { Q.kn = [1.2, 1.0]; Q.hip = [1.0, 0.8]; } }
  function poseBlock(Q, W0) { if (W0.mesh) { Q.sh[1] = [1.5, -0.2, 0.9]; Q.el[1] = 1.2; Q.sh[0] = [1.3, -0.3, 0]; Q.el[0] = 1.4; } else { Q.sh[0] = [1.45, 0.35, 0.3]; Q.sh[1] = [1.45, 0.35, -0.3]; Q.el[0] = Q.el[1] = 2.0; } Q.lean = 0.12; Q.hp = 0.15; Q.y = Math.min(Q.y || 0, -0.06); Q.kn = [Math.max(Q.kn[0], 0.3), Math.max(Q.kn[1], 0.3)]; }
  var po = poseOfPlayer; poseOfPlayer = function () { var Q = po.apply(this, arguments), E = P.er279; if (P.state !== 'foot' || P.swim || (E && (E.st === 'roll' || E.st === 'back'))) return Q;
    if (P.mv280) { poseMove(Q, P.mv280); Q.p281 = 1; } else if (P.block280) poseBlock(Q, WPN[P.wpn] || WPN.fists); return Q; };
  /* ---- the swish: where the hand (and the end of the weapon) went over the last tenth of a second ---- */
  var TR = [];
  var dr0 = drawRig; drawRig = function (rig, x, y, z, yaw, Q) { var out = dr0.apply(this, arguments); if (Q && Q.p281 && !Q.far315 && out && out.hand && P.mv280) { var M = P.mv280, m = M.m;
      if (M.t > m.wind * 0.85 && M.t < m.wind + m.act + m.rec * 0.3) { var h = out.hand, hx = h[12], hy = h[13], hz = h[14], cx = P.x, cy = P.y + 1.35, cz = P.z, dx = hx - cx, dy = hy - cy, dz = hz - cz, l = Math.hypot(dx, dy, dz) || 1, W0 = WPN[M.w] || {}, len = W0.mesh ? (W0.swing ? 0.95 : 0.35) : 0.12;
        TR.push({ a: [hx, hy, hz], b: [hx + dx / l * len, hy + dy / l * len, hz + dz / l * len], t: G.t, heavy: M.heavy }); } } return out; };
  var df = drawFx; drawFx = function () { var r = df.apply(this, arguments); while (TR.length && G.t - TR[0].t > 0.12) TR.shift(); if (TR.length < 2) return r;
    var mh = new R3.Mesh(), tex = TL('white'); for (var i = 1; i < TR.length; i++) { var p = TR[i - 1], q = TR[i], k = 1 - (G.t - q.t) / 0.12, c = q.heavy ? [1, 0.35 * k, 0.3 * k] : [0.95 * k + 0.05, 0.9 * k, 0.85 * k];
      mh.quad(p.a, q.a, q.b, p.b, UV1, tex, c, [0, 1, 0]); mh.quad(p.b, q.b, q.a, p.a, UV1, tex, c, [0, 1, 0]); }
    R3.draw(mh, ATT, { lit: false, add: 1, alpha: 0.55 }); return r; };
})();
