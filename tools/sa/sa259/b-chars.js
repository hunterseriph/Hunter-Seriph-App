/* ---------- update 259 (his ask: the new cast in every game, with the passives he approved): JIZZELLE, BIG WAD and
   DRIBBLES in Spermhog Adventure, each with their own story, their own way to play and their own passive.
   - JIZZELLE'S STORY: opening night at The Drop and TB's boys have run off with her three bottles of house champagne.
     She hunts them down (the big open stages with the radar, like Greebo's): a double jump, and in the air hold A and the
     bottle sprays and lifts her. B pops a champagne cork at the nearest foe ahead.
     Guest List: drops are worth 25% more, and she starts every stage with 10 (she is on the list).
   - BIG WAD'S STORY: someone has had the wheels off every bike in Cum Motors. He cleans up the streets (Laboozie's
     stages, a mini boss at the end): B throws Nattyboro's glowing spanner, which spins out through everything in its
     way and comes back. He is heavy and slow.
     Mosh Pit: he runs straight through foes, smashing them, and a hit only costs him half his drops.
   - DRIBBLES' STORY: Cumhead's cousin races him to the chalice TB nicked off the custom shop's counter. He runs the speed
     stages like Cumhead (homing attack, spin dash), with green exhaust flames behind him that burn anything on his tail.
     Hyper: runs 20% faster than Cumhead and jumps three times.
   They walk the hubs with their own lines when it is someone else's story. The Last Story still needs the first four. ---------- */
