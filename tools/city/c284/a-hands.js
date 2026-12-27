/* ---------- update 284 (his ask: hands. Aim with just the gun arm; really hold what you are holding, and the steering wheel) ----------
   AIMING: only the arm with the weapon comes up. The other arm hangs relaxed at your side (it was reaching out, palm up).
   GRIPS: every character's hands are now separate from their forearms, so a hand can close into a fist round what it holds:
   a gun or melee weapon (the grip runs through the fist), anything held in the other hand, a car's steering wheel, the
   bike and buggy bars. Fists close when you fight bare-handed too, and on people fighting you. Open hands (walking about,
   talking, sitting) stay as they were. The fist is built in each character's own hand colour (Cumhead's white gloves, skin
   for everyone else) and size. People far away keep their light copy (no change at a distance). */
(function () {
  /* keep the vertex data of meshes shaped like a forearm (hand included) when they are built, so the hand can be split off */
  var MP = R3.Mesh.prototype, up0 = MP.upload, skip = 0;
  MP.upload = function () { var a = this.a; if (!skip && a && this.n > 30 && this.n <= 6000) { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (var i = 0; i < a.length; i += 16) { var x = a[i], y = a[i + 1], z = a[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
      if (y1 < 0.09 && y0 < -0.14 && y0 > -0.75 && x0 > -0.2 && x1 < 0.2 && z0 > -0.2 && z1 < 0.22) this.src283 = new Float32Array(a); } return up0.apply(this, arguments); };
  function mk(arr) { var m = new R3.Mesh(); m.a = Array.prototype.slice.call(arr); m.n = arr.length / 16; skip = 1; try { return m.upload(); } finally { skip = 0; } }
  function hex(c) { return '#' + c.map(function (v) { var n = Math.max(0, Math.min(255, Math.round(v * 2 * 255))); return (n < 16 ? '0' : '') + n.toString(16); }).join(''); }
  /* a closed fist in forearm space, round a grip that runs front to back (the same as Cumhead's own right fist, which the guns are made for) */
  function fist(D, s, col) { var m = M(), H2 = D.hand, fy0 = -D.al - 0.04 - H2 * 0.6;
    ell(m, 0, fy0 + H2 * 0.15, 0, H2 * 0.82, H2 * 0.8, H2 * 0.95, col, 12, 7);
    for (var f = 0; f < 4; f++) { var fz = (f - 1.5) * H2 * 0.48; ell(m, s * -H2 * 0.62, fy0 - H2 * 0.2, fz, H2 * 0.36, H2 * 0.38, H2 * 0.26, col, 8, 5); ell(m, s * -H2 * 0.25, fy0 - H2 * 0.62, fz, H2 * 0.34, H2 * 0.3, H2 * 0.25, col, 8, 4); }
    tub(m, [s * H2 * 0.75, fy0 + H2 * 0.25, H2 * 0.3], [s * H2 * 0.35, fy0 - H2 * 0.55, H2 * 0.55], H2 * 0.32, H2 * 0.26, col, 7, { cap: 1 });
    skip = 1; try { return m.upload(); } finally { skip = 0; } }
  /* split each forearm once: the arm (sleeve, cuff) and the hand, and a fist in the hand's colour */
  function hands(rig) { if (rig.h283 !== undefined) return rig.h283; var D = rig.D, S = rig.P, out = {}, ok = false;
    ['L', 'R'].forEach(function (sd) { var mesh = S['al' + sd], src = mesh && mesh.src283; if (!src) return; var cut = -D.al - D.hand * 0.25, arm = [], hand = [], cols = {};
      for (var i = 0; i + 48 <= src.length; i += 48) { var cy = (src[i + 1] + src[i + 17] + src[i + 33]) / 3, dst = cy < cut ? hand : arm; for (var j = 0; j < 48; j++) dst.push(src[i + j]);
        if (cy < cut - D.hand * 0.3) { var k = hex([src[i + 9], src[i + 10], src[i + 11]]); cols[k] = (cols[k] || 0) + 1; } }
      if (hand.length < 48 * 6 || arm.length < 48 * 6) return; var best = null, bn = 0; for (var c in cols) if (cols[c] > bn) { bn = cols[c]; best = c; }
      out[sd] = { arm: mk(arm), fist: fist(D, sd === 'L' ? 1 : -1, best || '#f0c8a0') }; ok = true; });
    return (rig.h283 = ok ? out : null); }
  function inv(m) { // a rigid (scaled) matrix's inverse
    var a = m, sx = a[0] * a[0] + a[1] * a[1] + a[2] * a[2], r = [a[0] / sx, a[4] / sx, a[8] / sx, 0, a[1] / sx, a[5] / sx, a[9] / sx, 0, a[2] / sx, a[6] / sx, a[10] / sx, 0, 0, 0, 0, 1];
    r[12] = -(r[0] * a[12] + r[4] * a[13] + r[8] * a[14]); r[13] = -(r[1] * a[12] + r[5] * a[13] + r[9] * a[14]); r[14] = -(r[2] * a[12] + r[6] * a[13] + r[10] * a[14]); return r; }
  var HM = {};   // hand-from-forearm, per rig
  function loOf(rig, hm) { var D = rig.D, k = D.al + ':' + D.hand; if (!HM[k]) HM[k] = inv(MD(0, -D.al - D.hand * 0.7, 0.02, 0, Math.PI, 0)); return MM(hm, HM[k]); }
  var drg = drawRig; drawRig = function (rig, x, y, z, yaw, Q, o) { o = o || {};
    if (!rig || !rig.P || !rig.D || !Q || (typeof CAM !== 'undefined' && !o.near && Math.hypot(x - CAM.x, z - CAM.z) > PQ258.lod)) return drg.apply(this, arguments);
    var g = Q.grip283 || 0; if (o.held) g |= 2; if (o.heldL) g |= 1;
    if (rig === RIGS[P.rig || 'cumhead'] && P.wpn === 'fists' && (P.atkT > 0 || P.mv280 || P.block || P.aim)) g = 3;
    if (!g) return drg.apply(this, arguments); var H = hands(rig); if (!H) return drg.apply(this, arguments);
    var S = rig.P, keep = {}, sides = []; if (g & 1 && H.L) sides.push('L'); if (g & 2 && H.R) sides.push('R'); sides.forEach(function (sd) { keep[sd] = S['al' + sd]; S['al' + sd] = H[sd].arm; });
    var out; try { out = drg.apply(this, arguments); } finally { sides.forEach(function (sd) { S['al' + sd] = keep[sd]; }); }
    if (out) sides.forEach(function (sd) { var hm = sd === 'L' ? out.handL : out.hand; if (hm) R3.draw(H[sd].fist, ATT, { m: loOf(rig, hm), flash: o.flash, tint: o.tint, alpha: o.alpha, warp: 0, rim: window.RIMK === undefined ? 1 : RIMK }); });
    return out; };
  /* aiming: the gun arm only */
  poseAim = function (Q, gun, kick) { kick = kick || 0; Q.sh[1] = [1.5 - kick * 0.25, -0.04, -0.1]; Q.el[1] = 0.06 + kick * 0.2; Q.sh[0] = [0.1, 0.1, 0.04]; Q.el[0] = 0.22; Q.twist = gun === 'handgun' ? -0.12 : -0.2; Q.lean = 0.04; };
  window.HANDS284 = hands; window.LOOF284 = loOf;
})();
