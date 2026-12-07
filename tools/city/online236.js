/* ---------- update 236, Cum City Online (his asks):
   "there shouldn't be chapters online, so the world state should be based on the day of the week in real life, so Monday
   its normal state, Tuesday it should be the zombie apocalypse state, Wednesday normal state, Thursday it should be robot
   uprising state, Friday normal state, saturday blumheads plan state, sunday normal state. the missions you do are the
   missions you do in that specific world state. we need loads of new daily quests and weekly quests so its impossible to
   run out of missions to do."
   - THE WORLD FOLLOWS THE REAL WEEK. Online there are no chapters: the town is in the state for today's real day (on your
     phone's clock): Monday, Wednesday, Friday and Sunday it is normal, Tuesday is the zombie apocalypse, Thursday is the
     robot uprising and Saturday is Blumhead's plan. When midnight comes round in real life it changes over (straight away,
     or as soon as the job you are on is finished), with a big title to say so.
   - THE MISSIONS ARE THAT STATE'S MISSIONS: only the story jobs and side jobs of today's state are offered, and they never
     move the world on to another state. They are yours to do again every week (they come back each Monday).
   - DAILY, WEEKLY AND STREET CONTRACT QUESTS, on a new QUESTS app on the phone: six dailies (new each real day), five
     weeklies (new each Monday), and three street contracts that never run out (finish one and a new one takes its place).
     They are made from a big pool of jobs (fights, driving, stunts, races, odd jobs, shifts, the people of the town,
     places to visit, things to buy, chases to survive, the mini games at the job sites, and the jobs for today's state:
     zombies on Tuesday, robots on Thursday, Blumhead's goons on Saturday), each with its own cash. Progress pops up as you
     go and the money is paid the moment one is done.
   ---------- */
