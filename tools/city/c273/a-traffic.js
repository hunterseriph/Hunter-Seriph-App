/* ---------- update 273: the traffic drives on the left, and the traffic lights work.
   - Every junction with traffic lights runs them in turn: the roads that cross straight over each other get green
     together (10 s), then amber (3 s), then red, a short all-red, then the other roads. Each junction starts at its
     own point in the cycle.
   - The lights show it: the lit lamp on each traffic light is the real one for the road it faces, wherever the light
     has been moved to in the CCN Editor (a removed light shows nothing).
   - Cars stop at the line before the crossing on red, and on amber unless they are too close to stop; they go on
     green. ---------- */
(function () {
  if (!window.R3 || !R3.ok || !window.OBJ267) return;
  OBJ267.rec = true; // every street is noted as objects now: that is where each traffic light is
  var STY = /downtown|redlight|cafe|suburb|labs|docks|industrial/, GRN = 10, AMB = 3, ALL = 1.5, PH = GRN + AMB + ALL, CACHE = {};
  function live(nd) { return nd.e.filter(function (ei) { var E = RE[ei]; return E && !E.off && !E.track; }); }
  function axis(E, ni) { var p = edgeAt(E, Math.min(4, E.len / 2), E.b === ni, 0), a = Math.atan2(p.dx, p.dz); a = ((a % Math.PI) + Math.PI) % Math.PI; return a; }
  /* which roads at a junction go green together */
  function plan(ni) { var nd = RN[ni]; if (!nd) return null; var L = live(nd), key = L.join(','); var c = CACHE[ni]; if (c && c.key === key) return c.p;
    var p = null; if (L.length >= 3 && STY.test(dAt(nd.x, nd.z).style)) { var ax = L.map(function (ei) { return axis(RE[ei], ni); }), g = {}, a0 = ax[0], n = 0;
      L.forEach(function (ei, i) { var d = Math.abs(ax[i] - a0); d = Math.min(d, Math.PI - d); g[ei] = d < 0.6 ? 0 : 1; if (g[ei]) n++; });
      if (!n) L.forEach(function (ei, i) { g[ei] = i; }); var np = 0; for (var k in g) np = Math.max(np, g[k] + 1);
      var h = Math.sin(ni * 12.9898) * 43758.5453; p = { g: g, n: np, off: (h - Math.floor(h)) * np * PH }; }
    CACHE[ni] = { key: key, p: p }; return p; }
  /* 'g', 'a' or 'r' for the road ei coming into junction ni (null: no lights there) */
  var SIG = window.SIG273 = function (ni, ei) { var p = plan(ni); if (!p || p.g[ei] === undefined) return null; var t = ((G.t || 0) + p.off) % (p.n * PH), ph = Math.floor(t / PH), w = t - ph * PH; if (ph !== p.g[ei]) return 'r'; return w < GRN ? 'g' : w < GRN + AMB ? 'a' : 'r'; };
  /* how far a traffic car may still go before its line (99: carry on) */
  window.SIGSTOP273 = function (v, A) { if (!A.E || A.turn) return 99; var nd = RN[A.back ? A.E.a : A.E.b]; if (!nd) return 99; var st = SIG(nd.i, A.E.i); if (!st || st === 'g') return 99;
    var stopS = Math.min(A.E.len * 0.45, A.E.w * 0.75 + 3.4), toLine = A.E.len - stopS - A.s; if (toLine < -0.3) return 99;
    var sp = Math.max(0, A.sp || 0); if (sp > 3 && toLine < sp * sp / (2 * (st === 'a' ? 7 : 11)) + 0.5) return 99; return toLine + 2.2; };
  /* which road a traffic light is for: wherever it stands now (moved or turned in the editor), the junction nearest
     it and the road it faces down, so it always shows the lights for the cars that can see it */
  function nearNodes(x, z, r) { var seen = {}, out = []; near(EGRID, x, z, r).forEach(function (E) { [E.a, E.b].forEach(function (ni) { if (seen[ni]) return; seen[ni] = 1; var n = RN[ni]; if (Math.hypot(n.x - x, n.z - z) < r) out.push(n); }); }); return out; }
  function assign(L) { var best = null, bd = 36; nearNodes(L.x, L.z, 36).forEach(function (n) { if (!plan(n.i)) return; var d = Math.hypot(n.x - L.x, n.z - L.z); if (d < bd) { bd = d; best = n; } });
    if (!best) return null; var f = [Math.sin(L.a), Math.cos(L.a)], be = null, ba = 9; live(best).forEach(function (ei) { var E = RE[ei], p = edgeAt(E, Math.min(4, E.len / 2), E.b === best.i, 0), d = Math.acos(clamp(p.dx * f[0] + p.dz * f[1], -1, 1)); if (d < ba) { ba = d; be = ei; } });
    return be === null ? null : { ni: best.i, ei: be }; }
  function lightOf(L) { var n = RN[L.w273 ? L.w273.ni : L.ni], key = n ? n.e.join(',') : ''; if (L.k273 !== key || L.w273 === undefined) { L.w273 = assign(L); L.k273 = key; } return L.w273; }
  /* the roads into lit junctions near (x, z) that no traffic light faces (the CCN Editor shows them) */
  /* traffic lights put in with the editor */
  function propLights() { var out = []; if (window.ED265 && ED265.props) ED265.props.forEach(function (q) { if (q.k !== 'tlight') return; var L = q._L273; if (!L || L.x !== q.x || L.z !== q.z || L.a !== (q.a || 0)) { L = q._L273 = { x: q.x, z: q.z, a: q.a || 0 }; } L.y = groundY(q.x, q.z); out.push(L); }); return out; }
  window.SIGMISS273 = function (x, z, r) { var have = {}, out = []; for (var k in CHUNKS) (CHUNKS[k].tl273 || []).forEach(function (L) { var w = lightOf(L); if (w) have[w.ni + ':' + w.ei] = 1; }); propLights().forEach(function (L) { var w = lightOf(L); if (w) have[w.ni + ':' + w.ei] = 1; });
    RN.forEach(function (n) { if (Math.hypot(n.x - x, n.z - z) > r || !plan(n.i) || !CHUNKS[chunkKey(Math.floor(n.x / CS), Math.floor(n.z / CS))]) return; live(n).forEach(function (ei) { if (have[n.i + ':' + ei]) return; var E = RE[ei], p = edgeAt(E, Math.min(E.len - 1, E.w * 0.75 + 2.2), E.b === n.i, E.w / 2 + 1); out.push({ ni: n.i, ei: ei, x: p.x, z: p.z, d: Math.hypot(p.x - x, p.z - z) }); }); });
    return out.sort(function (a, b) { return a.d - b.d; }); };
  /* the lit lamps */
  var LENS = null; function lens() { return LENS || (LENS = ['#ff2630', '#ffb030', '#3aff7a'].map(function (col) { var m = new R3.Mesh(); ell(m, 0, 0, 0.165, 0.09, 0.09, 0.035, col, 8, 3); return m.upload(); })); }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var cx = CAM.x, cz = CAM.z, LN = lens();
    propLights().forEach(function (L) { if (Math.abs(L.x - cx) > 200 || Math.abs(L.z - cz) > 200) return; var w = lightOf(L); if (!w) return; var st = SIG(w.ni, w.ei); if (!st) return; var n = st === 'r' ? 0 : st === 'a' ? 1 : 2; R3.draw(LN[n], ATT, { m: MD(L.x, L.y + 2.95 - n * 0.3, L.z, L.a, 0, 0), lit: false }); });
    for (var k in CHUNKS) { var C = CHUNKS[k]; if (!C.tl273 || !C.tl273.length || Math.abs(C.x - cx) > 200 || Math.abs(C.z - cz) > 200) continue;
      for (var i = 0; i < C.tl273.length; i++) { var L = C.tl273[i], w = lightOf(L); if (!w) continue; var st = SIG(w.ni, w.ei); if (!st) continue; var n = st === 'r' ? 0 : st === 'a' ? 1 : 2; R3.draw(LN[n], ATT, { m: MD(L.x, L.y + 2.95 - n * 0.3, L.z, L.a, 0, 0), lit: false }); } } };
})();
