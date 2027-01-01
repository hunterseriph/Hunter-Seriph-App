/* ---------- updates 322 and 323, base.js: EVERY GAME, OUT IN THE CITY (his ask: "i wanna add elements of all my games in to cum city
   nights ... turn all ideas to the max", and then "i didnt say make them arcade machines ... these are activities in the world, there
   needs to be ways to access all of these games naturally as if your character is doing them") ----------
   Each of the twenty four is something going on in a place: stairs that go down, somebody who needs a hand, a storm coming up the road.
   You walk up to it and do it. This block is only where they are, the marks on the map, the page on the phone and the loader; what stands
   there and how you go in is in games/nights/ways.js, ways2.js and back.js, and the games themselves are beside them. They are fetched a
   little while after you are in the city. ---------- */
(function () {
  if (!R3.ok || !window.IS319 || !window.GOODS321) return;
  var PI = Math.PI, N = window.N322 = { run: null, solo: null, D: {}, ready: 0 }, K = GOODS321.K, PT = window.PAINT256;
  N.FILES = ['core', 'look', 'fx', 'den', 'streets', 'bigs', 'foes', 'boss', 'props', 'props2', 'rogue', 'rooms', 'rooms2', 'shrine', 'deep', 'quest', 'bag', 'legacy2', 'legacy', 'grind', 'stein', 'horror', 'psycho', 'fap', 'spuzz', 'keeper', 'legend', 'horde', 'meat', 'dark', 'defend', 'skeet', 'run', 'hog', 'adv', 'kart', 'battle', 'ball', 'beats', 'willy', 'void', 'over', 'garden', 'city', 'back', 'bike', 'ways', 'ways2', 'net'];
  /* id, its name, its picture, its colour, and where it is (words) */
  var GM = N.GAMES = [
    ['quest', 'The Old Stairs', 'cq', '#ffd23a', "Down the old stairs in the Cum Dungeons"], ['legacy', 'The Family Crypt', 'll', '#e8dcc0', "The family crypt at Blumhead's Castle"],
    ['grind', 'The Open Cell', 'gr', '#ff8a2a', 'The open cell in the Cum Dungeons'], ['stein', 'The Locked Door', 'c3', '#ff4a30', "The locked door at Blumhead's Castle"],
    ['psycho', "TB's Basement", 'pn', '#d02a2a', "A drink with TB at the Suck n' Fuck"], ['fap', 'Behind the Subway Wall', 'fr', '#e8d060', 'The chair on the platform at Clubhouse Row'],
    ['spuzz', 'The Blood Factory', 'sw', '#5ad04a', 'Behind the Blood Factory'], ['keeper', 'The Bone Pit Cave', 'gk', '#ffb040', 'The cave at the Bone Pit'],
    ['legend', 'The Five Shrines', 'lc', '#4ad860', 'Five shrines round the island'], ['meat', 'The Meatnado', 'meat', '#ff5a3a', 'The storm siren by the Cum Caf\u00e9'],
    ['surv', 'Until Dawn on Seamen Beach', 'surv', '#ff6ab0', "Spermaid, on Seamen Beach"], ['bonk', 'The High Striker', 'bonk', '#ff3a6a', "The high striker at Ejaculand"],
    ['dark', 'The Cemetery Candle', 'dk', '#c8c8d0', 'Inside the cemetery chapel'], ['defend', 'Hold the Road', 'ld', '#ffc83a', "Shithead Laboozie's map, Cum City Police"],
    ['skeet', 'Street Fights', 'sk', '#ffb02a', 'The ring in the Red Light District'], ['hog', 'Rooftop Runs', 'hog', '#ffd84a', 'The scaffolding on Clubhouse Row'],
    ['adv', 'The Garden Table', 'sa', '#ffe06a', 'The table by the Homunculus Garden'], ['kart', "Big Wad's Kart Club", 'ck', '#ff3a30', 'Behind Cum Motors'],
    ['battle', 'Tunnel Racing', 'bl', '#ff7ab0', 'The hatch on the platform at the Red Light District'], ['ball', 'Spunk Brain Labs', 'sb', '#ff5ac0', 'The labs, for research'],
    ['beats', 'On the Decks', 'ob', '#a86aff', 'Pulsar, on the decks at The Drop'], ['willy', 'Kitchen Shifts', 'wn', '#ffc04a', 'An apron in any of the six restaurants'],
    ['void', 'The Long Road', 'jv', '#9a6aff', 'The Crimson Moon Altar'], ['over', 'The Fuse Box', 'ao', '#ffd23a', "The fuse box at Potbelly's Arcade"], ['bike', 'The Endless Highway', 'ck', '#ff4ad8', 'The bike outside Cum Motors']
  ].map(function (a) { return { id: a[0], n: a[1], c: a[2], k: a[3], p: a[4], at: null }; });
  var BY = N.BY = {}; GM.forEach(function (g) { BY[g.id] = g; });
  /* where it is on the map: a place, or the shop it is in (nights/ways.js and ways2.js put the thing itself there) */
  var AT = { quest: [1324, 572], grind: [1324, 576], legacy: [2452.4, 494.2], stein: [2437.4, 492.4], psycho: 'tb', fap: [2088, 1409.5], spuzz: [2492, 836], keeper: [672, 2163.2], legend: [[1115, 1015.5], [656.5, 2187], [2024.8, 2740.6], [2434, 831.5], [2470.5, 520.5]], meat: [2137, 2038.4], surv: [2747, 2566], bonk: [2064.5, 2477.5], dark: [680, 1767.5], defend: 'cops', skeet: [2280, 1229.5], hog: [2237.6, 1244.9], adv: [1851.2, 1690.6], kart: [2307.5, 1885.2], battle: [2465.5, 1432], ball: [2021, 1002.4], beats: 'drop', willy: ['amy', 'cafe', 'greebo', 'beebs', 'ali', 'joff'], void: [1896.4, 325.6], over: 'arcade', bike: [2328, 1885] };
  function spot(q) { if (typeof q !== 'string') return { x: q[0], z: q[1] }; var s = SHOPS[q], d = s && doorOf(s.b); return d ? { x: d.x + Math.sin(d.a) * 1.2, z: d.z + Math.cos(d.a) * 1.2, shop: q } : null; }
  function place(g) { if (g.spots) return; var q = AT[g.id]; try { g.spots = (Array.isArray(q) && typeof q[0] !== 'number' ? q : [q]).map(spot).filter(Boolean); } catch (e) { g.spots = null; return; } g.at = g.spots[0] || null; }

  /* the Homunculus Garden is on this bit of green (nights/garden.js): no roadside fence across the front of it */ if (typeof kpDraw === 'function') { var kd = kpDraw; kpDraw = function (kind, x, y, z) { if (kind === 'fence' && x > 1849 && x < 1879 && z > 1662 && z < 1701) return false; return kd.apply(this, arguments); }; }

  /* ================= what has been done ================= */
  /* won it / won it and has it switched on (here and not with the games: a weapon in your hand asks the moment you are in) */
  N.got = function (id, u) { var S = SV && SV.n322 && SV.n322[id]; return !!(S && S.u[u]); };
  N.on = function (id, u) { var S = SV && SV.n322 && SV.n322[id]; return !!(S && S.u[u] && S.x.eq && S.x.eq[u]); };
  N.S = function (id) { var A = SV.n322 || (SV.n322 = {}), g = A[id] || (A[id] = { s: [], b: [], u: {}, x: {} }); return g; };
  N.count = { quest: 9, legacy: 6, grind: 6, stein: 8, psycho: 5, fap: 8, spuzz: 10, keeper: 10, legend: 5, meat: 5, surv: 8, bonk: 8, dark: 10, defend: 12, skeet: 16, hog: 9, adv: 12, kart: 32, battle: 25, ball: 30, beats: 64, willy: 60, void: 10, over: 8, bike: 15 };
  N.stars = function (id) { var S = SV && SV.n322 && SV.n322[id], n = 0; if (S) S.s.forEach(function (v) { n += v | 0; }); return n; };
  N.done = function (id) { var S = SV && SV.n322 && SV.n322[id], n = 0; if (!S) return 0; for (var i = 0; i < N.count[id]; i++) if (S.s[i] > 0) n++; return n; };
  N.beaten = function (id) { return N.done(id) >= N.count[id]; };
  N.gold = function (id) { return N.stars(id) >= N.count[id] * 3; };
  N.lit = function () { var n = 0; GM.forEach(function (g) { if (g.id !== 'over' && N.beaten(g.id)) n++; }); return n; };

  /* ================= out in the city ================= */
  /* things that stand about in it and are drawn when you are near them: { x, z, r how far off, vr how wide, step(dt), draw(0, how far) } */ N.movers = []; function outside() { return P && G.mode === 'play' && !G.interior && !N.solo && !(window.SUB307 && SUB307.ug); }
  var dfx = drawFx; drawFx = function () { var r = dfx.apply(this, arguments); if (outside()) { var e = R3.cam.eye, i, M, d; for (i = 0; i < N.movers.length; i++) { M = N.movers[i]; if (!M.draw) continue; d = Math.hypot(M.x - e[0], M.z - e[2]); if (d < M.r && inView(M.x, M.z, M.vr || 4)) try { M.draw(0, d); } catch (x) { if (!M.err) { M.err = 1; if (window.console) console.warn('nights mover', x); } } } } return r; };
  var bl = blipList; blipList = function () { var L = bl.apply(this, arguments); if (!P || N.run && N.run.noblips) return L; GM.forEach(function (g) { place(g); (g.spots || []).forEach(function (q) { L.push({ x: q.x, z: q.z, c: N.gold(g.id) ? '#ffe36a' : N.beaten(g.id) ? '#7aff6a' : '#ff7ab0', icon: g.n.toUpperCase() }); }); }); return L; };

  /* ================= fetching the rest ================= */
  var ST = 0, WAIT = [], V = '?v=343';
  N.load = function (fn) { if (ST === 2) { if (fn) fn(); return; } if (fn) WAIT.push(fn); if (ST) return; ST = 1; var i = 0; (function next() { if (i >= N.FILES.length) { ST = 2; N.ready = 1; WAIT.splice(0).forEach(function (f) { try { f(); } catch (e) { if (window.console) console.warn('nights', e); } }); return; } var f = N.FILES[i++], s = document.createElement('script'); s.src = 'nights/' + f + '.js' + V; s.onload = function () { setTimeout(next, WAIT.length ? 0 : 60); }; s.onerror = function () { N.miss = (N.miss || []).concat(f); setTimeout(next, 0); }; document.head.appendChild(s); })(); };

  /* ================= the phone ================= */
  function pct(g) { var d = N.done(g.id), n = N.count[g.id]; return N.gold(g.id) ? 'ALL STARS' : d >= n ? 'DONE' : d + '/' + n; }
  if (window.PIC2) { PIC2.n322 = ['#4a0a16', '#12040a', '<path d="M10 14 h36 a5 5 0 0 1 5 5 v18 a5 5 0 0 1 -5 5 h-17 l-11 11 v-11 h-8 a5 5 0 0 1 -5 -5 v-18 a5 5 0 0 1 5 -5z" fill="#f1e7d0"/><rect x="14" y="21" width="27" height="4" rx="2" fill="#c4121c"/><rect x="14" y="29" width="19" height="4" rx="2" fill="#8a6a5a"/><circle cx="50" cy="15" r="9" fill="#ffd23a"/><rect x="48.4" y="9.5" width="3.2" height="7" rx="1.4" fill="#17131a"/><circle cx="50" cy="19.6" r="1.8" fill="#17131a"/>']; PIC2.n322d = ['#1a3a14', '#0a1408', '<path d="M13 33 l12 12 l26 -28" fill="none" stroke="#7aff6a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>']; PIC2.n322g = ['#4a3408', '#171006', '<path d="M32 9 l7 15 l16 2 l-12 11 l3 17 l-14 -8 l-14 8 l3 -17 l-12 -11 l16 -2z" fill="#ffd23a"/>']; }
  N.where = function (id) { var g = BY[id]; if (g) place(g); return g && g.at; }; N.placeAll = function () { GM.forEach(place); };
  function mark(g) { place(g); var q = N.where(g.id); if (!q) return; SV.way = [q.x, q.z]; G.phone = 0; KIT.closeMenu(); sfx.play('select'); toast(g.n + ' is marked on your map. ' + g.p + '.', 4); }
  function one(g) { var d = N.done(g.id), n = N.count[g.id], h = '<div class="d320" style="text-align:center"><p style="color:#ffe36a;margin:6px 0;font-size:15px">' + N.stars(g.id) + ' of ' + n * 3 + ' stars</p><p style="color:#c8b8a8;margin:4px 0 10px;font-size:13px">' + g.p + '</p></div>', it = [{ label: prow('map', 'Show me where', g.p), def: 1, fn: function () { mark(g); } }]; if (N.ready && N.D[g.id]) it.push({ label: prow('n322', 'What it unlocks', N.next ? N.next(g.id) : ''), fn: function () { N.unlocks(g.id, function () { one(g); }); } }); phoneSub(g.n, d + ' of ' + n + ' done', it); var k = document.querySelector('#menu .mhtml, .mbox .mhtml'); if (k) { var b = document.createElement('div'); b.innerHTML = h; k.appendChild(b.firstChild); } }
  /* everything of yours that has wheels, a tail or neither */ function rides() { var R9 = window.RIDES322, M = R9 ? R9.mine() : []; phoneSub('Your rides', M.length + (M.length === 1 ? ' of them' : ' of them') + '. They turn up on the nearest road', M.map(function (t) { return { label: prow('n322', VT[t].n, 'Bring it round'), fn: function () { KIT.closeMenu(); G.phone = 0; R9.call(t); } }; })); }
  function yours() { var L = [], R9 = window.RIDES322, k = 0; if (!N.ready) return L; GM.forEach(function (g) { var D = N.D[g.id]; if (D) D.U.forEach(function (u) { if (u.eq && N.on(g.id, u.id)) k++; }); }); L.push({ label: prow('n322', 'What you have won', 'Hats, cloaks, pets and powers, on and off', k ? k + ' ON' : ''), fn: function () { N.things(app); } }); if (R9 && R9.mine().length) L.push({ label: prow('n322', 'Your rides', 'Karts, pods and worse', R9.mine().length), fn: rides }); if (N.got('over', 'gold') && N.CITY) L.push({ label: prow('n322', 'Overdrive', 'Twenty seconds of solid gold', N.CITY.gold > 0 ? 'ON' : N.CITY.gcd > 0 ? Math.ceil(N.CITY.gcd) + ' s' : 'GO'), fn: function () { G.phone = 0; KIT.closeMenu(); N.CITY.overdrive(); } }); return L; }
  /* nearest first, and what is finished goes to the bottom */
  function far(g) { place(g); var q = N.where(g.id); if (!q || !P) return 1e9; var I = G.interior, x = I && I.exitX !== undefined ? I.exitX : P.x, z = I && I.exitZ !== undefined ? I.exitZ : P.z; return Math.hypot(q.x - x, q.z - z); }
  function app() { var D9 = GM.map(function (g) { return { g: g, d: far(g), b: N.gold(g.id) ? 2 : N.beaten(g.id) ? 1 : 0 }; }).sort(function (a, b) { return a.b - b.b || a.d - b.d; }), L = yours().concat(D9.map(function (e) { var g = e.g; return { label: prow(['n322', 'n322d', 'n322g'][e.b], g.n, g.p + (e.d < 1e8 ? '. ' + (e.d < 1000 ? Math.round(e.d / 10) * 10 + ' m' : (e.d / 1000).toFixed(1) + ' km') : ''), pct(g)), fn: function () { one(g); } }; })); phoneSub('Word on the street', N.lit() + ' of 23 finished', L); }
  N.app = app;
  var km = KIT.menu; KIT.menu = function (o) { if (o && /(^| )phone( |$)/.test(o.cls || '') && /home/.test(o.cls || '') && o.items && !o.n322 && window.PIC2) { o.n322 = 1; o.items.splice(1, 0, { label: picon2('n322') + 'The Word', cls: 'app', fn: app }); } return km.apply(this, arguments); };

  /* ================= started a little while in, and you hear about it once ================= */
  function phn() { return KIT.gamepad ? 'up on the d-pad' : typeof TOUCHUI === 'function' && TOUCHUI() ? 'the button at the top' : 'T'; }
  var tL = 4, tM = 12, tL2 = 0, sfn = stepFun; stepFun = function (dt) { var r = sfn.apply(this, arguments); if (outside()) for (var i = 0; i < N.movers.length; i++) { var M = N.movers[i]; if (M.step && Math.hypot(M.x - P.x, M.z - P.z) < M.r) try { M.step(dt); } catch (x) { if (!M.err) { M.err = 1; if (window.console) console.warn('nights mover', x); } } } if (!P || G.mode !== 'play' || G.cut) return r; if (tL > 0) { tL -= dt; if (tL <= 0) N.load(); }
    if (tM > 0 && !G.interior && !G.mission && !N.run) { tM -= dt; if (tM <= 0 && SV && !SV.told323 && !G.guest) { var had = SV.told322; SV.told322 = SV.told323 = 1; toast(had ? 'The cabinets are gone. It is all going on out in the city now.' : 'Something is going on all over this city.', 6); toast('The Word is on your phone (' + phn() + '): what is going on, and where.', 8); } }
    if (SV && !SV.lit322 && !G.interior && !G.mission && !N.run && !G.guest && N.D.over && N.lit() >= 23) { tL2 += dt; if (tL2 > 3) { SV.lit322 = 1; N.check('over'); N.save(); bigText('NOTHING LEFT TO PROVE', 'All twenty three of them, finished', '#ffe36a', 4); toast('The Overdrive is yours: ' + (KIT.gamepad ? 'push both sticks in' : typeof TOUCHUI === 'function' && TOUCHUI() ? 'it is in The Word on your phone' : 'press U') + '. Twenty seconds of solid gold.', 9); } } return r; };
})();
