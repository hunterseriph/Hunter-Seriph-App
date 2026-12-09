/* ---------- update 267: the CCN Editor fixes roads by changing the road map itself, so the smooth road surface, the
   kerbs, the crossings, the junctions, the traffic, the people on the pavements and the GPS all follow the change.
   window.CCNEDITS:
     rnode { node: [x, z] }                 a junction or road end moved (metres)
     redge { road: { p, w, off, z, k } }    p: the bends along it ([[x, z], ...], [] is dead straight), w: width in metres,
                                            off: 1 removes it, z: [start, end] zebra crossing (0 as the city has it, -1 none,
                                            a number: one that far from the end), k: kerbs (1 none, -1 along all of it)
     nadd [{ id, x, z }]                    new junctions and road ends
     radd [{ id, a, b, w, t }]              new roads between two of them (a and b: a node number or a new id; t: a track)
   ROAD267() puts them in; it can be run again (the editor runs it after every change). ---------- */
window.ROAD267 = function (late) {
  var E = window.CCNEDITS || {}, RNOD = E.rnode || {}, RED = E.redge || {}, NA = E.nadd || [], EA = E.radd || [];
  var S = window.ROAD267.S; if (!S) { if (!NA.length && !EA.length && !Object.keys(RNOD).length && !Object.keys(RED).length) return; S = window.ROAD267.S = { N: {}, X: {} }; }
  RN.forEach(function (n) { if (n.ox === undefined) { n.ox = n.x; n.oz = n.z; n.e0 = n.e.slice(); } });
  var liveN = {}; NA.forEach(function (q) { var n = S.N[q.id]; if (!n) { n = S.N[q.id] = { i: RN.length, x: q.x, z: q.z, e: [], e0: [], n267: q.id }; RN.push(n); } n.ox = q.x; n.oz = q.z; liveN[q.id] = 1; });
  function nd(r) { return typeof r === 'number' ? RN[r] : S.N[r]; }
  RN.forEach(function (n, i) { var q = n.n267 ? null : RNOD[i]; if (q) { n.x = q[0]; n.z = q[1]; } else { n.x = n.ox; n.z = n.oz; } });
  var liveE = {}; EA.forEach(function (q) { var a = nd(q.a), b = nd(q.b); if (!a || !b || a === b) return; var Ed = S.X[q.id];
    if (!Ed) { Ed = S.X[q.id] = { i: RE.length, a: a.i, b: b.i, w: q.w || 9, pts: [[a.x, a.z], [b.x, b.z]], cum: [0, 0], len: 0, hs: [], track: q.t || 0, e267: q.id, mid0: [] }; Ed.__ri = Ed.i; RE.push(Ed); }
    Ed.a = a.i; Ed.b = b.i; Ed.w0 = q.w || 9; Ed.track = q.t || 0; liveE[q.id] = 1; });
  RE.forEach(function (Ed, i) { var key = Ed.e267 || String(i), q = RED[key];
    if (Ed.mid0 === undefined || Ed.w0 === undefined) { if (Ed.mid0 === undefined) Ed.mid0 = Ed.pts.slice(1, -1).map(function (p) { return [p[0], p[1]]; }); if (Ed.w0 === undefined) Ed.w0 = Ed.w; }
    if (q && Ed.offG === undefined && !Ed.e267) Ed.offG = Ed.off || 0;
    var mid = q && q.p ? q.p : Ed.mid0, A = RN[Ed.a], B = RN[Ed.b]; Ed.w = q && q.w ? q.w : Ed.w0;
    Ed.pts = [[A.x, A.z]].concat(mid.map(function (p) { return [p[0], p[1]]; })).concat([[B.x, B.z]]);
    var L = 0, cum = [0]; for (var k = 1; k < Ed.pts.length; k++) { L += Math.hypot(Ed.pts[k][0] - Ed.pts[k - 1][0], Ed.pts[k][1] - Ed.pts[k - 1][1]); cum.push(L); } Ed.cum = cum; Ed.len = L || 0.01;
    Ed.zb267 = q && q.z ? q.z : null; Ed.nk267 = q && q.k ? q.k : 0;
    Ed.del267 = !!((Ed.e267 && !liveE[Ed.e267]) || (q && q.off));
    if (Ed.del267) Ed.off = 1; else if (q || Ed.e267) Ed.off = 0; else if (Ed.offG !== undefined) Ed.off = Ed.offG; });
  RN.forEach(function (n) { n.e = (n.e0 || []).filter(function (ei) { return !RE[ei].del267; }); });
  RE.forEach(function (Ed) { if (!Ed.e267 || Ed.del267) return; RN[Ed.a].e.push(Ed.i); RN[Ed.b].e.push(Ed.i); });
  for (var g in EGRID) delete EGRID[g];
  RE.forEach(function (Ed) { for (var k = 0; k < Ed.pts.length - 1; k++) { var a = Ed.pts[k], b = Ed.pts[k + 1]; gridAdd(EGRID, Math.min(a[0], b[0]) - 8, Math.min(a[1], b[1]) - 8, Math.max(a[0], b[0]) + 8, Math.max(a[1], b[1]) + 8, Ed); } });
  try { if (typeof RFU !== 'undefined' && RFU) for (var k1 in RFU) delete RFU[k1]; if (typeof RTP !== 'undefined' && RTP) for (var k2 in RTP) delete RTP[k2]; } catch (e) {}
};
try { window.ROAD267(false); } catch (e) { if (window.console) console.warn('road267', e); }
