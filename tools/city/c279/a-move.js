/* ---------- update 279: Cumhead moves like Elden Ring on foot (his ask: "use that in cum city nights", after Dark Loads 278).
   The numbers are Elden Ring's own, as the ELDEN RING Combat Rewrite (Funny-Bones and contributors, MIT licence) reads them
   out of the game and checks them in its tests; where the game's files say nothing it uses its estimates.
   - Walk 1.5 m/s (the stick tilted under 55%), run 4.012, sprint 6.035. The speed rises at 26 m/s every second and falls at 32.
   - You run where you face and steer toward the stick: 1080 degrees a second running, 480 sprinting (sprints curve).
   - The run button is Elden Ring's dodge button: hold it (a third of a second) to sprint, tap it to roll the way the stick
     points (3.65 m, 13 frames of i-frames from the first frame), or with the stick still to backstep (2.5 m, 7 frames).
     Aiming, the roll goes four ways round where you aim and you keep facing it (4.41 m to the sides).
   - Let go of the stick out of a sprint and you skid to a stop.
   - Jump: a 6-frame squat with the feet down, then up to 1.13 m; standing it goes straight up, moving it goes that way at
     that speed, committed once you leave the ground. Land with the stick held and you run straight on.
   - Gravity 18, falling no faster than 40 m/s; a heavy landing from 8 m, fall damage from 16 m (30% to 90% of your health),
     a fall of 20 m kills. Swimming is as it was. ---------- */
