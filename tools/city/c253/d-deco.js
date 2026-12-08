/* ---------- update 253: the chapter decorations are solid, and the small ones get knocked flying (his playtest: "the
   decorations in chapter 2, 3 and 4 have no collision or physics")
   Everything Dead Loads, Rise of the Machines and Blumhead's Plan put in the streets (sandbag walls, checkpoints,
   tents, body bags, suitcases, barrels, scanner arches, pylons, scrap heaps, energy fences, crystals, banners, ritual
   candles, cocoons, eggs, rubble, roadblocks, the burnt-out and wrecked cars...) is now solid: you bump into it on foot
   and cars crash into it. Small things (suitcases, bags, barrels, cones, candles, scrap, crystals and the like) get
   knocked flying by a car going at any speed: they tumble, bounce and come to rest in the road, and stay gone from
   where they stood. Overhead things (banners, signs on posts above head height, drones) you can still pass under.
   How: while a street's decorations are built, each piece is noted (where its shape actually is), pieces that touch
   are grouped into one object, and each object gets colliders that follow its own outline (a row of round posts along
   it, so a diagonal fence is not a big invisible box). ---------- */
(function () {
  var RS = null, STRIDE = 16, KN = {}; window.KN253 = KN;
  function wrap(name) { var f = window[name]; if (typeof f !== 'function') return; window[name] = function (m) { if (!RS) return f.apply(this, arguments); if (RS.depth) { RS.depth++; try { return f.apply(this, arguments); } finally { RS.depth--; } }
      var n0 = m && m.a ? m.n : -1; RS.depth = 1; try { return f.apply(this, arguments); } finally { RS.depth = 0; if (n0 >= 0 && m.a && m.n > n0) RS.prims.push({ m: m, a: n0, b: m.n }); } }; }
  ['boxR', 'tub', 'ell', 'boxC', 'bxp', 'standQ', 'tree', 'disc'].forEach(wrap);
  var up0 = R3.Mesh.prototype.upload; R3.Mesh.prototype.upload = function () { if (RS && this.a && RS.meshes.indexOf(this) < 0 && RS.prims.some(function (p) { return p.m === this; }, this)) { RS.meshes.push(this); RS.data.push(new Float32Array(this.a)); } return up0.apply(this, arguments); };
  function lvl() { return { zombie: 1, robot: 2, blum: 3 }[G.chapter] || 0; }
  window.C253L = lvl;
  /* ---- build: note the pieces, group them, give them colliders ---- */
  var CLS = {}, ROADOB = {}, SLOT = {}; window.ROADOB253 = ROADOB;
  function cellK(x, z) { return Math.floor(x / 32) + ',' + Math.floor(z / 32); }
  window.REC253 = function (C, key, L, fn) { var outer = RS; RS = { prims: [], depth: 0, meshes: [], data: [] }; var X; try { X = fn(); } finally { var R = RS; RS = outer; try { if (X) finish(C, key, L, X, R); } catch (e) { if (window.console) console.warn('rec253', e); } } return X; };
  function dataOf(R, m) { var i = R.meshes.indexOf(m); return i >= 0 ? R.data[i] : (m.a ? m.a : null); }
  function finish(C, key, L, X, R) { var prims = []; R.prims.forEach(function (p) { if (R.meshes.indexOf(p.m) < 0 && p.m.a && p.m.a.length) { R.meshes.push(p.m); R.data.push(new Float32Array(p.m.a)); } }); /* update 254: the streets of Dead Loads upload their meshes later, so keep their shape now (they were not knocked away) */ R.prims.forEach(function (p) { var D = dataOf(R, p.m); if (!D) return; var x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9, sx = 0, sz = 0, sxx = 0, szz = 0, sxz = 0, n = 0;
      for (var v = p.a; v < p.b; v++) { var o = v * STRIDE, x = D[o], y = D[o + 1], z = D[o + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; sx += x; sz += z; sxx += x * x; szz += z * z; sxz += x * z; n++; }
      if (!n) return; p.bb = [x0, y0, z0, x1, y1, z1]; var mx = sx / n, mz = sz / n, cxx = sxx / n - mx * mx, czz = szz / n - mz * mz, cxz = sxz / n - mx * mz, th = 0.5 * Math.atan2(2 * cxz, cxx - czz); p.c = [mx, mz]; p.th = th;
      var ux = Math.cos(th), uz = Math.sin(th), hu = 0, hv = 0; for (var v2 = p.a; v2 < p.b; v2++) { var o2 = v2 * STRIDE, dx = D[o2] - mx, dz = D[o2 + 2] - mz, pu = Math.abs(dx * ux + dz * uz), pv = Math.abs(-dx * uz + dz * ux); if (pu > hu) hu = pu; if (pv > hv) hv = pv; } p.hu = hu; p.hv = hv; prims.push(p); });
    // pieces that touch are one object
    var par = prims.map(function (p, i) { return i; }); function root(i) { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; }
    for (var i = 0; i < prims.length; i++) for (var j = i + 1; j < prims.length; j++) { var a = prims[i].bb, b = prims[j].bb; if (a[0] - 0.12 < b[3] && b[0] - 0.12 < a[3] && a[2] - 0.12 < b[5] && b[2] - 0.12 < a[5] && a[1] - 0.12 < b[4] && b[1] - 0.12 < a[4]) { var ra = root(i), rb = root(j); if (ra !== rb) par[ra] = rb; } }
    var groups = {}; prims.forEach(function (p, i) { var r = root(i); (groups[r] = groups[r] || []).push(p); });
    var list = []; Object.keys(groups).forEach(function (g) { var P = groups[g], bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; P.forEach(function (p) { for (var k = 0; k < 3; k++) { bb[k] = Math.min(bb[k], p.bb[k]); bb[k + 3] = Math.max(bb[k + 3], p.bb[k + 3]); } });
      var cx = (bb[0] + bb[3]) / 2, cz = (bb[2] + bb[5]) / 2, gy = groundY(cx, cz), ext = Math.max(bb[3] - bb[0], bb[5] - bb[2]), hgt = bb[4] - gy;
      if (hgt < 0.28 || bb[1] > gy + 2.3 || ext > 40) return; // flat paint, things overhead, whole ruins
      var k = key + ':' + L + ':' + Math.round(cx * 4) + ',' + Math.round(cz * 4) + ':' + Math.round((bb[3] - bb[0]) * 4) + 'x' + Math.round((bb[5] - bb[2]) * 4) + 'x' + Math.round(bb[4] * 4), O = CLS[k];
      if (!O) { O = CLS[k] = { c253: 1, key: k, L: L, x: cx, z: cz, y0: gy, y1: bb[4], ext: ext, small: ext < 1.9 && hgt < 1.45 && P.length <= 40, posts: [] }; addColliders(O, P); var rr = nearestRoad(cx, cz, 10); if (rr && rr.d < rr.E.w / 2 + 0.6 && hgt > 0.35) { O.road = 1; (ROADOB[cellK(cx, cz)] = ROADOB[cellK(cx, cz)] || []).push(O); } }
      O.prims = P; O.bb = bb; list.push(O); });
    // update 254: nothing piled in front of a door (the rubble outside TB's)
    var D = window.DOORS253 ? DOORS253() : []; list.forEach(function (O) { if (!O.bb || O.ext > 12) return; if (O.road && O.y1 - O.y0 > 2 && O.ext < 1.3) { KN[O.key] = 1; O.gone254 = 1; return; } /* and no poles standing in a lane */ for (var i = 0; i < D.length; i++) { var qx = clamp(D[i][0], O.bb[0], O.bb[3]), qz = clamp(D[i][1], O.bb[2], O.bb[5]); if (Math.hypot(D[i][0] - qx, D[i][1] - qz) < 2.6) { KN[O.key] = 1; O.gone254 = 1; return; } } });
    // the wrecked cars of Dead Loads and after: solid, along their length
    (X.wrecks || []).forEach(function (w) { var k = 'wr:' + L + ':' + Math.round(w.x * 4) + ',' + Math.round(w.z * 4); if (CLS[k]) return; var t = VT[w.type] || VT.saloon, O = CLS[k] = { c253: 1, key: k, L: L, x: w.x, z: w.z, y0: w.y, y1: w.y + (t.hgt || 1.4), ext: t.len, wreck: 1, posts: [] }, r = (t.wid || 1.9) / 2, ux = Math.sin(w.a), uz = Math.cos(w.a), half = t.len / 2 - r;
      for (var s = -half; s <= half + 0.01; s += r * 1.2) O.posts.push(addPost(w.x + ux * s, w.z + uz * s, r, w.y - 0.5, O.y1, O)); var rr = nearestRoad(w.x, w.z, 10); if (rr && rr.d < rr.E.w / 2 + 0.8) { O.road = 1; O.a = w.a; O.len = t.len; O.wid = t.wid; (ROADOB[cellK(w.x, w.z)] = ROADOB[cellK(w.x, w.z)] || []).push(O); } });
    /* update 254 (his playtest: invisible things to crash into): an object a street no longer builds stops being solid */
    var all = list.concat((X.wrecks || []).map(function (w) { return CLS['wr:' + L + ':' + Math.round(w.x * 4) + ',' + Math.round(w.z * 4)]; }).filter(Boolean)), slot = key + ':' + C.ci + ',' + C.cj, prev = SLOT[slot]; if (prev) prev.forEach(function (O) { if (O.slots254) delete O.slots254[slot]; }); all.forEach(function (O) { (O.slots254 = O.slots254 || {})[slot] = 1; }); SLOT[slot] = all;
    X.c253 = { list: list, R: R }; if (typeof WeakRef !== 'undefined') list.forEach(function (O) { O.Xw = new WeakRef(X); }); /* update 254: which street built it, even when it stands over the edge of that street's square */
    // what was knocked away before stays gone when the street is built again
    var dirty = []; list.forEach(function (O) { if (KN[O.key] && O.prims) O.prims.forEach(function (p) { p.dead = 1; if (dirty.indexOf(p.m) < 0) dirty.push(p.m); }); }); dirty.forEach(function (m) { var i = R.meshes.indexOf(m); if (i >= 0) rebuild(m, R, i); }); }
  function addColliders(O, P) { P.forEach(function (p) { var top = p.bb[4]; if (top - O.y0 < 0.25 || p.bb[1] > O.y0 + 2.3) return; var hu = p.hu, hv = p.hv, ux = Math.cos(p.th), uz = Math.sin(p.th); if (hv > hu) { var t = hu; hu = hv; hv = t; var t2 = ux; ux = -uz; uz = t2; }
      if (hu < 0.04) return; var r = Math.max(0.12, Math.min(hv, 2.5)), half = Math.max(0, hu - r), n = 0; for (var s = -half; s <= half + 0.01 && n < 40; s += Math.max(0.2, r * 1.5), n++) O.posts.push(addPost(p.c[0] + ux * s, p.c[1] + uz * s, r, Math.min(p.bb[1], O.y0) - 0.2, top, O)); }); }
  /* ---- in the way, or knocked flying ---- */
  var FLY = []; window.FLY253 = FLY;
  function live(O) { if (!O.slots254) return true; for (var k in O.slots254) return true; return false; } window.LIVE253 = live;
  window.C253SKIP = function (b, x, z, r) { var O = b.o; if (O.L !== lvl() || KN[O.key] || !live(O)) return true; if (O.small && typeof COLLV !== 'undefined' && COLLV && Math.abs(COLLV.sp || 0) > 2.2) { /* update 254: only when it is really touched */ if (x === undefined || Math.hypot(x - b.x, z - b.z) < r + (b.r || 0) + 0.05) { knock(O, COLLV); return true; } } return false; };
  function chunkOf(O) { return CHUNKS[chunkKey(Math.floor(O.x / CS), Math.floor(O.z / CS))]; }
  function rebuild(m, R, i) { var D = R.data[i], keep = [], dead = []; R.prims.forEach(function (p) { if (p.m === m && p.dead) dead.push([p.a, p.b]); }); dead.sort(function (a, b) { return a[0] - b[0]; });
    var n = D.length / STRIDE, out = new Float32Array(D.length), w = 0, di = 0; for (var v = 0; v < n; v++) { while (di < dead.length && v >= dead[di][1]) di++; if (di < dead.length && v >= dead[di][0] && v < dead[di][1]) continue; out.set(D.subarray(v * STRIDE, v * STRIDE + STRIDE), w * STRIDE); w++; }
    var gl = R3.gl; if (!m.buf) { if (m.a) dead.forEach(function (q) { for (var v2 = q[0]; v2 < q[1]; v2++) m.a[v2 * STRIDE + 1] = -1000; }); return; } if (!gl) return; gl.bindBuffer(gl.ARRAY_BUFFER, m.buf); gl.bufferData(gl.ARRAY_BUFFER, out.subarray(0, w * STRIDE), gl.STATIC_DRAW); m.count = w; m.n = w; }
  function knock(O, v) { if (KN[O.key]) return; KN[O.key] = 1; var C = chunkOf(O), X = null; if (C) X = [C.ch196, C.ch198].filter(function (q) { return q && q.c253 && q.c253.list.indexOf(O) >= 0; })[0]; if (!X && O.Xw) { var xw = O.Xw.deref(); if (xw && xw.c253 && xw.c253.list.indexOf(O) >= 0) X = xw; }
    var sp = Math.max(4, Math.abs(v.sp || 0)), a = (v.a || 0) + rnd(-0.45, 0.45);
    if (X && O.prims) { var R = X.c253.R, fm = new R3.Mesh(), cy = (O.y0 + O.y1) / 2; O.prims.forEach(function (p) { p.dead = 1; var D = dataOf(R, p.m); if (!D) return; for (var q = p.a; q < p.b; q++) { var o = q * STRIDE; fm.a.push(D[o] - O.x, D[o + 1] - cy, D[o + 2] - O.z); for (var k = 3; k < STRIDE; k++) fm.a.push(D[o + k]); fm.n++; } });
      R.meshes.forEach(function (m, i) { if (O.prims.some(function (p) { return p.m === m; })) rebuild(m, R, i); });
      ['fires', 'pods'].forEach(function (k) { if (X[k]) X[k] = X[k].filter(function (f) { return Math.hypot(f.x - O.x, f.z - O.z) > Math.max(0.9, O.ext * 0.7); }); });
      if (fm.n) { FLY.push({ m: fm.upload(), x: O.x, y: cy, z: O.z, h: (O.y1 - O.y0) / 2, vx: Math.sin(a) * sp * 0.75, vz: Math.cos(a) * sp * 0.75, vy: 2.5 + sp * 0.16, yaw: 0, pit: 0, rol: 0, wy: rnd(-5, 5), wp: rnd(-7, 7), wr: rnd(-6, 6), rest: 0, t: 0 }); if (FLY.length > 40) { var f0 = FLY.shift(); if (f0.m.free) f0.m.free(); } } }
    try { if (G.t > (G.kpSfx || 0)) { G.kpSfx = G.t + 0.25; sfx.play('hit'); } } catch (e) {}
    v.vx *= 0.95; v.vz *= 0.95; v.sp *= 0.95; }
  var sk = stepKnock; stepKnock = function (dt) { var r = sk.apply(this, arguments); for (var i = FLY.length - 1; i >= 0; i--) { var f = FLY[i]; f.t += dt; if (!f.rest) { f.vy -= 18 * dt; f.x += f.vx * dt; f.z += f.vz * dt; f.y += f.vy * dt; f.yaw += f.wy * dt; f.pit += f.wp * dt; f.rol += f.wr * dt; var g = groundY(f.x, f.z) + f.h * 0.6;
        if (f.y < g) { f.y = g; if (Math.abs(f.vy) > 2.2) { f.vy *= -0.3; f.vx *= 0.55; f.vz *= 0.55; f.wp *= 0.5; f.wr *= 0.5; f.wy *= 0.6; } else { f.rest = 1; f.vx = f.vz = f.vy = 0; f.pit = Math.round(f.pit / (Math.PI / 2)) * Math.PI / 2; f.rol = Math.round(f.rol / (Math.PI / 2)) * Math.PI / 2; } } }
      if (G.interior) continue; if (f.t > 240 || Math.hypot(f.x - P.x, f.z - P.z) > 260) { if (f.m.free) f.m.free(); FLY.splice(i, 1); } } return r; };
  var dfx = drawFx; drawFx = function () { var r = dfx.apply(this, arguments); if (G.interior) return r; FLY.forEach(function (f) { if (!inView(f.x, f.z, 4)) return; R3.draw(f.m, ATT, { m: MD(f.x, f.y, f.z, f.yaw, f.pit, f.rol) }); }); return r; };
  /* the camera does not get pulled in by little things */
  var rb = rayBlock; rayBlock = function (ax, ay, az, bx, by, bz) { if (G.interior) return rb.apply(this, arguments); var hid = [], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), st = Math.max(1, Math.ceil(L / 8)), lv = lvl();
    for (var s = 0; s <= st; s++) near(SOLID, ax + dx * s / st, az + dz * s / st, 4).forEach(function (b) { if (b.o && b.o.c253 && (b.o.L !== lv || KN[b.o.key] || b.o.y1 - b.o.y0 < 1.7) && hid.indexOf(b) < 0) hid.push(b); });
    hid.forEach(function (b) { b.__c0 = b.x0; b.__c1 = b.x1; b.x0 = 1e9; b.x1 = 1e9 + 1; }); try { return rb.apply(this, arguments); } finally { hid.forEach(function (b) { b.x0 = b.__c0; b.x1 = b.__c1; }); } };
  /* the decorations in the road, for the traffic to see */
  window.ROADNEAR253 = function (x, z, r) { var lv = lvl(), out = []; if (!lv) return out; for (var i = Math.floor((x - r) / 32); i <= Math.floor((x + r) / 32); i++) for (var j = Math.floor((z - r) / 32); j <= Math.floor((z + r) / 32); j++) { var L = ROADOB[i + ',' + j]; if (L) L.forEach(function (O) { if (O.L === lv && !KN[O.key] && live(O) && Math.abs(O.x - x) < r && Math.abs(O.z - z) < r) out.push(O); }); } return out; };
})();
