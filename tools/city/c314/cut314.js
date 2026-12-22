/* ---------- update 314 (his ask: "missions need better cutscenes, like when you go to them maybe walking in to the
   building and its got a awsome cutscene where theyre talking to each other") ----------
   Taking a job plays a proper scene: the outside of the place with the job's name on it, you walk to the door and in,
   whoever has the job is busy with something, turns round and meets you, and the two of you talk it over with real
   camera work (wide shots, over the shoulder, close ups, reactions, slow pushes) and gestures that fit what is said.
   The lines move on by themselves when the voice is done. A tap (or A / Space) goes to the next line, holding it skips the
   scene. Later talks in a job get the same cameras and gestures where they happen. The extra lines are in SCENE314. ---------- */
(function () {
  if (!window.R3 || !R3.ok || typeof stepCut !== 'function') return;
  var SC = window.SCENE314 || {}, D = null, wpnBack = null, S3 = window.CUT314 = { get on() { return D; } };
  function rnd01(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } h = Math.imul(h ^ h >>> 15, 2246822519); return ((h ^ h >>> 13) >>> 0) / 4294967296; }
  function ez(k) { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }

  /* ================= what is in a room: a coarse block map made once, when the room is built ================= */
  var KEEP = null, C0 = 0.2, up0 = R3.Mesh.prototype.upload;
  R3.Mesh.prototype.upload = function () { if (KEEP && this.a && this.a.length) { try { KEEP.push(this.a.slice ? this.a.slice() : this.a); } catch (e) {} } return up0.apply(this, arguments); };
  function occ(w, d, L) { var nx = Math.ceil(w / C0), nz = Math.ceil(d / C0), ny = 17, g = new Uint8Array(nx * ny * nz);
    L.forEach(function (a) { for (var i = 0; i + 47 < a.length; i += 48) { var ax = a[i], ay = a[i + 1], az = a[i + 2], bx = a[i + 16] - ax, by = a[i + 17] - ay, bz = a[i + 18] - az, cx = a[i + 32] - ax, cy = a[i + 33] - ay, cz = a[i + 34] - az;
      var lo = ay + Math.min(0, by, cy), hi = ay + Math.max(0, by, cy); if (hi < 0.12 || lo > 3.4) continue;
      var n = Math.min(80, Math.ceil(Math.max(Math.hypot(bx, by, bz), Math.hypot(cx, cy, cz)) / 0.17) + 1);
      for (var u = 0; u <= n; u++) for (var v = 0; v <= n - u; v++) { var s = u / n, t = v / n, y = ay + by * s + cy * t; if (y < 0.12 || y >= 3.4) continue; var ix = Math.floor((ax + bx * s + cx * t) / C0), iz = Math.floor((az + bz * s + cz * t) / C0); if (ix < 0 || iz < 0 || ix >= nx || iz >= nz) continue; g[(iz * nx + ix) * ny + Math.floor(y / C0)] = 1; } } });
    return { g: g, nx: nx, ny: ny, nz: nz }; }
  if (typeof roomMesh === 'function') { var rm0 = roomMesh; roomMesh = function () { var was = KEEP, RM; KEEP = []; try { RM = rm0.apply(this, arguments); if (RM && RM.w && !RM.occ314) RM.occ314 = occ(RM.w, RM.d, KEEP); } finally { KEEP = was; } return RM; }; }

  /* ================= where things can stand and what the camera can see ================= */
  function roomEnv(RM) { var O = RM.occ314;
    function solid(x, y, z) { if (x < 0.12 || z < 0.12 || x > RM.w - 0.12 || z > RM.d - 0.12) return true; if (!O || y >= 3.4) return false; var ix = Math.floor(x / C0), iz = Math.floor(z / C0); if (ix < 0 || iz < 0 || ix >= O.nx || iz >= O.nz) return true; return !!O.g[(iz * O.nx + ix) * O.ny + Math.max(0, Math.floor(y / C0))]; }
    var E = { room: RM, y: function () { return 0; }, solid: solid,
      free: function (x, z, r) { if (x < 0.55 || z < 0.55 || x > RM.w - 0.55 || z > RM.d - 0.55) return false; var c = interiorCollide(x, z, r); if (c.hit) return false; for (var k = 0; k < 9; k++) { var a = k * 0.785, q = k === 8 ? 0 : r; for (var y = 0.3; y < 1.8; y += 0.4) if (solid(x + Math.sin(a) * q, y, z + Math.cos(a) * q)) return false; } return true; },
      eye: function (e) { return e[0] > 0.35 && e[2] > 0.35 && e[0] < RM.w - 0.35 && e[2] < RM.d - 0.35 && !solid(e[0], e[1], e[2]) && !solid(e[0] + 0.18, e[1], e[2]) && !solid(e[0] - 0.18, e[1], e[2]) && !solid(e[0], e[1], e[2] + 0.18) && !solid(e[0], e[1], e[2] - 0.18); },
      see: function (a, b) { var l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.ceil(l / 0.1); for (var i = 1; i < n; i++) { if ((1 - i / n) * l < 0.35) break; var q = mix(a, b, i / n); if (solid(q[0], q[1], q[2])) return false; } return true; } };
    return E; }
  function cityEnv() { return { y: function (x, z) { return standY(x, z, P.y + 0.7); },
    free: function (x, z, r) { var y = standY(x, z, P.y + 0.7); return Math.abs(y - P.y) < 0.6 && !collide(x, z, r, y, 1.7).hit; },
    eye: function (e) { return e[1] > groundY(e[0], e[2]) + 0.3; },
    see: function (a, b) { return rayBlock(b[0], b[1], b[2], a[0], a[1], a[2]) >= 1; } }; }

  /* ================= the actors ================= */
  function rigOb(p) { var r = p === P ? RIGS[P.rig || 'cumhead'] : typeof p.rig === 'string' ? RIGS[p.rig] : p.rig; return r || RIGS.cumhead; }
  function headY(p) { var r = rigOb(p), g = r && r.D; if (r === RIGS.cumhead) return 1.16; var h = r && r.eyeY || (g ? g.lu + g.ll + g.tor + g.neck + 0.16 : 1.55); if (p !== P && bigH(p) > 1) h -= 0.14; return clamp(h * (p.sc || 1), 0.8, 2.6); }
  var BIGK = null; function bigH(p) { if (!BIGK) { BIGK = [RIGS.cumhead, RIGS.steve]; ['spermaid', 'jizzelle', 'dribbles', 'bigwad'].forEach(function (w) { try { var g = rigOf(w); BIGK.push(typeof g === 'string' ? RIGS[g] : g); } catch (e) {} }); } return BIGK.indexOf(rigOb(p)) >= 0 ? 1.32 : 1; } /* the droplets have big heads: the camera stands further off */
  function actor(who, p) { return { who: who, p: p, h: headY(p), sp: 0, ph: 0, path: null, face: null, g: 'rest', gt: 0, cur: null, seed: rnd01(who + (p.id || 0)) * 6 }; }
  function headOf(a) { return [a.p.x, (a.p.y || 0) + a.h, a.p.z]; }
  /* left arm, right arm: [forward, out, turned in], then the elbows, then lean, twist, roll, head down, head round, head tilt */
  var GES = {
    rest: function (t) { return [0.05, 0.1, 0, 0.02, 0.1, 0, 0.25, 0.3, 0, 0, 0, 0, 0, 0]; },
    talk: function (t) { return [0.15, 0.12, 0, 0.75 + 0.16 * Math.sin(t * 5.1), 0.18, 0.1, 0.45, 1.25 + 0.3 * Math.sin(t * 5.1 + 0.7), 0.03, 0.05 * Math.sin(t * 2.1), 0, 0.02, 0.06 * Math.sin(t * 1.7), 0]; },
    both: function (t) { var s = Math.sin(t * 4.3); return [0.7 + 0.12 * s, 0.32, 0, 0.7 + 0.12 * Math.sin(t * 4.3 + 0.5), 0.32, 0, 1.15 + 0.2 * s, 1.15 - 0.2 * s, 0.05, 0, 0, 0.02, 0, 0.03 * s]; },
    point: function (t) { var k = 0.05 * Math.sin(t * 7); return [0.05, 0.12, 0, 1.35 + k, 0.02, 0, 0.3, 0.18, 0.1, -0.12, 0, 0, 0, 0]; },
    away: function (t) { return [0.05, 0.12, 0, 1.25, 1.05 + 0.06 * Math.sin(t * 3), 0, 0.3, 0.12, 0, -0.18, 0, 0, t < 0.9 ? -0.6 : -0.1, 0]; },
    shrug: function (t) { var k = t < 1.5 ? ez(t / 0.25) : Math.max(0.15, 1 - (t - 1.5)); return [0.4 * k, 0.12 + 0.5 * k, 0, 0.4 * k, 0.12 + 0.5 * k, 0, 0.3 + 1.2 * k, 0.3 + 1.2 * k, 0, 0, 0, 0.04, 0, 0.14 * k]; },
    hips: function (t) { return [-0.35, 0.72, 0, -0.35, 0.72, 0, 1.5, 1.5, -0.03, 0.05 * Math.sin(t * 1.3), 0, 0, 0, 0]; },
    cross: function (t) { return [0.5, 0.0, -0.55, 0.42, 0.0, 0.55, 1.5, 1.5, -0.02, 0, 0, 0.02, 0, 0.05 * Math.sin(t * 0.9)]; },
    chin: function (t) { return [0.65, 0.0, -0.5, 1.0, 0.0, 0.3, 1.6, 2.2, 0.02, 0, 0, 0.12, 0, 0.1]; },
    wave: function (t) { return [0.05, 0.12, 0, 2.5, 0.4 + 0.25 * Math.sin(t * 9), 0, 0.3, 0.5, 0, 0, 0, -0.03, 0, 0.08]; },
    palm: function (t) { return [0.05, 0.12, 0, 1.5, 0.0, 0.45, 0.3, 2.35, 0.05, 0, 0, 0.42, 0, 0]; },
    cheer: function (t) { var s = Math.abs(Math.sin(t * 6)); return [1.7 + 0.7 * s, 0.4, 0, 1.7 + 0.7 * s, 0.4, 0, 1.1 - 0.7 * s, 1.1 - 0.7 * s, -0.04, 0, 0, -0.08, 0, 0]; },
    lean: function (t) { return [0.35, 0.2, 0, 0.9 + 0.1 * Math.sin(t * 4), 0.1, 0.1, 0.8, 1.0, 0.2, 0, 0, -0.1, 0, 0]; },
    busy: function (t) { var s = Math.sin(t * 6); return [0.85 + 0.15 * s, 0.1, 0, 0.85 - 0.15 * s, 0.1, 0, 0.9, 0.9, 0.22, 0.04 * s, 0, 0.3, 0.05 * s, 0]; },
    pour: function (t) { return [0.9, 0.1, -0.1, 1.1 + 0.1 * Math.sin(t * 2.2), 0.15, 0.3 * Math.sin(t * 2.2), 0.9, 1.0, 0.1, 0, 0, 0.32, 0, 0]; },
    phone: function (t) { return [0.7, 0.0, -0.5, 1.25, 0.4, 1.1, 1.6, 2.4, 0, 0.1 * Math.sin(t * 0.8), 0, 0.05, 0.15, 0.1]; } };
  var BUSY = ['busy', 'pour', 'phone', 'busy', 'chin', 'hips'];
  function setG(a, g) { if (a.g !== g) { a.g = g; a.gt = 0; } }
  function gestFor(who, s, k) { if (who === 'steve') return 'rest'; var q = /\?\s*$/.test(s), L = ['talk', 'both', 'lean', 'talk', 'hips', 'both'];
    if (who === 'tb') return ['point', 'both', 'cheer', 'hips'][Math.floor(k * 4)];
    if (/\b(three|four|five|six|ten|twelve|forty|hundred)\b/i.test(s) && k < 0.5) return 'talk';
    if (/\b(outside|out there|docks|castle|factory|cemetery|isles|farm|street|road|hills|over there|drive|airport)\b/i.test(s) && k < 0.7) return 'away';
    if (/\b(you|your)\b/i.test(s) && !q && k < 0.3) return 'point';
    if (/\b(don't ask|tell me|worst|sorry|cried|crying|terrible|disaster|ashamed)\b/i.test(s) && k < 0.6) return 'palm';
    if (q) return k < 0.45 ? 'shrug' : k < 0.7 ? 'chin' : 'both';
    if (/!/.test(s)) return k < 0.4 ? 'cheer' : 'both';
    return L[Math.floor(k * L.length) % L.length]; }
  function listenG(a, k) { return a.who === 'steve' ? 'rest' : ['rest', 'cross', 'hips', 'rest', 'chin', 'cross'][Math.floor(k * 6) % 6]; }
  function poseAct(a, Q) { if (a.sp > 0.25) { poseWalk(Q, a.ph, Math.min(1, a.sp / 1.5), false); return Q; }
    var c = a.cur; if (!c) return Q; Q.sh[0] = [c[0], c[1], c[2]]; Q.sh[1] = [c[3], c[4], c[5]]; Q.el[0] = c[6]; Q.el[1] = c[7]; Q.lean = c[8]; Q.twist = c[9]; Q.roll = c[10]; Q.hp = c[11]; Q.hy = c[12]; Q.hr = c[13];
    if (a.p === P) Q.p281 = 1; else Q.grip283 = 0; return Q; }
  function stepAct(a, dt) { var p = a.p, L = a.path; a.gt += dt; a.ph += dt * a.sp * 2.4;
    if (L && L.length) { var q = L[0], dx = q[0] - p.x, dz = q[1] - p.z, d = Math.hypot(dx, dz), v = a.v || 1.8; if (d < v * dt + 0.03) { p.x = q[0]; p.z = q[1]; L.shift(); if (!L.length) { a.path = null; a.sp = 0; } } else { p.x += dx / d * v * dt; p.z += dz / d * v * dt; a.sp = v; p.a += angDiff(p.a, Math.atan2(dx, dz)) * Math.min(1, dt * 9); } }
    else { a.sp = 0; if (a.face !== null) { var f = typeof a.face === 'number' ? a.face : Math.atan2(a.face.x - p.x, a.face.z - p.z); p.a += angDiff(p.a, f) * Math.min(1, dt * 6); } }
    if (D && D.env) p.y = D.env.y(p.x, p.z); p.sp = a.sp; p.ph = a.ph; p.vx = p.vz = 0;
    var T = GES[a.g](a.gt), t = G.t + a.seed, k = Math.min(1, dt * 7); if (!a.cur) a.cur = T.slice(); else for (var i = 0; i < T.length; i++) a.cur[i] += (T[i] - a.cur[i]) * k;
    if (a.talk) { a.cur[11] += Math.sin(t * 11) * 0.035 * Math.min(1, dt * 30); a.cur[12] += Math.sin(t * 3.7) * 0.012; } else if (a.nod > 0) { a.nod -= dt; a.cur[11] += Math.sin(a.nod * 9) * 0.05; } }

  /* ================= the shots ================= */
  function shotList(sp, ls, side) { var hs = headOf(sp), hl = headOf(ls), dx = hl[0] - hs[0], dz = hl[2] - hs[2], d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, nx = -uz * side, nz = ux * side, gy = sp.p.y || 0, mx = (hs[0] + hl[0]) / 2, mz = (hs[2] + hl[2]) / 2, my = (hs[1] + hl[1]) / 2;
    function E(bx, by, bz, f, n) { return [bx + ux * f + nx * n, by, bz + uz * f + nz * n]; }
    var at = [hs[0], hs[1] - 0.02, hs[2]], L = {};
    var bg = bigH(ls.p), bs = bigH(sp.p); L.ots = { e: E(hl[0], hl[1] + 0.16 * bg, hl[2], 0.85 * bg, 0.62 * bg), e2: E(hl[0], hl[1] + 0.12 * bg, hl[2], 0.7 * bg, 0.68 * bg), at: at, f: 0.74 };
    L.close = { e: E(hs[0], hs[1] + 0.05, hs[2], 1.2 * bs, 0.62), e2: E(hs[0], hs[1] + 0.03, hs[2], 0.98 * bs, 0.5), at: at, f: 0.66 };
    L.mid = { e: E(hs[0], hs[1] - 0.12, hs[2], 1.45, 1.35), e2: E(hs[0], hs[1] - 0.12, hs[2], 1.6, 1.0), at: [hs[0], hs[1] - 0.24, hs[2]], f: 0.84 };
    L.low = { e: E(hs[0], gy + 0.62, hs[2], 1.15, 0.85), e2: E(hs[0], gy + 0.72, hs[2], 1.0, 0.75), at: [hs[0], hs[1] - 0.05, hs[2]], f: 0.86 };
    L.side = { e: E(hs[0], hs[1] - 0.02, hs[2], 0.85 * bs, 1.25), e2: E(hs[0], hs[1] - 0.02, hs[2], 1.1 * bs, 1.05), at: at, f: 0.68 };
    L.two = { e: E(mx, my - 0.12, mz, -0.35, 2.3 + d * 0.3), e2: E(mx, my - 0.08, mz, 0.35, 2.2 + d * 0.3), at: [mx, my - 0.12, mz], f: 0.9 };
    L.two2 = { e: E(mx, my + 0.55, mz, 1.0, 2.2), e2: E(mx, my + 0.45, mz, 1.3, 1.9), at: [mx, my - 0.22, mz], f: 0.9 };
    L.high = { e: E(mx, gy + 2.75, mz, 1.5, 2.6), e2: E(mx, gy + 2.6, mz, 1.2, 2.4), at: [mx, my - 0.35, mz], f: 0.92 };
    return L; }
  function pedIn(e, at, skip) { var x0 = e[0], z0 = e[2], dx = at[0] - x0, dz = at[2] - z0, l = Math.hypot(dx, dz) || 1, id = D && D.inside || null; for (var i = 0; i < PEDS.length; i++) { var p = PEDS[i]; if ((p.inside || null) !== id || skip.indexOf(p) >= 0 || p.inVeh) continue; var t = ((p.x - x0) * dx + (p.z - z0) * dz) / l; if (t < 0 || t > l - 0.2) { if (Math.hypot(p.x - x0, p.z - z0) < 0.45) return true; continue; } if (Math.abs((p.x - x0) * dz - (p.z - z0) * dx) / l < 0.32) return true; } return false; }
  function okShot(s, sp, ls, env) { var hs = headOf(sp); return env.eye(s.e) && env.eye(s.e2) && env.see(s.e, hs) && env.see(s.e2, hs) && !pedIn(s.e, hs, [sp.p, ls.p]) && Math.hypot(s.e[0] - ls.p.x, s.e[2] - ls.p.z) > 0.55 && Math.hypot(s.e2[0] - sp.p.x, s.e2[2] - sp.p.z) > 0.6; }
  var ORDER = ['ots', 'close', 'mid', 'side', 'ots', 'low', 'two', 'close', 'mid', 'two2', 'side', 'ots', 'close', 'high'];
  function cutTo(sp, ls, want) { if (!sp || !ls) return; var k, best = null, bs = D.side; for (var r = 0; r < 2 && !best; r++) { var sd = r ? -D.side : D.side, L = shotList(sp, ls, sd), names = want.concat(ORDER.slice(D.oi % ORDER.length), ORDER); for (var i = 0; i < names.length; i++) { k = names[i]; if (k === D.last && names.length > i + 1 && i < names.length - 2) continue; if (okShot(L[k], sp, ls, D.env)) { best = L[k]; bs = sd; break; } } }
    D.oi++; S3.cuts = (S3.cuts || 0) + 1; if (!best) { S3.bad = (S3.bad || 0) + 1; var hs = headOf(sp), Lf = shotList(sp, ls, D.side); best = Lf.ots; if (D.env.room) { ['e', 'e2'].forEach(function (q) { best[q][0] = clamp(best[q][0], 0.4, D.env.room.w - 0.4); best[q][2] = clamp(best[q][2], 0.4, D.env.room.d - 0.4); }); } k = 'ots'; }
    D.last = k; D.shot = { s: best, t: 0, d: 6, k: k, sp: sp, r: best.at[1] - headOf(sp)[1] }; }
  function useShot(dt) { var S = D.shot; if (!S) return; S.t += dt; var k = Math.min(1, S.t / S.d), e = mix(S.s.e, S.s.e2, k * (2 - k)), t = G.t; CAM.x = e[0] + Math.sin(t * 0.9) * 0.008; CAM.y = e[1] + Math.sin(t * 1.3) * 0.008; CAM.z = e[2] + Math.cos(t * 0.8) * 0.008; CAM.at = S.s.at2 ? mix(S.s.at, S.s.at2, ez(k)) : S.s.at; CAM.snap = 1; D.fov = S.s.f2 ? S.s.f + (S.s.f2 - S.s.f) * k : S.s.f; }
  var sc0 = R3.setCam; R3.setCam = function (e, at, f, u) { if (D && D.fov && G.cut && G.mode === 'play' && e && e[0] === CAM.x && e[2] === CAM.z) arguments[2] = f = D.fov; return sc0.apply(this, arguments); };
  /* a warm lamp on the two of them and a red one behind, so nobody talks in the dark */
  var sn0 = R3.scene; R3.scene = function (o) { if (D && D.env && D.env.room && D.key && G.cut && o) { var K = D.key, dark = o.amb[0] + o.amb[1] + o.amb[2] < 1.15; o = Object.assign({}, o, { lights: [{ x: K[0], y: 2.5, z: K[1], r: 5.5, c: [0.98, 0.96, 1], k: 0.95 }, { x: CAM.x, y: CAM.y + 0.5, z: CAM.z, r: 5, c: [1, 0.96, 0.93], k: dark ? 0.85 : 0.3 }, { x: K[2], y: 2.0, z: K[3], r: 4.5, c: [1, 0.25, 0.22], k: 0.7 }].concat(o.lights || []), amb: [o.amb[0] * 1.12 + 0.05, o.amb[1] * 1.12 + 0.05, o.amb[2] * 1.12 + 0.05] }); } return sn0.call(this, o); };

  /* ================= the scene ================= */
  function partner(who) { return D.act.filter(function (a) { return a.who === who; })[0]; }
  function lineDur(who, s) { var k = typeof voiceKey === 'function' ? voiceKey(who, s) : '', d = !SV.voiceOff && window.CCNVOICE && CCNVOICE[k] && window.CCNVDUR && CCNVDUR[k]; if (s === '...') return 1.5; if (who === 'tb') return Math.max(3.2, s.length * 0.095); return d ? d + 0.3 : Math.max(2.1, s.length * 0.062 + 0.8); }
  function onLine() { var C = G.cut, L = C.lines[C.i]; if (!L) return; D.i = C.i; D.lt = 0; D.ld = lineDur(L[0], L[1]); D.cut2 = 0; var me = D.act[0], sp = partner(L[0]) || (L[0] === 'cumhead' ? me : D.act[1]) || me, k = rnd01(D.id + C.i + L[1]);
    D.sp = sp; var ls = sp === me ? partner(D.prev) || D.act[1] || me : me; if (ls === sp) ls = D.act[1] || me; D.ls = ls; if (L[0] !== 'cumhead') D.prev = L[0];
    D.act.forEach(function (a, i) { a.talk = a === sp ? 1 : 0; if (a === sp) { a.g = '_'; setG(a, gestFor(L[0], L[1], k)); a.face = ls.p; } else { setG(a, listenG(a, rnd01(D.id + a.who + C.i))); a.face = sp.p; if (k > 0.45) a.nod = 0.9; } });
    if (D.ph === 'talk') { var n = C.lines.length; cutTo(sp, ls, C.i === n - 1 && n > 2 ? ['low', 'close'] : L[1].length < 34 ? ['close', 'side'] : []); } }
  function first() { var C = G.cut, L = C.lines[C.i = 0]; quiet(); subtitle(CAST[L[0]] ? CAST[L[0]].name : L[0], L[1], 99); C.who = L[0]; window.__press286 = true; try { voiceLine(L[0], L[1]); } finally { window.__press286 = false; } }
  function quiet() { ['line', 'bark'].forEach(function (k) { if (VOX[k]) { try { VOX[k].pause(); } catch (e) {} VOX[k] = null; } }); }
  function next() { if (VOX.line) { try { VOX.line.pause(); } catch (e) {} } var C = G.cut; if (C.d314 && C.i >= C.lines.length - 1) { bye(); return; } cutNext(); if (G.cut === C) onLine(); else if (D && !G.cut) drop(); }
  function bye() { D.ph = 'bye'; D.t = 0; G.sub = null; D.act.forEach(function (a) { a.talk = 0; setG(a, 'rest'); a.nod = 0.8; }); var B = D.act[1]; if (B && B.p !== P) cutTo(B, D.act[0], ['two', 'two2', 'high', 'mid']); if (D.back) { D.act[0].v = 2.0; D.act[0].path = D.back.slice(); } }
  function finish() { var X = D, C = G.cut; drop(); G.cut = null; G.sub = null; if (VOX.line) { try { VOX.line.pause(); } catch (e) {} VOX.line = null; } if (X.inside && G.interior) leaveShop(); if (X.gone) PEDS = PEDS.filter(function (p) { return X.gone.indexOf(p) < 0; }); CAM.snap = 1; CAM.pit = -0.16; if (C && C.done) C.done(); else if (MS) nextStepSoon(); }
  function drop() { if (D) { D.act.forEach(function (a) { if (a.p === P) return; if (a.pose0 !== undefined) a.p.pose = a.pose0; }); if (D.away) D.away.forEach(function (p) { if (PEDS.indexOf(p) < 0) PEDS.push(p); }); } D = null; if (wpnBack !== null && P) { if (P.wpn === 'fists') P.wpn = wpnBack; wpnBack = null; } }
  function hands() { if (P.wpn && P.wpn !== 'fists') { wpnBack = P.wpn; P.wpn = 'fists'; } P.aim = 0; P.target = null; }
  function mine(a) { var p = a.p; if (p === P) return; a.pose0 = p.pose; p.pose = function (Q) { return poseAct(a, Q); }; }

  /* the way across a room: squares of the floor, nearest way round the furniture */
  function route(env, x0, z0, x1, z1) { var q = 0.3, RM = env.room, nx = Math.ceil(RM.w / q), nz = Math.ceil(RM.d / q), from = new Int32Array(nx * nz).fill(-1), ok = {}; function id(x, z) { return clamp(Math.floor(z / q), 0, nz - 1) * nx + clamp(Math.floor(x / q), 0, nx - 1); } function fr(i) { if (ok[i] === undefined) { var x = (i % nx + 0.5) * q, z = (Math.floor(i / nx) + 0.5) * q; ok[i] = z < 1.6 && Math.abs(x - RM.w / 2) < 0.7 || env.free(x, z, 0.24); } return ok[i]; }
    var s = id(x0, z0), e = id(x1, z1), Q = [s], h = 0; from[s] = s; ok[e] = true; while (h < Q.length && from[e] < 0) { var c = Q[h++], cx = c % nx, cz = Math.floor(c / nx); for (var k = 0; k < 8; k++) { var ax = cx + [1, -1, 0, 0, 1, 1, -1, -1][k], az = cz + [0, 0, 1, -1, 1, -1, 1, -1][k]; if (ax < 0 || az < 0 || ax >= nx || az >= nz) continue; var n = az * nx + ax; if (from[n] >= 0 || !fr(n)) continue; if (k > 3 && (!fr(cz * nx + ax) || !fr(az * nx + cx))) continue; from[n] = c; Q.push(n); } }
    if (from[e] < 0) return null; var L = [[x1, z1]], c2 = from[e]; while (c2 !== s && L.length < 400) { L.unshift([(c2 % nx + 0.5) * q, (Math.floor(c2 / nx) + 0.5) * q]); c2 = from[c2]; }
    function clear(a, b) { var l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.ceil(l / 0.15); for (var i = 1; i < m; i++) if (!fr(id(a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m))) return false; return true; }
    var O = [], a = [x0, z0], i = 0; while (i < L.length) { var j = L.length - 1; while (j > i && !clear(a, L[j])) j--; O.push(L[j]); a = L[j]; i = j + 1; } return O; }
  function len(L, x, z) { var s = 0; L.forEach(function (q) { s += Math.hypot(q[0] - x, q[1] - z); x = q[0]; z = q[1]; }); return s; }

  /* where the two of them stand: at the counter if it's their counter, or out on the floor, wherever the cameras have room */
  function staged(env, kp, id) { var RM = env.room, me = { p: { x: 0, z: 0, y: 0 }, h: headY(P) }, him = { p: { x: 0, z: 0, y: 0 }, h: headY(kp) }, out = [], h = rnd01(id), others = PEDS.filter(function (p) { return p.inside === D.inside && p !== kp; });
    function busyAt(x, z) { return others.some(function (p) { return Math.hypot(p.x - x, p.z - z) < 0.95; }); }
    function rate(ax, az, bx, bz) { me.p.x = ax; me.p.z = az; him.p.x = bx; him.p.z = bz; var n = 0, bestS = 1, bn = -1; [1, -1].forEach(function (sd) { var L1 = shotList(him, me, sd), L2 = shotList(me, him, -sd), c = 0; ['ots', 'close', 'mid', 'side', 'low', 'two', 'two2', 'high'].forEach(function (k) { if (okShot(L1[k], him, me, env)) c += 1; if (okShot(L2[k], me, him, env)) c += 1; }); if (c > bn) { bn = c; bestS = sd; } n = Math.max(n, c); }); return [n, bestS]; }
    if (kp.keeper || kp.counter314) { for (var r = 1.7; r < 3.3; r += 0.2) for (var a = -5; a <= 5; a++) { var th = Math.atan2(RM.w / 2 - kp.x, RM.d / 2 - kp.z) + a * 0.18, x = kp.x + Math.sin(th) * r, z = kp.z + Math.cos(th) * r; if (!env.free(x, z, 0.3) || busyAt(x, z)) continue; var q = rate(x, z, kp.x, kp.z); if (q[0] >= 5) out.push({ s: q[0] + (h < 0.45 ? 4 : -2) - r * 1.5 - Math.abs(a) * 0.2, a: [x, z], b: [kp.x, kp.z], side: q[1], counter: 1 }); } out.sort(function (m, n) { return n.s - m.s; }); out = out.slice(0, 1); }
    var pts = [], gx, gz; for (gx = 1; gx < RM.w - 0.8; gx += 0.6) for (gz = 1.8; gz < RM.d - 0.8; gz += 0.6) if (env.free(gx, gz, 0.3) && !busyAt(gx, gz)) pts.push([gx, gz]);
    pts.sort(function (m, n) { return rnd01(id + m[0].toFixed(1) + m[1].toFixed(1)) - rnd01(id + n[0].toFixed(1) + n[1].toFixed(1)); }); var tried = 0;
    for (var i = 0; i < pts.length && tried < 46; i++) { var A = pts[i]; for (var k = 0; k < 6; k++) { var t2 = k * 1.047 + h * 6, bx = A[0] + Math.sin(t2) * 1.65, bz = A[1] + Math.cos(t2) * 1.65; if (!env.free(bx, bz, 0.3) || busyAt(bx, bz) || !env.see([A[0], 1.4, A[1]], [bx, 1.4, bz])) continue; tried++; var q2 = rate(A[0], A[1], bx, bz); if (q2[0] < 5) continue; var dd = Math.hypot(A[0] - RM.w / 2, A[1] - 0.8), dk = Math.hypot(bx - kp.x, bz - kp.z); out.push({ s: q2[0] - Math.max(0, 2.6 - dd) * 1.6 - Math.max(0, dd - 7) * 0.5 - Math.min(4, dk * 0.25), a: A, b: [bx, bz], side: q2[1] }); break; } }
    out.sort(function (m, n) { return n.s - m.s; }); return out[0] || null; }

  function vehIn(e, at) { if (e[1] - P.y > 3.5) return false; var dx = at[0] - e[0], dz = at[2] - e[2], l = Math.hypot(dx, dz) || 1; return VEH.some(function (v) { if (v.dead && !v.x) return false; var t = ((v.x - e[0]) * dx + (v.z - e[2]) * dz) / l; if (t < -3 || t > l + 1) return false; return Math.abs((v.x - e[0]) * dz - (v.z - e[2]) * dx) / l < 2.6; }); }
  /* outside: the building, the name of the job, and you going in */
  function outside(m, b, then) { var d = doorOf(b), gy = groundY(d.x, d.z), n = [Math.sin(d.a), Math.cos(d.a)], s = [n[1], -n[0]], best = null, h = rnd01(m.id + 'o'), hop = Math.min(6, Math.max(3.2, (b.h || 8) * 0.45)); D.ph = 'out'; D.t = 0; D.then = then; D.away = PEDS.filter(function (p) { return !p.inside && p.who && !p.inVeh && !p.mission && D.who.indexOf(p.who) >= 0 && Math.hypot(p.x - d.x, p.z - d.z) < 60; }); PEDS = PEDS.filter(function (p) { return D.away.indexOf(p) < 0; });
    var me = D.act[0], l = Math.hypot(P.x - d.x, P.z - d.z); me.v = clamp(l / 2.3, 1.5, 2.6); me.path = [[d.x + n[0] * 0.3, d.z + n[1] * 0.3], [d.x - n[0] * 0.5, d.z - n[1] * 0.5]]; me.face = d.a + Math.PI;
    var T = [[11, 5, 1.0], [11, -5, 1.0], [9, 4, 2.6], [9, -4, 2.6], [8, 1.5, 1.3], [7, -2, 1.4], [6, 3, 1.6], [6, -3, 1.6], [5, 0, 2]]; if (h > 0.5) T.unshift([12, -3, 4.2], [12, 3, 4.2]); if (h > 0.25 && h < 0.75) T.reverse(), T.sort(function (a, c) { return c[0] - a[0]; });
    for (var i = 0; i < T.length && !best; i++) { var q = T[i], e = [d.x + n[0] * q[0] + s[0] * q[1], 0, d.z + n[1] * q[0] + s[1] * q[1]]; e[1] = Math.max(gy, groundY(e[0], e[2])) + q[2]; if (rayBlock(d.x + n[0] * 0.4, gy + 1.6, d.z + n[1] * 0.4, e[0], e[1], e[2]) < 1 || rayBlock(P.x, P.y + 1.4, P.z, e[0], e[1], e[2]) < 1 || collide(e[0], e[2], 0.3, e[1] - 0.5, 1).hit || vehIn(e, [d.x, 0, d.z])) continue; best = e; }
    if (!best) best = [d.x + n[0] * 6, gy + 2.2, d.z + n[1] * 6]; var e2 = mix(best, [d.x, best[1], d.z], 0.2); D.shot = { s: { e: best, e2: e2, at: [d.x, gy + hop, d.z], at2: [d.x, gy + 1.7, d.z], f: 0.95, f2: 0.8 }, t: 0, d: 3.2, k: 'out' }; D.card = { t: m.title, s: (CAST[m.who] ? CAST[m.who].name : '') + (D.place ? '  ·  ' + D.place : '') }; }
  function inside(m, id, lines) { G.fade = 0; enterShop(id); G.fade = 1.0; try { sfx.play('door'); } catch (e) {} var RM = G.interior.RM, env = D.env = roomEnv(RM), me = D.act[0], giver = D.who[0]; D.inside = id; D.card2 = 0;
    var kp = PEDS.filter(function (p) { return p.inside === id && (p.who === giver || p.cutWho === giver) && !p.dead; })[0]; if (!kp) { kp = makePed({ x: RM.w / 2, z: RM.d * 0.6, a: Math.PI, who: giver, rig: giver === 'steve' ? 'steve' : rigOf(giver), state: 'idle', keep: 1 }); kp.inside = id; }
    kp.god = 1; kp.fixY = undefined; kp.pole253 = null; kp.y = 0; var ST = staged(env, kp, m.id); if (!ST) ST = { a: [RM.w / 2, Math.min(3.4, RM.d / 2)], b: [RM.w / 2, Math.min(5.1, RM.d / 2 + 1.7)], side: 1 }; D.side = ST.side; D.st = ST;
    function takeOver(p, who) { var a = actor(who, p); p.cutWho = who; p.ctl = function () {}; p.state = 'idle'; D.act.push(a); mine(a); return a; }
    /* he is somewhere near where you'll meet, with his back half turned, getting on with something */
    var him = takeOver(kp, giver), bx = ST.b[0], bz = ST.b[1], k = rnd01(m.id + 'b'); if (!ST.counter) { var home = null; for (var i = 0; i < 40 && !home; i++) { var a2 = rnd01(m.id + 'h' + i) * 6.28, r2 = 1.0 + rnd01(m.id + 'r' + i) * 1.6, hx = bx + Math.sin(a2) * r2, hz = bz + Math.cos(a2) * r2; if (Math.hypot(hx - ST.a[0], hz - ST.a[1]) < 1.6 || !env.free(hx, hz, 0.3)) continue; var rt = route(env, hx, hz, bx, bz); if (rt && len(rt, hx, hz) < 4) home = [hx, hz, rt]; } if (home) { kp.x = home[0]; kp.z = home[1]; him.go = home[2]; } else { kp.x = bx; kp.z = bz; } }
    kp.a = Math.atan2(RM.w / 2 - kp.x, 1 - kp.z) + (k < 0.5 ? 1.9 : -1.9); him.face = kp.a; setG(him, giver === 'steve' ? 'rest' : BUSY[Math.floor(rnd01(m.id + 'g') * BUSY.length)]);
    D.who.slice(1).forEach(function (w, j) { var ex = PEDS.filter(function (p) { return p.inside === id && p.who === w && !p.dead && p !== kp; })[0], sp = null, dx = bx - ST.a[0], dz = bz - ST.a[1], l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; for (var i = 0; i < 26 && !sp; i++) { var sd = i % 2 ? D.side : -D.side, f = -0.2 - (i >> 2) * 0.22 * (i & 2 ? 1 : -1), o = 1.0 + (i >> 3) * 0.25 + j * 0.9, x = bx + dx * f - dz * o * sd, z = bz + dz * f + dx * o * sd; if (env.free(x, z, 0.26) && Math.hypot(x - ST.a[0], z - ST.a[1]) > 1.1) sp = [x, z]; } if (!sp) { for (var q = 0; q < 60 && !sp; q++) { var a3 = q * 0.7, r3 = 1.1 + q * 0.03, x3 = bx + Math.sin(a3) * r3, z3 = bz + Math.cos(a3) * r3; if (env.free(x3, z3, 0.26) && Math.hypot(x3 - ST.a[0], z3 - ST.a[1]) > 1.1) sp = [x3, z3]; } } sp = sp || [bx + 0.9, bz];
      var p = ex; if (!p) { p = makePed({ x: sp[0], z: sp[1], who: w, rig: w === 'steve' ? 'steve' : rigOf(w), state: 'idle', keep: 1 }); p.inside = id; } p.god = 1; p.x = sp[0]; p.z = sp[1]; p.y = 0; p.fixY = undefined; var a = takeOver(p, w); a.face = kp; p.a = Math.atan2(kp.x - p.x, kp.z - p.z); setG(a, 'cross'); });
    P.x = RM.w / 2; P.z = 0.75; P.y = 0; P.a = 0; me.path = route(env, P.x, P.z, ST.a[0], ST.a[1]) || [[ST.a[0], ST.a[1]]]; D.back = route(env, ST.a[0], ST.a[1], RM.w / 2, 0.9); var L = len(me.path, P.x, P.z); while (L > 8.5 && me.path.length > 1) { P.x = me.path[0][0]; P.z = me.path[0][1]; me.path.shift(); L = len(me.path, P.x, P.z); } if (L > 7) { var q0 = me.path[0], l0 = Math.hypot(q0[0] - P.x, q0[1] - P.z), c0 = Math.min(l0 - 0.5, L - 7); if (c0 > 0) { P.x += (q0[0] - P.x) / l0 * c0; P.z += (q0[1] - P.z) / l0 * c0; } } L = len(me.path, P.x, P.z); me.v = clamp(L / 2.7, 1.5, 2.5); me.face = kp; me.sp = 0; P.a = Math.atan2(me.path[0][0] - P.x, me.path[0][1] - P.z);
    D.key = [(ST.a[0] + bx) / 2, (ST.a[1] + bz) / 2, bx + (bx - ST.a[0]) * 0.9, bz + (bz - ST.a[1]) * 0.9];
    /* first shot inside: past him, to you coming through the door */
    D.ph = 'in'; D.t = 0; D.started = 0; var best = null, bs = -1, hk = [kp.x, him.h, kp.z], hp = [P.x, me.h, P.z], ea = [ST.a[0], me.h, ST.a[1]]; for (var ci = 0; ci < 150; ci++) { var ex2 = 0.6 + rnd01(m.id + 'cx' + ci) * (RM.w - 1.2), ez2 = 0.8 + rnd01(m.id + 'cz' + ci) * (RM.d - 1.4), ey = [1.35, 1.7, 2.3, 2.75][ci % 4], e = [ex2, ey, ez2]; if (!env.eye(e)) continue; var d1 = Math.hypot(ex2 - hk[0], ez2 - hk[2]), d2 = Math.hypot(ex2 - ea[0], ez2 - ea[2]), d3 = Math.hypot(ex2 - hp[0], ez2 - hp[2]); if (d1 < 1.1 || d2 < 1.4 || d3 < 1.4) continue; var s2 = 0; if (env.see(e, hk)) s2 += 3; if (env.see(e, hp)) s2 += 3; if (env.see(e, ea)) s2 += 3; var a4 = Math.atan2(hk[0] - ex2, hk[2] - ez2), a5 = Math.atan2(hp[0] - ex2, hp[2] - ez2), sp2 = Math.abs(angDiff(a4, a5)); if (sp2 > 1.15) s2 -= (sp2 - 1.15) * 4; if (d3 > 5) s2 += 0.5; s2 -= Math.max(0, Math.max(d1, d3) - 8) * 0.4; if (pedIn(e, hk, [kp])) s2 -= 1.5; if (s2 > bs) { bs = s2; best = e; } }
    if (!best) best = [RM.w / 2 + 1.5, 2.3, Math.min(RM.d - 1, 6)]; var am = mix(hk, hp, 0.5), am2 = mix(hk, ea, 0.5); D.shot = { s: { e: best, e2: mix(best, [am2[0], best[1], am2[2]], 0.1), at: [am[0], 1.15, am[2]], at2: [am2[0], 1.2, am2[2]], f: 1.05, f2: 0.92 }, t: 0, d: 3.4, k: 'in' }; }
  /* somewhere with no room to go into (Steve at the gate): the same, out in the open */
  function open(m) { var env = D.env = cityEnv(), me = D.act[0], a0 = P.a, best = null; for (var i = 0; i < 16 && !best; i++) { var a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.4, x = P.x + Math.sin(a) * 1.8, z = P.z + Math.cos(a) * 1.8, x0 = P.x - Math.sin(a) * 4, z0 = P.z - Math.cos(a) * 4; if (env.free(x, z, 0.35) && env.free(x0, z0, 0.35) && env.free((x0 + P.x) / 2, (z0 + P.z) / 2, 0.35)) best = [x, z, x0, z0, a]; } if (!best) best = [P.x + Math.sin(a0) * 1.8, P.z + Math.cos(a0) * 1.8, P.x, P.z, a0];
    var B = [P.x, P.z]; D.gone = []; D.who.forEach(function (w, j) { var x = best[0], z = best[1]; if (j) { var c = Math.cos(best[4]), s = Math.sin(best[4]); x += c * 1.1 * j + s * 0.2; z += -s * 1.1 * j + c * 0.2; } var p = makePed({ x: x, z: z, who: w, rig: w === 'steve' ? 'steve' : rigOf(w), state: 'idle', keep: 1 }); p.cutWho = w; p.god = 1; p.ctl = function () {}; p.a = best[4] + Math.PI; D.gone.push(p); var ac = actor(w, p); ac.face = P; D.act.push(ac); mine(ac); });
    P.x = best[2]; P.z = best[3]; me.path = [B]; me.v = 1.9; me.face = D.act[1].p; D.side = rnd01(m.id) < 0.5 ? 1 : -1; D.ph = 'in'; D.t = 0; D.started = 0; var h = [best[0], P.y + 1.4, best[1]], n = [Math.sin(best[4]), Math.cos(best[4])]; var e = null; [[3.2, 1.6, 0.7], [3.2, -1.6, 0.7], [2.2, 2.6, 1.5], [2.2, -2.6, 1.5], [0, 4, 1.8], [0, -4, 1.8]].some(function (q) { var v = [best[0] + n[0] * q[0] + n[1] * q[1], P.y + q[2], best[1] + n[1] * q[0] - n[0] * q[1]]; if (env.eye(v) && env.see(v, h)) { e = v; return true; } }); e = e || [best[0] + n[0] * 3, P.y + 2.4, best[1] + n[1] * 3];
    D.shot = { s: { e: e, e2: mix(e, [h[0], e[1], h[2]], 0.12), at: [h[0], P.y + 1.3, h[2]], at2: [(h[0] + B[0]) / 2, P.y + 1.25, (h[2] + B[1]) / 2], f: 1.0, f2: 0.9 }, t: 0, d: 3.4, k: 'in' }; D.card = { t: m.title, s: CAST[m.who] ? CAST[m.who].name : '' }; }

  /* the job's own lines with the new ones woven in */
  function weave(m, L) { var X = SC[m.id], me = window.ONL && ONL.on && ONL.me && ONL.me.char; if (!X || me && me !== 'cumhead') return L; var out = [], g = 0, at = m.id === 'b3' ? 2 : 1, end = L.length; if (L[0][0] === 'cumhead') return L; if (L[end - 1][0] === 'cumhead') end--;
    out.push(['cumhead', X[0]]); for (var i = 0; i < end; i++) { out.push(L[i]); if (L[i][0] !== 'cumhead') { g++; if (g === at) out.push(['cumhead', X[1]]); } } if (X[2]) out.push([m.who === 'tb' || m.who === 'steve' ? 'lab' : m.who, X[2]]); for (; end < L.length; end++) out.push(L[end]); return out; }
  S3.weave = weave;
  function begin(m, s) { if (P.state !== 'foot' || P.swim || G.guest || typeof coopLab === 'function' && coopLab() || window.DIR198 || SV.plainCuts) return false; var pl = placeOf(m.at); if (!pl || Math.hypot(pl.x - P.x, pl.z - P.z) > 16 || G.interior) return false;
    var id = (m.at || '').split(':'), shop = id[0] === 'shop' && SHOPS[id[1]] && SHOPS[id[1]].b ? id[1] : null, lines = weave(m, s.lines.map(function (l) { return [l[0], typeof l[1] === 'function' ? l[1]() : l[1]]; })), who = []; lines.forEach(function (l) { if (l[0] !== 'cumhead' && who.indexOf(l[0]) < 0) who.push(l[0]); }); if (!who.length) return false; if (who.indexOf(m.who) > 0) { who.splice(who.indexOf(m.who), 1); who.unshift(m.who); }
    hands(); quiet(); G.sub = null; G.big = null; G.seat = null; P.sp = 0; D = { id: m.id, m: m, act: [actor('cumhead', P)], who: who, side: 1, oi: Math.floor(rnd01(m.id + 's') * ORDER.length), last: null, ph: '', t: 0, prev: who[0], hold: 0, place: shop ? SHOPS[shop].name || SHOPS[shop].n || '' : '' }; G.cut = { lines: lines, i: -1, d314: 1 };
    try { if (shop) { D.env = cityEnv(); if (m.party304) inside(m, shop, lines); else outside(m, SHOPS[shop].b, function () { inside(m, shop, lines); }); } else open(m); } catch (e) { if (window.console) console.warn('cut314', e); S3.err = String(e && e.stack || e); drop(); G.cut = null; if (G.interior) leaveShop(); return false; }
    return true; }
  var si0 = stepInit; stepInit = function (s) { if (s && s.t === 'talk' && MS && MS.i === 0 && s.lines && s.lines.length && begin(MS.m, s)) { G.objective = null; return; } return si0.apply(this, arguments); };

  /* any other talk on foot: the same cameras and gestures, where they stand */
  function lateStage(C) { if (C.old314) return false; if (P.state !== 'foot' || P.swim || window.DIR198 || G.guest || typeof coopLab === 'function' && coopLab() || SV.plainCuts) { C.old314 = 1; return false; } var L = [], id = G.interior ? G.interior.id : null; C.lines.forEach(function (l) { if (l[0] === 'cumhead' || L.some(function (q) { return q.cutWho === l[0]; })) return; var p = PEDS.filter(function (q) { return q.cutWho === l[0] && !q.dead && (q.inside || null) === id && Math.hypot(q.x - P.x, q.z - P.z) < 7; })[0]; if (p) L.push(p); }); if (!L.length) { C.old314 = 1; return false; }
    hands(); D = { id: (G.mission ? G.mission.id : 'x') + C.lines[0][1], act: [actor('cumhead', P)], who: [], late: 1, side: rnd01(C.lines[0][1]) < 0.5 ? 1 : -1, oi: Math.floor(rnd01(C.lines[0][1] + 'o') * ORDER.length), ph: 'talk', t: 0, hold: 0, prev: L[0].cutWho, inside: null, env: G.interior ? roomEnv(G.interior.RM) : cityEnv() }; D.see = id; if (id) { D.key = [(P.x + L[0].x) / 2, (P.z + L[0].z) / 2, L[0].x, L[0].z]; } L.forEach(function (p) { var a = actor(p.cutWho, p); a.face = P; D.act.push(a); mine(a); }); D.act[0].face = L[0]; D.insideId = id; onLine(); D.inside = null; return true; }

  var sc1 = stepCut; stepCut = function (dt) { var C = G.cut; if (!C) return;
    if (D && !C.d314 && !D.late) drop(); if (!D && !C.d314 && !lateStage(C)) return oldCut(C, dt); if (!D) return sc1.apply(this, arguments);
    D.t += dt; D.lt = (D.lt || 0) + dt; var dn = KIT.held('a') || KIT.held('x') || KIT.ptr && KIT.ptr.down, tap = (KIT.pressed('a') || KIT.pressed('x') || KIT.pressed('y') || KIT.ptr && KIT.ptr.tap) && D.lt > 0.25;
    if (!dn) D.armed = 1; if (!D.armed) dn = tap = false; D.hold = dn ? D.hold + dt : 0; if (D.hold > 1.1 && !D.skip) { D.skip = 1; if (C.d314) { D.ph = 'end'; D.t = 0; G.fade = Math.max(G.fade, 0); } else { while (G.cut === C && C.i < C.lines.length) cutNext(); if (VOX.line) VOX.line.pause(); drop(); return; } }
    D.act.forEach(function (a) { stepAct(a, dt); });
    if (D.ph === 'out') { useShot(dt); var gone = !D.act[0].path; if (D.t > 2.5 || gone && D.t > 1.6 || tap) G.fade = Math.max(G.fade, Math.min(1, (D.out = (D.out || 0) + dt * (tap ? 9 : 3)))); if (D.out >= 1 || tap) { var f = D.then; D.then = null; D.out = 0; try { f(); } catch (e) { S3.err = String(e && e.stack || e); if (window.console) console.warn('cut314', e); D.inside = G.interior ? G.interior.id : null; D.ph = 'end'; D.t = 0; } } return; }
    if (D.ph === 'in') { useShot(dt); var him = D.act[1]; if (!D.started && D.t > (D.back === undefined ? 0.7 : 0.9)) { D.started = 1; first(); onLine(); if (him) { him.face = him.p.a; } D.turn = D.t + 0.45; setG(D.act[0], 'rest'); }
      if (D.turn && D.t > D.turn && him) { D.turn = 0; setG(him, rnd01(D.id + 'w') < 0.3 && him.who !== 'steve' ? 'wave' : 'rest'); if (him.go) { him.v = 1.5; him.path = him.go; him.go = null; } him.face = P; }
      if (D.started && (!D.act[0].path && !(him && him.path) && D.t > 2.2 || D.t > 6 || tap)) { D.act.forEach(function (a) { if (a.path && a.path.length) { var q = a.path[a.path.length - 1]; a.p.x = q[0]; a.p.z = q[1]; a.path = null; a.sp = 0; } if (a.go) { var q2 = a.go[a.go.length - 1]; a.p.x = q2[0]; a.p.z = q2[1]; a.go = null; } }); D.act[0].p.a = Math.atan2(him.p.x - P.x, him.p.z - P.z); him.face = P; him.p.a = Math.atan2(P.x - him.p.x, P.z - him.p.z); D.ph = 'talk'; if (D.lt > D.ld - 0.5) next(); else cutTo(D.sp, D.ls, ['two', 'ots']); }
      return; }
    if (D.ph === 'talk') { useShot(dt); if (D.i !== C.i) { onLine(); } var v = VOX.line, going = v && !v.paused && !v.ended && v.currentTime > 0 && D.lt < D.ld + 3; if (!D.cut2 && D.ld > 4.4 && D.lt > D.ld * 0.52 && D.ls && D.ls !== D.sp) { D.cut2 = 1; if (D.ld > 5.6 && rnd01(D.id + 'r' + C.i) < 0.45) { cutTo(D.ls, D.sp, ['close', 'side']); D.reac = D.lt + 1.5; } else cutTo(D.sp, D.ls, []); } if (D.reac && D.lt > D.reac) { D.reac = 0; cutTo(D.sp, D.ls, ['close', 'mid']); }
      if (tap || D.lt > D.ld && !going) next(); return; }
    if (D.ph === 'bye') { useShot(dt); if (D.t > 0.9) G.fade = Math.max(G.fade, Math.min(1, (D.t - 0.9) * 2.2)); if (D.t > 1.4 || tap) finish(); return; }
    if (D.ph === 'end') { useShot(0); G.fade = Math.min(1, D.t * 5); if (D.t > 0.22) finish(); } };
  /* talks in the car keep their camera, but move on by themselves too */
  function oldCut(C, dt) { if (C.i !== C.ai314) { C.ai314 = C.i; C.at314 = 0; } C.at314 += dt; var L = C.lines[C.i], v = VOX.line, r = sc1.call(window, dt); if (G.cut === C && L && C.i === C.ai314 && C.at314 > lineDur(L[0], L[1]) + 0.2 && !(v && !v.paused && !v.ended && v.currentTime > 0 && C.at314 < 14)) cutNext(); return r; }

  var sf = stepFoot; stepFoot = function (dt) { if (D && G.cut) { P.vx = P.vz = 0; P.sp = D.act[0].sp; P.ground = 1; P.vy = 0; return; } return sf.apply(this, arguments); };
  var po = poseOfPlayer; poseOfPlayer = function () { if (D && G.cut && P.state === 'foot') return poseAct(D.act[0], pose0()); return po.apply(this, arguments); };
  /* if a job is cut off half way through its scene (failed, or the party's broken up), everything goes back as it was */
  var shown = false; (function () { var st = document.createElement('style'); st.textContent = '.cut314 #pad{display:none!important}.cut314 #top{visibility:hidden}.cut314 .vstick{display:none!important}'; document.head.appendChild(st); })();
  var up1 = stepFun; stepFun = function (dt) { var r = up1.apply(this, arguments), on = !!(D && G.cut); if (on !== shown) { shown = on; document.documentElement.classList.toggle('cut314', on); } if (D && !G.cut) { var X = D; drop(); if (X.inside && G.interior && G.interior.id === X.inside) leaveShop(); if (X.gone) PEDS = PEDS.filter(function (p) { return X.gone.indexOf(p) < 0; }); CAM.snap = 1; } return r; };

  /* ================= the picture: bars that slide in, the job's name, the words ================= */
  var barK = 0, dcb = drawCutBars; drawCutBars = function () { if (!G.cut) return dcb.apply(this, arguments); var c = KIT.ctx, W = KIT.W, H = KIT.H, h0 = H * 0.115; barK = D && D.ph === 'out' ? ez(D.t / 0.45) : 1; var h = h0 * barK; c.fillStyle = '#000'; c.fillRect(0, 0, W, h); c.fillRect(0, H - h, W, h + 1);
    var K = D && D.card; if (K && (D.ph === 'out' || D.ph === 'in' && !D.inside && D.t < 3)) { var a = clamp((D.t - 0.35) / 0.45, 0, 1), sz = 24; while (sz > 12 && tw2(K.t, sz, 'title') > W * 0.8) sz--; c.save(); c.globalAlpha = a; var x = W * 0.06, y = H - h0 - sz - 24, w = tw2(K.t, sz, 'title'); tx(K.t, x + 1.2, y + 1.2, { col: '#000', size: sz, font: 'title' }); tx(K.t, x, y, { col: '#f1e7d0', size: sz, font: 'title' }); c.fillStyle = '#c4121c'; c.fillRect(x, y + sz + 4, w * ez((D.t - 0.5) / 0.7), 1.6); tx(K.s, x + 0.7, y + sz + 9.7, { col: '#000', size: 8 }); tx(K.s, x, y + sz + 9, { col: '#ffe36a', size: 8 }); c.restore(); }
    if (G.sub && G.sub.t > 0) { G.sub.t -= 1 / 60; var who = G.sub.who ? G.sub.who + ': ' : '', S = KIT.wrap(who + G.sub.s, W * 0.84, 9, 'body'), n = S.length, y0 = H - h0 + Math.max(2, (h0 - n * 10) / 2); if (n * 10 + 3 > h0) { c.fillStyle = '#000'; c.fillRect(0, H - n * 10 - 5, W, n * 10 + 5); y0 = H - n * 10 - 2; } S.forEach(function (l, i) { subLine(l, i === 0 ? who : '', W / 2 - tw2(l, 9) / 2, y0 + i * 10, 9); }); }
    var tch = TOUCHUI() && !KIT.gamepad, b = tch ? 'TAP' : KIT.gamepad ? PADN280('A') : 'SPACE', s = b + ': NEXT   HOLD: SKIP', sw = tw2(s, 6), sx = W - sw - 10, sy = Math.max(3, h0 / 2 - 4); if (!D) { s = b + ': NEXT'; sw = tw2(s, 6); sx = W - sw - 10; } tx(s, sx, sy, { col: '#a6968f', size: 6 }); if (D && D.hold > 0.25) { c.fillStyle = '#3a1014'; c.fillRect(sx, sy + 9, sw, 1.6); c.fillStyle = '#ff2630'; c.fillRect(sx, sy + 9, sw * clamp((D.hold - 0.25) / 0.85, 0, 1), 1.6); } };
})();
