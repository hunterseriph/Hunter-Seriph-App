/* ---------- update 248 (his ask: the new cast in every game, with the passives he approved): Jizzelle, Big Wad and Dribbles
   run from the meatnado. There are no golden sausages or dashes in this game, so the passives go to what is here:
   Jizzelle: Guest List: the DOUBLE DROPS power-up turns up twice as often and lasts twice as long. Throws champagne corks.
   Big Wad: Mosh Pit: runs straight through foes on the ground, smashing them, and hits cost him half. Throws Nattyboro's
   glowing spanner, which comes back.
   Dribbles: Hyper: triple jump, and runs 15% faster. Green exhaust flames, short and wide. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __MN248_SPR__; IMG.src = '__MN248_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  CHARS.push(
    { id: 'jizzelle', n: 'Jizzelle', cost: 500, jumps: 2, shot: 'cork', cd: 0.4, d: 'Pops champagne corks that fly fast and straight.' },
    { id: 'bigwad', n: 'Big Wad', cost: 900, jumps: 2, shot: 'spanner', cd: 0.7, hitK: 0.5, d: "Throws Nattyboro's glowing spanner: it spins out through everything and comes back." },
    { id: 'dribbles', n: 'Dribbles', cost: 600, jumps: 3, shot: 'gflame', cd: 0.12, d: 'Green exhaust flames: short, wide and nonstop.' });
  CHARS.forEach(function (c) { CH[c.id] = c; });
  MPAS.jizzelle = 'Guest List: the DOUBLE DROPS power-up turns up twice as often and lasts twice as long.';
  MPAS.bigwad = 'Mosh Pit: runs straight through foes on the ground, smashing them, and hits cost him half.';
  MPAS.dribbles = 'Hyper: triple jump, and runs 15% faster.';
  RUNSPR.jizzelle = 'chjz_s0'; RUNSPR.bigwad = 'chbw_s0'; RUNSPR.dribbles = 'chdb_s0';
  var PRE = { jizzelle: ['chjz_s', 1.5], bigwad: ['chbw_s', 1.42], dribbles: ['chdb_s', 1.6] };
  var dr0 = drawRunner; drawRunner = function (id, x, y, o) { var q = PRE[id]; if (!q) return dr0.apply(this, arguments); o = o || {};
    var dead = P.state === 'hurt' || P.state === 'dead', air = !P.onGround, f = q[0] + (air ? 1 : Math.floor(P.anim * 0.7) % 4);
    KIT.spr(f, x, y + 1, { sc: q[1], flash: o.flash, rot: P.state === 'dead' ? P.deadT * 4 : dead ? 0.5 : air ? -0.12 : P.attackT > 0 ? 0.06 : 0 });
    if (id === 'dribbles' && !dead && Math.floor(G.t * 20) % 2) { R('#5ad81a', x - 14, y - 10, 3, 3); R('#d8ff9a', x - 12, y - 9, 2, 1); } };
  /* their shots */
  var f0 = fire; fire = function () { var c = G.char; if (c.shot !== 'cork' && c.shot !== 'spanner' && c.shot !== 'gflame') return f0.apply(this, arguments);
    sfx.play(c.shot === 'gflame' ? 'whoosh' : 'mshoot'); P.attackT = 0.2; P.atkCd = c.cd * (1 - U('fire') * 0.1) * (G.pw.rapid > 0 ? 0.35 : 1);
    if (c.shot === 'cork') shots.push({ k: 'cork', x: P.x + 12, y: P.y - 26, vx: G.v + 330, vy: -10, life: 0.55 });
    else if (c.shot === 'spanner') shots.push({ k: 'spanner', x: P.x + 12, y: P.y - 24, vx: G.v + 300, vy: 0, life: 1.1, pierce: 1, ret: 1, t0: 0, w: 18, h: 18 });
    else for (var i = 0; i < 2; i++) shots.push({ k: 'gflame', x: P.x + 14, y: P.y - 16 + (i ? 4 : -4), vx: G.v + 210 + rnd(-20, 20), vy: rnd(-30, 30), life: 0.22, pierce: 1, w: 16, h: 14 }); };
  /* the spanner comes back to him; it is caught when it gets there */
  var uw = updateWorld; updateWorld = function (dt) { shots.forEach(function (s) { if (s.k !== 'spanner') return; s.t0 += dt; if (s.t0 > 0.35) { var want = P.x + 10 - s.x, wy = P.y - 24 - s.y; s.vx += (want * 6 - (s.vx - G.v)) * dt * 3; s.vy = wy * 4; if (s.t0 > 0.5 && Math.abs(want) < 12) s.life = 0; } if (s.t0 > 0.45) s.hit = []; }); uw(dt); };
  /* Jizzelle's double drops */
  var sp0 = spawnPup; spawnPup = function () { var w = PUPS.double.w; if (G.char && G.char.id === 'jizzelle') PUPS.double.w = w * 2; try { sp0(); } finally { PUPS.double.w = w; } };
  var pl0 = pupLen; pupLen = function (k) { return pl0(k) * (k === 'double' && G.char && G.char.id === 'jizzelle' ? 2 : 1); };
  /* drawing their shots */
  window.MNSHOT = function (s, x) { var c = KIT.ctx;
    if (s.k === 'cork') KIT.spr('sv_cork', x, s.y, { anchor: 'c', rot: G.t * 18, sc: 1.4 });
    else if (s.k === 'spanner') { c.save(); c.globalAlpha = 0.3; c.fillStyle = '#7dff3a'; c.beginPath(); c.arc(x, s.y, 11, 0, 6.29); c.fill(); c.restore(); KIT.spr('sv_spanner', x, s.y, { anchor: 'c', rot: G.t * 16, sc: 1.4 }); }
    else if (s.k === 'gflame') KIT.spr('sv_gflame', x, s.y, { anchor: 'c', sc: 1.2 + (0.22 - s.life) * 5, alpha: Math.max(0, Math.min(1, s.life * 6)) });
    else return false; return true; };
})();
