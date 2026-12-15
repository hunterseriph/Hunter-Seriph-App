/* ---------- update 267: CCN Editor 3 (his ask: "i need to be able to move ANY asset even if it is already in the game
   file, when deleting an asset i need to be able to click on it and it highlights the full thing ... things like trees
   need to be one solid asset, the road straightening and path placement and park placement is too blocky")
   - Everything the city builds for itself (each tree, bush, rock, lamp, bench, bin, sign, traffic light, bus stop, car
     park, house, shop, tower block...) is noted as ONE object while its street is built, under a name that is the same
     every time, so the editor can light the whole thing up, move it, turn it or take it away, and the game does the same
     from the saved changes (window.CCNEDITS.objs: { name: 0 to take it away, [dx, dz, turn] to move it }). Its collision,
     its seat and its light go with it.
   - Buildings move whole (the doors, shops and homes with them).
   - Paths, pavements, paving, grass, dirt, sand and car park ground drawn in the editor (CCNEDITS.surf) are laid on the
     ground with smooth edges and an optional stone edge, not in 4 m squares.
   - The road changes (road-early.js) are put in once more now the map is ready. ---------- */
(function () {
  if (!window.R3 || !R3.ok || typeof buildChunk !== 'function') return;
  var E = window.CCNEDITS || (window.CCNEDITS = {}); if (!E.objs || Array.isArray(E.objs)) E.objs = {}; if (!E.surf) E.surf = [];
  var ED = !!window.CCNEDIT265, SD = 16, API = window.OBJ267 = { E: E }, REC = null, MP = R3.Mesh.prototype, ATT = API.ATT = {};
  function r10(v) { return Math.round(v * 10); }
  if (!E.kerb || Array.isArray(E.kerb)) E.kerb = {};
  function anyObj() { for (var k in E.objs) if (k.charAt(0) !== 'B') return true; return Object.keys(E.kerb).length > 0; }
  API.rec = ED || anyObj() || E.surf.length > 0;

  /* ---- noting what each piece is while a street is built ---- */
  var MC = R3.Mesh; R3.Mesh = function () { MC.apply(this, arguments); if (REC && REC.ms.length < 16) REC.ms.push(this); }; R3.Mesh.prototype = MC.prototype;
  ['quad', 'quadN', 'tri'].forEach(function (k) { var f = MP[k]; MP[k] = function () { var R = REC, c = R && R.cur; if (c && c.mi.indexOf(this) < 0) { c.mi.push(this); c.s.push(this.n); } return f.apply(this, arguments); }; });
  var NAMED = { tree: 1, treeLo: 1, palm: 1, sfDraw: 1, kpDraw: 1, building: 1, carpark: 1, kerbSeg: 1 };
  function idOf(nm, a) { switch (nm) { case 'kerbSeg': return 'R@' + r10((a[1] + a[3]) / 2) + ',' + r10((a[2] + a[4]) / 2); case 'tree': case 'treeLo': case 'palm': return 'T@' + r10(a[1]) + ',' + r10(a[3]); case 'sfDraw': return 'S:' + a[1] + '@' + r10(a[2]) + ',' + r10(a[4]); case 'kpDraw': return 'K:' + a[0] + '@' + r10(a[1]) + ',' + r10(a[3]); case 'building': return 'B' + a[4].i; case 'carpark': return 'P' + a[1].i; } return null; }
  function pivOf(nm, a) { switch (nm) { case 'kerbSeg': return [(a[1] + a[3]) / 2, (a[2] + a[4]) / 2]; case 'tree': case 'treeLo': case 'palm': return [a[1], a[3]]; case 'sfDraw': return [a[2], a[4]]; case 'kpDraw': return [a[1], a[3]]; case 'building': var b = a[4]; return [(b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2]; case 'carpark': var c = a[1]; return [(c.x0 + c.x1) / 2, (c.z0 + c.z1) / 2]; } return null; }
  function dyAt(x, z, dx, dz) { try { return groundY(x + dx, z + dz) - groundY(x, z); } catch (e) { return 0; } }
  function wrap(nm) { var f = window[nm]; if (typeof f !== 'function') return; window[nm] = function () { var R = REC; if (!R || !R.on || R.cur) return f.apply(this, arguments);
      var a = arguments, id = NAMED[nm] ? idOf(nm, a) : null, pv = NAMED[nm] ? pivOf(nm, a) : null, mv = null;
      if (nm === 'kpDraw') { var q = E.objs[id]; if (q === 0) return false; if (q && q.length) { mv = q; a = Array.prototype.slice.call(arguments); var dy = dyAt(a[1], a[3], q[0], q[1]); a[1] += q[0]; a[3] += q[1]; a[2] += dy; a[4] = (a[4] || 0) + (q[2] || 0); } }
      /* update 267: a piece of kerb, made shorter or longer at either end (CCNEDITS.kerb { name: [start, end] in metres, below 0 is longer }) or taken away */
      var kb = null; if (nm === 'kerbSeg') { if (E.objs[id] === 0) return; a = Array.prototype.slice.call(arguments); kb = [a[1], a[2], a[3], a[4]]; var t = E.kerb[id]; if (t && t.length) { var dx = a[3] - a[1], dz = a[4] - a[2], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L; if (L - t[0] - t[1] < 0.05) return; a[1] += ux * t[0]; a[2] += uz * t[0]; a[3] -= ux * t[1]; a[4] -= uz * t[1]; } }
      var g = { nm: nm, id: id, kerb: kb, tl: window.TLNEXT267 || null, pv: pv, mi: [], s: [], e: null, cols: [], seats: [], argMv: mv, bo: nm === 'building' ? a[4] : nm === 'carpark' ? a[1] : null }; window.TLNEXT267 = null; R.cur = g; var r;
      try { r = f.apply(this, a); } finally { R.cur = null; g.e = g.mi.map(function (m) { return m.n; }); g.ret = r; R.prims.push(g); R.last = g; } return r; }; }
  ['tree', 'treeLo', 'palm', 'sfDraw', 'kpDraw', 'building', 'carpark', 'kerbSeg', 'boxR', 'tub', 'ell', 'boxC', 'boxT', 'bxp', 'standQ', 'disc'].forEach(wrap);
  ['addPost', 'addBox'].forEach(function (nm) { var f = window[nm]; window[nm] = function () { var b = f.apply(this, arguments), R = REC; if (window.CAPCOL267 && b) CAPCOL267.push(b); /* update 277: rides and park pieces note theirs too */ if (R && R.on && b) { var g = R.cur || R.last; if (g) g.cols.push(b); } return b; }; });
  if (typeof addSeat === 'function') { var as = addSeat; addSeat = function () { var n0 = SEATS.length, r = as.apply(this, arguments), R = REC; if (R && R.on && SEATS.length > n0) { var g = R.cur || R.last; if (g) g.seats.push(SEATS[SEATS.length - 1]); } return r; }; }

  /* ---- once the street is built: the pieces become objects, and the changes go on ---- */
  function bbOf(g) { var bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], n = 0; for (var k = 0; k < g.mi.length; k++) { var a = g.mi[k].a; if (!a) continue; for (var v = g.s[k]; v < g.e[k]; v++) { var o = v * SD, x = a[o], y = a[o + 1], z = a[o + 2]; if (x < bb[0]) bb[0] = x; if (y < bb[1]) bb[1] = y; if (z < bb[2]) bb[2] = z; if (x > bb[3]) bb[3] = x; if (y > bb[4]) bb[4] = y; if (z > bb[5]) bb[5] = z; n++; } } return n ? bb : null; }
  function touch(a, b, t) { return a[0] - t < b[3] && b[0] - t < a[3] && a[2] - t < b[5] && b[2] - t < a[5] && a[1] - t < b[4] && b[1] - t < a[4]; }
  function uni(a, b) { return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3]), Math.max(a[4], b[4]), Math.max(a[5], b[5])]; }
  function finalize(R) { R.fin = 1; var objs = [], cur = null;
    R.prims.forEach(function (g) { g.bb = bbOf(g); if (!g.bb) return; var kd = g.id ? g.id.charAt(0) : 'A';
      if (cur && g.id && cur.id === g.id) { add(cur, g); return; }
      if (cur && !g.id && cur.kd !== 'B' && cur.kd !== 'P' && cur.kd !== 'K' && cur.kd !== 'R' && touch(cur.bb, g.bb, 0.6)) { var u = uni(cur.bb, g.bb); if (Math.max(u[3] - u[0], u[5] - u[2]) < 24) { add(cur, g); return; } }
      var pv = g.pv || [(g.bb[0] + g.bb[3]) / 2, (g.bb[2] + g.bb[5]) / 2];
      cur = { id: g.id || (g.nm + '@' + r10(pv[0]) + ',' + r10(pv[1])), kd: kd, nm: g.nm, px: pv[0], pz: pv[1], r: [], bb: g.bb, cols: [], seats: [], rets: [], argMv: g.argMv, bo: g.bo, kerb: g.kerb, tl: g.tl }; objs.push(cur); add(cur, g, true); });
    function add(o, g, first) { if (!first) o.bb = uni(o.bb, g.bb); if (g.tl && !o.tl) o.tl = g.tl; for (var k = 0; k < g.mi.length; k++) if (g.e[k] > g.s[k]) o.r.push({ m: g.mi[k], s: g.s[k], e: g.e[k] }); o.cols = o.cols.concat(g.cols); o.seats = o.seats.concat(g.seats); if (g.ret && typeof g.ret === 'object' && g.ret.x !== undefined && g.nm === 'sfDraw') o.rets.push(g.ret); }
    var seen = {}; objs.forEach(function (o) { if (seen[o.id]) { seen[o.id]++; o.id += '#' + seen[o.id]; } else seen[o.id] = 1; });
    objs.forEach(function (o) { var q = E.objs[o.id]; o.q = q;
      if (o.kd !== 'B' && !o.argMv) { if (q === 0) { if (ED) { o.pos = posOf(o); o.cb = curBB(o); } hideV(o); } else if (q && q.length) moveV(o, q); }
      if (q === 0) o.rets.forEach(function (L) { L.gone267 = 1; }); else if (q && q.length && o.kd !== 'K') o.rets.forEach(function (L) { var p = rot(L.x, L.z, o.px, o.pz, q); L.y += dyAt(o.px, o.pz, q[0], q[1]); L.x = p[0]; L.z = p[1]; });
      attach(o, R.first);
      if (ED && !o.pos) { o.pos = posOf(o); o.cb = curBB(o); } });
    R.tls = []; objs.forEach(function (o) { var L = o.tl, q = o.q; if (!L || q === 0) return; var T = q && q.length ? q : [0, 0, 0], p = rot(L.x, L.z, o.px, o.pz, T); R.tls.push({ ni: L.ni, ei: L.ei, x: p[0], y: L.y + (q && q.length ? dyAt(o.px, o.pz, T[0], T[1]) : 0), z: p[1], a: L.a + (T[2] || 0) }); });
    R.objs = objs; }
  function rot(x, z, px, pz, q) { var c = Math.cos(q[2] || 0), s = Math.sin(q[2] || 0), X = x - px, Z = z - pz; return [px + q[0] + X * c + Z * s, pz + q[1] - X * s + Z * c]; }
  function hideV(o) { o.r.forEach(function (r) { var a = r.m.a; if (!a) return; for (var v = r.s; v < r.e; v++) { var b = v * SD; a[b] = 0; a[b + 1] = -2000; a[b + 2] = 0; } }); o.hid = 1; }
  function moveV(o, q) { var c = Math.cos(q[2] || 0), s = Math.sin(q[2] || 0), dy = dyAt(o.px, o.pz, q[0], q[1]);
    o.r.forEach(function (r) { var a = r.m.a; if (!a) return; for (var v = r.s; v < r.e; v++) { var b = v * SD, X = a[b] - o.px, Z = a[b + 2] - o.pz, nx = a[b + 12], nz = a[b + 14];
      a[b] = o.px + q[0] + X * c + Z * s; a[b + 2] = o.pz + q[1] - X * s + Z * c; a[b + 1] += dy; a[b + 12] = nx * c + nz * s; a[b + 14] = -nx * s + nz * c; } }); }
  function posOf(o) { var n = 0; o.r.forEach(function (r) { n += r.e - r.s; }); var P = new Float32Array(n * 3), w = 0; o.r.forEach(function (r) { var a = r.m.a; for (var v = r.s; v < r.e; v++) { var b = v * SD; P[w++] = a ? a[b] : 0; P[w++] = a ? a[b + 1] : 0; P[w++] = a ? a[b + 2] : 0; } }); return P; }
  function curBB(o) { var P = o.pos, bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (var i = 0; i < P.length; i += 3) { if (P[i + 1] < -1000) continue; for (var k = 0; k < 3; k++) { if (P[i + k] < bb[k]) bb[k] = P[i + k]; if (P[i + k] > bb[k + 3]) bb[k + 3] = P[i + k]; } } return bb[0] < 1e8 ? bb : null; }

  /* ---- what goes with an object: its collision and its seat ---- */
  function gdel(Gd, o) { for (var j = Math.floor(o.z0 / BG); j <= Math.floor(o.z1 / BG); j++) for (var i = Math.floor(o.x0 / BG); i <= Math.floor(o.x1 / BG); i++) { var L = Gd[j * BGW + i]; if (!L) continue; var k = L.indexOf(o); if (k >= 0) L.splice(k, 1); } }
  API.gdel = gdel;
  function attach(o, first) { if (!first) return; var A = ATT[o.id] = { px: o.px, pz: o.pz, kd: o.kd, cols: [], seats: [] }, q = o.q, sh = o.kd === 'B' && q && q.length ? q : null;
    var bx = o.bb, tol = 3; if (o.argMv) bx = [bx[0] - o.argMv[0], bx[1], bx[2] - o.argMv[1], bx[3] - o.argMv[0], bx[4], bx[5] - o.argMv[1]];
    o.cols.forEach(function (b) { var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; if (o.kd !== 'B' && (cx < bx[0] - tol || cx > bx[3] + tol || cz < bx[2] - tol || cz > bx[5] + tol)) return;
      var base = { x0: b.x0, z0: b.z0, x1: b.x1, z1: b.z1, y0: b.y0, y1: b.y1, x: b.x, z: b.z }; if (sh) { base.x0 -= sh[0]; base.x1 -= sh[0]; base.z0 -= sh[1]; base.z1 -= sh[1]; if (b.post) { base.x -= sh[0]; base.z -= sh[1]; } }
      A.cols.push({ b: b, base: base, inG: true }); });
    o.seats.forEach(function (s) { A.seats.push({ s: s, base: { x: s.x, z: s.z, a: s.a, y: s.y }, on: true }); });
    API.place(o.id, q); }
  /* put an object's collision and seat where its change says (from where the city first had them) */
  API.place = function (id, q) { var A = ATT[id]; if (!A) return; var gone = q === 0, T = q && q.length ? q : [0, 0, 0], dy = gone ? 0 : dyAt(A.px, A.pz, T[0], T[1]);
    A.cols.forEach(function (c) { var b = c.b, B = c.base; if (c.inG) { gdel(SOLID, b); c.inG = false; } if (gone) return;
      if (b.post) { var p = rot(B.x, B.z, A.px, A.pz, T), r = b.r; b.x = p[0]; b.z = p[1]; b.x0 = p[0] - r; b.x1 = p[0] + r; b.z0 = p[1] - r; b.z1 = p[1] + r; }
      else { var cs = [[B.x0, B.z0], [B.x1, B.z0], [B.x1, B.z1], [B.x0, B.z1]].map(function (k) { return rot(k[0], k[1], A.px, A.pz, T); }); b.x0 = Math.min.apply(null, cs.map(function (k) { return k[0]; })); b.x1 = Math.max.apply(null, cs.map(function (k) { return k[0]; })); b.z0 = Math.min.apply(null, cs.map(function (k) { return k[1]; })); b.z1 = Math.max.apply(null, cs.map(function (k) { return k[1]; })); }
      b.y0 = B.y0 + dy; b.y1 = B.y1 + dy; gridAdd(SOLID, b.x0, b.z0, b.x1, b.z1, b); c.inG = true; });
    A.seats.forEach(function (c) { var s = c.s, B = c.base, k0 = Math.round(s.x * 2) + ',' + Math.round(s.z * 2); if (SEATG[k0] === s) delete SEATG[k0]; var i = SEATS.indexOf(s); if (i >= 0) SEATS.splice(i, 1); if (gone) return;
      var p = rot(B.x, B.z, A.px, A.pz, T); s.x = p[0]; s.z = p[1]; s.a = B.a + (T[2] || 0); s.y = B.y + dy; SEATS.push(s); SEATG[Math.round(s.x * 2) + ',' + Math.round(s.z * 2)] = s; }); };

  /* ---- buildings: moved or taken away before the city is built ---- */
  function bldEdit(b, q) { if (!b.b267) b.b267 = { x0: b.x0, z0: b.z0, x1: b.x1, z1: b.z1, y0: b.y0, solid: b.solid, inG: b.solid };
    var B = b.b267; if (B.inG) { gdel(BGRID, b); B.inG = false; }
    var dx = q && q.length ? q[0] : 0, dz = q && q.length ? q[1] : 0; b.x0 = B.x0 + dx; b.x1 = B.x1 + dx; b.z0 = B.z0 + dz; b.z1 = B.z1 + dz;
    if (dx || dz) { try { b.y0 = Math.min(groundY(b.x0 + 0.5, b.z0 + 0.5), groundY(b.x1 - 0.5, b.z0 + 0.5), groundY(b.x0 + 0.5, b.z1 - 0.5), groundY(b.x1 - 0.5, b.z1 - 0.5)); } catch (e) {} } else b.y0 = B.y0;
    b.solid = q === 0 ? false : B.solid; b.gone267 = q === 0 ? 1 : 0; if (b.solid) { gridAdd(BGRID, b.x0, b.z0, b.x1, b.z1, b); B.inG = true; } }
  API.bldEdit = bldEdit;
  Object.keys(E.objs).forEach(function (k) { if (k.charAt(0) !== 'B') return; var b = BLD[+k.slice(1)]; if (b) bldEdit(b, E.objs[k]); });

  /* ---- smooth ground: paths and areas ---- */
  var SMAT = API.SMAT = { pave: ['pave', 0, 1], paver: ['paver', 0, 1], grass: ['grass', 1, 0], field: ['field', 1, 0], dirt: ['dirt', 0, 0], sand: ['sand', 0, 0], concrete: ['concrete', 0, 1], tarmac: ['asphalt', 0, 1] };
  function chaikin(P, closed, it) { for (var n = 0; n < it; n++) { if (P.length < 3) return P; var Q = []; if (!closed) Q.push(P[0]); for (var i = 0; i < P.length - (closed ? 0 : 1); i++) { var a = P[i], b = P[(i + 1) % P.length]; Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } if (!closed) Q.push(P[P.length - 1]); P = Q; } return P; }
  API.shape = function (S) { if (!S._sh || S._shk !== JSON.stringify(S.p) + S.c) { S._sh = chaikin(S.p.map(function (p) { return [p[0], p[1]]; }), !!S.c, S.sm === 0 ? 0 : 2); S._shk = JSON.stringify(S.p) + S.c; var bb = [1e9, 1e9, -1e9, -1e9]; S._sh.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); }); S._bb = bb; } return S._sh; };
  function segD(x, z, a, b) { var vx = b[0] - a[0], vz = b[1] - a[1], l2 = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / l2)); return Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t); }
  /* how far inside (below 0) or outside a path or area a point is */
  API.sdf = function (S, x, z, segs) { var P = API.shape(S), L = segs || P, d = 1e9, i;
    if (!S.c) { for (i = 0; i < L.length - 1; i++) { var e = segD(x, z, L[i], L[i + 1]); if (e < d) d = e; } return d - (S.w || 2) / 2; }
    var ins = false; for (i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; var e2 = segD(x, z, a, b); if (e2 < d) d = e2; if ((a[1] > z) !== (b[1] > z) && x < a[0] + (z - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) ins = !ins; } return ins ? -d : d; };
  function surfDraw(M0, NAT, x0, z0, CS2) { var list = E.surf; if (!list || !list.length) return; var up = [0, 1, 0], g = 0.5, N = Math.round(CS2 / g);
    list.forEach(function (S, si) { if (!S || !S.p || S.p.length < 2 || S.gone) return; var P = API.shape(S), pad = (S.c ? 0 : (S.w || 2) / 2) + 1.2, bb = S._bb; if (bb[2] + pad < x0 || bb[0] - pad > x0 + CS2 || bb[3] + pad < z0 || bb[1] - pad > z0 + CS2) return;
      var mt = SMAT[S.m] || SMAT.pave, d = dAt(Math.max(x0, Math.min(x0 + CS2, (bb[0] + bb[2]) / 2)), Math.max(z0, Math.min(z0 + CS2, (bb[1] + bb[3]) / 2))), T = TL(S.m === 'pave' ? groundTile(K_PAVE, d) : mt[0]), M = M0 /* the natural ground (NAT) is drawn pushed back, so grass laid on top goes in with the rest */, TB = TL('kerb'), OFF = 0.034 + Math.min(si, 10) * 0.0008, bord = S.b === undefined ? mt[2] : S.b;
      var i0 = Math.max(0, Math.floor((bb[0] - pad - x0) / g)), i1 = Math.min(N, Math.ceil((bb[2] + pad - x0) / g)), j0 = Math.max(0, Math.floor((bb[1] - pad - z0) / g)), j1 = Math.min(N, Math.ceil((bb[3] + pad - z0) / g)); if (i1 <= i0 || j1 <= j0) return;
      var segs = []; if (!S.c) for (var k = 0; k < P.length - 1; k++) { var a = P[k], b = P[k + 1]; if (Math.max(a[0], b[0]) < x0 + i0 * g - pad || Math.min(a[0], b[0]) > x0 + i1 * g + pad || Math.max(a[1], b[1]) < z0 + j0 * g - pad || Math.min(a[1], b[1]) > z0 + j1 * g + pad) continue; segs.push(a, b); }
      function F(x, z) { if (S.c) return API.sdf(S, x, z); var d2 = 1e9; for (var q = 0; q < segs.length; q += 2) { var e = segD(x, z, segs[q], segs[q + 1]); if (e < d2) d2 = e; } return d2 - (S.w || 2) / 2; }
      if (!S.c && !segs.length) return;
      var W = i1 - i0 + 1, V = new Float32Array(W * (j1 - j0 + 1)); for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) V[(j - j0) * W + (i - i0)] = F(x0 + i * g, z0 + j * g);
      function Y(x, z) { return groundY(x, z) + OFF; } function P3(p) { return [p[0], Y(p[0], p[1]), p[1]]; }
      function col(p) { return mt[1] ? cLit(Math.floor(p[0] / CT), Math.floor(p[1] / CT)) : lit(up); }
      var us = S.m === 'paver' ? 3 : CT;
      for (var j2 = j0; j2 < j1; j2++) for (var i2 = i0; i2 < i1; i2++) { var C = [[x0 + i2 * g, z0 + j2 * g], [x0 + (i2 + 1) * g, z0 + j2 * g], [x0 + (i2 + 1) * g, z0 + (j2 + 1) * g], [x0 + i2 * g, z0 + (j2 + 1) * g]], b0 = (j2 - j0) * W + (i2 - i0), f = [V[b0], V[b0 + 1], V[b0 + W + 1], V[b0 + W]];
        if (f[0] > 0 && f[1] > 0 && f[2] > 0 && f[3] > 0) continue;
        var out = [], cut = []; for (var q = 0; q < 4; q++) { var A = C[q], B = C[(q + 1) % 4], fa = f[q], fb = f[(q + 1) % 4]; if (fa <= 0) out.push(A); if ((fa <= 0) !== (fb <= 0)) { var t2 = fa / (fa - fb), pp = [A[0] + (B[0] - A[0]) * t2, A[1] + (B[1] - A[1]) * t2]; out.push(pp); cut.push(pp); } }
        for (var q3 = 1; q3 < out.length - 1; q3++) { var A2 = out[0], B2 = out[q3], C2 = out[q3 + 1], ca = col(A2); M.tri(P3(A2), P3(C2), P3(B2), [A2[0] / us, A2[1] / us, C2[0] / us, C2[1] / us, B2[0] / us, B2[1] / us], T, mt[1] ? ca : lit(up), up); }
        if (bord && cut.length === 2) { var p0 = cut[0], p1 = cut[1], ex = p1[0] - p0[0], ez = p1[1] - p0[1], el = Math.hypot(ex, ez) || 1, nx = ez / el, nz = -ex / el, mx = (p0[0] + p1[0]) / 2, mz = (p0[1] + p1[1]) / 2;
          if (F(mx + nx * 0.2, mz + nz * 0.2) < F(mx - nx * 0.2, mz - nz * 0.2)) { nx = -nx; nz = -nz; }
          var w = 0.22, h = 0.06, q0 = [p0[0] + nx * w, p0[1] + nz * w], q1 = [p1[0] + nx * w, p1[1] + nz * w], ya = Y(p0[0], p0[1]), yb = Y(p1[0], p1[1]);
          M0.quad([p0[0], ya + h, p0[1]], [p1[0], yb + h, p1[1]], [q1[0], Y(q1[0], q1[1]) + h, q1[1]], [q0[0], Y(q0[0], q0[1]) + h, q0[1]], uvR(el / 2, 0.15), TB, lit(up, 0.8), up);
          M0.quad([q0[0], Y(q0[0], q0[1]) + h, q0[1]], [q1[0], Y(q1[0], q1[1]) + h, q1[1]], [q1[0], groundY(q1[0], q1[1]) - 0.02, q1[1]], [q0[0], groundY(q0[0], q0[1]) - 0.02, q0[1]], uvR(el / 2, 0.1), TB, lit([nx, 0, nz], 0.7), [nx, 0, nz]); } } }); }
  API.surfDraw = surfDraw;

  /* ---- the chunk builder, wrapped ---- */
  if (typeof parkDress === 'function') { var pd = parkDress; parkDress = function (M0) { var r = pd.apply(this, arguments), R = REC; if (R) { R.M0 = M0; var NAT = R.ms[R.ms.indexOf(M0) + 1]; try { surfDraw(M0, NAT && NAT !== M0 ? NAT : M0, arguments[2], arguments[3], arguments[4]); } catch (e) { if (window.console) console.warn('surf267', e); } } return r; }; }
  if (typeof alleyDress === 'function') { var ad = alleyDress; alleyDress = function () { var r = ad.apply(this, arguments); if (REC) REC.ready = 1; return r; }; }
  var up0 = MP.upload; MP.upload = function () { var R = REC; if (R && R.on && !R.fin && (R.ready || this === R.M0)) { try { finalize(R); } catch (e) { R.fin = 1; if (window.console) console.warn('obj267', e); } } return up0.apply(this, arguments); };
  var bc = buildChunk; buildChunk = function (ci, cj) { var outer = REC, R = REC = { ms: [], prims: [], cur: null, last: null, on: API.rec, first: !SOLIDDONE[ci + ',' + cj], ci: ci, cj: cj }, C;
    try { C = bc.apply(this, arguments); } finally { REC = outer; }
    if (R.on && !R.fin) { try { finalize(R); } catch (e) {} }
    if (C && R.objs) { C.o267 = R.objs; C.tl273 = R.tls || []; if (C.lamps) C.lamps = C.lamps.filter(function (L) { return !L || !L.gone267; }); }
    return C; };
  /* a part of the city built again at once (the editor), not left empty for a moment */
  API.rebuild = function (x0, z0, x1, z1) { var ci0 = Math.floor((Math.min(x0, x1) - 1) / CS), ci1 = Math.floor((Math.max(x0, x1) + 1) / CS), cj0 = Math.floor((Math.min(z0, z1) - 1) / CS), cj1 = Math.floor((Math.max(z0, z1) + 1) / CS);
    window.DOORS267 = 1; var SP = window.SPOT267, n = CS / 4; if (SP) for (var cj2 = cj0; cj2 <= cj1; cj2++) for (var ci2 = ci0; ci2 <= ci1; ci2++) for (var tj = 0; tj < n; tj++) for (var ti = 0; ti < n; ti++) delete SP[(ci2 * n + ti) + ',' + (cj2 * n + tj)];
    for (var cj = cj0; cj <= cj1; cj++) for (var ci = ci0; ci <= ci1; ci++) { var k = chunkKey(ci, cj), C = CHUNKS[k]; if (!C) continue; var N = buildChunk(ci, cj); for (var f in C) { var v = C[f]; if (v && typeof v === 'object' && typeof v.free === 'function' && v !== N[f]) try { v.free(); } catch (e) {} } if (C.__up253) C.__up253.forEach(function (m) { try { if (m.free) m.free(); } catch (e) {} }); ['ch196', 'ch198'].forEach(function (f2) { var X = C[f2]; if (X && X !== N[f2]) ['m', 'g'].forEach(function (h) { if (X[h] && X[h].free) try { X[h].free(); } catch (e) {} }); }); CHUNKS[k] = N; } };

  /* ---- the roads once more, now the map is ready (an edge the game switched off for being off the road squares is on again if it was changed) ---- */
  try { if (window.ROAD267 && ROAD267.S) ROAD267(true); } catch (e) {}
})();