(function () {
  var ER = window.ER279 = { tap: 0.33, walkT: 0.55, walk: 1.5, run: 4.012, sprint: 6.035, back: 3.1, side: 3.4, acc: 26, dec: 32, turnRun: 18.85, turnSprint: 8.38,
    roll: { len: 0.8, can: 0.6, inv: 0.433, d: 3.65, side: 4.41, mv: 0.52 }, bstep: { len: 0.6, can: 0.45, inv: 0.233, d: 2.5, mv: 0.38 },
    squat: 0.2, jumpV: 6.5, grav: 18, term: 40, stepH: 0.35, heavy: 8, dmg: 16, die: 20 };
  function ease(u) { return 1 - Math.pow(1 - u, 2.2); }
  function turn(a, b, k) { var d = angDiff(a, b); return a + Math.max(-k, Math.min(k, d)); }
  function aimYaw() { return P.target ? Math.atan2(P.target.x - P.x, P.target.z - P.z) : CAM.yaw; }
  window.POSE279 = { roll: poseRoll, back: poseBack };
  function dodge(E, wl, wa) { if (window.STAM315 && !STAM315('roll')) { E.buf = 0; return; } E.t = 0; E.buf = 0;
    if (wl > 0.15) { P.a = wa; E.st = 'roll'; E.R = ER.roll; E.d = ER.roll.d; E.ra = wa; } /* update 314 (his ask): he turns the way the stick points and rolls that way, locked on or not (it was four ways round the enemy, always facing them) */
    else { E.st = 'back'; E.R = ER.bstep; E.d = ER.bstep.d; E.ra = P.a + Math.PI; }
    E.spd = 0; sfx.play('jump'); }
  function jump(E, wl, wa, sprint, mul) { var sp = 0, ja = P.a; E.runJ = 0;
    if (wl > 0.15) { var walking = wl < ER.walkT; sp = (sprint ? ER.sprint : walking ? ER.walk : ER.run) * mul; ja = wa;
      if (P.aim && P.lock280) { /* update 314: locked on he jumps the way the stick points; out of a run he stays turned that way */ if (sprint) { P.a = wa; E.runJ = 1; } else if (!walking) { var rl = Math.cos(angDiff(aimYaw(), wa)); sp = (rl > 0.707 ? ER.run : rl < -0.707 ? ER.back : ER.side) * mul; } }
      else if (P.aim) { var la = aimYaw(), q = Math.round(angDiff(la, wa) / (Math.PI / 2)); ja = la + q * Math.PI / 2; if (!walking && Math.abs(q) === 2) sp = ER.back * mul; else if (!walking && q) sp = ER.side * mul; } else P.a = wa; }
    E.st = 'squat'; E.t = ER.squat; E.jvx = Math.sin(ja) * sp; E.jvz = Math.cos(ja) * sp; }
  function land(E, drop, wl) { var hard = 0;
    if (drop >= ER.die) { hurtPlayer(SV.maxHp * 3, 'fall'); hard = 1; }
    else if (drop >= ER.dmg) { hurtPlayer(SV.maxHp * (0.3 + 0.6 * (drop - ER.dmg) / (ER.die - ER.dmg)), 'fall'); hard = 1; }
    if (hard || drop >= ER.heavy) { E.st = 'land'; E.t = E.landLen = hard ? 1.0 : 0.9; P.vx = P.vz = 0; E.spd = 0; sfx.play('land'); CAM.shake = Math.max(CAM.shake, 0.5); }
    else if (E.jump && wl > 0.15) { E.landT = E.landLen = 0.12; E.spd = Math.hypot(P.vx, P.vz); } // the stick held: run straight on
    else if (drop > 0.6) { E.st = 'land'; E.t = E.landLen = E.jump ? 0.25 : 0.3; P.vx *= 0.3; P.vz *= 0.3; E.spd = 0; }
    E.jump = 0; }
  /* on foot, out of the water: everything up to moving and colliding */
  window.ERFOOT279 = function (dt, mi, held, mul) {
    var E = P.er279 || (P.er279 = { st: '', t: 0, spd: 0, hold: 0 }), wl = mi.m, wa = wl > 0.15 ? Math.atan2(mi.x, mi.z) : P.a, free = !G.cut && !G.talk && !(P.ragT > 0), lk = !!(P.aim && P.lock280 && P.target === P.lock280);
    E.landT = Math.max(0, (E.landT || 0) - dt); P.erInv = 0;
    // the run button: tapped it dodges (when you let go), held it sprints
    if (held && !E.down) { E.down = 1; E.hold = 0; } if (held) E.hold += dt;
    var tap = false; if (!held && E.down) { E.down = 0; tap = E.hold < ER.tap; }
    var jumpP = KIT.pressed('a') && free;
    var sprint = false;
    if (P.ragT > 0 || P.hurtT > 0.3) { E.st = E.st === 'land' ? 'land' : ''; P.vx += (0 - P.vx) * Math.min(1, 10 * dt); P.vz += (0 - P.vz) * Math.min(1, 10 * dt); E.spd = Math.hypot(P.vx, P.vz); }
    else if (E.st === 'roll' || E.st === 'back') { var R = E.R, t0 = E.t; E.t += dt; var u0 = Math.min(1, t0 / R.mv), u1 = Math.min(1, E.t / R.mv), step = (ease(u1) - ease(u0)) * E.d;
      P.vx = Math.sin(E.ra) * step / dt; P.vz = Math.cos(E.ra) * step / dt; if (E.t <= R.inv) P.erInv = 1; if (tap) E.buf = 1;
      if (!P.ground && E.t > 0.1) { E.st = ''; E.jump = 0; } // rolled off an edge
      else if (E.t >= R.can) { var was = E.st;
        if (E.buf && free) dodge(E, wl, wa);
        else if (jumpP && P.ground) { E.st = ''; jump(E, wl, wa, false, mul); }
        else if (wl > 0.15) { E.st = ''; E.spd = was === 'back' ? 0 : ER.run * mul; }
        else if (E.t >= R.len) { E.st = ''; E.spd = 0; P.vx = P.vz = 0; } } }
    else if (E.st === 'skid') { E.t -= dt; var sk = Math.max(0, E.v - 14 * (0.55 - E.t)); P.vx = Math.sin(lk ? E.mvA : P.a) * sk; P.vz = Math.cos(lk ? E.mvA : P.a) * sk; E.spd = sk;
      if (E.t < 0.25 && (wl > 0.15 || tap)) { E.st = ''; if (tap && free) dodge(E, wl, wa); } else if (E.t <= 0) { E.st = ''; E.spd = 0; } }
    else if (E.st === 'squat') { E.t -= dt; P.vx = E.jvx * 0.6; P.vz = E.jvz * 0.6;
      if (E.t <= 0) { E.st = ''; E.jump = 1; P.vy = ER.jumpV; P.ground = 0; E.top = P.y; P.vx = E.jvx; P.vz = E.jvz; sfx.play('jump'); } }
    else if (E.st === 'land') { E.t -= dt; P.vx = P.vz = 0; E.spd = 0; if (E.t <= 0 || (E.t < E.landLen * 0.4 && (wl > 0.15 || tap))) { E.st = ''; if (tap && free && P.ground) dodge(E, wl, wa); } }
    else if (!P.ground) { /* in the air: committed */ }
    else { // free on the ground
      sprint = held && E.hold >= ER.tap && wl > 0.15 && (!P.aim || lk) && free && !(window.STAM315 && !STAM315('run', dt)); /* update 314 (his ask): he can run while locked on */
      var walking = wl < ER.walkT, rel = P.aim && wl > 0.15 ? Math.cos(angDiff(aimYaw(), wa)) : 1;
      var want = wl <= 0.15 || !free ? 0 : (sprint ? ER.sprint : walking ? ER.walk : P.aim ? (rel > 0.707 ? ER.run : rel < -0.707 ? ER.back : ER.side) : ER.run) * mul;
      if (E.landT > 0) want = Math.max(want, E.spd);
      E.spd += Math.max(-ER.dec * dt, Math.min(ER.acc * dt, want - E.spd));
      if (P.aim && !(lk && sprint)) { if (!lk && !(E.turnT > 0)) P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming: move where the stick says, facing where you aim
      else if (lk && free) { E.mvA = turn(E.mvA === undefined ? wa : E.mvA, wa, dt * ER.turnSprint); P.a = turn(P.a, E.mvA, dt * ER.turnRun); } // update 314: running while locked on he turns and runs where you point
      else if (wl > 0.15 && free) { P.a = turn(P.a, wa, dt * (sprint ? ER.turnSprint : ER.turnRun)); E.mvA = P.a; } // run where you face, steering toward the stick
      if (E.mvA === undefined) E.mvA = P.a;
      P.vx = Math.sin(E.mvA) * E.spd; P.vz = Math.cos(E.mvA) * E.spd;
      if (E.wasSprint && wl <= 0.15 && E.spd > ER.run * mul + 0.5 && !tap) { E.st = 'skid'; E.t = 0.55; E.v = E.spd; }
      else if (tap && free) dodge(E, wl, wa);
      else if (jumpP) jump(E, wl, wa, E.wasSprint, mul); }
    E.wasSprint = sprint; P.sprint279 = sprint;
    E.turnT = E.st === 'roll' ? 0.3 : Math.max(0, (E.turnT || 0) - dt); if (P.ground && E.st !== 'squat') E.runJ = 0;
    if (P.aim && E.st !== 'roll' && !(lk && (sprint || E.st === 'skid' || E.runJ))) P.a = lk || E.turnT > 0 ? turn(P.a, aimYaw(), dt * 14) : aimYaw(); // update 314: out of a roll or a run he turns back to them instead of snapping round
    P.sp = Math.hypot(P.vx, P.vz);
    // gravity, falling, water, landing
    var g = standY(P.x, P.z, P.y), wy = waterY(P.x, P.z);
    if (E.st !== 'squat') { P.vy = Math.max(-ER.term, P.vy - ER.grav * dt); P.y += P.vy * dt; }
    if (wy > -50 && P.y < wy - 0.9 && g < wy - 1.2) { P.swim = 1; P.y = wy - 0.9; P.vy = 0; P.ground = 0; E.st = ''; E.jump = 0; return; } else P.swim = 0;
    if (P.ground && P.vy <= 0 && P.y > g && P.y - g <= ER.stepH) P.y = g; // down a kerb or a step without leaving the ground
    if (P.y <= g) { if (!P.ground) land(E, (E.top === undefined ? P.y : Math.max(E.top, P.y)) - g, wl); P.y = g; P.vy = 0; P.ground = 1; E.top = undefined; }
    else if (P.y > g + 0.05) { if (P.ground) { E.top = P.y; if (E.st === 'skid') E.st = ''; } P.ground = 0; E.top = Math.max(E.top === undefined ? P.y : E.top, P.y); }
  };
  /* rolls dodge what hits you, except falling, fire and coming off a bike */
  var hp0 = hurtPlayer; hurtPlayer = function (dmg, by) { if (P && P.erInv && by !== 'fall' && by !== 'fire' && by !== 'bail' && by !== 'bike') return; return hp0.apply(this, arguments); };
  /* the poses: the dive roll, the backstep hop, the squat, the tucked jump, the landing, the skid (Dark Loads' Elden Ring poses) */
  function sm(a, b, t) { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function tumble(Q, ang, c) { Q.bp = ang; Q.bodyY = c - c * Math.cos(ang); Q.bodyZ = -c * Math.sin(ang); }
  function poseRoll(Q, k) { var dive = 1.35, c = 0.78; // turned round the middle of Cumhead: his big head stays above the pavement
    if (k < 0.18) { var a = sm(0, 0.18, k); tumble(Q, a * dive, c); Q.bodyY += 0.12 * Math.sin(a * Math.PI); Q.hip = [lerp(0.3, -0.2, a), lerp(0.2, -0.5, a)]; Q.kn = [lerp(0.6, 0.3, a), lerp(0.4, 0.5, a)]; Q.sh[0] = [lerp(0.4, 1.6, a), 0.3]; Q.sh[1] = [lerp(0.4, 1.4, a), 0.3, 0.2]; Q.el = [0.6, 0.6]; Q.y = -0.12 * a; }
    else if (k < 0.56) { var b = sm(0.18, 0.56, k); tumble(Q, lerp(dive, Math.PI * 2, b), c * (1 - 0.3 * Math.sin(b * Math.PI))); Q.y = -0.3; Q.hip = [1.5, 1.4]; Q.kn = [2.1, 2.1]; Q.sh[0] = [1.2, 0.2]; Q.sh[1] = [1.1, 0.2, 0.2]; Q.el = [2.0, 2.0]; Q.hp = 0.5; }
    else if (k < 0.78) { var d = sm(0.56, 0.78, k); Q.bp = 0; Q.bodyY = 0; Q.bodyZ = 0; Q.y = lerp(-0.34, -0.22, d); Q.hip = [lerp(1.3, 0.9, d), lerp(0.4, 0.2, d)]; Q.kn = [lerp(1.9, 1.3, d), lerp(1.2, 0.7, d)]; Q.lean = lerp(0.6, 0.35, d); Q.sh[0] = [0.5, 0.5]; Q.sh[1] = [0.6, 0.4, 0.2]; Q.el = [0.9, 0.8]; Q.hp = -0.3; }
    else { var r = sm(0.78, 1, k); Q.bp = 0; Q.bodyY = 0; Q.bodyZ = 0; Q.y = lerp(-0.22, -0.04, r); Q.hip = [lerp(0.9, 0.15, r), lerp(0.2, 0.05, r)]; Q.kn = [lerp(1.3, 0.2, r), lerp(0.7, 0.15, r)]; Q.lean = lerp(0.35, 0.08, r); Q.sh[0] = [lerp(0.5, 0.1, r), lerp(0.5, 0.15, r)]; Q.el = [lerp(0.9, 0.3, r), lerp(0.8, 0.5, r)]; } }
  function poseBack(Q, k) { var up = sm(0, 0.12, k) * (1 - sm(0.62, 1, k)), air = k > 0.12 && k < 0.5 ? Math.sin((k - 0.12) / 0.38 * Math.PI) : 0;
    Q.bodyY = 0.14 * air; Q.y = -0.3 * up - 0.04; Q.lean = 0.38 * up + 0.05; Q.hp = -0.35 * up;
    Q.hip = [lerp(0.1, 1.0, up), lerp(0.05, 0.75, up)]; Q.kn = [lerp(0.15, 1.5, up), lerp(0.1, 1.2, up)];
    Q.sh[0] = [lerp(0.1, 0.25, up), lerp(0.1, 1.25, up)]; Q.sh[1] = [lerp(0.4, 0.35, up), lerp(0.2, 1.1, up), 0.2]; Q.el = [lerp(0.3, 0.45, up), lerp(0.5, 0.45, up)]; }
  var po = poseOfPlayer; poseOfPlayer = function () { var E = P.er279, Q = po.apply(this, arguments);
    if (!E || P.state !== 'foot' || P.swim || P.ragT > 0 || G.seat) return Q;
    if (E.st === 'roll') { Q = pose0(); poseRoll(Q, Math.min(1, E.t / E.R.len)); return Q; }
    if (E.st === 'back') { Q = pose0(); poseBack(Q, Math.min(1, E.t / E.R.len)); return Q; }
    if (P.atkT > 0 || P.aim) return Q;
    if (E.st === 'squat') { var q = Math.min(1, (ER.squat - E.t) / 0.1); Q.y = -0.16 * q; Q.kn = [0.9 * q + 0.1, 0.8 * q + 0.1]; Q.hip = [0.6 * q, 0.5 * q]; Q.lean = 0.3 * q; Q.sh[0] = [-0.5 * q, 0.2]; Q.sh[1] = [-0.3 * q, 0.2, 0.1]; }
    else if (!P.ground && E.jump) { var up = P.vy > 0 ? 1 : Math.max(0, 1 + P.vy / 6); Q.hip = [lerp(0.5, 1.35, up), lerp(-0.1, 0.1, up)]; Q.kn = [lerp(0.8, 1.7, up), lerp(0.5, 1.2, up)]; Q.sh[0] = [0.4, 0.9]; Q.sh[1] = [0.3, 0.8, 0.2]; Q.el = [0.6, 0.6]; Q.lean = 0.12; }
    else if (E.st === 'land' || E.landT > 0) { var lk = E.st === 'land' ? Math.min(1, E.t / Math.min(0.3, E.landLen)) : E.landT / 0.12 * 0.5; Q.y = -0.3 * lk; Q.kn = [1.3 * lk, 1.15 * lk]; Q.hip = [0.95 * lk, 0.8 * lk]; Q.lean = 0.35 * lk; Q.sh[0] = [0.3, 0.6 * lk]; }
    else if (E.st === 'skid') { var sk = Math.min(1, E.t / 0.25); Q.y = -0.08 * sk; Q.lean = -0.32 * sk; Q.hp = 0.15 * sk; Q.hip = [0.55 * sk, -0.45 * sk]; Q.kn = [0.35 * sk, 0.25 * sk]; Q.sh[0] = [0.6 * sk, 0.4]; Q.el[0] = 0.7 * sk; }
    else if (P.sprint279 && P.sp > 4.6) { Q.lean = Math.max(Q.lean, 0.3); }
    return Q; };
})();
