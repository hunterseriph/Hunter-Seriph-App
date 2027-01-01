/* ---------- nights/legacy2.js: LOAD LEGACY FOR TWO (update 339) ----------
   His words: "load legacy 2 player would be good yes".
   Two heirs in the one castle. You both walk the town, spend your own bank, pay TB and go in; whoever goes in second comes in beside the
   first. The same castle for both, because it is built from the same number. Whoever was in a room first runs what lives in it and the other
   one is told; everybody is hurt by what touches them on their own screen, and everybody has their own drops, chests and altars. A boss door
   takes both of you in. If an heir falls the next one can come down after the one who is still going. Nothing here touches the run you have
   saved on your own. This is put inside his game by legacy.js, so every name in it that is not here is one of his. ---------- */
(function () {
  var N = window.N322;
  N.LLCO = function () {
    (function () {
      var CO = null, IN = [], MP = null, PX = null, RX = null, T0 = function () { return performance.now(); };
      function wrap(f, g) { return function () { return CO ? g.apply(this, [f].concat([].slice.call(arguments))) : f.apply(this, arguments); }; }
      function r2(v) { return Math.round(v * 100) / 100; } function copy(o) { var q = {}; for (var k in o || {}) q[k] = o[k]; return q; }
      /* the plain part of a thing: what can be sent */
      function prim(o) { var q = {}, k, v; for (k in o) { if (k.charAt(0) === '_' || k === 'uid') continue; v = o[k]; if (typeof v === 'number') { if (isFinite(v)) q[k] = r2(v); } else if (typeof v === 'string' || typeof v === 'boolean') q[k] = v; else if (v === null) q[k] = null; } return q; }
      function ev(q) { CO.q.push(q); } function nm() { return String(CO.name).toUpperCase(); }

      /* ================= where we both are, and who runs the room ================= */
      function place() { if (G.mode === 'town') return TOWN && TOWN.inside ? 'club' : 'town'; if (G.mode !== 'play' || !L || !CO.cs || !RUN) return ''; return CO.cs.n + ':' + (L.arena ? 'A' + G.retKey + '/' + L.arena : G.roomKey); }
      function live() { return !!(CO.h.on && CO.h.pl && T0() - CO.pAt < 5000); }
      function here() { return live() && CO.h.pl === CO.pl && !!CO.pr; }
      function own() { return !here() || CO.st < CO.h.st || CO.st === CO.h.st && CO.lead; }
      function down() { return live() && CO.h.m === 'play' && !!CO.cs && CO.h.n === CO.cs.n; } /* the other one is in the castle with us */
      function arrive(after) { CO.pl = place(); CO.st = Math.max(CO.st, CO.h.st || 0, after || 0) + 1; CO.full = 1; CO.lk0 = G.lock; CO.ps = []; CO.pb = []; CO.gone = {}; CO.wn = 0; CO.hit = {}; CO.lkd = 0; ev(['in', CO.pl, CO.st]); }
      function empty() { enemies = []; eshots = []; waves = []; CASFX = []; LAIRFX = []; MOONFX = []; if (L) L.yarns = []; }

      /* ================= the castle we share ================= */
      function making(c) { CO.cs = { n: ++CO.n, seed: Math.floor(Math.random() * 999999999), castle: c || 'cum', B: copy(META.bosses), ng: META.ng, bw: META.blumWins || 0, sw: META.superWins || 0 }; CO.rk = {}; ev(['cas', CO.cs]); }
      function mine() { var b = copy(CO.mine.b), k; for (k in CO.won) b[k] = 1; return b; }
      function lay() { if (CO.lead || CO.mine) return; CO.mine = { b: META.bosses, ng: META.ng }; CO.won = {}; META.bosses = copy(CO.cs.B); META.ng = CO.cs.ng; }
      function unlay() { if (!CO.mine) return; META.bosses = mine(); META.ng = CO.mine.ng; CO.mine = null; saveMeta(); }
      saveMeta = wrap(saveMeta, function (f) { if (!CO.mine) return f(); var b = META.bosses, g = META.ng; META.bosses = mine(); META.ng = CO.mine.ng; try { f(); } finally { META.bosses = b; META.ng = g; } });
      saveRun = wrap(saveRun, function () {}); clearRun = wrap(clearRun, function () {}); readRun = wrap(readRun, function () { return null; });
      tollStep = wrap(tollStep, function (f, dt) { var q = G.pillFade; if (q && q.t - dt <= 0 && !CO.cs) { if (CO.lead) making(q.castle); else { q.ask = (q.ask || 0) - dt; if (q.ask <= 0) { q.ask = 1.5; ev(['ask', q.castle]); } return true; } } return f(dt); });
      startRun = wrap(startRun, function (f, cls) {
        var cs = CO.cs, MR = Math.random, co = castleOpen, h = CO.h, k; lay(); castleOpen = function () { return true; }; Math.random = function () { Math.random = MR; return (cs.seed + 0.5) / 1e9; };
        try { f(cls, cs.castle); } finally { Math.random = MR; castleOpen = co; }
        for (k in CO.rk) { var q = rsOf(k), i; for (i in CO.rk[k]) q.k[i] = 1; }
        if (down() && !h.ar && WORLD.rooms[h.pl.split(':')[1]] && CO.pr) { var b = [G.banner, G.bannerTxt, G.bannerSub]; beside(); G.banner = b[0]; G.bannerTxt = b[1]; G.bannerSub = b[2]; } else { enterRoom(WORLD.start, null); }
      });
      /* next to them, not in them */
      function aside() { [-26, 26, -14, 14].some(function (d) { var x = P.x + d; if (x < 14 || x > L.w * T - 14 || boxSolid(x - P.w / 2, P.y - P.h, x + P.w / 2, P.y - 1) || !G.lock && G.mode === 'play' && !solidT(tileAt(x, P.y + 2)) && solidT(tileAt(P.x, P.y + 2))) return false; P.x = x; camSnap2(); return true; }); } function camSnap2() { if (G.mode === 'play') camSnap(); }
      function beside() { var h = CO.h; if (h.lr && !RUN.lair) RUN.lair = { seals: {} }; if (h.lr && h.ls) String(h.ls).split(',').forEach(function (s) { if (s) RUN.lair.seals[s] = 1; }); G.fade = 0.4; enterRoom(h.pl.split(':')[1], null, { x: CO.pr.x, y: CO.pr.y }); aside(); P.inv = Math.max(P.inv || 0, 1.5); poof(P.x, P.y - 16, 18, ['#ff2630', '#f1e7d0', '#ffe36a']); }
      runOver = wrap(runOver, function (f, win) { f(win); unlay(); ev(['fell', win ? 1 : 0]); });
      goTown = wrap(goTown, function (f, a) { unlay(); return f(a); });
      openToll = wrap(openToll, function (f) { if (down() && CO.h.ar) { sfx.lock(); toast(nm() + ' IS IN A FIGHT. TB OPENS THE GATE WHEN IT IS OVER.'); return; } f(); if (down() && MENU) el('menuNote').textContent = CO.name + ' is already down there. You come in beside them.'; });
      startEndless = wrap(startEndless, function () { sfx.no(); toast('THE ENDLESS DOOR TAKES ONE HEIR AT A TIME.'); });
      openEndlessMenu = wrap(openEndlessMenu, function () { sfx.no(); toast('THE ENDLESS DOOR TAKES ONE HEIR AT A TIME.'); });
      /* only Hunter Seriph is Cumhead, and two of you are never the same heir */
      openHeirs = wrap(openHeirs, function (f) { var o = CLASSORDER, r = META.runs, l = META.last, t = live() && CO.h.c; CLASSORDER = o.filter(function (c) { return (c !== 'cumhead' || CO.cum) && c !== t; }); if (!r && !CO.cum) { META.runs = 1; META.last = META.last || 'cumhead'; } try { f(); } finally { CLASSORDER = o; META.runs = r; META.last = l; } });
      openMenu = wrap(openMenu, function (f, o) { if (o.title === 'Paused' && G.mode === 'play' && RUN) {
          o.rows.forEach(function (r) { if (/CUM CITY/.test(r.name)) { r.name = 'GO BACK TO CUM CITY'; r.sub = 'This heir stays down there. What you carry goes in the bank.'; r.fn = function () { bankRun(); saveMeta(); unlay(); closeMenu(); toTitle(); }; } });
          if (down() && !here() && CO.pr) o.rows.splice(1, 0, CO.h.ar || G.lock || L.arena ? { icon: 'scrollWarp', name: 'GO TO ' + nm(), sub: 'Not while there is a fight on', cls: 'off' } : { icon: 'scrollWarp', name: 'GO TO ' + nm(), sub: 'Straight to the room they are in', fn: function () { closeMenu(); if (down() && !CO.h.ar && !G.lock && !L.arena && CO.pr && P.state !== 'dead') { sfx.magic(); beside(); } } }); }
        return f(o); });

      /* ================= rooms and boss doors ================= */
      enterRoom = wrap(enterRoom, function (f, k, from, at) { if (!RUN || !CO.cs) return f(k, from, at); var m = WORLD.rooms[k], pl = CO.cs.n + ':' + key2(m.cx, m.cy), h = CO.h, lk = live() && h.pl === pl && h.lk; if (lk && CO.pr) at = { x: CO.pr.x, y: CO.pr.y }; f(k, from, at); arrive(); if (!own()) { empty(); bosses = []; if (lk) { aside(); G.lock = true; lockExits(true); G.layer = null; CO.lk0 = true; } } });
      enterArena = wrap(enterArena, function (f, id, lair) { var rx = CO.arx; CO.cn = 0; if (lair && !RUN.lair) RUN.lair = { seals: {} }; f(id, lair); G.superDue = id === 'blum' && CO.cs.bw >= 5; tagB(); arrive(rx && rx[4]); if (rx) { empty(); CO.arx = null; P.x += 26; } else if (down()) ev(['ar', id, lair ? 1 : 0, G.retKey, CO.st, CO.cs.n]); });
      mkBoss = wrap(mkBoss, function (f, id, x, y, m) { var b = f(id, x, y, m); if (down()) b.hp = b.mhp = Math.round(b.mhp * 1.7); return b; });
      function tagB() { bosses.forEach(function (b) { if (!b.uid || typeof b.uid === 'number') b.uid = b.id === 'cowpig' ? 'bro' : 'B' + b.id + (b.slot || 0); b._n = 1; }); }
      brother = wrap(brother, function (f) { f(); tagB(); if (here() && own() && !RX) ev(['bro', CO.pl]); });
      function bro2(x, y) { var c = mkBoss('pig', x, y, 0.4); c.id = 'cowpig'; c.d = { name: 'Cowboy Brother', sp: 'f_cowpig_', sc: 1, w: 30, h: 50 }; c.w = 30; c.h = 50; return c; }
      bossDown = wrap(bossDown, function (f, b) { var p = P; if (MP) P = MP; var s9 = META.superWins; if (b.id === 'blum2' && CO.cs) META.superWins = CO.cs.sw; try { f(b); tagB(); if (b.id === 'blum2' && CO.cs) { CO.cs.sw = META.superWins; META.superWins = (s9 || 0) + 1; saveMeta(); } } finally { if (MP) P = p; } if (CO.cs && RUN) { var a = BOSSDEF[b.id === 'cowpig' ? 'pig' : b.id]; if (a && a.area && META.bosses[a.area]) CO.won[a.area] = 1; CO.cs.B = copy(META.bosses); } });
      /* a scene in a fight holds both of you, and ends for both of you */
      cutPlay = wrap(cutPlay, function (f, o) { f(o); CO.cn++; CUT.cn9 = CO.cn; });
      cutStep = wrap(cutStep, function (f, dt) { var c = CUT, r = f(dt); if (c && CUT !== c && L.arena && !c.rx9 && here()) ev(['ce', CO.pl, c.cn9]); return r; });

      /* ================= what hurts who ================= */
      hurtP = wrap(hurtP, function (f, d, x, by) { if (P === PX) { if (by === CO.bn || P.dumb) return; ev(['hurt', CO.pl, r2(d), r2(x), by]); return; } return f(d, x, by); });
      stompBounce = wrap(stompBounce, function (f) { if (P === PX) return; return f(); });
      hurtE = wrap(hurtE, function (f, e, d, src) {
        if (!e || !e.alive) return; if (RX) { if (e === RX) f(e, d, src); return; }
        if (G.mode === 'play' && !own()) { var hp = e.hp, s0 = e.stun || 0, b0 = e.burn || 0; e.hp = 1e9; f(e, d, src); var dm = 1e9 - e.hp; e.hp = Math.max(1, hp - dm); e._l = T0(); var h = CO.hit[e.uid] = CO.hit[e.uid] || [0, 0, 0]; h[0] += dm; if (e.stun > s0) h[1] = e.stun; if (e.burn > b0) h[2] = e.burn; return; }
        var p = P; if (MP) P = MP; try { f(e, d, src); } finally { if (MP) P = p; }
        if (!e.alive) fell(e); });
      function fell(e) { if (!e.boss && e.idx !== undefined && e.idx !== null && (typeof e.idx === 'string' || e.idx >= 0) && CO.cs) { (CO.rk[G.roomKey] = CO.rk[G.roomKey] || {})[e.idx] = 1; ev(['k', CO.cs.n, G.roomKey, e.idx]); } if (here() && own()) ev(['dead', CO.pl, e.uid, e.boss ? e.id : e.k, r2(e.x), r2(e.y), e.boss ? 1 : 0, e.idx === undefined ? null : e.idx, e.mini ? 1 : 0, e.swarm || 0]); }
      /* the other one hit something I am running */
      function netHit(u, h, po) { var e = find(u); if (!e || !e.alive) return; e.hp -= h[0]; e.flash = 0.15; if (h[1]) e.stun = Math.max(e.stun || 0, h[1]); if (h[2]) e.burn = Math.max(e.burn || 0, h[2]); if (po) e.poison = Math.max(e.poison || 0, po); if (e.hp <= 0) { e.hp = 0.5; var n = pops.length; hurtE(e, 1, 'burn'); if (pops.length > n) pops.splice(n, 1); } }
      function find(u) { var i; for (i = 0; i < enemies.length; i++) if (enemies[i].uid === u) return enemies[i]; for (i = 0; i < bosses.length; i++) if (bosses[i].uid === u) return bosses[i]; return null; }
      /* my own feet and my own skin against the ones I do not run, or that are after the other one */
      function touch(A) { A.forEach(function (e) { if (!e.alive || e.ghost || e.safe > 0 || P.state === 'dead' || G.mode !== 'play') return;
        if (e.ballX !== undefined && e.ballX !== null && e.swing > 0 && Math.hypot(P.x - e.ballX, P.y - P.h / 2 - e.ballY) < 13) hurtP(e.dmg, e.ballX, 'a ball and chain');
        if (!ov(P.x - P.w / 2, P.y - P.h, P.x + P.w / 2, P.y, e.x - e.w / 2, e.y - e.h, e.x + e.w / 2, e.y)) return; if (e.d.burst) { hurtE(e, 999, 'pop'); return; }
        var f0 = P.y - P.vy / 60, top = e.y - e.h, rc = G.t - (P.stompT || -9) < 0.15;
        if (P.state === 'normal' && (P.vy > 0 && f0 <= top + 12 || rc && P.y <= e.y - e.h * 0.4)) { stompBounce(); hurtE(e, ST.dmg * (RUN.cls === 'cumhead' ? 2 : 1.5) * (ST.stompMul || 1), 'stomp'); }
        else if (P.ooze > 0) { if (!e.oozeHit || G.t - e.oozeHit > 0.5) { e.oozeHit = G.t; hurtE(e, ST.dmg * 0.6, 'ooze'); } } else if (rc || !hitFoe(e)) return;
        else { if (ST.thorns && P.inv <= 0 && G.t - (e.thornT || -9) > 1) { e.thornT = G.t; hurtE(e, ST.dmg * 0.8 * ST.thorns, 'thorns'); } hurtP(e.dmg, e.x, 'a ' + e.d.name.toLowerCase()); } }); }
      function touchB() { bosses.slice().forEach(function (b) { if (!b.alive || b.hidden || b.st === 'intro' || P.state === 'dead' || G.mode !== 'play') return; if (!ov(P.x - P.w / 2, P.y - P.h, P.x + P.w / 2, P.y, b.x - b.w / 2 + 4, b.y - b.h + 4, b.x + b.w / 2 - 4, b.y)) return;
        if (P.vy > 30 && P.y - 8 < b.y - b.h + 12 && P.state === 'normal') { stompBounce(); if (!b.stompM || G.t - b.stompM > 0.5) { b.stompM = G.t; hurtE(b, ST.dmg * 1.3, 'stomp'); } } else if (P.ooze > 0) { if (!b.oozeM || G.t - b.oozeM > 0.5) { b.oozeM = G.t; hurtE(b, ST.dmg * 0.6, 'ooze'); } } else if (hitP(b.x - b.w / 2 + b.w * 0.15, b.y - b.h + b.h * 0.12, b.x + b.w / 2 - b.w * 0.15, b.y)) hurtP(b.dmg, b.x, b.d.name); }); }

      /* ================= the ones who live here ================= */
      function asThem(dumb, fn) { var q = copy(CO.pr); q.hp = ST.mhp; q.inv = 0; q.ooze = 0; q.vy = 0; q.dumb = dumb; q.state = dumb ? 'dead' : 'normal'; MP = P; PX = P = q; try { fn(); } finally { P = MP; MP = null; PX = null; } }
      updateEnemies = wrap(updateEnemies, function (f, dt) {
        if (!own()) { drift(enemies, dt); enemies = enemies.filter(function (e) { return e.alive; }); touch(enemies); return; }
        if (!here() || CO.pr.state === 'dead') return f(dt);
        var A = [], B = [], me = P.state !== 'dead'; enemies.forEach(function (e) { var a = Math.hypot(P.x - e.x, P.y - e.y), b = Math.hypot(CO.pr.x - e.x, CO.pr.y - e.y); if (e._tg === undefined || (e._tt = (e._tt || 0) - dt) <= 0) { e._tt = 0.7; e._tg = !me || b < a * (e._tg ? 1.25 : 0.8) ? 1 : 0; } (e._tg ? B : A).push(e); });
        enemies = A; f(dt); A = enemies; enemies = B; asThem(1, function () { f(dt); }); B = enemies; enemies = A.concat(B); touch(B); });
      updateBosses = wrap(updateBosses, function (f, dt) {
        if (!own()) { if (G.winT > 0) { G.winT -= dt; if (G.winT <= 0) { finishLegacy(G.winKind); return; } } drift(bosses, dt); bosses.forEach(function (b) { if (!b.alive) return; var ph = b.hp < b.mhp * 0.5 ? 2 : 1; if (ph !== (b._ph || 1)) { b._ph = ph; if (b.id !== 'demon') { G.banner = 1.4; G.bannerTxt = 'ENRAGED'; G.bannerSub = ''; sfx.roar(); } } }); touchB(); return; }
        if (!here() || CO.pr.state === 'dead' || !bosses.length) return f(dt);
        CO.bt -= dt; if (CO.bt <= 0) { CO.bt = 3.5 + Math.random() * 2.5; CO.bg = CO.bg ? 0 : 1; } if (P.state === 'dead') CO.bg = 1; if (!CO.bg) return f(dt);
        var b0 = bosses.filter(function (b) { return b.alive; })[0]; CO.bn = b0 && b0.d.name; asThem(0, function () { f(dt); }); CO.bn = null; touchB(); });
      /* told where they are ten or twenty times a second, and moving in between */
      function drift(A, dt) { A.forEach(function (e) { if (!e.alive) return; if (e.t !== undefined) e.t += dt; if (e.flash > 0) e.flash -= dt; if (e.fade > 0) e.fade -= dt; if (e.safe > 0) e.safe -= dt; if (e.stun > 0) e.stun -= dt; if (e._x === undefined) return; if (!(e.stun > 0)) { e._x += (e._vx || 0) * dt; if (Math.abs(e._vy || 0) > 1 && (e.boss ? e.fly : isFlyer(e.d))) e._y += e._vy * dt; } var dx = e._x - e.x, dy = e._y - e.y, k = Math.min(1, dt * 16); if (Math.abs(dx) + Math.abs(dy) > 90) k = 1; e.x += dx * k; e.y += dy * k; if (e._miss && T0() - e._miss > 500) e.alive = false; }); }

      /* ================= things in the air, and things the room does ================= */
      var HZ = [[function () { return eshots; }, function (v) { eshots = v; }], [function () { return waves; }, function (v) { waves = v; }], [function () { return CASFX; }, function (v) { CASFX = v; }], [function () { return LAIRFX; }, function (v) { LAIRFX = v; }], [function () { return MOONFX; }, function (v) { MOONFX = v; }], [function () { return L && L.yarns || []; }, function (v) { if (L) L.yarns = v; }]];
      function shooters() { var o = own(), h = here(), nw = []; HZ.forEach(function (z, i) { var A = z[0](); if (!A.length) return; if (!o) { if (A.some(function (q) { return !q._n; })) z[1](A.filter(function (q) { return q._n; })); } else A.forEach(function (q) { if (q._n) return; q._n = 1; if (h) nw.push([i, prim(q)]); }); });
        var s = G.kbSweep; if (s && !s._n) { if (o) { s._n = 1; if (h) nw.push([9, prim(s)]); } else G.kbSweep = null; } if (nw.length) ev(['hz', CO.pl, nw]); }
      updateRoomThings = wrap(updateRoomThings, function (f, dt) { if (own()) return f(dt); var m = G.rm, t = m && m.type; G.chal = null;
        if (t === 'challenge' && !L.arena) { var rs = rsOf(G.roomKey), g = L.ents.filter(function (e) { return e.k === 'trigger'; })[0]; if (!rs.done && !G.lock && g && P.x > g.x0 && P.x < g.x1 && P.state === 'normal' && !(CO.chw > G.t)) { CO.chw = G.t + 1; ev(['chal', CO.pl]); } m.type = 'challenge9'; }
        try { f(dt); } finally { if (m) m.type = t; } });
      startAmbush = wrap(startAmbush, function (f, rs) { if (own()) return f(rs); rs.amb = 1; ev(['amb', CO.pl]); });
      function unlocked(amb) { var rs = rsOf(G.roomKey); G.lock = false; CO.lk0 = false; lockExits(false); G.layer = null; sfx.goal(); if (amb) { rs.ambDone = 1; grantPower(shuffle(POWERS.slice())[0].id); return; } rs.done = 1; G.banner = 1.8; G.bannerTxt = 'CHALLENGE CLEARED'; G.bannerSub = 'A CHEST APPEARS'; if (!L.ents.some(function (e) { return e.k === 'chest' && e.chal; })) L.ents.push({ k: 'chest', x: L.cx0 * T, y: 15 * T, big: 1, chal: 1, i: 'ch', open: false }); }
      var ENT = { chand: 1, saw: 1, goo: 1, walleye: 1, rod: 1, vine: 1, vent: 1, coffin: 1 };
      function world(dt) { updateEnemies(dt); updateBosses(dt); if (G.mode !== 'play') return; moonFxStep(dt); lairFxStep(dt); updateShots(dt); updateDrops(dt); updateRoomThings(dt); updateFx(dt); }
      stepPlay = wrap(stepPlay, function (f, dt) { if (CUT && !L.arena) { RUN.t += dt; cutStep(dt); P.inv = Math.max(P.inv || 0, 0.25); world(dt); return; } return f(dt); });
      step = wrap(step, function (f, dt) { var i, A = IN; IN = []; for (i = 0; i < A.length; i++) try { take(A[i]); } catch (e) { console.error('legacy co', A[i] && A[i].t, e); }
        if (G.mode === 'play' && here() && !own()) CO.was = 1; else if (CO.was) { CO.was = 0; if (G.mode === 'play' && G.lock && !L.arena && CO.chal) G.chal = CO.chal; }
        f(dt); if (G.paused && G.mode === 'play' && RUN && L && P.state !== 'dead' && el('over').hidden) { P.inv = Math.max(P.inv || 0, 0.25); if (!(CUT && L.arena)) world(dt); }
        after(dt); });

      /* ================= what goes out ================= */
      function after(dt) { if (place() !== CO.pl) arrive(); CO.tk++; var h = CO.h, pr = CO.pr, hh = here(), i;
        if (pr && live()) { pr._x += pr.vx * dt; if (!pr.onGround) pr._y += pr.vy * dt; var dx = pr._x - pr.x, dy = pr._y - pr.y, k = Math.abs(dx) + Math.abs(dy) > 70 ? 1 : Math.min(1, dt * 18); pr.x += dx * k; pr.y += dy * k; if (pr.attackT > 0) pr.attackT -= dt; if (pr.hatch > 0) pr.hatch -= dt; if (pr.ooze > 0) pr.ooze -= dt; if (pr.inv > 0) pr.inv -= dt; }
        if (G.mode === 'play' && RUN && L) { shooters(); var o = own();
          if (!o) { if (bosses.some(function (b) { return !b._n; })) { tagB(); var sn = {}; bosses = bosses.filter(function (b) { if (sn[b.uid]) return false; sn[b.uid] = 1; return true; }); } enemies.forEach(function (e) { if (!e._n) { ev(['add', CO.pl, e.k, r2(e.x), r2(e.y), e.idx === undefined ? null : e.idx, e.safe || 0]); } }); enemies = enemies.filter(function (e) { return e._n; }); var any = 0, out = {}; for (i in CO.hit) { var e9 = find(i); out[i] = CO.hit[i].map(r2).concat([e9 && e9.poison || 0]); if (e9) e9.poison = 0; any = 1; } if (any) { ev(['hit', CO.pl, out]); CO.hit = {}; } }
          else { enemies.forEach(function (e) { if (!e._n) e._n = 1; if (!e.uid || typeof e.uid === 'number') e.uid = CO.id + (++CO.un); }); tagB(); if (!L.arena && G.lock !== CO.lk0) { if (hh) ev(G.lock ? ['lck', CO.pl, G.chal && G.chal.amb ? 1 : 0] : ['clr', CO.pl, CO.lka]); CO.lka = G.chal && G.chal.amb ? 1 : 0; CO.lk0 = G.lock; } }
          var ns = pshots.filter(function (s) { return !s._s; }); if (ns.length) { ns.forEach(function (s) { s._s = 1; }); if (hh) ev(['ps', CO.pl, ns.map(prim)]); }
          CO.ps = CO.ps.filter(function (s) { return fly(s, dt); }); CO.pb = CO.pb.filter(function (b) { return (b.t -= dt) > 0; }); }
        if (CO.tk % 3 === 0) { if (G.mode === 'play' && hh && own() && L) tellRoom(); CO.send({ t: 'p', s: CO.tk, p: me9() }, 1); }
        if (CO.q.length) { CO.send({ t: 'ev', q: CO.q }); CO.q = []; }
        /* nobody is left in it: the next heir gets a new castle */
        if (CO.lead && CO.cs && !G.pillFade && G.mode !== 'play' && !(h.on && h.m === 'play' && h.n === CO.cs.n) && !(h.on && h.pf)) { CO.idle = (CO.idle || 0) + dt; if (CO.idle > 1.2) { CO.idle = 0; CO.cs = null; ev(['cs0']); } } else CO.idle = 0; }
      function me9() { var c = G.mode === 'town' ? townHeir() : RUN && RUN.cls || townHeir(), q = { pl: CO.pl, st: CO.st, m: G.mode, n: CO.cs ? CO.cs.n : 0, c: c, hb: homBreed(), hs: homSt(), lk: G.lock && L && !L.arena ? 1 : 0, ar: L && L.arena ? 1 : 0, mn: G.paused ? 1 : 0, pf: G.pillFade ? 1 : 0, rn: G.rm && G.mode === 'play' ? AREAS[G.rm.area].name : '' }; if (RUN && RUN.lair) { q.lr = 1; q.ls = Object.keys(RUN.lair.seals).join(','); } if (P && P.x !== undefined) { q.x = r2(P.x); q.y = r2(P.y); q.vx = Math.round(P.vx || 0); q.vy = Math.round(P.vy || 0); q.f = P.face; q.g = P.onGround ? 1 : 0; q.z = P.state; q.a = r2(Math.max(0, P.attackT || 0)); q.i = r2(Math.max(0, P.inv || 0)); q.o = r2(Math.max(0, P.ooze || 0)); q.ha = r2(Math.max(0, P.hatch || P.thatch || 0)); q.hp = r2(clamp((P.hp || 0) / (ST.mhp || 100), 0, 1)); q.w = P.w; q.h = P.h; q.sm = ST.small ? 1 : 0; } return q; }
      function tellRoom() { var full = CO.full || ++CO.wf >= 9, E = [], m = { t: 'w', s: ++CO.ws, pl: CO.pl, lk: G.lock ? 1 : 0, ec: r2(G.eclipse || 0) }; CO.full = 0; if (full) CO.wf = 0;
        function one(e, k) { var q = prim(e), o = e._o, d = {}, i; if (full || !o) d = q; else { for (i in q) if (q[i] !== o[i]) d[i] = q[i]; } e._o = q; E.push([e.uid, k, e.boss ? 1 : 0, full || !o ? 1 : 0, d]); }
        enemies.forEach(function (e) { if (e.alive) one(e, e.k); }); bosses.forEach(function (b) { if (b.alive) one(b, b.id); }); m.E = E;
        if (full && !L.arena) { m.X = {}; L.ents.forEach(function (e, i) { if (ENT[e.k]) m.X[i] = prim(e); }); if (G.chal) m.ch = prim(G.chal); }
        CO.send(m, 1); }

      /* ================= what comes in ================= */
      function take(m) { if (m.t === 'p') { if (m.s < CO.ps9 && CO.ps9 - m.s < 600) return; CO.ps9 = m.s; var p = m.p, h = CO.h; CO.pAt = T0(); if (!h.on) { h.on = 1; CO.full = 1; } if (p.st < h.st) { h.m = h.m || p.m; return; } var fresh = p.pl !== h.pl; ['pl', 'st', 'm', 'n', 'c', 'hb', 'hs', 'lk', 'ar', 'mn', 'pf', 'rn', 'lr', 'ls', 'hp', 'sm'].forEach(function (k) { h[k] = p[k]; }); if (p.x === undefined) { CO.pr = null; return; }
          var q = CO.pr; if (!q || fresh) { q = CO.pr = q || {}; q.x = q._x = p.x; q.y = q._y = p.y; } if (fresh) CO.full = 1; q._x = p.x; q._y = p.y; q.vx = p.vx; q.vy = p.vy; q.face = p.f; q.onGround = !!p.g; q.state = p.z; q.attackT = p.a; q.inv = p.mn ? 0 : p.i; q.ooze = p.o; q.hatch = p.ha; q.w = p.w || 12; q.h = p.h || 36; return; }
        if (m.t === 'w') { if (m.pl !== CO.pl || own() || m.s < CO.wn) return; CO.wn = m.s; CO.wAt = T0(); var seen = {}; G.eclipse = m.ec; if (m.ch !== undefined) CO.chal = m.ch; else if (m.X) CO.chal = null;
          m.E.forEach(function (q) { var u = q[0], d = q[4], e; if (CO.gone[u]) return; seen[u] = 1; e = find(u); if (!e) { if (!q[3]) return; e = q[2] ? (q[1] === 'cowpig' ? bro2(d.x, d.y) : mkBoss(q[1], d.x, d.y)) : mkEnemy(q[1], d.x, d.y, d.idx, d.mini); e.uid = u; e._n = 1; e.x = d.x; e.y = d.y; (q[2] ? bosses : enemies).push(e); } e._miss = 0;
            for (var k in d) { if (k === 'x') e._x = d.x; else if (k === 'y') e._y = d.y; else if (k === 'vx') { e._vx = d.vx; e.vx = d.vx; } else if (k === 'vy') { e._vy = d.vy; e.vy = d.vy; } else if (k === 'hp') { if (!(e._l && T0() - e._l < 350)) e.hp = d.hp; } else if (k === 'flash') e.flash = Math.max(e.flash || 0, d.flash); else if (k !== 'oozeHit' && k !== 'thornT' && k !== 'k' && k !== 'id') e[k] = d[k]; } if (e._x === undefined) { e._x = e.x; e._y = e.y; } });
          enemies.concat(bosses).forEach(function (e) { if (!seen[e.uid] && e._n && !e._miss) e._miss = T0(); });
          if (m.X) for (var i in m.X) { var t = L.ents[i], x = m.X[i]; if (t && t.k === x.k) { if (t.k === 'coffin' && x.open) rsOf(G.roomKey).k['cf' + t.i] = 1; for (var k2 in x) if (k2 !== 'hit' && k2 !== 'hitP') t[k2] = x[k2]; } } return; }
        if (m.t === 'ev') m.q.forEach(function (q) { var f = ON[q[0]]; if (f) f(q); }); }
      function same(q) { return G.mode === 'play' && !!L && q[1] === CO.pl; }
      var ON = {
        'in': function (q) { var h = CO.h; h.pl = q[1]; h.st = q[2]; h.on = 1; CO.pAt = T0(); CO.full = 1; if (h.pl !== CO.pl) { h.lk = 0; } },
        ask: function (q) { if (!CO.lead) return; if (!CO.cs) making(q[1]); else ev(['cas', CO.cs]); },
        cas: function (q) { if (CO.lead) return; if (!CO.cs || CO.cs.n !== q[1].n) { CO.cs = q[1]; CO.n = q[1].n; CO.rk = {}; } }, cs0: function () { if (!CO.lead && G.mode !== 'play') CO.cs = null; },
        k: function (q) { if (!CO.cs || q[1] !== CO.cs.n) return; (CO.rk[q[2]] = CO.rk[q[2]] || {})[q[3]] = 1; if (RUN && G.mode === 'play') rsOf(q[2]).k[q[3]] = 1; },
        ar: function (q) { if (G.mode !== 'play' || !RUN || !CO.cs || q[5] !== CO.cs.n || P.state === 'dead' || L.arena) return; if (menuOpen()) closeMenu(); CUT = null; if (G.roomKey !== q[3]) { var k = G.fade; enterRoom(q[3], null, null); } CO.arx = q; G.fade = 0.5; sfx.door(); toast(nm() + ' OPENED THE DOOR. IN YOU BOTH GO.'); enterArena(q[1], !!q[2]); CO.h.pl = CO.pl; CO.h.st = q[4]; },
        ce: function (q) { if (!same(q) || !CUT || CUT.cn9 !== q[2]) return; CUT.rx9 = 1; CUT.out = 0.01; }, bro: function (q) { if (!same(q) || G.broSpawned) return; G.broSpawned = 1; brother(); },
        hurt: function (q) { if (same(q)) hurtP(q[2], q[3], q[4]); }, hit: function (q) { if (!same(q) || !own()) return; for (var u in q[2]) netHit(u, q[2][u], q[2][u][3]); },
        add: function (q) { if (!same(q) || !own()) return; if (q[5] !== null && enemies.some(function (e) { return e.idx === q[5]; })) return; var e = mkEnemy(q[2], q[3], q[4], q[5] === null ? -1 : q[5]); e.safe = q[6]; enemies.push(e); },
        chal: function (q) { if (!same(q) || !own() || G.chal || rsOf(G.roomKey).done) return; G.chal = { wave: 0, wait: 0.8 }; G.lock = true; G.layer = null; sfx.lock(); G.banner = 1.8; G.bannerTxt = 'CHALLENGE'; G.bannerSub = 'SURVIVE THREE WAVES'; lockExits(true); },
        amb: function (q) { if (same(q) && own() && !G.chal) startAmbush(rsOf(G.roomKey)); },
        lck: function (q) { if (!same(q) || own()) return; G.lock = true; CO.lk0 = true; lockExits(true); G.layer = null; sfx.lock(); G.shake = 6; if (q[2]) rsOf(G.roomKey).amb = 1; G.banner = 1.8; G.bannerTxt = q[2] ? 'AMBUSH' : 'CHALLENGE'; G.bannerSub = q[2] ? 'IT WAS A TRAP' : 'SURVIVE THREE WAVES'; },
        clr: function (q) { if (same(q) && !own() && G.lock) unlocked(q[2]); },
        hz: function (q) { if (!same(q) || own()) return; q[2].forEach(function (z) { var o = z[1]; o._n = 1; if (z[0] === 9) G.kbSweep = o; else { var A = HZ[z[0]][0](); A.push(o); HZ[z[0]][1](A); } }); },
        ps: function (q) { if (same(q)) CO.ps = CO.ps.concat(q[2]); },
        dead: function (q) { if (!same(q) || own()) return; var u = q[2], e = find(u); if (CO.gone[u]) return; CO.gone[u] = 1; if (!e) { e = q[6] ? (q[3] === 'cowpig' ? bro2(q[4], q[5]) : mkBoss(q[3], q[4], q[5])) : mkEnemy(q[3], q[4], q[5], q[7] === null ? -1 : q[7], !!q[8]); e.uid = u; e._n = 1; if (q[9]) e.swarm = q[9]; (q[6] ? bosses : enemies).push(e); } e.x = q[4]; e.y = q[5]; e.alive = true; e.hp = 0.5; var n = pops.length; RX = e; try { hurtE(e, 1, 'burn'); } finally { RX = null; } if (pops.length > n) pops.splice(n, 1); enemies = enemies.filter(function (o) { return o._n && o.alive; }); },
        fell: function (q) { if (!q[1]) { sfx.no(); toast(G.mode === 'play' ? nm() + "'S HEIR HAS FALLEN. THE NEXT ONE CAN COME DOWN TO YOU." : nm() + "'S HEIR HAS FALLEN."); } }
      };
      /* what the other one throws: only to look at, theirs does the hurting */
      function fly(s, dt) { s.life -= dt; if (s.life <= 0) return false; if (s.k === 'whip' || s.k === 'claw' || s.k === 'melee') return true; if (s.g) s.vy += s.g * dt; s.x += (s.vx || 0) * dt; s.y += (s.vy || 0) * dt; if (s.k === 'cat') { if (s.x < 8 || s.x > L.w * T - 8 || solidT(tileAt(s.x + Math.sign(s.vx) * 8, s.y - 6))) { s.pass = (s.pass || 0) + 1; s.vx = -s.vx; s.face = -s.face; if (s.pass >= 2) return false; } return true; }
        if (solidT(tileAt(s.x, s.y)) || s.y > L.h * T) { if (s.bounce > 0 && s.vy > 0) { s.bounce--; s.y = Math.floor(s.y / T) * T - 1; s.vy = -Math.abs(s.vy) * 0.55; return true; } if (s.k === 'bag') { var gy = Math.floor(s.y / T) * T, u = 0; for (; u < 3 && solidT(tileAt(s.x, gy - 1)); u++) gy -= T; CO.pb.push({ x: s.x, y: gy, t: 8 }); } poof(s.x, s.y, s.k === 'pie' ? 10 : 5, s.k === 'bag' ? ['#5a3010', '#ff7a1a', '#ffd23a'] : [s.col || '#f1e7d0', '#fff6d8']); return false; }
        if (!s.pierce && enemies.concat(bosses).some(function (e) { return e.alive && !e.ghost && !e.hidden && ov(s.x - 5, s.y - 5, s.x + 5, s.y + 5, e.x - e.w / 2, e.y - e.h, e.x + e.w / 2, e.y); })) { poof(s.x, s.y, 6, [s.col || '#f1e7d0', '#fff6d8']); return false; } return true; }

      /* ================= seeing each other ================= */
      var st0 = LL3.st; LL3.st = function () { var s = st0(); if (CO) { if (here()) { s.pshots = s.pshots.concat(CO.ps); s.pburns = s.pburns.concat(CO.pb); s.mate = { P: CO.pr, G: s.G, cls: CO.h.c, hom: CO.h.hb, homSt: CO.h.hs, ST: { small: CO.h.sm }, RUN: { card: '' } }; } } return s; };
      var sh0 = window.LLshots; window.LLshots = function (cx) { sh0(cx); if (!CO || !here()) return; var A = CO.ps.filter(function (s) { return s.k === 'whip' || s.k === 'claw' || s.k === 'melee'; }); if (!A.length) return; var p = P, q = pshots, e = eshots; P = copy(CO.pr); pshots = A; eshots = []; try { sh0(cx); } finally { P = p; pshots = q; eshots = e; } };
      var DIR = function () { var a = CO.h.pl.split(':')[1], k = a.charAt(0) === 'A' ? a.slice(1).split('/')[0] : a, m = WORLD && WORLD.rooms[k]; if (!m || !G.rm) return ''; var dx = m.cx - G.rm.cx, dy = m.cy - G.rm.cy; return (dy < 0 ? 'UP' : dy > 0 ? 'DOWN' : '') + (dx && dy ? ' AND ' : '') + (dx < 0 ? 'LEFT' : dx > 0 ? 'RIGHT' : ''); };
      drawHud = wrap(drawHud, function (f) { f(); var h = CO.h, q = CO.pr, pl = G.mode === 'play'; if (!live()) return; if (here() && q.state !== 'dead') { var x = Math.round(q.x - G.cam.x), y = Math.round(q.y - q.h - 12 - (pl ? G.cam.y || 0 : 0)); if (x > -20 && x < VW + 20) { text(nm() + (h.mn ? ' ...' : ''), clamp(x, 30, VW - 30), y, 'center', '#ffe36a', 6); if (pl) bar(clamp(x, 30, VW - 30) - 14, y + 2, 28, 2, h.hp, '#ff2630'); } else text(x < 0 ? '< ' + nm() : nm() + ' >', x < 0 ? 6 : VW - 6, VH / 2, x < 0 ? 'left' : 'right', '#ffe36a', 6); }
        var y0 = pl ? 58 : 44, t = pl ? down() ? here() ? '' : h.ar ? 'IN A FIGHT' : DIR() : 'IN TOWN' : h.m === 'play' ? 'IN THE CASTLE. THE GATE TAKES YOU TO THEM' : h.m === 'town' && !here() ? 'IN THE CLUBHOUSE' : ''; if (t) { text(nm(), 8, y0, 'left', '#ffe36a', 6); if (pl && down()) bar(8, y0 + 3, 50, 3, h.hp, '#ff2630'); text(t, 8, y0 + (pl && down() ? 14 : 9), 'left', '#a6968f', 5); } });
      drawMinimap = wrap(drawMinimap, function (f) { f(); if (!down() || !G.rm || Math.floor(G.t * 3) % 3 === 0) return; var a = CO.h.pl.split(':')[1], k = a.charAt(0) === 'A' ? a.slice(1).split('/')[0] : a, r = WORLD.rooms[k]; if (!r || r.area !== G.rm.area) return; var A = AREAS[r.area]; R(ctx, '#ffe36a', VW - A.w * 7 - 8 + (r.cx - A.ox) * 7 + 2, 6 + (r.cy - A.oy) * 5 + 1, 3, 3); });

      /* ================= on and off ================= */
      LL3.co = function (o) { CO = window.CO339 = { send: o.send, name: o.name, lead: !!o.lead, cum: !!o.cum, heir: o.heir, id: o.lead ? 'a' : 'b', n: 0, un: 0, cs: null, rk: {}, won: {}, mine: null, h: { on: 0, pl: null, st: 0, m: '' }, pr: null, pl: null, st: 0, q: [], hit: {}, ps: [], pb: [], gone: {}, tk: 0, ws: 0, wf: 0, wn: 0, ps9: 0, pAt: 0, bt: 4, bg: 0, cn: 0, full: 1 }; };
      LL3.rx = function (m) { if (CO) IN.push(m); };
      LL3.left = function () { if (!CO || !CO.h.on && CO.lead) return; CO.h.on = 0; CO.h.pl = null; CO.h.m = ''; CO.pr = null; CO.lead = true; toast(nm() + ' HAS GONE. IT IS ALL YOURS.'); };
      LL3.own = function () { return CO && CO.mine ? mine() : META.bosses; };
      var go0 = LL3.go; LL3.go = function () { if (!CO) return go0(); LL3.sinit(); setMenuMode(false); if (CO.heir && CLASSES[CO.heir]) { META.nextHeir = CO.heir; saveMeta(); goTown(!META.started); if (!CO.lead) P.x -= 34; } else openHeirs(); };
      window.__co = { own: own, here: here, place: place, down: down, step: function (d) { step(d); }, room: function (k) { enterRoom(k, null, null); }, arena: function (b, l) { enterArena(b, l); }, hurt: function (e, d, s) { hurtE(e, d, s); }, ouch: function (d, x, b) { hurtP(d, x, b); }, cut: function () { return !!CUT; }, air: function () { return [eshots.length, waves.length]; }, pause: function () { openPause(); } };
    })();
  };
})();
