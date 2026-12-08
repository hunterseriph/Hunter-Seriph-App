/* ---------- update 253: MORE JOB SITE MINI GAMES, picked for the job (his playtest: "the mini games when you get to
   places need more work and need to make sense and be in context of the mission more and there needs to be way more
   variety, don't make them repeat, I want loads of mini games")
   Twenty-four new ones on top of the five from update 236. When you reach a place on a job, the game is picked for that
   job: who gave it, where you are, what you are there to do and which chapter it is (pints at Beeb's, a cocktail and
   the door list at The Drop, chilli at Amy's, pies at Greebo's, pizza at Joff's, latte art at the café, tea at Harold's,
   wheel nuts at Cum Motors, a spray job at Cream Customs, wires to cut on a goon's bomb, boarding up against the dead, a
   robot to hack, and so on), and the line that sets it up says what is going on there. You never get the same game
   twice in a row, and none comes back until a good few others have had their turn.
   Each has a how-to, a score and a rank (A, B or C) and pays a bonus on top of the job, the same as before; keys,
   a controller or the touch buttons, and B (or Esc) skips. ---------- */
(function () {
  if (!window.MINI236) return;
  var K = null; function k() { return K || (K = MINI236.kit()); }
  function C() { return k().c; } var W = 480, H = 270;
  function bg(a, b) { var c = C(), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function box(x, y, w, h, col, r) { var c = C(); c.fillStyle = col; k().rr(x, y, w, h, r === undefined ? 6 : r); c.fill(); }
  function T(s, x, y, size, col, al, st) { k().txt(s, x, y, size, col, al, st); }
  function clock(S, x) { box(x || 8, 8, 84, 30, 'rgba(10,4,6,.85)'); T('TIME', (x || 8) + 42, 16, 8, '#a6968f', 'center'); T(Math.ceil(Math.max(0, S.left)) + 's', (x || 8) + 42, 30, 14, S.left < 6 ? '#ff2630' : '#ffe36a', 'center'); }
  function stat(lbl, v, x, col) { box(x, 8, 96, 30, 'rgba(10,4,6,.85)'); T(lbl, x + 48, 16, 8, '#a6968f', 'center'); T('' + v, x + 48, 30, 14, col || '#f1e7d0', 'center'); }
  function tick(S, dt) { S.left -= dt; if (S.left <= 0) { S.left = 0; S.end(); return true; } return false; }
  function rk(v, a, b) { return v >= a ? 'A' : v >= b ? 'B' : 'C'; }
  function snd(f, d, t, v) { try { k().tone(f, d, t, v); } catch (e) {} } function pop(x, y, col, n) { try { k().burst(x, y, col, n || 8); } catch (e) {} }
  function bar(x, y, w, h, f, col, bgc) { box(x, y, w, h, bgc || '#1a0a10', 3); box(x + 1, y + 1, Math.max(0, (w - 2) * Math.max(0, Math.min(1, f))), h - 2, col, 2); }
  function arrow(x, y, dir, s, col) { var c = C(); c.save(); c.translate(x, y); c.rotate({ u: 0, r: Math.PI / 2, d: Math.PI, l: -Math.PI / 2 }[dir]); c.fillStyle = col; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.9, s * 0.5); c.lineTo(-s * 0.9, s * 0.5); c.closePath(); c.fill(); c.restore(); }
  var DIRS = ['u', 'r', 'd', 'l'];
  function dirP(I) { return I.up ? 'u' : I.rp ? 'r' : I.dp ? 'd' : I.lp ? 'l' : null; }
  var GAMES = {}; function add(id, g, tags, lines) { g.tags = tags; g.lines = lines; GAMES[id] = g; MINI236.add(id, g); }

  /* ======================= 1. POUR THE PINTS ======================= */
  add('pints', { name: 'POUR THE PINTS', col: '#e8a030', how: ['Hold A to pour, let go at the line', 'Stop between the two marks on the glass. Over the top is a waste.', 'Six pints before the regulars riot.'],
    init: function (S) { S.left = 30; S.n = 0; S.good = 0; S.fill = 0; S.target = 0.72 + Math.random() * 0.12; S.done = 0; S.msg = ''; S.mt = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.mt -= dt; if (S.done > 0) { S.done -= dt; if (S.done <= 0) { S.fill = 0; S.target = 0.66 + Math.random() * 0.2; if (S.n >= 6) S.end(); } return; }
      if (I.a) { S.fill += dt * (0.38 + S.n * 0.05); if (Math.random() < dt * 30) snd(300 + S.fill * 200, 0.02, 'sine', 0.02); }
      if (S.fill > 1.02) { S.n++; S.done = 0.7; S.msg = 'OVERFLOW'; S.mt = 0.8; snd(120, 0.25, 'sawtooth'); return; }
      if (!I.a && S.fill > 0.08) { var ok = Math.abs(S.fill - S.target) < 0.06; S.n++; if (ok) { S.good++; S.msg = 'PERFECT PINT'; pop(240, 120, '#ffe36a', 12); snd(660, 0.1, 'triangle'); } else { S.msg = S.fill < S.target ? 'SHORT MEASURE' : 'TOO MUCH HEAD'; snd(200, 0.15, 'square'); } S.mt = 0.8; S.done = 0.7; } },
    draw: function (S, t) { bg('#2a1408', '#0a0403'); box(0, 200, W, 70, '#3a200c', 0); box(0, 196, W, 6, '#5a3014', 0); var c = C(); box(232, 30, 16, 50, '#c8ccd0', 2); box(226, 74, 28, 8, '#8a8e96', 2); if (S.done <= 0 && S.fill > 0.01) { c.fillStyle = '#d89830'; c.fillRect(237, 82, 6, 110 - (S.fill * 90)); }
      var gx = 200, gy = 100, gw = 80, gh = 96; c.fillStyle = 'rgba(220,230,240,.15)'; c.fillRect(gx, gy, gw, gh); var f = Math.min(1, S.fill), lh = gh * f; c.fillStyle = '#c87a18'; c.fillRect(gx + 3, gy + gh - lh, gw - 6, lh); c.fillStyle = '#f6eed8'; c.fillRect(gx + 3, gy + gh - lh, gw - 6, Math.min(lh, 8 + f * 6)); c.strokeStyle = '#e8eef2'; c.lineWidth = 2; c.strokeRect(gx, gy, gw, gh);
      [S.target - 0.06, S.target + 0.06].forEach(function (q) { c.fillStyle = '#7aff6a'; c.fillRect(gx - 8, gy + gh - gh * q - 1, 8, 2); c.fillRect(gx + gw, gy + gh - gh * q - 1, 8, 2); });
      clock(S); stat('PINTS', S.n + '/6', 376, '#ffe36a'); stat('PERFECT', S.good, 276, '#7aff6a'); if (S.mt > 0) T(S.msg, W / 2, 60, 18, S.msg === 'PERFECT PINT' ? '#7aff6a' : '#ff2630', 'center', '#12040a'); },
    score: function (S) { return { rank: rk(S.good, 5, 3), line: S.good + ' perfect pints out of ' + S.n }; } },
    { who: ['beeb', 'tb', 'harold', 'jizzelle'], at: ['shop:beebs', 'shop:tb', 'shop:club', 'shop:drop'], words: ['pint', 'pub', 'barrel', 'beer', 'tavern', 'drink', 'orders'] },
    ['The barman is off his face. Pull six pints for the regulars at {place}.', '{who} needs a hand behind the bar at {place}. Six pints, proper heads.', 'Last orders at {place} and nobody is pouring. You pour.']);

  /* ======================= 2. COCKTAIL SHAKER ======================= */
  add('cocktail', { name: 'SHAKE IT', col: '#ff5ab4', how: ['Copy the moves with the d-pad as they light up', 'Each cocktail is a longer recipe. A wrong move and the drink is binned.', 'Four drinks for the VIP booth.'],
    init: function (S) { S.left = 40; S.drink = 0; S.made = 0; S.seq = []; S.i = 0; S.show = 0; S.err = 0; S.next = function () { S.seq = []; for (var q = 0; q < 3 + S.drink; q++) S.seq.push(DIRS[Math.floor(Math.random() * 4)]); S.i = 0; S.show = 0.55 * S.seq.length + 0.4; }; S.next(); },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (S.err > 0) S.err -= dt; if (S.show > 0) { S.show -= dt; return; } var d = dirP(I); if (!d) return;
      if (d === S.seq[S.i]) { S.i++; snd(440 + S.i * 80, 0.06, 'triangle'); if (S.i >= S.seq.length) { S.made++; S.drink++; pop(240, 150, '#ff5ab4', 14); snd(880, 0.15, 'triangle'); if (S.drink >= 4) return S.end(); S.next(); } }
      else { S.err = 0.6; snd(110, 0.2, 'sawtooth'); S.drink++; if (S.drink >= 4) return S.end(); S.next(); } },
    draw: function (S, t) { bg('#2a0820', '#08020a'); var c = C(); box(0, 210, W, 60, '#1a0812', 0); c.fillStyle = '#ff3aa0'; c.fillRect(0, 208, W, 2);
      var shake = S.show <= 0 && S.i > 0 ? Math.sin(t * 40) * 3 : 0; box(222 + shake, 120, 36, 70, '#c8ccd0', 8); box(226 + shake, 108, 28, 16, '#8a8e96', 4);
      S.seq.forEach(function (d, i) { var x = W / 2 - (S.seq.length - 1) * 22 + i * 44, lit = S.show > 0 ? (S.show < 0.55 * (S.seq.length - i) + 0.4 && S.show > 0.55 * (S.seq.length - i - 1) + 0.4) : i < S.i; box(x - 18, 50, 36, 36, lit ? '#ff5ab4' : '#2a1020', 6); arrow(x, 70, d, 10, S.show > 0 || i < S.i ? '#f1e7d0' : 'rgba(241,231,208,.15)'); });
      T(S.show > 0 ? 'WATCH' : 'YOUR TURN', W / 2, 100, 12, S.show > 0 ? '#ffe36a' : '#7aff6a', 'center'); clock(S); stat('DRINKS', S.made + '/4', 376, '#ff5ab4'); if (S.err > 0) T('BINNED', W / 2, 200, 18, '#ff2630', 'center', '#12040a'); },
    score: function (S) { return { rank: rk(S.made, 4, 2), line: S.made + ' of 4 cocktails served' }; } },
    { who: ['jizzelle', 't', 'bonjo'], at: ['shop:drop', 'shop:t', 'shop:club'], words: ['cocktail', 'vip', 'club', 'drop', 'party', 'night'] },
    ['The VIP booth at {place} wants four cocktails. The barmaid has vanished. Shake.', '{who} hands you a shaker: "Darling, make yourself useful."', 'Four drinks for the booth at {place}, and the recipes get longer.']);

  /* ======================= 3. ON THE DOOR ======================= */
  var LOOKS = [['#c4121c', 'RED HAT'], ['#2a6aff', 'BLUE HAT'], ['#7aff6a', 'GREEN HAT'], ['#ffe36a', 'GOLD HAT'], ['#12040a', 'NO HAT']];
  add('door', { name: 'ON THE DOOR', col: '#c040ff', how: ['◀ turn them away   ▶ let them in', 'Only the ones on tonight\'s list get in. The list changes.', 'A gimp suit never gets in. Ever.'],
    init: function (S) { S.left = 35; S.ok = 0; S.bad = 0; S.n = 0; S.newList = function () { S.list = [LOOKS[Math.floor(Math.random() * 4)][1], LOOKS[Math.floor(Math.random() * 5)][1]]; }; S.newList(); S.who = null; S.x = -40; S.spawn = function () { var g = Math.random() < 0.2; S.who = { look: LOOKS[Math.floor(Math.random() * 5)], gimp: g, col: ['#f0c8a0', '#a87048', '#e0b090', '#5a3a24'][Math.floor(Math.random() * 4)] }; S.x = -40; S.walk = 1; }; S.spawn(); S.fb = 0; S.fbt = ''; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.fb -= dt; if (S.walk) { S.x += dt * 220; if (S.x >= 200) { S.x = 200; S.walk = 0; } return; } if (S.out) { S.x += dt * 300 * S.out; if (S.x > 520 || S.x < -60) { S.out = 0; S.n++; if (S.n % 4 === 0) S.newList(); S.spawn(); } return; }
      var want = !S.who.gimp && S.list.indexOf(S.who.look[1]) >= 0, call = I.rp ? true : I.lp ? false : null; if (call === null) return;
      if (call === want) { S.ok++; S.fbt = want ? 'IN YOU GO' : 'NOT TONIGHT'; snd(660, 0.08, 'triangle'); } else { S.bad++; S.fbt = want ? 'THEY WERE ON THE LIST' : 'THEY WERE NOT ON THE LIST'; snd(120, 0.25, 'sawtooth'); S.shake = 0.2; } S.fb = 0.7; S.out = call ? 1 : -1; },
    draw: function (S, t) { bg('#1a0820', '#060208'); var c = C(); box(270, 60, 140, 160, '#120612', 4); c.fillStyle = '#c040ff'; c.fillRect(268, 58, 144, 3); T('THE DOOR', 340, 75, 12, '#ff5ab4', 'center'); box(0, 220, W, 50, '#140a10', 0); c.fillStyle = '#c4121c'; c.fillRect(110, 200, 260, 4); [110, 370].forEach(function (x) { box(x - 3, 180, 6, 40, '#c8a040', 2); });
      if (S.who) { var x = S.x, y = 150, w = S.who; c.fillStyle = w.gimp ? '#12040a' : '#3a3a44'; c.fillRect(x - 14, y, 28, 50); c.fillStyle = w.gimp ? '#12040a' : w.col; c.beginPath(); c.arc(x, y - 12, 14, 0, 6.3); c.fill(); if (w.gimp) { c.fillStyle = '#c8ccd0'; c.fillRect(x - 8, y - 15, 16, 3); c.fillRect(x - 2, y - 26, 4, 6); } else if (w.look[1] !== 'NO HAT') { c.fillStyle = w.look[0]; c.fillRect(x - 15, y - 28, 30, 6); c.fillRect(x - 9, y - 38, 18, 11); } }
      box(10, 46, 120, 70, 'rgba(10,4,6,.9)'); T("TONIGHT'S LIST", 70, 58, 9, '#a6968f', 'center'); S.list.forEach(function (q, i) { T(q, 70, 76 + i * 16, 11, '#7aff6a', 'center'); }); T('NO GIMPS', 70, 108, 9, '#ff2630', 'center');
      clock(S, 388); stat('RIGHT', S.ok, 290, '#7aff6a'); stat('WRONG', S.bad, 190, '#ff2630'); if (S.fb > 0) T(S.fbt, W / 2, 248, 14, '#f1e7d0', 'center', '#12040a'); },
    score: function (S) { var n = S.ok + S.bad; return { rank: S.bad === 0 && S.ok >= 8 ? 'A' : S.ok >= S.bad * 3 && S.ok >= 5 ? 'B' : 'C', line: S.ok + ' right, ' + S.bad + ' wrong at the door' }; } },
    { who: ['jizzelle', 't', 'bonjo', 'tb'], at: ['shop:drop', 'shop:t', 'shop:club', 'shop:tb'], words: ['list', 'rope', 'door', 'queue', 'bouncer', 'velvet'] },
    ['The bouncer at {place} has walked off. You are on the door.', '{who}: "Darling, check the list. Nobody gets in who is not on it."', 'A queue at {place}. Check every face against the list.']);

  /* ======================= 4. CHILLI HEAT ======================= */
  add('chilli', { name: 'KEEP IT DYNAMITE', col: '#ff6a10', how: ['Tap A to turn up the flame', 'Keep the pot in the green while it bubbles. Too hot and it burns.', 'Chillies get thrown in now and then: watch the heat jump.'],
    init: function (S) { S.left = 25; S.h = 0.5; S.v = 0; S.inZone = 0; S.lo = 0.55; S.hi = 0.75; S.mt = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.v -= dt * 0.22; if (I.ap) { S.v += 0.16; snd(200, 0.04, 'triangle'); } S.v *= Math.pow(0.4, dt); S.h += S.v * dt; if (Math.random() < dt * 0.35) { S.h += 0.12; S.mt = 0.6; snd(90, 0.2, 'square'); } S.h = Math.max(0, Math.min(1, S.h)); S.mt -= dt;
      if (S.h > S.lo && S.h < S.hi) S.inZone += dt; S.lo = 0.5 + Math.sin(S.left * 0.3) * 0.08; S.hi = S.lo + 0.2; },
    draw: function (S, t) { bg('#2a0c04', '#080202'); var c = C(); box(150, 150, 180, 70, '#3a3a40', 10); c.fillStyle = '#8a1a0a'; c.beginPath(); c.ellipse(240, 152, 88, 16, 0, 0, 6.3); c.fill(); for (var i = 0; i < 6; i++) { var bx = 170 + i * 28, by = 150 + Math.sin(t * 6 + i) * 4; c.fillStyle = '#c4121c'; c.beginPath(); c.arc(bx, by, 5 + S.h * 4, 0, 6.3); c.fill(); }
      for (var f = 0; f < 9; f++) { var fx = 166 + f * 19, fh = 8 + S.h * 30 + Math.sin(t * 20 + f) * 5; c.fillStyle = f % 2 ? '#ff6a10' : '#ffd23a'; c.beginPath(); c.moveTo(fx - 6, 232); c.lineTo(fx, 232 - fh); c.lineTo(fx + 6, 232); c.fill(); }
      var x = 380, y = 50, h = 170; box(x, y, 26, h, '#1a0a10', 4); c.fillStyle = 'rgba(122,255,106,.35)'; c.fillRect(x + 1, y + h - h * S.hi, 24, h * (S.hi - S.lo)); c.fillStyle = '#ff2630'; c.fillRect(x + 1, y + h - h * S.h - 2, 24, 4); T('HEAT', x + 13, y - 8, 9, '#a6968f', 'center');
      clock(S); stat('IN THE ZONE', S.inZone.toFixed(1) + 's', 110, '#7aff6a'); if (S.mt > 0) T('CHILLIES IN!', 240, 100, 16, '#ff6a10', 'center', '#12040a'); },
    score: function (S) { var f = S.inZone / 25; return { rank: rk(f, 0.6, 0.35), line: S.inZone.toFixed(1) + ' seconds at dynamite' }; } },
    { who: ['amy'], at: ['shop:amy'], words: ['chilli', 'dynamite', 'kitchen', 'pot', 'cook'] },
    ['Amy\'s pot at {place} is on the boil and she is out the back. Keep it at dynamite.', '"Do not let it burn, and do not let it go mild." Amy hands you the knob.', 'The chilli for {who}\'s job has to be just right. Hold the heat.']);

  /* ======================= 5. PIE STACK ======================= */
  add('pies', { name: 'STACK THE PIES', col: '#e8b060', how: ['A drop the pie', 'Each pie swings on the hook. Drop it on the stack.', 'Overhang gets sliced off. Ten high.'],
    init: function (S) { S.left = 40; S.stack = [{ x: 240, w: 110 }]; S.sw = 0; S.cur = 110; S.n = 0; S.drop = null; S.fail = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.sw += dt * (1.6 + S.n * 0.18); var hx = 240 + Math.sin(S.sw) * 150;
      if (S.drop) { S.drop.y += dt * 380; var top = 230 - S.stack.length * 14; if (S.drop.y >= top) { var under = S.stack[S.stack.length - 1], l = Math.max(S.drop.x - S.drop.w / 2, under.x - under.w / 2), r = Math.min(S.drop.x + S.drop.w / 2, under.x + under.w / 2);
          if (r - l < 6) { S.fail++; S.shake = 0.3; snd(120, 0.3, 'sawtooth'); } else { S.stack.push({ x: (l + r) / 2, w: r - l }); S.cur = r - l; S.n++; snd(330 + S.n * 30, 0.08, 'triangle'); pop((l + r) / 2, top, '#e8b060', 6); if (S.n >= 10) { S.drop = null; return S.end(); } } S.drop = null; } return; }
      if (I.ap) S.drop = { x: hx, y: 40, w: S.cur }; },
    draw: function (S, t) { bg('#1a120a', '#060402'); var c = C(), hx = 240 + Math.sin(S.sw) * 150, sh = Math.max(0, S.stack.length - 9) * 14; c.save(); c.translate(0, sh);
      S.stack.forEach(function (p, i) { var y = 230 - i * 14; c.fillStyle = i ? '#d89848' : '#5a3a20'; k().rr(p.x - p.w / 2, y, p.w, 13, 4); c.fill(); if (i) { c.fillStyle = '#f6eed8'; c.fillRect(p.x - p.w / 2 + 3, y + 1, p.w - 6, 3); } });
      if (S.drop) { c.fillStyle = '#d89848'; k().rr(S.drop.x - S.drop.w / 2, S.drop.y, S.drop.w, 13, 4); c.fill(); } c.restore();
      if (!S.drop) { c.strokeStyle = '#8a8e96'; c.beginPath(); c.moveTo(240, 0); c.lineTo(hx, 34); c.stroke(); c.fillStyle = '#d89848'; k().rr(hx - S.cur / 2, 36, S.cur, 13, 4); c.fill(); c.fillStyle = '#f6eed8'; c.fillRect(hx - S.cur / 2 + 3, 37, S.cur - 6, 3); }
      clock(S); stat('HIGH', S.n + '/10', 376, '#ffe36a'); },
    score: function (S) { return { rank: S.n >= 10 && S.cur > 50 ? 'A' : S.n >= 7 ? 'B' : 'C', line: S.n + ' pies high' + (S.fail ? ', ' + S.fail + ' on the floor' : '') }; } },
    { who: ['greebo'], at: ['shop:greebo'], words: ['pie', 'pies', 'goonery', 'cream'] },
    ['Greebo\'s delivery boxes are stacked by hand. Stack the pies before the van leaves {place}.', 'Fresh cream pies need stacking for {who}. Ten high, nothing on the floor.', 'Sir Johnathan knocked the pies over at {place}. Stack them again.']);

  /* ======================= 6. PIZZA TOPPINGS ======================= */
  var TOPS = [['PINEAPPLE', '#ffe36a'], ['PEPPERONI', '#c4121c'], ['MUSHROOM', '#c8b898'], ['OLIVE', '#2a2a2a'], ['CHILLI', '#ff6a10'], ['ANCHOVY', '#8a9aa8']];
  add('pizza', { name: 'TOP THAT PIZZA', col: '#ffe36a', how: ['◀ ▶ move the pizza', 'Catch what is on the order. Dodge everything else.', 'Pineapple is always on the order. Fight me.'],
    init: function (S) { S.left = 30; S.x = 240; S.order = ['PINEAPPLE', TOPS[1 + Math.floor(Math.random() * 5)][0]]; S.items = []; S.good = 0; S.bad = 0; S.sp = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.x = Math.max(40, Math.min(440, S.x + (I.ax || 0) * dt * 300)); S.sp -= dt; if (S.sp <= 0) { S.sp = 0.42; var tp = Math.random() < 0.5 ? TOPS.filter(function (q) { return S.order.indexOf(q[0]) >= 0; })[Math.floor(Math.random() * 2)] : TOPS[Math.floor(Math.random() * 6)]; S.items.push({ x: 30 + Math.random() * 420, y: -10, t: tp, v: 90 + Math.random() * 70 }); }
      S.items = S.items.filter(function (q) { q.y += q.v * dt; if (q.y > 222 && q.y < 240 && Math.abs(q.x - S.x) < 46) { if (S.order.indexOf(q.t[0]) >= 0) { S.good++; snd(660, 0.05, 'triangle'); pop(q.x, 222, q.t[1], 5); } else { S.bad++; snd(140, 0.15, 'square'); } return false; } return q.y < 280; }); },
    draw: function (S, t) { bg('#2a1008', '#0a0402'); var c = C(); c.fillStyle = '#e8b060'; c.beginPath(); c.ellipse(S.x, 238, 50, 14, 0, 0, 6.3); c.fill(); c.fillStyle = '#c4121c'; c.beginPath(); c.ellipse(S.x, 236, 43, 10, 0, 0, 6.3); c.fill(); c.fillStyle = '#f6e0a0'; c.beginPath(); c.ellipse(S.x, 235, 38, 8, 0, 0, 6.3); c.fill();
      S.items.forEach(function (q) { c.fillStyle = q.t[1]; c.beginPath(); c.arc(q.x, q.y, 7, 0, 6.3); c.fill(); c.strokeStyle = '#12040a'; c.stroke(); });
      box(10, 46, 120, 52, 'rgba(10,4,6,.9)'); T('THE ORDER', 70, 56, 9, '#a6968f', 'center'); S.order.forEach(function (o, i) { T(o, 70, 72 + i * 14, 10, TOPS.filter(function (q) { return q[0] === o; })[0][1], 'center'); }); clock(S, 388); stat('ON', S.good, 290, '#7aff6a'); stat('WRONG', S.bad, 190, '#ff2630'); },
    score: function (S) { var sc = S.good - S.bad * 2; return { rank: rk(sc, 16, 8), line: S.good + ' on the pizza, ' + S.bad + ' wrong' }; } },
    { who: ['joff', 'ali'], at: ['shop:joff', 'shop:ali'], words: ['pizza', 'pineapple', 'delivery', 'order'] },
    ['Joff\'s oven at {place} has an order on and both hands in the dough. Top it.', 'The order has to be right or {who} sends it back. Pineapple, obviously.', 'Forty pizzas for the job. You do the toppings.']);

  /* ======================= 7. LATTE ART ======================= */
  add('latte', { name: 'LATTE ART', col: '#f1e7d0', how: ['Steer the jug with the stick or d-pad, hold A to pour', 'Follow the dotted heart round. Stay on the line.', 'Three cups. Kaya judges every one.'],
    init: function (S) { S.left = 36; S.cup = 0; S.score = 0; S.reset = function () { S.p = { x: 240, y: 70 }; S.i = 0; S.acc = 0; S.n = 0; S.trail = []; }; S.reset();
      S.path = []; for (var i = 0; i <= 40; i++) { var a = i / 40 * Math.PI * 2, x = 16 * Math.pow(Math.sin(a), 3), y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); S.path.push({ x: 240 + x * 4.4, y: 140 + y * 4.4 }); } },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.p.x += (I.ax || 0) * dt * 120; S.p.y += (I.ay || 0) * dt * 120; S.p.x = Math.max(150, Math.min(330, S.p.x)); S.p.y = Math.max(60, Math.min(220, S.p.y));
      if (I.a) { var tgt = S.path[S.i], d = Math.hypot(S.p.x - tgt.x, S.p.y - tgt.y); S.trail.push([S.p.x, S.p.y]); if (S.trail.length > 400) S.trail.shift(); if (d < 10) { S.acc += 1 - d / 10; S.n++; S.i++; if (S.i % 5 === 0) snd(520 + S.i * 6, 0.03, 'sine'); if (S.i >= S.path.length) { S.score += S.acc / S.path.length; S.cup++; snd(880, 0.15, 'triangle'); pop(240, 140, '#f1e7d0', 12); if (S.cup >= 3) return S.end(); S.reset(); } } } },
    draw: function (S, t) { bg('#2a1a10', '#080504'); var c = C(); c.fillStyle = '#f1e7d0'; c.beginPath(); c.arc(240, 140, 100, 0, 6.3); c.fill(); c.fillStyle = '#6a3a1a'; c.beginPath(); c.arc(240, 140, 90, 0, 6.3); c.fill();
      c.fillStyle = 'rgba(246,238,216,.9)'; S.trail.forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 5, 0, 6.3); c.fill(); });
      S.path.forEach(function (q, i) { if (i < S.i) return; c.fillStyle = i === S.i ? '#7aff6a' : 'rgba(241,231,208,.35)'; c.fillRect(q.x - 1.5, q.y - 1.5, 3, 3); });
      c.fillStyle = '#c8ccd0'; c.fillRect(S.p.x - 6, S.p.y - 22, 12, 16); c.beginPath(); c.moveTo(S.p.x - 3, S.p.y - 6); c.lineTo(S.p.x + 3, S.p.y - 6); c.lineTo(S.p.x, S.p.y); c.fill(); clock(S); stat('CUPS', S.cup + '/3', 376, '#f1e7d0'); },
    score: function (S) { var f = S.score / 3; return { rank: rk(f, 0.6, 0.35), line: 'Kaya gives it ' + Math.round(f * 10) + ' out of 10' }; } },
    { who: ['kaya', 'elden', 'harold'], at: ['shop:cafe', 'shop:harold'], words: ['coffee', 'cafe', 'café', 'latte', 'bean', 'milk'] },
    ['Kaya is on her eleventh coffee and shaking too much to pour. Do the art at {place}.', 'Three lattes for {who}\'s customers. A heart on each.', 'The café queue at {place} wants pretty coffee. Pour.']);

  /* ======================= 8. TEA TIME ======================= */
  add('tea', { name: 'TEA ROUND', col: '#c8a040', how: ['Hold A to pour into the cup under the spout', 'The cups slide past on the tray. Fill each to the line, no spills.', 'Harold is watching. Splendid or dreadful.'],
    init: function (S) { S.left = 30; S.cups = []; for (var i = 0; i < 7; i++) S.cups.push({ x: -60 - i * 95, f: 0, done: 0 }); S.good = 0; S.spill = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; var any = 0; S.cups.forEach(function (q) { q.x += dt * (70 + S.good * 4); if (q.x > -30 && q.x < 520) any = 1; if (I.a && Math.abs(q.x - 240) < 22 && !q.done) { q.f += dt * 0.9; if (q.f > 1) { q.f = 1; q.done = 1; S.spill++; snd(110, 0.2, 'sawtooth'); } } if (q.x > 262 && !q.done && q.f > 0) { q.done = 1; if (q.f > 0.7 && q.f < 0.95) { S.good++; snd(700, 0.1, 'triangle'); pop(q.x, 190, '#c8a040', 6); } } });
      if (I.a && !S.cups.some(function (q) { return Math.abs(q.x - 240) < 22 && !q.done; })) { S.dribble = (S.dribble || 0) + dt; if (S.dribble > 0.3) { S.spill++; S.dribble = 0; } } if (!any && S.cups[S.cups.length - 1].x > 520) S.end(); },
    draw: function (S, t) { bg('#1a1410', '#060504'); var c = C(); box(0, 210, W, 14, '#8a6a3a', 0); c.fillStyle = '#c8ccd0'; c.beginPath(); c.ellipse(240, 70, 46, 30, 0, 0, 6.3); c.fill(); c.fillRect(250, 80, 50, 8); c.beginPath(); c.moveTo(230, 96); c.lineTo(246, 96); c.lineTo(242, 120); c.lineTo(236, 120); c.fill();
      S.cups.forEach(function (q) { c.fillStyle = '#f6f0e4'; c.fillRect(q.x - 18, 176, 36, 34); c.fillStyle = '#8a4a1a'; c.fillRect(q.x - 16, 208 - 30 * q.f, 32, 30 * q.f); c.fillStyle = '#7aff6a'; c.fillRect(q.x - 20, 208 - 30 * 0.7, 4, 2); c.fillRect(q.x - 20, 208 - 30 * 0.95, 4, 2); });
      clock(S); stat('SPLENDID', S.good + '/7', 376, '#7aff6a'); stat('SPILLED', S.spill, 276, '#ff2630'); },
    score: function (S) { return { rank: S.good >= 6 && S.spill < 2 ? 'A' : S.good >= 4 ? 'B' : 'C', line: S.good + ' splendid cups, ' + S.spill + ' spills' }; } },
    { who: ['harold'], at: ['shop:harold'], words: ['tea', 'party', 'cup', 'china', 'scone'] },
    ['The tea party at {place} has seven guests and Harold has a potion to stir. Pour the tea.', '"Not a drop on the doily!" Harold pushes the pot at you.', 'A tea round for {who}\'s guests. To the line, no spills.']);

  /* ======================= 9. WHEEL NUTS ======================= */
  add('nuts', { name: 'WHEEL NUTS', col: '#c8ccd0', how: ['A when the needle is in the green', 'Do the lit nut. Tighten in the star order or the wheel wobbles.', 'Four wheels against the clock.'],
    init: function (S) { S.left = 35; S.wheel = 0; S.nut = 0; S.ang = 0; S.zone = 0.6; S.good = 0; S.miss = 0; S.order = [0, 2, 4, 1, 3]; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.ang += dt * (2.6 + S.wheel * 0.5); var f = (Math.sin(S.ang) + 1) / 2;
      if (I.ap) { if (Math.abs(f - S.zone) < 0.1) { S.good++; snd(600 + S.nut * 60, 0.06, 'square'); pop(240, 140, '#c8ccd0', 5); } else { S.miss++; snd(130, 0.15, 'sawtooth'); S.shake = 0.15; } S.nut++; S.zone = 0.25 + Math.random() * 0.5; if (S.nut >= 5) { S.nut = 0; S.wheel++; if (S.wheel >= 4) return S.end(); } } },
    draw: function (S, t) { bg('#18181c', '#060608'); var c = C(); c.fillStyle = '#17161a'; c.beginPath(); c.arc(240, 140, 90, 0, 6.3); c.fill(); c.fillStyle = '#8a8e96'; c.beginPath(); c.arc(240, 140, 58, 0, 6.3); c.fill(); c.fillStyle = '#5a5e66'; c.beginPath(); c.arc(240, 140, 16, 0, 6.3); c.fill();
      for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 - Math.PI / 2, x = 240 + Math.cos(a) * 38, y = 140 + Math.sin(a) * 38, idx = S.order.indexOf(i); c.fillStyle = idx < S.nut ? '#7aff6a' : idx === S.nut ? '#ffe36a' : '#3a3a40'; c.beginPath(); c.arc(x, y, 8, 0, 6.3); c.fill(); }
      var x0 = 360, y0 = 60, h = 160; box(x0, y0, 24, h, '#1a0a10', 4); c.fillStyle = 'rgba(122,255,106,.4)'; c.fillRect(x0 + 1, y0 + h - h * (S.zone + 0.1), 22, h * 0.2); var f = (Math.sin(S.ang) + 1) / 2; c.fillStyle = '#ff2630'; c.fillRect(x0 + 1, y0 + h - h * f - 2, 22, 4); T('TORQUE', x0 + 12, y0 - 8, 9, '#a6968f', 'center');
      clock(S); stat('WHEEL', Math.min(4, S.wheel + 1) + '/4', 110, '#ffe36a'); stat('GOOD', S.good + '/20', 210, '#7aff6a'); },
    score: function (S) { return { rank: rk(S.good, 18, 12), line: S.good + ' of 20 nuts done right' }; } },
    { who: ['bigwad', 'saba', 'dribbles'], at: ['shop:motors', 'shop:custom', 'shop:saba'], words: ['wheel', 'car', 'motor', 'forecourt', 'spanner', 'tyre', 'van', 'pickup', 'truck', 'armour'] },
    ['The car at {place} is on axle stands with no wheels. Put them on.', 'Big Wad throws you a wrench: "Star pattern. Not round. Star."', 'Four wheels to bolt on before {who} needs the car.']);

  /* ======================= 10. SPRAY JOB ======================= */
  add('spray', { name: 'SPRAY JOB', col: '#5aff3a', how: ['Move the nozzle, hold A to spray', 'Cover the whole panel. Stay still too long and it runs.', 'Runs and gaps both cost you.'],
    init: function (S) { S.left = 25; S.x = 120; S.y = 100; S.g = []; for (var i = 0; i < 24; i++) S.g.push(0); S.runs = 0; S.still = 0; S.col = ['#5aff3a', '#ff5ab4', '#c4121c', '#4adfff'][Math.floor(Math.random() * 4)]; },
    step: function (S, dt, I) { if (tick(S, dt)) return; var mx = (I.ax || 0) * dt * 160, my = (I.ay || 0) * dt * 160; S.x = Math.max(80, Math.min(400, S.x + mx)); S.y = Math.max(70, Math.min(210, S.y + my));
      if (I.a) { var cx = Math.floor((S.x - 80) / 53.4), cy = Math.floor((S.y - 70) / 35.1), idx = cy * 6 + cx; if (idx >= 0 && idx < 24) { S.g[idx] += dt * 1.6; if (S.g[idx] > 2.2) { S.g[idx] = 1.2; S.runs++; snd(90, 0.2, 'sawtooth'); } } if (Math.random() < dt * 25) snd(1800 + Math.random() * 400, 0.02, 'sine', 0.01); }
      if (S.g.every(function (q) { return q >= 1; })) S.end(); },
    draw: function (S, t) { bg('#202024', '#08080a'); var c = C(); box(76, 66, 328, 148, '#3a3a40', 6); S.g.forEach(function (q, i) { var x = 80 + (i % 6) * 53.4, y = 70 + Math.floor(i / 6) * 35.1; c.globalAlpha = Math.min(1, q); c.fillStyle = S.col; c.fillRect(x, y, 54, 36); if (q > 1.6) { c.fillRect(x + 20, y + 30, 5, 16); } c.globalAlpha = 1; });
      c.strokeStyle = '#f1e7d0'; c.lineWidth = 2; c.beginPath(); c.arc(S.x, S.y, 14, 0, 6.3); c.stroke(); var cov = S.g.filter(function (q) { return q >= 1; }).length; clock(S); stat('COVERED', Math.round(cov / 24 * 100) + '%', 376, '#7aff6a'); stat('RUNS', S.runs, 276, '#ff2630'); },
    score: function (S) { var cov = S.g.filter(function (q) { return q >= 1; }).length / 24; return { rank: cov >= 1 && S.runs <= 1 ? 'A' : cov >= 0.8 && S.runs < 4 ? 'B' : 'C', line: Math.round(cov * 100) + '% covered, ' + S.runs + ' runs' }; } },
    { who: ['dribbles', 'bigwad'], at: ['shop:custom', 'shop:motors'], words: ['paint', 'spray', 'custom', 'tuning', 'underglow', 'pimp', 'tune'] },
    ['A panel at {place} needs a coat before it goes back out. Spray it.', 'Dribbles shoves a spray gun at you: "Do it! Do it! Not like that! Yes like that!"', 'The job at {place} needs a respray. No runs.']);

  /* ======================= 11. HOT WIRE ======================= */
  var WC = ['#c4121c', '#ffe36a', '#2a6aff', '#7aff6a'];
  add('wire', { name: 'HOT WIRE', col: '#ffe36a', how: ['▲ ▼ pick the wire on the right, A to touch', 'Touch each wire on the left to its own colour, top to bottom.', 'A wrong one gives you a shock.'],
    init: function (S) { S.left = 25; S.set = 0; S.ok = 0; S.zap = 0; S.deal = function () { S.L = WC.slice().sort(function () { return Math.random() - 0.5; }); S.R = WC.slice().sort(function () { return Math.random() - 0.5; }); S.i = 0; S.sel = 0; }; S.deal(); },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.zap -= dt; if (I.up) S.sel = (S.sel + 3) % 4; if (I.dp) S.sel = (S.sel + 1) % 4; if (!I.ap) return;
      if (S.R[S.sel] === S.L[S.i]) { S.i++; S.ok++; snd(500 + S.i * 100, 0.06, 'square'); if (S.i >= 4) { S.set++; snd(900, 0.2, 'triangle'); pop(240, 135, '#ffe36a', 16); if (S.set >= 3) return S.end(); S.deal(); } } else { S.zap = 0.4; S.shake = 0.3; snd(80, 0.3, 'sawtooth'); S.left -= 2; } },
    draw: function (S, t) { bg('#141014', '#040304'); var c = C(); box(150, 50, 180, 180, '#1a1a1e', 8); T('UNDER THE DASH', 240, 62, 9, '#a6968f', 'center');
      S.L.forEach(function (col, i) { var y = 90 + i * 38; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(150, y); c.lineTo(i < S.i ? 330 : 200, i < S.i ? 90 + S.R.indexOf(col) * 38 : y); c.stroke(); if (i === S.i) { c.fillStyle = '#f1e7d0'; c.fillRect(194, y - 6, 12, 12); } });
      S.R.forEach(function (col, i) { var y = 90 + i * 38; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(330, y); c.lineTo(280, y); c.stroke(); if (i === S.sel) { c.strokeStyle = '#f1e7d0'; c.lineWidth = 2; c.strokeRect(270, y - 10, 20, 20); } });
      if (S.zap > 0) { c.fillStyle = 'rgba(255,255,255,' + S.zap + ')'; c.fillRect(0, 0, W, H); } clock(S); stat('STARTED', S.set + '/3', 376, '#7aff6a'); },
    score: function (S) { return { rank: S.set >= 3 && S.left > 8 ? 'A' : S.set >= 2 ? 'B' : 'C', line: S.set + ' of 3 engines started' }; } },
    { who: ['dribbles', 'bigwad', 'tb'], t: ['getin', 'chase'], words: ['steal', 'stolen', 'hot', 'charger', 'nick', 'keys', 'van', 'tow', 'car'] },
    ['No keys at {place}. Hot-wire it.', 'The getaway car for {who}\'s job has no keys. You know what to do.', 'Under the dash, four wires, no time.']);

  /* ======================= 12. LOCK PICK ======================= */
  add('lock', { name: 'PICK THE LOCK', col: '#c8a040', how: ['A when the pin is at the line', 'Each pin bounces. Set it at the gold line, then the next.', 'Miss and the pins drop back.'],
    init: function (S) { S.left = 30; S.pins = 5; S.i = 0; S.ph = 0; S.locks = 0; S.miss = 0; S.sp = []; for (var j = 0; j < 5; j++) S.sp.push(2.2 + Math.random() * 2.5); },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.ph += dt * S.sp[S.i]; if (!I.ap) return; var h = (Math.sin(S.ph) + 1) / 2; if (h > 0.78) { S.i++; snd(800 + S.i * 50, 0.04, 'square'); if (S.i >= S.pins) { S.locks++; snd(1000, 0.2, 'triangle'); pop(240, 120, '#c8a040', 14); if (S.locks >= 3) return S.end(); S.i = 0; for (var j = 0; j < 5; j++) S.sp[j] = 2.5 + Math.random() * (2.5 + S.locks); } } else { S.miss++; S.i = Math.max(0, S.i - 2); snd(150, 0.12, 'sawtooth'); S.shake = 0.15; } },
    draw: function (S, t) { bg('#141008', '#040302'); var c = C(); box(90, 70, 300, 130, '#8a6a2a', 10); box(100, 80, 280, 110, '#6a4e1a', 8); c.fillStyle = '#ffd23a'; c.fillRect(100, 112, 280, 2);
      for (var j = 0; j < S.pins; j++) { var x = 130 + j * 55, h = j < S.i ? 1 : j === S.i ? (Math.sin(S.ph) + 1) / 2 : 0; c.fillStyle = j < S.i ? '#7aff6a' : '#c8ccd0'; c.fillRect(x - 8, 175 - h * 60, 16, 50); c.fillStyle = '#3a3a40'; c.fillRect(x - 8, 175 - h * 60 - 6, 16, 6); }
      c.fillStyle = '#c8ccd0'; c.fillRect(60, 186, 90 + S.i * 55, 4); clock(S); stat('LOCKS', S.locks + '/3', 376, '#ffe36a'); },
    score: function (S) { return { rank: S.locks >= 3 && S.miss <= 2 ? 'A' : S.locks >= 2 ? 'B' : 'C', line: S.locks + ' locks open, ' + S.miss + ' slips' }; } },
    { who: ['t', 'fate', 'bates', 'lab', 'jessiah', 'judge'], t: ['kill', 'survive'], words: ['door', 'lock', 'locked', 'cellar', 'larder', 'roof', 'trapped', 'stuck', 'hiding', 'safe', 'emporium'] },
    ['The back door at {place} is locked and nobody has the key. Pick it.', '{who} is stuck inside. Three locks between you and them.', 'Locked from the inside. Your hairpin is the key.']);

  /* ======================= 13. SAFE CRACKER ======================= */
  add('safe', { name: 'CRACK THE SAFE', col: '#c8ccd0', how: ['◀ ▶ turn the dial, A when it clicks', 'Listen and watch: the dial clicks and glows at the right number.', 'Three numbers. Turn the wrong way and it resets.'],
    init: function (S) { S.left = 40; S.dial = 0; S.code = [Math.floor(Math.random() * 40), Math.floor(Math.random() * 40), Math.floor(Math.random() * 40)]; S.i = 0; S.done = 0; S.clickT = 0; S.miss = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; var v = (I.ax || 0); S.dial = (S.dial + v * dt * 14 + 40) % 40; var n = Math.round(S.dial) % 40, on = n === S.code[S.i]; if (on && S.last !== n) { snd(1400, 0.03, 'square', 0.08); S.clickT = 0.3; S.shake = 0.05; } S.last = n; S.clickT -= dt;
      if (I.ap) { if (on) { S.i++; snd(700, 0.12, 'triangle'); if (S.i >= 3) { S.done = 1; pop(240, 135, '#ffe36a', 20); return S.end(); } } else { S.miss++; S.i = 0; snd(120, 0.2, 'sawtooth'); } } },
    draw: function (S, t) { bg('#18181c', '#050506'); var c = C(); box(130, 40, 220, 200, '#3a3a44', 10); c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(240, 140, 70, 0, 6.3); c.fill(); c.save(); c.translate(240, 140); c.rotate(-S.dial / 40 * 6.283);
      for (var i = 0; i < 40; i++) { c.fillStyle = i % 5 ? '#8a8e96' : '#f1e7d0'; c.fillRect(-1, -66, 2, i % 5 ? 6 : 10); } c.restore(); c.fillStyle = S.clickT > 0 ? '#7aff6a' : '#c8ccd0'; c.beginPath(); c.arc(240, 140, 30, 0, 6.3); c.fill(); c.fillStyle = '#ff2630'; c.beginPath(); c.moveTo(234, 62); c.lineTo(246, 62); c.lineTo(240, 74); c.fill();
      T(('' + (Math.round(S.dial) % 40)).padStart(2, '0'), 240, 143, 16, '#12040a', 'center'); for (var j = 0; j < 3; j++) box(170 + j * 50, 214, 40, 18, j < S.i ? '#7aff6a' : '#1a1a1e', 4); clock(S); stat('RESETS', S.miss, 376, '#ff2630'); },
    score: function (S) { return { rank: S.done && S.miss <= 1 ? 'A' : S.done ? 'B' : 'C', line: S.done ? 'Open, with ' + S.miss + ' resets' : 'Still locked' }; } },
    { who: ['fate', 'bates', 'saba'], at: ['shop:bank', 'shop:fate'], words: ['safe', 'list', 'money', 'cash', 'vault', 'deck', 'cards', 'odds'] },
    ['There is a safe at {place} and what {who} needs is inside it.', 'The combination is gone. Your ears are not.', 'A safe in the back. Three numbers. Go gently.']);

  /* ======================= 14. BOARD IT UP ======================= */
  add('board', { name: 'BOARD IT UP', col: '#7aff6a', how: ['D-pad to pick a window, A to hammer a board on', 'The dead pull boards off. Keep every window boarded.', 'Three boards and a window is safe for a while.'],
    init: function (S) { S.left = 30; S.w = []; for (var i = 0; i < 6; i++) S.w.push({ b: 2, hand: 0 }); S.sel = 0; S.lost = 0; S.hits = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (I.lp) S.sel = (S.sel + 5) % 6; if (I.rp) S.sel = (S.sel + 1) % 6; if (I.up || I.dp) S.sel = (S.sel + 3) % 6;
      S.w.forEach(function (q) { if (Math.random() < dt * (0.25 + (30 - S.left) * 0.012)) { if (q.b > 0) { q.b--; snd(160, 0.08, 'square'); } else { q.hand = 1; } } if (q.hand) { q.hand += dt; if (q.hand > 2.5) { q.hand = 0; S.lost++; S.shake = 0.3; snd(80, 0.3, 'sawtooth'); } } });
      if (I.ap) { var q = S.w[S.sel]; if (q.b < 3) { q.b++; q.hand = 0; S.hits++; snd(420, 0.05, 'square'); pop(110 + (S.sel % 3) * 130, 70 + Math.floor(S.sel / 3) * 110, '#8a6a3a', 4); } } },
    draw: function (S, t) { bg('#0e140c', '#040604'); var c = C(); S.w.forEach(function (q, i) { var x = 50 + (i % 3) * 130, y = 30 + Math.floor(i / 3) * 110; box(x, y, 120, 90, '#2a2a24', 4); box(x + 8, y + 8, 104, 74, q.hand ? '#3a5a2a' : '#0a0a08', 2);
        if (q.hand) { c.fillStyle = '#6a8a4a'; for (var f = 0; f < 3; f++) c.fillRect(x + 30 + f * 20, y + 40 + Math.sin(t * 12 + f) * 6, 10, 30); } for (var b = 0; b < q.b; b++) { c.save(); c.translate(x + 60, y + 25 + b * 20); c.rotate((b % 2 ? 1 : -1) * 0.12); c.fillStyle = '#8a6a3a'; c.fillRect(-56, -6, 112, 12); c.fillStyle = '#c8ccd0'; c.fillRect(-50, -2, 4, 4); c.fillRect(46, -2, 4, 4); c.restore(); }
        if (i === S.sel) { c.strokeStyle = '#ffe36a'; c.lineWidth = 3; c.strokeRect(x - 2, y - 2, 124, 94); } }); clock(S, 388); stat('GOT IN', S.lost, 290, '#ff2630'); },
    score: function (S) { return { rank: S.lost === 0 ? 'A' : S.lost <= 2 ? 'B' : 'C', line: S.lost === 0 ? 'Not one got in' : S.lost + ' got in' }; } },
    { ch: ['zombie'], t: ['survive', 'kill'], words: ['dead', 'survivor', 'hold', 'sanctuary', 'roof', 'trapped', 'hiding'] },
    ['The dead are at the windows of {place}. Board them up.', 'Survivors are hiding in {place}. Keep the dead out.', 'Hammer, nails, boards. Every window at {place}.']);

  /* ======================= 15. GENERATOR ======================= */
  add('gen', { name: 'PULL START', col: '#ffd23a', how: ['Tap A at the top of each swing to pull', 'Pull in rhythm to build the revs. Too early or late and it floods.', 'Get the needle into the red and it catches.'],
    init: function (S) { S.left = 25; S.ph = 0; S.rev = 0; S.ok = 0; S.flood = 0; S.started = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (S.started) { S.started += dt; if (S.started > 1.2) S.end(); return; } S.ph += dt * 3.2; S.rev = Math.max(0, S.rev - dt * 0.12); var top = Math.sin(S.ph);
      if (I.ap) { if (top > 0.82) { S.rev += 0.16; S.ok++; snd(140 + S.rev * 200, 0.15, 'sawtooth', 0.06); S.shake = 0.08; } else { S.rev = Math.max(0, S.rev - 0.12); S.flood++; snd(90, 0.15, 'square'); } }
      if (S.rev >= 1) { S.started = 0.01; snd(220, 0.6, 'sawtooth', 0.08); pop(240, 120, '#ffd23a', 20); } },
    draw: function (S, t) { bg('#141008', '#040302'); var c = C(); box(170, 110, 140, 90, '#c4121c', 8); box(185, 125, 50, 50, '#2a2a30', 4); c.fillStyle = '#8a8e96'; c.fillRect(310, 150, 30, 8); var top = Math.sin(S.ph); c.strokeStyle = '#f1e7d0'; c.lineWidth = 2; c.beginPath(); c.moveTo(340, 154); c.lineTo(370 + top * 40, 120 - top * 40); c.stroke(); c.fillStyle = top > 0.82 ? '#7aff6a' : '#c8ccd0'; c.fillRect(366 + top * 40, 114 - top * 40, 14, 10);
      c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(260, 150, 26, Math.PI, 0); c.fill(); c.strokeStyle = '#ff2630'; c.beginPath(); c.moveTo(260, 150); var a = Math.PI + Math.min(1, S.rev) * Math.PI; c.lineTo(260 + Math.cos(a) * 22, 150 + Math.sin(a) * 22); c.stroke();
      if (S.started) T('IT CAUGHT!', 240, 70, 22, '#7aff6a', 'center', '#12040a'); clock(S); stat('FLOODED', S.flood, 376, '#ff2630'); },
    score: function (S) { return { rank: S.started && S.left > 12 ? 'A' : S.started ? 'B' : 'C', line: S.started ? 'Running, with ' + Math.ceil(S.left) + 's to spare' : 'Flooded' }; } },
    { ch: ['zombie', 'robot'], words: ['power', 'generator', 'lights', 'neon', 'parts', 'engine', 'charging'] },
    ['The power is out at {place}. There is a generator round the back.', '{who} needs the lights back on. Pull the cord.', 'No power, no neon. Get the generator going.']);

  /* ======================= 16. HACK THE BOT ======================= */
  add('hack', { name: 'HACK THE BOT', col: '#4adfff', how: ['D-pad to move, A to turn a tile', 'Turn the tiles so the power runs from the left side to the right.', 'Three robots to switch off.'],
    init: function (S) { S.left = 45; S.done = 0; S.cx = 0; S.cy = 0; S.gen = function () { S.g = []; var path = [], y = Math.floor(Math.random() * 4), x = 0; while (x < 6) { path.push([x, y]); if (Math.random() < 0.4 && x > 0) { var ny = Math.max(0, Math.min(3, y + (Math.random() < 0.5 ? -1 : 1))); if (ny !== y) { y = ny; path.push([x, y]); } } x++; }
        for (var j = 0; j < 4; j++) { S.g.push([]); for (var i = 0; i < 6; i++) S.g[j].push({ k: Math.random() < 0.5 ? 's' : 'c', r: Math.floor(Math.random() * 4) }); } S.start = path[0][1]; }; S.gen(); },
    conn: function (q) { var b = q.k === 's' ? [[1, 0, 1, 0], [0, 1, 0, 1]][q.r % 2] : [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [1, 0, 0, 1]][q.r]; return b; },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (I.lp) S.cx = Math.max(0, S.cx - 1); if (I.rp) S.cx = Math.min(5, S.cx + 1); if (I.up) S.cy = Math.max(0, S.cy - 1); if (I.dp) S.cy = Math.min(3, S.cy + 1);
      if (I.ap) { S.g[S.cy][S.cx].r = (S.g[S.cy][S.cx].r + 1) % 4; snd(900, 0.03, 'square'); } S.lit = this.flow(S); if (S.lit.out) { S.done++; snd(1200, 0.2, 'triangle'); pop(240, 135, '#4adfff', 20); if (S.done >= 3) return S.end(); S.gen(); } },
    flow: function (S) { var g = this, seen = {}, q = [], out = false, D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (var y = 0; y < 4; y++) { var c0 = g.conn(S.g[y][0]); if (c0[3]) { q.push([0, y]); seen['0,' + y] = 1; } }
      while (q.length) { var p = q.shift(), cc = g.conn(S.g[p[1]][p[0]]); if (p[0] === 5 && cc[1]) out = true; for (var d = 0; d < 4; d++) { if (!cc[d]) continue; var nx = p[0] + D[d][0], ny = p[1] + D[d][1]; if (nx < 0 || ny < 0 || nx > 5 || ny > 3 || seen[nx + ',' + ny]) continue; if (g.conn(S.g[ny][nx])[(d + 2) % 4]) { seen[nx + ',' + ny] = 1; q.push([nx, ny]); } } } seen.out = out; return seen; },
    draw: function (S, t) { bg('#081418', '#020506'); var c = C(), ox = 96, oy = 50, cs = 48; c.fillStyle = '#4adfff'; c.fillRect(ox - 20, oy, 14, 4 * cs); c.fillStyle = '#ff2630'; c.fillRect(ox + 6 * cs + 6, oy, 14, 4 * cs);
      for (var y = 0; y < 4; y++) for (var x = 0; x < 6; x++) { var q = S.g[y][x], cc = this.conn(q), lit = S.lit && S.lit[x + ',' + y]; box(ox + x * cs + 2, oy + y * cs + 2, cs - 4, cs - 4, '#0e1e24', 4); c.strokeStyle = lit ? '#4adfff' : '#3a5a64'; c.lineWidth = 6; var mx = ox + x * cs + cs / 2, my = oy + y * cs + cs / 2;
        [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d, i) { if (cc[i]) { c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + d[0] * cs / 2, my + d[1] * cs / 2); c.stroke(); } }); if (x === S.cx && y === S.cy) { c.strokeStyle = '#ffe36a'; c.lineWidth = 2; c.strokeRect(ox + x * cs + 1, oy + y * cs + 1, cs - 2, cs - 2); } }
      clock(S); stat('HACKED', S.done + '/3', 376, '#4adfff'); },
    score: function (S) { return { rank: S.done >= 3 && S.left > 10 ? 'A' : S.done >= 2 ? 'B' : 'C', line: S.done + ' of 3 robots switched off' }; } },
    { ch: ['robot'], words: ['robot', 'bot', 'machine', 'chip', 'hack', 'decks', 'self', 'recall', 'unplugged'] },
    ['A robot at {place} has a service panel open. Hack it.', 'The machines left a terminal running at {place}. Switch them off.', '{who}: "Can you make it stop beeping?"']);

  /* ======================= 17. DEFUSE ======================= */
  add('defuse', { name: 'DEFUSE IT', col: '#ff2630', how: ['Watch the wires flash, then cut them in that order', '▲ ▼ pick a wire, A to cut. A wrong cut takes ten seconds off.', 'Two bombs. Blumhead\'s goons are not subtle.'],
    init: function (S) { S.left = 45; S.bomb = 0; S.sel = 0; S.arm = function () { S.w = WC.concat(['#f1e7d0']).sort(function () { return Math.random() - 0.5; }).map(function (c) { return { c: c, cut: 0 }; }); S.ord = [0, 1, 2, 3, 4].sort(function () { return Math.random() - 0.5; }).slice(0, 3 + S.bomb); S.i = 0; S.show = S.ord.length * 0.7 + 0.5; }; S.arm(); S.bad = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (S.show > 0) { S.show -= dt; return; } if (I.up) S.sel = (S.sel + 4) % 5; if (I.dp) S.sel = (S.sel + 1) % 5; if (!I.ap || S.w[S.sel].cut) return; S.w[S.sel].cut = 1;
      if (S.ord[S.i] === S.sel) { S.i++; snd(500, 0.08, 'square'); if (S.i >= S.ord.length) { S.bomb++; snd(900, 0.25, 'triangle'); pop(240, 135, '#7aff6a', 18); if (S.bomb >= 2) return S.end(); S.arm(); } } else { S.bad++; S.left -= 10; S.shake = 0.4; snd(80, 0.4, 'sawtooth'); } },
    draw: function (S, t) { bg('#1a0610', '#050102'); var c = C(); box(120, 40, 240, 190, '#2a2a30', 8); box(190, 52, 100, 34, '#0a0a0c', 4); T(Math.max(0, S.left).toFixed(1), 240, 69, 18, Math.floor(t * 4) % 2 ? '#ff2630' : '#ff6a6a', 'center');
      var flash = S.show > 0 ? S.ord[Math.floor((S.ord.length * 0.7 + 0.5 - S.show) / 0.7)] : -1;
      S.w.forEach(function (w, i) { var y = 104 + i * 24; c.strokeStyle = w.c; c.lineWidth = 6; c.beginPath(); c.moveTo(150, y); if (w.cut) { c.lineTo(230, y + 6); c.moveTo(250, y + 6); } c.lineTo(330, y); c.stroke(); if (i === flash) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(146, y - 8, 188, 16); } if (i === S.sel && S.show <= 0) { c.strokeStyle = '#ffe36a'; c.lineWidth = 2; c.strokeRect(144, y - 10, 192, 20); } });
      T(S.show > 0 ? 'WATCH THE ORDER' : 'CUT', 240, 240, 12, S.show > 0 ? '#ffe36a' : '#7aff6a', 'center'); stat('BOMBS', S.bomb + '/2', 376, '#7aff6a'); },
    score: function (S) { return { rank: S.bomb >= 2 && S.bad === 0 ? 'A' : S.bomb >= 2 ? 'B' : 'C', line: S.bomb + ' of 2 bombs made safe' }; } },
    { ch: ['blum'], words: ['goon', 'blumhead', 'armoured', 'gun', 'bomb', 'castle', 'searchlight', 'hold', 'closing'] },
    ['Blumhead\'s goons left a parcel at {place}. It is ticking.', 'A bomb under the counter at {place}. Cut the right wires.', '{who} spots the wires. "Do not cut the red one. Or do. I do not know."']);

  /* ======================= 18. GOO SCRUB ======================= */
  add('goo', { name: 'SCRUB THE GOO', col: '#c040ff', how: ['Move the sponge, hold A to scrub', 'Blumhead\'s goo keeps creeping back. Clear it all.', 'The big blobs take longer.'],
    init: function (S) { S.left = 25; S.x = 240; S.y = 135; S.b = []; for (var i = 0; i < 9; i++) S.b.push({ x: 60 + Math.random() * 360, y: 60 + Math.random() * 170, r: 14 + Math.random() * 18 }); S.cleared = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.x = Math.max(20, Math.min(460, S.x + (I.ax || 0) * dt * 220)); S.y = Math.max(50, Math.min(250, S.y + (I.ay || 0) * dt * 220));
      S.b.forEach(function (q) { if (q.r <= 0) return; q.r += dt * 1.4; if (I.a && Math.hypot(q.x - S.x, q.y - S.y) < q.r + 12) { q.r -= dt * 40; if (Math.random() < dt * 20) snd(300 + Math.random() * 200, 0.02, 'sine', 0.02); if (q.r <= 0) { q.r = 0; S.cleared++; pop(q.x, q.y, '#c040ff', 10); snd(700, 0.08, 'triangle'); } } });
      if (Math.random() < dt * 0.4 && S.b.filter(function (q) { return q.r > 0; }).length < 12) S.b.push({ x: 60 + Math.random() * 360, y: 60 + Math.random() * 170, r: 8 }); if (S.b.every(function (q) { return q.r <= 0; })) S.end(); },
    draw: function (S, t) { bg('#1a1418', '#060406'); var c = C(); c.fillStyle = '#2a2228'; for (var i = 0; i < 12; i++) c.fillRect(i * 40, 50, 38, 210); S.b.forEach(function (q) { if (q.r <= 0) return; c.fillStyle = 'rgba(160,40,255,.85)'; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 6.3); c.fill(); c.fillStyle = 'rgba(122,255,106,.5)'; c.beginPath(); c.arc(q.x - q.r * 0.3, q.y - q.r * 0.3, q.r * 0.3, 0, 6.3); c.fill(); });
      c.fillStyle = '#ffe36a'; c.fillRect(S.x - 12, S.y - 8, 24, 16); c.fillStyle = '#7aff6a'; c.fillRect(S.x - 12, S.y - 8, 24, 4); var left = S.b.filter(function (q) { return q.r > 0; }).length; clock(S); stat('GOO LEFT', left, 376, '#c040ff'); },
    score: function (S) { var left = S.b.filter(function (q) { return q.r > 0; }).length; return { rank: left === 0 ? 'A' : left <= 3 ? 'B' : 'C', line: left === 0 ? 'Spotless' : left + ' blobs left' }; } },
    { ch: ['blum'], words: ['goo', 'blumhead', 'cocoon', 'kitchen', 'hat', 'emporium'] },
    ['Blumhead\'s goo is all over {place}. Scrub it before it sets.', '{who} cannot open with goo on the floor. Sponge.', 'The goo at {place} is creeping back. Faster.']);

  /* ======================= 19. STITCH THEM UP ======================= */
  add('stitch', { name: 'STITCH THEM UP', col: '#ff7ab0', how: ['A as the needle crosses each mark', 'Follow the cut stitch by stitch. Miss and they wince.', 'Two patients. Steady hands.'],
    init: function (S) { S.left = 30; S.pat = 0; S.i = 0; S.ph = 0; S.ok = 0; S.miss = 0; S.mk = function () { S.pts = []; for (var j = 0; j < 8; j++) S.pts.push({ x: 120 + j * 34, y: 140 + Math.sin(j * 0.9 + S.pat) * 30 }); S.i = 0; }; S.mk(); },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.ph += dt * (2.4 + S.pat * 0.8); if (!I.ap) return; var f = (Math.sin(S.ph) + 1) / 2; if (Math.abs(f - 0.5) < 0.13) { S.ok++; S.i++; snd(800, 0.04, 'triangle'); if (S.i >= S.pts.length) { S.pat++; pop(240, 140, '#ff7ab0', 14); if (S.pat >= 2) return S.end(); S.mk(); } } else { S.miss++; snd(160, 0.12, 'square'); S.shake = 0.1; } },
    draw: function (S, t) { bg('#2a1a1c', '#080405'); var c = C(); box(80, 80, 320, 120, '#e0b090', 30); c.strokeStyle = '#8a1a1a'; c.lineWidth = 3; c.beginPath(); S.pts.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.stroke();
      S.pts.forEach(function (p, i) { if (i < S.i) { c.strokeStyle = '#12040a'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x - 6, p.y - 6); c.lineTo(p.x + 6, p.y + 6); c.stroke(); } });
      var p = S.pts[Math.min(S.i, S.pts.length - 1)], f = (Math.sin(S.ph) + 1) / 2, ny = p.y - 40 + f * 80; c.fillStyle = '#c8ccd0'; c.fillRect(p.x - 2, ny - 20, 4, 30); c.fillStyle = 'rgba(122,255,106,.5)'; c.fillRect(p.x - 14, p.y - 3, 28, 6);
      clock(S); stat('PATIENT', Math.min(2, S.pat + 1) + '/2', 376, '#ff7ab0'); stat('WINCES', S.miss, 276, '#ff2630'); },
    score: function (S) { return { rank: S.pat >= 2 && S.miss <= 2 ? 'A' : S.pat >= 2 ? 'B' : 'C', line: S.ok + ' stitches, ' + S.miss + ' winces' }; } },
    { who: ['spermaid', 'jessiah'], at: ['shop:sanct', 'shop:hosp'], t: ['drops'], words: ['survivor', 'hurt', 'sanctuary', 'sanctum', 'patient', 'prisoner', 'keeper', 'rescue'] },
    ['Someone at {place} is cut up badly. Stitch them before you move them.', 'Spermaid holds the lamp: "Gently, sweetie."', 'Two hurt at {place}. Needle and thread.']);

  /* ======================= 20. DROP THE BEAT ======================= */
  add('beat', { name: 'DROP THE BEAT', col: '#c040ff', how: ['◀ ▲ ▶ when a note hits the line', 'Keep the crowd going. A missed note and they cool off.', 'Pulsar is watching. Just vibes.'],
    init: function (S) { S.left = 30; S.notes = []; S.t = 0; S.hit = 0; S.miss = 0; S.combo = 0; S.best = 0; S.bpm = 0.5; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.t += dt; if (S.t > S.bpm) { S.t = 0; S.bpm = Math.max(0.3, S.bpm - 0.004); S.notes.push({ l: Math.floor(Math.random() * 3), y: -10 }); }
      var keys = [I.lp, I.up, I.rp]; S.notes.forEach(function (n) { n.y += dt * 170; }); keys.forEach(function (on, l) { if (!on) return; var n = S.notes.filter(function (q) { return q.l === l && Math.abs(q.y - 220) < 18 && !q.done; })[0]; if (n) { n.done = 1; S.hit++; S.combo++; S.best = Math.max(S.best, S.combo); snd([392, 523, 659][l], 0.07, 'triangle'); pop(160 + l * 80, 220, '#c040ff', 5); } else { S.combo = 0; } });
      S.notes = S.notes.filter(function (n) { if (n.y > 250 && !n.done) { S.miss++; S.combo = 0; return false; } return n.y < 260 && !n.done; }); },
    draw: function (S, t) { bg('#120820', '#040208'); var c = C(); for (var l = 0; l < 3; l++) { box(130 + l * 80, 0, 60, H, 'rgba(192,64,255,.08)', 0); arrow(160 + l * 80, 222, ['l', 'u', 'r'][l], 9, 'rgba(241,231,208,.3)'); } c.fillStyle = '#ff5ab4'; c.fillRect(120, 220, 260, 3);
      S.notes.forEach(function (n) { box(136 + n.l * 80, n.y - 8, 48, 16, ['#ff2630', '#c040ff', '#4adfff'][n.l], 4); }); clock(S); stat('COMBO', S.combo, 376, '#c040ff'); stat('BEST', S.best, 276, '#ffe36a'); },
    score: function (S) { var f = S.hit / Math.max(1, S.hit + S.miss); return { rank: rk(f, 0.85, 0.6), line: Math.round(f * 100) + '% of the notes, best combo ' + S.best }; } },
    { who: ['pulsar', 'jizzelle'], at: ['shop:pulsar', 'shop:drop', 'shop:club'], words: ['dj', 'decks', 'bass', 'music', 'dance', 'vibes', 'beat', 'crowd'] },
    ['The DJ at {place} has gone for a wee. Keep the crowd going.', 'Pulsar slides the headphones over: "Just vibes, friend. Just vibes."', 'The dance floor at {place} is dying. Drop the beat.']);

  /* ======================= 21. FIND THE LADY ======================= */
  add('cards', { name: 'FIND DEATH', col: '#ffe36a', how: ['Watch the card. ◀ ▶ pick, A to turn it over', 'Stacked Fate shuffles faster each round.', 'Find the Death card three times.'],
    init: function (S) { S.left = 40; S.round = 0; S.win = 0; S.sel = 1; S.deal = function () { S.pos = [0, 1, 2]; S.death = Math.floor(Math.random() * 3); S.show = 1.2; S.swaps = 4 + S.round * 3; S.sw = null; S.pick = 0; S.reveal = 0; }; S.deal(); },
    step: function (S, dt, I) { if (tick(S, dt)) return; if (S.reveal > 0) { S.reveal -= dt; if (S.reveal <= 0) { S.round++; if (S.round >= 3) return S.end(); S.deal(); } return; } if (S.show > 0) { S.show -= dt; return; }
      if (S.swaps > 0) { if (!S.sw) { var a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3; S.sw = { a: a, b: b, t: 0 }; } S.sw.t += dt * (2.5 + S.round * 1.5); if (S.sw.t >= 1) { var pa = S.pos[S.sw.a]; S.pos[S.sw.a] = S.pos[S.sw.b]; S.pos[S.sw.b] = pa; S.sw = null; S.swaps--; snd(300, 0.03, 'square'); } return; }
      if (I.lp) S.sel = Math.max(0, S.sel - 1); if (I.rp) S.sel = Math.min(2, S.sel + 1); if (I.ap) { var card = S.pos.indexOf(S.sel); S.got = card === S.death; if (S.got) { S.win++; snd(880, 0.2, 'triangle'); pop(140 + S.sel * 100, 140, '#ffe36a', 14); } else snd(120, 0.3, 'sawtooth'); S.reveal = 1.2; } },
    draw: function (S, t) { bg('#1a1008', '#060402'); var c = C(); box(60, 210, 360, 20, '#3a1a0a', 4); for (var card = 0; card < 3; card++) { var slot = S.pos[card], x = 140 + slot * 100; if (S.sw) { var fa = S.sw.a, fb = S.sw.b, u = S.sw.t; if (card === fa || card === fb) { var from = S.pos[card], to = card === fa ? S.pos[fb] : S.pos[fa]; x = 140 + (from + (to - from) * u) * 100; } }
        var face = S.show > 0 || S.reveal > 0; box(x - 32, 90, 64, 96, face ? '#f1e7d0' : '#5a0a16', 6); if (face && card === S.death) { T('DEATH', x, 138, 12, '#12040a', 'center'); } else if (!face) { c.strokeStyle = '#ffe36a'; c.strokeRect(x - 26, 96, 52, 84); } }
      if (S.show <= 0 && S.swaps <= 0 && S.reveal <= 0) arrow(140 + S.sel * 100, 76, 'd', 10, '#7aff6a'); clock(S); stat('FOUND', S.win + '/3', 376, '#ffe36a'); },
    score: function (S) { return { rank: rk(S.win, 3, 2), line: 'Found Death ' + S.win + ' times out of 3' }; } },
    { who: ['fate', 'judge', 'tb'], at: ['shop:fate', 'shop:judge'], words: ['card', 'cards', 'deck', 'odds', 'fate', 'tarot'] },
    ['Stacked Fate will only talk if you find the Death card.', 'A bet at {place}: three shuffles, find Death.', 'The deck says you will win. The deck lies.']);

  /* ======================= 22. DRESS THEM ======================= */
  var OUT = { top: ['#c4121c', '#12040a', '#ff5ab4', '#f1e7d0'], bot: ['#12040a', '#2a4a8a', '#c4121c', '#5a5a62'], hat: ['#ffe36a', '#12040a', '#c040ff', '#7aff6a'] };
  add('dress', { name: 'DRESS TO IMPRESS', col: '#ff5ab4', how: ['▲ ▼ pick hat, top or bottoms, ◀ ▶ change it, A to send them out', 'Match the look on the card. Quickly: the customers are waiting.', 'Five customers.'],
    init: function (S) { S.left = 40; S.n = 0; S.ok = 0; S.row = 0; S.cur = { hat: 0, top: 0, bot: 0 }; S.want = function () { S.goal = { hat: Math.floor(Math.random() * 4), top: Math.floor(Math.random() * 4), bot: Math.floor(Math.random() * 4) }; }; S.want(); },
    step: function (S, dt, I) { if (tick(S, dt)) return; var keys = ['hat', 'top', 'bot']; if (I.up) S.row = (S.row + 2) % 3; if (I.dp) S.row = (S.row + 1) % 3; if (I.lp) S.cur[keys[S.row]] = (S.cur[keys[S.row]] + 3) % 4; if (I.rp) S.cur[keys[S.row]] = (S.cur[keys[S.row]] + 1) % 4;
      if (I.ap) { var good = keys.every(function (q) { return S.cur[q] === S.goal[q]; }); S.n++; if (good) { S.ok++; snd(800, 0.15, 'triangle'); pop(200, 130, '#ff5ab4', 14); } else snd(140, 0.2, 'sawtooth'); if (S.n >= 5) return S.end(); S.want(); } },
    draw: function (S, t) { bg('#200a18', '#060206'); var c = C(); function fig(x, o, sc) { c.fillStyle = '#e0b090'; c.beginPath(); c.arc(x, 80 * sc + 30, 14 * sc, 0, 6.3); c.fill(); c.fillStyle = OUT.hat[o.hat]; c.fillRect(x - 15 * sc, 54 * sc + 30, 30 * sc, 8 * sc); c.fillStyle = OUT.top[o.top]; c.fillRect(x - 16 * sc, 96 * sc + 30, 32 * sc, 40 * sc); c.fillStyle = OUT.bot[o.bot]; c.fillRect(x - 14 * sc, 136 * sc + 30, 28 * sc, 44 * sc); }
      box(300, 40, 150, 190, 'rgba(10,4,6,.9)'); T('THE LOOK', 375, 52, 9, '#a6968f', 'center'); fig(375, S.goal, 1); fig(180, S.cur, 1.1); ['HAT', 'TOP', 'BOTTOMS'].forEach(function (q, i) { T((i === S.row ? '▶ ' : '  ') + q, 40, 100 + i * 40, 12, i === S.row ? '#ffe36a' : '#a6968f'); });
      clock(S); stat('DRESSED', S.ok + '/' + S.n, 120, '#ff5ab4'); },
    score: function (S) { return { rank: rk(S.ok, 5, 3), line: S.ok + ' of 5 sent out looking right' }; } },
    { who: ['bonjo', 'harold', 'jizzelle', 't'], at: ['shop:bonjo', 'shop:harold'], words: ['outfit', 'dress', 'fashion', 'hat', 'hats', 'boutique', 'uniform', 'measured', 'silk'] },
    ['Bonjo is run off his feet. Dress the customers at {place}.', '"Allow me to be frank: the hat makes the outfit." Five customers to dress.', 'The staff at {place} need the right look. Match it.']);

  /* ======================= 23. REEL IT IN ======================= */
  add('fish', { name: 'REEL IT IN', col: '#4adfff', how: ['Hold A to raise the bar, let go to drop it', 'Keep the fish inside the bar to reel it in.', 'Three catches off the end of the jetty.'],
    init: function (S) { S.left = 40; S.bar = 0.4; S.bv = 0; S.fish = 0.5; S.fv = 0; S.prog = 0.3; S.got = 0; S.lost = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.bv += (I.a ? 1.4 : -1.1) * dt; S.bv *= Math.pow(0.3, dt); S.bar = Math.max(0, Math.min(0.75, S.bar + S.bv * dt * 2)); if (S.bar <= 0 || S.bar >= 0.75) S.bv *= -0.3;
      if (Math.random() < dt * 1.5) S.fv = (Math.random() - 0.5) * (1.4 + S.got * 0.4); S.fish = Math.max(0.02, Math.min(0.98, S.fish + S.fv * dt)); var inside = S.fish > S.bar && S.fish < S.bar + 0.25; S.prog += (inside ? 0.25 : -0.18) * dt;
      if (S.prog >= 1) { S.got++; S.prog = 0.3; snd(880, 0.2, 'triangle'); pop(240, 140, '#4adfff', 16); if (S.got >= 3) return S.end(); } if (S.prog <= 0) { S.lost++; S.prog = 0.3; snd(110, 0.25, 'sawtooth'); } },
    draw: function (S, t) { bg('#081a24', '#02060a'); var c = C(); c.fillStyle = '#0a3a4a'; c.fillRect(0, 160, W, 110); for (var i = 0; i < 10; i++) { c.fillStyle = 'rgba(122,223,255,.15)'; c.fillRect((i * 53 + t * 20) % W, 170 + (i % 3) * 30, 30, 2); }
      var x = 300, y = 40, h = 200; box(x, y, 30, h, '#0e1e24', 4); c.fillStyle = 'rgba(122,255,106,.5)'; c.fillRect(x + 2, y + h - h * (S.bar + 0.25), 26, h * 0.25); c.fillStyle = '#ffe36a'; c.beginPath(); c.ellipse(x + 15, y + h - h * S.fish, 10, 5, 0, 0, 6.3); c.fill(); bar(340, 40, 14, 200, S.prog, '#7aff6a');
      c.strokeStyle = '#c8ccd0'; c.beginPath(); c.moveTo(60, 60); c.lineTo(200, 40); c.lineTo(200 + Math.sin(t * 3) * 6, 180); c.stroke(); clock(S); stat('CAUGHT', S.got + '/3', 376, '#4adfff'); },
    score: function (S) { return { rank: S.got >= 3 && S.lost === 0 ? 'A' : S.got >= 2 ? 'B' : 'C', line: S.got + ' caught, ' + S.lost + ' got away' }; } },
    { at: ['poi:jetty', 'poi:lighthouse', 'dist:docks', 'poi:crane'], words: ['fish', 'jetty', 'sea', 'docks', 'boat', 'lighthouse', 'bottle'] },
    ['You are early at {place}. Somebody left a rod on the jetty.', 'While you wait at {place}, the old fisherman bets you cannot catch three.', 'Something in the water at {place} is worth hooking.']);

  /* ======================= 24. TAKE THE SHOT ======================= */
  add('photo', { name: 'TAKE THE SHOT', col: '#f1e7d0', how: ['Move the frame, A to snap', 'Get the target in the middle of the frame while it is in focus.', 'Five photos for the paper.'],
    init: function (S) { S.left = 30; S.x = 240; S.y = 135; S.n = 0; S.sc = 0; S.tx = 100; S.ty = 100; S.tvx = 60; S.tvy = 40; S.foc = 0; S.flash = 0; },
    step: function (S, dt, I) { if (tick(S, dt)) return; S.flash -= dt; S.x = Math.max(60, Math.min(420, S.x + (I.ax || 0) * dt * 200)); S.y = Math.max(60, Math.min(210, S.y + (I.ay || 0) * dt * 200)); S.tx += S.tvx * dt; S.ty += S.tvy * dt; if (S.tx < 40 || S.tx > 440) S.tvx *= -1; if (S.ty < 50 || S.ty > 220) S.tvy *= -1; if (Math.random() < dt) { S.tvx = (Math.random() - 0.5) * 220; S.tvy = (Math.random() - 0.5) * 160; } S.foc += dt * 1.7;
      if (I.ap) { var d = Math.hypot(S.tx - S.x, S.ty - S.y), f = (Math.sin(S.foc) + 1) / 2, q = Math.max(0, 1 - d / 40) * f; S.sc += q; S.n++; S.flash = 0.25; snd(1500, 0.05, 'square'); if (S.n >= 5) S.end(); } },
    draw: function (S, t) { bg('#1a1a20', '#060608'); var c = C(), f = (Math.sin(S.foc) + 1) / 2; c.filter = 'blur(' + Math.round((1 - f) * 4) + 'px)'; c.fillStyle = '#2a2a34'; for (var i = 0; i < 8; i++) c.fillRect(i * 60, 120 + (i % 3) * 20, 50, 150); c.fillStyle = '#f4f0e0'; c.beginPath(); c.arc(S.tx, S.ty, 14, 0, 6.3); c.fill(); c.fillStyle = '#12040a'; c.fillRect(S.tx - 6, S.ty - 2, 3, 4); c.fillRect(S.tx + 3, S.ty - 2, 3, 4); c.filter = 'none';
      c.strokeStyle = '#f1e7d0'; c.lineWidth = 2; c.strokeRect(S.x - 50, S.y - 36, 100, 72); c.beginPath(); c.moveTo(S.x - 6, S.y); c.lineTo(S.x + 6, S.y); c.moveTo(S.x, S.y - 6); c.lineTo(S.x, S.y + 6); c.stroke(); bar(150, 248, 180, 10, f, f > 0.8 ? '#7aff6a' : '#ffe36a'); T('FOCUS', 120, 253, 9, '#a6968f', 'center');
      if (S.flash > 0) { c.fillStyle = 'rgba(255,255,255,' + S.flash * 3 + ')'; c.fillRect(0, 0, W, H); } clock(S); stat('PHOTOS', S.n + '/5', 376, '#f1e7d0'); },
    score: function (S) { var f = S.sc / 5; return { rank: rk(f, 0.6, 0.3), line: 'The editor likes ' + Math.round(f * 5) + ' of 5' }; } },
    { who: ['lab', 'steve', 'potbelly'], at: ['poi:view', 'poi:lookout', 'poi:lighthouse', 'poi:mast', 'poi:windmill', 'poi:gate'], words: ['news', 'photo', 'paper', 'view', 'lookout', 'follow', 'followed', 'spy'] },
    ['Cum City News wants pictures from {place}. Five, in focus.', '{who} needs proof. Get it on camera.', 'Something is going on at {place}. Get the shot.']);

  /* ======================= picking the game for the job ======================= */
  var CAMEO = { load: { t: ['deliver', 'collect', 'getin', 'drops'], words: ['load', 'boxes', 'parts', 'crates', 'deliver', 'pick up', 'outfits', 'plates', 'chilli', 'pies'] }, hog: {}, meat: {}, maid: { who: ['spermaid'] }, rune: { words: ['rune', 'door', 'cellar', 'quest', 'castle'] } };
  var CLINE = { load: ['Load the goods for {who}\'s job into the boot before anyone sees.', 'It all has to fit in the boot at {place}. All of it.', 'Pack it tight. The suspension is crying already.'], hog: ['A kid outside {place} bets you cannot beat his score on his SprayStation Portable.', 'While you wait at {place}, a lookout hands you his handheld. Beat his score.'], meat: ['The butcher\'s by {place} just got hit by the Meatnado. Run.', 'The sky over {place} turns red and smells of mince. Meatnado.'], maid: ['Spermaid needs a hand at {place}: the demons followed her here.', 'A rift opens by the door of {place}. Spermaid is holding it. Help her.'], rune: ['The back door at {place} is sealed with runes. Only the right order opens it.', 'There is a rune lock on the cellar at {place}. Someone has been reading Cumheads Quest.'] };
  function nm(at) { try { var a = (at || '').split(':'); if (a[0] === 'shop' && SHOPS[a[1]]) return SHOPS[a[1]].name; if (a[0] === 'dist' && window.DISTID && DIST[DISTID[a[1]]]) return DIST[DISTID[a[1]]].name; if (a[0] === 'poi') { if (a[2]) return a[2]; var p = POIS.filter(function (q) { return q.k === a[1]; })[0]; if (p && p.name) return p.name; return 'the ' + a[1]; } } catch (e) {} return 'the job'; }
  function ctxOf() { var m = MS && MS.m, s = m && m.steps[MS.i], words = ((m && m.title) || '') + ' ' + ((s && (s.msg || '')) || '') + ' ' + (m && m.steps || []).map(function (q) { return (q.msg || '') + ' ' + (q.lines || []).map(function (l) { return l[1]; }).join(' '); }).join(' ');
    return { who: m && m.who, ch: (m && m.chap) || G.chapter, at: s && (s.to || s.at) || (m && m.at) || '', t: (m && m.steps || []).map(function (q) { return q.t; }), words: words.toLowerCase(), m: m }; }
  function score(tags, X) { if (!tags) return 0; var n = 0; if (tags.who && tags.who.indexOf(X.who) >= 0) n += 3; if (tags.at && tags.at.some(function (a) { return X.at.indexOf(a) === 0; })) n += 4; if (tags.ch && tags.ch.indexOf(X.ch) >= 0) n += 2; if (tags.t && tags.t.some(function (q) { return X.t.indexOf(q) >= 0; })) n += 1;
    if (tags.words) tags.words.forEach(function (w) { if (X.words.indexOf(w) >= 0) n += 1.5; }); return n; }
  function choose() { var X = ctxOf(); SV.mini253 = SV.mini253 || { last: [], n: {} }; var R = SV.mini253, all = Object.keys(GAMES).concat(Object.keys(CAMEO)), hold = Math.min(12, all.length - 3);
    var list = all.map(function (id) { var tg = GAMES[id] ? GAMES[id].tags : CAMEO[id], s = score(tg, X) + (CAMEO[id] ? 0.6 : 1) + Math.random() * 1.2 - (R.n[id] || 0) * 0.15; if (R.last.indexOf(id) >= 0) s -= 100; return { id: id, s: s }; }).sort(function (a, b) { return b.s - a.s; });
    var id = list[0].id; R.last.unshift(id); R.last = R.last.slice(0, hold); R.n[id] = (R.n[id] || 0) + 1;
    var who = X.who && CAST[X.who] ? CAST[X.who].name : 'the boss', place = nm(X.at), L = GAMES[id] ? GAMES[id].lines : CLINE[id]; var line = L[Math.floor(Math.random() * L.length)].replace(/\{place\}/g, place).replace(/\{who\}/g, who);
    return { id: id, why: line }; }
  window.MINI253 = { games: GAMES, choose: choose };
})();
