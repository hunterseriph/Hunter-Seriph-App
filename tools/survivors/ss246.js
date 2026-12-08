/* ---------- update 246 (his ask: the new cast in every game, with the passives he approved): Jizzelle, Big Wad and Dribbles
   play here, each with their own weapon and passive.
   Jizzelle: Champagne Corks (popped at the nearest foes, they burst in fizz). Guest List: drops +25%, and the first thing
   she buys from Kaya's coffee cart each run is free.
   Big Wad: Nattyboro's Glowing Spanner (thrown, it spins out and comes back, knocking foes flying). Mosh Pit: +25% damage,
   double knockback.
   Dribbles: Green Exhaust Flames (a jet of green fire behind him as he moves). Hyper: moves 20% faster, picks things up
   from 50% further. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __SS246_SPR__; IMG.src = '__SS246_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  /* the weapons */
  WEAPONS.cork = { n: "Jizzelle's Champagne Corks", d: 'Popped at the nearest foes, they burst in fizz', evo: 'ring', en: 'Magnum Spray', ed: 'Every burst pops three more corks',
    lv: ['+1 cork', '+5 damage', 'Bigger fizz', '15% faster', '+1 cork', 'Bigger fizz', '+6 damage'] };
  WEAPONS.spanner = { n: "Nattyboro's Glowing Spanner", d: 'Thrown, it spins out and comes back, knocking foes flying', evo: 'collar', en: 'Full Service', ed: 'Bigger spanners that stun what they hit',
    lv: ['+1 spanner', '+8 damage', 'Bigger', '+10 damage', '+1 spanner', 'Reaches further', '+12 damage'] };
  WEAPONS.gflame = { n: "Dribbles' Green Exhaust", d: 'A jet of green fire behind him as he moves', evo: 'wing', en: 'Nitro Burn', ed: 'Flames out of both ends, and a burning trail',
    lv: ['Longer flames', '+2 damage', 'Wider', '+3 damage', 'Longer flames', 'Wider', '+4 damage'] };
  WID = Object.keys(WEAPONS);
  function nearest(x, y, r, skip) { return nearestFoe(x, y, r, skip); }
  WB.cork = { step: function (w, dt) { w.t -= dt; if (w.t > 0) return; w.t = cdOf(1.25 * (w.lv >= 5 ? 0.85 : 1));
      var n = 1 + L(w, 2) + L(w, 6) + S.amount, dmg = 12 + 5 * L(w, 3) + 6 * L(w, 8) + (w.evo ? 6 : 0), fizz = 22 * S.area * (1 + 0.3 * L(w, 4) + 0.3 * L(w, 7)), skip = [];
      function pop(s, e) { rings.push({ x: s.x, y: s.y, r: 0, R: fizz, dmg: dmg * 0.5, t: 0, life: 0.2, hit: {}, w: 'cork', kb: 70, col: '#ffe36a' }); fx.push({ k: 'splat', x: s.x, y: s.y + 6, t: 0, life: 0.35 });
        if (w.evo && !s.kid) for (var q = 0; q < 3; q++) { var a = q * 2.09 + rnd(0, 1); var c = shot({ w: 'cork', k: 'cork', x: s.x, y: s.y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, r: 4 * S.area, dmg: dmg * 0.6, pierce: 0, life: 0.5 * S.dur, spr: 'sv_cork', spin: 14, kid: 1, onHit: pop }); c.hit[e.id] = 1; } }
      for (var i = 0; i < n; i++) { var e = nearest(P.x, P.y, 420, skip), a = e ? Math.atan2(e.y - 10 - (P.y - 18), e.x - P.x) : aimDir() + rnd(-0.3, 0.3); if (e) skip.push(e);
        shot({ w: 'cork', k: 'cork', x: P.x, y: P.y - 18, vx: Math.cos(a) * 340 * S.pspd, vy: Math.sin(a) * 340 * S.pspd, r: 5 * S.area, dmg: dmg, pierce: 0, life: 1.1 * S.dur, spr: 'sv_cork', spin: 14, onHit: pop }); }
      sfx.play('pop'); } };
  WB.spanner = { step: function (w, dt) { w.t -= dt; if (w.t > 0) return; w.t = cdOf(1.7);
      var n = 1 + L(w, 2) + L(w, 6) + S.amount, dmg = 22 + 8 * L(w, 3) + 10 * L(w, 5) + 12 * L(w, 8) + (w.evo ? 14 : 0), sz = (1 + 0.3 * L(w, 4) + (w.evo ? 0.4 : 0)) * S.area, far = 1 + 0.3 * L(w, 7);
      for (var i = 0; i < n; i++) { var e = nearest(P.x, P.y, 380), a = (e ? Math.atan2(e.y - 10 - (P.y - 18), e.x - P.x) : aimDir()) + (i - (n - 1) / 2) * 0.5;
        shot({ w: 'spanner', k: 'spanner', x: P.x, y: P.y - 18, vx: Math.cos(a) * 330 * S.pspd * far, vy: Math.sin(a) * 330 * S.pspd * far, r: 9 * sz, sc: sz, dmg: dmg, pierce: 999, rehit: 0.4, life: 2.2 * S.dur, ret: 1, spr: 'sv_spanner', spin: 15, kb: 220,
          onHit: w.evo ? function (s, f) { if (!f.boss) f.stunT = Math.max(f.stunT || 0, 0.6); } : null }); }
      sfx.play('shoot'); } };
  WB.gflame = { step: function (w, dt) { w.t -= dt; if (w.t > 0) return; w.t = cdOf(0.09);
      var mvx = P.vx || 0, mvy = P.vy || 0, sp = Math.hypot(mvx, mvy), base = sp > 20 ? Math.atan2(-mvy, -mvx) : (P.face < 0 ? 0 : Math.PI), dmg = 4 + 2 * L(w, 3) + 3 * L(w, 5) + 4 * L(w, 8) + (w.evo ? 3 : 0),
        len = (0.28 + 0.1 * L(w, 2) + 0.1 * L(w, 6)) * S.dur * (w.evo ? 1.4 : 1), wide = (0.22 + 0.12 * L(w, 4) + 0.12 * L(w, 7)), dirs = w.evo ? [base, base + Math.PI] : [base];
      dirs.forEach(function (b) { var a = b + rnd(-wide, wide), v = 230 * S.pspd;
        shot({ w: 'gflame', k: 'gflame', x: P.x + Math.cos(b) * 8, y: P.y - 10 + Math.sin(b) * 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 7 * S.area, dmg: dmg, pierce: 999, rehit: 0.3, life: len, spr: 'sv_gflame', sc: 1.5, spin: 0, kb: 20, drag: 1 }); });
      if (w.evo) { w.tr = (w.tr || 0) - 0.09; if (w.tr <= 0 && sp > 20) { w.tr = 0.25; shot({ w: 'gflame', k: 'gflame', x: P.x, y: P.y - 4, vx: 0, vy: 0, r: 9 * S.area, dmg: dmg * 0.6, pierce: 999, rehit: 0.35, life: 1.6 * S.dur, spr: 'sv_gflame', sc: 1.6, trail: 1 }); } } } };
  /* the flames slow and shrink as they go; the trail ones sit and flicker */
  var ss0 = stepShots; stepShots = function (dt) { for (var i = 0; i < shots.length; i++) { var s = shots[i]; if (s.k !== 'gflame') continue; if (s.drag) { s.vx *= 0.9; s.vy *= 0.9; } s.vs = S.area * Math.max(0.3, 1 - s.t / s.life * 0.6); } ss0(dt); };
  /* the characters */
  CHARS.push({ id: 'jizzelle', n: 'Jizzelle', w: 'cork', walk: 'chjz_s', wn: 4, sc: 1.2 }, { id: 'bigwad', n: 'Big Wad', w: 'spanner', walk: 'chbw_s', wn: 4, sc: 1.12 }, { id: 'dribbles', n: 'Dribbles', w: 'gflame', walk: 'chdb_s', wn: 4, sc: 1.25 });
  CHARS.forEach(function (c) { CHAR[c.id] = c; });
  var PAS = window.PASSIVES || {};
  PAS.jizzelle = ['Guest List', "Drops +25%. The first thing from Kaya's coffee cart each run is free"];
  PAS.bigwad = ['Mosh Pit', '+25% damage. Double knockback'];
  PAS.dribbles = ['Hyper', 'Moves 20% faster. Picks things up from 50% further'];
  /* how they open */
  function kills() { var n = 0; for (var k in SV.kills) n += SV.kills[k]; return n; }
  function places() { var n = 0; for (var k in SV.cleared) if (SV.cleared[k]) n++; return n; }
  var U = window.SSUNL || {};
  U.cork = { ok: function () { return (SV.total || 0) >= 5000; }, how: function () { return 'Bank 5,000 drops in all (' + Math.floor(SV.total || 0).toLocaleString() + ' so far)'; } };
  U.spanner = { ok: function () { return kills() >= 25000; }, how: function () { return 'Kill 25,000 foes (' + kills().toLocaleString() + ' so far)'; } };
  U.gflame = { ok: function () { return places() >= 5; }, how: function () { return 'Survive 5 different places (' + places() + ' so far)'; } };
  /* their passives */
  var cc = calc; calc = function () { cc(); if (!run || !S) return; var id = run.ch;
    if (id === 'jizzelle') S.greed += 0.25;
    if (id === 'bigwad') S.might += 0.25;
    if (id === 'dribbles') { S.move += 0.2; S.magnet *= 1.5; } };
  var hf = hurtFoe; hurtFoe = function (e, dmg, src, kx, ky) { if (run && run.ch === 'bigwad') { kx = (kx || 0) * 2; ky = (ky || 0) * 2; } return hf.call(this, e, dmg, src, kx, ky); };
  window.__ss246 = { calc: function () { calc(); } };
})();
