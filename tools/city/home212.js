/* ---------- update 212c (his asks) ----------
   - "one of these rooms should be buyable as a home": Room 7 at the Sticky Sheets Motel is for sale ($8,000). Once it
     is yours: GO HOME: ROOM 7, a little room with a bed (sleep and save), a sofa and a telly.
   - "your home should be visible on the map and the mini map has an icon for the closest one": every home you have
     (houses, Room 7, and online your flat over your shop) is a green house on the map, and the little map always
     shows the nearest one (on its edge when it is far away, pointing the way).
   - "the hospitals need to be done up some more with paths leading up to it ... the car needs to be drivable and have a
     better model for it, making there 2 vehicles you can do the paramedic missions with": every clinic gets a paved
     path from its door to the road and a drive to its ambulance bay; the ambulance in the bay is a real one you can
     take, with a red and yellow chequered livery and a light bar on the roof that flashes with the siren. There is a
     second paramedic vehicle, the Paramedic Response Car (same livery), parked at every clinic and the hospital, and
     PARAMEDIC runs from the phone work in either. ---- */
(function () {
  /* ---- Room 7 ---- */
  ROOMS.motel212 = { wall: 'wallpaper', floor: 'carpet', keeper: null, props: ['bed', 'sofa', 'tv', 'table'], w: 8, d: 9, h: 2.8, save: 1 };
  function room7() { var p = typeof poisOf === 'function' ? poisOf('motel')[0] : null; if (!p) return null; var y = p.h || groundY(p.x, p.z); return { x: p.x + 4, z: p.z - 7 + 0.05, a: 0, y: y }; }
  function enterRoom7() { var d = room7(); if (!d) return; var RM = IMESH.motel212 || (IMESH.motel212 = roomMesh('motel212'));
    G.fade = 1.2; G.interior = { id: 'motel212', key: 'motel212', RM: RM, door: d, exitX: d.x, exitZ: d.z + 1.3, exitA: 0 };
    P.x = RM.w / 2; P.z = 1.6; P.y = 0; P.a = 0; P.vx = P.vz = 0; CAM.yaw = 0; CAM.pit = -0.42; CAM.x = P.x; CAM.z = 0.6; CAM.y = 2.4; CAM.snap = 1;
    G.indoorUses = [{ x: RM.w / 2, z: 0.5, r: 1.6, label: 'LEAVE', fn: leaveShop }, { x: RM.w / 2, z: RM.d - 2.2, r: 1.8, label: 'SLEEP AND SAVE', fn: sleepSave }]; bigText('ROOM 7', 'The Sticky Sheets Motel', '#ff2630', 2); }
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); var d = room7(); if (!d || !G.uses) return r;
    if (SV.motel212) G.uses.push({ x: d.x, z: d.z + 0.8, r: 1.8, label: 'GO HOME: ROOM 7', blip: 'house', icon: 'H', fn: enterRoom7 });
    else G.uses.push({ x: d.x, z: d.z + 0.8, r: 1.8, label: 'FOR SALE: ROOM 7 ($8,000)', icon: '$', fn: function () { KIT.confirm({ title: 'Room 7, Sticky Sheets Motel', sub: 'Your own room. Sleep and save here any time. The sheets come as they are.', price: 8000, have: Math.floor(SV.money), unit: '$', yes: function () { if (SV.money < 8000) { toast('Not enough money.'); return; } money(-8000); SV.motel212 = 1; KIT.closeMenu(); toast('Room 7 is yours. Do not lift the mattress.'); worldSetup(); persist(); }, no: KIT.closeMenu }); } });
    return r; };
  /* ---- your homes on the maps ---- */
  function homes() { var L = []; try { (SV.houses || []).forEach(function (id) { var h = HOUSES.filter(function (q) { return q.id === id; })[0]; if (h) { var d = doorOf(h.b); L.push({ x: d.x, z: d.z }); } }); } catch (e) {}
    if (SV.motel212) { var r7 = room7(); if (r7) L.push({ x: r7.x, z: r7.z }); }
    var O = window.ONL; if (O && O.on && O.me) { var s = CAST[O.me.char] && CAST[O.me.char].shop; s = SHOPS[s] ? s : 'club'; if (SHOPS[s]) { var d2 = doorOf(SHOPS[s].b); L.push({ x: d2.x, z: d2.z }); } } return L; }
  var RADAR = 0, bl = blipList; blipList = function () { var L = bl.apply(this, arguments), H = homes(); if (!H.length) return L;
    if (RADAR) { var px = P.state === 'car' && P.veh ? P.veh.x : P.x, pz = P.state === 'car' && P.veh ? P.veh.z : P.z; H.sort(function (a, b) { return Math.hypot(a.x - px, a.z - pz) - Math.hypot(b.x - px, b.z - pz); }); H = [H[0]]; }
    H.forEach(function (h) { L.push({ x: h.x, z: h.z, c: '#7aff6a', big: 1, icon: 'H', home212: 1 }); }); return L; };
  function glyph(ctx, x, y, s) { ctx.fillStyle = '#12040a'; ctx.beginPath(); ctx.moveTo(x, y - s - 1.5); ctx.lineTo(x + s + 1.5, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + s + 1); ctx.lineTo(x - s, y + s + 1); ctx.lineTo(x - s, y); ctx.lineTo(x - s - 1.5, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7aff6a'; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y - 0.3); ctx.lineTo(x + s * 0.75, y - 0.3); ctx.lineTo(x + s * 0.75, y + s * 0.8); ctx.lineTo(x - s * 0.75, y + s * 0.8); ctx.lineTo(x - s * 0.75, y - 0.3); ctx.lineTo(x - s, y - 0.3); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#12040a'; ctx.fillRect(x - s * 0.22, y + s * 0.2, s * 0.44, s * 0.6); }
  var dr = drawRadar; drawRadar = function (x, y, r) { RADAR = 1; try { dr.apply(this, arguments); } finally { RADAR = 0; } var H = homes(); if (!H.length || !P) return;
    var px = P.state === 'car' && P.veh ? P.veh.x : P.x, pz = P.state === 'car' && P.veh ? P.veh.z : P.z, zoom = P.state === 'car' && P.veh && Math.abs(P.veh.sp) > 15 ? 0.55 : 0.85, rot = CAM.yaw; H.sort(function (a, b) { return Math.hypot(a.x - px, a.z - pz) - Math.hypot(b.x - px, b.z - pz); });
    var h = H[0], dx = (h.x - px) / CT * zoom, dz = (h.z - pz) / CT * zoom, c = Math.cos(rot + Math.PI), s = Math.sin(rot + Math.PI), rx = dx * c - dz * s, rz = dx * s + dz * c, d = Math.hypot(rx, rz); if (d > r - 6) { rx *= (r - 6) / d; rz *= (r - 6) / d; } glyph(KIT.ctx, x + rx, y + rz, 4); };
  if (typeof drawMap === 'function') { var dm = drawMap; drawMap = function () { var r = dm.apply(this, arguments); window.MAPHOMES212 = homes().length; return r; }; }
  /* ---- clinics: paths, an ambulance you can take and a response car ---- */
  VT.paramedic = { n: 'Paramedic Response Car', cls: 'car', top: 50, acc: 11, grip: 7.8, len: 4.6, wid: 1.8, hgt: 1.45, col: ['#f4f0e6'], cost: 0, body: 'saloon' }; /* update 221: not the ambulance's van parts (they floated round it) */
  if (typeof EXTRAPRICE !== 'undefined') EXTRAPRICE.paramedic = 18000;
  if (typeof JOBS !== 'undefined' && JOBS.para) JOBS.para.need = ['ambulance', 'paramedic'];
  HIPAINT.st212_batt = function (c) { for (var x = 0; x < 64; x += 8) for (var y = 0; y < 2; y++) { c.fillStyle = ((x / 8 + y) % 2) ? '#ffd23a' : '#c4121c'; c.fillRect(x, 20 + y * 12, 8, 12); } c.fillStyle = '#f4f0e6'; c.fillRect(0, 18, 64, 2); c.fillRect(0, 44, 64, 2); };
  var LIV = {}; function livery(type) { if (LIV[type]) return LIV[type]; var t = VT[type], lo = LOFT[t.body] || { low: 0.38, belt: 0.95 }, m = new R3.Mesh(), g = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2 + 0.02, T = TL('st212_batt'), van = t.body === 'van';
    var y0 = lo.low + 0.12, y1 = Math.min(lo.belt - 0.04, y0 + (van ? 0.5 : 0.36)), z0 = -L * (van ? 0.9 : 0.66), z1 = L * (van ? 0.55 : 0.66), U = [0, 46 / 64, 1, 46 / 64, 1, 18 / 64, 0, 18 / 64], k = [0.55, 0.55, 0.55];
    [-1, 1].forEach(function (s) { var x = s * Wd; for (var zz = z0; zz < z1 - 0.01; zz += 0.8) { var za = zz, zb = Math.min(z1, zz + 0.8); if (s > 0) m.quad([x, y0, za], [x, y0, zb], [x, y1, zb], [x, y1, za], U, T, k, [1, 0, 0]); else m.quad([x, y0, zb], [x, y0, za], [x, y1, za], [x, y1, zb], U, T, k, [-1, 0, 0]); } });
    var top = (t.hgt || 1.45) + 0.01, bz = van ? L * 0.35 : -L * 0.05; boxC(m, -0.62, top, bz - 0.14, 0.62, top + 0.05, bz + 0.14, '#2a2a2e'); boxC(m, -0.6, top + 0.05, bz - 0.12, 0.6, top + 0.15, bz + 0.12, '#1a1a1e');
    var lb = { r: [], b: [] }; [-0.42, -0.14, 0.14, 0.42].forEach(function (x, i) { var q = new R3.Mesh(); boxC(q, x - 0.13, top + 0.055, bz - 0.11, x + 0.13, top + 0.145, bz + 0.11, i % 2 ? '#ff2630' : '#4a8aff'); (i % 2 ? lb.r : lb.b).push(q.upload()); });
    if (van) { boxC(m, -0.4, 1.3, -L - 0.012, 0.4, 1.9, -L - 0.004, '#c4121c'); boxC(m, -0.08, 1.38, -L - 0.02, 0.08, 1.82, -L - 0.012, '#f4f0e6'); boxC(m, -0.3, 1.52, -L - 0.02, 0.3, 1.68, -L - 0.012, '#f4f0e6'); }
    return (LIV[type] = { m: m.upload(), lb: lb }); }
  var dv = drawVeh; drawVeh = function (v) { dv(v); if (v.dead || (v.type !== 'ambulance' && v.type !== 'paramedic')) return; if ((v.x - CAM.x) * (v.x - CAM.x) + (v.z - CAM.z) * (v.z - CAM.z) > 120 * 120) return;
    var M = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll), Lv = livery(v.type), on = (v === (P && P.veh) && (G.sirenOn || G.job)) || v.ai && v.ai.siren; R3.draw(Lv.m, ATT, { m: M, tint: [0.85, 0.85, 0.85] });
    var ph = Math.floor(G.t * 6) % 2; Lv.lb.r.forEach(function (q) { R3.draw(q, ATT, { m: M, lit: !on || !ph ? true : false, tint: on && ph ? [1.6, 1.6, 1.6] : [0.45, 0.45, 0.45] }); }); Lv.lb.b.forEach(function (q) { R3.draw(q, ATT, { m: M, lit: !on || ph ? true : false, tint: on && !ph ? [1.6, 1.6, 1.6] : [0.45, 0.45, 0.45] }); });
    if (on) G.dynLights && G.dynLights.push({ x: v.x, y: v.y + 2.6, z: v.z, r: 9, c: ph ? [1, 0.1, 0.1] : [0.2, 0.4, 1], k: 1.2 }); };
  /* the paths and drives, laid on the ground in the clinic's own mesh */
  var LB = LMBUILD.clinic; LMBUILD.clinic = function (o, p) { var r = LB.apply(this, arguments); try { var m = o.m, a = p.a, y = p.y, c = Math.cos(a), s = Math.sin(a), fx = Math.sin(a), fz = Math.cos(a), R = p.R || 6, big = R >= 9.5, FR = Math.min(9.0, R + 0.7);
      function at(u, v) { return [p.x + c * u + fx * v, p.z - s * u + fz * v]; }
      function lane(u, w, tile, hex) { var st = at(u, FR - 0.2), rd = nearestRoad(st[0] + fx * 2, st[1] + fz * 2, 70); if (!rd) return; var ex = rd.x, ez = rd.z, L = Math.hypot(ex - st[0], ez - st[1]) - (rd.E.w / 2) + 0.3; if (L < 0.5 || L > 60) return;
        var dx = (ex - st[0]) / (L + rd.E.w / 2 - 0.3), dz = (ez - st[1]) / (L + rd.E.w / 2 - 0.3), nx = -dz * w / 2, nz = dx * w / 2;
        for (var t = 0; t < L; t += 1.0) { var t1 = Math.min(L, t + 1.0), A = [st[0] + dx * t, st[1] + dz * t], B = [st[0] + dx * t1, st[1] + dz * t1];
          var P0 = [A[0] - nx, groundY(A[0] - nx, A[1] - nz) + 0.06, A[1] - nz], P1 = [A[0] + nx, groundY(A[0] + nx, A[1] + nz) + 0.06, A[1] + nz], P2 = [B[0] + nx, groundY(B[0] + nx, B[1] + nz) + 0.06, B[1] + nz], P3 = [B[0] - nx, groundY(B[0] - nx, B[1] - nz) + 0.06, B[1] - nz];
          m.quad(P0, P1, P2, P3, [0, 0, w / 2, 0, w / 2, 0.5, 0, 0.5], TL(tile), litc(hex, [0, 1, 0]), [0, 1, 0]);
          [-1, 1].forEach(function (sd) { var ex0 = A[0] + nx * sd * 1.04, ez0 = A[1] + nz * sd * 1.04, ex1 = B[0] + nx * sd * 1.04, ez1 = B[1] + nz * sd * 1.04; boxC(m, Math.min(ex0, ex1) - 0.06, groundY(ex0, ez0), Math.min(ez0, ez1) - 0.06, Math.max(ex0, ex1) + 0.06, groundY(ex0, ez0) + 0.1, Math.max(ez0, ez1) + 0.06, '#9a968e'); }); } }
      lane(0, 2.6, 'paver', '#a8a49c'); if (big) lane(8.3, 3.6, 'tarmac' in (ATL.slots || {}) ? 'tarmac' : 'paver', '#5a5a5e');
      p.resp212 = big ? { x: at(-6.8, FR - 2.6)[0], z: at(-6.8, FR - 2.6)[1], a: a + Math.PI / 2 } : { x: at(5.2, FR + 1.8)[0], z: at(5.2, FR + 1.8)[1], a: a + Math.PI / 2 }; } catch (e) {} return r; };
  /* parked ones near you: the ambulance in each bay, a response car at each clinic and at the hospital */
  var SPOTS = null; function spots() { if (SPOTS) return SPOTS; if (typeof CLINICS === 'undefined') return []; var L = [];
    CLINICS.forEach(function (C) { if (C.amb212) L.push({ type: 'ambulance', x: C.amb212.x, z: C.amb212.z, a: C.amb212.a }); if (C.resp212) L.push({ type: 'paramedic', x: C.resp212.x, z: C.resp212.z, a: C.resp212.a });
      if (C.k === 'hosp' && C.door) { var rd = nearestRoad(C.door.x, C.door.z, 40); if (rd) { var ox = rd.x + (C.door.x - rd.x) / (rd.d || 1) * (rd.E.w / 2 - 1.4), oz = rd.z + (C.door.z - rd.z) / (rd.d || 1) * (rd.E.w / 2 - 1.4); L.push({ type: 'ambulance', x: ox, z: oz, a: rd.E ? Math.atan2(rd.dx || 0, rd.dz || 1) : 0 }); L.push({ type: 'paramedic', x: ox + (rd.dx || 0) * 7, z: oz + (rd.dz || 0) * 7, a: Math.atan2(rd.dx || 0, rd.dz || 1) }); } } });
    if (L.length) SPOTS = L; return L; }
  var tick = 0, dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !P || (tick = (tick + 1) % 30)) return;
    spots().forEach(function (S) { var d = Math.hypot(S.x - P.x, S.z - P.z); if (d > 160) return; if (S.v && VEH.indexOf(S.v) >= 0 && !S.v.dead) return; if (S.v && d < 70) return; /* you took it: a new one comes when you are away */
      var v = makeVeh(S.type, S.x, S.z, S.a, { col: 0 }); if (v) { v.rest = 1; S.v = v; } }); };
})();
