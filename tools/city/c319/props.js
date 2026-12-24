/* ---- update 319 (his ask: "i want you to look a the hitboxes and collision for everything"), out of doors. The whole map
   was gone over square by square, what is drawn at knee to chest height next to what stops you:
   - street furniture has its own shape now (benches, bus shelters, phone boxes, meters, bollards, bike racks, bins and the
     rest were all one round post of about the right size, some with nothing at all)
   - solid now: garden hedges and picket fences, wheelie bins, letterboxes, washing line posts, gravestones and crosses,
     country fences (they had holes between the panels), beach parasols, the bones and skulls in the Bone Pit, tents,
     camp logs, tractors, carts, parked cars at the drive-in and the sawmill, sign posts, picnic tables, the beach bar and
     the party stage, the asylum's front, the dungeon door, Greebo's hill, and a good few more
   - a car goes through the light things (hedges, picket and country fences, gravestones, bins) and leaves them in bits
   - things you step up on to (porches, castle steps, tee mats, decks) hold you up and you walk straight on to them
   - people who are after you, or running away, climb over low things now, they do not run on the spot against them ---- */
(function () {
  if (typeof addPost !== 'function' || typeof addOBB !== 'function') return;
  var PI = Math.PI;
  /* ---- the shapes: ['p', across, out, radius, height] or ['b', across, out, half width, half depth, height, how far up it starts] ---- */
  var SH = {
    bin: [['p', 0, 0, 0.31, 1.05]], hyd: [['p', 0, 0, 0.2, 0.8]], bench: [['b', 0, -0.03, 0.88, 0.24, 0.95]], post: [['p', 0, 0, 0.29, 1.5]], phone: [['b', 0, 0, 0.53, 0.53, 2.7]],
    bus: [['b', 0, -0.5, 1.95, 0.07, 2.6], ['p', -1.9, 0.5, 0.07, 2.6], ['p', 1.9, 0.5, 0.07, 2.6], ['b', -1.6, -0.2, 1.0, 0.18, 0.52], ['p', -2.5, 0.6, 0.06, 3]],
    bollard: [['p', -1.3, 0, 0.11, 0.9], ['p', 0, 0, 0.11, 0.9], ['p', 1.3, 0, 0.11, 0.9]], tree: [['p', 0, 0, 0.17, 3]], meter: [['p', -0.9, 0, 0.1, 1.42], ['p', 0.9, 0, 0.1, 1.42]], news: [['b', 0, 0, 0.29, 0.25, 1.05]],
    planter: [['b', 0, 0, 0.62, 0.62, 0.9]], pole: [['p', 0, 0, 0.14, 7]], cones: [['p', 0, 0.15, 0.55, 0.65]], aboard: [['b', 0, 0, 0.32, 0.24, 0.9]], wbins: [['b', 0, 0, 0.98, 0.38, 1.05]],
    bike: [['b', 0, 0, 1.15, 0.5, 0.88]], grit: [['b', 0, 0, 0.48, 0.33, 0.92]], flowerbox: [['b', 0, 0, 1.1, 0.35, 0.75]], vend: [['b', 0, 0.02, 0.49, 0.41, 2.05]], kiosk: [['b', 0, 0.05, 0.87, 0.72, 2.8]],
    cabinet: [['b', 0, 0, 0.48, 0.23, 1.3]], clock: [['p', 0, 0, 0.12, 3.8]], mapboard: [['b', 0, 0, 0.7, 0.07, 2]], drink: [['p', 0, 0, 0.24, 1.1]], fence: [['b', 0, 0, 1.34, 0.07, 1.04]],
    gstone: [['b', 0, 0.01, 0.4, 0.12, 1.1]], gcross: [['b', 0, 0, 0.36, 0.09, 1.35]], hedge: [['b', 0, 0, 0.26, 0.3, 0.9]], picket: [['b', 0, 0, 0.26, 0.05, 0.78]], gbin: [['b', 0, 0, 0.31, 0.35, 1.08]], gpost: [['b', 0, 0, 0.1, 0.16, 1.3]], parasol: [['p', 0, 0, 0.07, 2.2]]
  };
  window.SOL319 = function (kind, x, z, y, a, kp) { var L = SH[kind], c, s; if (!L) return false; a = a || 0; c = Math.cos(a); s = Math.sin(a); L.forEach(function (q) { var X = x + q[1] * c + q[2] * s, Z = z - q[1] * s + q[2] * c; if (q[0] === 'p') addPost(X, Z, q[3], y - 0.3 + (q[5] || 0), y + q[4], kp || undefined); else addOBB(X, Z, a, q[3], q[4], y - 0.3 + (q[6] || 0), y + q[5], kp || undefined); }); return true; };
  /* does a wheel's circle touch it (for the things a car sends flying) */
  window.TOUCH319 = function (b, x, z, r) { if (b.post) return Math.hypot(x - b.x, z - b.z) < r + b.r; if (b.obb) { var l = obbLocal(b, x, z), u = Math.max(0, Math.abs(l[0]) - b.hw), v = Math.max(0, Math.abs(l[1]) - b.hd); return u * u + v * v < r * r; } var ex = x - clamp(x, b.x0, b.x1), ez = z - clamp(z, b.z0, b.z1); return ex * ex + ez * ez < r * r; };

  /* ---- the light things that were part of the ground: they are street furniture now, so a car can take them out ---- */
  ['gstone', 'gcross', 'hedge', 'picket', 'gbin', 'gpost', 'parasol'].forEach(function (k) { KNOCKABLE[k] = 1; });
  var BINC = ['#2a3a2a', '#3a3a5a', '#5a2a1a'], POSTC = ['#c4121c', '#12040a', '#2a4a6a'];
  function pickC(L, x, z) { return L[Math.floor(hash2(Math.round(x * 2), Math.round(z * 2), 31) * L.length) % L.length]; }
  var sd = sfDraw; sfDraw = function (m, kind, x, y, z, a) { var ca, sa, ex, ez, h, q;
    if (kind === 'gstone') { h = 0.9 + hash2(Math.floor(x / 4), Math.floor(z / 4), 3) * 0.4; boxT(m, x - 0.4, y, z - 0.11, x + 0.4, y + h, z + 0.11, { wall: 'stone', top: 'stone', u: 1, v: 1 }); return; }
    if (kind === 'gcross') { boxC(m, x - 0.08, y, z - 0.08, x + 0.08, y + 1.4, z + 0.08, '#6a6460'); boxC(m, x - 0.4, y + 0.85, z - 0.08, x + 0.4, y + 1.0, z + 0.08, '#6a6460'); return; }
    if (kind === 'hedge') { ca = Math.abs(Math.cos(a)); sa = Math.abs(Math.sin(a)); ex = 0.25 * ca + 0.3 * sa; ez = 0.25 * sa + 0.3 * ca; boxT(m, x - ex, y, z - ez, x + ex, y + 0.9, z + ez, { wall: 'hedge', top: 'hedge', u: 0.5, v: 0.5 }); return; }
    if (kind === 'picket') { ca = Math.cos(a); sa = Math.sin(a); boxR(m, x, z, a, 0.25, 0.04, y + 0.55, y + 0.62, '#e8e0d0'); boxR(m, x - 0.25 * ca, z + 0.25 * sa, a, 0.05, 0.05, y, y + 0.8, '#f1e7d0'); boxR(m, x, z, a, 0.04, 0.04, y, y + 0.72, '#f1e7d0'); return; }
    if (kind === 'gbin') { q = pickC(BINC, x, z); boxR(m, x, z, a, 0.3, 0.33, y, y + 1.0, q); boxR(m, x, z, a, 0.32, 0.37, y + 1.0, y + 1.08, q); return; }
    if (kind === 'gpost') { boxC(m, x - 0.04, y, z - 0.04, x + 0.04, y + 1.0, z + 0.04, '#3a2a1a'); boxR(m, x, z, a, 0.14, 0.22, y + 1.0, y + 1.3, pickC(POSTC, x, z)); return; }
    if (kind === 'parasol') { boxC(m, x - 0.04, y, z - 0.04, x + 0.04, y + 2.2, z + 0.04, '#d8d0c0'); tub(m, [x, y + 2.2, z], [x, y + 2.7, z], 1.3, 0.05, hash2(Math.floor(x / 4), Math.floor(z / 4), 2) < 0.5 ? '#c4121c' : '#f1e7d0', 8); return; }
    return sd.apply(this, arguments); };
  /* draw one and make it solid, for the code that lays out the ground: into the square's own furniture if it can be knocked over */
  window.PROP319 = function (M0, kind, x, y, z, a, first) { var kp = kpDraw(kind, x, y, z, a); if (kp === false) return; if (!kp) sfDraw(M0, kind, x, y, z, a, null); if (first) SOL319(kind, x, z, y, a, kp || undefined); };

  /* ---- bits: leaves out of a hedge, splinters off a fence, chips off a stone ---- */
  var BITS = [], BM = {}; function bitM(k) { if (!BM[k]) { var m = new R3.Mesh(); if (k === 'leaf') { m.quad([-0.07, 0, -0.04], [0.07, 0, -0.04], [0.05, 0.02, 0.05], [-0.05, 0.02, 0.05], UV1, TL('white'), [0.13, 0.26, 0.09], [0, 1, 0]); m.quad([-0.05, 0.02, 0.05], [0.05, 0.02, 0.05], [0.07, 0, -0.04], [-0.07, 0, -0.04], UV1, TL('white'), [0.1, 0.2, 0.07], [0, -1, 0]); } else if (k === 'chip') boxC(m, -0.05, -0.03, -0.04, 0.05, 0.03, 0.04, '#6a6460'); else boxC(m, -0.14, -0.015, -0.02, 0.14, 0.015, 0.02, k === 'white' ? '#f1e7d0' : '#6a4a2a'); BM[k] = m.upload(); } return BM[k]; }
  function burst(k, o, v, n) { for (var i = 0; i < n && BITS.length < 90; i++) BITS.push({ k: k, x: o.x + rnd(-0.3, 0.3), y: o.y + rnd(0.2, 0.9), z: o.z + rnd(-0.3, 0.3), vx: (v ? v.vx * 0.35 : 0) + rnd(-2, 2), vy: rnd(1.5, 4.5), vz: (v ? v.vz * 0.35 : 0) + rnd(-2, 2), a: rnd(0, 6), p: rnd(0, 6), w: rnd(-9, 9), t: rnd(1.6, 3.2) }); }
  var kn = knockProp; knockProp = function (o, v) { var was = KNOCKED[o.kp], r = kn.apply(this, arguments); if (!was) { if (o.kind === 'hedge') { burst('leaf', o, v, 9); } else if (o.kind === 'picket') burst('white', o, v, 3); else if (o.kind === 'fence') burst('wood', o, v, 5); else if (o.kind === 'gstone' || o.kind === 'gcross') { burst('chip', o, v, 5); if (v) { v.vx *= 0.85; v.vz *= 0.85; v.sp *= 0.85; } } } return r; };
  var sk = stepKnock; stepKnock = function (dt) { var r = sk.apply(this, arguments); for (var i = BITS.length - 1; i >= 0; i--) { var b = BITS[i]; b.t -= dt; if (b.t <= 0) { BITS.splice(i, 1); continue; } var air = b.k === 'leaf' ? 5 : 16; b.vy -= air * dt; if (b.k === 'leaf') { b.vx *= 1 - 1.6 * dt; b.vz *= 1 - 1.6 * dt; if (b.vy < -1.1) b.vy = -1.1; } b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.a += b.w * dt; b.p += b.w * dt * 0.7; var g = groundY(b.x, b.z) + 0.03; if (b.y < g) { b.y = g; b.vy = Math.abs(b.vy) > 2 ? -b.vy * 0.25 : 0; b.vx *= 0.5; b.vz *= 0.5; b.w *= 0.4; if (!b.vy) b.p = 0; } } return r; };
  var dk = drawKnock; drawKnock = function () { var r = dk.apply(this, arguments); BITS.forEach(function (b) { R3.draw(bitM(b.k), ATT, { m: MD(b.x, b.y, b.z, b.a, b.p, 0, Math.min(1, b.t * 2)) }); }); return r; };

  /* ---- the landmarks: what each kind was missing, in its own frame (across, out). b = box, p = post, s = a step you walk up on to, r = a ring of posts ---- */
  var LX = {
    castle: [['s', 0, -7.3, 4.4, 0.65, 0.6], ['b', 22, 30, 1.0, 1.8, 1.5, 0.3], ['b', 26, 10, 1.0, 1.8, 1.5, 0.3], ['b', 22, 30, 1.27, 0.6, 1.2], ['b', 26, 10, 1.27, 0.6, 1.2]],
    dungeon: [['b', 0, 1.75, 4, 0.33, 4.8]],
    asylum: [['b', 0, -2, 5, 7, 19]],
    dome: [['b', 0, 12, 4, 2, 4]],
    grotto: [['r', 0, -6, 13.5, 9.9, 1.9, 9, 26], ['b', 0, 5, 4, 1.02, 5], ['p', -3.8, 14.9, 0.2, 2.6], ['p', -7.2, 15, 0.12, 2.6], ['p', -3.6, 8.8, 0.12, 1.4], ['p', 3.6, 8.8, 0.12, 1.4], ['p', -3.6, 14, 0.12, 1.4], ['p', 3.6, 14, 0.12, 1.4]],
    quarry: [['p', 0, 0, 2.55, 4.4]],
    bigtop: [['r', 0, 0, 11.75, 11.75, 0.3, 6, 40]],
    food: [['b', -7, 4, 0.92, 1.1, 0.8], ['b', -2.3, 4, 0.92, 1.1, 0.8], ['b', 2.4, 4, 0.92, 1.1, 0.8], ['b', 7.1, 4, 0.92, 1.1, 0.8]],
    stalls: [['p', -9, 6, 0.5, 0.45], ['p', -3, 6, 0.5, 0.45], ['p', 3, 6, 0.5, 0.45], ['p', 9, 6, 0.5, 0.45]],
    balloons: [['b', -8, 0, 1.05, 0.65, 1.3], ['b', 0, 0, 1.05, 0.65, 1.3], ['b', 8, 0, 1.05, 0.65, 1.3]],
    farm: [['b', -2, -2, 0.6, 0.8, 0.8]],
    camp: [['b', 4.9, -2.7, 0.4, 0.3, 0.56], ['b', 3.2, 0, 0.28, 1.05, 0.58], ['b', -3.2, 0, 0.28, 1.05, 0.58], ['b', 0, 3.2, 1.05, 0.28, 0.58]],
    logging: [['b', 8, -8, 3, 1, 0.9], ['b', 14, 6, 0.95, 2.1, 1.5, 0.3]],
    cabin: [['s', 0, 3.9, 4.3, 0.7, 0.42], ['b', -2, 4.05, 0.4, 0.35, 0.9]],
    view: [['p', 0, 0, 0.12, 1.4], ['b', 1.2, 0, 0.4, 0.3, 0.8]],
    picnic: [['p', 0, 4, 0.42, 1.2], ['p', 5, -2, 0.31, 1.05]],
    drivein: [['b', 0, -18.6, 13.1, 0.35, 15], ['b', -10, 0.5, 0.95, 2.1, 1.5], ['b', 5, 7.5, 0.95, 2.1, 1.5]],
    golf: [['s', -16, -8, 6, 2.5, 0.3], ['s', 0, -8, 6, 2.5, 0.3], ['s', 16, -8, 6, 2.5, 0.3], ['s', -16, 8, 6, 2.5, 0.3], ['s', 0, 8, 6, 2.5, 0.3], ['s', 16, 8, 6, 2.5, 0.3], ['b', 0, -8, 1, 1, 3.5], ['p', 0, 8, 1.5, 3.2]],
    clinic: [['b', -5.8, 5.65, 0.05, 0.78, 0.93, 0, 0.3], ['b', -4.2, 5.65, 0.05, 0.78, 0.93, 0, 0.3]],
    pirate: [['b', -4.6, 0, 0.3, 3.3, 1], ['b', 4.6, 0, 0.3, 3.3, 1]],
    ferris: [['p', -5.7, -2, 0.4, 3], ['p', 5.7, -2, 0.4, 3], ['p', -5.7, 2, 0.4, 3], ['p', 5.7, 2, 0.4, 3]]
  };
  var WHEEL = []; for (var i6 = 0; i6 < 18; i6++) WHEEL.push(['b', -12.5 + (i6 % 6) * 5, -4 + Math.floor(i6 / 6) * 7, 0.18, 0.12, 1.4]); LX.drivein = LX.drivein.concat(WHEEL);
  LX.church = []; for (var i12 = 0; i12 < 12; i12++) LX.church.push(['b', 9 + (i12 % 4) * 2.4, -6 + Math.floor(i12 / 4) * 4, 0.4, 0.12, 0.9 + (i12 % 3) * 0.2]);
  /* the posts of every sign */
  if (typeof sign === 'function') { var sg0 = sign; sign = function (m, glow, x, z, a, y, txt, w, post) { var r = sg0.apply(this, arguments); if (post !== false && txt !== 'sg_bbar') { var c = Math.cos(a), s = Math.sin(a), g0 = groundY(x + c * w * 0.42, z - s * w * 0.42), g1 = groundY(x - c * w * 0.42, z + s * w * 0.42), t = Math.max(g0, g1) + 1.7 + w * 0.42; addPost(x + c * w * 0.42, z - s * w * 0.42, 0.1, g0 - 0.3, t); addPost(x - c * w * 0.42, z + s * w * 0.42, 0.1, g1 - 0.3, t); } return r; }; }
  function lay(p, L) { var a = p.a || 0, c = Math.cos(a), s = Math.sin(a), h = p.h !== undefined ? p.h : groundY(p.x, p.z);
    function at(u, v) { return [p.x + u * c + v * s, p.z - u * s + v * c]; }
    L.forEach(function (q) { var w = at(q[1], q[2]), g = Math.max(h, groundY(w[0], w[1])), b, k, r, e;
      if (q[0] === 'p') addPost(w[0], w[1], q[3], Math.min(h, g) - 0.4, g + q[4]);
      else if (q[0] === 'r') { for (k = 0; k < q[7]; k++) { r = k / q[7] * 6.2832; e = at(q[1] + Math.cos(r) * q[3], q[2] + Math.sin(r) * q[4]); addPost(e[0], e[1], q[5], h - 1, h + q[6]); } }
      else { b = addOBB(w[0], w[1], a + (q[6] || 0), q[3], q[4], Math.min(h, g) - 0.4 + (q[7] || 0), g + q[5]); if (q[0] === 's') { b.step = 1; b.top = 1; b.y1 = h + q[5]; } } }); }
  Object.keys(LX).forEach(function (k) { var f = LMBUILD[k]; if (!f || !LX[k].length) return; LMBUILD[k] = function (o, p) { var r = f.apply(this, arguments); if (p.gone267) return r; window.CAPCOL267 = o.cols267 || (o.cols267 = []); try { lay(p, LX[k]); } catch (e) { if (window.console) console.warn('props319', k, e); } finally { window.CAPCOL267 = null; } return r; }; });

  /* ---- somebody after you, or running from you, gets over a low thing (they ran on the spot against it) ---- */
  function low(p, dx, dz) { var x = p.x + dx * 0.55, z = p.z + dz * 0.55, c = collide(x, z, 0.28, p.y, 1.7), b = c.hit, k; if (!b || b.y1 === undefined) return null; var top = b.y1 - p.y; if (b.h !== undefined || top > 1.25 || top < 0.25) return null; for (k = 1; k < 9; k++) { var q = 0.6 + k * 0.3, X = p.x + dx * q, Z = p.z + dz * q, d = collide(X, Z, 0.28, p.y, 1.7); if (!d.hit) { var y = standY(X, Z, p.y + 0.6); if (Math.abs(y - p.y) > 0.9 || isWaterK(kAt(X, Z))) return null; for (var j = 0; j <= 6; j++) { var f = j / 6 * q; if (collide(p.x + dx * f, p.z + dz * f, 0.24, p.y + top + 0.1, 1.2).hit) return null; } return { x: X, z: Z, y: y, h: top, d: q }; } } return null; }
  function vault(p, V) { var x0 = p.x, z0 = p.z, y0 = p.y, t = 0, T = 0.42 + V.h * 0.22 + (V.d - 0.9) * 0.1, was = p.ctl, pose = p.pose, a = Math.atan2(V.x - x0, V.z - z0), slow = p.kind === 'zombie' ? 1.7 : 1; T *= slow; p.vault319 = 1;
    p.ctl = function (q, dt) { t += dt; var u = Math.min(1, t / T), e = u * u * (3 - 2 * u); q.x = lerp(x0, V.x, e); q.z = lerp(z0, V.z, e); q.y = lerp(y0, V.y, u) + Math.sin(u * PI) * Math.max(0.12, V.h - 0.3); q.a += angDiff(q.a, a) * Math.min(1, dt * 12); q.vx = Math.sin(a) * 2.4; q.vz = Math.cos(a) * 2.4; q.sp = 2.4; q.vu319 = u; if (u >= 1 || q.dead || q.downT > 0) { q.ctl = was || null; q.pose = pose; q.vault319 = 0; q.y = standY(q.x, q.z, q.y + 0.4); } };
    p.pose = function (Q, q) { var u = q.vu319 || 0, k = Math.sin(Math.min(1, u * 1.15) * PI), s = q.id < 0.5 ? 0 : 1; Q.lean = 0.12 + 0.42 * k; Q.y = (Q.y || 0) - 0.05 * k; Q.hip = [0.2 + 1.25 * k * (s ? 0.75 : 1), 0.2 + 1.25 * k * (s ? 1 : 0.75)]; Q.kn = [0.3 + 1.5 * k, 0.3 + 1.5 * k]; Q.sh[s] = [0.9 * k + 0.2, 0.25, 0]; Q.sh[1 - s] = [-0.5 * k, 0.6 * k + 0.15, 0]; Q.el = [0.5, 0.5]; Q.el[s] = 0.15; Q.twist = (s ? -1 : 1) * 0.3 * k; if (pose && !k) pose.call(this, Q, q); return Q; }; }
  var sp = stepPeds; stepPeds = function (dt) { var r = sp.apply(this, arguments); if (G.interior || !P) return r; for (var i = 0; i < PEDS.length; i++) { var p = PEDS[i]; if (p.ctl || p.inVeh || p.dead || p.downT > 0 || p.state !== 'fight' && p.state !== 'flee' || p.y === undefined) continue; if (dist2(p.x, p.z, P.x, P.z) > 70 * 70) continue;
      var px = p.px319, pz = p.pz319; p.px319 = p.x; p.pz319 = p.z; if (px === undefined) continue; var go = Math.hypot(p.vx, p.vz), did = Math.hypot(p.x - px, p.z - pz) / Math.max(dt, 0.001); p.bk319 = go > 1 && did < go * 0.45 ? (p.bk319 || 0) + dt : Math.max(0, (p.bk319 || 0) - dt * 2); if (p.bk319 < 0.22) continue; p.bk319 = 0; if (p.state === 'fight' && Math.hypot(P.x - p.x, P.z - p.z) < 1.7) continue; var V = low(p, p.vx / go, p.vz / go); if (V) vault(p, V); } return r; };
})();