(function () {
  var O = window.ONL; if (!O) return;
  /* ---- the real week ---- */
  var ST = { one: 'Normal day', zombie: 'Zombie Apocalypse', robot: 'Robot Uprising', blum: "Blumhead's Plan" };
  function realState(d) { d = d || new Date(); return ['one', 'one', 'zombie', 'one', 'robot', 'one', 'blum'][d.getDay()]; }
  function ymd(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function dayKey() { return ymd(new Date()); }
  function weekKey() { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ymd(d); }
  function dayNum() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  window.ONLSTATE236 = function () { return ST[realState()]; };
  var BYID = {}; MISSIONS.forEach(function (m) { BYID[m.id] = m; });
  function wk() { var k = weekKey(); if (!SV.onlW || SV.onlW.k !== k) SV.onlW = { k: k, d: {} }; return SV.onlW.d; }
  var ma = missionAvailable; missionAvailable = function (m) { if (!O.on) return ma.apply(this, arguments); if (!m || G.mission || G.guest) return false; if ((m.chap || 'one') !== realState()) return false; var W = wk(); if (W[m.id]) return false;
    if (m.req && !m.req.every(function (r) { var q = BYID[r]; return !q || (q.chap || 'one') !== (m.chap || 'one') || W[r]; })) return false; if (m.cond && !m.cond()) return false; return true; };
  var sm = startMission; startMission = function (m) { if (O.on && m && (m.startChap || m.endChap)) { var m2 = Object.create(m); m2.startChap = null; m2.endChap = null; m2.__ok = 1; return sm.call(this, m2); } return sm.apply(this, arguments); };
  var mp = missionPass; missionPass = function () { var m = MS && MS.m; var r = mp.apply(this, arguments); if (O.on && m) { wk()[m.id] = 1; G.chapter = SV.chapter = realState(); ev('mission', 1); ev('mission:' + m.who, 1); if (m.chap && m.chap !== 'one') ev('mission:' + m.chap, 1); try { persist(); } catch (e) {} } return r; };
  /* no day numbers or day-change messages online: the day is the real day */
  var dc = dayChange; dayChange = function () { if (O.on) return; return dc.apply(this, arguments); };
  var lastState = null, dnC = 0, dnT = 0; function dn0() { var t = performance.now(); if (t - dnT > 5000) { dnT = t; dnC = dayNum(); } return dnC; }
  var scD = stepCamera; stepCamera = function () { if (O.on && P) { var d = dn0(); if (G.day !== d) { G.day = d; SV.day = d; } } return scD.apply(this, arguments); }; /* the real day, set before the bank looks at it, so interest goes in once a real day */
  setInterval(function () { if (!O.on || !P || G.mode !== 'play') { lastState = null; return; } var dn = dayNum(); if (G.day !== dn) { G.day = dn; SV.day = dn; }
    var s = realState(); if (G.chapter !== s && !G.mission && !G.cut) { var first = lastState === null; G.chapter = SV.chapter = s; try { worldSetup(); } catch (e) {} if (!first) bigText(ST[s].toUpperCase(), s === 'one' ? 'Cum City is back to normal. For now.' : s === 'zombie' ? 'It is Tuesday. The dead are walking.' : s === 'robot' ? 'It is Thursday. The machines have had enough.' : 'It is Saturday. Blumhead is making his move.', s === 'one' ? '#ffe36a' : '#ff2630', 5); }
    lastState = s; }, 1000);
  /* ---- quests ---- */
  function rng(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function nm(who) { return who === 'cumhead' ? 'Cumhead' : CAST[who] ? CAST[who].name : who; }
  function whoToday() { var s = realState(), L = []; MISSIONS.forEach(function (m) { if ((m.chap || 'one') === s && L.indexOf(m.who) < 0 && CAST[m.who]) L.push(m.who); }); return L.length ? L : ['saba']; }
  var DLIST = DIST.filter(function (d) { return d.id !== 'sea'; }), SLIST = Object.keys(SHOPS).filter(function (k) { return SHOPS[k].n; });
  /* each: [id, weight, states (null = any), how to make it (r = random, big = weekly) -> { ev, n, t (text), pay, max (keep the best, not a total), icon }] */
  function R(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  var POOL = [
    ['jobs', 6, null, function (r, B) { var n = B ? R(r, 6, 12) : R(r, 1, 3); return { ev: 'mission', n: n, t: 'Pass ' + n + ' job' + (n > 1 ? 's' : '') + ' for anyone in town', pay: 400 + n * (B ? 650 : 450), icon: 'jobs' }; }],
    ['who', 6, null, function (r, B) { var L = whoToday(), w = L[Math.floor(r() * L.length)], n = B ? R(r, 2, 4) : 1; return { ev: 'mission:' + w, n: n, t: (n > 1 ? 'Do ' + n + ' jobs' : 'Do a job') + ' for ' + nm(w), pay: 500 + n * 700, icon: 'jobs' }; }],
    ['goons', 5, null, function (r, B) { var n = B ? R(r, 40, 90) : R(r, 8, 20); return { ev: 'kill:hostile', n: n, t: 'Kick the shit out of ' + n + ' of TB\'s goons, gimps or anyone who starts on you', pay: 300 + n * 45, icon: 'armour' }; }],
    ['zombies', 10, ['zombie'], function (r, B) { var n = B ? R(r, 120, 250) : R(r, 20, 60); return { ev: 'kill:zombie', n: n, t: 'Put down ' + n + ' zombies', pay: 300 + n * 30, icon: 'armour' }; }],
    ['zombiejobs', 6, ['zombie'], function (r, B) { var n = B ? R(r, 4, 8) : R(r, 1, 2); return { ev: 'mission:zombie', n: n, t: 'Pass ' + n + ' job' + (n > 1 ? 's' : '') + ' in the zombie apocalypse', pay: 600 + n * 800, icon: 'jobs' }; }],
    ['robots', 10, ['robot'], function (r, B) { var n = B ? R(r, 60, 140) : R(r, 10, 30); return { ev: 'kill:robot', n: n, t: 'Scrap ' + n + ' robots', pay: 300 + n * 60, icon: 'armour' }; }],
    ['robotjobs', 6, ['robot'], function (r, B) { var n = B ? R(r, 4, 8) : R(r, 1, 2); return { ev: 'mission:robot', n: n, t: 'Pass ' + n + ' job' + (n > 1 ? 's' : '') + ' in the robot uprising', pay: 600 + n * 800, icon: 'jobs' }; }],
    ['blumgoons', 10, ['blum'], function (r, B) { var n = B ? R(r, 60, 140) : R(r, 12, 35); return { ev: 'kill:hostile', n: n, t: 'Smash ' + n + ' of Blumhead\'s goons', pay: 300 + n * 50, icon: 'armour' }; }],
    ['blumjobs', 6, ['blum'], function (r, B) { var n = B ? R(r, 4, 8) : R(r, 1, 2); return { ev: 'mission:blum', n: n, t: 'Pass ' + n + ' job' + (n > 1 ? 's' : '') + ' against Blumhead\'s plan', pay: 600 + n * 800, icon: 'jobs' }; }],
    ['cops', 2, null, function (r, B) { var n = B ? R(r, 10, 20) : R(r, 2, 5); return { ev: 'kill:cop', n: n, t: 'Put ' + n + ' coppers in hospital', pay: 400 + n * 150, icon: 'armour' }; }],
    ['km', 5, null, function (r, B) { var n = B ? R(r, 30, 60) : R(r, 4, 12); return { ev: 'km', n: n, t: 'Drive ' + n + ' km', pay: 250 + n * (B ? 160 : 120), icon: 'map' }; }],
    ['walk', 3, null, function (r, B) { var n = B ? R(r, 5, 10) : R(r, 1, 2); return { ev: 'walk', n: n, t: 'Walk ' + n + ' km on foot', pay: 300 + n * 400, icon: 'map' }; }],
    ['speed', 3, null, function (r, B) { var n = B ? R(r, 120, 150) : R(r, 85, 115); return { ev: 'mph', n: n, max: 1, t: 'Hit ' + n + ' mph in anything with wheels', pay: 300 + (n - 80) * 25, icon: 'map' }; }],
    ['stunts', 4, null, function (r, B) { var n = B ? R(r, 6, 14) : R(r, 1, 3); return { ev: 'stunt', n: n, t: 'Land ' + n + ' stunt jump' + (n > 1 ? 's' : ''), pay: 300 + n * 350, icon: 'map' }; }],
    ['race', 4, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'racewin', n: n, t: n > 1 ? 'Win ' + n + ' street races' : 'Win a street race', pay: 500 + n * 900, icon: 'map' }; }],
    ['earn', 5, null, function (r, B) { var n = (B ? R(r, 25, 60) : R(r, 3, 9)) * 1000; return { ev: 'earn', n: n, t: 'Earn $' + n.toLocaleString('en-GB'), pay: Math.round(n * 0.2), icon: 'bank' }; }],
    ['odd', 4, null, function (r, B) { var n = B ? R(r, 5, 10) : R(r, 1, 3); return { ev: 'act', n: n, t: 'Finish ' + n + ' odd job' + (n > 1 ? 's' : '') + ' around town', pay: 300 + n * 350, icon: 'jobs' }; }],
    ['perfect', 2, null, function (r, B) { var n = B ? R(r, 3, 5) : 1; return { ev: 'actperfect', n: n, t: n > 1 ? 'Get a perfect score on ' + n + ' odd jobs' : 'Get a perfect score on an odd job', pay: 700 + n * 500, icon: 'jobs' }; }],
    ['shift', 4, null, function (r, B) { var n = B ? R(r, 15, 30) : R(r, 3, 8); return { ev: 'jobdrop', n: n, t: 'Make ' + n + ' drops on a Jobs app shift', pay: 300 + n * 200, icon: 'jobs' }; }],
    ['mini', 5, null, function (r, B) { var n = B ? R(r, 6, 12) : R(r, 1, 3); return { ev: 'mini', n: n, t: 'Clear ' + n + ' mini game' + (n > 1 ? 's' : '') + ' at the job sites', pay: 400 + n * 400, icon: 'arcade' }; }],
    ['minia', 3, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'minia', n: n, t: n > 1 ? 'Get an A rank in ' + n + ' job site mini games' : 'Get an A rank in a job site mini game', pay: 600 + n * 600, icon: 'arcade' }; }],
    ['crush', 2, null, function (r, B) { var n = B ? R(r, 3, 5) : 1; return { ev: 'crush', n: n, t: n > 1 ? 'Crush ' + n + ' cars at the scrapyard' : 'Crush a car at the scrapyard', pay: 400 + n * 300, icon: 'map' }; }],
    ['smoke', 3, null, function (r, B) { var n = B ? R(r, 5, 10) : R(r, 1, 2); return { ev: 'smoke', n: n, t: 'Smoke ' + n + ' joint' + (n > 1 ? 's' : '') + ' (Saba sells them)', pay: 250 + n * 200, icon: 'cuppa' }; }],
    ['bench', 2, null, function (r, B) { var n = B ? R(r, 6, 10) : R(r, 2, 4); return { ev: 'sit', n: n, t: 'Take a load off on ' + n + ' benches', pay: 200 + n * 120, icon: 'cuppa' }; }],
    ['eats', 3, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'eats', n: n, t: n > 1 ? 'Order ' + n + ' Spooger Eats deliveries' : 'Order a Spooger Eats delivery', pay: 300 + n * 250, icon: 'eats' }; }],
    ['cab', 2, null, function (r, B) { var n = B ? R(r, 3, 5) : 1; return { ev: 'taxi', n: n, t: n > 1 ? 'Take ' + n + ' Spooger rides' : 'Take a Spooger ride', pay: 300 + n * 200, icon: 'taxi' }; }],
    ['visit', 6, null, function (r, B) { var d = DLIST[Math.floor(r() * DLIST.length)]; return { ev: 'visit:' + d.id, n: 1, t: 'Go to ' + d.name, pay: B ? 1500 : 450, icon: 'map' }; }],
    ['tour', 3, null, function (r, B) { var n = B ? R(r, 10, 15) : R(r, 4, 6); return { ev: 'district', n: n, t: 'Pass through ' + n + ' different parts of the map', pay: 300 + n * 150, icon: 'map' }; }],
    ['shop', 5, null, function (r, B) { var k = SLIST[Math.floor(r() * SLIST.length)]; return { ev: 'shop:' + k, n: 1, t: 'Pop into ' + SHOPS[k].n, pay: B ? 1200 : 350, icon: 'bag' }; }],
    ['wanted', 3, null, function (r, B) { var n = B ? 5 : R(r, 2, 4); return { ev: 'wanted', n: n, max: 1, t: 'Get a ' + n + '-star wanted level', pay: 200 + n * 300, icon: 'armour' }; }],
    ['lose', 3, null, function (r, B) { var n = B ? R(r, 4, 5) : R(r, 2, 3); return { ev: 'lose', n: n, max: 1, t: 'Lose the cops with ' + n + ' stars on you', pay: 300 + n * 450, icon: 'armour' }; }],
    ['boom', 3, null, function (r, B) { var n = B ? R(r, 12, 25) : R(r, 2, 6); return { ev: 'boom', n: n, t: 'Blow up ' + n + ' cars', pay: 250 + n * 160, icon: 'armour' }; }],
    ['fish', 2, null, function (r, B) { var n = B ? R(r, 10, 20) : R(r, 2, 5); return { ev: 'fish', n: n, t: 'Catch ' + n + ' fish off a jetty', pay: 250 + n * 150, icon: 'map' }; }],
    ['spray', 2, null, function (r, B) { var n = B ? R(r, 5, 10) : R(r, 1, 3); return { ev: 'spray', n: n, t: 'Play ' + n + ' game' + (n > 1 ? 's' : '') + ' on a SprayStation or an arcade cabinet', pay: 200 + n * 200, icon: 'arcade' }; }],
    ['pickups', 3, null, function (r, B) { var n = B ? R(r, 20, 40) : R(r, 4, 10); return { ev: 'pickup', n: n, t: 'Grab ' + n + ' pickups (cash, health, ammo, anything)', pay: 200 + n * 60, icon: 'bag' }; }],
    ['custom', 2, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'custom', n: n, t: n > 1 ? 'Fit ' + n + ' parts at Cream Customs' : 'Fit a part at Cream Customs', pay: 400 + n * 300, icon: 'motors' }; }],
    ['rob', 2, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'rob', n: n, t: n > 1 ? 'Rob ' + n + ' tills' : 'Rob a till', pay: 300 + n * 350, icon: 'bank' }; }],
    ['ride', 2, null, function (r, B) { var n = B ? R(r, 10, 20) : R(r, 2, 5); return { ev: 'ridemin', n: n, t: 'Ride ' + n + ' minutes as another player\'s passenger', pay: 300 + n * 120, icon: 'taxi' }; }],
    ['events', 2, null, function (r, B) { var n = B ? R(r, 3, 6) : 1; return { ev: 'event', n: n, t: n > 1 ? 'Join in ' + n + ' street events' : 'Join in a street event', pay: 400 + n * 400, icon: 'jobs' }; }]
  ];
  function make(seed, B, avoid) { var r = rng(seed), s = realState(), L = POOL.filter(function (p) { return (!p[2] || p[2].indexOf(s) >= 0) && avoid.indexOf(p[0]) < 0; }), tot = L.reduce(function (a, p) { return a + p[1] * (p[2] ? 1.6 : 1); }, 0), x = r() * tot, k = 0;
    for (; k < L.length - 1; k++) { x -= L[k][1] * (L[k][2] ? 1.6 : 1); if (x <= 0) break; } var p = L[k], q = p[3](r, B); q.tpl = p[0]; q.prog = 0; q.done = 0; q.pay = Math.round(q.pay / 50) * 50; return q; }
  function set(n, seed, B) { var out = [], avoid = []; for (var i = 0; i < n; i++) { var q = make(seed + ':' + i, B, avoid); avoid.push(q.tpl); out.push(q); } return out; }
  function Q() { var S = SV.q236 = SV.q236 || {}; var d = dayKey(), w = weekKey(); if (S.day !== d) { S.day = d; S.daily = set(6, 'D' + d, false); } if (S.wk !== w) { S.wk = w; S.weekly = set(5, 'W' + w, true); } if (!S.con) { S.cn = 0; S.con = []; } while (S.con.length < 3) { S.cn++; S.con.push(make('C' + S.cn + ':' + (O.me && O.me.id || ''), false, S.con.map(function (q) { return q.tpl; }))); } return S; }
  window.QUESTS236 = Q;
  var popT = 0, inEv = 0;
  function ev(key, n) { if (!O.on || !SV || inEv) return; inEv = 1; try { ev2(key, n); } finally { inEv = 0; } }
  function ev2(key, n) { var S = Q(), hit = false; [['daily', 'DAILY'], ['weekly', 'WEEKLY'], ['con', 'CONTRACT']].forEach(function (g) { S[g[0]].forEach(function (q, i) { if (q.done) return;
      var match = q.ev === key; if (!match) return; var before = q.prog; q.prog = q.max ? Math.max(q.prog, n) : q.prog + n; if (q.prog >= q.n) { q.prog = q.n; q.done = 1; money(q.pay); bigText(g[1] + ' DONE', q.t + '  ·  +$' + q.pay.toLocaleString('en-GB'), '#7aff6a', 4); try { sfx.play('win'); } catch (e) {} hit = true;
        if (g[0] === 'con') { S.con.splice(i, 1); Q(); } } else if (Math.floor(before * 4 / q.n) !== Math.floor(q.prog * 4 / q.n) && performance.now() - popT > 4000) { popT = performance.now(); toast(g[1] + ': ' + q.t + '  ' + Math.floor(q.prog) + '/' + q.n); } }); }); if (hit) try { persist(); } catch (e) {} }
  window.QEV236 = ev;
  /* ---- the events, from what already happens in the game ---- */
  function wrap(name, fn) { var f = window[name]; if (typeof f !== 'function') return; window[name] = function () { var a = arguments, r = f.apply(this, a); try { fn.apply(this, [r].concat([].slice.call(a))); } catch (e) {} return r; }; }
  var hp0 = hurtPed; hurtPed = function (p, dmg, by) { var was = p && p.dead; var r = hp0.apply(this, arguments); try { if (p && p.dead && !was && by === P) { ev('kill', 1); if (p.cop) ev('kill:cop', 1); else if (p.kind === 'zombie') ev('kill:zombie', 1); else if (p.kind === 'robot') ev('kill:robot', 1); if (!p.cop && p.kind !== 'cit' || p.angry) ev('kill:hostile', 1); } } catch (e) {} return r; };
  var ex0 = explodeVeh; explodeVeh = function (v) { var was = v && v.dead; var r = ex0.apply(this, arguments); try { if (v && !was && v !== (P && P.veh) && P && dist2(v.x, v.z, P.x, P.z) < 60 * 60) ev('boom', 1); } catch (e) {} return r; };
  var mo0 = money; money = function (n) { var r = mo0.apply(this, arguments); if (n > 0) try { ev('earn', n); } catch (e) {} return r; };
  wrap('stuntLanded', function () { ev('stunt', 1); });
  var er0 = endRace; endRace = function (won) { var had = !!RACE; var r = er0.apply(this, arguments); if (had) { ev('race', 1); if (won) ev('racewin', 1); } return r; };
  var af0 = actFinish; actFinish = function (score, max) { var r = af0.apply(this, arguments); ev('act', 1); if (score >= max && max > 0) ev('actperfect', 1); return r; };
  wrap('jobNext', function () { ev('jobdrop', 1); }); wrap('crushCar', function () { ev('crush', 1); }); wrap('sitDown', function () { ev('sit', 1); });
  var lj = lightJoint; lightJoint = function () { var had = G.seat && G.seat.smoke > 0, j = SV.joints; var r = lj.apply(this, arguments); if (!had && SV.joints < j) ev('smoke', 1); return r; };
  var ss = startSmoke; startSmoke = function () { var j = SV.joints; var r = ss.apply(this, arguments); if (SV.joints < j) ev('smoke', 1); return r; };
  wrap('phoneOrder', function () { ev('eats', 1); }); wrap('taxiRide', function () { ev('taxi', 1); }); wrap('takePickup', function () { ev('pickup', 1); }); wrap('custSave', function () { ev('custom', 1); });
  wrap('enterShop', function (r, id) { ev('shop:' + id, 1); }); wrap('sprayOpen', function () { ev('spray', 1); }); wrap('arcadeGame', function () { ev('spray', 1); }); wrap('startEvent', function () { ev('event', 1); });
  /* the ticking ones: distance, speed, places, the police, fish, tills, riding */
  var last = null, seen = {}, wmax = 0, fish0 = null, rob0 = null, rideT = 0, distT = 0, walkT = 0;
  setInterval(function () { if (!O.on || !P || G.mode !== 'play') { last = null; return; } var S = Q();
    if (last) { var d = Math.hypot(P.x - last[0], P.z - last[1]); if (d < 60) { if (P.state === 'car' && P.veh) { distT += d; if (distT >= 100) { ev('km', distT / 1000); distT = 0; } } else if (P.state === 'foot') { walkT += d; if (walkT >= 50) { ev('walk', walkT / 1000); walkT = 0; } } } }
    last = [P.x, P.z]; if (P.state === 'car' && P.veh) ev('mph', Math.abs(P.veh.sp || 0) * 2.237);
    var dd = dAt(P.x, P.z); if (dd && dd.id !== 'sea') { ev('visit:' + dd.id, 1); var sk = S.day + dd.id; if (!seen[sk]) { seen[sk] = 1; ev('district', 1); } }
    var w = SV.wanted || 0; if (w > 0) { ev('wanted', w); wmax = Math.max(wmax, w); } else if (wmax > 0) { if (P.state !== 'dead' && !G.busted) ev('lose', wmax); wmax = 0; }
    if (fish0 === null) fish0 = SV.fish || 0; if ((SV.fish || 0) > fish0) { ev('fish', SV.fish - fish0); fish0 = SV.fish; }
    var rb = SV.stats && SV.stats.robbed || 0; if (rob0 === null) rob0 = rb; if (rb > rob0) { ev('rob', rb - rob0); rob0 = rb; }
    if (P.state === 'pass' && G.onlRid) { rideT += 0.5; if (rideT >= 60) { rideT = 0; ev('ridemin', 1); } } }, 500);
  /* ---- the phone app ---- */
  PIC2.quests = ['#c4121c', '#3a0a10', '<path d="M18 12 h20 l6 6 v30 h-26z" fill="#f1e7d0"/><path d="M38 12 v6 h6" fill="#d8c8b0"/><path d="M23 26 h16 M23 32 h16 M23 38 h10" stroke="#a6968f" stroke-width="2.4"/><path d="M40 36 l3 6 6 1 -4.5 4 1 6 -5.5-3 -5.5 3 1-6 -4.5-4 6-1z" fill="#ffe36a" stroke="#3a0a10" stroke-width="1"/>'];
  function bar(q) { var k = Math.min(1, q.prog / q.n); return '<span style="display:block;height:5px;background:#2a1418;border-radius:3px;margin-top:4px;overflow:hidden"><span style="display:block;height:100%;width:' + Math.round(k * 100) + '%;background:' + (q.done ? '#7aff6a' : '#ff2630') + '"></span></span>'; }
  function row(q) { var p = q.max ? (q.done ? q.n : Math.floor(q.prog)) + ' / ' + q.n : (q.n < 20 && q.n === Math.floor(q.n) ? Math.floor(q.prog) + ' / ' + q.n : Math.floor(q.prog * (q.ev === 'km' || q.ev === 'walk' ? 10 : 1)) / (q.ev === 'km' || q.ev === 'walk' ? 10 : 1) + ' / ' + q.n);
    return { label: prow(q.icon || 'jobs', (q.done ? '✓ ' : '') + q.t, (q.done ? 'DONE · paid' : p) + bar(q), '$' + q.pay.toLocaleString('en-GB')), cls: q.done ? 'pdone' : '', fn: function () { questsApp(); } }; }
  function left() { var d = new Date(), m = new Date(d); m.setHours(24, 0, 0, 0); var h = Math.floor((m - d) / 36e5), mi = Math.floor((m - d) / 6e4) % 60; return h + 'h ' + mi + 'm'; }
  function questsApp(tab) { if (!O.on) { toast('Quests are for Cum City Online.'); return; } var S = Q(); tab = tab || questsApp.tab || 'daily'; questsApp.tab = tab;
    var head = '<div style="padding:6px 12px 2px;font:600 12px \'Archivo Narrow\',sans-serif;letter-spacing:.08em;color:#a6968f">TODAY: <b style="color:' + (realState() === 'one' ? '#ffe36a' : '#ff2630') + '">' + ST[realState()].toUpperCase() + '</b> · DAILIES RESET IN ' + left() + '</div>';
    var tabs = [['daily', 'DAILY'], ['weekly', 'WEEKLY'], ['con', 'CONTRACTS']].map(function (t) { return { label: (t[0] === tab ? '▸ ' : '') + t[1] + ' ' + S[t[0]].filter(function (q) { return q.done; }).length + '/' + S[t[0]].length, cls: 'ptab' + (t[0] === tab ? ' on' : ''), fn: function () { questsApp(t[0]); } }; });
    tabs[2].label = (tab === 'con' ? '▸ ' : '') + 'CONTRACTS ∞';
    var sub = tab === 'daily' ? 'New ones every day at midnight.' : tab === 'weekly' ? 'New ones every Monday. Bigger jobs, bigger money.' : 'These never run out: finish one and a new one turns up.';
    KIT.menu({ cls: 'phone', title: 'Quests', html: pbar2() + head + '<p style="margin:2px 12px 6px;color:#c8b8b0;font-size:12px">' + sub + '</p>', items: tabs.concat(S[tab].map(row)).concat([{ label: '‹ Apps', back: true, cls: 'pback', fn: phoneOpen }]) }); }
  window.questsApp236 = questsApp;
  var km0 = KIT.menu; KIT.menu = function (o) { if (O.on && o && o.cls === 'phone home' && o.items && !o.items.some(function (it) { return it.q236; })) { var at = Math.min(4, o.items.length); o.items.splice(at, 0, { label: picon2('quests') + 'Quests', cls: 'app', q236: 1, fn: function () { questsApp(); } }); } return km0.apply(this, arguments); };
  var st = document.createElement('style'); st.textContent = '#menu.phone .ptab{display:inline-flex!important;width:auto!important;min-height:0!important;padding:6px 10px!important;margin:2px 2px 6px!important;font-size:11px!important;letter-spacing:.06em}#menu.phone .ptab.on{background:#3a0c14!important;border-color:#ff2630!important}#menu.phone .pdone{opacity:.62}'; document.head.appendChild(st);
})();
