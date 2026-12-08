/* ---------- update 239 (his asks: "there shouldnt be more than one slot machine in a place add another kind of machine thats
   entertaining. you havent given us the option to pick up the controller for the spray station in some interiors couches
   fix that, also the interior posters need more veriety, also a way to turn off the tv and to turn on a radio. really
   touch up all the interiors and make them look nicer with more to do"):
   - One CUM CASH slot machine per place. Where there was a second one there is now a new machine with its own game:
     the CUMHEAD CLAW (a claw machine full of plushies: steer the claw, drop it, grab one and get it to the chute; $10
     for two goes, what you win goes on your shelf of prizes) or KNOCKOUT KING (the punch machine: three punches, hit
     each one as the meter peaks, score out of 999 and beat your best; $5 a go).
   - Every sofa seat that faces a SprayStation telly (both cushions of the big sofa in the houses) has the SprayStation
     option, not only the middle one.
   - The framed pictures in every room are drawn from all the posters (the game covers, the businesses, the channels):
     a different run in each room and none twice in a room (fix200.js).
   - Each telly (the Clubhouse, your flat, the houses) has TURN THE TV OFF / ON next to it. Off, the screen goes dark
     and his videos stop; it stays off until you turn it back on.
   - The Clubhouse and your flat have a radio (a boombox by the telly) with the same THE RADIO switch as the houses:
     on, off, RB changes the station. ---------- */
