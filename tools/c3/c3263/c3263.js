/* ---------- update 263 (his ask: the new cast cameo in the games they don't play in): Jizzelle, Big Wad and Dribbles are
   locked up in Blumhead's castle, one on each of three floors. Find them in their room, press A by them (or walk up) and
   they join you for the rest of that floor, fighting with their own throw. They can't be hurt.
   E1 F2 THE KITCHENS: JIZZELLE, popping champagne corks.
   E1 F3 THE CHAPEL: BIG WAD, throwing Nattyboro's glowing spanner (it goes out through foes and comes back).
   E2 F2 THE LIBRARY: DRIBBLES, burning anything close with his green exhaust flames.
   Their frames are the Grinding of Cumhead's chibis (tools/c3/c3263/sprites263.py). ---------- */
(function () {
  var SP = __C3263_SPR__, IMG = new Image(), TEX = null; IMG.src = '__C3263_SHEET__';
  var WHO = { 1: 'jizzelle', 2: 'bigwad', 5: 'dribbles' }, PRE = { jizzelle: 'chjz', bigwad: 'chbw', dribbles: 'chdb' }, NAME = { jizzelle: 'JIZZELLE', bigwad: 'BIG WAD', dribbles: 'DRIBBLES' };
  var LINES = {
    jizzelle: { see: 'JIZZELLE: DARLING! GET THESE CUFFS OFF ME.', free: ["JIZZELLE: NOBODY CHAINS UP THE DROP'S OWNER.", "JIZZELLE: STICK CLOSE. I'LL POP ANYTHING THAT LOOKS AT YOU."], kill: ['JIZZELLE: OFF THE LIST.', 'JIZZELLE: CHEERS, SWEETIE.', 'JIZZELLE: THAT ONE WAS FLAT.'], lift: "JIZZELLE: DRINKS ARE ON ME AT THE DROP. GO GET HIM." },
    bigwad: { see: 'BIG WAD: OI. WHO LOCKS UP A MECHANIC?', free: ["BIG WAD: NATTYBORO'S SPANNER. THEY NEVER EVEN TOOK IT OFF ME.", "BIG WAD: YOU SHOOT. I'LL DO THE HEAVY LIFTING."], kill: ['BIG WAD: TIGHTENED.', 'BIG WAD: STRIPPED THAT BOLT.', 'BIG WAD: NEXT.'], lift: "BIG WAD: I'M OFF TO CHECK ON THE BIKES. GIVE BLUMHEAD ONE FROM ME." },
    dribbles: { see: 'DRIBBLES: CUZ! CUZ! OVER HERE!', free: ['DRIBBLES: THEY NICKED THE UNDERGLOW OFF MY SHOES.', "DRIBBLES: I'M ON YOUR TAIL. ANYTHING CLOSE GETS COOKED."], kill: ['DRIBBLES: TOASTED!', 'DRIBBLES: GREEN FLAMES, BABY!', 'DRIBBLES: TOO SLOW!'], lift: 'DRIBBLES: RACE YOU TO THE TOP, CUZ.' } };
  var C = null, PJ = [], CM = null, GM = null;
  function pickLine(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---- where they are: the middle of a room halfway through the floor ---- */
  var gf = genFloor; genFloor = function (n) { gf(n); C = null; PJ = []; var w = WHO[n]; if (!w || ROOMS.length < 3) return;
    var R0 = ROOMS[Math.max(1, Math.min(ROOMS.length - 2, (ROOMS.length >> 1) + 1))], x = tx(R0.cx), z = tx(R0.cy);
    THINGS = THINGS.filter(function (t) { return Math.hypot(t.x - x, t.z - z) > 0.8 || t.k === 'key'; });
    C = { w: w, x: x, z: z, free: 0, saw: 0, cd: 1, quip: 0, step: 0, throwT: 0, said: 0 }; };

  /* ---- each frame (stepShots runs once a frame while you play) ---- */
  var ss = stepShots; stepShots = function (dt) { ss(dt); if (!C || !P || G.mode !== 'play') return; var p = P, d = Math.hypot(C.x - p.x, C.z - p.z), L = LINES[C.w];
    if (!C.free) { if (d < 6 && !C.saw && clear(p.x, p.z, C.x, C.z)) { C.saw = 1; msg(L.see); }
      if (d < 1.4 || (d < 2.2 && KIT.pressed('a'))) { C.free = 1; sfx.play('select'); msg(L.free[0]); setTimeout(function () { if (C && C.free) msg(L.free[1]); }, 2600); for (var i = 0; i < 12; i++) FX.push({ k: 'puff', x: C.x + (Math.random() - 0.5), y: 0.3 + Math.random() * 1.2, z: C.z + (Math.random() - 0.5), t: 0.5 }); }
      return; }
    // keep up just ahead of you and to your left, where you can see them
    var bx = p.x + Math.sin(p.a) * 2.7 + Math.cos(p.a) * 1.35, bz = p.z + Math.cos(p.a) * 2.7 - Math.sin(p.a) * 1.35, dx = bx - C.x, dz = bz - C.z, m = Math.hypot(dx, dz);
    if (m > 12) { C.x = bx; C.z = bz; collide(C, 0.25); }
    else if (m > 0.3) { var sp = Math.min(m * 3, C.w === 'dribbles' ? 7 : 5.6) * dt, ox = C.x, oz = C.z; C.x += dx / m * sp; C.z += dz / m * sp; collide(C, 0.25); solidsPush(C, 0.25); collide(C, 0.25); C.step += Math.hypot(C.x - ox, C.z - oz); }
    // fight: the nearest foe they can see
    C.cd -= dt; C.throwT = Math.max(0, C.throwT - dt); var best = null, bd = C.w === 'dribbles' ? 2.6 : 11;
    FOE.forEach(function (f) { if (f.st === 'dead' || f.hp <= 0) return; var e = Math.hypot(f.x - C.x, f.z - C.z); if (e < bd && clear(C.x, C.z, f.x, f.z)) { bd = e; best = f; } });
    if (best && C.cd <= 0) { var ax = best.x - C.x, az = best.z - C.z, am = Math.hypot(ax, az) || 1; C.throwT = 0.3;
      if (C.w === 'jizzelle') { C.cd = 0.9; PJ.push({ k: 'cork', x: C.x, z: C.z, y: 1.1, vx: ax / am * 11, vz: az / am * 11, t: 2, dmg: 22, tgt: best }); sfx.tone('square', 900, 200, 0.08, 0.05); }
      else if (C.w === 'bigwad' && !PJ.some(function (q) { return q.k === 'span'; })) { C.cd = 0.4; PJ.push({ k: 'span', x: C.x, z: C.z, y: 1.0, vx: ax / am * 10, vz: az / am * 10, t: 4, dmg: 34, out: 1, d: 0, hit: [] }); sfx.play('shoot'); }
      else if (C.w === 'dribbles') { C.cd = 0.12; hurtFoe(best, 6); for (var k = 0; k < 3; k++) PJ.push({ k: 'flame', x: C.x + ax / am * 0.3, z: C.z + az / am * 0.3, y: 0.5 + Math.random() * 0.6, vx: ax / am * (3 + Math.random() * 3) + (Math.random() - 0.5), vz: az / am * (3 + Math.random() * 3) + (Math.random() - 0.5), t: 0.35 }); } }
    PJ.forEach(function (q) { q.t -= dt;
      if (q.k === 'cork') { if (q.tgt && q.tgt.st !== 'dead') { var tx2 = q.tgt.x - q.x, tz2 = q.tgt.z - q.z, tm = Math.hypot(tx2, tz2) || 1; q.vx += (tx2 / tm * 11 - q.vx) * Math.min(1, dt * 6); q.vz += (tz2 / tm * 11 - q.vz) * Math.min(1, dt * 6); }
        q.x += q.vx * dt; q.z += q.vz * dt; if (solid(tileOf(q.x), tileOf(q.z))) q.t = 0;
        FOE.forEach(function (f) { if (q.t > 0 && f.st !== 'dead' && Math.hypot(f.x - q.x, f.z - q.z) < (f.boss ? 1.3 : 0.55)) { q.t = 0; hurtFoe(f, q.dmg); if (f.hp <= 0) kq(); for (var i = 0; i < 6; i++) FX.push({ k: 'puff', x: q.x, y: 1.1, z: q.z, t: 0.3 }); } }); }
      else if (q.k === 'span') { if (q.out) { q.x += q.vx * dt; q.z += q.vz * dt; q.d += Math.hypot(q.vx, q.vz) * dt; if (q.d > 9 || solid(tileOf(q.x), tileOf(q.z))) { q.out = 0; q.hit = []; } }
        else { var rx = C.x - q.x, rz = C.z - q.z, rm = Math.hypot(rx, rz); if (rm < 0.5) q.t = 0; else { q.x += rx / rm * 12 * dt; q.z += rz / rm * 12 * dt; } }
        FOE.forEach(function (f) { if (f.st !== 'dead' && q.hit.indexOf(f) < 0 && Math.hypot(f.x - q.x, f.z - q.z) < (f.boss ? 1.4 : 0.6)) { q.hit.push(f); hurtFoe(f, q.dmg); if (f.hp <= 0) kq(); } }); }
      else { q.x += q.vx * dt; q.z += q.vz * dt; q.y += dt * 1.2; } });
    PJ = PJ.filter(function (q) { return q.t > 0; });
    if (best && best.hp <= 0 && C.w === 'dribbles') kq();
    // by the lift
    if (LIFT && !C.said && Math.hypot(tx(LIFT.i) - p.x, tx(LIFT.j) - p.z) < 3) { C.said = 1; msg(L.lift); }
  };
  function kq() { if (!C || G.t < C.quip) return; C.quip = G.t + 6; msg(pickLine(LINES[C.w].kill)); }

  /* ---- drawing them (billboards from their own sheet) and what they throw (glows) ---- */
  function rect(n) { var f = SP[n]; return { t: [(f[0] + 0.02) / IMG.width, (f[1] + 0.02) / IMG.height, (f[2] - 0.04) / IMG.width, (f[3] - 0.04) / IMG.height], w: f[2], h: f[3] }; }
  var hd = hud; hud = function () {
    if (C && P && R3.ok && IMG.complete && IMG.width && G.mode !== 'nogl') { if (!TEX) TEX = R3.texture(IMG);
      var Rr = R3.cam.right, pre = PRE[C.w], moving = C.free && Math.abs(C.step - (C.ls || 0)) > 0.001; C.ls = C.step;
      var n = C.throwT > 0 ? pre + '_d0_o' : moving ? pre + '_d' + (Math.floor(C.step * 3) % 4) : pre + '_d' + (C.free ? 0 : (Math.floor(G.t * 2) % 2 ? 0 : 2));
      if (!CM) CM = new R3.Mesh(); CM.clear(); var r = rect(n), hgt = C.w === 'bigwad' ? 1.35 : C.w === 'dribbles' ? 1.1 : 1.2, w = hgt * r.w / r.h / 2, x = C.x, z = C.z;
      CM.quad([x - Rr[0] * w, 0, z - Rr[2] * w], [x + Rr[0] * w, 0, z + Rr[2] * w], [x + Rr[0] * w, hgt, z + Rr[2] * w], [x - Rr[0] * w, hgt, z - Rr[2] * w], [0, 1, 1, 1, 1, 0, 0, 0], r.t, [0.5, 0.5, 0.5], [-R3.cam.fwd[0], 0, -R3.cam.fwd[2]]);
      R3.draw(CM, TEX, { soft: false });
      if (!GM) GM = new R3.Mesh(); GM.clear(); function sq(x, y, z, s, col) { GM.quad([x - Rr[0] * s, y - s, z - Rr[2] * s], [x + Rr[0] * s, y - s, z + Rr[2] * s], [x + Rr[0] * s, y + s, z + Rr[2] * s], [x - Rr[0] * s, y + s, z - Rr[2] * s], [0, 1, 1, 1, 1, 0, 0, 0], TL('glow'), col, [0, 0, 1], 2); }
      if (!C.free) { [-1, 1].forEach(function (s) { sq(C.x + Rr[0] * s * 0.32, 0.75, C.z + Rr[2] * s * 0.32, 0.07, [0.35, 0.35, 0.38]); }); } // the cuffs
      PJ.forEach(function (q) { if (q.k === 'cork') sq(q.x, q.y, q.z, 0.09, [0.6, 0.48, 0.25]); else if (q.k === 'span') { sq(q.x, q.y, q.z, 0.16, [0.25, 0.6, 0.15]); sq(q.x + Math.sin(G.t * 20) * 0.15, q.y, q.z + Math.cos(G.t * 20) * 0.15, 0.08, [0.45, 0.6, 0.45]); } else sq(q.x, q.y, q.z, 0.14 * Math.max(0.3, q.t / 0.35), Math.random() < 0.5 ? [0.2, 0.6, 0.08] : [0.4, 0.6, 0.2]); });
      if (GM.n) R3.draw(GM, ATT, { lit: false }); }
    hd(); };
  window.__c3cam = { get C() { return C; }, get PJ() { return PJ; } };
})();
