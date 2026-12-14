/* ---------- update 265 (his ask: a fully 3D CCN Editor where you fly round, add, move and remove anything, straighten roads,
   fix paths and collision): what the game does with the new editor's changes, and the hooks the editor drives live.
   window.CCNEDITS now comes from its own file, games/ccn-edits.js, so the editor never has to touch this game file again.
   The changes (all optional):
     tiles  [[i, j, kind, height]]       the ground: roads, pavements, grass, paths... (the 4 m squares of the map)
     props  [{ k, x, z, a, s, t, c }]     things placed: street furniture, trees, rocks, bushes, flowers, cones, lamps, cars
     erase  [[x0, z0, x1, z1, y0, y1]]    anything inside the box is taken away (the ground under it stays), its collision too
     cdel   [[x0, z0, x1, z1]]            invisible walls taken away (any collision whose middle is in the box)
     cadd   [[x0, z0, x1, z1, h]]         invisible walls added
     bdel, badd, pmove, pdel              as before (update 223)
   ---------- */
(function () {
  var E = window.CCNEDITS || null; if (!E && !window.CCNEDIT265) return;
  if (!E) E = window.CCNEDITS = {}; ['tiles', 'props', 'erase', 'cdel', 'cadd', 'bdel', 'badd', 'pmove', 'pdel'].forEach(function (k) { if (!E[k]) E[k] = []; });
  var API = window.ED265 = { E: E };

  /* ---- collision helpers ---- */
  function gridDel(Gd, o) { for (var j = Math.floor(o.z0 / BG); j <= Math.floor(o.z1 / BG); j++) for (var i = Math.floor(o.x0 / BG); i <= Math.floor(o.x1 / BG); i++) { var L = Gd[j * BGW + i]; if (!L) continue; var n = L.indexOf(o); if (n >= 0) L.splice(n, 1); } }
  function eachSolid(x0, z0, x1, z1, fn) { var seen = []; for (var j = Math.floor(z0 / BG); j <= Math.floor(z1 / BG); j++) for (var i = Math.floor(x0 / BG); i <= Math.floor(x1 / BG); i++) { var L = SOLID[j * BGW + i]; if (!L) continue; L.slice().forEach(function (b) { if (seen.indexOf(b) < 0) { seen.push(b); fn(b); } }); } }
  API.gridDel = gridDel; API.eachSolid = eachSolid;
  function inBox(b, q) { return b.x0 >= q[0] - 0.05 && b.x1 <= q[2] + 0.05 && b.z0 >= q[1] - 0.05 && b.z1 <= q[3] + 0.05; }
  function midIn(b, q) { var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; return cx >= q[0] && cx <= q[2] && cz >= q[1] && cz <= q[3]; }
  function norm(q) { return [Math.min(q[0], q[2]), Math.min(q[1], q[3]), Math.max(q[0], q[2]), Math.max(q[1], q[3])].concat(q.slice(4)); }
  // take away the collision inside a box (kept so the editor can put it back)
  API.cutSolids = function (q, mid, keep) { q = norm(q); var gone = []; eachSolid(q[0], q[1], q[2], q[3], function (b) { if (b.ed265) return; if (mid ? midIn(b, q) : inBox(b, q)) { gridDel(SOLID, b); gone.push(b); } }); if (keep) keep.push.apply(keep, gone); return gone; };
  API.putSolids = function (L) { (L || []).forEach(function (b) { gridAdd(SOLID, b.x0, b.z0, b.x1, b.z1, b); }); };
  // invisible walls you add
  API.addWall = function (q) { q = norm(q); var y = 0; try { y = Math.min(groundY(q[0], q[1]), groundY(q[2], q[3])); } catch (e) {} var b = addBox(q[0], q[1], q[2], q[3], y - 1, y + (q[4] || 3)); b.ed265 = 1; return b; };
  API.delWall = function (b) { if (b) gridDel(SOLID, b); };

  /* ---- taking things away: in every chunk built from now on, any piece fully inside an erase box (and not the ground) goes ---- */
  function eraseHits(minx, minz, maxx, maxz, miny, maxy) { for (var i = 0; i < E.erase.length; i++) { var q = E.erase[i]; if (minx >= q[0] && maxx <= q[2] && minz >= q[1] && maxz <= q[3] && miny >= (q[4] === undefined ? -99 : q[4]) - 0.01 && maxy <= (q[5] === undefined ? 999 : q[5])) return q; } return null; }
  API.eraseHits = eraseHits;
  var up = R3.Mesh.prototype.upload; R3.Mesh.prototype.upload = function () { if (window.INCHUNK258 && E.erase.length && this.a && this.n >= 3) { var a = this.a, S = 16;
      for (var t = 0; t + 2 < this.n; t += 3) { var o = t * S, x0 = a[o], y0 = a[o + 1], z0 = a[o + 2], x1 = a[o + S], y1 = a[o + S + 1], z1 = a[o + S + 2], x2 = a[o + 2 * S], y2 = a[o + 2 * S + 1], z2 = a[o + 2 * S + 2];
        var mnx = Math.min(x0, x1, x2), mxx = Math.max(x0, x1, x2), mnz = Math.min(z0, z1, z2), mxz = Math.max(z0, z1, z2), mny = Math.min(y0, y1, y2), mxy = Math.max(y0, y1, y2); if (mxx - mnx > 30 || mxz - mnz > 30) continue;
        if (!eraseHits(mnx, mnz, mxx, mxz, mny, mxy)) continue; var cx = (mnx + mxx) / 2, cz = (mnz + mxz) / 2, gy = 0; try { gy = groundY(cx, cz); } catch (e) {} if (mxy - mny < 0.06 && mxy < gy + 0.3) continue; // the ground itself stays (and the flat road, pavement and path tops)
        a[o + 1] = a[o + S + 1] = a[o + 2 * S + 1] = -1000; } }
    return up.apply(this, arguments); };
  var bc = buildChunk; buildChunk = function (ci, cj) { var C = bc.apply(this, arguments); try { var x0 = ci * CS, z0 = cj * CS; E.erase.forEach(function (q) { if (q[2] < x0 || q[0] > x0 + CS || q[3] < z0 || q[1] > z0 + CS) return; API.cutSolids(q, false); }); E.cdel.forEach(function (q) { if (q[2] < x0 || q[0] > x0 + CS || q[3] < z0 || q[1] > z0 + CS) return; API.cutSolids(q, true); }); } catch (e) {} return C; };
  // buildings fully inside an erase box stop being solid
  API.eraseBuildings = function (q, undo) { BLD.forEach(function (b) { if (!b.solid && !b.er265) return; if (b.x0 >= q[0] && b.x1 <= q[2] && b.z0 >= q[1] && b.z1 <= q[3]) { if (undo) { if (b.er265) { b.solid = true; b.er265 = 0; gridAdd(BGRID, b.x0, b.z0, b.x1, b.z1, b); } } else if (b.solid) { b.solid = false; b.er265 = 1; gridDel(BGRID, b); } } }); };

  /* ---- props: the things placed in the editor (the old update 223 ones too) ---- */
  var PR = E.props, SF = { bench: 1, bin: 1, bollard: 1, bus: 1, hyd: 1, meter: 1, news: 1, phone: 1, planter: 1, pole: 1, post: 1, vend: 1, kiosk: 1, wbins: 1, grit: 1, fence: 1, picnic: 1, bike: 1, aboard: 1, flowerbox: 1, cabinet: 1, mapboard: 1 };
  var RAD = { bench: 0.6, bin: 0.35, bollard: 0.2, bus: 1.2, hyd: 0.3, meter: 0.2, news: 0.5, phone: 0.6, planter: 0.6, pole: 0.15, post: 0.15, vend: 0.6, kiosk: 1.2, wbins: 0.8, grit: 0.5, fence: 0.9, picnic: 0.9, bike: 0.5, aboard: 0.3, flowerbox: 0.4, cabinet: 0.5, mapboard: 0.5, tree: 0.4, pine: 0.4, palm: 0.4, rock: 0.9, bush: 0.6, cones: 0.3, flowers: 0, lamp: 0.2, car: 0, tlight: 0.12 };
  API.RAD = RAD; API.SF = SF;
  var CH = {}, CS2 = 64, cars = [];
  function drawProp(m, g, q) { var y = groundY(q.x, q.z), a = q.a || 0, s = q.s || 1;
    if (q.k === 'car') return; if (q.k === 'lamp') { if (!q.city) { try { sfDraw(m, 'lamp', q.x, y, q.z, a, g); } catch (e) {} } return; }
    if (SF[q.k]) { try { sfDraw(m, q.k, q.x, y, q.z, a, g); } catch (e) {} }
    else if (q.k === 'tlight') { /* update 273: a traffic light (its lit lamp is drawn live, for the road it faces) */ var tc = Math.cos(a), ts = Math.sin(a); tub(m, [q.x, y, q.z], [q.x, y + 3.2, q.z], 0.07, 0.06, '#1a1a1e', 6); boxR(m, q.x, q.z, a, 0.16, 0.13, y + 2.2, y + 3.1, '#141418'); ['#3a0a0c', '#3a2a0c', '#0c3a1a'].forEach(function (col, k) { ell(m, q.x + ts * 0.14, y + 2.95 - k * 0.3, q.z + tc * 0.14, 0.085, 0.085, 0.03, col, 7, 3); boxR(m, q.x + ts * 0.17, q.z + tc * 0.17, a, 0.11, 0.05, y + 3.02 - k * 0.3, y + 3.04 - k * 0.3, '#141418'); }); }
    else if (q.k === 'tree' || q.k === 'pine' || q.k === 'palm') tree(m, q.x, y, q.z, q.k === 'pine', s, false, q.k === 'palm');
    else if (q.k === 'rock') { ell(m, q.x, y + 0.3 * s, q.z, 1.1 * s, 0.8 * s, 0.9 * s, '#6a6460', 7, 5); ell(m, q.x + 0.6 * s, y + 0.2 * s, q.z + 0.3 * s, 0.6 * s, 0.5 * s, 0.6 * s, '#7a746e', 6, 4); }
    else if (q.k === 'bush') { for (var b = 0; b < 5; b++) { var ab = b * 1.26; ell(m, q.x + Math.cos(ab) * 0.35 * s, y + (0.45 + (b % 2) * 0.15) * s, q.z + Math.sin(ab) * 0.35 * s, 0.5 * s, 0.45 * s, 0.5 * s, b % 2 ? '#2e6a26' : '#3a7a2a', 7, 4); } }
    else if (q.k === 'flowers') { for (var f = 0; f < 14; f++) { var ox = q.x + ((f % 4) - 1.5) * 0.4, oz = q.z + (Math.floor(f / 4) - 1.5) * 0.4; tub(m, [ox, y, oz], [ox, y + 0.3, oz], 0.015, 0.015, '#2e6a26', 3); ell(m, ox, y + 0.33, oz, 0.09, 0.06, 0.09, ['#ff2630', '#ffe36a', '#ff7ab0', '#f1e7d0'][f % 4], 5, 3); } }
    else if (q.k === 'cones') { [-0.5, 0, 0.5].forEach(function (o) { var cx = q.x + Math.cos(a) * o, cz = q.z - Math.sin(a) * o; boxC(m, cx - 0.2, y, cz - 0.2, cx + 0.2, y + 0.04, cz + 0.2, '#ff6a10'); tub(m, [cx, y + 0.04, cz], [cx, y + 0.7, cz], 0.15, 0.02, '#ff6a10', 8); tub(m, [cx, y + 0.3, cz], [cx, y + 0.42, cz], 0.1, 0.09, '#f1e7d0', 8); }); } }
  function build(ci, cj) { var m = new R3.Mesh(), g = new R3.Mesh(); PR.forEach(function (q) { if (Math.floor(q.x / CS2) !== ci || Math.floor(q.z / CS2) !== cj) return; drawProp(m, g, q); }); return { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null }; }
  function solidOf(q) { var r = RAD[q.k]; if (!r || q.k === 'car') return; var y = 0; try { y = groundY(q.x, q.z); } catch (e) {} q._b = addPost(q.x, q.z, r * (q.s || 1), y, y + (q.k === 'tree' || q.k === 'pine' || q.k === 'palm' ? 6 : 1.4)); q._b.ed265 = 1; }
  PR.forEach(function (q) { if (q.k === 'lamp') q.city = 1; solidOf(q); if (q.k === 'car') cars.push({ q: q, v: null }); });
  API.refreshProps = function (x, z) { if (x === undefined) { for (var k in CH) { if (CH[k].m) CH[k].m.free(); if (CH[k].g) CH[k].g.free(); } CH = {}; return; } var k2 = Math.floor(x / CS2) + ',' + Math.floor(z / CS2), C = CH[k2]; if (C) { if (C.m) C.m.free(); if (C.g) C.g.free(); delete CH[k2]; } };
  API.addProp = function (q) { PR.push(q); solidOf(q); if (q.k === 'car') cars.push({ q: q, v: null }); API.refreshProps(q.x, q.z); return q; };
  API.removeProp = function (q) { var i = PR.indexOf(q); if (i < 0) return; PR.splice(i, 1); if (q._b) { gridDel(SOLID, q._b); q._b = null; } cars = cars.filter(function (c) { if (c.q === q && c.v) { var vi = VEH.indexOf(c.v); if (vi >= 0) VEH.splice(vi, 1); } return c.q !== q; }); if (q.k === 'lamp' && q.city) { for (var li = CITY.lamps.length - 1; li >= 0; li--) { var l = CITY.lamps[li]; if (Math.abs(l[0] * CITY.T - q.x) < 0.3 && Math.abs(l[1] * CITY.T - q.z) < 0.3) CITY.lamps.splice(li, 1); } API.refreshArea(q.x - 2, q.z - 2, q.x + 2, q.z + 2); } API.refreshProps(q.x, q.z); };
  API.moveProp = function (q, x, z, a) { var ox = q.x, oz = q.z; if (q._b) { gridDel(SOLID, q._b); q._b = null; } q.x = x; q.z = z; if (a !== undefined) q.a = a; solidOf(q); API.refreshProps(ox, oz); API.refreshProps(x, z); };
  API.props = PR;
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var ci0 = Math.floor(CAM.x / CS2), cj0 = Math.floor(CAM.z / CS2);
    for (var dj = -3; dj <= 3; dj++) for (var di = -3; di <= 3; di++) { var k = (ci0 + di) + ',' + (cj0 + dj); if (!CH[k]) CH[k] = build(ci0 + di, cj0 + dj); var C = CH[k]; if (C.m) R3.draw(C.m, ATT); if (C.g) R3.draw(C.g, ATT, { lit: false }); }
    if (window.CCNEDIT265) return; cars.forEach(function (c) { if (c.v && VEH.indexOf(c.v) >= 0 && !c.v.dead) return; c.v = null; var q = c.q, d2 = dist2(q.x, q.z, P.x, P.z); if (d2 > 150 * 150 || d2 < 30 * 30) return; for (var i = 0; i < VEH.length; i++) if (dist2(VEH[i].x, VEH[i].z, q.x, q.z) < 6) return; var tp = VT[q.t] ? q.t : 'saloon'; c.v = makeVeh(tp, q.x, q.z, q.a || 0, { col: q.c || 0 }); c.v.parked = 1; }); };

  /* ---- walls added and taken away at the start ---- */
  E.cadd.forEach(function (q) { q._b = API.addWall(q); });
  // anything already built (chunks built while the game set up) gets the erase and collision cuts too
  E.erase.forEach(function (q) { API.cutSolids(q, false); API.eraseBuildings(norm(q)); });
  E.cdel.forEach(function (q) { API.cutSolids(q, true); });

  /* ---- the editor rebuilds the bit of the city it changed ---- */
  API.refreshArea = function (x0, z0, x1, z1) { var ci0 = Math.floor((Math.min(x0, x1) - 2) / CS), ci1 = Math.floor((Math.max(x0, x1) + 2) / CS), cj0 = Math.floor((Math.min(z0, z1) - 2) / CS), cj1 = Math.floor((Math.max(z0, z1) + 2) / CS);
    for (var cj = cj0; cj <= cj1; cj++) for (var ci = ci0; ci <= ci1; ci++) { var k = chunkKey(ci, cj), C = CHUNKS[k]; if (!C) continue; for (var f in C) { var v = C[f]; if (v && typeof v === 'object' && typeof v.free === 'function') try { v.free(); } catch (e) {} } try { freeX(C); } catch (e) {} delete CHUNKS[k]; } };
  API.setTile = function (i, j, kind, h) { if (i < 0 || j < 0 || i >= MW || j >= MH) return null; var n = j * MW + i, was = [KM[n], HT[n]]; KM[n] = kind; if (h !== undefined && h !== null) HT[n] = h; return was; };
})();