(function () {
  /* ================= the machines ================= */
  var KIND = { club: 'claw', tb: 'punch', beebs: 'claw' };
  function kindFor(I, n) { var k = KIND[I.id] || 'claw'; return n % 2 ? (k === 'claw' ? 'punch' : 'claw') : k; }
  var es = enterShop; enterShop = function () { var r = es.apply(this, arguments); var I = G.interior; if (!I || !I.RM || I.flat) return r; var RM = I.RM;
    if (RM.slots && RM.slots.length > 1 && !RM.mach239) { RM.mach239 = RM.slots.slice(1).map(function (sp, n) { return { x: sp.x, z: sp.z, a: sp.a, k: kindFor(I, n) }; }); RM.slots = RM.slots.slice(0, 1); }
    if (RM.mach239 && G.indoorUses) { G.indoorUses = G.indoorUses.filter(function (u) { return !(u.label === 'PLAY CUM CASH (SLOTS)' && RM.mach239.some(function (q) { return Math.hypot(u.x - (q.x + Math.sin(q.a) * 0.95), u.z - (q.z + Math.cos(q.a) * 0.95)) < 0.2; })); });
      RM.mach239.forEach(function (q) { G.indoorUses.push({ x: q.x + Math.sin(q.a) * 0.95, z: q.z + Math.cos(q.a) * 0.95, r: 0.85, label: q.k === 'claw' ? 'PLAY THE CUMHEAD CLAW ($10)' : 'PLAY KNOCKOUT KING ($5)', fn: function () { playMachine(q); } }); }); }
    return r; };
  function playMachine(q) { if (q.k === 'claw' && window.CLAWPLAY240) return CLAWPLAY240(q); var claw = q.k === 'claw', price = claw ? 10 : 5;
    KIT.confirm({ title: claw ? 'THE CUMHEAD CLAW' : 'KNOCKOUT KING', sub: claw ? 'Two goes at the claw. Whatever you get to the chute is yours.' : 'Three punches. Hit each one as the meter peaks. Beat your best.', price: price, have: Math.floor(SV.money), unit: '$',
      yes: function () { KIT.closeMenu(); money(-price); sfx.play('coin'); persist(); q.on = 1; MINI236.open(claw ? 'claw' : 'punch', claw ? 'Steer the claw over a prize, drop it, and hope it holds.' : 'Wind up. Hit it as the meter hits the top.', 0, function () { q.on = 0; q.hit = 1; persist(); }, { sub: claw ? 'PRIZES WON SO FAR: ' + ((SV.prizes239 || []).length) : 'YOUR BEST: ' + (SV.ko239 || 0) }); } }); }
  // the models
  var MM = null; function meshes() { if (MM) return MM; MM = {};
    var m = new R3.Mesh(), g = new R3.Mesh(); // the claw: red cabinet, glass case, a lit header, the prizes, the chute
    boxC(m, -0.45, 0, -0.45, 0.45, 0.95, 0.45, '#c4121c'); boxC(m, -0.47, 0.95, -0.47, 0.47, 1.0, 0.47, '#12040a'); boxC(m, -0.47, 1.85, -0.47, 0.47, 1.9, 0.47, '#12040a');
    [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].forEach(function (c) { boxC(m, c[0] - 0.025, 1.0, c[1] - 0.025, c[0] + 0.025, 1.85, c[1] + 0.025, '#c8ccd4'); });
    boxC(m, -0.47, 1.9, -0.47, 0.47, 2.25, 0.47, '#12040a'); standQ(g, 0, 0.475, 0, 0.9, 1.92, 2.23, TL('mach239_claw'), 1.5);
    boxC(m, 0.15, 0.5, 0.45, 0.4, 0.8, 0.5, '#12040a'); boxC(g, 0.18, 0.55, 0.5, 0.37, 0.75, 0.505, '#ffe36a'); // the prize flap
    boxC(m, -0.35, 0.95, 0.45, 0.05, 1.0, 0.6, '#2a2a30'); tub(m, [-0.2, 1.0, 0.53], [-0.2, 1.16, 0.53], 0.015, 0.015, '#c8ccd4', 5); ell(m, -0.2, 1.18, 0.53, 0.035, 0.035, 0.035, '#c4121c', 6, 4); ell(m, -0.02, 1.01, 0.54, 0.035, 0.015, 0.035, '#ffe36a', 6, 3);
    // update 240: the prizes, the chute and the claw are drawn live (the 3D claw game, s240.js)
    MM.claw = { m: m.upload(), g: g.upload() };
    var gl2 = new R3.Mesh(); [[0, -0.46, 0], [0, 0.46, Math.PI], [-0.46, 0, -Math.PI / 2], [0.46, 0, Math.PI / 2]].forEach(function (q) { standQ(gl2, q[0], q[1], q[2], 0.92, 1.0, 1.85, TL('white'), 1.3); }); MM.glass = gl2.upload();
    var cl = new R3.Mesh(); tub(cl, [0, 0.0, 0], [0, 0.35, 0], 0.008, 0.008, '#8a8e96', 4); ell(cl, 0, 0, 0, 0.05, 0.035, 0.05, '#c8ccd4', 6, 3); for (var k = 0; k < 3; k++) { var a = k * 2.094; tub(cl, [Math.sin(a) * 0.03, -0.01, Math.cos(a) * 0.03], [Math.sin(a) * 0.075, -0.11, Math.cos(a) * 0.075], 0.008, 0.006, '#c8ccd4', 4); } MM.clawHead = cl.upload();
    var p = new R3.Mesh(), pg = new R3.Mesh(); // the punch machine: a tall back with the score, the bag on its arm
    boxC(p, -0.4, 0, -0.35, 0.4, 0.3, 0.35, '#2a2a30'); boxC(p, -0.4, 0.3, -0.35, 0.4, 2.3, -0.1, '#c4121c'); boxC(p, -0.42, 2.3, -0.37, 0.42, 2.4, -0.08, '#12040a');
    standQ(pg, 0, -0.095, 0, 0.72, 1.75, 2.25, TL('mach239_ko'), 1.5); boxC(p, -0.3, 1.2, -0.1, 0.3, 1.65, -0.08, '#12040a'); boxC(pg, -0.26, 1.24, -0.079, 0.26, 1.61, -0.078, '#2a0608');
    for (var b = 0; b < 10; b++) boxC(pg, -0.24 + b * 0.05, 1.27, -0.0775, -0.2 + b * 0.05, 1.58, -0.077, b < 6 ? '#7aff6a' : b < 9 ? '#ffe36a' : '#ff2630');
    boxC(p, -0.05, 1.05, -0.1, 0.05, 1.12, 0.25, '#8a8e96'); boxC(p, -0.4, 0.3, 0.3, 0.4, 0.34, 0.35, '#ffe36a'); MM.punch = { m: p.upload(), g: pg.upload() };
    var bag = new R3.Mesh(); ell(bag, 0, -0.18, 0, 0.13, 0.18, 0.13, '#c4121c', 8, 5); tub(bag, [0, 0, 0], [0, 0.05, 0], 0.03, 0.03, '#12040a', 5); MM.bag = bag.upload();
    return MM; }
  HIPAINT.mach239_claw = function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 22); /* update 240: drawn for the board's shape (0.9 by 0.31 m), so nothing is squashed or cut off */ g.fillStyle = '#c4121c'; g.fillRect(0, 0, 64, 2); g.fillRect(0, 20, 64, 2); g.textAlign = 'left'; g.textBaseline = 'middle'; var f1 = 'bold 12px "Archivo Narrow", "Arial Narrow", sans-serif'; g.font = f1; var w1 = g.measureText('CUMHEAD ').width, w2 = g.measureText('CLAW').width, k = Math.min(1, 56 / (w1 + w2)); g.save(); g.translate(32 - (w1 + w2) * k / 2, 11.5); g.scale(k, 1); g.fillStyle = '#ffe36a'; g.fillText('CUMHEAD ', 0, 0); g.fillStyle = '#ff2630'; g.fillText('CLAW', w1, 0); g.restore(); g.restore(); return; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe36a'; g.font = '14px "Pirata One", serif'; g.fillText('CUMHEAD', 32, 24); g.fillStyle = '#ff2630'; g.font = 'bold 15px "Archivo Narrow", sans-serif'; g.fillText('CLAW', 32, 42); g.fillStyle = '#ffe36a'; for (var i = 0; i < 8; i++) { g.beginPath(); g.arc(4 + i * 8, 6, 1.6, 0, 6.283); g.arc(4 + i * 8, 58, 1.6, 0, 6.283); g.fill(); } };
  HIPAINT.mach239_ko = function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 44.4); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2630'; g.font = 'bold 14px "Archivo Narrow", sans-serif'; g.fillText('KNOCKOUT', 32, 15, 58); g.fillStyle = '#ffe36a'; g.font = 'bold 14px "Archivo Narrow", sans-serif'; g.fillText('KING', 32, 31, 58); g.fillStyle = '#ff2630'; g.fillRect(6, 40, 52, 2); g.restore(); return; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2630'; g.font = 'bold 16px "Archivo Narrow", sans-serif'; g.fillText('KNOCKOUT', 32, 24); g.fillStyle = '#ffe36a'; g.font = '16px "Pirata One", serif'; g.fillText('KING', 32, 42); g.fillStyle = '#ff2630'; g.fillRect(4, 54, 56, 3); };
  (function addNow() { if (!window.ATL || !ATL.add) return; var n = 0; ['mach239_claw', 'mach239_ko'].forEach(function (k) { if (!ATL.slots[k]) { ATL.add(k, HIPAINT[k], { hi: true, flat: true }); n++; } }); if (n) try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} })();
  var di = drawInterior; drawInterior = function (look) { var r = di.apply(this, arguments); var I = G.interior; if (!I || !I.RM || !I.RM.mach239) return r; var M0 = meshes(), t = G.t;
    I.RM.mach239.forEach(function (q) { var M = MD(q.x, 0, q.z, q.a, 0, 0), ca = Math.cos(q.a), sa = Math.sin(q.a);
      function W(lx, ly, lz) { return [q.x + lx * ca + lz * sa, ly, q.z - lx * sa + lz * ca]; }
      if (q.k === 'claw') { R3.draw(M0.claw.m, ATT, { m: M }); R3.draw(M0.claw.g, ATT, { m: M, lit: false, tint: [1 + 0.3 * Math.sin(t * 4), 1, 1] }); if (window.CLAW240) CLAW240(q, M, W); R3.draw(M0.glass, ATT, { m: M, lit: false, alpha: 0.16, tint: [0.7, 0.85, 1] }); }
      else { R3.draw(M0.punch.m, ATT, { m: M }); R3.draw(M0.punch.g, ATT, { m: M, lit: false }); var sw = q.hit ? Math.max(0, 1 - ((t * 0.6) % 1)) : 0, p2 = W(0, 1.08, 0.25); R3.draw(M0.bag, ATT, { m: MD(p2[0], p2[1], p2[2], q.a, -0.25 * Math.sin(t * 1.4) * 0.3, 0) }); } });
    return r; };

  /* ---- the claw game ---- */
  var PRIZES = [['CUMHEAD PLUSH', '#f4f0e0'], ['SPERMAID PLUSH', '#ff7ab0'], ['TB GIMP DOLL', '#2a2a30'], ['STEVE BOBBLEHEAD', '#ffe36a'], ['BLUMHEAD EGG', '#7aff3a'], ['PULSAR OCTOPUS', '#ff7ab0'], ['RUBBER DUCKY', '#ffd23a'], ['SPUNKY BALL', '#4aa8ff'], ['MEATNADO STEAK', '#c4121c'], ['SKELETON KEYRING', '#f1e7d0'], ['GOLDEN DROP', '#ffd23a'], ['DARK LOADS BONFIRE', '#ff7a40']];
  var K = null; function k() { return K || (K = MINI236.kit()); }
  var CL = { name: 'THE CUMHEAD CLAW', col: '#ffe36a', sub: 'a claw machine', how: ['◀ ▶ steer the claw   A drop it', 'Grab a prize and bring it to the chute on the left.', 'Two goes. Line it up: the claw holds what it is centred on.'] };
  CL.init = function (S) { S.tries = 2; S.won = []; S.cx = 300; S.cy = 40; S.ph = 'move'; S.t = 14; S.items = []; for (var i = 0; i < 14; i++) { var P2 = PRIZES[Math.floor(Math.random() * PRIZES.length)]; S.items.push({ p: P2, x: 130 + (i % 7) * 44 + (Math.floor(i / 7) % 2) * 20 + Math.random() * 8, y: 222 - Math.floor(i / 7) * 22, r: 12 + Math.random() * 3 }); } };
  CL.step = function (S, dt, I) { var K2 = k(); if (S.ph === 'move') { S.t -= dt; S.cx = K2.cl(S.cx + I.ax * 120 * dt, 120, 440); if (I.ap || S.t <= 0) { S.ph = 'drop'; K2.slide(500, 200, 0.6, 'triangle', 0.03); } }
    else if (S.ph === 'drop') { var under = S.items.filter(function (it) { return Math.abs(it.x - S.cx) < it.r + 6; }).sort(function (a, b) { return a.y - b.y; })[0], floor = under ? under.y - under.r - 4 : 236; S.cy += 110 * dt; if (S.cy >= floor) { S.cy = floor; S.ph = 'grab'; S.gt = 0.5; S.grab = under || null; if (under) { S.grip = 1 - Math.min(1, Math.abs(under.x - S.cx) / (under.r + 6)); } K2.tone(180, 0.12, 'square', 0.04); } }
    else if (S.ph === 'grab') { S.gt -= dt; if (S.gt <= 0) { S.ph = 'lift'; if (S.grab && S.grip > 0.25) { S.held = S.grab; S.items.splice(S.items.indexOf(S.grab), 1); S.slipAt = Math.random() < (1 - S.grip) * 0.9 ? 60 + Math.random() * 120 : -1; } else S.held = null; } }
    else if (S.ph === 'lift') { S.cy -= 90 * dt; if (S.held && S.slipAt > 0 && S.cy < S.slipAt) { S.fall = { it: S.held, x: S.cx, y: S.cy + 20, vy: 0 }; S.held = null; K2.slide(600, 150, 0.4, 'sawtooth', 0.04); } if (S.cy <= 40) { S.cy = 40; S.ph = S.held ? 'carry' : 'next'; S.nt = 1.0; } }
    else if (S.ph === 'carry') { S.cx -= 140 * dt; if (S.cx <= 62) { S.cx = 62; S.fall = { it: S.held, x: S.cx, y: S.cy + 20, vy: 0, win: 1 }; S.held = null; S.ph = 'next'; S.nt = 1.6; } }
    else if (S.ph === 'next') { S.nt -= dt; if (S.nt <= 0) { S.tries--; if (S.tries <= 0) return S.end(); S.ph = 'move'; S.t = 14; S.cx = 300; } }
    if (S.fall) { var f = S.fall; f.vy += 500 * dt; f.y += f.vy * dt; if (f.win && f.y > 250) { S.won.push(f.it.p[0]); S.fall = null; K2.tone(784, 0.12, 'triangle'); K2.tone(1046, 0.25, 'triangle'); K2.burst(62, 240, '#ffe36a', 16); } else if (!f.win && f.y > 222 - 0) { f.it.x = f.x; f.it.y = 222; S.items.push(f.it); S.fall = null; } } };
  CL.score = function (S) { SV.prizes239 = (SV.prizes239 || []).concat(S.won); return { rank: S.won.length >= 2 ? 'A' : S.won.length ? 'B' : 'C', line: S.won.length ? 'Into the chute: ' + S.won.join(', ') : 'Nothing this time. The claw is weak, the house always wins.', prize: S.won.length ? 'YOU WON: ' + S.won[0] + (S.won.length > 1 ? ' + ' + S.won[1] : '') : 'NO PRIZE' }; };
  function plush(c, it, x, y) { var r = it.r; c.fillStyle = it.p[1]; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.beginPath(); c.arc(x, y - r * 0.9, r * 0.65, 0, 6.283); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(x - r * 0.3, y - r * 1.1, r * 0.2, 0, 6.283); c.fill(); c.fillStyle = '#12040a'; c.fillRect(x - r * 0.3, y - r, 2, 2); c.fillRect(x + r * 0.15, y - r, 2, 2); }
  CL.draw = function (S, t) { var K2 = k(), c = K2.c, W = K2.W, H = K2.H; var gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a0a2a'); gr.addColorStop(1, '#3a0a1a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(122,223,255,.06)'; c.fillRect(20, 20, 440, 240); c.strokeStyle = '#c8ccd4'; c.lineWidth = 3; c.strokeRect(20, 20, 440, 240); for (var i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.04)'; c.fillRect(40 + i * 80, 20, 14, 240); }
    c.fillStyle = '#2a2a30'; c.fillRect(30, 200, 64, 60); c.fillStyle = '#12040a'; c.fillRect(36, 206, 52, 54); K2.txt('CHUTE', 62, 194, 10, '#ffe36a', 'center');
    c.fillStyle = '#5a1018'; c.fillRect(20, 234, 440, 26); S.items.forEach(function (it) { plush(c, it, it.x, it.y); });
    c.fillStyle = '#8a8e96'; c.fillRect(20, 26, 440, 6); c.fillRect(S.cx - 2, 26, 4, S.cy - 26); var open = S.ph === 'move' || S.ph === 'drop' ? 1 : 0.3; c.strokeStyle = '#c8ccd4'; c.lineWidth = 3; c.beginPath(); c.moveTo(S.cx, S.cy); c.lineTo(S.cx - 10 - open * 8, S.cy + 16); c.lineTo(S.cx - 4, S.cy + 24); c.moveTo(S.cx, S.cy); c.lineTo(S.cx + 10 + open * 8, S.cy + 16); c.lineTo(S.cx + 4, S.cy + 24); c.stroke(); c.fillStyle = '#c4121c'; c.beginPath(); c.arc(S.cx, S.cy, 6, 0, 6.283); c.fill();
    if (S.held) plush(c, S.held, S.cx, S.cy + 22 + S.held.r); if (S.fall) plush(c, S.fall.it, S.fall.x, S.fall.y);
    if (S.ph === 'move') { var u2 = S.items.filter(function (it) { return Math.abs(it.x - S.cx) < it.r + 6; }).sort(function (a, b) { return a.y - b.y; })[0]; if (u2) K2.txt(u2.p[0], u2.x, u2.y - u2.r * 2 - 6, 9, '#ffe36a', 'center', '#12040a'); c.globalAlpha = 0.25; c.fillStyle = '#ffe36a'; c.fillRect(S.cx - 1, S.cy + 24, 2, 210 - S.cy); c.globalAlpha = 1; }
    K2.txt('GOES ' + S.tries, 30, 12, 11, '#f1e7d0'); if (S.ph === 'move') K2.txt(Math.ceil(Math.max(0, S.t)) + '', W - 20, 12, 13, '#ffe36a', 'right'); if (S.won.length) K2.txt('WON: ' + S.won.join(', '), W / 2, 12, 10, '#7aff6a', 'center'); };
  /* ---- knockout king ---- */
  var KO = { name: 'KNOCKOUT KING', col: '#ff2630', sub: 'the punch machine', how: ['A punch', 'The meter swings up and down. Punch as it hits the top.', 'Three punches, out of 999.'] };
  KO.init = function (S) { S.n = 0; S.sc = []; S.m = 0; S.mt = 0; S.sp = 1.6; S.ph = 'aim'; S.bag = 0; S.bv = 0; };
  KO.step = function (S, dt, I) { var K2 = k(); S.bv += (-S.bag * 60 - S.bv * 6) * dt; S.bag += S.bv * dt;
    if (S.ph === 'aim') { S.mt += dt * S.sp; S.m = (1 - Math.cos(S.mt * Math.PI)) / 2; if (I.ap) { var v = Math.round(Math.pow(S.m, 1.6) * 333); S.sc.push(v); S.bv = 6 + S.m * 18; S.ph = 'show'; S.st = 1.3; S.flash = v; K2.tone(90 + v / 3, 0.25, 'sawtooth', 0.07); K2.tone(60, 0.35, 'square', 0.06); if (v > 300) K2.burst(240, 120, '#ffe36a', 20, 140); } }
    else if (S.ph === 'show') { S.st -= dt; if (S.st <= 0) { S.n++; if (S.n >= 3) return S.end(); S.ph = 'aim'; S.mt = Math.random() * 2; S.sp += 0.5; } } };
  KO.score = function (S) { var tot = S.sc.reduce(function (a, b) { return a + b; }, 0), best = Math.max(SV.ko239 || 0, tot), nb = tot > (SV.ko239 || 0); SV.ko239 = best; return { rank: tot >= 850 ? 'A' : tot >= 600 ? 'B' : 'C', line: S.sc.join(' + ') + ' = ' + tot, prize: nb ? 'NEW BEST: ' + tot + '!' : 'SCORE ' + tot + ' · BEST ' + best }; };
  KO.draw = function (S, t) { var K2 = k(), c = K2.c, W = K2.W, H = K2.H; c.fillStyle = '#12040a'; c.fillRect(0, 0, W, H); for (var i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#1a0608' : '#220a0c'; c.fillRect(i * 40, 0, 40, H); }
    c.fillStyle = '#3a0a10'; c.fillRect(140, 30, 200, 210); c.strokeStyle = '#c4121c'; c.lineWidth = 3; c.strokeRect(140, 30, 200, 210); c.fillStyle = '#12040a'; c.fillRect(150, 40, 180, 50); K2.txt(S.flash != null ? ('' + S.flash).padStart(3, '0') : '---', 240, 66, 34, '#ff2630', 'center');
    // the meter
    c.fillStyle = '#12040a'; c.fillRect(372, 40, 36, 200); for (var b = 0; b < 20; b++) { var on = (b + 1) / 20 <= S.m; c.fillStyle = on ? (b < 12 ? '#7aff6a' : b < 18 ? '#ffe36a' : '#ff2630') : '#2a1014'; c.fillRect(376, 232 - b * 10, 28, 8); }
    // the bag on its arm
    c.save(); c.translate(240, 120); c.rotate(-S.bag * 0.08); c.fillStyle = '#8a8e96'; c.fillRect(-4, 0, 8, 40); c.fillStyle = '#ff2630'; c.beginPath(); c.ellipse(0, 70, 30, 38, 0, 0, 6.283); c.fill(); c.strokeStyle = '#12040a'; c.lineWidth = 2; c.stroke(); K2.txt('HIT', 0, 72, 12, '#12040a', 'center'); c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-10, 58, 8, 14, 0, 0, 6.283); c.fill(); c.restore();
    // the glove
    var gx = S.ph === 'show' && S.st > 1.1 ? 200 : 90 + Math.sin(t * 6) * 6; c.fillStyle = '#c4121c'; c.beginPath(); c.arc(gx, 196, 26, 0, 6.283); c.fill(); c.fillStyle = '#f1e7d0'; c.fillRect(gx - 50, 186, 26, 20);
    K2.txt('PUNCH ' + Math.min(3, S.n + 1) + '/3', 20, 20, 13, '#f1e7d0'); K2.txt('TOTAL ' + S.sc.reduce(function (a, b2) { return a + b2; }, 0), 20, 40, 13, '#ffe36a'); };
  MINI236.add('claw', CL); MINI236.add('punch', KO);


  /* ================= more in the shops and cafés (update 239: "make them look nicer with more to do") =================
     - The cafés, restaurants and pubs get a CUMHEAD CLAW against a side wall; Potbelly's arcades get a KNOCKOUT KING.
     - The shops and services get a CUM COLA machine: $3 a can, tops your health up.
     - The hospital, the bank, the police station and the airport get a row of waiting chairs you can sit on.
     Each goes where the wall is clear (never in front of a picture, a shelf or a door) */
  var FOOD = ['cafe', 'greebo', 'amy', 'joff', 'ali', 'harold', 'jessiah', 'club'], ARC = ['arcade', 'arcade2', 'arcade3', 'arcade4'], WAIT = ['hosp', 'bank', 'cops', 'airport'];
  function clear(RM, x0, z0, x1, z1) { var B = (RM.boxes || []).concat(RM.picB || []); for (var i = 0; i < B.length; i++) { var b = B[i]; if (x1 > b[0] && x0 < b[2] && z1 > b[1] && z0 < b[3]) return false; } return true; }
  function wallSpot(RM, len, deep) { var w = RM.w, d = RM.d; if (!w || !d) return null;
    for (var z = 1.6; z < d - 2; z += 0.1) for (var si = 0; si < 2; si++) { var x0 = si ? w - 0.05 - deep : 0.05, x1 = x0 + deep; if (clear(RM, si ? x0 - 0.6 : x0, z - len / 2 - 0.1, si ? x1 : x1 + 0.6, z + len / 2 + 0.1)) return { x: si ? w - 0.05 - deep / 2 : 0.05 + deep / 2, z: z, a: si ? -Math.PI / 2 : Math.PI / 2, box: [x0, z - len / 2, x1, z + len / 2] }; }
    for (var x = len / 2 + 0.3; x < w - len / 2 - 0.3; x += 0.1) { if (Math.abs(x - w / 2) < len / 2 + 1.2) continue; if (clear(RM, x - len / 2 - 0.1, 0.05, x + len / 2 + 0.1, 0.05 + deep + 0.6)) return { x: x, z: 0.05 + deep / 2, a: 0, box: [x - len / 2, 0.05, x + len / 2, 0.05 + deep] }; }
    return null; }
  var es3 = enterShop; enterShop = function () { var r = es3.apply(this, arguments); try { extras(); } catch (e) {} return r; };
  function extras() { var I = G.interior; if (!I || !I.RM || I.home || I.flat) return; var RM = I.RM, id = I.id;
    if (!RM.ex239) { RM.ex239 = { cola: null, seats: [] }; RM.mach239 = RM.mach239 || [];
      var kind = ARC.indexOf(id) >= 0 ? 'punch' : FOOD.indexOf(id) >= 0 && !RM.mach239.length ? 'claw' : null;
      if (kind) { var sp = wallSpot(RM, 1.0, 1.0); if (sp) { RM.mach239.push({ x: sp.x, z: sp.z, a: sp.a, k: kind }); RM.boxes.push(sp.box); } }
      if (!kind && ARC.indexOf(id) < 0 && FOOD.indexOf(id) < 0 && ['tb', 'beebs', 'pulsar'].indexOf(id) < 0) { var sc = wallSpot(RM, 0.95, 0.75); if (sc) { RM.ex239.cola = sc; RM.boxes.push(sc.box); } }
      if (WAIT.indexOf(id) >= 0) { var sw = wallSpot(RM, 2.4, 0.6); if (sw) { RM.boxes.push(sw.box); for (var k = -1; k <= 1; k++) RM.ex239.seats.push({ id: 'w239' + k, x: sw.x + Math.sin(sw.a) * 0.06 + Math.cos(sw.a) * k * 0.8, z: sw.z + Math.cos(sw.a) * 0.06 - Math.sin(sw.a) * k * 0.8, y: 0.45, a: sw.a, kind: 'chair' }); RM.ex239.bench = sw; } } }
    var X = RM.ex239; if (!G.indoorUses) return; G.indoorUses = G.indoorUses.filter(function (u) { return !u.ex239; });
    RM.mach239.forEach(function (q) { if (G.indoorUses.some(function (u) { return u.fn && u.q239 === q; })) return; if (G.indoorUses.some(function (u) { return Math.hypot(u.x - (q.x + Math.sin(q.a) * 0.95), u.z - (q.z + Math.cos(q.a) * 0.95)) < 0.05; })) return; G.indoorUses.push({ ex239: 1, q239: q, x: q.x + Math.sin(q.a) * 0.95, z: q.z + Math.cos(q.a) * 0.95, r: 0.85, label: q.k === 'claw' ? 'PLAY THE CUMHEAD CLAW ($10)' : 'PLAY KNOCKOUT KING ($5)', fn: function () { playMachine(q); } }); });
    if (X.cola) G.indoorUses.push({ ex239: 1, x: X.cola.x + Math.sin(X.cola.a) * 0.85, z: X.cola.z + Math.cos(X.cola.a) * 0.85, r: 0.8, label: 'BUY A CUM COLA ($3)', fn: function () { KIT.confirm({ title: 'CUM COLA', sub: 'Ice cold. Tops your health up.', price: 3, have: Math.floor(SV.money), unit: '$', yes: function () { KIT.closeMenu(); money(-3); sfx.play('coin'); P.hp = Math.min(SV.maxHp, P.hp + 25); X.colaT = G.t; toast(pick(['Clunk. Ahh, that hits the spot.', 'Cum Cola. It is what it says it is.', 'Fizzy. Creamy. Wrong. Lovely.'])); persist(); } }); } });
    X.seats.forEach(function (st) { G.indoorUses.push({ ex239: 1, x: st.x + Math.sin(st.a) * 0.6, z: st.z + Math.cos(st.a) * 0.6, r: 0.55, label: 'SIT DOWN', fn: function () { sitDown(st); } }); }); }
  HIPAINT.mach239_cola = function (g) { g.fillStyle = '#c4121c'; g.fillRect(0, 0, 64, 64); g.save(); g.scale(1, 2); g.fillStyle = '#f1e7d0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 15px "Archivo Narrow", sans-serif'; g.fillText('CUM COLA', 32, 15, 58); g.fillRect(6, 26, 52, 1.5); g.restore(); return; g.fillStyle = '#f1e7d0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '17px "Pirata One", serif'; g.fillText('Cum', 32, 20); g.font = '17px "Pirata One", serif'; g.fillText('Cola', 32, 40); g.fillStyle = '#f1e7d0'; g.beginPath(); g.moveTo(4, 54); g.bezierCurveTo(20, 46, 44, 62, 60, 52); g.lineTo(60, 56); g.bezierCurveTo(44, 66, 20, 50, 4, 58); g.fill(); };
  (function addNow2() { if (window.ATL && ATL.add && !ATL.slots.mach239_cola) { ATL.add('mach239_cola', HIPAINT.mach239_cola, { hi: true, flat: true }); try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} } })();
  var COLA = null, CHAIRS = null; function colaM() { if (COLA) return COLA; var m = new R3.Mesh(), g = new R3.Mesh(); boxC(m, -0.45, 0, -0.35, 0.45, 1.95, 0.35, '#8a0c14'); standQ(g, 0, 0.352, 0, 0.8, 1.5, 1.9, TL('mach239_cola'), 1.5);
      boxC(m, -0.38, 0.55, 0.35, 0.18, 1.42, 0.37, '#12040a'); for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) { tub(g, [-0.3 + c * 0.14, 0.62 + r * 0.2, 0.33], [-0.3 + c * 0.14, 0.76 + r * 0.2, 0.33], 0.035, 0.035, ['#c4121c', '#f1e7d0', '#ffe36a', '#7adfff'][(r + c) % 4], 6, { cap: 1 }); }
      boxC(g, -0.37, 0.56, 0.355, 0.17, 1.41, 0.36, '#2a3a40'); boxC(m, 0.24, 0.9, 0.35, 0.4, 1.3, 0.37, '#2a2a30'); boxC(g, 0.27, 1.18, 0.371, 0.37, 1.25, 0.372, '#7aff6a'); boxC(m, -0.38, 0.12, 0.35, 0.18, 0.4, 0.38, '#12040a'); COLA = { m: m.upload(), g: g.upload() }; return COLA; }
  function chairsM() { if (CHAIRS) return CHAIRS; var m = new R3.Mesh(); boxC(m, -0.25, 0.0, -1.25, 0.25, 0.05, 1.25, '#2a2a30'); for (var k = -1; k <= 1; k++) { var z = k * 0.8; boxC(m, -0.24, 0.38, z - 0.36, 0.22, 0.46, z + 0.36, '#1a3a5a'); boxC(m, -0.3, 0.46, z - 0.36, -0.22, 0.95, z + 0.36, '#1a3a5a'); [[-0.2, -0.3], [0.18, -0.3], [-0.2, 0.3], [0.18, 0.3]].forEach(function (q) { boxC(m, q[0] - 0.02, 0.05, z + q[1] - 0.02, q[0] + 0.02, 0.38, z + q[1] + 0.02, '#8a8e96'); }); } CHAIRS = m.upload(); return CHAIRS; }
  var di3 = drawInterior; drawInterior = function (look) { var r = di3.apply(this, arguments); var I = G.interior, X = I && I.RM && I.RM.ex239; if (!X) return r;
    if (X.cola) { var M = MD(X.cola.x, 0, X.cola.z, X.cola.a, 0, 0), C = colaM(); R3.draw(C.m, ATT, { m: M }); R3.draw(C.g, ATT, { m: M, lit: false }); }
    if (X.bench) R3.draw(chairsM(), ATT, { m: MD(X.bench.x, 0, X.bench.z, X.bench.a - Math.PI / 2, 0, 0) });
    return r; };

  /* ================= SprayStation from every sofa seat that faces the telly ================= */
  var sd = sitDown; sitDown = function (s) { try { if (s && !s.spray && s.kind === 'sofa' && Math.abs(((s.a + Math.PI / 2) % 6.283 + 6.283) % 6.283) < 0.15 && window.CLUBROOM198 && CLUBROOM198()) s.spray = 1; } catch (e) {} return sd.apply(this, arguments); };

  /* ================= the telly off / on, and a radio ================= */
  function crtOf() { var I = G.interior; return I && I.RM && I.RM.crt; }
  var es2 = enterShop; enterShop = function () { var r = es2.apply(this, arguments); try { addTvUses(); } catch (e) {} return r; };
  function addTvUses() { var I = G.interior, c = crtOf(); if (!c || !G.indoorUses) return; var C = c, z = C.z, x = C.x + 0.6;
    G.indoorUses = G.indoorUses.filter(function (u) { return !u.tv239; });
    G.indoorUses.push({ tv239: 1, x: x, z: z, r: 0.75, get label() { return SV.tvOff239 ? 'TURN THE TV ON' : 'TURN THE TV OFF'; }, fn: function () { SV.tvOff239 = !SV.tvOff239; sfx.play('select'); toast(SV.tvOff239 ? 'TV off.' : 'TV on.'); persist(); } });
    if (!I.home && !G.indoorUses.some(function (u) { return u.label === 'THE RADIO'; })) { var rz = C.z - C.w / 2 - 0.45; I.radio239 = { x: C.x - 0.2, z: rz };
      G.indoorUses.push({ x: C.x + 0.5, z: rz, r: 0.8, label: 'THE RADIO', fn: function () { if (RAD.on) { radioOff(); G.homeRadio = 0; toast('Radio off.'); } else { radioOn({ t: { cls: 'car' } }); G.homeRadio = 1; toast('Radio on. RB changes the station.'); } } }); } }
  // the flat's uses are made by its own door code: catch them too
  setInterval(function () { var I = G.interior; if (I && crtOf() && G.indoorUses && !G.indoorUses.some(function (u) { return u.tv239; })) try { addTvUses(); } catch (e) {} }, 400);
  // the TV off: kill the video and black the screen; the boombox
  var BOOM = null; function boom() { if (BOOM) return BOOM; var m = new R3.Mesh(), g = new R3.Mesh(); boxC(m, -0.32, 0, -0.12, 0.32, 0.36, 0.12, '#2a2a30'); [-0.18, 0.18].forEach(function (x) { tub(m, [x, 0.17, 0.12], [x, 0.17, 0.13], 0.11, 0.11, '#12040a', 10, { cap: 1 }); tub(m, [x, 0.17, 0.13], [x, 0.17, 0.135], 0.04, 0.04, '#5a5a62', 8, { cap: 1 }); });
    boxC(g, -0.07, 0.25, 0.12, 0.07, 0.31, 0.125, '#7adfff'); tub(m, [-0.26, 0.36, 0], [-0.26, 0.46, 0], 0.012, 0.012, '#8a8e96', 4); tub(m, [0.26, 0.36, 0], [0.26, 0.46, 0], 0.012, 0.012, '#8a8e96', 4); boxC(m, -0.26, 0.44, -0.015, 0.26, 0.47, 0.015, '#8a8e96'); BOOM = { m: m.upload(), g: g.upload() }; return BOOM; }
  var di2 = drawInterior; drawInterior = function (look) { var r = di2.apply(this, arguments); var I = G.interior; if (I && I.radio239) { var B = boom(); if (window.RADIOTABLE240) { R3.draw(RADIOTABLE240(), ATT, { m: MD(I.radio239.x + 0.5, 0, I.radio239.z, Math.PI / 2, 0, 0) }); if (!I.RM.rtab240) { I.RM.rtab240 = 1; I.RM.boxes.push([I.radio239.x + 0.25, I.radio239.z - 0.35, I.radio239.x + 0.75, I.radio239.z + 0.35]); } } /* update 240: on its own little table */ R3.draw(B.m, ATT, { m: MD(I.radio239.x + 0.5, 0.62, I.radio239.z, Math.PI / 2, 0, 0) }); R3.draw(B.g, ATT, { m: MD(I.radio239.x + 0.5, 0.62, I.radio239.z, Math.PI / 2, 0, 0), lit: false, tint: RAD.on ? [1.4, 1.4, 1.4] : [0.3, 0.3, 0.3] }); }
    return r; };
  var BLK = {}; var dfx = drawFx; drawFx = function () { var r = dfx.apply(this, arguments); var c = SV.tvOff239 && G.interior && crtOf() && !(window.SB198 && SB198.on) ? crtOf() : null; if (c) try { var sc = CRTSCREEN223(c), k2 = [sc.x, sc.z, sc.w].join(','); if (!BLK[k2]) { var m = new R3.Mesh(); standQ(m, sc.x + 0.009, sc.z, Math.PI / 2, sc.w, sc.y0, sc.y1, TL('black'), 1); BLK[k2] = m.upload(); } R3.draw(BLK[k2], ATT, { lit: false, tint: [0.05, 0.05, 0.06] }); } catch (e) {} return r; };
})();
