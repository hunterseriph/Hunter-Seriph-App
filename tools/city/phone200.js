/* ---- update 200, the phone games (his ask: "using a controller is selecting onscreen buttons instead of just the
   snake, so the controlls need to be sorted there, also we should makes it so collecting 10 loads loads unlocks another
   mobile game, make them fun little addictive games"):
   - in a phone game the controller only plays the game: the stick and d-pad steer, A acts, B goes back to the apps.
   - eat 10 loads in one game of Sperm Snake and FLAPPY LOAD unlocks: tap, press A, Space or Up to flap the little load
     through the gaps in the pipes. Get through 10 pipes in one go and SPUNK STACK unlocks: drop each sliding slab onto
     the tower, whatever hangs over is sliced off, land it dead on for a perfect (the slab grows back a little).
   - both keep your best, get faster as you go, and the locked apps on the phone say what unlocks them. ---- */
(function () {
  PIC2.flappy = ['#2a5a8a', '#0e1a2a', '<rect x="38" y="0" width="10" height="20" fill="#3a9a3a"/><rect x="38" y="36" width="10" height="24" fill="#3a9a3a"/><path d="M20 22 q8 -14 12 8 q2 10 -8 10 q-10 0 -4 -18z" fill="#f1e7d0"/><circle cx="25" cy="30" r="1.6" fill="#12040a"/>'];
  PIC2.stack = ['#5a2a6a', '#14081a', '<rect x="14" y="40" width="32" height="7" fill="#c4121c"/><rect x="16" y="32" width="28" height="7" fill="#ff7ab0"/><rect x="18" y="24" width="24" height="7" fill="#ffe36a"/><rect x="20" y="16" width="20" height="7" fill="#f1e7d0"/>'];
  PIC2.lock = ['#2a2a2e', '#0e0708', '<rect x="18" y="28" width="24" height="18" rx="3" fill="#a6968f"/><path d="M22 28 v-6 a8 8 0 0 1 16 0 v6" stroke="#a6968f" stroke-width="4" fill="none"/>'];
  var km = KIT.menu; KIT.menu = function (o) { if (o && /(^| )phone( |$)/.test(o.cls || '') && !/snake/.test(o.cls) && o.items && !o.pg200) { var i = -1; o.items.forEach(function (it, k) { if (it && /Sperm Snake/.test(it.label || '')) i = k; });
      if (i >= 0) { o.pg200 = 1; var a = SV.pgFlappy ? { label: picon2('flappy') + 'Flappy Load', cls: 'app', fn: function () { pgOpen('flappy'); } } : { label: picon2('lock') + 'Locked', cls: 'app', fn: function () { toast('Eat 10 loads in one game of Sperm Snake to unlock this.'); } };
        var b = SV.pgStack ? { label: picon2('stack') + 'Spunk Stack', cls: 'app', fn: function () { pgOpen('stack'); } } : { label: picon2('lock') + 'Locked', cls: 'app', fn: function () { toast(SV.pgFlappy ? 'Get through 10 pipes in one go in Flappy Load to unlock this.' : 'Unlock Flappy Load first.'); } };
        o.items.splice(i + 1, 0, a, b); } } return km.apply(this, arguments); };
  /* the pad, read here (padkit stays out of the way while a game is open) */
  var prevB = {}; function padEdge() { var out = {}, gp = navigator.getGamepads ? navigator.getGamepads() : []; for (var i = 0; i < gp.length; i++) { var g = gp[i]; if (!g) continue; [0, 1, 12].forEach(function (b) { var on = g.buttons[b] && g.buttons[b].pressed, k = i + ':' + b; if (on && !prevB[k]) out[b] = 1; prevB[k] = on; }); if ((g.axes[1] || 0) < -0.6) { if (!prevB[i + ':up']) out.up = 1; prevB[i + ':up'] = 1; } else prevB[i + ':up'] = 0; } return out; }
  function watch() { requestAnimationFrame(watch); if (SNK) { var e = padEdge(); if (e[1]) { SNK = null; phoneOpen(); return; } if (SNK.score >= 10 && !SV.pgFlappy) { SV.pgFlappy = 1; persist(); toast('10 loads! FLAPPY LOAD is unlocked on your phone.'); sfx.play('coin'); } } else if (!PG) padEdge(); }
  requestAnimationFrame(watch);
  var PG = null; window.PGON200 = 0;
  window.pgOpen = function (k) { var best = k === 'flappy' ? SV.pgFlappyBest || 0 : SV.pgStackBest || 0;
    KIT.menu({ cls: 'phone snake', title: k === 'flappy' ? 'Flappy Load' : 'Spunk Stack', sub: 'Best ' + best, html: (typeof pbar2 === 'function' ? pbar2() : phoneBar()) + '<div class="snk"><canvas id="pgC" width="192" height="192" style="touch-action:none"></canvas></div>', items: [{ label: '‹ Apps', back: true, cls: 'pback', fn: function () { pgClose(); phoneOpen(); } }] });
    PG = { k: k, t: 0, last: 0, st: 'wait', score: 0, best: best }; window.PGON200 = 1; if (k === 'flappy') flReset(); else stReset();
    var c = document.getElementById('pgC'); if (c) c.addEventListener('pointerdown', function (e) { e.preventDefault(); act(); });
    requestAnimationFrame(loop); };
  function pgClose() { PG = null; window.PGON200 = 0; }
  window.addEventListener('keydown', function (e) { if (!PG) return; if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp' || e.code === 'KeyW') { act(); e.preventDefault(); e.stopPropagation(); } if (e.code === 'Escape' || e.code === 'Backspace') { pgClose(); phoneOpen(); e.preventDefault(); e.stopPropagation(); } }, true);
  function act() { if (!PG) return; if (PG.st === 'over') { if (PG.t > 0.6) pgOpen(PG.k); return; } if (PG.st === 'wait') PG.st = 'play'; if (PG.k === 'flappy') { PG.vy = -3.2; sfx.play('jump'); } else stDrop(); }
  function over() { if (PG.st === 'over') return; PG.st = 'over'; PG.t = 0; sfx.play('hurt'); if (PG.k === 'flappy') { if (PG.score > (SV.pgFlappyBest || 0)) SV.pgFlappyBest = PG.score; if (PG.score >= 10 && !SV.pgStack) { SV.pgStack = 1; toast('10 pipes! SPUNK STACK is unlocked on your phone.'); } } else if (PG.score > (SV.pgStackBest || 0)) SV.pgStackBest = PG.score; persist(); }
  /* FLAPPY LOAD */
  function flReset() { PG.y = 90; PG.vy = 0; PG.pipes = []; PG.next = 0.8; PG.spd = 62; PG.ang = 0; }
  function flStep(dt) { if (PG.st !== 'play') { PG.y = 90 + Math.sin(PG.t * 3) * 6; return; } PG.vy += 11 * dt; PG.y += PG.vy * 60 * dt; PG.spd = 62 + PG.score * 2.2; PG.next -= dt;
    if (PG.next <= 0) { var gap = Math.max(62, 92 - PG.score * 1.6); PG.pipes.push({ x: 200, gy: 40 + Math.random() * (192 - 80 - gap), gap: gap, done: 0 }); PG.next = 1.55 - Math.min(0.5, PG.score * 0.02); }
    PG.pipes.forEach(function (p) { p.x -= PG.spd * dt; if (!p.done && p.x + 24 < 48) { p.done = 1; PG.score++; sfx.play('coin'); if (PG.score === 10 && !SV.pgStack) { SV.pgStack = 1; persist(); toast('10 pipes! SPUNK STACK is unlocked on your phone.'); } } if (48 + 8 > p.x && 48 - 8 < p.x + 24 && (PG.y - 7 < p.gy || PG.y + 7 > p.gy + p.gap)) over(); }); PG.pipes = PG.pipes.filter(function (p) { return p.x > -30; });
    if (PG.y > 184 || PG.y < -20) over(); }
  function flDraw(x, c, ts) { var g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#1a0d2a'); g.addColorStop(1, '#4a1420'); x.fillStyle = g; x.fillRect(0, 0, 192, 192); x.fillStyle = 'rgba(255,255,255,0.4)'; for (var s = 0; s < 18; s++) x.fillRect((s * 47 - ts / 40) % 192 + (s * 47 - ts / 40 < 0 ? 192 : 0), (s * 31) % 140, 1, 1);
    x.fillStyle = '#2a0a10'; for (var b = 0; b < 8; b++) { var bx = ((b * 30 - ts / 25) % 240 + 240) % 240 - 24, bh = 30 + (b * 37) % 40; x.fillRect(bx, 192 - bh, 26, bh); }
    PG.pipes.forEach(function (p) { x.fillStyle = '#c4121c'; x.fillRect(p.x, 0, 24, p.gy); x.fillRect(p.x, p.gy + p.gap, 24, 192); x.fillStyle = '#ff2630'; x.fillRect(p.x - 3, p.gy - 8, 30, 8); x.fillRect(p.x - 3, p.gy + p.gap, 30, 8); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(p.x + 16, 0, 8, p.gy); x.fillRect(p.x + 16, p.gy + p.gap, 8, 192); });
    var a = Math.max(-0.5, Math.min(1.2, (PG.vy || 0) * 0.25)); x.save(); x.translate(48, PG.y); x.rotate(a); x.fillStyle = '#f1e7d0'; x.beginPath(); x.moveTo(10, 0); x.quadraticCurveTo(-2, -12, -9, -4); x.quadraticCurveTo(-12, 6, -2, 8); x.quadraticCurveTo(8, 8, 10, 0); x.fill(); x.fillStyle = '#12040a'; x.beginPath(); x.arc(4, -2, 1.6, 0, 6.3); x.fill(); x.strokeStyle = '#e0cc9a'; x.lineWidth = 2; x.beginPath(); x.moveTo(-9, 0); x.quadraticCurveTo(-16, -4 + Math.sin(ts / 60) * 4, -22, 2); x.stroke(); x.restore(); }
  /* SPUNK STACK */
  var SCOL = ['#c4121c', '#ff7ab0', '#ffe36a', '#f1e7d0', '#c04aff', '#4adfff', '#7aff6a', '#ff6a10'];
  function stReset() { PG.tower = [{ x: 46, w: 100 }]; PG.cur = { x: 0, w: 100, dir: 1 }; PG.spd = 70; PG.cam = 0; PG.chips = []; PG.perfect = 0; }
  function stDrop() { if (PG.st !== 'play') return; var top = PG.tower[PG.tower.length - 1], c = PG.cur, l = Math.max(c.x, top.x), r = Math.min(c.x + c.w, top.x + top.w); if (r - l <= 0) { PG.chips.push({ x: c.x, w: c.w, y: PG.tower.length, vy: 0 }); over(); return; }
    var perfect = Math.abs(c.x - top.x) < 3; if (perfect) { l = top.x; r = top.x + top.w; PG.perfect++; if (PG.perfect >= 3) { var grow = Math.min(100, r - l + 6); l = Math.max(0, (l + r) / 2 - grow / 2); r = l + grow; } sfx.play('coin'); } else { PG.perfect = 0; sfx.play('blip'); if (c.x < l) PG.chips.push({ x: c.x, w: l - c.x, y: PG.tower.length, vy: 0 }); if (c.x + c.w > r) PG.chips.push({ x: r, w: c.x + c.w - r, y: PG.tower.length, vy: 0 }); }
    PG.tower.push({ x: l, w: r - l, p: perfect }); PG.score = PG.tower.length - 1; PG.cur = { x: PG.score % 2 ? 192 - (r - l) : 0, w: r - l, dir: PG.score % 2 ? -1 : 1 }; PG.spd = 70 + PG.score * 4; }
  function stStep(dt) { if (PG.st === 'play') { var c = PG.cur; c.x += c.dir * PG.spd * dt; if (c.x < -c.w * 0.3) c.dir = 1; if (c.x + c.w > 192 + c.w * 0.3) c.dir = -1; } PG.cam += (Math.max(0, PG.tower.length - 7) * 14 - PG.cam) * Math.min(1, dt * 4); PG.chips.forEach(function (ch) { ch.vy += 30 * dt; ch.dy = (ch.dy || 0) + ch.vy * dt * 10; }); }
  function stDraw(x, c, ts) { var g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#14081a'); g.addColorStop(1, '#3a0a14'); x.fillStyle = g; x.fillRect(0, 0, 192, 192); function Y(i) { return 180 - i * 14 + PG.cam; }
    PG.tower.forEach(function (b, i) { var y = Y(i); if (y > 260 || y < -20) return; x.fillStyle = SCOL[i % SCOL.length]; x.fillRect(b.x, y - 12, b.w, 12); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(b.x, y - 3, b.w, 3); if (b.p) { x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(b.x, y - 12, b.w, 2); } });
    PG.chips.forEach(function (ch) { x.fillStyle = 'rgba(241,231,208,0.7)'; x.fillRect(ch.x, Y(ch.y) - 12 + (ch.dy || 0), ch.w, 12); });
    if (PG.st !== 'over') { var cu = PG.cur, y2 = Y(PG.tower.length); x.fillStyle = SCOL[PG.tower.length % SCOL.length]; x.fillRect(cu.x, y2 - 12, cu.w, 12); }
    if (PG.perfect >= 2 && PG.st === 'play') { x.fillStyle = '#ffe36a'; x.font = '7px "Press Start 2P", monospace'; x.textAlign = 'center'; x.fillText('PERFECT x' + PG.perfect, 96, 30); } }
  function loop(ts) { if (!PG) return; var c = document.getElementById('pgC'); if (!c) { pgClose(); return; } var dt = PG.last ? Math.min(0.05, (ts - PG.last) / 1000) : 0; PG.last = ts; PG.t += dt;
    var e = padEdge(); if (e[1]) { pgClose(); phoneOpen(); return; } if (e[0] || e[12] || e.up) act();
    if (PG.st !== 'over') { if (PG.k === 'flappy') flStep(dt); else stStep(dt); } else if (PG.k === 'stack') stStep(dt);
    var x = c.getContext('2d'); if (PG.k === 'flappy') flDraw(x, c, ts); else stDraw(x, c, ts);
    x.fillStyle = '#f1e7d0'; x.font = '12px "Press Start 2P", monospace'; x.textAlign = 'center'; x.fillText(String(PG.score), 96, 22);
    if (PG.st !== 'play') { x.fillStyle = 'rgba(7,4,5,0.75)'; x.fillRect(0, 70, 192, 52); x.fillStyle = PG.st === 'over' ? '#ff2630' : '#ffe36a'; x.font = '9px "Press Start 2P", monospace'; x.fillText(PG.st === 'over' ? 'GAME OVER  ' + PG.score : PG.k === 'flappy' ? 'TAP TO FLAP' : 'TAP TO DROP', 96, 92); x.fillStyle = '#f1e7d0'; x.font = '6px "Press Start 2P", monospace'; x.fillText(PG.st === 'over' ? (PG.t > 0.6 ? 'TAP OR A: AGAIN   B: APPS' : '') : 'A / SPACE / TAP   B: APPS', 96, 110); }
    requestAnimationFrame(loop); }
})();
