/* ---------- update 223: CCN Editor's changes that go on once the city is laid out: the painted ground again (in case
   anything since changed it), buildings removed (any building under a removed point) and added, places moved and
   removed (the clinics too, once they are placed). ---------- */
(function () { var E = window.CCNEDITS; if (!E) return;
  try { (E.tiles || []).forEach(function (t) { var i = t[0], j = t[1]; if (i >= 0 && j >= 0 && i < MW && j < MH) { KM[j * MW + i] = t[2]; if (t[3] !== undefined && t[3] !== null) HT[j * MW + i] = t[3]; } }); } catch (e) {}
  function gridDel(b) { for (var k in BGRID) { var L = BGRID[k]; if (!L || !L.indexOf) continue; var i = L.indexOf(b); if (i >= 0) L.splice(i, 1); } }
  (E.bdel || []).forEach(function (q) { BLD.forEach(function (b) { if (b.solid && q[0] > b.x0 - 0.5 && q[0] < b.x1 + 0.5 && q[1] > b.z0 - 0.5 && q[1] < b.z1 + 0.5) { b.solid = false; b.gone223 = 1; gridDel(b); } }); });
  (E.badd || []).forEach(function (q) { var x0 = Math.min(q[0], q[2]), x1 = Math.max(q[0], q[2]), z0 = Math.min(q[1], q[3]), z1 = Math.max(q[1], q[3]), g = Math.min(groundY(x0 + 0.5, z0 + 0.5), groundY(x1 - 0.5, z0 + 0.5), groundY(x0 + 0.5, z1 - 0.5), groundY(x1 - 0.5, z1 - 0.5));
    var b = { i: BLD.length, x0: x0, z0: z0, x1: x1, z1: z1, h: q[4] || 8, style: q[5] || 'downtown', front: q[6] || 0, shop: '', y0: g, solid: true, ed223: 1 }; BLD.push(b); gridAdd(BGRID, b.x0, b.z0, b.x1, b.z1, b); });
  function poiOps() { (E.pmove || []).forEach(function (q) { var best = null, bd = 9; POIS.forEach(function (p) { if (p.k !== q[0] || p.moved223) return; var d = Math.hypot(p.x - q[1], p.z - q[2]); if (d < bd) { bd = d; best = p; } }); if (!best) return; var dx = q[3] - best.x, dz = q[4] - best.z; best.x = q[3]; best.z = q[4]; if (best.x0 !== undefined) { best.x0 += dx; best.x1 += dx; best.z0 += dz; best.z1 += dz; } if (best.door) { best.door.x += dx; best.door.z += dz; } best.moved223 = 1; });
    (E.pdel || []).forEach(function (q) { for (var i = POIS.length - 1; i >= 0; i--) { var p = POIS[i]; if (p.k === q[0] && Math.hypot(p.x - q[1], p.z - q[2]) < 3) { POIS.splice(i, 1); if (typeof CLINICS !== 'undefined') { var c = CLINICS.indexOf(p); if (c >= 0) CLINICS.splice(c, 1); } } } }); }
  poiOps(); if (typeof placeClinics === 'function') { var pc = placeClinics; placeClinics = function () { var had = CLINICS.length; var r = pc.apply(this, arguments); if (!had && CLINICS.length) poiOps(); return r; }; }
})();
/* ---------- update 223: the props placed in CCN Editor (window.CCNEDITS.props), built into the world: street furniture
   (benches, bins, lamps, bollards, hydrants, planters, phone boxes, bus stops, news stands, vending machines, kiosks,
   wheelie bins, grit bins, posts, fences), trees and pines, bushes, flower beds, rocks, traffic cones and parked cars
   you can take. Each one is solid. The notes in the editor are for Claude and are not shown in the game. ---------- */
