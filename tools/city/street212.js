/* ---------- update 212: street furniture, proper models (his asks: "The news stands are facing the wrong way, and the
   news stands and vending machines are in front of store fronts too much they need to be off to the side. the vending
   machines look weird, theyre flickering too much and the titles in the wrong position, it should have a logo on it,
   look branded, modern and cool. ... alot of things are just big boxes")
   - The Cum Cola machine is rebuilt: a black cabinet with red side panels and light strips, the lit Cum Cola logo across
     the top, a glass front full of cans (one picture, nothing behind it to flicker), a touch screen and card reader,
     and the pickup flap. Nothing sits on top of anything else any more, so it does not flicker.
   - The news kiosk faces the road now (its hatch faced the wall): a green kiosk with a lit NEWS & SNACKS sign on the
     roof, a striped awning over the hatch, a counter, a roller shutter, the shelves inside and magazine racks each side.
   - The newspaper box is a proper one: on a post, a window showing today's Cum City News, a coin slot and a handle.
   - Wheelie bins are bin shaped (wider at the top, lids, handles, wheels), the utility cabinets have doors, vents and
     a warning sticker, the grit bins have a humped lid.
   - Vending machines, newspaper boxes, kiosks, cabinets and map boards stand at the end of a shop front (where two
     shops meet, or at the corner) instead of in front of the windows and doors. ---- */
