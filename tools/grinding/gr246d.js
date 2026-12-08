/* update 246: what the new items do each step, how it all looks, and the screens (who goes down, secrets, items, marks) */
(function () {
  'use strict';
  var GR6 = window.__gr246, CH = GR6.CH, X = KIT.SPR, ACH = GR6.ACH, ACHI = GR6.ACHI, st = GR6.st, who = GR6.who;
  function stMax(k, v) { if (v > (SV.st[k] || 0)) SV.st[k] = v; }
  window.grPre = function () { return CH[who()].pre; };
  window.grName = function () { return CH[who()].n; };
  /* ---------- each step of play ---------- */
  function burst(x, y, d) { foes.forEach(function (e) { if (!e.dead && !e.ghost && Math.hypot(e.x - x, e.y - 8 - y) < 30 + e.r) dmgFoe(e, d, true); }); run.boomFx.push({ k: 'b', x: x, y: y, t: 0.25, r: 30 }); }
  function bigBoom(b) {
    foes.forEach(function (e) { var d = Math.hypot(e.x - b.x, e.y - b.y); if (!e.dead && d >= 50 + e.r && d < 88 + e.r) dmgFoe(e, 40 + run.floor * 6, true); });
    for (var cy = 0; cy < ROWS; cy++) for (var cx = 0; cx < COLS; cx++) { var tx = cx * TS + 13, ty = cy * TS + 13, t = room.tiles[cy][cx]; if ((t === 1 || t === 3) && Math.hypot(tx - b.x, ty - b.y) < 76) { room.tiles[cy][cx] = 0; fxPuff(tx, ty, '#8a6a6e', 6); } }
    run.boomFx.push({ k: 'b', x: b.x, y: b.y, t: 0.4, r: 88 });
  }
  function pre(dt) {
    var moving = Math.hypot(P.vx, P.vy) > 20, fl = run.floor;
    if (S.hyper && moving) P.cd -= dt * 0.3 * S.hyper;
    if (run.burst > 0) run.burst -= dt;
    if (S.baseSpeed) S.speed = Math.min(220, S.baseSpeed * (run.burst > 0 ? 1.3 : 1));
    tears.forEach(function (t) { if (t.pet || t.bag) return;
      if (S.wiggle) { t.wph = (t.wph || 0) + dt * 14; var a = Math.atan2(t.vy, t.vx) + Math.cos(t.wph) * 7 * dt, sp = Math.hypot(t.vx, t.vy); t.vx = Math.cos(a) * sp; t.vy = Math.sin(a) * sp; }
      if (S.grow && t.l0) { var k = t.l0 - t.life; t.r = Math.min(t.r0 * 2.4, t.r0 + k * 6); t.dmg = t.d0 * (1 + k * 0.9); }
      if (S.boomer && t.l0 && t.life < t.l0 * 0.55) { if (!t.back) { t.back = 1; t.hit = {}; }
        var a2 = Math.atan2(P.y - 16 - t.y, P.x - t.x), sp2 = Math.hypot(t.vx, t.vy), ca = Math.atan2(t.vy, t.vx), dA = ((a2 - ca + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ca += clamp(dA, -8 * dt, 8 * dt); t.vx = Math.cos(ca) * sp2; t.vy = Math.sin(ca) * sp2;
        if (Math.hypot(P.x - t.x, P.y - 16 - t.y) < 10) t.life = 0; }
      if (t.bnc > 0) { var nx = t.x + t.vx * dt, ny = t.y + t.vy * dt, bx = nx < 1 || nx > IW - 1, by = ny < -8 || ny > IH - 2;
        if (!bx && !by && !S.spectral) { var tt = tileAt(nx, ny + 12); if (tt === 1 || tt === 3) { var t1 = tileAt(nx, t.y + 12); if (t1 === 1 || t1 === 3) bx = true; else by = true; } }
        if (bx || by) { if (bx) t.vx = -t.vx; if (by) t.vy = -t.vy; t.bnc--; t.life = Math.max(t.life, 0.3); t.hit = {}; st('bounces'); } }
    });
    eshots.forEach(function (s) { if (s.g6) return; s.g6 = 1; if (S.slowmo) { s.vx *= 0.72; s.vy *= 0.72; if (s.life) s.life /= 0.72; } });
    /* things that circle you: block shots, hurt what they touch */
    var no = Math.min(6, Math.round(S.orbit || 0)); run.orbA = (run.orbA || 0) + dt * 2.6; run.orbs = [];
    for (var i = 0; i < no; i++) { var oa = run.orbA + i * 6.283 / no, ox = P.x + Math.cos(oa) * 26, oy = P.y - 12 + Math.sin(oa) * 17; run.orbs.push({ x: ox, y: oy });
      eshots.forEach(function (s) { if (s.puddle || s.k === 'drop' || s.delay > 0 || s.life <= 0) return; if (Math.hypot(s.x - ox, s.y - oy) < 8) { s.life = 0; st('blocks'); fxPuff(s.x, s.y, '#f1e7d0', 3); } });
      foes.forEach(function (e) { if (e.dead || e.ghost) return; var ey = e.boss ? e.y - e.h * 0.4 : e.y - 8; e.orbT = (e.orbT || 0) - dt / no; if (e.orbT <= 0 && Math.hypot(e.x - ox, ey - oy) < e.r + 6) { e.orbT = 0.3; dmgFoe(e, 2 + fl * 0.6 + S.dmg * 0.3, true); } }); }
    if (S.aura) { run.auraT = (run.auraT || 0) - dt; if (run.auraT <= 0) { run.auraT = 0.5; foes.forEach(function (e) { if (!e.dead && !e.ghost && Math.hypot(e.x - P.x, e.y - P.y) < 38 + e.r) { dmgFoe(e, Math.max(0.8, S.dmg * 0.3 * S.aura), true); if (S.poison) e.poison = Math.max(e.poison, 1); } }); } }
    if (S.creep) { run.crT = (run.crT || 0) - dt; if (moving && run.crT <= 0) { run.crT = 0.18; run.creep.push({ x: P.x, y: P.y, t: 2.4 }); if (run.creep.length > 40) run.creep.shift(); } }
    run.creep = (run.creep || []).filter(function (c) { c.t -= dt; return c.t > 0; });
    if (run.creep.length) foes.forEach(function (e) { if (e.dead || e.ghost || (e.f && e.f.fly) || (e.B && e.B.fly)) return; e.crT = (e.crT || 0) - dt; if (e.crT > 0) return;
      for (var j = 0; j < run.creep.length; j++) { var c = run.creep[j]; if (Math.hypot(e.x - c.x, e.y - c.y) < 10 + e.r) { e.crT = 0.4; dmgFoe(e, Math.max(0.6, S.dmg * 0.28), true); if (S.burn) e.burn = Math.max(e.burn, 1); if (S.poison) e.poison = Math.max(e.poison, 1); if (e.dead) st('kcreep'); break; } } });
    if (S.mend) { run.mendT = (run.mendT || 0) + dt * S.mend; if (run.mendT >= 35) { run.mendT = 0; if (P.hp < S.hpMax) { heal(1); pop(P.x, P.y - 40, '+HEALTH', '#ff6a74'); } } }
    if (S.bigbomb) bombs.forEach(function (b) { if (b.t - dt <= 0 && !b.g6x) { b.g6x = 1; bigBoom(b); } });
    /* the other ways down */
    if (room.trap2 && Math.hypot(P.x - room.trap2.x, P.y - room.trap2.y) < 12) { room.trap2 = null; run.nextAlt = true; sfx.play('door'); G.fadeIn = 0.6; newFloor(run.floor + 1); return; }
    if (room.beam && Math.hypot(P.x - room.beam.x, P.y - room.beam.y) < 14) { room.beam = null; room.trap = null; run.route = 'cath'; sfx.play('power'); G.fadeIn = 0.8; KIT.flash(0.4); newFloor(run.floor + 1); return; }
    /* keeping count */
    var dc = P.coins - run.lastCoins;
    if (dc > 0) { st('coins', dc); if (S.luckycoin && Math.random() < Math.min(0.8, S.luckycoin)) { P.coins += dc; pop(P.x, P.y - 40, 'x2', '#ffe36a'); } }
    else if (dc < 0 && room.type !== 'arcade') st('spent', -dc);
    run.lastCoins = P.coins; stMax('maxcoins', P.coins); if (P.coins >= 99) GR6.mark('rich');
    if (P.keys < run.lastKeys) st('keys', run.lastKeys - P.keys); run.lastKeys = P.keys;
    bombs.forEach(function (b) { if (!b.g6) { b.g6 = 1; st('bombs'); } });
    var r = 0, p = 0; room.tiles.forEach(function (row) { row.forEach(function (t) { if (t === 1) r++; else if (t === 3) p++; }); });
    if (run.tilesRoom === room && run.tiles) { if (r < run.tiles[0]) st('rocks', run.tiles[0] - r); if (p < run.tiles[1]) st('piles', run.tiles[1] - p); } run.tiles = [r, p]; run.tilesRoom = room;
    if (room.chests) { var op = room.chests.filter(function (c) { return c.open; }).length; if (op > (room.g6ch || 0)) { st('chests', op - (room.g6ch || 0)); room.g6ch = op; } }
    if (room.slot && room.slot.pulls > (room.g6pl || 0)) { st('pulls', room.slot.pulls - (room.g6pl || 0)); room.g6pl = room.slot.pulls; }
    room.peds.forEach(function (pd) { if (pd.price && !pd.item && !pd.g6b) { pd.g6b = 1; st('buys'); } });
    var pr = room.pick.filter(function (q) { return q.price; }).length; if (room.g6pr !== undefined && pr < room.g6pr) st('buys', room.g6pr - pr); room.g6pr = pr;
    stMax('pets', pets.length);
    run.chk = (run.chk || 0) - dt; if (run.chk <= 0) { run.chk = 0.6; GR6.grCheck(); }
  }
  function onHit(t, e) {
    if (t.pet) { if (e.dead) st('petkills'); return; }
    if (e.charm > 2.3 && !e.g6ch) { e.g6ch = 1; st('charms'); }
    if (!e.boss) {
      if (S.knock) { var sp = Math.hypot(t.vx, t.vy) || 1; moveBody(e, t.vx / sp * 14 * S.knock, t.vy / sp * 14 * S.knock, e.r, !!(e.f && e.f.fly)); }
      if (S.freeze && Math.random() < S.freeze) { e.frz = 1.3; st('freezes'); }
      if (S.fear && Math.random() < S.fear) { e.fear = 2.5; st('fears'); }
    }
    if (S.leech && Math.random() < S.leech) { heal(1); pop(P.x, P.y - 40, '+HEALTH', '#ff6a74'); }
    if (S.chain && Math.random() < Math.min(0.8, S.chain)) { var o = null, bd = 90; foes.forEach(function (f) { if (f !== e && !f.dead && !f.ghost) { var d = Math.hypot(f.x - e.x, f.y - e.y); if (d < bd) { bd = d; o = f; } } });
      if (o) { run.boomFx.push({ k: 'zap', x: e.x, y: e.y - 8, x2: o.x, y2: o.y - 8, t: 0.18 }); dmgFoe(o, (t.d0 || t.dmg) * 0.6, true); st('chains'); } }
    if (S.splash) { foes.forEach(function (f) { if (f !== e && !f.dead && !f.ghost && Math.hypot(f.x - e.x, f.y - e.y) < 26 + f.r) dmgFoe(f, t.dmg * 0.4 * S.splash, true); }); fxPuff(e.x, e.y - 8, '#d88a3a', 6); fxPuff(e.x, e.y - 8, '#f2dea0', 4); }
    if (S.split && !t.child && !t.g6split) { t.g6split = 1; var a = Math.atan2(t.vy, t.vx), sp2 = Math.hypot(t.vx, t.vy), rr = Math.max(2.5, t.r * 0.7);
      [-0.7, 0.7].forEach(function (o2) { var h = {}; h[e.id] = 1; tears.push({ x: t.x, y: t.y, vx: Math.cos(a + o2) * sp2 * 0.85, vy: Math.sin(a + o2) * sp2 * 0.85, life: 0.45, dmg: t.dmg * 0.5, r: rr, hit: h, mine: 1, child: 1, spr: t.spr, l0: 0.45, r0: rr, d0: t.dmg * 0.5, bnc: 0 }); }); }
  }
  function post(before, hn) {
    var byId = {}; foes.forEach(function (e) { if (e.id) byId[e.id] = e; });
    before.forEach(function (t, i) {
      var keys = t.hit ? Object.keys(t.hit) : []; if (keys.length > hn[i]) keys.slice(hn[i]).forEach(function (id) { var e = byId[id]; if (e) onHit(t, e); });
      if (t.life <= 0 && !t.pet && !t.bag && S.explode && !t.g6dead) { t.g6dead = 1; burst(t.x, t.y, t.dmg * 0.6 * S.explode); st('booms'); }
    });
  }
  var ush0 = updShots;
  updShots = function (dt) {
    if (G.mode !== 'play' || !room || !run || !S) { ush0(dt); return; }
    var r0 = room; pre(dt); if (G.mode !== 'play' || room !== r0) return;
    var before = tears.slice(), hn = before.map(function (t) { return t.hit ? Object.keys(t.hit).length : 0; });
    ush0(dt); post(before, hn);
    (run.boomFx || []).forEach(function (f) { f.t -= dt; }); run.boomFx = (run.boomFx || []).filter(function (f) { return f.t > 0; });
  };
  /* frozen foes stand still; scared ones run */
  var uf0 = updFoes;
  updFoes = function (dt) {
    var held = [];
    foes.forEach(function (e) { if (e.frz > 0 || e.fear > 0) { if (e.boss) { e.frz = e.fear = 0; return; } held.push([e, e.charm]); e.charm = 1e-9; } });
    uf0(dt);
    held.forEach(function (h) { var e = h[0]; e.charm = h[1];
      if (e.frz > 0) e.frz -= dt;
      else if (e.fear > 0) { e.fear -= dt; var dx = e.x - P.x, dy = e.y - P.y, d = Math.hypot(dx, dy) || 1, sp = (e.f.spd || 40) * 0.8; e.face = dx > 0 ? 1 : -1; moveBody(e, dx / d * sp * dt, dy / d * sp * dt, e.r, !!e.f.fly); } });
  };
  /* ---------- drawing ---------- */
  var dr0 = drawRoom;
  drawRoom = function () {
    dr0(); var c = KIT.ctx, t = KIT.t;
    if (run.creep && run.creep.length) { var col = S.burn ? '#ff7a20' : S.poison ? '#7dff3a' : who() === 'lab' ? '#6e3e14' : who() === 'dribbles' ? '#9aff2a' : '#f1e0b0';
      run.creep.forEach(function (q) { c.globalAlpha = Math.min(0.55, q.t * 0.4); c.fillStyle = col; c.beginPath(); c.ellipse(IX0 + q.x, IY0 + q.y, 9, 5, 0, 0, 6.29); c.fill(); }); c.globalAlpha = 1; }
    if (room.trap2) { var x = IX0 + room.trap2.x, y = IY0 + room.trap2.y; KIT.spr('gr_trap', x, y, { anchor: 'c' }); c.globalAlpha = 0.35 + Math.sin(t * 4) * 0.1; c.fillStyle = '#8a0a3a'; c.beginPath(); c.ellipse(x, y, 16, 11, 0, 0, 6.29); c.fill(); c.globalAlpha = 1; KIT.text('THE DARK WAY', x, y + 14, { align: 'center', size: 6, col: '#ff6a9a' }); }
    if (room.beam) { var bx = IX0 + room.beam.x, by = IY0 + room.beam.y, k = 0.5 + Math.sin(t * 3) * 0.15;
      c.globalAlpha = 0.18 * k * 2; c.fillStyle = '#e8f4ff'; c.fillRect(bx - 14, IY0, 28, by - IY0); c.globalAlpha = 0.3 * k * 2; c.fillRect(bx - 6, IY0, 12, by - IY0); c.globalAlpha = 0.6; c.beginPath(); c.ellipse(bx, by, 16, 7, 0, 0, 6.29); c.fill(); c.globalAlpha = 1;
      for (var i = 0; i < 5; i++) { var py = IY0 + ((t * 40 + i * 37) % (by - IY0)); R('#ffffff', bx - 6 + (i * 5) % 12, py, 1, 2); }
      KIT.text('UP INTO THE LIGHT', bx, by + 10, { align: 'center', size: 6, col: '#9adfff' }); }
    if (room.trap && (room.trap2 || room.beam)) KIT.text(room.beam ? 'DOWN' : 'DOWN', IX0 + room.trap.x, IY0 + room.trap.y + 14, { align: 'center', size: 6, col: '#a6968f' });
  };
  var dw0 = drawWorld;
  drawWorld = function () {
    dw0(); var c = KIT.ctx;
    if (S.aura) { c.globalAlpha = 0.12 + Math.sin(KIT.t * 5) * 0.04; c.fillStyle = S.poison ? '#7dff3a' : '#ffe36a'; c.beginPath(); c.ellipse(IX0 + P.x, IY0 + P.y - 8, 42, 28, 0, 0, 6.29); c.fill(); c.globalAlpha = 1; }
    (run.orbs || []).forEach(function (o, i) { var x = IX0 + o.x, y = IY0 + o.y; c.globalAlpha = 0.3; c.fillStyle = '#fff4c0'; c.beginPath(); c.arc(x, y, 6, 0, 6.29); c.fill(); c.globalAlpha = 1; KIT.spr(CH[who()].tear || 'gr_tearc', x, y, { anchor: 'c', sc: 1.3 }); });
    foes.forEach(function (e) { if (e.dead) return; var x = IX0 + e.x, y = IY0 + e.y - 26;
      if (e.frz > 0) { R('#9adfff', x - 4, y, 8, 1); R('#9adfff', x - 0.5, y - 4, 1, 9); R('#ffffff', x - 1, y - 1, 2, 2); }
      else if (e.fear > 0) KIT.text('!', x, y - 4, { align: 'center', size: 8, col: '#b04aff' }); });
    (run.boomFx || []).forEach(function (f) {
      if (f.k === 'zap') { c.strokeStyle = '#ffe36a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(IX0 + f.x, IY0 + f.y); var mx = (f.x + f.x2) / 2 + rnd(-8, 8), my = (f.y + f.y2) / 2 + rnd(-8, 8); c.lineTo(IX0 + mx, IY0 + my); c.lineTo(IX0 + f.x2, IY0 + f.y2); c.stroke(); }
      else { var k = 1 - f.t / 0.3; c.fillStyle = 'rgba(255,' + Math.round(220 - k * 120) + ',80,' + Math.max(0, 0.8 - k * 0.8) + ')'; c.beginPath(); c.arc(IX0 + f.x, IY0 + f.y, 6 + k * f.r, 0, 6.28); c.fill(); } });
  };
  /* secrets pop up at the bottom as they unlock */
  function rewardDraw(a, x, y) { var r = a.r;
    if (r.indexOf('ch:') === 0) KIT.spr(CH[r.slice(3)].pre + '_d0', x + 9, y + 20, { sc: 0.6 });
    else if (r.indexOf('f:') === 0) KIT.spr(r === 'f:egg' ? 'f_egg_1' : 'gr_trap', x + 9, y + 9, { anchor: 'c', sc: r === 'f:egg' ? 0.22 : 0.8 });
    else KIT.spr('it_' + r, x, y, { anchor: 'tl' }); }
  function drawToasts() { var q = GR6.toasts[0]; if (!q) return; q.t -= 1 / 60; if (q.t <= 0) { GR6.toasts.shift(); return; }
    var a = Math.max(0, Math.min(1, q.t * 3, (3.4 - q.t) * 4)), y = H - 50, x0 = W / 2 - 140; KIT.ctx.save(); KIT.ctx.globalAlpha = a;
    KIT.panel(x0, y, 280, 42, { fill: 'rgba(14,7,8,0.92)' }); rewardDraw(q.a, x0 + 10, y + 12);
    KIT.text('SECRET UNLOCKED', W / 2 + 10, y + 6, { align: 'center', size: 6, col: '#ffe36a' }); KIT.text(q.a.n, W / 2 + 10, y + 16, { align: 'center', size: 8, max: 230 }); KIT.text(GR6.rewardName(q.a), W / 2 + 10, y + 28, { align: 'center', size: 6, col: '#a6968f', max: 230 });
    KIT.ctx.restore(); }
  var dh0 = drawHud;
  drawHud = function () { dh0(); if (run && run.lives > 0) { KIT.spr('gr_heart', 6, 31, { anchor: 'tl', sc: 0.8 }); KIT.text('x' + run.lives, 18, 33, { size: 6, col: '#ffe36a' }); } drawToasts(); };
  var dt0 = drawTitle;
  drawTitle = function () { dt0(); drawToasts(); };

  /* ---------- the screens ---------- */
  function whenReady(img, fn) { if (img && img.tagName === 'IMG' && !img.complete) img.addEventListener('load', fn); else fn(); }
  function drawSpr(g, name, x, y, sc, sil) { var f = X[name]; if (!f) return; var img = f[4] || KIT.sheet;
    whenReady(img, function () { if (!KIT.sheetReady && !f[4]) { setTimeout(function () { drawSpr(g, name, x, y, sc, sil); }, 150); return; }
      g.imageSmoothingEnabled = false;
      if (sil) { var q = GR6.cv(f[2], f[3]); q.g.drawImage(img, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3]); q.g.globalCompositeOperation = 'source-in'; q.g.fillStyle = '#6a4a52'; q.g.fillRect(0, 0, f[2], f[3]); g.drawImage(q.c, 0, 0, f[2], f[3], Math.round(x), Math.round(y), f[2] * sc, f[3] * sc); }
      else g.drawImage(img, f[0], f[1], f[2], f[3], Math.round(x), Math.round(y), f[2] * sc, f[3] * sc); }); }
  function fitSpr(g, name, w, h, sil, pad) { var f = X[name]; if (!f) return; pad = pad || 6; var k = Math.max(1, Math.floor(Math.min((w - pad) / f[2], (h - pad) / f[3]))); if (f[2] * k > w || f[3] * k > h) k = Math.min(w / f[2], h / f[3]); drawSpr(g, name, (w - f[2] * k) / 2, (h - f[3] * k) / 2, k, sil); }
  function drawChar(g, w, W2, H2, sil, big) {
    var name = CH[w].pre + '_d0';
    if (!big) { fitSpr(g, name, W2, H2, sil, 4); return; }
    var f = X[name]; if (!f) return; var k = Math.max(1, Math.floor(Math.min((W2 - 10) / f[2], (H2 - 24) / f[3]))); drawSpr(g, name, (W2 - f[2] * k) / 2, 2, k, sil);
    if (sil) return; var m = SV.mk[w] || {}; GR6.MK.forEach(function (key, i) { var x = 4 + (i % 8) * 11, y = H2 - 20 + Math.floor(i / 8) * 9; g.fillStyle = '#12040a'; g.fillRect(x, y, 9, 7); g.fillStyle = m[key] ? '#ffe36a' : '#3a2a2e'; g.fillRect(x + 1, y + 1, 7, 5); });
  }
  function charStats(w) { var s = { dmgAdd: 0, dmgMul: 1, rate: 2.7, rateMul: 1, range: 0.75, ss: 0, spd: 1, hpMax: 6 }; if (CH[w].modF) CH[w].modF(s, { roll: 0 }); return { hp: s.hpMax / 2, dmg: (3.5 + s.dmgAdd) * s.dmgMul, fire: s.rate * s.rateMul, spd: s.spd, range: s.range }; }
  function lockHow(w) { var a = ACHI[CH[w].lock]; return a ? a.d + '.' : ''; }
  function charSelect() {
    var slots = GR6.ORDER.map(function (w) { var c = CH[w], ok = GR6.charOK(w), m = GR6.marksOf(w), s = charStats(w);
      return { draw: function (g, W2, H2) { drawChar(g, w, W2, H2, !ok, W2 > 70); }, name: ok ? c.n : 'Locked', desc: ok ? c.pass.join('. ') + '.' : 'To unlock: ' + lockHow(w),
        stats: ok ? [['HEARTS', String(s.hp)], ['DAMAGE', s.dmg.toFixed(1)], ['TEARS', s.fire.toFixed(1)], ['SPEED', s.spd.toFixed(2)], ['RANGE', s.range.toFixed(2)], ['MARKS', m + ' / 16']] : [],
        tag: ok ? (m ? String(m) : '') : '?', gold: ok && w === SV.who, dim: !ok, dis: !ok, act: 'PLAY AS ' + (ok ? c.n.split(' ').pop().toUpperCase() : '???'), def: w === SV.who,
        fn: function () { if (!ok) return; SV.who = w; persist(); KIT.closeMenu(); pets = []; newRun(); } }; });
    KIT.inv({ cls: 'gr6', title: 'Who Goes Down?', cols: 4, min: 8, slots: slots, close: titleMenu, foot: 'Every character has 16 marks to earn, and every mark unlocks an item.' });
  }
  function rewardIcon(g, a, w, h, sil) { var r = a.r;
    if (r.indexOf('ch:') === 0) fitSpr(g, CH[r.slice(3)].pre + '_d0', w, h, sil, 4);
    else if (r.indexOf('f:') === 0) fitSpr(g, r === 'f:egg' ? 'f_egg_1' : r === 'f:ext' ? 'f_blum_0' : 'gr_trap', w, h, sil, 6);
    else fitSpr(g, 'it_' + r, w, h, sil, 8); }
  function progress(tab) {
    var tabs = [['sec', 'SECRETS'], ['items', 'ITEMS'], ['marks', 'MARKS']].map(function (q) { return { label: q[1], on: q[0] === tab, fn: function () { progress(q[0]); } }; });
    var nU = ACH.filter(function (a) { return GR6.unl(a.id); }).length, slots, title, foot;
    if (tab === 'sec') { title = 'Secrets  ' + nU + ' / ' + ACH.length; foot = 'Do what a secret asks and what it unlocks joins the lair for every run after.';
      slots = ACH.map(function (a) { var ok = GR6.unl(a.id); return { draw: function (g, w, h) { rewardIcon(g, a, w, h, !ok); }, name: a.n, desc: a.d + '. ' + (ok ? 'Unlocked: ' : 'Unlocks: ') + GR6.rewardName(a) + (ITEM[a.r] && ok ? ' (' + ITEM[a.r].d + ')' : ''), tag: ok ? '✓' : '', gold: ok, dim: !ok }; }); }
    else if (tab === 'items') { var L = ITEMS.filter(function (it) { return it.id !== '_ch'; }), nOk = L.filter(function (it) { return GR6.itemOK(it.id); }).length, nSeen = L.filter(function (it) { return SV.seen[it.id]; }).length;
      title = 'Items  ' + nSeen + ' found  ·  ' + nOk + ' / ' + L.length + ' unlocked'; foot = 'Locked items never turn up until their secret is done.';
      slots = L.map(function (it) { var ok = GR6.itemOK(it.id), seen = SV.seen[it.id], la = ACHI[GR6.ITEMLOCK[it.id]];
        return { draw: function (g, w, h) { fitSpr(g, 'it_' + it.id, w, h, !ok, 8); }, name: ok ? it.n : 'Locked', desc: ok ? it.d + (seen ? '.' : '. Not found yet.') : 'To unlock: ' + (la ? la.d + '.' : ''), tag: '', gold: !!seen, dim: !ok }; }); }
    else { var tot = 0; GR6.ORDER.forEach(function (w) { tot += GR6.marksOf(w); }); title = 'Completion Marks  ' + tot + ' / ' + GR6.ORDER.length * 16; foot = 'Beat each boss, Blumhead and the lair\'s deepest with everyone.';
      slots = GR6.ORDER.map(function (w) { var ok = GR6.charOK(w), m = SV.mk[w] || {};
        return { draw: function (g, W2, H2) { drawChar(g, w, W2, H2, !ok, W2 > 70); }, name: ok ? CH[w].n : 'Locked', desc: ok ? GR6.marksOf(w) + ' of 16 marks, each one unlocks an item. ' + (GR6.marksOf(w) ? 'Done: ' + GR6.MK.filter(function (k) { return m[k]; }).map(function (k) { return GR6.MKS[k]; }).join(', ') + '. ' : '') + (GR6.marksOf(w) < 16 ? 'Still to do: ' + GR6.MK.filter(function (k) { return !m[k]; }).map(function (k) { return GR6.MKS[k]; }).join(', ') + '.' : '') : 'To unlock: ' + lockHow(w),
          tag: ok ? String(GR6.marksOf(w)) : '?', gold: GR6.marksOf(w) === 16, dim: !ok }; }); }
    KIT.inv({ cls: 'gr6', title: title, tabs: tabs, cols: tab === 'marks' ? 4 : 10, min: tab === 'marks' ? 8 : 0, slots: slots, close: titleMenu, foot: foot });
  }
  function floorsNow() { return GR6.unl('a_egg') ? 'Ten' : GR6.unl('a_ext') ? 'Eight' : 'Six'; }
  titleMenu = function () {
    G.mode = 'title'; run = null; music.play('grtitle'); GR6.grCheck(true);
    var nU = ACH.filter(function (a) { return GR6.unl(a.id); }).length, tot = 0; GR6.ORDER.forEach(function (w) { tot += GR6.marksOf(w); });
    var L = ITEMS.filter(function (it) { return it.id !== '_ch'; }), nOk = L.filter(function (it) { return GR6.itemOK(it.id); }).length, nSeen = L.filter(function (it) { return SV.seen[it.id]; }).length;
    var sub = floorsNow() + " floors of Blumhead's Lair" + (GR6.unl('a_alt') ? ', and an alternate for each' : '') + '. A boss at the end of every one.' + (GR6.unl('a_egg') ? ' The Almighty Egg at the very bottom.' : GR6.unl('a_ext') ? ' Super Blumhead or the Pale Moon at the bottom.' : ' Blumhead at the bottom.');
    KIT.menu({ cls: 'clear', logo: '../assets/gr-logo.webp', title: 'The Grinding of Cumhead', sub: sub,
      items: [{ label: 'START A RUN', sub: 'As ' + CH[SV.who].n + '. Pick someone else on the next screen', fn: charSelect, cls: 'hot', def: true },
        { label: 'SECRETS', sub: nU + ' of ' + ACH.length + ' unlocked', fn: function () { progress('sec'); } },
        { label: 'ITEMS', sub: nSeen + ' found  ·  ' + nOk + ' of ' + L.length + ' unlocked', fn: function () { progress('items'); } },
        { label: 'COMPLETION MARKS', sub: tot + ' of ' + GR6.ORDER.length * 16, fn: function () { progress('marks'); } },
        { label: 'HOW TO PLAY', fn: helpMenu }],
      note: 'Best floor ' + SV.best + '  ·  Runs ' + SV.runs + '  ·  Wins ' + SV.wins });
  };
  itemsMenu = function () { progress('items'); };
  GR6.charSelect = charSelect; GR6.progress = progress;
  var css = document.createElement('style'); css.textContent = '#menu.inv.gr6 .igrid{max-height:min(60vh,380px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:#c4121c #12040a}'; document.head.appendChild(css);
  GR6.grCheck(true);
  window.__gr6 = { GR6: GR6, SV: SV, ACH: ACH, CH: CH, get run() { return run; }, get S() { return S; }, get P() { return P; }, get room() { return room; }, get foes() { return foes; }, get tears() { return tears; },
    unlockAll: function () { ACH.forEach(function (a) { SV.unl[a.id] = 1; }); persist(); }, lockAll: function () { SV.unl = {}; persist(); },
    start: function (w) { SV.who = w; pets = []; newRun(); }, take: function (id) { takeItem(id); }, newFloor: function (n) { newFloor(n); }, roomClear: function () { roomClear(); }, enterRoom: function (c, d) { enterRoom(c, d); },
    killAll: function () { foes.forEach(function (e) { e.hp = 0; killFoe(e); }); }, charSelect: charSelect, progress: progress, step: function (n) { for (var i = 0; i < n; i++) { KIT.tick(); update(1 / 60); } } };
})();
if (G.mode === 'title') titleMenu();
