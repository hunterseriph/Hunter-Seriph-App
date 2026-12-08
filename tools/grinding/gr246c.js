/* update 246: the systems. Who you are, the items' effects, the secrets, the floors and the ways down */
(function () {
  'use strict';
  var GR6 = window.__gr246, CH = GR6.CH, X = KIT.SPR;
  /* ---------- the save ---------- */
  ['unl', 'st', 'mk', 'ev', 'fk', 'bk'].forEach(function (k) { if (!SV[k] || typeof SV[k] !== 'object') SV[k] = {}; });
  if (!SV.who || !CH[SV.who]) SV.who = 'cum';
  function who() { return (run && run.who) || SV.who || 'cum'; }
  function st(k, n) { SV.st[k] = (SV.st[k] || 0) + (n === undefined ? 1 : n); }
  function stMax(k, v) { if (v > (SV.st[k] || 0)) SV.st[k] = v; }
  GR6.who = who; window.grWho = who;
  /* ---------- effects: 'dmg+0.5 ratex0.8 homing bounce:2 coins:10' ---------- */
  var STAT = { dmg: ['dmgAdd', 'dmgMul'], rate: ['rate', 'rateMul'], spd: ['spd', 'spdMul'], range: ['range', 'rangeMul'], ss: ['ss', 'ssMul'], hp: ['hpMax', 'hpMul'], luck: ['luck', 'luckMul'], crit: ['crit', 'critMul'], price: ['priceAdd', 'priceMul'] };
  var NOW = { heal: 1, coins: 1, bombs: 1, keys: 1, shield: 1, pet: 1, life: 1 };
  function parse(eff) {
    var mods = [], now = [];
    String(eff || '').split(' ').filter(Boolean).forEach(function (t) {
      var m = t.match(/^([a-z]+)([+\-x])([\d.]+)$/);
      if (m && STAT[m[1]]) { var v = +m[3]; if (m[2] === 'x') mods.push(['m', STAT[m[1]][1], v]); else mods.push(['a', STAT[m[1]][0], m[2] === '-' ? -v : v]); return; }
      m = t.match(/^([a-z]+):([\d.]+)$/);
      if (m) { if (NOW[m[1]]) now.push([m[1], +m[2]]); else mods.push(['a', m[1], +m[2]]); return; }
      if (t === 'roll') { mods.push(['roll']); return; }
      mods.push(['a', t, 1]);
    });
    return {
      f: function (s, it) { mods.forEach(function (q) {
        if (q[0] === 'a') s[q[1]] = (s[q[1]] || 0) + q[2];
        else if (q[0] === 'm') s[q[1]] = (s[q[1]] === undefined ? 1 : s[q[1]]) * q[2];
        else { var r = (it && it.roll) || 0; [r % 4, (r + 2) % 4].forEach(function (k) { if (k === 0) s.dmgAdd += 0.6; else if (k === 1) s.rate += 0.5; else if (k === 2) s.spd += 0.12; else s.range += 0.25; }); } }); },
      now: now.length ? function () { now.forEach(function (q) { var v = q[1];
        if (q[0] === 'heal') heal(v); else if (q[0] === 'coins') P.coins += v; else if (q[0] === 'bombs') P.bombs += v; else if (q[0] === 'keys') P.keys += v; else if (q[0] === 'shield') P.shield += v;
        else if (q[0] === 'pet') { for (var i = 0; i < v; i++) spawnPet(); } else if (q[0] === 'life') run.lives = (run.lives || 0) + v; }); } : null };
  }
  GR6.parse = parse;
  GR6.ORDER.forEach(function (w) { var c = CH[w], p = parse(c.mod); c.modF = p.f; c.modNow = p.now; });
  /* ---------- the new items and the secrets that unlock them ---------- */
  var ITEMLOCK = {}, ACH = [], ACHI = {};
  function addItem(spec, achId) { var p = spec.split('|'), e = parse(p[3]); var it = { id: p[0], n: p[1], d: p[2], f: e.f, now: e.now, g6: 1 }; ITEMS.push(it); ITEM[it.id] = it; GR6.icon('it_' + p[0], p[4], p[5], p[6]); ITEMLOCK[p[0]] = achId; return it; }
  GR6.ORDER.forEach(function (w) { GR6.MK.forEach(function (k, i) { var id = 'm_' + w + '_' + k, spec = GR6.MARKITEMS[w][i];
    ACH.push({ id: id, n: CH[w].n + ': ' + GR6.MKS[k], d: k === 'rich' ? 'As ' + CH[w].n + ', hold 99 coins at once' : 'As ' + CH[w].n + ', beat ' + GR6.MKN[k], t: 'mk:' + w + ':' + k, r: spec.split('|')[0], who: w, key: k, mark: 1 }); addItem(spec, id); }); });
  GR6.GEN.forEach(function (a) { var r = a[4], rid = r; if (r.indexOf('|') > 0) { addItem(r, a[0]); rid = r.split('|')[0]; } ACH.push({ id: a[0], n: a[1], d: a[2], t: a[3], r: rid }); });
  ACH.forEach(function (a) { ACHI[a.id] = a; });
  ITEM._ch = { id: '_ch', n: '', d: '', f: function (s, it) { s.priceMul = 1; var c = CH[who()]; if (c && c.modF) c.modF(s, it); } };
  function unl(id) { return !!SV.unl[id]; }
  function itemOK(id) { return !ITEMLOCK[id] || unl(ITEMLOCK[id]); }
  function charOK(w) { return !!CH[w] && (!CH[w].lock || unl(CH[w].lock)); }
  function test(a) { var p = a.t.split(':'), T = SV.st;
    if (p[0] === 'st') return (T[p[1]] || 0) >= +p[2]; if (p[0] === 'fk') return (SV.fk[p[1]] || 0) >= +p[2]; if (p[0] === 'bk') return (SV.bk[p[1]] || 0) >= +p[2];
    if (p[0] === 'ev') return !!SV.ev[p[1]]; if (p[0] === 'mk') return !!(SV.mk[p[1]] && SV.mk[p[1]][p[2]]);
    if (p[0] === 'all') return GR6.MK.every(function (k) { return SV.mk[p[1]] && SV.mk[p[1]][k]; }); if (p[0] === 'both') return !!(SV.ev.sblum && SV.ev.pmoon); return false; }
  var toasts = [];
  function grCheck(silent) {
    SV.st.best = Math.max(SV.st.best || 0, SV.best || 0); SV.st.wins = Math.max(SV.st.wins || 0, SV.wins || 0); SV.st.runs = Math.max(SV.st.runs || 0, SV.runs || 0); SV.st.seen = Object.keys(SV.seen || {}).length;
    var any = false;
    ACH.forEach(function (a) { if (SV.unl[a.id] || !test(a)) return; SV.unl[a.id] = 1; any = true; if (!silent) { toasts.push({ a: a, t: 3.4 }); try { sfx.play('power'); } catch (e) {} } if (run) (run.newUnl = run.newUnl || []).push(a.id); });
    if (any) persist(); return any;
  }
  function mark(k) { var w = who(); SV.mk[w] = SV.mk[w] || {}; if (!SV.mk[w][k]) { SV.mk[w][k] = 1; } if (k === 'sblum' || k === 'pmoon' || k === 'egg') SV.ev[k] = 1; }
  function marksOf(w) { var m = SV.mk[w] || {}; return GR6.MK.filter(function (k) { return m[k]; }).length; }
  GR6.ACH = ACH; GR6.ACHI = ACHI; GR6.ITEMLOCK = ITEMLOCK; GR6.unl = unl; GR6.itemOK = itemOK; GR6.charOK = charOK; GR6.grCheck = grCheck; GR6.marksOf = marksOf; GR6.toasts = toasts; GR6.st = st;
  /* ---------- stats from items, with who you are first ---------- */
  var calc0 = calc;
  calc = function () { if (!run) { calc0(); return; } run.items.unshift('_ch'); (run.rolls = run.rolls || []).unshift(0); try { calc0(); } finally { run.items.shift(); run.rolls.shift(); }
    if (S.full && P && P.hp >= S.hpMax) {} S.priceMul = Math.max(0.3, S.priceMul || 1); S.baseSpeed = S.speed; };
  rollItem = function () { var have = run.items.concat(run.offered || []), ok = ITEMS.filter(function (it) { return it.id !== '_ch' && itemOK(it.id); }), pool = ok.filter(function (it) { return have.indexOf(it.id) < 0; }); if (!pool.length) pool = ok; var it = pick(pool); (run.offered = run.offered || []).push(it.id); return it.id; };
  var take0 = takeItem; takeItem = function (id) { take0(id); st('items'); if (id === 'pill') st('tbpills'); stMax('runitems', run.items.length); };
  /* ---------- a run ---------- */
  var newRun0 = newRun;
  newRun = function () {
    if (!charOK(SV.who)) SV.who = 'cum';
    run = { who: SV.who, items: [] }; // so the first calc knows who it is
    newRun0(); run.who = SV.who; run.lives = 0; run.newUnl = []; run.hits = 0; run.lastCoins = P.coins; run.lastKeys = P.keys; run.chk = 0.5;
    calc(); P.hp = S.hpMax; var c = CH[who()]; if (c.modNow) c.modNow(); run.lastCoins = P.coins; run.lastKeys = P.keys;
    grCheck();
  };
  /* tears: their look, the extra ways they fly, and what they do */
  var fire0 = fire;
  fire = function (d) {
    var n0 = tears.length; fire0(d); var c = CH[who()], nw = tears.slice(n0), extra = [];
    function dup(t, a, k) { var sp = Math.hypot(t.vx, t.vy); var q = {}; for (var key in t) q[key] = t[key]; q.vx = Math.cos(a) * sp; q.vy = Math.sin(a) * sp; q.hit = {}; q.dmg = t.dmg * k; extra.push(q); }
    var base = nw.length > 2 ? [nw[0]] : nw;
    base.forEach(function (t) { var a = Math.atan2(t.vy, t.vx);
      if (S.back) dup(t, a + Math.PI, 0.8);
      if (S.quad) { dup(t, a + Math.PI / 2, 0.8); dup(t, a - Math.PI / 2, 0.8); if (!S.back) dup(t, a + Math.PI, 0.8); }
      if (S.spread) { dup(t, a + 0.38, 0.8); dup(t, a - 0.38, 0.8); } });
    tears.push.apply(tears, extra);
    tears.slice(n0).forEach(function (t) { if (c.tear && !t.bag) t.spr = c.tear; if (S.boomer) t.life *= 1.5; t.l0 = t.life; t.r0 = t.r; t.d0 = t.dmg; t.bnc = Math.round(S.bounce || 0); t.wph = Math.random() * 6; if (who() === 'bigwad') t.r = Math.max(t.r, 5); });
  };
  /* damage: rage, full health, crits we can count */
  var dmg0 = dmgFoe;
  dmgFoe = function (e, n, dot) {
    if (e.dead) return; var c = S.crit; S.crit = 0;
    if (!dot) { if (c && Math.random() < c) { n *= 2; st('crits'); } if (S.rage && P.hp <= 2) n *= 1 + 0.5 * S.rage; if (S.full && P.hp >= S.hpMax) n *= 1.6; }
    try { dmg0(e, n, dot); } finally { S.crit = c; }
  };
  var kill0 = killFoe;
  killFoe = function (e) {
    if (e.dead) return; var ch = e.charm > 0, po = e.poison > 0, bu = e.burn > 0; kill0(e);
    st('kills'); if (!e.boss && e.k) SV.fk[e.k] = (SV.fk[e.k] || 0) + 1; if (ch) st('kcharm'); if (po) st('kpoison'); if (bu) st('kburn');
    if (!e.boss && S.coinfoe && Math.random() < S.coinfoe) room.pick.push({ k: 'coin', x: e.x, y: e.y });
  };
  /* getting hit: dodges, shrugs, thorns, the hyper burst */
  var hurt0 = hurtP;
  hurtP = function (n, by) {
    if (!P || P.inv > 0 || G.mode !== 'play') return;
    var sac = room && room.type === 'sacrifice' && by === 'spikes';
    if (by === 'your own bomb' && S.bombimmune) return;
    if (!sac && S.dodge && Math.random() < Math.min(0.5, S.dodge)) { P.inv = 0.5; pop(P.x, P.y - 40, 'DODGE', '#9adfff'); st('dodges'); sfx.play('jump'); return; }
    if (!sac && S.shrug && Math.random() < S.shrug) { P.inv = 0.6; pop(P.x, P.y - 40, 'SHRUGGED OFF', '#e2d6c2'); sfx.play('land'); return; }
    if (S.heavy && n >= 2 && !sac) n -= 1;
    var hp0 = P.hp + P.shield; hurt0(n, by);
    if (P.hp + P.shield < hp0) { run.hits++; room.gotHit = 1; if (room.type === 'boss') run.bossHit = 1; if (S.hyper) run.burst = 1.6;
      if (S.thorns) foes.forEach(function (e) { if (!e.dead && Math.hypot(e.x - P.x, e.y - P.y) < 56 + e.r) { dmgFoe(e, S.dmg * 2 * S.thorns, true); st('thorns'); fxPuff(e.x, e.y - 8, '#7dff3a', 5); } }); }
  };
  /* another life */
  die = function () {
    if (run && run.lives > 0 && run.by !== 'giving up') { run.lives--; P.hp = Math.min(S.hpMax, 4); P.inv = 2.5; G.mode = 'play'; pop(P.x, P.y - 40, 'ANOTHER LIFE', '#ffe36a'); sfx.play('power'); KIT.flash(0.3); st('revives'); grCheck(); return; }
    st('deaths'); if (run.by === 'spikes') SV.ev.die_spikes = 1; if (run.by === 'your own bomb') SV.ev.die_bomb = 1; grCheck(); persist();
    G.mode = 'dead'; sfx.play('lose'); music.stop(1); G.endT = 1;
    KIT.menu({ title: CH[who()].n + ' Is Done', sub: 'Killed by ' + (run.by || 'the lair') + ' on floor ' + (run.floor + 1) + ': ' + run.F.name,
      html: '<p style="text-align:center;margin:0">Rooms cleared: <b>' + run.rooms.list.filter(function (c) { return c.cleared && c.type === 'normal'; }).length + '</b>  ·  Foes: <b>' + run.kills + '</b>  ·  Items: <b>' + run.items.length + '</b><br>Best floor ever: <b>' + SV.best + '</b></p>' + GR6.unlockHtml(),
      items: [{ label: 'GO AGAIN', fn: function () { KIT.closeMenu(); pets = []; newRun(); }, cls: 'hot', def: true }, { label: 'SOMEONE ELSE', fn: GR6.charSelect }, { label: 'TITLE', fn: titleMenu, back: true }] });
  };
  function grWin(kind) {
    G.mode = 'won'; var t = run.t; if (t < 1800) SV.ev.win30 = 1; if (t < 1200) SV.ev.win20 = 1; if (t < 900) SV.ev.win15 = 1; grCheck(); persist();
    sfx.play('win'); music.play('super');
    var T = { blum: 'Blumhead Is Ground Down', sblum: 'Super Blumhead Is Ground Down', pmoon: 'The Pale Moon Sets', egg: 'The Almighty Egg Is Cracked' }[kind], F = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][run.floor + 1] || String(run.floor + 1);
    KIT.menu({ title: T, sub: F + ' floors. ' + run.items.length + ' items. ' + run.kills + ' foes. ' + CH[who()].n + ' climbs out of the lair.',
      html: '<p style="text-align:center;margin:0">Time: <b>' + Math.floor(t / 60) + ':' + ('0' + Math.floor(t % 60)).slice(-2) + '</b>  ·  Wins: <b>' + SV.wins + '</b></p>' + GR6.unlockHtml(),
      items: [{ label: 'GRIND AGAIN', fn: function () { KIT.closeMenu(); pets = []; newRun(); }, cls: 'hot', def: true }, { label: 'SOMEONE ELSE', fn: GR6.charSelect }, { label: 'TITLE', fn: titleMenu, back: true }] });
  }
  win = function () { grWin('blum'); };
  GR6.unlockHtml = function () { var L = (run && run.newUnl) || []; if (!L.length) return '';
    return '<p style="text-align:center;margin:10px 0 0;color:#ffe36a">UNLOCKED THIS RUN</p><p style="text-align:center;margin:4px 0 0;font-size:13px">' + L.map(function (id) { var a = ACHI[id]; return '<b>' + a.n + '</b> <span style="color:#a6968f">(' + GR6.rewardName(a) + ')</span>'; }).join('<br>') + '</p>'; };
  GR6.rewardName = function (a) { var r = a.r; if (r.indexOf('ch:') === 0) return CH[r.slice(3)].n + ' can play'; if (r.indexOf('f:') === 0) return { alt: 'Alternate floors', ext: 'Two more floors', egg: 'The last two floors' }[r.slice(2)]; return ITEM[r] ? ITEM[r].n : r; };

  /* ---------- the floors: six, the alternates, the Underlair, the Cathedral, the Shell and the Yolk ---------- */
  FLOORS.push(
    { name: 'The Drain Cells', floor: '#1c2026', tile: '#242a32', wall: '#3a4a5a', song: 'dungeon', pool: ['bat', 'crawler', 'slime', 'rat', 'ghoul', 'cultrat'] },
    { name: 'The Sludge Works', floor: '#1e2414', tile: '#28301a', wall: '#4a5a2a', song: 'sewer', pool: ['creamblob', 'slime', 'slimeR', 'imp', 'cultrat', 'magmaslug'] },
    { name: 'The Gristle Halls', floor: '#2a1014', tile: '#36161c', wall: '#6a2a32', song: 'lair', pool: ['blumeye', 'blumling', 'blumspore', 'wraith', 'ghoul', 'batP', 'vampire'] },
    { name: 'The Kiln', floor: '#2a1406', tile: '#38200c', wall: '#7a3a14', song: 'furnace', pool: ['magmaslug', 'emberbat', 'slimeR', 'imp', 'golem', 'skeleton'] },
    { name: 'The Ossuary', floor: '#1a1a1e', tile: '#24242a', wall: '#5a5a64', song: 'bone', pool: ['skeleton', 'bonehound', 'wraith', 'crow', 'vampire', 'golem'] },
    { name: "Blumhead's Mind", floor: '#1a0420', tile: '#26062e', wall: '#5a1a6a', song: 'moonarea', pool: ['blumeye', 'blumling', 'vampire', 'blumspore', 'imp', 'wraith', 'skeleton', 'golem'] },
    { name: 'The Underlair', floor: '#0e0a16', tile: '#16101e', wall: '#3a2a4a', song: 'lair', pool: ['golem', 'vampire', 'wraith', 'blumspore', 'bonehound', 'magmaslug', 'imp'] },
    { name: 'The Deep Gut', floor: '#1a0208', tile: '#26040e', wall: '#5a0a20', song: 'furnace', pool: ['golem', 'vampire', 'blumeye', 'slimeR', 'emberbat', 'skeleton', 'ghoul'] },
    { name: 'The Cream Cathedral', floor: '#2a2620', tile: '#36302a', wall: '#a89a80', song: 'moonarea', pool: ['wraith', 'crow', 'batP', 'skeleton', 'vampire', 'blumeye', 'creamblob'] },
    { name: 'The Pale Spire', floor: '#20242a', tile: '#2a3038', wall: '#9aa8b8', song: 'bone', pool: ['wraith', 'crow', 'vampire', 'golem', 'bonehound', 'blumspore', 'imp'] },
    { name: 'The Shell', floor: '#2a2418', tile: '#363020', wall: '#c8b890', song: 'dungeon', pool: ['golem', 'vampire', 'wraith', 'bonehound', 'blumspore', 'magmaslug', 'creamblob', 'imp'] },
    { name: 'The Yolk', floor: '#2a1e04', tile: '#382806', wall: '#c89020', song: 'moonarea', pool: ['golem', 'vampire', 'blumeye', 'blumspore', 'emberbat', 'slimeR', 'skeleton', 'wraith'] });
  GRSTYLE.push('slab', 'plate', 'flesh', 'cobble', 'bone', 'heart', 'cobble', 'flesh', 'slab', 'plate', 'bone', 'heart');
  roomBack = function () {
    var fi = run.fi || 0, v = ((room.gx || 0) * 7 + (room.gy || 0) * 13) % 4, key = 'grroom' + fi + '_' + v + (room.type === 'boss' ? 'b' : '');
    KIT.blit(KIT.layer(key, W, H, function () { paintRoom(fi, v, room.type === 'boss'); }, { px: 1 }), 0, 0);
    var c = KIT.ctx, t = KIT.t, col = fi === 1 || fi === 7 ? ['#7dff3a', '#d8ffa0'] : fi === 2 || fi === 5 || fi === 8 || fi === 11 || fi === 13 ? ['#ff4a8a', '#ffd0e0'] : fi === 14 || fi === 15 ? ['#9adfff', '#ffffff'] : fi === 12 || fi === 6 ? ['#b04aff', '#e0c0ff'] : fi >= 16 ? ['#ffe36a', '#fff8d0'] : ['#ff8a20', '#ffe36a'];
    [IX0 + TS * 2.5, IX0 + IW - TS * 2.5].forEach(function (tx, i) { var ty = RY + 7, fl = Math.sin(t * 13 + i * 2) * 0.5 + Math.sin(t * 7.3 + i) * 0.5;
      c.globalAlpha = 0.1 + fl * 0.02; c.fillStyle = col[0]; c.beginPath(); c.arc(tx, ty + 8, 34 + fl * 2, 0, 6.29); c.fill(); c.globalAlpha = 0.12; c.beginPath(); c.arc(tx, ty + 6, 18 + fl * 2, 0, 6.29); c.fill(); c.globalAlpha = 1;
      R('#12040a', tx - 2, ty + 2, 4, 8); R('#5a4a40', tx - 1, ty + 3, 2, 6); R('#12040a', tx - 4, ty + 1, 8, 2);
      var fh = 6 + Math.round(fl * 1.5); R(col[0], tx - 3, ty - fh + 2, 6, fh); R(col[1], tx - 1, ty - fh + 4, 2, fh - 3); R(col[0], tx - 1 + Math.round(fl), ty - fh, 2, 2); });
  };
  /* depth 0-5: the six floors, or their alternates (6-11) down the darker trapdoor. 6-7: the Underlair (12, 13) or the Cathedral (14, 15). 8-9: the Shell and the Yolk (16, 17) */
  function depthFi(n) { if (n <= 5) { var a = run.nextAlt; run.nextAlt = false; return a ? 6 + n : n; } if (n <= 7) return (run.route === 'cath' ? 14 : 12) + (n - 6); return 16 + Math.min(1, n - 8); }
  var NORMB = ['beast', 'demon', 'sperm', 'pig', 'ratking', 'boner', 'hotload', 'moon'];
  function pickBoss(n, fi) {
    if (n === 5) return fi >= 6 && X.f_cblum_0 ? 'c_blum' : 'blum';
    if (n === 7) return run.route === 'cath' ? 'pmoon' : 'sblum';
    if (n === 9) return 'egg';
    var done = run.bossesDone.map(function (b) { return b.replace(/^c_/, ''); }), pool = NORMB.filter(function (b) { return done.indexOf(b) < 0; }); if (!pool.length) pool = NORMB.slice();
    var id = pick(pool); if (fi >= 6 && id !== 'demon' && X['f_c' + id + '_0']) id = 'c_' + id; return id;
  }
  newFloor = function (n) {
    var fi = depthFi(n), F = FLOORS[fi], rooms, tries = 0; run.floor = n; run.fi = fi; run.F = F;
    do { rooms = genFloor(Math.min(20, 8 + n * 2)); } while (!rooms && tries++ < 80);
    run.rooms = rooms; run.boss = pickBoss(n, fi); run.bossHit = 0;
    if (S.goldheart) P.shield = Math.min(12, P.shield + 2 * S.goldheart);
    rooms.list.forEach(function (c) { if ((S.map && c.type !== 'secret') || (S.compass && c.type !== 'normal' && c.type !== 'secret') || (S.xray && c.type === 'secret')) c.seen = true; });
    enterRoom(rooms.start, null);
    G.mode = 'play'; banner = { t: 3, a: 'FLOOR ' + (n + 1), b: F.name.toUpperCase() }; music.play(F.song);
    if (n + 1 > SV.best) SV.best = n + 1; if (fi >= 6 && fi <= 11) SV.ev['af' + fi] = 1; persist(); grCheck();
  };
  var gen0 = genFloor;
  genFloor = function (N) { var F = gen0(N); if (!F || !S) return F; var k = S.priceMul || 1;
    if (k !== 1) F.list.forEach(function (c) { c.peds.forEach(function (p) { if (p.price) p.price = Math.max(1, Math.round(p.price * k)); }); c.pick.forEach(function (p) { if (p.price) p.price = Math.max(1, Math.round(p.price * k)); }); });
    return F; };
  /* ---------- the bosses: champions on the alternate floors, and the three at the very bottom ---------- */
  BOSSES.sblum = { n: 'Super Blumhead', s: 'f_blum2_', hp: 450, spd: 0, moves: ['ring', 'aim', 'spiral', 'summon', 'slam', 'rain', 'beams', 'homing'], fly: 1, summon: 'blumeye', song: 'blum' };
  BOSSES.pmoon = { n: 'The Pale Moon', s: 'f_moon_', hp: 420, spd: 0, moves: ['beams', 'rain', 'ring', 'spiral', 'homing', 'beams'], fly: 1, song: 'bmoon' };
  BOSSES.egg = { n: 'The Almighty Egg', s: 'f_egg_', hp: 500, spd: 0, moves: ['ring', 'spiral', 'rain', 'summon', 'burst', 'beams', 'spread', 'homing', 'slam'], fly: 1, summon: 'creamblob', song: 'blum' };
  var EXTRA = { beast: 'ring', sperm: 'spiral', pig: 'rain', ratking: 'homing', boner: 'ring', hotload: 'spiral', moon: 'homing', blum: 'beams' };
  Object.keys(EXTRA).forEach(function (id) { var B = BOSSES[id], C = {}; for (var k in B) C[k] = B[k]; C.n = 'Champion ' + B.n.replace(/^The /, ''); C.s = 'f_c' + id + '_'; C.hp = Math.round(B.hp * 1.3); C.moves = B.moves.concat([EXTRA[id]]); C.champ = 1; BOSSES['c_' + id] = C; });
  /* recoloured copies of the bosses' frames, once the sheet has loaded */
  function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2; if (mx !== mn) { var d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
  function hsl2rgb(h, s, l) { function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 0.5) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; } if (!s) return [l * 255, l * 255, l * 255]; var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255]; }
  function tint(src, dst, fn) { var f = X[src]; if (!f) return false; var q = GR6.cv(f[2], f[3]); q.g.drawImage(f[4] || KIT.sheet, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3]);
    var id = q.g.getImageData(0, 0, f[2], f[3]), d = id.data; for (var i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; var o = fn(d[i], d[i + 1], d[i + 2]); d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; } q.g.putImageData(id, 0, 0); X[dst] = [0, 0, f[2], f[3], q.c]; return true; }
  function hue(dh, ds, dl) { return function (r, g, b) { if (Math.max(r, g, b) - Math.min(r, g, b) < 14) return [r, g, b]; var h = rgb2hsl(r, g, b); return hsl2rgb((h[0] + dh + 1) % 1, Math.min(1, h[1] * ds), Math.min(1, h[2] * dl)); }; }
  var tinted = false;
  function makeTints() { if (tinted || !KIT.sheetReady) return; tinted = true;
    Object.keys(EXTRA).forEach(function (id) { [0, 1].forEach(function (k) { tint('f_' + id + '_' + k, 'f_c' + id + '_' + k, hue(0.55, 1.1, 1.05)); }); });
    [0, 1].forEach(function (k) { if (tint('f_blum2_' + k, 'f_sblum_' + k, function (r, g, b) { if (Math.max(r, g, b) - Math.min(r, g, b) < 14) return [r, g, b]; var h = rgb2hsl(r, g, b); return hsl2rgb(0.79, Math.min(1, h[1] * 1.15), h[2] * 0.82); })) BOSSES.sblum.s = 'f_sblum_';
      if (tint('f_moon_' + k, 'f_pmoon_' + k, function (r, g, b) { var l = (r * 0.3 + g * 0.59 + b * 0.11); return [Math.min(255, l * 0.92 + 40), Math.min(255, l * 0.98 + 46), Math.min(255, l + 60)]; })) BOSSES.pmoon.s = 'f_pmoon_'; }); }
  var tw = setInterval(function () { if (KIT.sheetReady) { makeTints(); clearInterval(tw); } }, 200);
  /* the Almighty Egg, painted here: a huge cracked egg with an eye looking out of the crack */
  (function () { [0, 1].forEach(function (k) { var q = GR6.cv(72, 90), g = q.g, E = GR6.E, RR = GR6.RR, Pp = GR6.P;
    E(g, 36, 52, 32, 36, '#e8dcc0'); E(g, 36, 34, 25, 30, '#e8dcc0'); E(g, 32, 46, 27, 32, '#f6eed8'); E(g, 30, 30, 18, 22, '#fbf6e8'); E(g, 24, 22, 5, 8, '#ffffff');
    E(g, 50, 66, 12, 14, '#d4c4a0');
    g.strokeStyle = '#8a6a30'; g.lineWidth = 2; g.beginPath(); g.moveTo(8, 44); g.lineTo(18, 40); g.lineTo(24, 48); g.lineTo(34, 41); g.lineTo(44, 49); g.lineTo(54, 42); g.lineTo(64, 46); g.stroke();
    g.fillStyle = '#12040a'; g.beginPath(); g.moveTo(14, 42); g.lineTo(24, 38 - k * 3); g.lineTo(34, 44 - k * 4); g.lineTo(46, 38 - k * 3); g.lineTo(58, 43); g.lineTo(46, 52 + k * 3); g.lineTo(34, 50 + k * 4); g.lineTo(22, 53); g.closePath(); g.fill();
    E(g, 36, 46, 9, 6 + k * 2, '#ffe36a'); E(g, 36, 46, 5, 4 + k * 2, '#c4121c'); E(g, 36, 46, 2, 3 + k, '#12040a'); E(g, 34, 44, 1, 1, '#ffffff');
    g.strokeStyle = '#c89020'; g.lineWidth = 1.2; [[20, 60, 26, 72, 22, 80], [50, 24, 56, 16, 62, 22], [44, 70, 52, 76, 50, 84]].forEach(function (l) { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.lineTo(l[4], l[5]); g.stroke(); });
    if (k) { g.globalAlpha = 0.5; E(g, 36, 46, 16, 12, '#ffe36a'); g.globalAlpha = 1; E(g, 36, 46, 5, 6, '#c4121c'); E(g, 36, 46, 2, 4, '#12040a'); }
    GR6.crisp(q.c, true); X['f_egg_' + k] = [0, 0, 72, 90, q.c]; }); })();
  /* ---------- a boss goes down: marks, secrets, and the ways on ---------- */
  function bossClear() {
    room.cleared = true; sfx.play('door'); P.wardUsed = false;
    if (S.regen && Math.random() < 0.4) { heal(1); pop(P.x, P.y - 40, '+HEALTH', '#ff6a74'); }
    var b = run.boss, base = b.replace(/^c_/, ''); run.bossesDone.push(b);
    room.pick.push({ k: 'heart', x: IW / 2 - 40, y: IH / 2 + 30 }); room.pick.push({ k: 'heart', x: IW / 2 + 40, y: IH / 2 + 30 });
    st('bosses'); st('floors'); SV.bk[base] = (SV.bk[base] || 0) + 1; if (BOSSES[b].champ) st('champs');
    var cf = 'cf_' + who(); st(cf); stMax('charfloors', SV.st[cf]);
    if (NORMB.indexOf(base) >= 0) mark(base);
    if (run.fi >= 6 && b !== 'egg') mark('alt');
    if (!run.bossHit) mark('nohit');
    if (run.floor === 0 && run.t < 180) SV.ev.f1fast = 1;
    if (S.bossheal) heal(2 * S.bossheal);
    var cx = IW / 2, way = 'IS DOWN. THE WAY DOWN IS OPEN';
    if (base === 'blum') {
      mark('blum'); SV.wins++; if (run.t < 1200) mark('speed'); grCheck(); persist();
      if (!unl('a_ext')) { grWin('blum'); return; }
      run.route = 'under'; room.trap = { x: cx - 60, y: IH / 2 + 40 }; room.beam = { x: cx + 60, y: IH / 2 + 40 }; way = 'IS DOWN. DOWN INTO THE UNDERLAIR, OR UP INTO THE LIGHT';
    } else if (b === 'sblum' || b === 'pmoon') {
      mark(b); grCheck(); persist();
      if (!unl('a_egg')) { grWin(b); return; }
      room.trap = { x: cx, y: IH / 2 + 50 }; way = 'IS DOWN. SOMETHING BELOW IS CRACKING';
    } else if (b === 'egg') { mark('egg'); grCheck(); persist(); grWin('egg'); return; }
    else {
      room.trap = { x: cx, y: IH / 2 + 50 };
      if (unl('a_alt') && run.floor < 5) { room.trap.x = cx - 50; room.trap2 = { x: cx + 50, y: IH / 2 + 50 }; way = 'IS DOWN. TWO WAYS DOWN'; }
    }
    room.peds.push({ x: cx, y: IH / 2 - 40, item: rollItem() });
    banner = { t: 3, a: BOSSES[b].n.toUpperCase(), b: way }; music.play(run.F.song); sfx.play('win'); grCheck(); persist();
  }
  var clear0 = roomClear;
  roomClear = function () {
    var was = room.cleared, ty = room.type;
    if (ty === 'boss') bossClear(); else clear0();
    if (!was && room.cleared && G.mode === 'play') { st('rooms');
      if (!room.gotHit && (ty === 'normal' || ty === 'challenge' || ty === 'miniboss' || ty === 'boss')) st('clean');
      if (room.dark) st('dark'); if (room.form === 'ambush') st('ambush'); if (ty === 'challenge') st('chal'); if (ty === 'miniboss') st('mini');
      if (S.soulroom && Math.random() < S.soulroom) room.pick.push({ k: 'shield', x: IW / 2, y: IH / 2 + 20 });
      grCheck(); persist(); }
  };
  var enter0 = enterRoom;
  enterRoom = function (c, fromDir) {
    enter0(c, fromDir); c.gotHit = 0;
    if (!c.g6v) { c.g6v = 1; st('rt_' + c.type); if (c.type === 'secret') st('secrets'); }
    if (c.type === 'boss') run.bossHit = 0;
    if (S && S.xray && room.hidden) for (var d in room.hidden) { var o = room.hidden[d]; room.doors[d] = o; o.doors[OPP[d]] = room; o.seen = true; delete room.hidden[d]; }
    run.tiles = null; run.orbs = run.orbs || []; run.creep = []; run.mines = []; run.boomFx = [];
  };
  var pop0 = pop;
  pop = function (x, y, t, c) { pop0(x, y, t, c); if (t === 'JACKPOT') st('jackpot'); var m = /^SACRIFICE (\d+)$/.exec(t); if (m) { st('sac'); stMax('sacmax', +m[1]); } };
  GR6.grWin = grWin; GR6.bossClear = bossClear; GR6.who = who; GR6.mark = mark; GR6.depthFi = depthFi;
})();