(function () {
  var NEW = ['jizzelle', 'bigwad', 'dribbles'];
  CHARS.jizzelle = { n: 'JIZZELLE', rig: 'jizzelle', top: 13, acc: 12, jumpV: 10.5, moves: 'fizz', col: '#ff6ab4' };
  CHARS.bigwad = { n: 'BIG WAD', rig: 'bigwad', top: 9.5, acc: 9, jumpV: 8.5, moves: 'mosh', col: '#c4121c' };
  CHARS.dribbles = { n: 'DRIBBLES', rig: 'dribbles', top: 26.4, acc: 19, jumpV: 9.5, moves: 'speed', col: '#9aff2a' };
  APAS.jizzelle = ['Guest List', 'Drops are worth 25% more, and she starts every stage with 10'];
  APAS.bigwad = ['Mosh Pit', 'Runs straight through foes, and a hit only costs him half his drops'];
  APAS.dribbles = ['Hyper', 'Runs 20% faster than Cumhead and jumps three times'];
  WHO.JIZZELLE = 'jizzelle'; WHO['BIG WAD'] = 'bigwad'; WHO.DRIBBLES = 'dribbles'; WHO.AMY = 'amy'; WHO.SABA = 'saba'; WHO['UNCLE BEEB'] = 'beeb'; WHO.HAROLD = 'harold';

  /* ---- their stories ---- */
  STORIES.jizzelle = { n: "JIZZELLE'S STORY", ev: [
    { at: 'city', cast: ['jizzelle', 'spermaid'], fx: 'hold', say: [['JIZZELLE', "Opening night at The Drop, and TB's boys have walked off with my three bottles of house champagne."], ['SPERMAID', "Sweetie, you've only been in town five minutes."], ['JIZZELLE', 'Long enough to be on every list in Cum City, darling. Those bottles come home tonight.']] },
    { stage: 'funhouse' },
    { at: 'park', cast: ['jizzelle', 'amy'], say: [['AMY', 'Jizz! One of TB\'s lot went down the manhole in Cum City with a bottle under his arm.'], ['JIZZELLE', 'The sewers. In these boots. The things I do for a good party.']] },
    { stage: 'sewer' }, { boss: 'pig', hub: 'park' }, { stage: 'beach' },
    { at: 'isles', cast: ['jizzelle', 'spermaid'], fx: 'hold', say: [['JIZZELLE', "The Pink Fizz, the Cream de la Cream and Steve's Reserve. All three."], ['SPERMAID', 'Open one, then!'], ['JIZZELLE', "Not a chance. Doors open at ten. You're on the list, sweetie."]] }] };
  STORIES.bigwad = { n: "BIG WAD'S STORY", ev: [
    { at: 'city', cast: ['bigwad', 'saba'], say: [['BIG WAD', "Someone's had the wheels off every bike in Cum Motors."], ['SABA', 'TB\'s boys, my friend. I saw them carrying tyres over the rooftops.'], ['BIG WAD', "Then I'm going up. Nattyboro's spanner's coming with me."]] },
    { stage: 'rooftop' }, { boss: 'beast', hub: 'city' },
    { at: 'park', cast: ['bigwad', 'beeb'], say: [['UNCLE BEEB', "Lad, they've stacked your exhausts on top of the Big Dipper."], ['BIG WAD', 'Pint\'s on you when I get them down.']] },
    { stage: 'coaster' }, { boss: 'golem', hub: 'park' }, { stage: 'volcano' },
    { at: 'city', cast: ['bigwad', 'harold'], say: [['HAROLD', "You've oil all over your face, dear boy. Tea?"], ['BIG WAD', "Every last bolt's back where it belongs. Make it a strong one."]] }] };
  STORIES.dribbles = { n: "DRIBBLES' STORY", ev: [
    { at: 'city', cast: ['dribbles', 'cumhead'], fx: 'hold', say: [['DRIBBLES', "Cuz! TB nicked a chalice off the counter at the custom shop. Race you to it!"], ['CUMHEAD', 'Dribbles, your goggles are on upside down.'], ['DRIBBLES', 'They work better like that. Goggles down, foot down!']] },
    { stage: 'beach' }, { stage: 'coaster' }, { boss: 'hotload', hub: 'isles' },
    { at: 'park', cast: ['dribbles', 'greebo'], say: [['GREEBO', "Slow down, Dribbles, you'll have someone's eye out."], ['DRIBBLES', "No time, Greebo! TB's ship is taking off!"]] },
    { stage: 'lair' }, { boss: 'tb', hub: 'city' },
    { at: 'city', cast: ['dribbles', 'tb', 'cumhead'], say: [['TB', 'im so fucked right now'], ['DRIBBLES', 'Beat you, cuz! Fastest drip in Cum City!'], ['CUMHEAD', 'Fine. You can carry the chalice home, then.']] }] };
  NEW.forEach(function (k) { if (SV && SV.prog && SV.prog[k] === undefined) SV.prog[k] = 0; });
  var fs = freshSave; freshSave = function () { var s = fs.apply(this, arguments); NEW.forEach(function (k) { s.prog[k] = 0; }); return s; };
  var sd = storyDone; storyDone = function (who) { if (SV.prog[who] === undefined) SV.prog[who] = 0; return sd.apply(this, arguments); };
  var ce = curEv; curEv = function (who) { if (SV.prog[who] === undefined) SV.prog[who] = 0; return ce.apply(this, arguments); };

  /* the story menu: the first four, then theirs, then the last story (still needs the first four) */
  storyMenu = function () {
    var list = ['cumhead', 'greebo', 'spermaid', 'lab', 'jizzelle', 'bigwad', 'dribbles'].map(function (k) { var S = STORIES[k], d = storyDone(k), n = SV.prog[k]; return { label: S.n + (d ? '  ·  DONE' : n ? '  ·  ' + Math.round(n / S.ev.length * 100) + '%' : ''), fn: function () { if (d) { KIT.confirm({ title: S.n, sub: 'Play it again from the start?', yesLabel: 'From the start', yes: function () { SV.prog[k] = 0; persist(); playStory(k); }, no: storyMenu }); } else playStory(k); } }; });
    if (allFour()) list.push({ label: STORIES.super.n + (storyDone('super') ? '  ·  DONE' : ''), cls: 'hot', fn: function () { if (storyDone('super')) SV.prog.super = 0; playStory('super'); } });
    KIT.menu({ title: 'Pick a Story', items: list.concat([{ label: 'BACK', back: true, fn: titleMenu }]) }); };

  /* ---- their bodies ---- */
  var bar = buildAdvRigs; buildAdvRigs = function () { var r = bar.apply(this, arguments); try { if (window.BUILD259) BUILD259(); } catch (e) { if (window.console) console.error(e); } return r; };

  /* ---- their stages: Jizzelle hunts (like Greebo), Big Wad cleans up (like Laboozie), Dribbles runs (like Cumhead) ---- */
  var AS = { jizzelle: 'greebo', bigwad: 'lab', dribbles: 'cumhead' };
  var bs = buildStage; buildStage = function (id, who) { return bs.call(this, id, AS[who] || who); };
  var jl = jobLine; jobLine = function (j) { if (P && P.who === 'jizzelle' && j === 'hunt') return 'FIND THE THREE BOTTLES'; if (RUN && RUN.who === 'jizzelle' && j === 'hunt') return 'FIND THE THREE BOTTLES'; return jl.apply(this, arguments); };
  var BOTTLES = ['THE CREAM DE LA CREAM', 'THE PINK FIZZ', "STEVE'S RESERVE"], INGR = ['THE DOUBLE CREAM', 'THE BLOODMOON CHERRY', 'THE PASTRY OF THE GODS'];
  // her bottles in place of Greebo's ingredients
  var pm = propMesh; propMesh = function (k) { if (/^ingr[0-2]$/.test(k) && P && P.who === 'jizzelle') { k = 'bottle259_' + k.slice(4); if (!PROPM[k]) { var m = M(), col = ['#f4ecd8', '#ff7ab8', '#12040a'][+k.slice(-1)]; tub(m, [0, 0, 0], [0, 0.55, 0], 0.16, 0.16, '#1a3a1e', 12, { cap0: 1 }); tub(m, [0, 0.55, 0], [0, 0.78, 0], 0.16, 0.06, '#1a3a1e', 12); tub(m, [0, 0.78, 0], [0, 0.98, 0], 0.06, 0.06, '#d8b050', 8, { cap: 1 }); tub(m, [0, 0.18, 0], [0, 0.42, 0], 0.165, 0.165, col, 12); ell(m, 0, 1.0, 0, 0.07, 0.04, 0.07, '#c8a040', 8, 3); PROPM[k] = m.upload(); } return PROPM[k]; } return pm.apply(this, arguments); };

  /* ---- playing them ---- */
  var CORKS = [], SPAN = [];
  function nearestAhead(r, cone) { var p = P, best = null, bd = r; LV.foes.concat(BOSS && BOSS.hp > 0 ? [BOSS] : []).forEach(function (e) { if (e.dead || e.hp <= 0) return; var dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz); if (d > bd) return; var ang = Math.abs(Math.atan2(Math.sin(Math.atan2(dx, dz) - p.a), Math.cos(Math.atan2(dx, dz) - p.a))); if (ang > cone) return; bd = d; best = e; }); return best; }
  var sp = stepPlayer; stepPlayer = function (dt) { var p = P; if (!p) return sp.apply(this, arguments); var who = p.who, inWaterNow = LV && inWater(p.x, p.y + 0.6, p.z), r0 = p.rings;
    if (who === 'dribbles') { // he plays as Cumhead does, so the game's own homing attack and spin dash are his; a third jump on top
      if (!p.ground && !p.loop && !inWaterNow && KIT.pressed('a') && (p.jumps || 0) < 2 && !homingTarget()) { KIT.consume && KIT.consume('a'); p.jumps = (p.jumps || 0) + 1; p.vy = p.C.jumpV * 0.92; p.ball = 1; p.homed = 0; sfx.play('jump'); }
      p.who = 'cumhead'; p.real = 'dribbles'; try { sp.apply(this, arguments); } finally { p.who = 'dribbles'; p.real = null; } if (p.ground) p.jumps = 0;
      var s = Math.hypot(p.vx, p.vz); if (s > 15 && !inWaterNow) { // green exhaust flames: they burn what is on his tail
        p.fl259 = (p.fl259 || 0) - dt; if (p.fl259 <= 0) { p.fl259 = 0.03; var bx = p.x - Math.sin(p.a) * 0.6, bz = p.z - Math.cos(p.a) * 0.6; for (var i = 0; i < 2; i++) FX.push({ x: bx + (Math.random() - 0.5) * 0.3, y: p.y + 0.4 + Math.random() * 0.3, z: bz + (Math.random() - 0.5) * 0.3, vx: -Math.sin(p.a) * 4 + (Math.random() - 0.5) * 2, vy: Math.random() * 2, vz: -Math.cos(p.a) * 4 + (Math.random() - 0.5) * 2, t: 0.35, c: [0.3, 1, 0.15] }); }
        LV.foes.forEach(function (e) { if (e.dead) return; var dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz); if (d < 2.4 && dx * Math.sin(p.a) + dz * Math.cos(p.a) < -0.2 && Math.abs(e.y - p.y) < 2) killFoe(e); }); }
      return; }
    if (who === 'jizzelle' && !inWaterNow && !p.loop) { // a double jump, then hold A to spray and lift
      if (!p.ground && KIT.pressed('a') && !p.dj) { KIT.consume && KIT.consume('a'); p.dj = 1; p.vy = p.C.jumpV * 0.95; p.fizz = 0.85; sfx.play('jump'); }
      else if (!p.ground && p.dj && KIT.held('a') && p.fizz > 0 && p.vy < 3) { p.fizz -= dt; p.vy = Math.max(p.vy, 3.2); if (Math.random() < 0.7) FX.push({ x: p.x + (Math.random() - 0.5) * 0.3, y: p.y + 0.1, z: p.z + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 2, vy: -4 - Math.random() * 3, vz: (Math.random() - 0.5) * 2, t: 0.4, c: [1, 0.95, 0.75] }); }
      if (KIT.pressed('b') && !(p.corkT > 0)) { KIT.consume && KIT.consume('b'); p.corkT = 0.32; var tg = nearestAhead(22, 0.9); CORKS.push({ x: p.x + Math.sin(p.a) * 0.5, y: p.y + 1.1, z: p.z + Math.cos(p.a) * 0.5, vx: Math.sin(p.a) * 26, vy: 1.5, vz: Math.cos(p.a) * 26, tg: tg, t: 1.4 }); sfx.play('shoot'); }
      p.corkT = Math.max(0, (p.corkT || 0) - dt); }
    if (who === 'bigwad' && !inWaterNow) { // the spanner; and Mosh Pit: running into foes smashes them
      if (KIT.pressed('b') && !SPAN.length) { KIT.consume && KIT.consume('b'); SPAN.push({ x: p.x, y: p.y + 1.1, z: p.z, dx: Math.sin(p.a), dz: Math.cos(p.a), d: 0, out: 1, hit: [], t: 0 }); sfx.play('shoot'); }
      if (Math.hypot(p.vx, p.vz) > 3 && !(p.atkT > 0)) { LV.foes.forEach(function (e) { if (!e.dead && Math.hypot(e.x - p.x, e.z - p.z) < 1.5 && Math.abs(e.y - p.y) < 1.6) { killFoe(e); KIT.shake(3); } }); } }
    var r = sp.apply(this, arguments);
    if (p.ground) { p.dj = 0; p.fizz = 0; }
    if (who === 'jizzelle' && p.rings > r0) { p.gl259 = (p.gl259 || 0) + (p.rings - r0) * 0.25; while (p.gl259 >= 1) { p.gl259 -= 1; p.rings++; } }
    return r; };
  // a hit with Mosh Pit keeps half; Dribbles is never given Cumhead's Second Wind while he borrows his moves
  var hu = hurt; hurt = function (fall) { var p = P; if (p && p.real === 'dribbles') { p.who = 'dribbles'; try { return hu.apply(this, arguments); } finally { p.who = 'cumhead'; } }
    if (p && p.who === 'bigwad' && !fall && !(p.inv > 0) && !p.shield && p.rings > 0) { var keep = Math.floor(p.rings / 2); hu.apply(this, arguments); p.rings += keep; return; }
    return hu.apply(this, arguments); };
  // the corks and the spanner
  function stepProj(dt) { if (!P || !LV) return;
    CORKS.forEach(function (c) { c.t -= dt; if (c.tg && !c.tg.dead && !(c.tg.hp <= 0)) { var dx = c.tg.x - c.x, dy = c.tg.y + (c.tg.boss ? c.tg.r : 0.6) - c.y, dz = c.tg.z - c.z, d = Math.hypot(dx, dy, dz) || 1; c.vx += (dx / d * 28 - c.vx) * Math.min(1, dt * 8); c.vy += (dy / d * 28 - c.vy) * Math.min(1, dt * 8); c.vz += (dz / d * 28 - c.vz) * Math.min(1, dt * 8); } else c.vy -= 6 * dt;
      c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
      LV.foes.forEach(function (e) { if (!e.dead && c.t > 0 && Math.hypot(e.x - c.x, e.y + 0.6 - c.y, e.z - c.z) < 1.0) { killFoe(e); c.t = 0; } });
      if (c.t > 0 && BOSS && BOSS.hp > 0 && Math.hypot(BOSS.x - c.x, BOSS.z - c.z) < BOSS.r + 0.4 && c.y < BOSS.y + BOSS.h + 0.5) { hitBoss(); c.t = 0; }
      if (c.t <= 0) for (var i = 0; i < 8; i++) FX.push({ x: c.x, y: c.y, z: c.z, vx: (Math.random() - 0.5) * 5, vy: Math.random() * 4, vz: (Math.random() - 0.5) * 5, t: 0.5, c: [1, 0.95, 0.7] }); });
    CORKS = CORKS.filter(function (c) { return c.t > 0; });
    SPAN.forEach(function (s) { s.t += dt; if (s.out) { s.d += 22 * dt; s.x += s.dx * 22 * dt; s.z += s.dz * 22 * dt; if (s.d > 13) s.out = 0; } else { var dx = P.x - s.x, dy = P.y + 1.1 - s.y, dz = P.z - s.z, d = Math.hypot(dx, dy, dz) || 1; s.x += dx / d * 24 * dt; s.y += dy / d * 24 * dt; s.z += dz / d * 24 * dt; if (d < 1) s.done = 1; }
      if (s.t > 3) s.done = 1;
      LV.foes.forEach(function (e) { if (!e.dead && Math.hypot(e.x - s.x, e.y + 0.6 - s.y, e.z - s.z) < 1.4) killFoe(e); });
      if (BOSS && BOSS.hp > 0 && s.hit.indexOf(s.out ? 'o' : 'b') < 0 && Math.hypot(BOSS.x - s.x, BOSS.z - s.z) < BOSS.r + 0.6 && s.y < BOSS.y + BOSS.h + 0.5) { s.hit.push(s.out ? 'o' : 'b'); hitBoss(); }
      if (Math.random() < 0.5) FX.push({ x: s.x, y: s.y, z: s.z, vx: 0, vy: 0.5, vz: 0, t: 0.3, c: [0.4, 1, 0.5] }); });
    SPAN = SPAN.filter(function (s) { return !s.done; }); }
  var up = update; update = function (dt) { up(dt); if (G.mode === 'play' && P) stepProj(dt); else { CORKS = []; SPAN = []; } };
  // Guest List: she starts each stage with 10
  var sr = startRun; startRun = function (o) { var r = sr.apply(this, arguments); CORKS = []; SPAN = []; if (P && P.who === 'jizzelle' && o && (o.stage || o.boss)) P.rings = 10; return r; };
  // her bottles' names when she finds them
  var up2 = update; update = function (dt) { up2(dt); if (P && P.who === 'jizzelle' && G.banner && INGR.indexOf(G.banner.s.replace(/!$/, '')) >= 0) G.banner.s = BOTTLES[INGR.indexOf(G.banner.s.replace(/!$/, ''))] + '!'; };

  /* ---- drawing the corks and the spanner ---- */
  var CM = null, SM = null; function corkM() { if (CM) return CM; var m = M(); tub(m, [0, 0, -0.1], [0, 0, 0.1], 0.07, 0.085, '#c8a070', 10, { cap: 1, cap0: 1 }); tub(m, [0, 0, 0.1], [0, 0, 0.13], 0.09, 0.09, '#d8b050', 10, { cap: 1 }); return (CM = m.upload()); }
  function spanM() { if (SM) return SM; var m = M(); tub(m, [-0.45, 0, 0], [0.45, 0, 0], 0.05, 0.05, '#9affb0', 6); [-1, 1].forEach(function (s) { tub(m, [s * 0.45, 0, 0], [s * 0.6, 0, 0.12], 0.06, 0.05, '#9affb0', 6); tub(m, [s * 0.45, 0, 0], [s * 0.6, 0, -0.12], 0.06, 0.05, '#9affb0', 6); }); return (SM = m.upload()); }
  var dr = draw; draw = function () { dr(); if (G.mode !== 'play' || !R3.ok) return; var t = G.t || 0;
    CORKS.forEach(function (c) { R3.draw(corkM(), ATT, { m: R3.model(c.x, c.y, c.z, Math.atan2(c.vx, c.vz), 0, 0, 1.6) }); });
    SPAN.forEach(function (s) { R3.draw(spanM(), ATT, { m: R3.model(s.x, s.y, s.z, t * 18, 0, 0, 1.6), lit: false }); }); };

  /* ---- they are about town when it is someone else's story ---- */
  var bh = buildHub; buildHub = function (h) { var L = bh.apply(this, arguments); var me = STORY === 'super' ? 'cumhead' : (STORY || SV.walker || 'cumhead');
    if (h === 'city') { if (me !== 'jizzelle') npc(L, 'jizzelle', -8.5, 12, Math.PI / 2, 'JIZZELLE', "You're on the list, darling. Don't make me take you off it."); if (me !== 'bigwad') npc(L, 'bigwad', 8.5, 6, -Math.PI / 2, 'BIG WAD', 'Touch the bikes and I touch you. Fair?'); }
    if (h === 'park' && me !== 'dribbles') npc(L, 'dribbles', -3.5, -12, 0, 'DRIBBLES', 'Cuz! I put underglow on my shoes. Watch me go!');
    return L; };

  /* ---- how to play ---- */
  var hm = helpMenu; helpMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km; if (o && o.html) o.html += '<p><b>Jizzelle</b>: A in the air is a second jump; hold A after it and the bottle sprays and lifts her. B pops a champagne cork at the nearest foe ahead. She hunts three bottles with the radar.</p><p><b>Big Wad</b>: B throws Nattyboro\'s spanner, which spins out through everything and comes back. Run into foes to smash them.</p><p><b>Dribbles</b>: like Cumhead (homing attack, spin dash), with a third jump, and his green exhaust burns anything behind him at speed.</p>'; return km.apply(this, arguments); }; try { return hm.apply(this, arguments); } finally { KIT.menu = km; } };
  /* ---- the Cumship cutscene on the Isles: the ship only existed in the city hub, so the camera had nothing to look at ---- */
  var ss = showSay; showSay = function (ev, done) { var r = ss.apply(this, arguments); if (ev && ev.fx === 'ship' && LV && !LV.ship) LV.ship = { x: -40, y: 16, z: 0 }; return r; };
})();
