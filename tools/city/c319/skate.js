/* ---------- update 319, skate.js (his ask: "the skateboarding still needs work" and "look at all the animations and make them look more
   natural") ----------
   How skating looks. The board is a real one now (kicked nose and tail, trucks, four wheels, grip tape), and he stands ON it: both boots are
   put on the deck wherever the deck is, so nothing sinks through it. Pushing is a kick along the ground, an ollie is a crouch, a pop off
   the tail and a landing in the knees, flips turn under him while his feet wait for them, a grab takes hold of the board, every grind sits on
   its own truck, a manual balances over the back wheels, and a fall is a fall. Everything runs into the next thing instead of snapping.
   The scoring, the controls and the parks are in update 305's part. ---------- */
(function () {
  if (!window.SK305 || !window.CH3D || !R3.ok) return;
  var SK = window.SK305, Q4 = CH3D.Q, PI = Math.PI, qm = Q4.mul, qa = Q4.aa, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function sm(t) { t = cl(t, 0, 1); return t * t * (3 - 2 * t); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function rot(q, v) { return Q4.pt(Q4.trs([0, 0, 0], q, [1, 1, 1]), v); }

  /* ================= the board ================= */
  var LEN = 0.98, HWD = 0.134, AX = 0.292, TOP = 0.118, WR = 0.031, BM = {};
  function deckY(z) { var a = Math.abs(z), k = (a - 0.335) / (LEN / 2 - 0.335); return k > 0 ? 0.062 * k * (0.5 + 0.5 * k) : 0; } // nose and tail turn up
  function deckW(z) { var a = Math.abs(z), k = (a - 0.36) / (LEN / 2 - 0.36); return k > 0 ? HWD * Math.sqrt(Math.max(0.0, 1 - k * k * 0.98)) : HWD; }
  function boardMesh(col) { if (BM[col]) return BM[col]; var m = new R3.Mesh(), i, j, N = 26, G = [-1, -1, -1, MAT312.id('grit')], W = [-1, -1, -1, MAT312.id('plastic')], WD = [-1, -1, -1, MAT312.id('wood')], us = [-1, -0.72, 0, 0.72, 1], zs = [], th = 0.013;
    for (i = 0; i <= N; i++) zs.push(-LEN / 2 * Math.cos(i / N * PI));
    function P3(z, u, lo) { return [u * deckW(z), TOP - (lo ? th : 0) + deckY(z) + 0.007 * u * u, z]; }
    for (i = 0; i < N; i++) { var z0 = zs[i], z1 = zs[i + 1], sl = Math.atan2(deckY(z1) - deckY(z0), z1 - z0), nu = [0, Math.cos(sl), -Math.sin(sl)], nd = [0, -Math.cos(sl), Math.sin(sl)];
      for (j = 0; j < 4; j++) { var a = P3(z0, us[j]), b = P3(z0, us[j + 1]), c = P3(z1, us[j + 1]), d = P3(z1, us[j]); m.quad(a, d, c, b, [a[0], a[2], d[0], d[2], c[0], c[2], b[0], b[2]], G, litc('#17151a', nu), nu, 0);
        a = P3(z0, us[j], 1); b = P3(z0, us[j + 1], 1); c = P3(z1, us[j + 1], 1); d = P3(z1, us[j], 1); m.quad(a, b, c, d, [a[0], a[2], b[0], b[2], c[0], c[2], d[0], d[2]], W, litc(col, nd, 1.25), nd, 0); }
      [-1, 1].forEach(function (s) { var a = P3(z0, s), b = P3(z1, s), c = P3(z1, s, 1), d = P3(z0, s, 1), n = [s, 0, 0], w0 = deckW(z0), w1 = deckW(z1), nz = (w0 - w1) / Math.max(1e-4, z1 - z0); n = [s / Math.hypot(1, nz), 0, nz / Math.hypot(1, nz)]; m.quad(a, b, c, d, [a[2], 0, b[2], 0, c[2], th, d[2], th], WD, litc('#b98a52', n), n, 0); }); }
    /* the picture underneath: a cream droplet with two eyes, and a band each side of it */
    function under(x0, x1, z0, z1, hex, dy) { var n = [0, -1, 0], y = TOP - th - 0.0012 - (dy || 0); m.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, 0, 1, 0, 1, 1, 0, 1], TL('white'), litc(hex, n, 1.25), n, 0); }
    for (i = 0; i < 14; i++) { var t0 = i / 14, t1 = (i + 1) / 14, w = function (t) { return t < 0.62 ? 0.072 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.36) / 0.36, 2))) : 0.0505 * Math.pow((1 - t) / 0.38, 1.35) * 0.98 + 0.0; }; var za = -0.10 + 0.22 * t0, zb = -0.10 + 0.22 * t1, wa = w(t0 + 0.0001), wb = w(t1), n = [0, -1, 0], y = TOP - th - 0.0012; m.quad([-wa, y, za], [wa, y, za], [wb, y, zb], [-wb, y, zb], [0, 0, 1, 0, 1, 1, 0, 1], TL('white'), litc('#efe2bd', n, 1.25), n, 0); }
    [-1, 1].forEach(function (s) { under(s * 0.024 - 0.008, s * 0.024 + 0.008, -0.035, -0.008, '#14090c', 0.0008); under(-HWD * 0.86, HWD * 0.86, s * 0.165 - 0.008, s * 0.165 + 0.008, '#efe2bd'); });
    [-1, 1].forEach(function (s) { var z = s * AX, y = TOP - th; boxC(m, -0.034, y - 0.012, z - 0.045, 0.034, y, z + 0.045, '#9a9ea6~brushed'); tub(m, [0, y - 0.008, z - s * 0.012], [0, WR + 0.012, z], 0.021, 0.017, '#9a9ea6~brushed', 10); tub(m, [-0.062, WR + 0.006, z], [0.062, WR + 0.006, z], 0.0125, 0.0125, '#a8acb4~brushed', 10); tub(m, [-0.102, WR, z], [0.102, WR, z], 0.0055, 0.0055, '#c8ccd2~polished', 8); tub(m, [0, y - 0.02, z - s * 0.012], [0, y - 0.028, z - s * 0.010], 0.019, 0.019, '#c4121c~rubber', 10);
      [-1, 1].forEach(function (q) { tub(m, [q * 0.076, WR, z], [q * 0.102, WR, z], WR, WR, '#efe2bd~plastic', 18, { cap: 1 }); tub(m, [q * 0.1022, WR, z], [q * 0.103, WR, z], WR * 0.55, WR * 0.5, '#c4121c~plastic', 12, { cap: 1 }); }); [-1, 1].forEach(function (q) { [-0.03, 0.03].forEach(function (b) { ell(m, q * 0.02, TOP + 0.0015, z + b, 0.0042, 0.0018, 0.0042, '#c8ccd2~polished', 6, 3); }); }); });
    return (BM[col] = m.upload()); }

  /* ================= every trick's shape ================= */
  /* grinds: y how the board is turned, p nose down (+) or up (-), at which truck it sits on (1 front, -1 back, 0 both), r how high it sits */
  var GR = { '': { y: 0, p: 0, at: 0, r: -0.045 }, u: { y: 0, p: 0.30, at: 1, r: -0.045 }, d: { y: 0, p: -0.32, at: -1, r: -0.045 }, l: { y: -PI / 2, p: 0, at: 0, r: -0.104, s: 1 }, r: { y: -PI / 2, p: 0, at: 0, r: -0.104, s: 1, b: 1 }, ul: { y: 0.42, p: 0.27, at: 1, r: -0.045 }, ur: { y: -0.42, p: 0.27, at: 1, r: -0.045 }, dl: { y: 0.34, p: 0.22, at: -1, r: -0.045 }, dr: { y: -0.34, p: 0.22, at: -1, r: -0.045 } };
  /* grabs: which hand (f front, b back), where on the board it holds (x: 1 the side his toes are on, -1 the heels), what it does to the board */
  var GB = { Nosegrab: { h: 'f', x: 0.3, z: 0.44, p: 0.22 }, Tailgrab: { h: 'b', x: 0.2, z: -0.45, p: -0.34 }, Melon: { h: 'f', x: -0.95, z: 0.02, r: -0.30 }, Indy: { h: 'b', x: 0.95, z: 0.04, r: 0.22 }, Madonna: { h: 'f', x: -0.9, z: 0.18, p: -0.30, r: -0.2, off: 'f' }, Benihana: { h: 'b', x: 0.2, z: -0.44, p: 0.32, off: 'b' }, 'Japan Air': { h: 'f', x: 0.95, z: 0.16, p: -0.45, r: 0.30, back: 1 }, Crossbone: { h: 'b', x: -0.9, z: -0.10, p: 0.18, y: 0.5 } };

  /* ================= what he is doing, as numbers that run into each other ================= */
  /* drop: hips down; sig: how far round from the way he is going his body is turned; fwd: his weight towards the nose (+) or tail; side: leaning across the board;
     bend: folding at the waist; tw: shoulders turned towards where he is going; hy, hp: his head; L front arm, R back arm [forward, out, elbow]; f, b the boots: along, across, up, turned, tipped */
  var REST = { drop: -0.075, sig: 1.18, fwd: 0, side: 0, bend: 0.16, tw: -0.36, hy: -0.62, hp: 0.02, fa: 0.55, fo: 0.40, fe: 0.45, ba: 0.30, bo: 0.55, be: 0.50, fz: 0.235, fx: 0, fl: 0, fy: 1.02, fp: 0, bz: -0.255, bx: 0, bl: 0, by: 1.42, bpt: 0, up: 0, bp: 0, br: 0, byaw: 0, hz: 0, hx: 0 };
  var KEYS = Object.keys(REST);
  function want(v, sk, A) { var T = {}, k, i, t = G.t; for (i = 0; i < KEYS.length; i++) T[KEYS[i]] = REST[KEYS[i]]; var spd = sk.s || 0, rate = 13;
    T.rate = rate; var br = Math.sin(t * 1.9) * 0.012, wob = Math.sin(t * 5.3) * 0.02 + Math.sin(t * 8.1) * 0.012;
    if (sk.st === 'ground') {
      var tn = cl(sk.turn || 0, -1, 1) * Math.min(1, spd / 4); T.side = tn * 0.20; T.br = tn * 0.13; T.drop += br - Math.abs(tn) * 0.06; T.fo += Math.abs(tn) * 0.25 + br * 2; T.bo += Math.abs(tn) * 0.25 - br * 2; T.tw -= tn * 0.12; T.hy -= tn * 0.10; T.bend += tn * 0.10; T.drop -= Math.min(0.05, spd * 0.004);
      if (sk.pushP > 0 && !sk.manual && !(sk.crouch > 0)) { /* a kick: the back boot off the tail, down beside him, along the ground, up behind and back on */
        var p = sk.pushP; T.rate = 22; T.sig = 0.62; T.tw = -0.12; T.hy = -0.42; T.bend = 0.42; T.fy = 0.42; T.fz = 0.17; T.fwd = 0.05; T.drop = -0.13;
        if (p < 0.24) { var a0 = sm(p / 0.24); T.bz = mix(-0.255, 0.16, a0); T.bx = mix(0, 0.235, sm(a0 * 1.4)); T.bl = mix(0, -TOP + 0.03, sm((a0 - 0.45) / 0.55)) + 0.07 * Math.sin(a0 * PI); T.by = mix(1.42, 0.10, a0); T.bpt = -0.18 * a0; }
        else if (p < 0.56) { var a1 = (p - 0.24) / 0.32; T.bz = mix(0.16, -0.50, a1); T.bx = 0.235; T.bl = -TOP + 0.006 + 0.03 * Math.pow(a1, 5); T.by = 0.10; T.bpt = -0.15 + 0.75 * Math.pow(a1, 2.2); T.drop = -0.15 - 0.03 * Math.sin(a1 * PI); T.bend = 0.42 + 0.10 * Math.sin(a1 * PI); T.rate = 34; }
        else if (p < 0.74) { var a2 = (p - 0.56) / 0.18; T.bz = mix(-0.50, -0.60, Math.sin(a2 * PI * 0.5)); T.bx = mix(0.235, 0.16, a2); T.bl = mix(-0.09, 0.10, sm(a2)); T.by = 0.10; T.bpt = mix(0.60, 0.95, sm(a2)); T.drop = -0.10; T.bend = 0.34; }
        else { var a3 = sm((p - 0.74) / 0.26); T.bz = mix(-0.60, -0.255, a3); T.bx = mix(0.16, 0, a3); T.bl = mix(0.10, 0, a3) + 0.05 * Math.sin(a3 * PI); T.by = mix(0.10, 1.42, a3); T.bpt = mix(0.95, 0, a3); T.sig = mix(0.62, 1.10, a3); T.bend = mix(0.34, 0.18, a3); T.drop = -0.09; }
        var sw = Math.cos(cl((p - 0.12) / 0.6, 0, 1) * PI); /* arms go against the kicking leg */ T.fa = 0.35 - 0.55 * sw; T.fo = 0.30; T.fe = 0.75; T.ba = 0.30 + 0.65 * sw; T.bo = 0.30; T.be = 0.75; }
      if (sk.crouch > 0) { var c = sm(sk.crouch / 0.22); T.drop = mix(T.drop, -0.30, c); T.bend = mix(T.bend, 0.62, c); T.hp = mix(T.hp, -0.22, c); T.bz = mix(T.bz, -0.36, c); T.fz = mix(T.fz, 0.12, c); T.fa = mix(T.fa, 0.25, c); T.ba = mix(T.ba, -0.25, c); T.fo = mix(T.fo, 0.55, c); T.bo = mix(T.bo, 0.75, c); T.fe = mix(T.fe, 0.35, c); T.be = mix(T.be, 0.35, c); T.rate = 20; }
      var ld = sk.landT; if (ld < 0.5 && sk.landV > 1 && !(sk.crouch > 0)) { var h = Math.min(1, sk.landV / 6.5) * Math.sin(Math.min(1, ld / 0.42) * PI) * (ld < 0.16 ? 1.12 : 1); T.drop -= 0.27 * h; T.bend += 0.42 * h; T.hp -= 0.18 * h; T.fo += 0.35 * h; T.bo += 0.35 * h; T.fa += 0.35 * h; T.ba += 0.25 * h; T.rate = 26; }
      if (sk.manual) { var b = sk.manual.bal, n = sk.manual.nose ? 1 : -1; T.bp = n * 0.30 - b * 0.07; T.fwd = n * 0.13 - b * 0.26; T.hz = n * 0.12; T.drop = -0.12; T.bend = 0.10; T.fz = n > 0 ? 0.33 : 0.22; T.bz = n > 0 ? -0.22 : -0.35; T.fa = 0.35; T.ba = 0.35; T.fo = 1.28 + wob * 3 - b * 0.45; T.bo = 1.28 - wob * 3 + b * 0.45; T.fe = 0.18; T.be = 0.18; T.hy = -0.85; T.tw = -0.20; T.rate = 15; } }
    else if (sk.st === 'air') { var at = sk.airT || 0, vert = sk.vert, tall = vert ? sm(at / 0.18) : sm(at / 0.16) * sm(1 - (at - 0.62) / 0.25 + 0.35); T.rate = 20;
      T.up = 0.15 * tall; T.drop = -0.10 - 0.17 * tall; T.bend = 0.40; T.fa = 0.45; T.ba = 0.35; T.fo = 1.05; T.bo = 1.10; T.fe = 0.35; T.be = 0.35; T.hp = -0.12; T.bz = -0.27; T.tw = -0.24;
      if (!vert && !sk.late && !(sk.takeoffRail)) { var pop = Math.sin(cl(at / 0.26, 0, 1) * PI); T.bp = -0.62 * pop; T.fz = mix(0.13, 0.24, sm(at / 0.24)); T.bz = -0.36 + 0.10 * sm((at - 0.1) / 0.2); T.ba = 0.35 + 0.9 * pop; T.fa = 0.45 + 0.7 * pop; T.up += 0.05 * pop; }
      if (sk.vy < -2 && !vert) { T.up *= 0.45; T.drop = -0.12; T.bend = 0.26; }
      if (sk.flip) { var u = 1 - Math.max(0, sk.flip.t) / (sk.flip.T * (1 + 0.8 * ((sk.flip.mult || 1) - 1))), o = Math.sin(cl(u, 0, 1) * PI); T.rate = 26; T.up = 0.13; T.bp = 0; T.fl = 0.17 * o; T.bl = 0.16 * o; T.fz = 0.25 + 0.05 * o; T.bz = -0.27 - 0.05 * o; T.fx = 0.03 * o; T.drop = -0.21 - 0.04 * o; T.bend = 0.40; T.hp = -0.22; T.fo = 1.15 + 0.2 * o; T.bo = 1.15 + 0.2 * o; }
      else if (sk.grab) { var g = GB[sk.grab.n] || GB.Indy, gk = sm(sk.grab.time / 0.16); T.up = 0.26; T.drop = -0.42; T.bend = 0.72; T.hp = 0.10; T.hy = -0.35; T.bp = (g.p || 0) * gk; T.br = (g.r || 0) * gk; T.byaw = (g.y || 0) * gk; if (g.h === 'f') { T.ba = 1.1; T.bo = 1.75; T.be = 0.2; } else { T.fa = 1.3; T.fo = 1.55; T.fe = 0.2; } if (g.off === 'f') { T.fx = 0.16 * gk; T.fl = -0.08 * gk; T.fz = 0.40; T.fp = 0.3; T.drop = -0.34; } if (g.off === 'b') { T.bx = 0.10 * gk; T.bl = -0.20 * gk; T.bz = -0.52; T.bpt = 0.6; T.drop = -0.34; } if (g.back) { T.fwd = -0.35; } T.rate = 20; } }
    else if (sk.st === 'grind' && sk.grind) { var q = sk.grind, gr = GR[q.d] || GR[''], bl = q.bal; T.rate = 15; T.byaw = gr.y; T.bp = gr.p; T.up = gr.r; T.drop = -0.17 - 0.03 * Math.abs(bl); T.bend = 0.34; T.side = -bl * 0.34; T.br = -bl * 0.10; T.fa = 0.50; T.ba = 0.40; T.fo = 1.22 + bl * 0.55 + wob * 2; T.bo = 1.22 - bl * 0.55 - wob * 2; T.fe = 0.22; T.be = 0.22; T.hz = gr.at * 0.07; T.fwd = gr.at * 0.10; if (gr.s) { T.sig = 0.10 + PI / 2; T.tw = 0.0; T.hy = 0.0; T.bend = gr.b ? 0.18 : 0.40; T.fwd = 0; T.side = 0; T.lat = -bl * 0.34; } }
    else if (sk.st === 'wall') { T.drop = -0.24; T.bend = 0.40; T.fo = 1.1; T.bo = 1.3; T.fa = 0.6; T.ba = 0.6; T.rate = 18; }
    else if (sk.st === 'lip' && sk.lip && (LP[sk.lip.trick.n] || {}).inv) { T.drop = -0.16; T.bend = 0.12; T.tw = 0; T.hy = 0; T.hp = -0.45; T.sig = 0.5; T.rate = 12; }
    else if (sk.st === 'lip') { var lb = sk.lip ? sk.lip.bal : 0; T.drop = -0.26; T.bend = 0.45; T.fo = 1.25 + lb * 0.5; T.bo = 1.25 - lb * 0.5; T.fa = 0.45; T.ba = 0.45; T.fe = 0.25; T.be = 0.25; T.fwd = -lb * 0.30; T.rate = 16; }
    return T; }

  /* ================= drawing it ================= */
  var AN = null; // the player's own numbers
  function fresh(v) { var A = { t: G.t, yaw: v.a, p: {}, sgn: 1, v: v }; KEYS.forEach(function (k) { A.p[k] = REST[k]; }); return A; }
  function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  /* standing with this way up and facing that way */
  function basis(up, fw) { up = nrm(up); var d = dot(fw, up), z = [fw[0] - up[0] * d, fw[1] - up[1] * d, fw[2] - up[2] * d]; if (Math.hypot(z[0], z[1], z[2]) < 1e-3) z = Math.abs(up[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0]; z = nrm(z); var x = crs(up, z), m = new Float32Array(16); m[0] = x[0]; m[1] = x[1]; m[2] = x[2]; m[4] = up[0]; m[5] = up[1]; m[6] = up[2]; m[8] = z[0]; m[9] = z[1]; m[10] = z[2]; m[15] = 1; return { q: Q4.from(m), up: up, fw: z, x: x }; }
  /* lip tricks: how the board is turned (y), tipped (p) about which part of it (at, along the board), and if it is a stand on one hand (inv) */
  var LP = { 'Rock to Fakie': { y: 0, p: -0.10, at: 0.05, z: 0.05 }, 'Axle Stall': { y: PI / 2, p: 0, at: 0 }, Disaster: { y: PI, p: 0.06, at: 0, z: 0 }, 'Blunt to Fakie': { y: 0, p: -0.95, at: -AX, z: 0.10 }, Nosepick: { y: 0, p: 0.62, at: AX, g: 1, z: -0.2 }, Invert: { inv: 1 }, Eggplant: { inv: 1, e: 1 }, 'Nose Stall': { y: 0, p: 0.55, at: AX, z: -0.22 }, 'Tail Stall': { y: PI, p: -0.12, at: -0.40, z: -0.32 } };
  /* which way up the board is and which way its nose points: on the ground, on a ramp, up a wall, over the coping and back */
  function ofBoard(v, sk) { var A = AN, sg = sk.fakie ? -1 : 1, f = [Math.sin(v.a), 0, Math.cos(v.a)], U = [0, 1, 0], up = U, fw = f, at = [v.x, v.y, v.z], rate = 24, dt = cl(G.t - (A.tu || G.t), 0, 0.06), q, n, k; A.tu = G.t;
    if (sk.vert && sk.st !== 'lip') { q = sk.vert.q; n = [q.n[0], 0.16, q.n[1]]; if (!A.vv) { A.vv = Math.max(1.5, sk.vy); A.vs = (sk.spin || 0) < 0 ? -1 : 1; } var S = sk.spin || 0, pr = cl((A.vv - sk.vy) / (2 * A.vv), 0, 1), dir = Math.abs(S) > 0.2 ? (S < 0 ? -1 : 1) : A.vs, end = dir * (PI + 2 * PI * Math.floor(Math.abs(S) / (2 * PI) + 0.25)), ph = S + (end - S) * sm(pr), Tn = nrm(crs(nrm(n), U)); up = n; fw = nrm([0 + Tn[0] * Math.sin(ph), Math.cos(ph), Tn[2] * Math.sin(ph)]); A.up = nrm(up); rate = 0; }
    else { A.vv = 0;
      if (sk.st === 'wall' && sk.wall) { n = [-sk.wall.nx, 0.22, -sk.wall.nz]; up = n; fw = [sk.wall.dx, 0, sk.wall.dz]; at = [v.x + sk.wall.nx * 0.27, v.y + 0.35, v.z + sk.wall.nz * 0.27]; rate = 18; }
      else if (sk.st === 'lip' && sk.lip) { n = sk.lip.q.n; fw = [-n[0], 0, -n[1]]; rate = 16; if ((LP[sk.lip.trick.n] || {}).inv) { /* upside down on one hand, the board up on his feet */ var ub = nrm([n[0] * (0.22 + sk.lip.bal * 0.25), -1, n[1] * (0.22 + sk.lip.bal * 0.25)]), hh = 1.30; up = ub; fw = [-n[1], 0, n[0]]; var kq = sm((A.li || 0)); at = [v.x - A.up[0] * hh * kq, v.y - A.up[1] * hh * kq - 0.05, v.z - A.up[2] * hh * kq]; rate = 11; } }
      else if (sk.st === 'grind') { var ga = sk.grind.a; fw = [Math.sin(ga), 0, Math.cos(ga)]; var L = sk.grind.l; if (!sk.grind.k && L.a) { var sl = (L.b[1] - L.a[1]) / (Math.hypot(L.b[0] - L.a[0], L.b[2] - L.a[2]) || 1) * sk.grind.dir; up = [-fw[0] * sl, 1, -fw[2] * sl]; } fw = f; }
      else if (sk.st === 'air') { rate = 5; }
      else { q = SK.qpAt && SK.qpAt(v.x, v.z); if (q && q.u < q.p.R) { var s = cl(1 - q.u / q.p.R, 0, 0.9995); up = [q.n[0] * s, Math.sqrt(1 - s * s), q.n[1] * s]; if (sk.landT < 0.05) rate = 0; }
        else { var h = function (x, z) { var g = standY(x, z, v.y + 0.5); return Math.abs(g - v.y) > 0.5 ? v.y : g; }, a = AX, b = 0.11, hf = h(v.x + f[0] * a, v.z + f[2] * a), hb = h(v.x - f[0] * a, v.z - f[2] * a), hl = h(v.x + f[2] * b, v.z - f[0] * b), hr = h(v.x - f[2] * b, v.z + f[0] * b), sf = (hf - hb) / (2 * a), ss = cl((hl - hr) / (2 * b), -0.5, 0.5); up = [-f[0] * sf - f[2] * ss, 1, -f[2] * sf + f[0] * ss]; } }
      up = nrm(up); if (!A.up || rate === 0) A.up = up; else { k = 1 - Math.exp(-rate * dt); A.up = nrm([A.up[0] + (up[0] - A.up[0]) * k, A.up[1] + (up[1] - A.up[1]) * k, A.up[2] + (up[2] - A.up[2]) * k]); } }
    var B = basis(A.up, fw); B.sg = sg; B.at = at;
    /* turned right round under him (he lands backwards, or stops and rolls back): he stays facing the way he was in the world */
    if (A.fw) { var d = dot(A.fw, B.fw); if (d < -0.2) { var tn = Math.atan2(dot(crs(B.fw, A.fw), B.up), d); A.by += tn; } } A.fw = B.fw; return B; }
  function step(v, sk) { if (!AN || AN.v !== v) AN = fresh(v); var A = AN, dt = cl(G.t - A.t, 0, 0.06), T = want(v, sk, A), k = 1 - Math.exp(-T.rate * dt), i; A.t = G.t; for (i = 0; i < KEYS.length; i++) A.p[KEYS[i]] += (T[KEYS[i]] - A.p[KEYS[i]]) * k; A.lat = (A.lat || 0) + ((T.lat || 0) - (A.lat || 0)) * k; return A; }
  var OUT = null;
  function frame(v, sk) { var A = step(v, sk), p = A.p, B = ofBoard(v, sk), sg = B.sg, LI = sk.st === 'lip' && sk.lip ? LP[sk.lip.trick.n] || LP['Rock to Fakie'] : null, q = B.q, pos, qd, qs, up = B.up; A.li = (A.li || 0) + ((LI ? 1 : 0) - (A.li || 0)) * 0.3; if (LI) A.LI = LI;
    pos = [B.at[0] + up[0] * p.up, B.at[1] + up[1] * p.up, B.at[2] + up[2] * p.up]; q = qm(q, qa(Y, p.byaw * sg));
    if (LI && !LI.inv) { q = qm(q, qa(Y, (LI.y || 0) * A.li)); var o = rot(B.q, [0, 0, (LI.z || 0) * A.li]); pos = [pos[0] + o[0], pos[1] + o[1] - 0.05 * A.li, pos[2] + o[2]]; }
    /* trucks: a nose or a tail in the air turns about the wheels that stay down */
    var bp = p.bp + (LI && !LI.inv ? LI.p * A.li : 0), piv = 0; qs = qm(q, qa(X, bp)); if (LI) piv = LI.at || 0; else if (sk.manual) piv = sk.manual.nose ? AX : -AX; else if (sk.grind) piv = (GR[sk.grind.d] || GR['']).at * AX; else if (sk.st === 'air' && !sk.grab) piv = -AX * 0.9; A.piv = (A.piv || 0) + (piv - (A.piv || 0)) * 0.35; qs = qm(qs, qa(Z, p.br));
    var a = rot(q, [0, 0, A.piv]), b = rot(qs, [0, 0, A.piv]); pos = [pos[0] + a[0] - b[0], pos[1] + a[1] - b[1], pos[2] + a[2] - b[2]]; // that point stays where it was
    /* the flip: only the board turns, about its own middle, and drops away from his boots a little */
    qd = qs; var pd = pos; if (sk.flip && (sk.flipA || sk.flipY || sk.flipP)) { var u = 1 - Math.max(0, sk.flip.t) / (sk.flip.T * (1 + 0.8 * ((sk.flip.mult || 1) - 1))); qd = qm(qs, qm(qa(Y, (sk.flipY || 0) * sg), qm(qa(X, -(sk.flipP || 0)), qa(Z, (sk.flipA || 0) * sg)))); var c0 = rot(qs, [0, TOP * 0.8 - 0.05 * Math.sin(u * PI), 0]), c1 = rot(qd, [0, TOP * 0.8, 0]); pd = [pos[0] + c0[0] - c1[0], pos[1] + c0[1] - c1[1], pos[2] + c0[2] - c1[2]]; }
    return (OUT = { A: A, p: p, pos: pos, q: qs, bp: pd, bq: qd, sg: sg, B: B, LI: LI }); }
  function mat(p, q, s) { return Q4.trs(p, q, [s || 1, s || 1, s || 1]); }

  function body(v, sk, rig, F) { var p = F.p, sg = F.sg, A = F.A, Q = pose0(), top = rot(F.q, [0, TOP, 0]), base = [F.pos[0] + top[0], F.pos[1] + top[1], F.pos[2] + top[2]], dt = cl(G.t - (A.tb || G.t), 0, 0.06); A.tb = G.t;
    /* which way is up for him: most of the way over with the ramp or the wall he is on, all of it when it is steep */
    var n = F.B.up, k = F.LI && F.LI.inv ? 1 : sk.vert && sk.st !== 'lip' ? 0.80 : sk.st === 'wall' ? 0.74 : cl(0.55 + (1 - n[1]) * 0.6, 0.55, 0.97), H = basis([n[0] * k, n[1] * k + (1 - k), n[2] * k], F.B.fw), ly = F.LI ? (F.LI.y || 0) * A.li : 0, wy = sg * p.sig + ly;
    A.by = A.by === undefined ? wy : A.by + angDiff(A.by, wy) * (1 - Math.exp(-dt * 16));
    var lean = qm(qa(H.x, p.fwd), qa(H.fw, p.side + (A.lat || 0))), qb = qm(lean, qm(H.q, qa(Y, A.by))), off = [H.x[0] * p.hx + H.fw[0] * p.hz, H.x[1] * p.hx + H.fw[1] * p.hz, H.x[2] * p.hx + H.fw[2] * p.hz];
    base = [base[0] + off[0], base[1] + off[1], base[2] + off[2]]; Q.bodyM = mat(base, qb); Q.p281 = 1; Q.y = p.drop - Math.max(0, p.up) * 0.75; Q.lean = p.bend; Q.twist = p.tw * sg; Q.hy = p.hy * sg; Q.hp = p.hp; Q.hr = 0;
    var fI = sg > 0 ? 1 : 0, bI = 1 - fI; Q.sh[fI] = [p.fa, p.fo, 0]; Q.el[fI] = p.fe; Q.sh[bI] = [p.ba, p.bo, 0]; Q.el[bI] = p.be; Q.hip = [0.5, 0.5]; Q.kn = [0.6, 0.6];
    /* boots on the deck, along it and across it, wherever it has got to */
    function boot(z, x, l, y, pt) { var d = deckY(z), a = rot(F.q, [x * sg, TOP + d + l, z]), sl = Math.abs(l) < 0.02 && Math.abs(x) < 0.05 ? (deckY(z + 0.02) - deckY(z - 0.02)) / 0.04 : 0; return { p: [F.pos[0] + a[0], F.pos[1] + a[1], F.pos[2] + a[2]], q: qm(qm(F.q, qa(X, -Math.atan(sl))), qm(qa(Y, y * sg), qa(X, pt))), out: 0.25 }; }
    Q.feetW = []; Q.feetW[fI] = boot(p.fz, p.fx, p.fl, p.fy, p.fp); Q.feetW[bI] = boot(p.bz, p.bx, p.bl, p.by, p.bpt);
    /* a boot on the ground is on the real ground under it */ if (sk.st === 'ground' && sk.pushP > 0.24 && sk.pushP < 0.58) { var bt = Q.feetW[bI], gy = standY(bt.p[0], bt.p[2], v.y + 0.3); if (Math.abs(gy - bt.p[1]) < 0.3) bt.p[1] = gy + 0.004 + 0.05 * Math.max(0, (sk.pushP - 0.5) / 0.08); }
    if (F.LI && (F.LI.inv || F.LI.g)) { var iv = F.LI.inv, w0 = iv ? bI : fI, C = iv ? [v.x, v.y + 0.02, v.z] : null, hb = rot(F.q, [0.7 * HWD * sg, TOP + deckY(0.42) - 0.02, 0.42]), he = rot(F.q, [(F.LI.e ? -0.95 : 0.95) * HWD * sg, TOP - 0.01, F.LI.e ? 0.1 : -0.05]), kk = sm(A.li); Q.handsW = []; if (iv) { Q.handsW[w0] = { p: C, k: kk }; Q.handsW[1 - w0] = { p: [F.pos[0] + he[0], F.pos[1] + he[1], F.pos[2] + he[2]], k: kk }; } else Q.handsW[w0] = { p: [F.pos[0] + hb[0], F.pos[1] + hb[1], F.pos[2] + hb[2]], k: kk }; }
    if (sk.grab && sk.st === 'air') { var g = GB[sk.grab.n] || GB.Indy, w = g.h === 'f' ? fI : bI, hp = rot(F.q, [g.x * HWD * sg, TOP + deckY(g.z) - 0.02, g.z]); Q.handsW = []; Q.handsW[w] = { p: [F.pos[0] + hp[0], F.pos[1] + hp[1], F.pos[2] + hp[2]], k: sm(sk.grab.time / 0.14) }; Q.grip317 = w ? 2 : 1; }
    return drawPerson(rig, v.x, v.y, v.z, v.a, Q, { noShadow: 1 }); }

  /* a fall: thrown off the way he was going, arms out, down, along the ground, up again and back on */
  function fall(v, sk, rig) { var T = 1.6 - sk.bailT, Q = pose0(), a = sk.ba || v.a, t1 = sm(T / 0.30), up = sm((T - 1.02) / 0.42), sd = sk.bside || 1, back = /balance|lip/.test(sk.bwhy || '') ? 1 : 0, sl = Math.min(1, (sk.bv || 0) / 3);
    /* standing at 0, flat at 1, and back */ var d = t1 * (1 - up), hop = Math.sin(cl(T / 0.30, 0, 1) * PI) * 0.16, ang = (PI / 2 - 0.06) * d, y = v.y + hop + 0.13 * d + (T > 0.30 && T < 0.62 ? 0.07 * Math.sin((T - 0.30) / 0.32 * PI) : 0), roll = sd * d * (0.25 + 0.22 * Math.sin(T * 7) * sl);
    var q = qm(qa(Y, a), qm(qa(X, ang), qm(qa(Z, 0), qa(Y, roll)))), cx = -Math.sin(a) * 0.55 * d * 0.9 + Math.sin(a) * 0.25 * d, cz = -Math.cos(a) * 0.55 * d * 0.9 + Math.cos(a) * 0.25 * d; Q.bodyM = mat([v.x + cx, y, v.z + cz], q); Q.p281 = 1;
    var fl = Math.exp(-T * 1.6), w = Math.sin(T * 17) * fl; Q.sh[0] = [mix(1.0, 2.55, t1) * (1 - up * 0.8) + w * 0.4, 0.45 + 0.35 * d, 0]; Q.sh[1] = [mix(1.0, 2.35, t1) * (1 - up * 0.8) - w * 0.4, 0.45 + 0.30 * d, 0]; Q.el[0] = 0.35 + 0.6 * up * (1 - up) * 4; Q.el[1] = 0.45 + 0.6 * up * (1 - up) * 4; Q.hip = [mix(0.25, 0.05, d) + w * 0.25 + 1.5 * up * (1 - up) * 2, mix(0.1, -0.12, d) - w * 0.25]; Q.kn = [0.35 + 0.35 * Math.max(0, w) + 1.9 * up * (1 - up) * 2, 0.55 * d + 0.3 * Math.max(0, -w)]; Q.lean = 0.10 + 0.9 * up * (1 - up) * 2; Q.hp = -0.45 * d; Q.hy = sd * 0.35 * d; Q.y = -0.30 * up * (1 - up) * 4;
    drawPerson(rig, v.x, v.y, v.z, a, Q, { noShadow: 1 });
    /* the board goes on without him, and he gets it back */
    var b0 = Math.min(1.5, 0.35 + (sk.bs0 = sk.bs0 && sk.bnn === sk.bn ? sk.bs0 : 0.5 + (sk.bv || 0) * 0.16)); sk.bnn = sk.bn; var go = b0 * (1 - Math.exp(-T * 3.0)) * (1 - sm((T - 1.1) / 0.45)), bx = v.x + Math.sin(a + sd * 0.35) * go, bz = v.z + Math.cos(a + sd * 0.35) * go, over = T < 0.5 ? sd * PI * sm(T / 0.42) : sd * PI * (1 - sm((T - 1.05) / 0.3)), by = standY(bx, bz, v.y + 0.4); if (Math.abs(by - v.y) > 0.6) by = v.y;
    var q2 = qm(qa(Y, a + sd * 2.1 * (1 - Math.exp(-T * 2.4)) * (1 - sm((T - 1.1) / 0.45))), qa(Z, over)), c = rot(q2, [0, TOP * 0.5, 0]); return { p: [bx, by + Math.max(0.0, Math.abs(Math.sin(over)) * 0.10) + TOP * 0.5 - c[1] + (T < 0.42 ? 0.25 * Math.sin(T / 0.42 * PI) : 0), bz], q: q2 }; }

  function mine(v) { return v === (P && P.veh) && P.state === 'car' && v.type === 'skate' && v.sk && !v.dead; }
  function shadow(v, x, z) { var g = G.interior ? v.y : standY(x, z, v.y + 0.3); if (v.y - g > 30) return; R3.draw(RIGS.shadowC, ATT, { m: MD(x, g + 0.03, z, 0, 0, 0, 0.95), soft: 1, lit: false, alpha: cl(0.75 - (v.y - g) / 12, 0.12, 0.75) }); }
    var dv = drawVeh; drawVeh = function (v) { if (!v || v.type !== 'skate' || v.dead) return dv.apply(this, arguments); var d2 = dist2(v.x, v.z, CAM.x, CAM.z), col = v.t.col[v.col] || '#c4121c'; if (d2 > 110 * 110) return;
    if (mine(v) && !(window.FP213 && FP213()) || v.rid319 === G.t) return; /* drawn together with whoever is on it */ R3.draw(boardMesh(col), ATT, { m: MD(v.x, v.y, v.z, v.a, v.pitch || 0, 0), tint: [0.9, 0.9, 0.9] }); shadow(v, v.x, v.z); };
  function board(v, p, q) { R3.draw(boardMesh(v.t.col[v.col] || '#c4121c'), ATT, { m: mat(p, q), tint: [0.92, 0.92, 0.92] }); }
  var RIGOK = function () { return (P.rig || 'cumhead') === 'cumhead' && CH3D.ok(); };
  var dp = drawPlayer; drawPlayer = function () { var v = P && P.veh; if (!v || !mine(v)) { if (AN && !(v && v.type === 'skate')) AN = null; return dp.apply(this, arguments); } var sk = v.sk, F;
    if (!RIGOK()) { board(v, [v.x, v.y, v.z], qm(qa(Y, v.a + (sk.flipY || 0) + (sk.boardYaw || 0)), qm(qa(X, v.pitch || 0), qa(Z, (v.roll || 0) + (sk.flipA || 0))))); shadow(v, v.x, v.z); return dp.apply(this, arguments); }
    if (window.__noP) return; if (sk.st === 'bail') { var b = fall(v, sk, RIGS.cumhead); board(v, b.p, b.q); shadow(v, v.x, v.z); AN = null; return; }
    F = frame(v, sk); board(v, F.bp, F.bq); body(v, sk, RIGS.cumhead, F); shadow(v, v.x, v.z); };
  /* somebody else on a board (a friend online): all there is to go on is where the board is, so he rides, kicks, leans and jumps by that */
  function other(rig, v) { if (rig !== RIGS.cumhead || !CH3D.ok() || !v || v.type !== 'skate') return false; var o = v.o319 = v.o319 || { x: v.x, z: v.z, a: v.a, y: v.y, t: G.t, sp: 0, sk: { st: 'ground', s: 0, landT: 9, crouch: 0, turn: 0, pushP: 0, airT: 0, vy: 0, landV: 0 }, an: null }, dt = cl(G.t - o.t, 0, 0.1), sk = o.sk, keep = AN, F;
    if (dt > 0.001) { var sp = Math.hypot(v.x - o.x, v.z - o.z) / dt, up = 0; if (sp > 30) sp = o.sp; up = (sp - o.sp) / dt; o.sp += (sp - o.sp) * Math.min(1, dt * 6); sk.s = o.sp; sk.turn += (cl(-angDiff(o.a, v.a) / dt / 2.2, -1, 1) - sk.turn) * Math.min(1, dt * 6); var g = standY(v.x, v.z, v.y + 0.3), air = v.y - g > 0.22; if (air) { if (sk.st !== 'air') { sk.st = 'air'; sk.airT = 0; } sk.airT += dt; sk.vy = (v.y - o.y) / dt; } else { if (sk.st === 'air') { sk.st = 'ground'; sk.landT = 0; sk.landV = 4; } sk.landT += dt; if (sk.pushP > 0 || (o.sp > 1 && o.sp < 7.5 && up > 0.2)) { sk.pushP += dt / 1.1; if (sk.pushP >= 1) sk.pushP = 0; } } o.x = v.x; o.z = v.z; o.y = v.y; o.a = v.a; o.t = G.t; }
    AN = o.an; try { F = frame(v, sk); board(v, F.bp, F.bq); body(v, sk, rig, F); shadow(v, v.x, v.z); } finally { o.an = AN; AN = keep; } return true; }
  window.SKV319 = { other: other, frame: function () { return OUT; }, mesh: boardMesh, reset: function () { AN = null; } };
})();
