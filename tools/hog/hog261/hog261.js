/* ---------- update 261 (his ask: the new cast in every game, with their passives made to fit it): Jizzelle, Big Wad and
   Dribbles in Cumhead the Spermhog, open from the start, after Shithead Laboozie on Data Select.
   JIZZELLE. B: Champagne Corks (they curve onto the nearest foe in front). Guest List: drops are worth 25% more, and she
     starts every act and every checkpoint with 10.
   BIG WAD. B: Nattyboro's Glowing Spanner (thrown, it spins out through walls and comes back, hitting everything twice,
     one at a time). Mosh Pit: at a run he goes straight through foes, smashing them, and a hit only costs him half his drops.
   DRIBBLES. B: Cumhead's shot. Hyper: runs 20% faster, a third jump in the air, and his green exhaust flames burn anything
     on his tail at speed.
   Their frames are the Grinding of Cumhead's chibis (tools/hog/hog261/sprites261.py), on their own sheet. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __HOG261_SPR__; IMG.src = '__HOG261_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  var KEY = { jizzelle: 'jz', bigwad: 'bw', dribbles: 'db' };
  var PASS = { jizzelle: 'B CORKS · GUEST LIST', bigwad: 'B SPANNER · MOSH PIT', dribbles: 'B SHOT · HYPER' };
  SUPERPAL.jizzelle = ['#7a2a4a', '#ff7ab8', '#ffc8e0', '#fff4fa']; SUPERPAL.bigwad = ['#1e5a10', '#5ad81a', '#b8ff7a', '#f4ffe0']; SUPERPAL.dribbles = ['#3a6a00', '#9aff2a', '#e0ff9a', '#ffffff'];
  function nk(C) { return C && C.kind === 'new' ? C.id : null; }
  function me() { return nk(CHR()); }

  /* ---- the characters ---- */
  var NEWC = [{ id: 'jizzelle', kind: 'new', name: 'JIZZELLE', sc: 1.3, sup: 'jizzelle' }, { id: 'bigwad', kind: 'new', name: 'BIG WAD', sc: 1.3, sup: 'bigwad' }, { id: 'dribbles', kind: 'new', name: 'DRIBBLES', sc: 1.3, sup: 'dribbles' }];
  var mk = mkChars; mkChars = function () { var L = mk(); var i = 0; L.forEach(function (c, j) { if (c.id === 'lab') i = j + 1; }); L.splice.apply(L, [i, 0].concat(NEWC)); return L; };
  var cd = charDef; charDef = function (id) { for (var i = 0; i < NEWC.length; i++) if (NEWC[i].id === id) return NEWC[i]; return cd(id); };
  refreshChars();

  /* ---- their frames ---- */
  var ff = frameFor; frameFor = function (C, p, sp) { var w = nk(C); if (!w) return ff(C, p, sp); var P = 'hg_' + KEY[w] + '_';
    if (p.state === 'dead' || p.state === 'hurt') return P + 'hurt'; if (p.atkT > 0) return P + 'atk'; if (p.air) return P + 'spin' + (Math.floor(G.t * 18) % 4);
    if (sp < 8) return P + 'idle' + (Math.floor(G.t * 3) % 2); return P + 'run' + (Math.floor((p.dist || 0) / (sp < 115 ? 6 : 8)) % 4); };
  var ci = charIdle; charIdle = function (C, t) { var w = nk(C); return w ? 'hg_' + KEY[w] + '_idle' + (Math.floor(t * 3) % 2) : ci(C, t); };
  var dci = drawCharIcon; drawCharIcon = function (C, x, y) { var w = nk(C); if (w) spr('hg_' + KEY[w] + '_icon', x, y, { anchor: 'b', sc: 0.6 }); else dci(C, x, y); };
  var dli = drawLifeIcon; drawLifeIcon = function (x, y) { var w = me(); if (w) spr('hg_' + KEY[w] + '_icon', x, y, { sc: 0.7 }); else dli(x, y); };
  var sb = ssBack; ssBack = function (i) { var w = me(); return w ? 'hg_' + KEY[w] + '_back' + i : sb(i); };
  var sn = superName; superName = function () { var C = CHR(); return nk(C) ? 'SUPER ' + C.name + '!' : sn(); };
  var shn = shortName; shortName = function () { var C = CHR(); return nk(C) ? C.name : shn(); };
  // on Data Select, what they do under their name
  var dcs = drawCharStand; drawCharStand = function (C, x, y, t) { dcs(C, x, y, t); var w = nk(C); if (w && G.mode !== 'play') text(PASS[w], x, y + 14, { size: 4, align: 'center', col: '#ffe36a' }); };
  var hp = homPad; homPad = function () { hp(); var w = me(); if (!w) return; try { var s = document.querySelectorAll('#acts .pbtn small'); if (s[1]) s[1].textContent = w === 'jizzelle' ? 'CORK' : w === 'bigwad' ? 'SPANNER' : 'SHOT'; } catch (e) {} };

  /* ---- B, Hyper's speed and third jump, the flames ---- */
  function nearestAhead(x, y, f) { var best = null, bd = 230; ENTS.forEach(function (e) { if (e.k !== 'foe' || !e.alive || (e.F.beh === 'pop' && (e.rise || 0) < 0.4)) return; var dx = e.x - x; if (dx * f < -10) return; var d = Math.hypot(dx, e.y - 14 - y); if (d < bd) { bd = d; best = e; } });
    if (!best && G.boss && G.boss.alive) { var b = bossList()[0]; if (b && (b.x - x) * f > -10 && Math.hypot(b.x - x, b.y - b.h / 2 - y) < 260) return { x: b.x, y: b.y - b.h / 2 + 14 }; } return best; }
  var sP = stepPlayer; stepPlayer = function (dt) {
    var p = PL, w = me(), n0 = SHOTS.length, j0 = p ? p.jumps : 0, a0 = p ? p.air : false, jHeld = KIT.held('a'), jp = jHeld && !G.newPrevJ; G.newPrevJ = jHeld;
    var keep = null; if (w === 'dribbles') { keep = [PHYS.top, PHYS.acc]; PHYS.top *= 1.2; PHYS.acc *= 1.2; }
    try { sP(dt); } finally { if (keep) { PHYS.top = keep[0]; PHYS.acc = keep[1]; } }
    if (!w || !PL) return; p = PL;
    for (var i = n0; i < SHOTS.length; i++) { var s = SHOTS[i]; if (s.k !== 'sperm' || !s.mine) continue;
      if (w === 'jizzelle') { s.k = 'cork'; s.vx = p.face * 360 + (p.air ? p.vx : p.gsp) * 0.3; s.vy = -60; s.life = 1.3; s.f = p.face; sfx.play('pop'); }
      else if (w === 'bigwad') { if (SHOTS.some(function (q) { return q.k === 'spanner' && q.life > 0; })) { s.life = 0; continue; }
        s.k = 'spanner'; s.vx = p.face * 430 + (p.air ? p.vx : p.gsp) * 0.3; s.vy = 0; s.life = 4; s.pierce = 1; s.ghost = 1; s.dmg = 2; s.out = 1; s.d = 0; s.big = 4; } }
    SHOTS.forEach(function (s) { if (s.life <= 0) return;
      if (s.k === 'cork') { var t = nearestAhead(s.x, s.y, s.f); if (t) { var dx = t.x - s.x, dy = t.y - 14 - s.y, m = Math.hypot(dx, dy) || 1, v = Math.max(300, Math.hypot(s.vx, s.vy)); s.vx += (dx / m * v - s.vx) * Math.min(1, dt * 7); s.vy += (dy / m * v - s.vy) * Math.min(1, dt * 7); } else s.vy += 300 * dt;
        if (Math.random() < 0.5) FX.push({ k: 'bit', x: s.x, y: s.y, vx: -s.vx * 0.1, vy: -20, t: 0.25, c: Math.random() < 0.5 ? '#fff4d0' : '#ffe36a' }); }
      if (s.k === 'spanner') { if (s.out) { s.d += Math.abs(s.vx) * dt; if (s.d > 150) { s.out = 0; s.seen = {}; } }
        else { var dx2 = p.x - s.x, dy2 = p.y - 20 - s.y, m2 = Math.hypot(dx2, dy2) || 1; if (m2 < 16) { s.life = 0; return; } s.vx = dx2 / m2 * 470; s.vy = dy2 / m2 * 470; s.life = Math.max(s.life, 0.5); }
        if (Math.random() < 0.4) FX.push({ k: 'bit', x: s.x, y: s.y, vx: 0, vy: -20, t: 0.3, c: '#7dff3a' }); } });
    if (w === 'dribbles' && p.state === 'normal') {
      if (jp && a0 && j0 === 2 && p.air && p.jumps === 2 && !G.super && !canSuper()) { p.vy = -PHYS.jump2 * 0.95; p.jumps = 3; sfx.play('jump2'); FX.push({ k: 'ring', x: p.x, y: p.y, t: 0.3 }); bits(p.x, p.y, 8, ['#7dff3a', '#d8ff9a'], 90); }
      var v = p.air ? p.vx : p.gsp; if (Math.abs(v) > 220) { var f = v > 0 ? 1 : -1;
        for (var q = 0; q < 2; q++) FX.push({ k: 'bit', x: p.x - f * (8 + Math.random() * 6), y: p.y - 6 - Math.random() * 12, vx: -f * (60 + Math.random() * 80), vy: -20 - Math.random() * 30, t: 0.3, c: ['#5ad81a', '#7dff3a', '#d8ff9a'][q + (Math.random() < 0.5 ? 0 : 1)] });
        homHit(p.x - f * 46, p.y - 28, p.x - f * 6, p.y, 1, { walls: false }); } }
  };

  /* ---- Mosh Pit: through foes at a run, half his drops kept ---- */
  var tc = touch; touch = function (e, dt) { var p = PL;
    if (me() === 'bigwad' && e.k === 'foe' && e.alive && p && p.state === 'normal' && !p.air && Math.abs(p.gsp) > 160 && !(e.F.beh === 'pop' && (e.rise || 0) < 0.4)) { var w = e.small ? 8 : 11, h = e.small ? 14 : 24;
      if (Math.abs(p.x - e.x) < w + PHW && p.y > e.y - h - 4 && p.y - PH < e.y) { hitFoe(e, 99); G.shake = Math.max(G.shake, 3); sfx.play('thud'); bits(e.x, e.y - 12, 10, ['#f1e7d0', '#c4121c', '#12040a'], 140); return; } }
    return tc(e, dt); };
  var hu = hurt; hurt = function (srcx, hazard) { var p = PL;
    if (me() === 'bigwad' && p && p.state === 'normal' && !(p.inv > 0) && !(G.star > 0) && G.mode === 'play' && !p.shield && G.drops > 1) { var keep = Math.floor(G.drops / 2); G.drops -= keep; hu(srcx, hazard); G.drops += keep; FX.push({ k: 'item', x: p.x, y: p.y - 50, t: 1, s: 'MOSH PIT', vx: 0, vy: -20, g: 0 }); return; }
    return hu(srcx, hazard); };

  /* ---- Guest List: drops +25% (every fourth counts twice), and 10 to start with ---- */
  var gd = gotDrop; gotDrop = function (quiet) { gd(quiet); if (me() === 'jizzelle' && G.mode === 'play') { G.guest = (G.guest || 0) + 1; if (G.guest >= 4) { G.guest = 0; gd(true); } } };
  var bA = beginAct; beginAct = function (ai, fromCheck) { bA(ai, fromCheck); if (me() === 'jizzelle' && G.drops < 10) G.drops = 10; homPad(); };

  /* ---- the cork and the spanner ---- */
  var dS = drawShot; drawShot = function (g, s, x, y) {
    if (s.k === 'cork') { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(Math.atan2(s.vy, s.vx)); R('#12040a', -6, -4, 12, 8); R('#c89060', -5, -3, 7, 6); R('#e0b080', -5, -3, 7, 2); R('#e8c040', 2, -3, 3, 6); g.restore(); return; }
    if (s.k === 'spanner') { var a = G.t * 22; g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a); g.strokeStyle = '#12040a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.stroke(); g.strokeStyle = '#c8ccd4'; g.lineWidth = 3; g.stroke();
      [-1, 1].forEach(function (k) { g.strokeStyle = '#12040a'; g.lineWidth = 5; g.beginPath(); g.arc(k * 10, 0, 4, k > 0 ? -2.2 : 0.9, k > 0 ? 2.2 : 5.3); g.stroke(); g.strokeStyle = '#7dff3a'; g.lineWidth = 2.5; g.stroke(); }); R('#d8ff9a', -1, -1, 2, 2); g.restore(); return; }
    dS(g, s, x, y); };
})();