(function () { var E = window.CCNEDITS; if (!E || !E.props || !E.props.length) return;
  var SF = { bench: 1, bin: 1, bollard: 1, bus: 1, hyd: 1, lamp: 0, meter: 1, news: 1, phone: 1, planter: 1, pole: 1, post: 1, vend: 1, kiosk: 1, wbins: 1, grit: 1, fence: 1 };
  var R = { bench: 0.6, bin: 0.35, bollard: 0.2, bus: 1.2, hyd: 0.3, meter: 0.2, news: 0.5, phone: 0.6, planter: 0.6, pole: 0.15, post: 0.15, vend: 0.6, kiosk: 1.2, wbins: 0.8, grit: 0.5, fence: 0.9, tree: 0.4, pine: 0.4, rock: 0.9, bush: 0.6, cones: 0.3, flowers: 0 };
  var CH = {}, CS2 = 64, cars = [];
  function build(ci, cj) { var m = new R3.Mesh(), g = new R3.Mesh(), n = 0;
    E.props.forEach(function (q) { if (Math.floor(q.x / CS2) !== ci || Math.floor(q.z / CS2) !== cj) return; var y = groundY(q.x, q.z), a = q.a || 0; n++;
      if (q.k === 'car') return; if (q.k === 'lamp') return;
      if (SF[q.k]) { try { sfDraw(m, q.k, q.x, y, q.z, a, g); } catch (e) {} }
      else if (q.k === 'tree' || q.k === 'pine') tree(m, q.x, y, q.z, q.k === 'pine', q.s || 1);
      else if (q.k === 'rock') { ell(m, q.x, y + 0.3, q.z, 1.1, 0.8, 0.9, '#6a6460', 7, 5); ell(m, q.x + 0.6, y + 0.2, q.z + 0.3, 0.6, 0.5, 0.6, '#7a746e', 6, 4); }
      else if (q.k === 'bush') { for (var b = 0; b < 5; b++) { var ab = b * 1.26; ell(m, q.x + Math.cos(ab) * 0.35, y + 0.45 + (b % 2) * 0.15, q.z + Math.sin(ab) * 0.35, 0.5, 0.45, 0.5, b % 2 ? '#2e6a26' : '#3a7a2a', 7, 4); } }
      else if (q.k === 'flowers') { for (var f = 0; f < 14; f++) { var ox = q.x + ((f % 4) - 1.5) * 0.4, oz = q.z + (Math.floor(f / 4) - 1.5) * 0.4; tub(m, [ox, y, oz], [ox, y + 0.3, oz], 0.015, 0.015, '#2e6a26', 3); ell(m, ox, y + 0.33, oz, 0.09, 0.06, 0.09, ['#ff2630', '#ffe36a', '#ff7ab0', '#f1e7d0'][f % 4], 5, 3); } }
      else if (q.k === 'cones') { [-0.5, 0, 0.5].forEach(function (o) { var cx = q.x + Math.cos(a) * o, cz = q.z - Math.sin(a) * o; boxC(m, cx - 0.2, y, cz - 0.2, cx + 0.2, y + 0.04, cz + 0.2, '#ff6a10'); tub(m, [cx, y + 0.04, cz], [cx, y + 0.7, cz], 0.15, 0.02, '#ff6a10', 8); tub(m, [cx, y + 0.3, cz], [cx, y + 0.42, cz], 0.1, 0.09, '#f1e7d0', 8); }); } });
    return n ? { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null } : { m: null, g: null }; }
  /* solid */
  E.props.forEach(function (q) { var r = R[q.k]; if (!r || q.k === 'car') return; var y = 0; try { y = groundY(q.x, q.z); } catch (e) {} addPost(q.x, q.z, r, y, y + (q.k === 'tree' || q.k === 'pine' ? 6 : 1.4)); if (q.k === 'car') cars.push(q); });
  E.props.forEach(function (q) { if (q.k === 'car') cars.push({ q: q, v: null }); });
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var ci0 = Math.floor(CAM.x / CS2), cj0 = Math.floor(CAM.z / CS2);
    for (var dj = -3; dj <= 3; dj++) for (var di = -3; di <= 3; di++) { var k = (ci0 + di) + ',' + (cj0 + dj); if (!CH[k]) CH[k] = build(ci0 + di, cj0 + dj); var C = CH[k]; if (C.m) R3.draw(C.m, ATT); if (C.g) R3.draw(C.g, ATT, { lit: false }); }
    cars.forEach(function (c) { if (c.v && VEH.indexOf(c.v) >= 0 && !c.v.dead) return; c.v = null; var q = c.q, d2 = dist2(q.x, q.z, P.x, P.z); if (d2 > 150 * 150 || d2 < 30 * 30) return; for (var i = 0; i < VEH.length; i++) if (dist2(VEH[i].x, VEH[i].z, q.x, q.z) < 6) return; var tp = VT[q.t] ? q.t : 'saloon'; c.v = makeVeh(tp, q.x, q.z, q.a || 0, { col: q.c || 0 }); c.v.parked = 1; }); };
})();
