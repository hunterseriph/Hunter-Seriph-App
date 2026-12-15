/* ---------- update 277: the CCN Editor can pick up everything in Ejaculand too (his ask: "give me the ability to pick
   up all the assets, like i really wanna clean up ejaculand").
   - Every ride, stall, show, statue, fountain and landmark (anything built as a landmark, all over the map) is one
     object: it can be moved or taken away (window.CCNEDITS.objs 'L:...'). Its collision, lights, smoke and the RIDE
     button go with it.
   - Every picnic court, bouncy castle, mini carousel, giant inflatable, topiary garden, photo board, ticket booth and
     bandstand on Ejaculand's lawns (update 200) is one object: moved, turned or taken away ('J:...').
   The game puts the changes in as it builds them; the editor builds the one thing again when it is changed. ---------- */
(function () {
  if (!window.OBJ267 || typeof LMBUILD === 'undefined') return;
  var OB = OBJ267, E = OB.E, ED = !!window.CCNEDIT265, SD = 16;
  function r10(v) { return Math.round(v * 10); }
  function dyAt(x, z, dx, dz) { try { return groundY(x + dx, z + dz) - groundY(x, z); } catch (e) { return 0; } }
  function posOf(list) { var n = 0; list.forEach(function (r) { if (r.m && r.m.a) n += r.e - r.s; }); var P = new Float32Array(n * 3), w = 0;
    list.forEach(function (r) { var a = r.m && r.m.a; if (!a) return; for (var v = r.s; v < r.e; v++) { var b = v * SD; P[w++] = a[b]; P[w++] = a[b + 1]; P[w++] = a[b + 2]; } }); return P; }
  function bbOf(P) { var bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (var i = 0; i < P.length; i += 3) for (var k = 0; k < 3; k++) { if (P[i + k] < bb[k]) bb[k] = P[i + k]; if (P[i + k] > bb[k + 3]) bb[k + 3] = P[i + k]; } return bb[0] < 1e8 ? bb : null; }

  /* ---- landmarks ---- */
  function lid(p) { if (p.x0 === undefined) { p.x0 = p.x; p.z0 = p.z; p.h0 = p.h; } return 'L:' + p.k + '@' + r10(p.x0) + ',' + r10(p.z0); }
  function placeP(p) { var q = E.objs[lid(p)]; if (q && q.length) { p.x = p.x0 + q[0]; p.z = p.z0 + q[1]; if (p.h0 !== undefined) p.h = p.h0 + dyAt(p.x0, p.z0, q[0], q[1]); } else { p.x = p.x0; p.z = p.z0; p.h = p.h0; } p.gone267 = q === 0 ? 1 : 0; }
  function hideLM(o) { o.gone267 = 1; (o.cols267 || []).forEach(function (b) { OB.gdel(SOLID, b); }); o.lights = []; o.smoke = null; }
  Object.keys(LMBUILD).forEach(function (k) { var f = LMBUILD[k]; LMBUILD[k] = function (o, p) { lid(p); var cap = window.CAPCOL267 = [];
    try { f.apply(this, arguments); } finally { window.CAPCOL267 = null; }
    o.cols267 = cap; o.id267 = lid(p); if (ED) { o.pos267 = posOf([{ m: o.m, s: 0, e: o.m.n }, { m: o.glow, s: 0, e: o.glow.n }]); o.cb267 = bbOf(o.pos267); }
    if (p.gone267) hideLM(o); }; });
  POIS.forEach(function (p) { if (LMBUILD[p.k]) placeP(p); });
  var bl = buildLandmarks; buildLandmarks = function () { if (!LMK.length) POIS.forEach(function (p) { if (LMBUILD[p.k]) placeP(p); }); return bl.apply(this, arguments); };
  if (typeof rideUses === 'function') { var ru = rideUses; rideUses = function () { return ru.apply(this, arguments).filter(function (u) { return !(u.rideP && u.rideP.gone267); }); }; }
  /* what the game's own landmark builder does to two of them after building (update 172): kept the same here */
  function post(o) { var p = o.p;
    if (p.k === 'dodgems') { var w = 11, d = 7, y = p.h, n = 0; o.parts.forEach(function (q) { var k = n++; q.f = function (t) { var u = t * 0.35 + k * 1.05, x = Math.sin(u * 1.3 + k) * (w - 2), z = Math.sin(u * 0.9 + k * 2) * (d - 2), vx = Math.cos(u * 1.3 + k) * 1.3 * (w - 2), vz = Math.cos(u * 0.9 + k * 2) * 0.9 * (d - 2); return MD(p.x + x, y, p.z + z, Math.atan2(vx, vz), 0, 0); }; }); }
    if (p.k === 'flume' && typeof flumeAt === 'function') { var lg = new R3.Mesh(); boxC(lg, -1.5, 0, -0.85, 1.5, 0.55, 0.85, '#6a4424'); boxC(lg, -1.2, 0.2, -0.65, 1.2, 0.62, 0.65, '#2a1a10'); boxC(lg, -1.75, 0.1, -0.7, -1.4, 0.9, 0.7, '#7a5030'); boxC(lg, 1.4, 0.1, -0.7, 1.75, 0.9, 0.7, '#7a5030');
      var lm = lg.upload(); o.flLog = lm; o.parts.push({ m: lm, f: function (t) { var c = t % 18, a = flumeAt(p, c < 1 ? 1 : c); return MD(a.x, a.h + 0.05, p.z, Math.PI / 2, 0, -Math.atan(a.sl)); } }); } }
  /* build one landmark again where its change puts it (the editor) */
  OB.rebuildLM = function (p) { for (var i = LMK.length - 1; i >= 0; i--) { var o = LMK[i]; if (o.p !== p) continue; (o.cols267 || []).forEach(function (b) { OB.gdel(SOLID, b); }); [o.m, o.glow].forEach(function (m) { if (m && m.free) try { m.free(); } catch (e) {} }); LMK.splice(i, 1); }
    placeP(p); var f = LMBUILD[p.k]; if (!f) return; var o2 = LM(p); f(o2, p); o2.m = o2.m.n ? o2.m.upload() : null; o2.glow = o2.glow.n ? o2.glow.upload() : null; post(o2); };

  /* ---- Ejaculand's lawn pieces (update 200) ---- */
  var PL = window.EJ200, ALL = PL ? PL.slice() : [];
  function jid(o) { if (o.x0 === undefined) { o.x0 = o.x; o.z0 = o.z; o.a0 = o.a; } return 'J:' + o.k + '@' + r10(o.x0) + ',' + r10(o.z0); }
  function applyPL() { if (!PL) return; PL.length = 0; ALL.forEach(function (o) { var q = E.objs[jid(o)], T = q && q.length ? q : [0, 0, 0]; o.x = o.x0 + T[0]; o.z = o.z0 + T[1]; o.a = o.a0 + (T[2] || 0); o.gone267 = q === 0 ? 1 : 0; if (q !== 0) PL.push(o); }); }
  applyPL();
  var cur = null, items = [];
  window.EJITEM267 = function (o, m, g, parts) { if (!cur) items = []; cur = o; items.push(o); o.r267 = { m: m, g: g, m0: m.n, g0: g.n }; o.cols267 = window.CAPCOL267 = []; };
  window.EJDONE267 = function (m, g) { window.CAPCOL267 = null; items.forEach(function (o, i) { var nx = items[i + 1], R = o.r267; R.m1 = nx ? nx.r267.m0 : m.n; R.g1 = nx ? nx.r267.g0 : g.n;
      if (ED) { o.pos267 = posOf([{ m: m, s: R.m0, e: R.m1 }, { m: g, s: R.g0, e: R.g1 }]); o.cb267 = bbOf(o.pos267); } }); cur = null; };
  OB.rebuildEJ = function () { ALL.forEach(function (o) { (o.cols267 || []).forEach(function (b) { OB.gdel(SOLID, b); }); o.cols267 = []; o.pos267 = null; }); applyPL(); if (window.EJ200REBUILD) EJ200REBUILD(); };

  /* ---- for the editor ---- */
  var NM = { picnic: 'picnic court', bouncy: 'bouncy castle', minicar: 'mini carousel', inflate: 'giant inflatable Cumhead', topiary: 'topiary garden', photo: 'photo board', ticket: 'ticket booth', stage: 'bandstand' };
  var LN = { runway: 'runway', terminal: 'airport terminal', hangar: 'hangar', tower: 'control tower', fountain2: 'fountain', statue: 'statue', coaster: 'Load Coaster', ferris: 'ferris wheel', bigtop: 'big top', dropper: 'drop tower', carousel: 'carousel', flume: 'log flume', teacups: 'teacups', swings: 'swing ride', pirate: 'pirate ship', helter: 'helter skelter', dodgems: 'dodgems', ghost: 'ghost train', stalls: 'game stalls', food: 'food stalls', steve: 'Steve statue', mirrors: 'hall of mirrors', balloons: 'balloons', arcadehall: 'arcade hall', gate: 'Ejaculand gate', clock: 'clock tower', pierend: 'pier end', crane: 'crane', containers: 'containers', chimney: 'chimney', crane2: 'crane', lighthouse: 'lighthouse', volcano: 'volcano', hut: 'hut', manhole: 'manhole', helipad: 'helipad', boats: 'boats', mast: 'mast', turbine: 'wind turbine', windmill: 'windmill' };
  var XC = null, XK = '', XV = 0;
  OB.extraObjs = function () { var key = LMK.length + '/' + XV; if (XC && XK === key) return XC; var out = [];
    LMK.forEach(function (o) { if (o.gone267 || !o.pos267 || !o.cb267) return; var p = o.p; out.push({ id: o.id267, pos: o.pos267, cb: o.cb267, px: p.x, pz: p.z, nm: p.name || LN[p.k] || p.k, noTurn: 1, lm: 1 }); });
    ALL.forEach(function (o) { if (o.gone267 || !o.pos267 || !o.cb267) return; out.push({ id: jid(o), pos: o.pos267, cb: o.cb267, px: o.x, pz: o.z, nm: NM[o.k] || o.k }); });
    XC = out; XK = key; return out; };
  OB.setExtra = function (id, v) { XV++; if (v === undefined) delete E.objs[id]; else E.objs[id] = v;
    if (id.charAt(0) === 'L') { for (var i = 0; i < POIS.length; i++) { var p = POIS[i]; if (LMBUILD[p.k] && lid(p) === id) { OB.rebuildLM(p); if (p.gone267) { var o = LMK.filter(function (q) { return q.p === p; })[0]; if (o) hideLM(o); } return; } } }
    if (id.charAt(0) === 'J') OB.rebuildEJ(); };
})();