(function () {
  /* ---- the pictures ---- */
  HIPAINT.st212_cola = function (c) { var g = c.createLinearGradient(0, 20, 0, 44); g.addColorStop(0, '#ff2630'); g.addColorStop(0.55, '#c4121c'); g.addColorStop(1, '#7a0810'); c.fillStyle = g; c.fillRect(0, 0, 64, 64);
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(0, 22, 64, 2); c.fillStyle = '#12040a'; c.fillRect(0, 41, 64, 2);
    c.fillStyle = '#f1e7d0'; c.beginPath(); c.moveTo(9, 24.5); c.quadraticCurveTo(14, 31, 13, 34); c.quadraticCurveTo(12, 38.5, 9, 38.5); c.quadraticCurveTo(6, 38.5, 5, 34); c.quadraticCurveTo(4, 31, 9, 24.5); c.fill();
    c.fillStyle = '#12040a'; c.fillRect(7, 33, 1.2, 1.4); c.fillRect(9.8, 33, 1.2, 1.4);
    c.save(); c.translate(38.5, 33.5); c.transform(1, 0, -0.18, 1, 0, 0); c.font = 'bold 10.5px Georgia, "Times New Roman", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 2.2; c.strokeStyle = '#5a0a10'; c.strokeText('Cum Cola', 0, 0, 40); c.fillStyle = '#ffffff'; c.fillText('Cum Cola', 0, 0, 40); c.restore();
    c.strokeStyle = '#f1e7d0'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(20, 38.6); c.quadraticCurveTo(38, 41.5, 58, 37.4); c.stroke(); };
  HIPAINT.st212_cans = function (c) { c.fillStyle = '#0a0a10'; c.fillRect(0, 0, 64, 64); var g = c.createLinearGradient(13, 0, 51, 0); g.addColorStop(0, '#1a2030'); g.addColorStop(0.5, '#2a3448'); g.addColorStop(1, '#1a2030'); c.fillStyle = g; c.fillRect(13, 0, 38, 64);
    var COL = [['#c4121c', '#f1e7d0'], ['#12040a', '#ff2630'], ['#f1e7d0', '#c4121c'], ['#ffd040', '#12040a'], ['#4adfff', '#12040a']];
    for (var r = 0; r < 5; r++) { var y = 3 + r * 12; c.fillStyle = '#8a8e96'; c.fillRect(13, y + 10, 38, 1.2); for (var q = 0; q < 6; q++) { var k = COL[(r + (q > 2 ? 1 : 0)) % COL.length], x = 14.5 + q * 6;
      c.fillStyle = k[0]; c.fillRect(x, y + 1.5, 4.4, 8.5); c.fillStyle = k[1]; c.fillRect(x, y + 4.5, 4.4, 2); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(x + 0.6, y + 1.5, 0.8, 8.5); c.fillStyle = '#c8ccd0'; c.fillRect(x + 0.4, y + 1, 3.6, 0.8); }
      c.fillStyle = '#ffe36a'; c.fillRect(15, y + 11, 6, 0.9); c.fillRect(33, y + 11, 6, 0.9); }
    var s = c.createLinearGradient(13, 0, 40, 64); s.addColorStop(0, 'rgba(255,255,255,0.16)'); s.addColorStop(0.4, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(255,255,255,0.05)'); c.fillStyle = s; c.fillRect(13, 0, 38, 64); };
  HIPAINT.st212_screen = function (c) { c.fillStyle = '#06121e'; c.fillRect(0, 0, 64, 64); var g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#0e4a7a'); g.addColorStop(1, '#06223a'); c.fillStyle = g; c.fillRect(4, 4, 56, 56);
    c.fillStyle = '#f1e7d0'; c.font = 'bold 9px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText('TAP TO PAY', 32, 20); c.fillStyle = '#c4121c'; c.fillRect(14, 28, 36, 12); c.fillStyle = '#ffffff'; c.font = 'bold 8px "Archivo Narrow", sans-serif'; c.fillText('$3  ICE COLD', 32, 37); c.fillStyle = '#4adfff'; c.fillRect(20, 46, 24, 2); c.fillRect(24, 51, 16, 2); };
  HIPAINT.st212_news = function (c) { c.fillStyle = '#ece6d8'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#12040a'; c.fillRect(3, 3, 58, 11); c.fillStyle = '#f1e7d0'; c.font = 'bold 6.5px Georgia, serif'; c.textAlign = 'center'; c.fillText('CUM CITY NEWS', 32, 11, 56);
    c.fillStyle = '#c4121c'; c.font = 'bold 7.5px "Archivo Narrow", sans-serif'; c.fillText('MAYOR IN PANTS', 32, 23, 56); c.fillStyle = '#12040a'; c.font = 'bold 6px "Archivo Narrow", sans-serif'; c.fillText('AT 3AM SHOCK', 32, 30.5);
    c.fillStyle = '#5a4a4e'; c.fillRect(5, 35, 26, 22); c.fillStyle = '#f1e7d0'; c.beginPath(); c.moveTo(18, 38); c.quadraticCurveTo(24, 45, 23, 49); c.quadraticCurveTo(22, 54, 18, 54); c.quadraticCurveTo(14, 54, 13, 49); c.quadraticCurveTo(12, 45, 18, 38); c.fill();
    c.fillStyle = '#8a8288'; for (var i = 0; i < 9; i++) c.fillRect(34, 36 + i * 2.4, i % 3 === 2 ? 18 : 25, 1); c.fillStyle = '#12040a'; c.fillRect(3, 59, 58, 1.2); };
  HIPAINT.st212_kiosk = function (c) { c.fillStyle = '#12040a'; c.fillRect(0, 0, 64, 64); var g = c.createLinearGradient(0, 23, 0, 41); g.addColorStop(0, '#2e6a3a'); g.addColorStop(1, '#173a20'); c.fillStyle = g; c.fillRect(0, 23, 64, 18);
    c.fillStyle = '#ffe36a'; c.fillRect(0, 23, 64, 1.2); c.fillRect(0, 39.8, 64, 1.2); c.fillStyle = '#f1e7d0'; c.font = 'bold 9px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NEWS & SNACKS', 32, 32.5, 60); };
  HIPAINT.st212_kin = function (c) { c.fillStyle = '#1a1210'; c.fillRect(0, 0, 64, 64); var CO = ['#c4121c', '#ffe36a', '#f1e7d0', '#4adfff', '#ff7ab0', '#7aff6a', '#ff8a30'];
    for (var r = 0; r < 4; r++) { var y = 4 + r * 15; c.fillStyle = '#5a3a20'; c.fillRect(0, y + 12, 64, 2); for (var q = 0; q < 12; q++) { c.fillStyle = CO[(q * 3 + r) % CO.length]; var w = 3 + (q % 3), h = 6 + ((q + r) % 4) * 1.5; c.fillRect(2 + q * 5.2, y + 12 - h, w, h); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(2 + q * 5.2, y + 12 - h, w, 1); } }
    var l = c.createRadialGradient(32, 10, 2, 32, 30, 50); l.addColorStop(0, 'rgba(255,230,170,0.25)'); l.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = l; c.fillRect(0, 0, 64, 64); };
  HIPAINT.st212_awn = function (c) { for (var x = 0; x < 64; x += 8) { c.fillStyle = '#c4121c'; c.fillRect(x, 0, 4, 64); c.fillStyle = '#f1e7d0'; c.fillRect(x + 4, 0, 4, 64); } c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(0, 56, 64, 8); };
  HIPAINT.st212_mags = function (c) { c.fillStyle = '#2a2a2e'; c.fillRect(0, 0, 64, 64); var CO = ['#c4121c', '#f1e7d0', '#12040a', '#ff7ab0', '#ffe36a', '#4adfff'];
    for (var r = 0; r < 3; r++) for (var q = 0; q < 2; q++) { var x = 3 + q * 31, y = 2 + r * 21; c.fillStyle = CO[(r * 2 + q) % CO.length]; c.fillRect(x, y, 27, 19); c.fillStyle = CO[(r * 2 + q + 2) % CO.length]; c.fillRect(x + 2, y + 2, 23, 4); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x + 4, y + 8, 12, 9); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x + 18, y + 9, 7, 1); c.fillRect(x + 18, y + 12, 6, 1); } };
  HIPAINT.st212_warn = function (c) { c.fillStyle = '#ffd040'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#12040a'; c.beginPath(); c.moveTo(32, 8); c.lineTo(58, 54); c.lineTo(6, 54); c.closePath(); c.fill(); c.fillStyle = '#ffd040'; c.beginPath(); c.moveTo(32, 18); c.lineTo(50, 49); c.lineTo(14, 49); c.closePath(); c.fill(); c.fillStyle = '#12040a'; c.beginPath(); c.moveTo(34, 24); c.lineTo(27, 37); c.lineTo(32, 37); c.lineTo(29, 46); c.lineTo(37, 33); c.lineTo(32, 33); c.closePath(); c.fill(); };
  function band(y0, y1, x0, x1) { x0 = x0 || 0; x1 = x1 || 64; return [x0 / 64, y1 / 64, x1 / 64, y1 / 64, x1 / 64, y0 / 64, x0 / 64, y0 / 64]; }
  var NEW = { vend: 1, news: 1, kiosk: 1, wbins: 1, cabinet: 1, grit: 1 };
  /* a box that is wider at the top (bins): local half sizes at the bottom and top */
  function taper(m, Lp, a, b0, d0, b1, d1, y0, y1, hex) { var P = function (lx, y, lz) { var p = Lp(lx, lz); return [p[0], y, p[1]]; }, T = TL('white'), c = Math.cos(a), s = Math.sin(a);
    function face(p0, p1, p2, p3, nl) { var n = [nl[0] * c + nl[2] * s, nl[1], -nl[0] * s + nl[2] * c]; m.quad(p0, p1, p2, p3, UV1, T, litc(hex, n), n); }
    var sl = (d1 - d0) / (y1 - y0), sw = (b1 - b0) / (y1 - y0);
    face(P(-b0, y0, d0), P(b0, y0, d0), P(b1, y1, d1), P(-b1, y1, d1), [0, -sl, 1]); face(P(b0, y0, -d0), P(-b0, y0, -d0), P(-b1, y1, -d1), P(b1, y1, -d1), [0, -sl, -1]);
    face(P(b0, y0, d0), P(b0, y0, -d0), P(b1, y1, -d1), P(b1, y1, d1), [1, -sw, 0]); face(P(-b0, y0, -d0), P(-b0, y0, d0), P(-b1, y1, d1), P(-b1, y1, -d1), [-1, -sw, 0]); }
  var sd = sfDraw; sfDraw = function (m, kind, x, y, z, a, g) { if (!NEW[kind]) return sd.apply(this, arguments); var c = Math.cos(a), s = Math.sin(a), G = g || m; function L(lx, lz) { return [x + lx * c + lz * s, z - lx * s + lz * c]; }
    function B(mm, lx, lz, hw, hd, y0, y1, hex, t) { var p = L(lx, lz); boxR(mm, p[0], p[1], a, hw, hd, y + y0, y + y1, hex, t); }
    function F(mm, lx0, lx1, y0, y1, lz, tile, k, uv) { var p = L((lx0 + lx1) / 2, lz); standQ(mm, p[0], p[1], a, lx1 - lx0, y + y0, y + y1, TL(tile), k || 1.15, 0, uv); }
    if (kind === 'vend') {
      B(m, 0, 0, 0.47, 0.39, 0, 0.06, '#0a0a0c'); B(m, 0, 0, 0.48, 0.4, 0.06, 1.98, '#141418'); B(m, 0, 0, 0.5, 0.42, 1.98, 2.05, '#c4121c'); B(m, 0, 0, 0.47, 0.39, 2.05, 2.07, '#12040a');
      [-1, 1].forEach(function (sg) { B(m, sg * 0.486, 0, 0.006, 0.38, 0.1, 1.94, '#c4121c'); B(G, sg * 0.494, 0.37, 0.004, 0.012, 0.12, 1.92, '#ff2630'); });
      F(G, -0.45, 0.45, 1.6, 1.94, 0.406, 'st212_cola', 1.5, band(21, 44)); // the lit logo
      F(G, -0.4, 0.2, 0.52, 1.52, 0.406, 'st212_cans', 1.35, band(0, 64, 13, 51)); // the glass front full of cans
      B(m, -0.1, 0.415, 0.33, 0.015, 1.52, 1.56, '#3a3a42'); B(m, -0.1, 0.415, 0.33, 0.015, 0.48, 0.52, '#3a3a42'); B(m, -0.415, 0.415, 0.015, 0.015, 0.48, 1.56, '#3a3a42'); B(m, 0.215, 0.415, 0.015, 0.015, 0.48, 1.56, '#3a3a42');
      B(m, 0.34, 0.403, 0.11, 0.003, 0.48, 1.56, '#08080a'); F(G, 0.25, 0.43, 1.18, 1.46, 0.408, 'st212_screen', 1.3); B(m, 0.34, 0.42, 0.05, 0.016, 0.92, 1.04, '#2a2a30'); B(G, 0.34, 0.437, 0.02, 0.002, 1.0, 1.02, '#7aff6a');
      B(m, 0.34, 0.42, 0.03, 0.012, 0.74, 0.8, '#8a8e96'); B(m, -0.1, 0.403, 0.3, 0.003, 0.14, 0.4, '#040405'); B(m, -0.1, 0.418, 0.28, 0.012, 0.17, 0.37, '#1e1e24'); B(m, -0.1, 0.432, 0.12, 0.004, 0.33, 0.35, '#8a8e96');
      if (window.vendSpot207) vendSpot207(L(0, 0.95), a); return; }
    if (kind === 'news') {
      var p0 = L(0, 0); tub(m, [p0[0], y, p0[1]], [p0[0], y + 0.02, p0[1]], 0.2, 0.2, '#2a2a2e', 8, { cap: 1 }); tub(m, [p0[0], y, p0[1]], [p0[0], y + 0.32, p0[1]], 0.045, 0.045, '#3a3a40', 8);
      B(m, 0, 0, 0.27, 0.22, 0.32, 1.02, '#c4121c'); B(m, 0, -0.02, 0.28, 0.24, 1.02, 1.06, '#8a0a12'); B(m, 0, 0.226, 0.23, 0.006, 0.44, 0.94, '#12040a');
      F(m, -0.21, 0.21, 0.46, 0.92, 0.234, 'st212_news', 1.2); B(m, 0, 0.245, 0.09, 0.012, 0.4, 0.425, '#c8ccd0'); B(m, 0.18, 0.226, 0.05, 0.012, 0.96, 1.0, '#2a2a2e'); B(m, 0.18, 0.24, 0.02, 0.003, 0.975, 0.985, '#8a8e96'); return; }
    if (kind === 'kiosk') {
      B(m, 0, 0, 0.86, 0.66, 0, 0.12, '#0e1a12'); B(m, 0, 0, 0.84, 0.64, 0.12, 2.3, '#1e4a2a'); [-0.84, 0.84].forEach(function (sx) { B(m, sx, 0.64, 0.03, 0.03, 0.12, 2.3, '#12301a'); B(m, sx, -0.64, 0.03, 0.03, 0.12, 2.3, '#12301a'); });
      for (var k = -2; k <= 2; k++) { B(m, 0.86, k * 0.25, 0.012, 0.01, 0.2, 2.2, '#163a20'); B(m, -0.86, k * 0.25, 0.012, 0.01, 0.2, 2.2, '#163a20'); }
      B(m, 0, 0.642, 0.62, 0.004, 0.94, 1.86, '#06060a'); F(G, -0.6, 0.6, 0.98, 1.84, 0.648, 'st212_kin', 1.25); // the hatch and the shelves
      B(m, 0, 0.75, 0.68, 0.12, 0.9, 0.96, '#c8ccd0'); B(m, 0, 0.66, 0.66, 0.035, 1.86, 2.02, '#8a8e96'); for (var sh = 0; sh < 4; sh++) B(m, 0, 0.697, 0.66, 0.003, 1.88 + sh * 0.035, 1.89 + sh * 0.035, '#5a5e66');
      var aw = L(0, 0.66), aw2 = L(0, 1.18), wx = c * 0.82, wz = -s * 0.82, nA = [s * 0.4, 0.92, c * 0.4], T = TL('st212_awn');
      m.quad([aw2[0] - wx, y + 1.98, aw2[1] - wz], [aw2[0] + wx, y + 1.98, aw2[1] + wz], [aw[0] + wx, y + 2.24, aw[1] + wz], [aw[0] - wx, y + 2.24, aw[1] - wz], UV1, T, lit(nA, 1.2), nA);
      m.quad([aw[0] - wx, y + 2.24, aw[1] - wz], [aw[0] + wx, y + 2.24, aw[1] + wz], [aw2[0] + wx, y + 1.98, aw2[1] + wz], [aw2[0] - wx, y + 1.98, aw2[1] - wz], UV1, T, lit([0, -1, 0], 0.7), [0, -1, 0]);
      B(m, 0, 1.18, 0.82, 0.01, 1.84, 1.98, '#c4121c');
      B(m, 0, 0, 0.92, 0.72, 2.3, 2.4, '#0e1a12'); B(m, 0, 0.05, 0.82, 0.07, 2.4, 2.82, '#12040a'); F(G, -0.8, 0.8, 2.43, 2.8, 0.123, 'st212_kiosk', 1.5, band(22, 42));
      [-1, 1].forEach(function (sx) { B(m, sx * 0.76, 0.76, 0.1, 0.07, 0.15, 0.95, '#2a2a2e'); F(m, sx * 0.76 - 0.09, sx * 0.76 + 0.09, 0.2, 0.92, 0.832, 'st212_mags', 1.15); });
      return; }
    if (kind === 'wbins') { [-0.68, 0, 0.68].forEach(function (k, i) { var col = ['#2a6a2a', '#2a4a8a', '#2a2a2e'][i], lid = ['#1e5020', '#1e3a70', '#18181c'][i], Lp = function (lx, lz) { return L(k + lx, lz); };
        taper(m, Lp, a, 0.25, 0.29, 0.29, 0.34, y + 0.05, y + 0.95, col); B(m, k, 0, 0.255, 0.295, 0.0, 0.06, '#18181c');
        B(m, k, 0.01, 0.31, 0.37, 0.95, 1.0, lid); B(m, k, 0.37, 0.25, 0.012, 0.9, 0.99, lid); B(m, k, -0.36, 0.3, 0.02, 0.92, 0.97, '#12040a');
        var h0 = L(k - 0.2, -0.39), h1 = L(k + 0.2, -0.39); tub(m, [h0[0], y + 0.9, h0[1]], [h1[0], y + 0.9, h1[1]], 0.02, 0.02, '#12040a', 5);
        [-1, 1].forEach(function (sg) { var w = L(k + sg * 0.27, -0.27), w2 = L(k + sg * 0.32, -0.27); tub(m, [w[0], y + 0.1, w[1]], [w2[0], y + 0.1, w2[1]], 0.1, 0.1, '#0a0a0c', 10, { cap: 1, cap0: 1 }); });
        for (var r = 0; r < 2; r++) B(m, k, 0.0, 0.282, 0.322, 0.62 + r * 0.16, 0.64 + r * 0.16, lid); }); return; }
    if (kind === 'cabinet') {
      B(m, 0, 0, 0.47, 0.22, 0, 0.08, '#2a3a2a'); B(m, 0, 0, 0.45, 0.2, 0.08, 1.22, '#4a5a4a'); B(m, 0, -0.01, 0.48, 0.23, 1.22, 1.27, '#3a4a3a'); B(m, 0, -0.01, 0.46, 0.21, 1.27, 1.29, '#2a3a2a');
      B(m, 0, 0.203, 0.004, 0.004, 0.12, 1.18, '#1a221a'); [-0.06, 0.06].forEach(function (hx) { B(m, hx, 0.212, 0.012, 0.012, 0.62, 0.76, '#c8ccd0'); });
      for (var v = 0; v < 5; v++) { B(m, -0.24, 0.203, 0.14, 0.006, 0.95 + v * 0.04, 0.965 + v * 0.04, '#2a3a2a'); B(m, 0.24, 0.203, 0.14, 0.006, 0.95 + v * 0.04, 0.965 + v * 0.04, '#2a3a2a'); }
      F(m, 0.18, 0.32, 0.5, 0.64, 0.207, 'st212_warn', 1.15); return; }
    if (kind === 'grit') {
      taper(m, L, a, 0.42, 0.28, 0.46, 0.31, y, y + 0.6, '#e0b020'); B(m, 0, 0, 0.48, 0.33, 0.6, 0.64, '#c8961a');
      var e0 = L(-0.47, -0.02), e1 = L(0.47, -0.02); tub(m, [e0[0], y + 0.62, e0[1]], [e1[0], y + 0.62, e1[1]], 0.3, 0.3, '#d0a018', 12, { cap: 1, cap0: 1 });
      B(m, 0, 0.0, 0.43, 0.29, 0.0, 0.62, '#e0b020'); B(m, 0, 0.32, 0.18, 0.01, 0.3, 0.42, '#12040a'); return; }
  };
})();
