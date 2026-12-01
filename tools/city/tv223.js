/* ---------- update 223 (his ask): the Seriph TV.
   1. The game fills the TV's screen: no gaps above or below. The game is drawn at its own shape (16:9) and the screen in
      the frame is squarer, so the picture is scaled to fill the screen's height, a little wider than the screen (the
      sides tuck under the bezel) and a little taller in shape, like an old set. The game's own buttons along the top
      (sound, pause, the on-screen controls switch) are hidden inside the TV.
   2. A real CRT telly, modelled on the frame (assets/tv-frame.webp): the front is the frame itself (the bezel, the
      droplet, the dial panel with VHF and UHF, the three buttons and the red light, the speaker grille), with the curved
      glass sat back in it, a deep cabinet behind in the same scuffed black and red, the tube's housing tapering off the
      back with vents, rabbit-ear aerials on top, on a TV stand with the SprayStation on its shelf. It is the telly in the
      Clubhouse, the flat and every house you buy, and the camera goes in to it until the frame on screen is exactly
      where the 3D frame was. ---------- */
(function () {
  var FR = { l: 168 / 1671, r: 1336 / 1671, t: 67 / 941, b: 834 / 941 }; // the screen hole in the frame picture
  var ASP = 941 / 1671;
  /* ---- 1: the game fills the screen ---- */
  var CSS = '#top,#mute,#pauseBtn,#hsTouchTgl{display:none!important}';
  function hook() { var SB = window.SB198; if (!SB || !SB.f || SB.f.hook223) return; SB.f.hook223 = 1;
    SB.f.addEventListener('load', function () { try { var d = SB.f.contentDocument; if (!d || !d.head) return; var st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st); } catch (e) {} SB.f.style.transform = ''; }); }
  function fill() { var SB = window.SB198; if (!SB || !SB.f) return; var f = SB.f; if (SB.phase !== 'game' || f.style.display === 'none') { if (f.style.transform) f.style.transform = ''; return; }
    try { var d = f.contentDocument; if (!d || !d.body) return; var best = null, ba = 0; [].forEach.call(d.querySelectorAll('canvas'), function (c) { var r = c.getBoundingClientRect(); if (r.width * r.height > ba && getComputedStyle(c).display !== 'none') { ba = r.width * r.height; best = c; } }); if (!best) return;
      var FW = f.clientWidth, FH = f.clientHeight; if (!FW || !FH) return; var r = best.getBoundingClientRect(), cw = r.width, ch = r.height, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (getComputedStyle(best).objectFit === 'contain' && best.width && best.height) { var k = Math.min(r.width / best.width, r.height / best.height); cw = best.width * k; ch = best.height * k; }
      if (cw < 10 || ch < 10) return; var ca = cw / ch, fa = FW / FH, sx = 1, sy = 1;
      if (ca > fa * 1.01) { sy = FH / ch; sx = Math.max(FW / cw, 1 + (sy - 1) * 0.5); } // bars above and below: fill the height, half the difference as width (the sides tuck under the bezel)
      else if (ca < fa * 0.99) { sx = FW / cw; sy = Math.max(FH / ch, 1 + (sx - 1) * 0.5); } // bars at the sides: fill the width
      else { sx = FW / cw; sy = FH / ch; }
      var tx = FW / 2 - sx * cx, ty = FH / 2 - sy * cy, T = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')';
      if (f.style.transformOrigin !== '0px 0px') f.style.transformOrigin = '0 0'; if (f.style.transform !== T) f.style.transform = T; } catch (e) {} }
  setInterval(function () { hook(); fill(); }, 250);

  /* ---- 2: the telly ---- */
  var FIM = new Image(), FTEX = null, GTEX = null, STEX = null, GRC = null; FIM.src = '../assets/tv-frame.webp';
  function texes() { if (FTEX || !FIM.complete || !FIM.naturalWidth) return !!FTEX; FTEX = R3.texture(FIM);
    // the scuffed black and red of the case, taken off the frame's bottom edge, for the sides, top and back
    GRC = document.createElement('canvas'); GRC.width = 512; GRC.height = 128; var g = GRC.getContext('2d'); g.drawImage(FIM, 260, 880, 1000, 52, 0, 0, 512, 128); g.globalAlpha = 0.5; g.drawImage(FIM, 1450, 470, 150, 40, 0, 0, 512, 128); g.globalAlpha = 1; GTEX = R3.texture(GRC);
    var S = document.createElement('canvas'); S.width = 512; S.height = 340; var c = S.getContext('2d'), gr = c.createRadialGradient(256, 150, 20, 256, 170, 330); gr.addColorStop(0, '#1c0a10'); gr.addColorStop(1, '#020102'); c.fillStyle = gr; c.fillRect(0, 0, 512, 340);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 54px "Pirata One", serif'; c.globalAlpha = 0.85; c.fillStyle = '#c4121c'; var tw = c.measureText('SPRAY').width, tw2 = c.measureText('STATION').width, x0 = 256 - (tw + tw2) / 2; c.textAlign = 'left'; c.fillText('SPRAY', x0, 160); c.fillStyle = '#e8dcc4'; c.fillText('STATION', x0 + tw, 160);
    c.globalAlpha = 0.5; c.font = '600 16px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillStyle = '#c8b8a8'; c.fillText('PRESS START', 256, 210); c.globalAlpha = 1;
    c.fillStyle = 'rgba(0,0,0,.28)'; for (var y = 0; y < 340; y += 3) c.fillRect(0, y, 512, 1);
    var rf = c.createLinearGradient(0, 0, 512, 340); rf.addColorStop(0, 'rgba(255,255,255,.10)'); rf.addColorStop(0.35, 'rgba(255,255,255,0)'); c.fillStyle = rf; c.fillRect(0, 0, 512, 340); STEX = R3.texture(S); return true; }
  var T1 = [0, 0, 1, 1], U = function (a, b, c, d, e, f, g, h) { return [a, b, c, d, e, f, g, h]; };
  function q(m, a, b, c, d, uv, n, k) { m.quad(a, b, c, d, uv, T1, lit(n, k || 1.05), n, 0); }
  var MESH = {};
  /* the model, facing +z, its front's bottom middle at the origin; W = width of the front */
  function build(W) { var key = W.toFixed(2); if (MESH[key]) return MESH[key]; var H = W * ASP, fr = new R3.Mesh(), bd = new R3.Mesh(), sc = new R3.Mesh(), pl = new R3.Mesh();
    function X(u) { return (u - 0.5) * W; } function Y(v) { return (1 - v) * H; }
    // the front: the frame picture (its screen hole is see-through)
    q(fr, [X(0), Y(1), 0], [X(1), Y(1), 0], [X(1), Y(0), 0], [X(0), Y(0), 0], U(0.0005, 0.999, 0.9995, 0.999, 0.9995, 0.0005, 0.0005, 0.0005), [0, 0, 1], 1.15);
    // the glass: curved, sat back in the bezel
    var u0 = FR.l - 0.006, u1 = FR.r + 0.006, v0 = FR.t - 0.008, v1 = FR.b + 0.008, NX = 12, NY = 8, back = -0.05 * W / 2.3, bulge = 0.032 * W / 2.3;
    function gz(i, j) { var a = i / NX * 2 - 1, b = j / NY * 2 - 1; return back + bulge * (1 - a * a * 0.85) * (1 - b * b * 0.85); }
    for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { var ua = u0 + (u1 - u0) * i / NX, ub = u0 + (u1 - u0) * (i + 1) / NX, va = v0 + (v1 - v0) * j / NY, vb = v0 + (v1 - v0) * (j + 1) / NY, sa = i / NX * 0.998 + 0.001, sb = (i + 1) / NX * 0.998 + 0.001, ta = j / NY * 0.998 + 0.001, tb = (j + 1) / NY * 0.998 + 0.001;
      q(sc, [X(ua), Y(vb), gz(i, j + 1)], [X(ub), Y(vb), gz(i + 1, j + 1)], [X(ub), Y(va), gz(i + 1, j)], [X(ua), Y(va), gz(i, j)], U(sa, tb, sb, tb, sb, ta, sa, ta), [0, 0, 1], 1.0); }
    // the tunnel between the bezel and the glass
    var T0 = '#050203'; boxC(bd, X(u0) - 0.02, Y(v1), back - 0.02, X(u0), Y(v0), -0.002, T0); boxC(bd, X(u1), Y(v1), back - 0.02, X(u1) + 0.02, Y(v0), -0.002, T0); boxC(bd, X(u0), Y(v1) - 0.02, back - 0.02, X(u1), Y(v1), -0.002, T0); boxC(bd, X(u0), Y(v0), back - 0.02, X(u1), Y(v0) + 0.02, -0.002, T0);
    // the cabinet behind the front, in the case's scuffed finish
    var D1 = 0.30 * W / 2.3, hx = W / 2, rr = 0.025 * W;
    q(pl, [hx, 0, -0.001], [hx, 0, -D1], [hx, H, -D1], [hx, H, -0.001], U(0.001, 0.999, 0.6, 0.999, 0.6, 0.001, 0.001, 0.001), [1, 0, 0], 0.95); // the sides
    q(pl, [-hx, 0, -D1], [-hx, 0, -0.001], [-hx, H, -0.001], [-hx, H, -D1], U(0.4, 0.999, 0.999, 0.999, 0.999, 0.001, 0.4, 0.001), [-1, 0, 0], 0.95);
    q(pl, [-hx, H, -0.001], [hx, H, -0.001], [hx, H, -D1], [-hx, H, -D1], U(0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001), [0, 1, 0], 1.1); // the top
    q(pl, [-hx, 0.002, -D1], [hx, 0.002, -D1], [hx, 0.002, -0.001], [-hx, 0.002, -0.001], U(0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001), [0, -1, 0], 0.6);
    q(pl, [hx, 0, -D1], [-hx, 0, -D1], [-hx, H, -D1], [hx, H, -D1], U(0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001), [0, 0, -1], 0.7); // the back of the cabinet
    // the front's edge, a rounded lip round the frame
    tub(bd, [-hx, H, -0.004], [hx, H, -0.004], rr * 0.5, rr * 0.5, '#1a0a0c', 6); tub(bd, [-hx, 0.01, -0.004], [hx, 0.01, -0.004], rr * 0.5, rr * 0.5, '#1a0a0c', 6); tub(bd, [-hx, 0, -0.004], [-hx, H, -0.004], rr * 0.5, rr * 0.5, '#1a0a0c', 6); tub(bd, [hx, 0, -0.004], [hx, H, -0.004], rr * 0.5, rr * 0.5, '#1a0a0c', 6);
    // the tube's housing tapering off the back, with vents
    var D2 = 0.36 * W / 2.3, cyb = H * 0.5, bw0 = W * 0.44, bh0 = H * 0.44, bw1 = W * 0.24, bh1 = H * 0.28, z0 = -D1, z1 = -D1 - D2, BC = '#140a0c';
    function bq(a, b, c, d, n) { bd.quad(a, b, c, d, UV1, TL('white'), litc(BC, n, 1), n, 0); }
    bq([-bw0, cyb + bh0, z0], [bw0, cyb + bh0, z0], [bw1, cyb + bh1, z1], [-bw1, cyb + bh1, z1], [0, 0.9, -0.4]); bq([bw0, cyb - bh0, z0], [-bw0, cyb - bh0, z0], [-bw1, cyb - bh1, z1], [bw1, cyb - bh1, z1], [0, -0.9, -0.4]);
    bq([bw0, cyb + bh0, z0], [bw0, cyb - bh0, z0], [bw1, cyb - bh1, z1], [bw1, cyb + bh1, z1], [0.9, 0, -0.4]); bq([-bw0, cyb - bh0, z0], [-bw0, cyb + bh0, z0], [-bw1, cyb + bh1, z1], [-bw1, cyb - bh1, z1], [-0.9, 0, -0.4]);
    bq([bw1, cyb - bh1, z1], [-bw1, cyb - bh1, z1], [-bw1, cyb + bh1, z1], [bw1, cyb + bh1, z1], [0, 0, -1]);
    for (var v = 0; v < 6; v++) { var k = (v + 1) / 7, zz = z0 + (z1 - z0) * k, ww = bw0 + (bw1 - bw0) * k, yy = cyb + bh0 + (bh1 - bh0) * k; boxC(bd, -ww * 0.6, yy - 0.004, zz - 0.012, ww * 0.6, yy + 0.008, zz + 0.012, '#050203'); }
    boxC(bd, -bw1 * 0.5, cyb - bh1 * 0.4, z1 - 0.02, bw1 * 0.5, cyb + bh1 * 0.2, z1, '#0a0506'); tub(bd, [bw1 * 0.6, cyb - bh1 * 0.6, z1], [bw1 * 0.6, cyb - bh1 * 0.6, z1 - 0.05], 0.012, 0.012, '#2a2a2e', 5); // the plate and the lead
    // feet
    [[-hx * 0.8, -D1 * 0.2], [hx * 0.8, -D1 * 0.2], [-hx * 0.8, -D1 * 0.85], [hx * 0.8, -D1 * 0.85]].forEach(function (f) { boxC(bd, f[0] - 0.05, -0.02, f[1] - 0.04, f[0] + 0.05, 0.0, f[1] + 0.04, '#0a0506'); });
    // rabbit ears on top
    var ay = H, az = -D1 * 0.55; ell(bd, 0, ay + 0.03, az, 0.12 * W / 2.3, 0.04, 0.08, '#1a0a0c', 10, 4); boxC(bd, -0.05, ay, az - 0.04, 0.05, ay + 0.02, az + 0.04, '#120608');
    [[-1, 0.55], [1, 0.4]].forEach(function (e) { var tx = e[0] * Math.sin(e[1]) * 0.75 * W / 2.3, ty = ay + 0.06 + Math.cos(e[1]) * 0.75 * W / 2.3; tub(bd, [e[0] * 0.03, ay + 0.06, az], [tx, ty, az - 0.08], 0.008, 0.005, '#8a8a90', 4); ell(bd, tx, ty, az - 0.08, 0.016, 0.016, 0.016, '#b0b0b8', 5, 3); });
    return (MESH[key] = { fr: fr.upload(), bd: bd.upload(), sc: sc.upload(), pl: pl.upload(), W: W, H: H }); }
  /* ---- a TV stand with an open shelf, the SprayStation on it ---- */
  window.TVSTAND223 = function (m, gl, x0, x1, z0, z1, h, acc) { var C = '#2a1a10', C2 = '#1e1208';
    boxC(m, x0, h - 0.06, z0, x1, h, z1, C); boxC(m, x0, 0.06, z0, x1, 0.1, z1, C); boxC(m, x0, 0, z0, x0 + 0.04, h, z1, C2); boxC(m, x0, 0, z0, x1, h, z0 + 0.05, C); boxC(m, x0, 0, z1 - 0.05, x1, h, z1, C);
    var zm = (z0 + z1) / 2; boxC(m, x0, 0.1, zm - 0.025, x1 - 0.02, h - 0.06, zm + 0.025, C);
    [[x0 + 0.05, z0 + 0.06], [x1 - 0.05, z0 + 0.06], [x0 + 0.05, z1 - 0.06], [x1 - 0.05, z1 - 0.06]].forEach(function (f) { boxC(m, f[0] - 0.03, 0, f[1] - 0.03, f[0] + 0.03, 0.06, f[1] + 0.03, '#120a06'); });
    // the SprayStation on the shelf, a pad beside it, a few cartridges on the other side
    var cx = (x0 + x1) / 2 + 0.03, cz = zm - (zm - z0) / 2; boxC(m, cx - 0.2, 0.1, cz - 0.3, cx + 0.2, 0.2, cz + 0.3, '#f1e7d0'); boxC(m, cx + 0.2, 0.13, cz - 0.24, cx + 0.205, 0.17, cz - 0.04, '#12040a'); boxC(m, cx - 0.06, 0.2, cz - 0.2, cx + 0.12, 0.215, cz + 0.2, '#c4121c');
    if (gl) boxC(gl, cx + 0.205, 0.15, cz + 0.12, cx + 0.21, 0.165, cz + 0.2, acc || '#ff2630');
    var kz = zm + (z1 - zm) / 2; for (var i = 0; i < 4; i++) boxC(m, cx - 0.12, 0.1, kz - 0.3 + i * 0.13, cx + 0.12, 0.42, kz - 0.2 + i * 0.13, ['#c4121c', '#12040a', '#ffe36a', '#4a2a6a'][i]); };
  /* ---- where the telly stands: RM.crt = { x: front, z: middle, y: bottom, w: width } (facing +x) ---- */
  window.CRTSCREEN223 = function (c) { var W = c.w, H = W * ASP, uc = (FR.l + FR.r) / 2, vc = (FR.t + FR.b) / 2; // the screen, for the channel picture in the houses
    return { x: c.x - 0.012, z: c.z - (uc - 0.5) * W, w: (FR.r - FR.l + 0.012) * W, y0: c.y + (1 - FR.b - 0.008) * H, y1: c.y + (1 - FR.t + 0.008) * H }; };
  window.CRTCAM223 = function (c) { var W = c.w, H = W * ASP, asp = (window.innerWidth || 16) / (window.innerHeight || 9), t = Math.tan(1.05 / 2), d = Math.max(H / 2 / t, W / 2 / (t * asp)), cy = c.y + H / 2;
    return [c.x + d, cy, c.z, [c.x, cy, c.z]]; };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); var I = G.interior, c = I && I.RM && I.RM.crt; if (!c || !texes()) return; var M = build(c.w), mm = MD(c.x, c.y, c.z, Math.PI / 2, 0, 0);
    R3.draw(M.bd, ATT, { m: mm }); R3.draw(M.pl, GTEX, { m: mm }); R3.draw(M.sc, STEX, { m: mm, lit: false }); R3.draw(M.fr, FTEX, { m: mm }); };
})();
