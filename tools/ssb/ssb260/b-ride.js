/* ---------- update 260 (his ask: Jizzelle, Big Wad and Dribbles in every game, with their passives made to fit it).
   In the ball they ride like Cumhead and Laboozie do (their full 3D bodies, running inside the shell), and each gets A:
   - JIZZELLE. Guest List: every drop is worth two. A pops a champagne cork out the back of the ball and the bang shoves
     her forward. Three corks a stage.
   - BIG WAD. Mosh Pit: bumpers don't throw him about, he smashes straight through them. He is heavy and tips slower.
     A throws Nattyboro's glowing spanner the way the camera looks. It flies out and comes back, picking up every drop
     it passes and smashing any bumper it hits.
   - DRIBBLES. Hyper: tips 20% quicker than anyone. A hops the ball, three times before he lands, and his green exhaust
     flames trail behind the ball at speed.
   The A button only shows on the screen for these three. ---------- */
(function () {
  var NEW = ['jizzelle', 'bigwad', 'dribbles'];
  WHO.jizzelle = { n: 'JIZZELLE', s: '', col: [1, 0.78, 0.86] };
  WHO.bigwad = { n: 'BIG WAD', s: '', col: [0.82, 1, 0.82] };
  WHO.dribbles = { n: 'DRIBBLES', s: '', col: [0.85, 1, 0.6] };
  BPAS.jizzelle = 'Guest List: every drop is worth two. A pops a champagne cork and the bang shoves her on. Three a stage.';
  BPAS.bigwad = 'Mosh Pit: smashes straight through bumpers, but he is heavy. A throws Nattyboro\'s spanner. It comes back with every drop it passes.';
  BPAS.dribbles = 'Hyper: tips 20% quicker than anyone. A hops the ball, three times before he lands.';
  var DESC = { jizzelle: 'Brought her own bubbly.', bigwad: 'Fills the ball. Doesn\'t care.', dribbles: 'Put underglow on it.' };
  var ACT = { jizzelle: 'CORK', bigwad: 'SPANNER', dribbles: 'HOP' };
  var isNew = function (w) { return NEW.indexOf(w) >= 0; };

  /* ---- the pad: an A button only for the three who use it ---- */
  var padWho = null; function pad() { var w = isNew(SV.who) ? SV.who : null; if (w === padWho) return; padWho = w;
    KIT.buildPad({ sticks: true, btns: w ? [{ k: 'a', label: 'A', sub: ACT[w] }] : [] }); window.KMX260 = w ? 96 : 8; }

  /* ---- their state each stage ---- */
  var S = { corks: 3, hops: 0, span: null, fx: [], cork: null };
  var ss = startStage; startStage = function (n) { var r = ss.apply(this, arguments); S.corks = 3; S.hops = 0; S.span = null; S.fx = []; S.cork = null; if (R3.ok) BUILD259(); pad(); return r; };
  function fx(x, y, z, vx, vy, vz, t, c, s) { S.fx.push({ x: x, y: y, z: z, vx: vx, vy: vy, vz: vz, t: t, t0: t, c: c, s: s || 0.12 }); }
  function grab(d) { if (d.got) return; d.got = 1; G.got++; SV.drops = (SV.drops || 0) + 1 + (SV.who === 'jizzelle' ? 1 : 0); sfx.play('coin'); if (SV.drops >= 100) { SV.drops -= 100; SV.lives++; G.banner = { t: 2, s: '1 UP' }; sfx.play('power'); } }
  function smash(b) { ST.bumps.splice(ST.bumps.indexOf(b), 1); if (MESH) MESH.free(); MESH = buildMesh(); sfx.play('boom'); KIT.shake(4);
    for (var i = 0; i < 14; i++) { var a = Math.random() * 6.283; fx(b.x, b.y + 0.5, b.z, Math.cos(a) * 5, 3 + Math.random() * 4, Math.sin(a) * 5, 0.6, i % 2 ? [1, 0.15, 0.2] : [1, 1, 1], 0.14); } }
  function fwd() { var sp = Math.hypot(B.vx, B.vz); return sp > 1 ? [B.vx / sp, B.vz / sp] : [Math.sin(CAM.yaw), Math.cos(CAM.yaw)]; }

  /* ---- the game step ---- */
  var up = update; update = function (dt) {
    var who = SV.who, play = G.mode === 'play' && ST && B;
    if (play && isNew(who)) {
      if (KIT.pressed('a')) { KIT.consume && KIT.consume('a');
        if (who === 'jizzelle' && S.corks > 0) { var f = fwd(); S.corks--; B.vx += f[0] * 7; B.vz += f[1] * 7; B.vy = Math.max(B.vy, 1.5); sfx.play('shoot'); KIT.shake(2);
          S.cork = { x: B.x - f[0] * 0.7, y: B.y + 0.3, z: B.z - f[1] * 0.7, vx: -f[0] * 12, vy: 5, vz: -f[1] * 12, t: 1.4 };
          for (var i = 0; i < 18; i++) fx(B.x - f[0] * 0.6, B.y + 0.3, B.z - f[1] * 0.6, -f[0] * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, Math.random() * 4, -f[1] * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, 0.7, [1, 0.95, 0.75], 0.1); }
        else if (who === 'bigwad' && !S.span) { var a = CAM.yaw; S.span = { x: B.x, y: B.y + 0.4, z: B.z, dx: Math.sin(a), dz: Math.cos(a), d: 0, out: 1 }; sfx.play('shoot'); }
        else if (who === 'dribbles' && S.hops < 3) { S.hops++; B.vy = 7.5; B.onG = 0; sfx.play('jump'); for (var j = 0; j < 10; j++) fx(B.x, B.y - 0.4, B.z, (Math.random() - 0.5) * 4, Math.random() * 2, (Math.random() - 0.5) * 4, 0.5, [0.4, 1, 0.2], 0.12); }
      }
      if (who === 'bigwad') ST.bumps.slice().forEach(function (b) { var d = Math.hypot(B.x - b.x, B.z - b.z), sp = Math.hypot(B.vx, B.vz); if (d < b.r + B.r + 0.15 + sp * dt && Math.abs(B.y - b.y - 0.5) < 1) smash(b); });
    }
    up(dt);
    if (!ST || !B) return;
    if (play && who === 'dribbles' && B.onG && B.vy <= 0.01) S.hops = 0;
    // the spanner: out 12 m and back to the ball
    var s = S.span; if (s) { if (s.out) { s.x += s.dx * 20 * dt; s.z += s.dz * 20 * dt; s.d += 20 * dt; if (s.d > 12) s.out = 0; }
      else { var dx = B.x - s.x, dy = B.y + 0.4 - s.y, dz = B.z - s.z, dd = Math.hypot(dx, dy, dz); if (dd < 0.7) S.span = null; else { var k = Math.min(dd, 22 * dt) / dd; s.x += dx * k; s.y += dy * k; s.z += dz * k; } }
      if (S.span) { ST.drops.forEach(function (d) { if (!d.got && Math.hypot(d.x - s.x, d.y - s.y, d.z - s.z) < 1.3) grab(d); });
        ST.bumps.slice().forEach(function (b) { if (Math.hypot(b.x - s.x, b.z - s.z) < b.r + 0.4 && Math.abs(s.y - b.y - 0.5) < 1.2) smash(b); });
        if (Math.random() < 0.6) fx(s.x, s.y, s.z, 0, 0.5, 0, 0.35, [0.4, 1, 0.5], 0.08); } }
    if (S.cork) { var c = S.cork; c.vy -= 20 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.t -= dt; if (c.t <= 0) S.cork = null; }
    // Dribbles' exhaust
    if (who === 'dribbles' && G.mode === 'play') { var sp2 = Math.hypot(B.vx, B.vz); if (sp2 > 4) { var f2 = fwd(); for (var q = 0; q < 2; q++) fx(B.x - f2[0] * 0.65 + (Math.random() - 0.5) * 0.25, B.y - 0.2 + Math.random() * 0.3, B.z - f2[1] * 0.65 + (Math.random() - 0.5) * 0.25, -f2[0] * 3 + (Math.random() - 0.5), Math.random() * 1.5, -f2[1] * 3 + (Math.random() - 0.5), 0.3, Math.random() < 0.5 ? [0.3, 1, 0.15] : [0.75, 1, 0.3], 0.13); } }
    S.fx.forEach(function (p) { p.vy -= 6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.t -= dt; }); S.fx = S.fx.filter(function (p) { return p.t > 0; });
  };

  /* ---- the three in the ball: their full bodies, running ---- */
  var drr = drawRider; drawRider = function () { var who = SV.who; if (!isNew(who) || !RIGS[who]) return drr.apply(this, arguments);
    var sp = Math.hypot(B.vx, B.vz); if (sp > 0.4) B.face = turnA(B.face || 0, Math.atan2(B.vx, B.vz), 0.15); B.ph = (B.ph || 0) + sp / 60 * 3.2;
    var Q = pose0(); poseWalk(Q, B.ph, Math.min(1, sp / 3), sp > 4); Q.lean += Math.min(0.35, sp * 0.05);
    drawRig(RIGS[who], B.x, B.y - 0.5, B.z, B.face || 0, Q, { sc: who === 'bigwad' ? 0.44 : 0.47, noShadow: 1 }); };

  /* ---- drawing the cork, the spanner, the bubbles and the flames ---- */
  var CM = null, SM = null, GM = null;
  function corkM() { if (CM) return CM; var m = M(); tub(m, [0, 0, -0.1], [0, 0, 0.1], 0.07, 0.085, '#c8a070', 10, { cap: 1, cap0: 1 }); tub(m, [0, 0, 0.1], [0, 0, 0.13], 0.09, 0.09, '#d8b050', 10, { cap: 1 }); return (CM = m.upload()); }
  function spanM() { if (SM) return SM; var m = M(); tub(m, [-0.45, 0, 0], [0.45, 0, 0], 0.05, 0.05, '#9affb0', 6); [-1, 1].forEach(function (s) { tub(m, [s * 0.45, 0, 0], [s * 0.6, 0, 0.12], 0.06, 0.05, '#9affb0', 6); tub(m, [s * 0.45, 0, 0], [s * 0.6, 0, -0.12], 0.06, 0.05, '#9affb0', 6); }); return (SM = m.upload()); }
  function glowM() { if (GM) return GM; var m = M(); ell(m, 0, 0, 0, 1, 1, 1, '#ffffff', 6, 4); return (GM = m.upload()); }
  var dr = draw; draw = function () { dr(); if (!ST || !B || !R3.ok || !ATT) return; var t = G.t || 0;
    if (S.cork) R3.draw(corkM(), ATT, { m: R3.model(S.cork.x, S.cork.y, S.cork.z, Math.atan2(S.cork.vx, S.cork.vz), t * 9, 0, 1.6) });
    if (S.span) R3.draw(spanM(), ATT, { m: R3.model(S.span.x, S.span.y, S.span.z, t * 18, 0, 0, 1.4), lit: false });
    S.fx.forEach(function (p) { var k = p.t / p.t0; R3.draw(glowM(), ATT, { m: R3.model(p.x, p.y, p.z, 0, 0, 0, p.s * (0.5 + k * 0.5)), lit: false, add: true, tint: p.c, alpha: k }); }); };
  var hd = hud; hud = function () { hd(); if (!ST || !isNew(SV.who)) return; var Hd = KIT.H;
    if (SV.who === 'jizzelle') KIT.text('CORKS ' + S.corks, 130, Hd - 20, { size: 8, col: S.corks ? '#ffe36a' : '#a6968f' });
    if (SV.who === 'dribbles') KIT.text('HOPS ' + (3 - S.hops), 130, Hd - 20, { size: 8, col: '#8dff4a' }); };

  /* ---- Who Rides: their faces for icons ---- */
  var FACE = { jizzelle: 'f_jizz243', bigwad: 'f_wad243', dribbles: 'f_drib243' };
  function icon(who) { return function (g, w, h) { var c = document.createElement('canvas'); c.width = c.height = 64; try { HIPAINT[FACE[who]](c.getContext('2d')); } catch (e) { return; }
    var r = Math.min(w, h) * 0.42; g.save(); g.beginPath(); g.ellipse(w / 2, h / 2 + r * 0.08, r * 0.86, r, 0, 0, 6.283); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(c, w / 2 - r, h / 2 - r * 0.92, r * 2, r * 2); g.restore(); }; }
  var wm = whoMenu; whoMenu = function () { var ki = KIT.inv; KIT.inv = function (o) { KIT.inv = ki; (o.slots || []).forEach(function (sl, i) { var k = Object.keys(WHO)[i]; if (isNew(k)) { sl.draw = icon(k); sl.desc = DESC[k] + ' ' + BPAS[k]; } }); return ki.apply(this, arguments); };
    try { return wm.apply(this, arguments); } finally { KIT.inv = ki; } };
  // the title menu rebuilds the pad back to plain sticks for the others
  var tm = titleMenu; titleMenu = function () { var r = tm.apply(this, arguments); pad(); return r; };

  /* ---- how to play ---- */
  var hm = helpMenu; helpMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km; o.html += '<p><b>Jizzelle</b>: every drop is worth two. A pops a champagne cork out the back and the bang shoves her on, three a stage.</p><p><b>Big Wad</b>: smashes straight through bumpers. A throws Nattyboro\'s spanner the way the camera looks. It comes back with every drop it passes.</p><p><b>Dribbles</b>: tips quicker than anyone. A hops the ball, three times before he lands.</p>'; return km.apply(this, arguments); };
    try { return hm.apply(this, arguments); } finally { KIT.menu = km; } };
})();
