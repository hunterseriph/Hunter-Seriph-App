/* ---------- update 201 ---------- */
/* ---- (his ask: "object behind the glow ring are showing as if they are infront of it"): the mission and job markers
   are drawn after everything else now, so whatever stands behind a marker shows behind it. ---- */
(function () {
  window.MARKLAST200 = 1;
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); var marks = G.marks200; if (!marks || !marks.length || G.interior) return;
    marks.forEach(function (k) { if (dist2(k[0], k[1], CAM.x, CAM.z) > 160 * 160 || !inView(k[0], k[1], 4)) return; var y = groundY(k[0], k[1]), col = { mission: [1, 0.85, 0.3], race: [0.3, 0.9, 1], house: [0.5, 1, 0.4], wash: [1, 1, 1], go: [1, 0.9, 0.3] }[k[2]] || [1, 1, 1];
      if (!MARKM) { MARKM = new R3.Mesh(); tub(MARKM, [0, 0, 0], [0, 2.4, 0], 0.75, 0.75, '#ffffff', 14); MARKM.upload(); } R3.draw(MARKM, ATT, { m: MD(k[0], y + Math.sin(G.t * 2) * 0.15, k[1], G.t, 0, 0), lit: false, add: 1, alpha: 0.32, tint: col }); }); };
})();
/* ---- (his ask: "theres space for a carpark just make one on the oposite side of the road, really make that area look
   better"): Sperm World's car park is across the road from the doors: a tarmac apron with a kerb round it, marked bays,
   a way in and a way out, islands with trees, tall lamps, trolley shelters, a pay machine, a zebra crossing over to the
   doors and cars parked in the bays. Nothing is left standing in the road. ---- */
