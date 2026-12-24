/* ---- update 319 (his ask: "i want you to look a the hitboxes and collision for everything"), indoors. Every room was
   gone over with what is drawn next to what stops you:
   - things you walked through are solid now: bar and arcade stools, the kitchen stools at home, the gym's bars and bag,
     the bank's ropes, candle stands, the shop walls, glass fronts, shelves and benches in the mall, the airport's arches,
     the fireplaces in the keeps, Sir Johnathan's bed, the altar, Beeb's long seat, Room 7's bed and telly
   - things that were solid where there was nothing: the corners round the fountains and the hot tub (round now), the air
     under the top of the escalators, the ends of the baggage belt, and the whole block of airport seats (you can walk
     between the rows, and sit in any of them)
   - the steps up to the thrones and the altar hold you up (you waded through them)
   - if you do end up inside something, it puts you out of the nearest side; and you never stand up into a table ---- */
(function () {
  if (typeof roomMesh !== 'function' || typeof interiorCollide !== 'function') return;
  function near0(a, b) { return Math.abs(a - b) < 0.02; }
  function has(RM, x0, z0, x1, z1) { return RM.boxes.some(function (b) { return near0(b[0], x0) && near0(b[1], z0) && near0(b[2], x1) && near0(b[3], z1); }); }
  function cut(RM, x0, z0, x1, z1) { RM.boxes = RM.boxes.filter(function (b) { return !(near0(b[0], x0) && near0(b[1], z0) && near0(b[2], x1) && near0(b[3], z1)); }); }
  function fit(id, RM) {
    var R0 = ROOMS[id] || RM.R || {}, w = RM.w, d = RM.d, cx = w / 2, B, P = RM.posts319 || (RM.posts319 = []), S = RM.steps319 = [], m = new R3.Mesh(), pl = R0.place;
    B = RM.boxes;
    /* what the plain rooms are furnished with */
    (R0.props || []).forEach(function (pr, i) { var px = 1.5 + ((i * 3.3) % (w - 3));
      if (pr === 'weights') { [-0.5, 0.5].forEach(function (s) { tub(m, [px + s, 0, 3], [px + s, 0.88, 3], 0.03, 0.03, '#2a2a2e~powder', 6); boxC(m, px + s - 0.04, 0, 2.72, px + s + 0.04, 0.05, 3.28, '#2a2a2e~powder'); boxC(m, px + s - 0.045, 0.84, 2.94, px + s + 0.045, 0.875, 3.06, '#c4121c~powder'); }); boxC(m, px - 0.5, 0.2, 2.97, px + 0.5, 0.25, 3.03, '#2a2a2e~powder'); B.push([px - 0.9, 2.78, px + 0.9, 3.22]); }
      if (pr === 'candles') { boxC(m, 0.8, 0.86, d - 1.1, 4.2, 0.9, d - 0.9, '#2a2226~wood'); [0.95, 2.5, 4.05].forEach(function (x) { boxC(m, x - 0.03, 0, d - 1.05, x + 0.03, 0.86, d - 0.95, '#1c181e~powder'); boxC(m, x - 0.05, 0, d - 1.16, x + 0.05, 0.04, d - 0.84, '#1c181e~powder'); }); B.push([0.8, d - 1.1, 4.2, d - 0.9]); } });
    if (R0.arcade && typeof ARCADES !== 'undefined' && ARCADES[id]) cabSpots(id, RM).forEach(function (c) { P.push([c.x + Math.sin(c.a) * 0.9, c.z + Math.cos(c.a) * 0.9, 0.19]); });
    if (id === 'gym') P.push([1.2, 7, 0.26]);
    if (id === 'bank') B.push([w / 2 - 2.2, d - 4.63, w / 2 + 2.3, d - 4.57]);
    if (id === 'beebs') B.push([0.3, 9.2, 1.4, 12], [15.15, 2.15, 16, 4.25]);
    if (id === 'unit313') P.push([10.2, 26.6, 0.29], [10.9, 26.9, 0.29], [10.6, 26, 0.29], [1.75, 2.6, 0.24]);
    if (/^home\d/.test(id)) { [w - 5.4, w - 4.0].forEach(function (x) { P.push([x, d - 4.5, 0.22]); }); B.push([1.4, 2.4, 3.2, 2.8], [w - 0.9, 4.0, w - 0.2, 4.6]); if (RM.tub) { var T = RM.tub; cut(RM, T.x - 1.8, T.z - 1.8, T.x + 1.8, T.z + 1.8); B = RM.boxes; P.push([T.x, T.z, 1.9]); } }
    if (id === 'motel212') { var y = d - 0.15; boxC(m, cx - 1.2, 0, y - 0.6, cx + 1.2, 0.6, y, '#2a1a10~wood'); boxC(m, cx - 1, 0.6, y - 0.35, cx + 1, 1.8, y - 0.2, '#12040a~plastic'); standQ(m, cx, y - 0.36, Math.PI, 1.8, 0.7, 1.7, TL('bb_twitch'), 1.4, 0.6); B.push([cx - 1.2, y - 0.6, cx + 1.2, y]); if (!has(RM, w - 2.6, 1.2, w - 0.3, 3.4)) B.push([w - 2.5, 1.2, w - 0.3, 3.4]); }
    if (pl === 'keep') { B.push([w - 1.3, 13, w, 18], [cx - 1.5, d - 2.4, cx + 1.5, d - 0.7]); S.push([cx - 4, d - 6, cx + 4, d, 0.5], [cx - 3, d - 4.5, cx + 3, d, 1.0], [cx - 1.5, d - 6.45, cx + 1.5, d - 6, 0.25], [cx - 1.5, d - 4.95, cx + 1.5, d - 4.5, 0.75]);
      boxC(m, cx - 1.5, 0, d - 6.45, cx + 1.5, 0.25, d - 6, '#4c4742~concrete'); boxC(m, cx - 1.5, 0.5, d - 4.95, cx + 1.5, 0.75, d - 4.5, '#423d39~concrete'); }
    if (pl === 'grotto') P.push([3, 5, 0.95]);
    if (pl === 'chapel') { S.push([cx - 2, d - 3, cx + 2, d, 0.4], [cx - 1.2, d - 3.4, cx + 1.2, d - 3, 0.2]); boxC(m, cx - 1.2, 0, d - 3.4, cx + 1.2, 0.2, d - 3, '#423d39~concrete'); B.push([cx - 3, d - 1.3, cx - 1.6, d - 1.1], [cx + 1.6, d - 1.3, cx + 3, d - 1.1]); [-1, 1].forEach(function (s) { for (var k = 1; k < 4; k++) tub(m, [cx + s * (1.8 + k * 0.35), 0, d - 1.2], [cx + s * (1.8 + k * 0.35), 0.42, d - 1.2], 0.09, 0.07, '#2a2226~powder', 8, { cap: 1 }); }); }
    if (pl === 'mall' && RM.units) mall(RM, B, P);
    if (pl === 'airport' && RM.seatsA) airport(RM, P);
    if (id === 'drop') drop(RM, B, P);
    if (m.n) RM.x319 = m.upload();
  }
  function mall(RM, B, P) { var w = RM.w, d = RM.d, cx = w / 2;
    RM.units.forEach(function (u) { var L = u.side < 0, x0 = L ? 0 : w - 7, x1 = L ? 7 : w, fx = L ? 7 : w - 7, z = u.z; B.push([x0, z - 4.2, x1, z - 4.0], [x0, z + 4.0, x1, z + 4.2], [fx - 0.06, z - 3.95, fx + 0.06, z - 1.4], [fx - 0.06, z + 1.4, fx + 0.06, z + 3.95], L ? [0, z - 3.5, 0.6, z + 3.5] : [w - 0.6, z - 3.5, w, z + 3.5]); });
    [[cx - 6, 22, 0.3, 1.2], [cx + 6, 22, 0.3, 1.2], [cx, 16, 1.2, 0.3], [cx, 28, 1.2, 0.3]].forEach(function (b) { B.push([b[0] - b[2], b[1] - b[3], b[0] + b[2], b[1] + b[3]]); });
    [44, 58, 70].forEach(function (z) { [-1, 1].forEach(function (s) { var x = cx + s * 4.5; B.push([x - 1.1, z - 0.25, x + 1.1, z + 0.25]); }); });
    (RM.food || []).forEach(function (s) { B.push([s.x - 0.22, s.z - 0.22, s.x + 0.22, s.z + 0.22]); });
    /* the fountains are round; you can walk in under the top half of the escalators. The people shopping go by the boxes, so the fountains keep theirs for them */
    [[22, 4], [d - 24, 3]].forEach(function (f) { RM.boxes.forEach(function (b) { if (near0(b[0], cx - f[1]) && near0(b[1], f[0] - f[1])) b.rd319 = 1; }); P.push([cx, f[0], f[1]]); });
    [cx - 3, cx + 3].forEach(function (x) { cut(RM, x - 0.7, 30, x + 0.7, 38); RM.boxes.push([x - 0.7, 30, x + 0.7, 33.3]); }); }
  function airport(RM, P) { var w = RM.w, d = RM.d, cx = w / 2; cut(RM, cx - 7, 3.6, cx + 7.4, 9.0); cut(RM, 1, d - 3.6, w - 1, d - 2.6); var B = RM.boxes;
    for (var r = 0; r < 3; r++) { var z = 4 + r * 2.2, x0 = cx - 6.3; B.push([x0 - 0.35, z - 0.34, x0 + 5.75, z + 0.3], [x0 + 4 * 1.8 + 1.2 - 0.35, z - 0.34, x0 + 7 * 1.8 + 1.2 + 0.35, z + 0.3]); }
    [w - 8, w - 4].forEach(function (x) { B.push([x - 0.9, 15, x - 0.7, 15.6], [x + 0.7, 15, x + 0.9, 15.6]); });
    for (var k = 0; k < 5; k++) { var x = 6 + k * 6; B.push([x - 2.5, d - 3.6, x + 2.5, d - 2.6]); } }
  function drop(RM, B, P) { var w = RM.w, d = RM.d; [-2.4, -0.8, 0.8, 2.4].forEach(function (u) { P.push([w / 2 + u, d - 3.6, 0.2]); }); B.push([w / 2 - 3.8, d - 0.8, w / 2 + 3.8, d]); }
  var rm = roomMesh; roomMesh = function (id) { var RM = rm.apply(this, arguments); if (!RM || RM.hit319 || !RM.boxes) return RM; RM.hit319 = 1; try { fit(id, RM); } catch (e) { if (window.console) console.warn('rooms319', id, e); } return RM; };
  var di = drawInterior; drawInterior = function () { var r = di.apply(this, arguments), I = G.interior, X = I && I.RM && I.RM.x319; if (I && I.RM && I.RM.seats253 && !I.RM.s319) { I.RM.s319 = 1; I.RM.seats253.forEach(function (s) { (I.RM.posts319 || (I.RM.posts319 = [])).push([s.x, s.z, 0.2]); }); } if (X && !(window.I315 && I315.club && I315.on && I315.on() && I315.club.under && I315.club.under())) R3.draw(X, ATT); return r; };
  /* the motel telly stood across its own front door */
  if (ROOMS.motel212) ROOMS.motel212.props = ['bed', 'sofa', '', 'table'];

  /* ---- round things, and a way out ---- */
  function mine(x, z) { return P && !G.seat && Math.abs(x - P.x) < 0.7 && Math.abs(z - P.z) < 0.7; }
  var ic = interiorCollide; interiorCollide = function (x, z, r) { var c = ic.apply(this, arguments), I = G.interior, RM = I && I.RM; if (!RM) return c; var L = RM.posts319, px = c.x || 0, pz = c.z || 0, i, hit = c.hit;
    if (L) for (i = 0; i < L.length; i++) { var q = L[i], dx = x + px - q[0], dz = z + pz - q[1], m = r + q[2], dd = dx * dx + dz * dz; if (dd < m * m) { dd = Math.sqrt(dd); if (dd < 0.001) { dx = 0; dz = -1; dd = 1; m = 0.1; } px += dx / dd * (m - dd); pz += dz / dd * (m - dd); hit = 1; } }
    if (mine(x, z) && !(window.I315 && I315.club && I315.on && I315.on())) for (i = 0; i < RM.boxes.length; i++) { var b = RM.boxes[i], X = x + px, Z = z + pz; if (b.rd319 || X <= b[0] || X >= b[2] || Z <= b[1] || Z >= b[3]) continue;
      var a = [b[0] < 0.7 ? 99 : X - b[0], b[2] > RM.w - 0.7 ? 99 : b[2] - X, b[1] < 0.7 ? 99 : Z - b[1], b[3] > RM.d - 0.7 ? 99 : b[3] - Z], k = 0; for (var j = 1; j < 4; j++) if (a[j] < a[k]) k = j; if (a[k] > 90) continue; var s = Math.min(a[k] + r, 0.1); if (k === 0) px -= s; else if (k === 1) px += s; else if (k === 2) pz -= s; else pz += s; hit = 1; }
    return { x: px, z: pz, hit: hit }; };
  /* steps you can stand on */
  var sy = standY; standY = function (x, z, y) { var g = sy.apply(this, arguments), I = G.interior, S = I && I.RM && I.RM.steps319; if (!S || !S.length || window.I315 && I315.on && I315.on()) return g; for (var i = 0; i < S.length; i++) { var s = S[i]; if (x > s[0] - 0.05 && x < s[2] + 0.05 && z > s[1] - 0.05 && z < s[3] + 0.05 && s[4] > g && (y === undefined || s[4] <= y + 0.65)) g = s[4]; } return g; };

  /* ---- getting up: somewhere there is room, on your side of the table ---- */
  function room(x, z, y, r) { var c = collide(x, z, r, y + 0.05, 1.5); if (Math.abs(c.x) + Math.abs(c.z) > 0.02) return false; var I = G.interior; if (I && I.RM) return !I.RM.boxes.some(function (b) { return !b.rd319 && x > b[0] && x < b[2] && z > b[1] && z < b[3]; }); var g = standY(x, z, y + 0.6); return Math.abs(g - y) < 0.9 && !isWaterK(kAt(x, z)); }
  window.FREE319 = function (x, z, y, a, r, fl) { r = r || 0.34; for (var d = 0; d < 9; d++) for (var k = 0; k < 16; k++) { var u = a + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8, R = 0.55 + d * 0.25, X = x + Math.sin(u) * R, Z = z + Math.cos(u) * R; if (room(X, Z, y, r) && (fl === undefined || Math.abs(standY(X, Z, fl + 0.6) - fl) < 0.35)) return { x: X, z: Z }; } return null; };
  /* the ground round a seat outdoors: what most of it is, so a table or the sea beside a pier does not count */
  function lvl(s, y) { var L = []; for (var k = 0; k < 8; k++) L.push(standY(s.x + Math.sin(k * Math.PI / 4) * 1.1, s.z + Math.cos(k * Math.PI / 4) * 1.1, y + 0.6)); L.sort(function (a, b) { return a - b; }); return L[3]; }
  if (typeof standUp === 'function') { var su = standUp; standUp = function () { var S = G.seat, s = S && S.s, y = P.y, r = su.apply(this, arguments); try { var b0 = G.interior || !s ? undefined : lvl(s, y); if (s && !G.seat && (!room(P.x, P.z, G.interior ? 0 : P.y, 0.32) || b0 !== undefined && P.y > b0 + 0.4)) { var f = FREE319(s.x, s.z, G.interior ? 0 : b0, s.kind === 'stool' ? (s.a || 0) + Math.PI : s.a || 0, 0, b0); if (f) { P.x = f.x; P.z = f.z; if (s.spray) P.a = s.a || 0; P.y = G.interior ? standY(f.x, f.z, 1) : standY(f.x, f.z, b0 + 0.6); } } } catch (e) {} return r; }; }

  /* ---- the prompts that could not be reached ---- */
  var es = enterShop; enterShop = function (id, homeId, special) { var r = es.apply(this, arguments), I = G.interior; try { if (I && G.indoorUses) { G.indoorUses.forEach(function (u) { if (u.label === 'GET IN THE HOT TUB') u.r = Math.max(u.r, 2.5); else if (u.label === 'SIT DOWN') u.r = Math.max(u.r, I.id === 'tb' ? 1.05 : 0.95); }); if (id === 'airport' && I.RM && I.RM.seatsA) walkers(I.RM); if (special === 'mall' && I.RM) PEDS.forEach(function (q) { if (q.inside === 'mall' && q.state === 'walk') for (var t = 0; t < 40 && inBox(I.RM, q.x, q.z, 0.4); t++) { q.x = rnd(9, I.RM.w - 9); q.z = rnd(4, 60); } }); /* some stood in the fountain, turning round and round */ } } catch (e) { if (window.console) console.warn('rooms319', e); } return r; };

  /* ---- the airport: people queue, look up at the board, sit down with their bags and get a coffee (they walked through the seats) ---- */
  function inBox(RM, x, z, p) { for (var i = 0; i < RM.boxes.length; i++) { var b = RM.boxes[i]; if (x > b[0] - p && x < b[2] + p && z > b[1] - p && z < b[3] + p) return true; } return false; }
  function spot(RM) { var r = Math.random(), w = RM.w, cx = w / 2, q, t; if (r < 0.3) { q = RM.desks[Math.floor(Math.random() * RM.desks.length)]; return { x: q.ux + rnd(-0.3, 0.3), z: q.uz - 0.2 - Math.floor(Math.random() * 3) * 1.1, look: 0, wait: rnd(4, 9) }; } if (r < 0.52) return { x: cx + rnd(-6, 6), z: rnd(9.2, 10), look: 0, wait: rnd(4, 10) }; if (r < 0.76) { q = RM.seatsA[Math.floor(Math.random() * RM.seatsA.length)]; if (!PEDS.some(function (p) { return p.inside === 'airport' && p.T319 && p.T319.seat === q; })) return { x: q.x, z: q.z + 0.02, look: 0, wait: rnd(10, 25), sit: 1, seat: q }; } if (r < 0.86) return { x: 4.5, z: rnd(12.6, 17.4), look: -Math.PI / 2, wait: rnd(4, 8) };
    for (t = 0; t < 20; t++) { var x = rnd(3, w - 3), z = rnd(2, 20); if (!inBox(RM, x, z, 0.6)) return { x: x, z: z, wait: rnd(0, 2) }; } return { x: cx, z: 12, wait: 1 }; }
  function walkers(RM) { PEDS.forEach(function (q) { if (q.inside !== 'airport' || q.state !== 'walk') return; for (var t = 0; t < 40 && inBox(RM, q.x, q.z, 0.4); t++) { q.x = rnd(3, RM.w - 3); q.z = rnd(2, 20); } q.T319 = spot(RM); q.stuck = 0;
      q.ctl = function (p, dt) { p.y = 0; var T = p.T319; if (p.waitT > 0) { p.waitT -= dt; p.vx = p.vz = 0; p.sp = 0; if (T.look !== undefined) p.a += angDiff(p.a, T.look) * Math.min(1, dt * 5); p.sitting = T.sit && p.waitT > 0 ? 1 : 0; if (p.sitting) { p.x = T.x; p.z = T.z; } if (p.waitT <= 0) { p.sitting = 0; if (T.sit) p.z = T.z + 0.75; p.T319 = spot(RM); } return; }
        var gx = T.x, gz = T.z + (T.sit ? 0.75 : 0), dx = gx - p.x, dz = gz - p.z, d = Math.hypot(dx, dz); if (d < 0.35) { p.waitT = Math.max(0.1, T.wait); return; } var a = Math.atan2(dx, dz); if (p.side319 > 0) { p.side319 -= dt; a = p.sa319; } p.a += angDiff(p.a, a) * Math.min(1, dt * 6); var sp = 1.25, nx = p.x + Math.sin(p.a) * sp * dt, nz = p.z + Math.cos(p.a) * sp * dt;
        if (inBox(RM, nx, nz, 0.3)) { if (!(p.side319 > 0)) { p.sa319 = Math.abs(dx) > 1 ? (dx > 0 ? Math.PI / 2 : -Math.PI / 2) : p.x > RM.w / 2 ? Math.PI / 2 : -Math.PI / 2; } else p.sa319 += Math.PI / 2; p.side319 = 0.9; p.stuck += dt; p.vx = p.vz = 0; p.sp = 0; if (p.stuck > 1.5) { p.stuck = 0; p.T319 = spot(RM); } return; }
        p.x = clamp(nx, 0.8, RM.w - 0.8); p.z = clamp(nz, 1, RM.d - 1); p.vx = Math.sin(p.a) * sp; p.vz = Math.cos(p.a) * sp; p.sp = sp; p.ph = (p.ph || 0) + dt * sp * 2.4; }; }); }
  var dp = drawPed; drawPed = function (p) { if (p.sitting && p.inside === 'airport' && typeof poseSit === 'function') { var Q = pose0(); poseSit(Q); Q.y = -0.45; drawPerson(p.rig, p.x, p.y, p.z, p.a, Q, {}); return; } return dp.apply(this, arguments); };
})();
