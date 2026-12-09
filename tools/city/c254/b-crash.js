/* ---------- update 254 (his ask: "hitting another car looks a bit cartoony, can we make the physics a little more realistic
   like the car getting visible damage"):
   - crashes: the knock goes through where the cars touch, so a hit on a corner spins a car round; heavier cars push
     lighter ones; very little bounce, and the paint scrapes drag along each other. Walls are the same: a head-on stops
     you dead, a glancing scrape keeps you going.
   - damage you can see: the panel that took the hit crumples in. Bonnets and boots fold back and dip, doors and wings
     cave in round the point of impact, the dented metal goes dark and scuffed. Sparks fly off the hit, and a car that
     has taken a beating smokes from under the bonnet. A respray or repair at Cream Customs puts it right. ---------- */
(function () {
  var E_CAR = 0.12, E_WALL = 0.1, MU = 0.45, ST = 16;
  function cls(v) { return v && v.t ? v.t.cls : ''; }
  function mass(v) { var t = v.t, c = t.cls; return Math.max(0.6, t.len * t.wid) * (t.heavy ? 2.2 : 1) * (c === 'bike' || c === 'board' ? 0.35 : 1); }
  function inert(v, m) { var t = v.t; return m * (t.len * t.len + t.wid * t.wid) / 12; }
  function fw(v) { return [Math.sin(v.a), Math.cos(v.a)]; }
  function rt(v) { return [Math.cos(v.a), -Math.sin(v.a)]; }
  function kx(rx, rz, nx, nz) { return rz * nx - rx * nz; } // how a push at (rx, rz) turns the car
  function vel(v) { if (v.ai && !v.ai.phys && v.vx === undefined) { var f = fw(v), s = v.ai.sp || 0; return [f[0] * s, f[1] * s]; } return [v.vx || 0, v.vz || 0]; }
  /* the corner (or the middle of the side) of a car furthest along a direction */
  function support(v, dx, dz) { var f = fw(v), r = rt(v), hl = v.t.len / 2 * 0.95, hw = v.t.wid / 2, a1 = dx * f[0] + dz * f[1], a2 = dx * r[0] + dz * r[1];
    var s1 = Math.abs(a1) < 0.35 ? a1 / 0.35 : Math.sign(a1), s2 = Math.abs(a2) < 0.35 ? a2 / 0.35 : Math.sign(a2); return [v.x + f[0] * hl * s1 + r[0] * hw * s2, v.z + f[1] * hl * s1 + r[1] * hw * s2]; }

  /* ================= car against car ================= */
  carHits = function (dt) {
    var v = P.veh; if (!v || cls(v) === 'heli' || cls(v) === 'plane') return; var sp = Math.hypot(v.vx, v.vz), c = Math.cos(v.a), s = Math.sin(v.a);
    PEDS.forEach(function (p) { if (p.dead || p.inVeh || p.downT > 0) return; var dx = p.x - v.x, dz = p.z - v.z, lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx) < v.t.wid / 2 + 0.12 && Math.abs(lz) < v.t.len / 2 + 0.12) {
      if (sp > 4) { hurtPed(p, sp * 4, P, [v.vx / sp, 0.5, v.vz / sp], 1); p.vx = v.vx * 0.9; p.vz = v.vz * 0.9; p.vy = 3 + sp * 0.15; if (sp > 15) stuntBonus('splat'); } else { p.x += lx > 0 ? 0.1 : -0.1; } } });
    VEH.forEach(function (o) { if (o === v || cls(o) === 'heli' || cls(o) === 'plane') return; if (Math.abs(o.x - v.x) > 9 || Math.abs(o.z - v.z) > 9) return; var hb = obbHit(v, o); if (!hb) return;
      var nx = hb.nx, nz = hb.nz, ma = mass(v), mb = mass(o), Ia = inert(v, ma), Ib = inert(o, mb);
      // pushed apart, the lighter one further
      var push = hb.d; o.rest = 0; if (o.ai) o.ai.phys = 1; o.x += nx * push * ma / (ma + mb); o.z += nz * push * ma / (ma + mb); v.x -= nx * push * mb / (ma + mb); v.z -= nz * push * mb / (ma + mb);
      var p1 = support(v, nx, nz), p2 = support(o, -nx, -nz), cx = (p1[0] + p2[0]) / 2, cz = (p1[1] + p2[1]) / 2, rax = cx - v.x, raz = cz - v.z, rbx = cx - o.x, rbz = cz - o.z;
      var va = vel(v), vb = vel(o), wa = v.spin254 || 0, wb = o.spin254 || 0;
      var pax = va[0] + wa * raz, paz = va[1] - wa * rax, pbx = vb[0] + wb * rbz, pbz = vb[1] - wb * rbx, ux = pax - pbx, uz = paz - pbz, un = ux * nx + uz * nz;
      if (un <= 0) return;
      var ka = kx(rax, raz, nx, nz), kb = kx(rbx, rbz, nx, nz), j = (1 + E_CAR) * un / (1 / ma + 1 / mb + ka * ka / Ia + kb * kb / Ib);
      var tx = -nz, tz = nx, ut = ux * tx + uz * tz, kta = kx(rax, raz, tx, tz), ktb = kx(rbx, rbz, tx, tz), jt = clamp(ut / (1 / ma + 1 / mb + kta * kta / Ia + ktb * ktb / Ib), -MU * j, MU * j);
      if (o.vx === undefined) { o.vx = vb[0]; o.vz = vb[1]; }
      v.vx -= (nx * j + tx * jt) / ma; v.vz -= (nz * j + tz * jt) / ma; o.vx += (nx * j + tx * jt) / mb; o.vz += (nz * j + tz * jt) / mb;
      v.spin254 = clamp(wa - (ka * j + kta * jt) / Ia, -4, 4); o.spin254 = clamp(wb + (kb * j + ktb * jt) / Ib, -4, 4);
      if (o.ai) { o.ai.bump = 1.2; o.ai.phys = 1; }
      var rel = un;
      if (rel > 2.5) { dent(v, cx, cz, rel * mb / (ma + mb) * 2); dent(o, cx, cz, rel * ma / (ma + mb) * 2); sparks(cx, (v.y + o.y) / 2 + 0.55, cz, rel, nx, nz); }
      if (rel > 5) { hurtVeh(o, rel * 2.2, P); hurtVeh(v, rel * 1.2, null); if (G.t > (v.crashT || 0) && dist2(v.x, v.z, P.x, P.z) < 35 * 35) { v.crashT = G.t + 1.2; sfx.play('crash'); } CAM.shake = Math.min(0.5, 0.12 + rel * 0.02); if (o.t.cop) crime('hitcop', v.x, v.z); else crime('ram', v.x, v.z, 0.3); }
      else if (rel > 2 && G.t > (v.scrT || 0)) { v.scrT = G.t + 0.5; try { sfx.play('hit'); } catch (e) {} } });
  };

  /* ================= car against a wall, a post or a building ================= */
  window.WALLHIT254 = function (v, nn, vn) { var c0 = cls(v); if (c0 === 'boat' || c0 === 'heli' || c0 === 'plane') { if (vn < 0) { v.vx -= nn[0] * vn * 1.2; v.vz -= nn[1] * vn * 1.2; } v.vx *= 0.8; v.vz *= 0.8; return; }
    var m = mass(v), I = inert(v, m), p = support(v, -nn[0], -nn[1]), rx = p[0] - v.x, rz = p[1] - v.z, w = v.spin254 || 0, px = v.vx + w * rz, pz = v.vz - w * rx, un = -(px * nn[0] + pz * nn[1]);
    if (un <= 0) return; var k = kx(rx, rz, nn[0], nn[1]), j = (1 + E_WALL) * un / (1 / m + k * k / I);
    var tx = -nn[1], tz = nn[0], ut = px * tx + pz * tz, kt = kx(rx, rz, tx, tz), jt = clamp(-ut / (1 / m + kt * kt / I), -MU * j, MU * j);
    v.vx += (nn[0] * j + tx * jt) / m; v.vz += (nn[1] * j + tz * jt) / m; v.spin254 = clamp(w + (k * j + kt * jt) / I * 0.6, -3.5, 3.5);
    if (un > 3) { dent(v, p[0], p[1], un * 1.6); sparks(p[0], v.y + 0.5, p[1], un, nn[0], nn[1]); } };

  /* ================= sparks and smoke ================= */
  function sparks(x, y, z, sp, nx, nz) { if (dist2(x, z, CAM.x, CAM.z) > 70 * 70) return; var n = Math.min(10, 2 + Math.floor(sp / 2.5)); for (var i = 0; i < n; i++) addFx({ k: 'spark', x: x, y: y + rnd(-0.2, 0.25), z: z, vx: -nz * rnd(-5, 5) + rnd(-1.5, 1.5), vy: rnd(0.5, 3.5), vz: nx * rnd(-5, 5) + rnd(-1.5, 1.5), life: rnd(0.15, 0.4) }); }
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { var r = sv.apply(this, arguments);
    if (v.spin254) { if (!v.air) v.a += v.spin254 * dt; v.spin254 *= Math.exp(-(v.air ? 0.4 : 3.0) * dt); if (Math.abs(v.spin254) < 0.02) v.spin254 = 0; }
    if (v.hpTop254 === undefined || v.hp > v.hpTop254) v.hpTop254 = v.hp;
    if (v.dmg254 && ((v.hpLast254 !== undefined && v.hp > v.hpLast254 + 15) || (v.dmCol254 !== undefined && v.col !== v.dmCol254))) fixed(v); // repaired or resprayed
    v.hpLast254 = v.hp; v.dmCol254 = v.col;
    if (!v.dead && v.hpTop254 && v.hp < v.hpTop254 * 0.45 && cls(v) !== 'boat' && G.t > (v.smk254 || 0) && dist2(v.x, v.z, CAM.x, CAM.z) < 80 * 80) { var bad = 1 - v.hp / (v.hpTop254 * 0.45); v.smk254 = G.t + 0.22 - bad * 0.12; var f = fw(v), L = v.t.len / 2;
      addFx({ k: 'puff', x: v.x + f[0] * L * 0.62, y: v.y + (v.t.hgt || 1.4) * 0.72, z: v.z + f[1] * L * 0.62, vx: rnd(-0.3, 0.3), vy: 1.2 + bad, vz: rnd(-0.3, 0.3), life: 1.4 + bad, s0: 0.35, grow: 0.9, col: [0.42 - bad * 0.25, 0.4 - bad * 0.25, 0.4 - bad * 0.25], a0: 0.35 + bad * 0.3 }); }
    return r; };

  /* ================= visible damage ================= */
  // a dent is kept in the car's own frame: which panel, across (x, to the right) and along (z, to the front), and how deep
  function dent(v, wx, wz, amt) { var c = cls(v); if (c !== 'car' || !amt || amt < 1) return; var f = fw(v), r = rt(v), dx = wx - v.x, dz = wz - v.z, lz = dx * f[0] + dz * f[1], lx = dx * r[0] + dz * r[1], L = v.t.len / 2, W = v.t.wid / 2;
    var side = Math.abs(lz) / L * 1.12 > Math.abs(lx) / W ? (lz > 0 ? 'f' : 'b') : (lx > 0 ? 'r' : 'l'), s = clamp(amt / 22, 0, 0.5), D = v.dmg254 = v.dmg254 || [];
    for (var i = 0; i < D.length; i++) { var d = D[i]; if (d.side === side && Math.hypot(d.x - lx, d.z - lz) < 0.7) { d.s = Math.min(1, d.s + s * (1 - d.s * 0.6)); d.x = (d.x + lx) / 2; d.z = (d.z + lz) / 2; v.dmgDirty254 = 1; return; } }
    if (D.length >= 10) D.shift(); D.push({ side: side, x: lx, z: lz, s: s, h: Math.random() * 100 }); v.dmgDirty254 = 1; }
  function fixed(v) { v.dmg254 = null; v.dmgDirty254 = 0; drop(v); }
  window.DENT254 = dent; window.FIXCAR254 = fixed;

  function hsh(x, y, z) { var h = Math.sin(Math.round(x * 40) * 12.9898 + Math.round(y * 40) * 78.233 + Math.round(z * 40) * 37.719) * 43758.5453; return h - Math.floor(h); }
  function deform(src, v, D) { var A = new Float32Array(src), L = v.t.len / 2, W = v.t.wid / 2, H = v.t.hgt || 1.4, n = A.length / ST, mv = new Float32Array(n);
    for (var i = 0; i < n; i++) { var o = i * ST, x = A[o], y = A[o + 1], z = A[o + 2], h = hsh(x, y, z) - 0.5, h2 = hsh(z, x, y) - 0.5, dx = 0, dy = 0, dz = 0;
      for (var k = 0; k < D.length; k++) { var d = D[k], am;
        if (d.side === 'f' || d.side === 'b') { var sg = d.side === 'f' ? 1 : -1, zz = z * sg, w = clamp((zz - (L - 1.05)) / 0.95, 0, 1); if (w <= 0) continue; var wl = clamp(1.25 - Math.abs(x - d.x) / (W * 1.3), 0.3, 1); am = d.s * w * w * wl;
          dz -= sg * am * 0.6; dy -= am * (y > H * 0.4 ? 0.2 : 0.05) * (0.7 + h); dx += am * 0.1 * h2 * (x > 0 ? 1 : -1); }
        else { var ss = d.side === 'r' ? 1 : -1; if (x * ss < W * 0.3) continue; var q = Math.hypot((z - d.z) / 1.05, (y - H * 0.42) / 0.75); if (q >= 1) continue; am = d.s * (1 - q * q) * (1 - q * q);
          dx -= ss * am * 0.3 * (0.85 + h * 0.5); dy += am * 0.04 * h2; dz += am * 0.05 * h; } }
      A[o] = x + dx; A[o + 1] = y + dy; A[o + 2] = z + dz; mv[i] = Math.hypot(dx, dy, dz); }
    // the crumpled panels catch the light differently and the paint is scuffed where it moved
    for (var t = 0; t + 2 < n; t += 3) { var a = t * ST, b = a + ST, c = b + ST, ux = A[b] - A[a], uy = A[b + 1] - A[a + 1], uz = A[b + 2] - A[a + 2], wx = A[c] - A[a], wy = A[c + 1] - A[a + 1], wz = A[c + 2] - A[a + 2];
      var nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, nl = Math.hypot(nx, ny, nz); var m = Math.max(mv[t], mv[t + 1], mv[t + 2]); if (m < 0.004 || nl < 1e-7) continue; nx /= nl; ny /= nl; nz /= nl;
      var on = [A[a + 12], A[a + 13], A[a + 14]], dt0 = nx * on[0] + ny * on[1] + nz * on[2]; if (dt0 < 0) { nx = -nx; ny = -ny; nz = -nz; dt0 = -dt0; }
      var sh = (0.62 + 0.38 * dt0) * (1 - Math.min(0.42, m * 1.5)), grey = Math.min(0.5, m * 1.2);
      for (var e = 0; e < 3; e++) { var p = a + e * ST; for (var q2 = 0; q2 < 3; q2++) A[p + 9 + q2] = (A[p + 9 + q2] * (1 - grey) + 0.42 * grey) * sh; A[p + 12] = nx; A[p + 13] = ny; A[p + 14] = nz; } }
    return A; }

  var SRC = {};
  // the glass and the lamps are shared by every car of a model: keep their shape when they are first made, so a dented car's can follow its body
  var up0 = R3.Mesh.prototype.upload; R3.Mesh.prototype.upload = function () { if (this.a && this.n >= 3 && this.n <= 12000 && !this.src254 && !this.no254 && !window.INCHUNK258) { var st = (new Error()).stack || ''; if (/baseBody|carDet|partMesh|decalMesh|DECAL253|spoilerMesh|livery/.test(st)) this.src254 = this.a.slice(); } return up0.apply(this, arguments); };
  function capture(v) { var vk = v.type + ':' + v.col; if (SRC[vk] !== undefined) return SRC[vk]; SRC[vk] = null;
    var up = R3.Mesh.prototype.upload, old = VMESH[vk];
    R3.Mesh.prototype.upload = function () { if (this.a && this.a.length) this.src254 = this.a.slice(); return up.apply(this, arguments); };
    try { delete VMESH[vk]; vmesh(v.type, v.col); } catch (e) {} finally { R3.Mesh.prototype.upload = up; var nw = VMESH[vk]; if (old) VMESH[vk] = old;
      if (nw && nw !== old) { var out = {}, any = 0; Object.keys(nw).forEach(function (k) { var m = nw[k]; if (!m || typeof m !== 'object' || !m.upload) return; if (m.src254 && k !== 'wheel' && k !== 'sh' && k !== 'tur') { out[k] = m.src254; any = 1; } if (m !== (old && old[k]) && m.free) { m.free(); m.n = 0; m.count = 0; } m.src254 = null; }); SRC[vk] = any ? out : null; } }
    return SRC[vk]; }
  var LIVE = [];
  function drop(v) { var d = v.dm254; if (!d) return; Object.keys(d.own).forEach(function (k) { var m = d.own[k]; if (m.free) m.free(); m.n = 0; m.count = 0; }); d.extra.m.forEach(function (m, i) { if (m !== d.extra.k[i] && m.free) { m.free(); m.n = 0; m.count = 0; } }); v.dm254 = null; var i = LIVE.indexOf(v); if (i >= 0) LIVE.splice(i, 1); }
  function build(v) { v.dmgDirty254 = 0; v.dmT254 = G.t; var S = capture(v); if (!S || !v.dmg254 || !v.dmg254.length) { drop(v); return; } var base = vmesh(v.type, v.col); if (!base) return;
    var own = {}, VM = Object.create(base), S2 = {}; Object.keys(S).forEach(function (k) { S2[k] = S[k]; }); ['glassM', 'hl'].forEach(function (k) { if (!S2[k] && base[k] && base[k].src254) S2[k] = base[k].src254; });
    Object.keys(S2).forEach(function (k) { var m = new R3.Mesh(), A = deform(S2[k], v, v.dmg254); m.a = A; m.n = A.length / ST; m.no254 = 1; own[k] = m.upload(); VM[k] = own[k]; });
    drop(v); v.dm254 = { VM: VM, own: own, base: base, type: v.type, col: v.col, extra: { k: [], m: [] } }; LIVE.push(v);
    while (LIVE.length > 14) { var far = null, fd = -1; LIVE.forEach(function (q) { if (q === (P && P.veh)) return; var d2 = dist2(q.x, q.z, CAM.x, CAM.z); if (d2 > fd) { fd = d2; far = q; } }); if (!far) break; var dm = far.dmg254; drop(far); far.dmg254 = dm; far.dmgDirty254 = 1; } }

  // the parts drawn on top of the body (grille, plates, lamps, glass, kit, decals) are bent the same way
  function plate(c, o) { var f = fw(c), dx = o.m[12] - c.x, dz = o.m[14] - c.z, lz = dx * f[0] + dz * f[1], sd = lz > 0 ? 'f' : 'b', sh = 0, W = c.t.wid / 2;
    c.dmg254.forEach(function (d) { if (d.side === sd) sh += 0.6 * d.s * clamp(1.25 - Math.abs(d.x) / (W * 1.3), 0.3, 1); }); if (sh > 0.3) return null; if (sh <= 0) return o;
    var o2 = {}; for (var k in o) o2[k] = o[k]; var M = new Float32Array(o.m), sg = sd === 'f' ? 1 : -1; M[12] -= f[0] * sg * sh; M[14] -= f[1] * sg * sh; M[13] -= sh * 0.1; o2.m = M; return o2; }
  var rd0 = R3.draw; R3.draw = function (m, t, o) { var c = CUR; if (c && c.dm254 && m && !m.src254 && m.count === 6 && o && o.offset === 2 && o.m && c.t.cls === 'car') { var o2 = plate(c, o); if (!o2) return; arguments[2] = o2; } // the number plates: pushed in, or knocked off
    if (c && c.dm254 && m && m.src254) { var X = c.dm254.extra, i = X.k.indexOf(m), dm; if (i < 0) { try { var nm = new R3.Mesh(), A = deform(m.src254, c, c.dmg254); nm.a = A; nm.n = A.length / ST; nm.no254 = 1; dm = nm.upload(); } catch (e) { dm = m; } X.k.push(m); X.m.push(dm); } else dm = X.m[i]; arguments[0] = dm; } return rd0.apply(this, arguments); };
  var CUR = null, vm = vmesh; vmesh = function (type, colI) { var c = CUR; if (c && c.dm254 && c.dm254.type === type && c.dm254.col === colI) return c.dm254.VM; return vm.apply(this, arguments); };
  var dv = drawVeh; drawVeh = function (v) { if (v.dmg254 && v.dmgDirty254 && G.t - (v.dmT254 || -9) > 0.3 && dist2(v.x, v.z, CAM.x, CAM.z) < 90 * 90) { try { build(v); } catch (e) { v.dmgDirty254 = 0; } }
    if (v.dm254 && (v.dm254.type !== v.type || v.dm254.col !== v.col)) { drop(v); if (v.dmg254) v.dmgDirty254 = 1; } // a different body or a respray
    CUR = v.dm254 ? v : null; try { return dv.apply(this, arguments); } finally { CUR = null; } };
  // cars that have gone let their dented bodies go too
  var lt = 0, sf = stepFx; stepFx = function (dt) { var r = sf.apply(this, arguments); if (G.t > lt) { lt = G.t + 2; LIVE.slice().forEach(function (v) { if (VEH.indexOf(v) < 0) drop(v); }); } return r; };
})();