(function () {
  var CP = null;
  /* update 222 (his asks: "there seems to be wild life in the car park and a fence in front of the entrance, and the cars cant
     be accessed for some reason and the carpark and the road arent connected and there isnt pavement leading to the mall
     entrance"): the car park and the ground in front of the doors are real ground now, not paint laid on the grass. The
     car park (and the drive from the road into it) is tarmac lot, so nothing wild wanders onto it and no country fence
     is put along it; the whole front of the mall, from the doors to the road, is raised pavement with a kerb; the cars in
     the bays are real cars you can get into. */
  var RECT = (function () { try { var M0 = mallSite(), cx = (M0.x0 + M0.x1) / 2, z1 = M0.z1, zr0 = null, zr1 = null;
    for (var z = z1 + 2; z < z1 + 80; z += 0.5) { var k = kAt(cx, z); if (k === K_ROAD && zr0 === null) zr0 = z; if (zr0 !== null && k !== K_ROAD && k !== K_BRIDGE) { zr1 = z; break; } } if (zr1 === null) return null;
    var pz0 = zr1 + 3.5, W = 36, D = 28; function okAt(x, z) { var k = kAt(x, z); return k !== K_ROAD && k !== K_BRIDGE && !isWaterK(k) && roadF(x, z) > 2 && !near(BGRID, x, z, 3).some(function (b) { return x > b.x0 - 1 && x < b.x1 + 1 && z > b.z0 - 1 && z < b.z1 + 1; }); }
    while (W > 12) { var good = true; for (var x = cx - W; x <= cx + W && good; x += 4) for (var z2 = pz0; z2 <= pz0 + D && good; z2 += 4) if (!okAt(x, z2)) good = false; if (good) break; W -= 4; }
    var R0 = { cx: cx, zr0: zr0, zr1: zr1, x0: cx - W, x1: cx + W, za: pz0, zb: pz0 + D };
    function setK(x0, z0, x1, z1, k, only) { for (var j = Math.floor(z0 / CT); j <= Math.floor((z1 - 0.01) / CT); j++) for (var i = Math.floor(x0 / CT); i <= Math.floor((x1 - 0.01) / CT); i++) { if (i < 0 || j < 0 || i >= MW || j >= MH) continue; var id = j * MW + i, kk = KM[id]; if (kk === K_ROAD || kk === K_BRIDGE || isWaterK(kk)) continue; if (only && !only(kk)) continue; KM[id] = k; } }
    setK(R0.x0 - 2, zr1, R0.x1 + 2, R0.zb + 2, K_LOT); // the car park and its drive from the road
    setK(cx - 22, z1, cx + 22, zr0, K_PAVE); // the front of the mall down to the road
    return R0; } catch (e) { return null; } })(); window.MALLCP222 = RECT;
  function build() { var M0 = mallSite(), cx = (M0.x0 + M0.x1) / 2, z1 = M0.z1, zr0 = RECT ? RECT.zr0 : null, zr1 = RECT ? RECT.zr1 : null;
    CP = { m: new R3.Mesh(), g: new R3.Mesh(), cars: [] }; if (zr1 === null) { CP.m = CP.m.upload(); CP.g = CP.g.upload(); return; }
    var m = CP.m, g = CP.g, pz0 = zr1 + 3.5, W = 36, D = 28;
    function okAt(x, z) { var k = kAt(x, z); return k !== K_ROAD && k !== K_BRIDGE && !isWaterK(k) && roadF(x, z) > 2 && !near(BGRID, x, z, 3).some(function (b) { return x > b.x0 - 1 && x < b.x1 + 1 && z > b.z0 - 1 && z < b.z1 + 1; }); }
    W = (RECT.x1 - RECT.x0) / 2;
    var x0 = cx - W, x1 = cx + W, za = pz0, zb = pz0 + D, T = TL('asphalt'), W1 = TL('white');
    for (var gx = x0; gx < x1 && false; gx += 4) for (var gz = za; gz < zb; gz += 4) { var a = [gx, groundY(gx, gz) + 0.06, gz], b = [gx + 4, groundY(gx + 4, gz) + 0.06, gz], c = [gx + 4, groundY(gx + 4, gz + 4) + 0.06, gz + 4], d = [gx, groundY(gx, gz + 4) + 0.06, gz + 4]; m.quad(a, d, c, b, uvR(1, 1), T, lit([0, 1, 0]), [0, 1, 0]); }
    function Y(x, z) { return groundY(x, z) + 0.065; }
    [[x0, za, x1, za], [x0, zb, x1, zb], [x0, za, x0, zb], [x1, za, x1, zb]].forEach(function (q, i) { var L = Math.hypot(q[2] - q[0], q[3] - q[1]); for (var s = 0; s < L; s += 2) { if (i === 0 && Math.abs(q[0] + s - cx) < 6) continue; var ax = q[0] + (q[2] - q[0]) * s / L, az = q[1] + (q[3] - q[1]) * s / L; boxC(m, ax - (i < 2 ? 0 : 0.15), Y(ax, az) - 0.1, az - (i < 2 ? 0.15 : 0), ax + (i < 2 ? 2 : 0.15), Y(ax, az) + 0.12, az + (i < 2 ? 0.15 : 2), '#b8b4ac'); } }); // kerb with a way in
    var rows = [za + 3, za + 12, zb - 12, zb - 3], bayW = 2.7, k2 = 0;
    rows.forEach(function (rz, ri) { for (var bx = x0 + 3; bx < x1 - 3; bx += bayW) { if (Math.abs(bx - cx) < 3.5) continue; var y = Y(bx, rz); m.quad([bx - 0.05, y, rz - 2.4], [bx - 0.05, y, rz + 2.4], [bx + 0.05, y, rz + 2.4], [bx + 0.05, y, rz - 2.4], UV1, W1, [0.6, 0.6, 0.6], [0, 1, 0]);
      var hs = hash2(Math.round(bx), ri, 51); if (hs < 0.45 && bx + bayW < x1 - 3 && Math.abs(bx + bayW / 2 - cx) > 3.5) { var types = ['saloon', 'hatch', 'sports', 'van', 'muscle', 'taxi'], tp = types[Math.floor(hash2(Math.round(bx), ri, 52) * types.length)]; if (VT[tp]) CP.cars.push({ type: tp, t: VT[tp], col: Math.floor(hash2(Math.round(bx), ri, 53) * 5), x: bx + bayW / 2, z: rz, y: groundY(bx + bayW / 2, rz) + 0.06, a: ri % 2 ? 0 : Math.PI, pitch: 0, roll: 0, wheelA: 0, steer: 0, sp: 0, hp: 100, driver: null, passRig: null, rest: 1 }); } } });
    [za + 7.5, zb - 7.5].forEach(function (iz) { var y = Y(cx, iz); for (var ix = x0 + 6; ix < x1 - 6; ix += 12) { if (Math.abs(ix - cx) < 4) continue; boxC(m, ix - 3, y - 0.1, iz - 0.9, ix + 3, y + 0.18, iz + 0.9, '#b8b4ac'); boxC(m, ix - 2.85, y + 0.18, iz - 0.75, ix + 2.85, y + 0.2, iz + 0.75, '#3a6a2a'); tree(m, ix, y + 0.2, iz, false, 0.6); addBox(ix - 3, iz - 0.9, ix + 3, iz + 0.9, y - 0.5, y + 0.2); addPost(ix, iz, 0.3, y, y + 4);
      if ((ix / 12 | 0) % 2) { tub(m, [ix + 2.4, y, iz], [ix + 2.4, y + 8, iz], 0.1, 0.07, '#3a3a3e', 6); boxC(m, ix + 1.6, y + 8, iz - 0.25, ix + 3.2, y + 8.15, iz + 0.25, '#3a3a3e'); boxC(g, ix + 1.7, y + 7.95, iz - 0.2, ix + 3.1, y + 8.0, iz + 0.2, '#fff2c8'); addPost(ix + 2.4, iz, 0.12, y, y + 8); } } });
    [[x0 + 3, zb - 7.5], [x1 - 3, za + 7.5]].forEach(function (q) { var y = Y(q[0], q[1]); [-1.6, 1.6].forEach(function (o) { tub(m, [q[0] - 1.2, y, q[1] + o], [q[0] - 1.2, y + 2.2, q[1] + o], 0.05, 0.05, '#c8c8d0', 5); tub(m, [q[0] + 1.2, y, q[1] + o], [q[0] + 1.2, y + 2.2, q[1] + o], 0.05, 0.05, '#c8c8d0', 5); }); boxC(m, q[0] - 1.4, y + 2.2, q[1] - 1.8, q[0] + 1.4, y + 2.3, q[1] + 1.8, '#c4121c');
      for (var tr = 0; tr < 6; tr++) { var tz = q[1] - 1.3 + tr * 0.5; boxC(m, q[0] - 0.35, y + 0.35, tz - 0.2, q[0] + 0.35, y + 0.95, tz + 0.2, '#a8a8b0'); tub(m, [q[0] - 0.3, y, tz], [q[0] - 0.3, y + 0.35, tz], 0.03, 0.03, '#5a5a5e', 4); } addBox(q[0] - 1.4, q[1] - 1.8, q[0] + 1.4, q[1] + 1.8, y, y + 2.3); });
    var py = Y(cx + 5, za + 1.2); boxC(m, cx + 4.6, py, za + 0.9, cx + 5.4, py + 1.6, za + 1.5, '#2a3a5a'); boxC(g, cx + 4.7, py + 1.05, za + 1.51, cx + 5.3, py + 1.4, za + 1.53, '#4adfff'); addBox(cx + 4.6, za + 0.9, cx + 5.4, za + 1.5, py, py + 1.6); // pay machine
    for (var s2 = 0; s2 < 7; s2++) { var zz = zr0 + 0.6 + s2 * (zr1 - zr0 - 1.2) / 6.5; m.quad([cx - 2.5, groundY(cx, zz) + 0.07, zz], [cx - 2.5, groundY(cx, zz) + 0.07, zz + 0.5], [cx - 1, groundY(cx, zz) + 0.07, zz + 0.5], [cx - 1, groundY(cx, zz) + 0.07, zz], UV1, W1, [0.6, 0.6, 0.6], [0, 1, 0]); } // the crossing to the doors
    CP.m = m.upload(); CP.g = g.upload(); }
  (function clearTrees() { try { var M0 = mallSite(), cx = (M0.x0 + M0.x1) / 2, zr0 = null, zr1 = null; for (var z = M0.z1 + 2; z < M0.z1 + 80; z += 0.5) { var k = kAt(cx, z); if (k === K_ROAD && zr0 === null) zr0 = z; if (zr0 !== null && k !== K_ROAD && k !== K_BRIDGE) { zr1 = z; break; } } if (zr1 === null) return;
    for (var x = cx - 40; x <= cx + 40; x += CT) for (var z2 = zr1; z2 <= zr1 + 34; z2 += CT) { var i = Math.floor(x / CT), j = Math.floor(z2 / CT); if (i >= 0 && j >= 0 && i < MW && j < MH) CLR[j * MW + i] = 1; } } catch (e) {} })(); // no wild trees on the car park
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var M0 = mallSite(); if (dist2((M0.x0 + M0.x1) / 2, M0.z1, CAM.x, CAM.z) > 500 * 500) return; if (!CP) build(); R3.draw(CP.m, ATT); R3.draw(CP.g, ATT, { lit: false });
    var live = CP.cars.filter(function (c) { return c.v && VEH.indexOf(c.v) >= 0 && !c.v.dead; }).length;
    CP.cars.forEach(function (c) { if (c.v && VEH.indexOf(c.v) >= 0 && !c.v.dead) return; c.v = null; if (live >= 12) return; if (dist2(c.x, c.z, P.x, P.z) > 150 * 150 || dist2(c.x, c.z, P.x, P.z) < 25 * 25 && inView(c.x, c.z, 4)) return; for (var i = 0; i < VEH.length; i++) if (dist2(VEH[i].x, VEH[i].z, c.x, c.z) < 6) return; var v = makeVeh(c.type, c.x, c.z, c.a, { col: c.col }); v.parked = 1; v.mallBay = 1; c.v = v; live++; }); };
})();
/* ---- the start of the 3D overhaul (his ask: "make everything a 3d model based on what the sprites look like ... from
   ps1 style to ps2 style"): the flat shop windows and doors are real now. Every shop window is set back into the wall
   inside a frame, with a sill, a glazing bar, the shop's display behind and things on a display shelf; every door sits
   inside a frame with a step at its foot and a handle you can see from the side. ---- */
(function () { var TW = null, TD = null;
  var sq = standQ; standQ = function (m, cx, cz, a, w, y0, y1, T, k, g, u) { if (TW === null && window.ATL) { TW = TL('shopwin'); TD = TL('door'); }
    if (T !== TW && T !== TD) return sq.apply(this, arguments);
    var nx = Math.sin(a), nz = Math.cos(a), ux = Math.cos(a), uz = -Math.sin(a), h = y1 - y0, deep = T === TW ? 0.22 : 0.14, frame = T === TW ? '#2a2a2e' : '#3a2416';
    sq(m, cx, cz, a, w, y0, y1, T, k, g, u); // the window / the door stay where they were; the frame stands out from the wall round them, so they sit set back inside it
    function P(t, s) { return [cx + ux * t + nx * s, cz + uz * t + nz * s]; }
    [-1, 1].forEach(function (sd) { var p = P(sd * (w / 2 + 0.07), deep / 2); boxR(m, p[0], p[1], a, 0.08, deep / 2, y0, y1 + 0.1, frame); });
    var tp = P(0, deep / 2); boxR(m, tp[0], tp[1], a, w / 2 + 0.15, deep / 2, y1, y1 + 0.14, frame);
    if (T === TW) { var sl = P(0, deep / 2 + 0.05); boxR(m, sl[0], sl[1], a, w / 2 + 0.14, deep / 2 + 0.05, y0 - 0.1, y0 + 0.03, '#8a8a86'); var mu = P(0, 0.02); boxR(m, mu[0], mu[1], a, 0.035, 0.02, y0, y1, frame); var tr = P(0, 0.02); boxR(m, tr[0], tr[1], a, w / 2, 0.02, y0 + (y1 - y0) * 0.72, y0 + (y1 - y0) * 0.72 + 0.05, frame);
      for (var i = 0; i < 5; i++) { var t = -w / 2 + 0.3 + i * (w - 0.6) / 4, pp = P(t, deep * 0.6), col = ['#c4121c', '#ffe36a', '#4adfff', '#f1e7d0', '#7aff6a', '#ff7ab0'][(i + Math.round(cz)) % 6]; ell(m, pp[0], y0 + 0.08, pp[1], 0.14, 0.09, 0.07, i % 2 ? '#2e5a24' : '#3a6a2a', 6, 3); ell(m, pp[0], y0 + 0.17, pp[1], 0.05, 0.04, 0.05, col, 5, 2); } }
    else { var st = P(0, 0.22); boxR(m, st[0], st[1], a, w / 2 + 0.15, 0.22, y0 - 0.1, y0 + 0.08, '#8a8a86'); var hd = P(w * 0.32, 0.04); boxR(m, hd[0], hd[1], a, 0.04, 0.04, y0 + 0.95, y0 + 1.05, '#c8a040'); var hp = P(0, 0.015); boxR(m, hp[0], hp[1], a, w * 0.35, 0.012, y0 + 1.6, y0 + 1.75, '#c8a040'); } };
})();
