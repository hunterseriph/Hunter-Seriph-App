/* ---- update 200, Cream Customs (his asks: "when upgrading cars we need a cutscene where you drive in to the garage, and
   then when upgrading the cars you should be able to see the car and the changes being made, the underglow needs to be
   an actual light not the square panel youve done, and there needs to be more to upgrade like custom license plates,
   decals, and nos boosters. so we will need a button for nos and better boosters with have faster regen and a bigger
   bar ... give it all a good unique and easy to use UI"):
   - Pull in and the car drives itself into the workshop (the camera watching from the forecourt), the screen goes black
     and you are inside: the car on a turntable in the middle of the bay, lit by the strip lights, tool chests, a lift,
     tyres and the Cream Customs sign round it.
   - The menu is a panel down the side (along the bottom on a phone held upright) so the car stays in view. Whatever you
     move onto is shown on the car straight away (paint, decals, plates, underglow, spoiler), with the car's numbers as
     bars at the top of the panel: what changes shows green or red. Buying still asks first. Turn the view with the right
     stick, by dragging, or let it turn by itself.
   - New: LICENCE PLATES (your own text, or one of the ready ones, in four plate styles), DECALS (racing stripes,
     flames, a Cumhead, chequers, tribal, a 69 roundel, drips; in any of six colours) and NOS (three kits: each holds more
     and refills faster).
   - NOS: hold N, L3 (press the left stick in) or the NOS button on screen. Flames from the exhaust, a big push and a
     higher top speed while it lasts; the blue bar under the speed shows what is left and fills back up on its own.
   - The underglow is a real light now: it lights the road, the kerb and anything near the car in its colour, with thin
     glowing tubes along the sills instead of the flat panel.
   - When you are done the car drives back out onto the forecourt. ---- */
(function () {
  CUSTS.nos = [['None', 0], ['Street NOS', 3000], ['Sport NOS', 6500], ['Race NOS', 12000]];
  var NOSCAP = [0, 3, 5, 8], NOSREGEN = [0, 0.12, 0.2, 0.34];
  var DECALS = [['None', 0], ['Racing Stripes', 900], ['Flames', 1200], ['Cumhead', 1500], ['Chequers', 900], ['Tribal', 1100], ['69 Roundel', 800], ['Drips', 1000]];
  var DECOL = [['Cream', '#f1e7d0'], ['Blood Red', '#c4121c'], ['Gold', '#ffe36a'], ['Midnight', '#12040a'], ['Pill Pink', '#ff7ab0'], ['Toxic Green', '#5aff6a']];
  var PLATES = ['CUMHEAD', 'LOAD 69', 'SPUNK 1', 'H SERIPH', 'CUM CITY', 'BIG LOAD', 'SPOOGER', 'CREAM 1', 'JIZZ', 'LABOOZIE'];
  var PSTY = [['Classic', '#f4f0e0', '#12040a'], ['Cream', '#e8dcc0', '#c4121c'], ['Night', '#12040a', '#ffe36a'], ['Blood', '#c4121c', '#f1e7d0']];
  /* ------------- decal paint (white on clear, tinted per colour by the vertex colour) ------------- */
  function dp(name, f) { HIPAINT['dc200_' + name] = function (c, r) { c.clearRect(0, 0, 64, 64); c.fillStyle = '#ffffff'; c.strokeStyle = '#ffffff'; f(c, r); }; }
  dp(1, function (c) { c.fillRect(0, 18, 64, 10); c.fillRect(0, 36, 64, 10); });
  dp(2, function (c) { c.beginPath(); c.moveTo(0, 64); c.lineTo(0, 20); for (var k = 0; k < 6; k++) { var x = 6 + k * 10; c.quadraticCurveTo(x, 40, x + 2, 6 + (k % 2) * 10); c.quadraticCurveTo(x + 6, 34, x + 10, 30); } c.lineTo(64, 64); c.fill(); });
  dp(3, function (c) { c.beginPath(); c.moveTo(32, 4); c.quadraticCurveTo(52, 34, 46, 46); c.quadraticCurveTo(32, 64, 18, 46); c.quadraticCurveTo(12, 34, 32, 4); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.ellipse(26, 40, 3.5, 5, 0, 0, 6.283); c.ellipse(38, 40, 3.5, 5, 0, 0, 6.283); c.fill(); c.lineWidth = 2.4; c.beginPath(); c.arc(32, 46, 7, 0.3, 2.84); c.stroke(); c.globalCompositeOperation = 'source-over'; });
  dp(4, function (c) { for (var y = 0; y < 3; y++) for (var x = 0; x < 8; x++) if ((x + y) % 2 === 0) c.fillRect(x * 8, 20 + y * 8, 8, 8); });
  dp(5, function (c) { c.lineWidth = 5; c.lineCap = 'round'; for (var k = 0; k < 3; k++) { c.beginPath(); c.moveTo(4 + k * 18, 52); c.quadraticCurveTo(16 + k * 18, 20, 30 + k * 18, 34); c.quadraticCurveTo(36 + k * 18, 40, 30 + k * 18, 12); c.stroke(); } });
  dp(6, function (c) { c.beginPath(); c.arc(32, 32, 26, 0, 6.283); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(32, 32, 21, 0, 6.283); c.fill(); c.globalCompositeOperation = 'source-over'; c.font = 'bold 28px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('69', 32, 34); });
  dp(7, function (c, r) { c.fillRect(0, 0, 64, 12); for (var k = 0; k < 9; k++) { var x = 3 + k * 7 + r() * 3, L = 14 + r() * 36; c.fillRect(x - 2, 10, 4, L); c.beginPath(); c.arc(x, 10 + L, 3.4, 0, 6.283); c.fill(); } });
  /* ------------- the meshes on the car ------------- */
  var DM = {}, PT = {};
  function decalMesh(type, d, hex) { var key = type + ':' + d + ':' + hex; if (DM[key]) return DM[key]; var t = VT[type], lo = LOFT[t.body] || { low: 0.38, belt: 0.95 }, m = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2 + 0.012, T = TL('dc200_' + d), col = rgb01(hex).map(function (q) { return q * 0.5; });
    var y0 = lo.low + 0.14, y1 = lo.belt - 0.06, z0 = -L * 0.62, z1 = L * 0.62;
    if (d === 3 || d === 6) { var zc = 0, hh = Math.min(0.5, y1 - y0); z0 = zc - hh * 0.6; z1 = zc + hh * 0.6; }
    [-1, 1].forEach(function (s) { var x = s * Wd; if (s > 0) m.quad([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], [0, 1, 1, 1, 1, 0, 0, 0], T, col, [1, 0, 0]); else m.quad([x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1], [0, 1, 1, 1, 1, 0, 0, 0], T, col, [-1, 0, 0]); });
    if (d === 1 || d === 4) { var yb = (lo.belt || 0.95) + 0.012, w = 0.5; m.quad([-w / 2, yb, L * 0.4], [w / 2, yb, L * 0.4], [w / 2, yb, L * 0.98], [-w / 2, yb, L * 0.98], [0, 1, 1, 1, 1, 0, 0, 0], d === 1 ? TL('dc200_1') : T, col, [0, 1, 0]); }
    return (DM[key] = m.upload()); }
  function plateTex(txt, st) { var key = txt + '|' + st; if (PT[key]) return PT[key]; var c = document.createElement('canvas'); c.width = 256; c.height = 64; var g = c.getContext('2d'), S = PSTY[st] || PSTY[0];
    g.fillStyle = '#12040a'; g.fillRect(0, 0, 256, 64); g.fillStyle = S[1]; g.fillRect(3, 3, 250, 58); g.fillStyle = S[2]; g.font = 'bold 44px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var tw = g.measureText(txt).width, k = Math.min(1, 226 / tw); g.save(); g.translate(128, 34); g.scale(k, 1); g.fillText(txt, 0, 0); g.restore();
    g.fillStyle = S[2]; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.fillText('CUM CITY', 128, 9); var pm = new R3.Mesh(); pm.quad([-0.26, 0, 0], [0.26, 0, 0], [0.26, 0.13, 0], [-0.26, 0.13, 0], [0, 1, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1], [0.55, 0.55, 0.55], [0, 0, 1]);
    return (PT[key] = { tex: R3.texture(c, false), m: pm.upload() }); }
  var TUBE = {};
  neonMesh = function (type, hex) { var key = type + ':' + hex; if (TUBE[key]) return TUBE[key]; var t = VT[type], m = new R3.Mesh(), L = t.len / 2 - 0.3, Wd = t.wid / 2 - 0.08;
    [-1, 1].forEach(function (s) { tub(m, [s * Wd, 0.2, -L], [s * Wd, 0.2, L], 0.035, 0.035, hex, 6, { cap: 1, cap0: 1 }); }); tub(m, [-Wd + 0.2, 0.2, L + 0.15], [Wd - 0.2, 0.2, L + 0.15], 0.03, 0.03, hex, 6); tub(m, [-Wd + 0.2, 0.2, -L - 0.15], [Wd - 0.2, 0.2, -L - 0.15], 0.03, 0.03, hex, 6);
    return (TUBE[key] = m.upload()); };
  var FLM = null; function flameMesh() { if (FLM) return FLM; var m = new R3.Mesh(); tub(m, [0, 0, 0], [0, 0, -1], 0.13, 0.0, '#4adfff', 8, { cap0: 1 }); tub(m, [0, 0, 0], [0, 0, -0.55], 0.08, 0.0, '#f1f8ff', 8, { cap0: 1 }); return (FLM = m.upload()); }
  var dv = drawVeh; drawVeh = function (v) { dv(v); var c = v.cust; if (v.dead || v.t.cls === 'plane' || v.t.cls === 'heli' || v.t.cls === 'boat') return; if ((v.x - CAM.x) * (v.x - CAM.x) + (v.z - CAM.z) * (v.z - CAM.z) > 80 * 80) return;
    var M2 = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll), t = v.t, L = t.len / 2;
    if (c && c.decal && v.t.cls === 'car') R3.draw(decalMesh(v.type, c.decal, DECOL[c.dcol || 0][1]), ATT, { m: M2, tint: [0.82, 0.82, 0.82], offset: 2 });
    if (c && c.plate && v.t.cls === 'car') { var P1 = plateTex(c.plate, c.pst || 0), lo = LOFT[t.body] || { low: 0.38 }, py = lo.low + 0.06; R3.draw(P1.m, P1.tex, { m: MM(M2, MD(0, py, L + 0.03, 0, 0, 0)), tint: [0.85, 0.85, 0.85] }); R3.draw(P1.m, P1.tex, { m: MM(M2, MD(0, py, -L - 0.03, Math.PI, 0, 0)), tint: [0.85, 0.85, 0.85] }); }
    if (v.nosOn) { var fl = 0.8 + Math.random() * 0.5; [-0.32, 0.32].forEach(function (x) { R3.draw(flameMesh(), ATT, { m: MM(M2, MD(x, 0.32, -L - 0.05, 0, 0, 0, fl)), lit: false, add: 1, alpha: 0.9 }); }); } };
  /* ------------- the underglow is a light ------------- */
  var dw = drawWorld; drawWorld = function (look) { var add = [], dl = look && look.dl !== undefined ? look.dl : 0.5; G.dynLights = G.dynLights || [];
    var list = VEH.filter(function (v) { return v.cust && v.cust.neon && !v.dead && CUSTS.neon[v.cust.neon] && CUSTS.neon[v.cust.neon][2] && dist2(v.x, v.z, CAM.x, CAM.z) < 60 * 60; }).slice(0, 3);
    if (BAY && BAY.on && BAY.prev && BAY.prev.neon && CUSTS.neon[BAY.prev.neon][2]) list = [{ x: BAY.x, y: BAY.y, z: BAY.z, cust: BAY.prev }];
    list.forEach(function (v) { var c = rgb01(CUSTS.neon[v.cust.neon][2]), Lt = { x: v.x, y: v.y + 0.18, z: v.z, r: 5.5, c: c, k: BAY && BAY.on ? 2.2 : 0.6 + (1 - clamp(dl, 0, 1)) * 2.0 }; add.push(Lt); G.dynLights.push(Lt); });
    if (BAY && BAY.on) BAY.lights.forEach(function (Lt) { add.push(Lt); G.dynLights.push(Lt); });
    try { return dw.apply(this, arguments); } finally { G.dynLights = G.dynLights.filter(function (L) { return add.indexOf(L) < 0; }); } };
  /* ------------- NOS ------------- */
  var NOSKEY = false; window.addEventListener('keydown', function (e) { if (e.code === 'KeyN') NOSKEY = true; }); window.addEventListener('keyup', function (e) { if (e.code === 'KeyN') NOSKEY = false; });
  var NOSTOUCH = 0; function nosBtn() { var b = document.getElementById('hsNos'); if (b) return b; b = document.createElement('div'); b.id = 'hsNos';
    b.style.cssText = 'position:fixed;z-index:40;width:62px;height:62px;border-radius:50%;display:none;align-items:center;justify-content:center;background:rgba(10,20,30,0.85);border:2px solid #4adfff;color:#cff4ff;font:10px "Press Start 2P",monospace;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 0 12px rgba(74,223,255,.45)';
    b.textContent = 'NOS'; document.body.appendChild(b); b.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); NOSTOUCH = 1; b.style.background = 'rgba(74,223,255,0.6)'; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { b.addEventListener(k, function () { NOSTOUCH = 0; b.style.background = 'rgba(10,20,30,0.85)'; }); }); return b; }
  var hb = hornBtnShow; hornBtnShow = function () { hb.apply(this, arguments); var v = P && P.veh, want = TOUCHUI() && G.mode === 'play' && P && P.state === 'car' && v && v.cust && v.cust.nos && !document.documentElement.classList.contains('hs-menu') && !G.cut;
    var b = document.getElementById('hsNos'); if (!want) { if (b) b.style.display = 'none'; NOSTOUCH = 0; return; } b = nosBtn(); var A = document.getElementById('acts'); if (!A) return; var r = A.getBoundingClientRect(); b.style.left = Math.round(r.left + 74) + 'px'; b.style.top = Math.max(8, Math.round(r.top - 70)) + 'px'; b.style.display = 'flex'; };
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { var me = P && v === P.veh, c = v.cust, lvl = c && c.nos || 0;
    if (!lvl || (v.t.cls !== 'car' && v.t.cls !== 'bike')) { v.nosOn = 0; return sv.apply(this, arguments); }
    if (v.nos === undefined) v.nos = NOSCAP[lvl]; var want = me && (NOSKEY || NOSTOUCH || gpHeld(10)) && !v.dead && v.nos > 0.05 && inp && inp.thr > 0.1;
    if (want) { v.nos = Math.max(0, v.nos - dt); v.nosOn = 1; if (v.t === VT[v.type]) { var t2 = {}; for (var k in v.t) t2[k] = v.t[k]; v.t = t2; } var t = v.t, top = t.top, acc = t.acc; t.top = top * 1.45; t.acc = acc * 2.3; try { return sv.apply(this, arguments); } finally { t.top = top; t.acc = acc; CAM.shake = Math.max(CAM.shake || 0, 0.12); } }
    v.nosOn = 0; v.nos = Math.min(NOSCAP[lvl], v.nos + NOSREGEN[lvl] * dt); return sv.apply(this, arguments); };
  var dh = drawHud; drawHud = function () { if (BAY) return; dh.apply(this, arguments); var v = P && P.state === 'car' && P.veh; if (!v || !v.cust || !v.cust.nos || G.mode !== 'play' || G.interior) return; var ctx = KIT.ctx, Wd = KIT.W, Hd = KIT.H, rr = Hd > Wd ? 34 : 30, sx0 = 8 + rr + 5 + rr + 10, py0 = Hd - 40, cap = NOSCAP[v.cust.nos], k = clamp((v.nos === undefined ? cap : v.nos) / cap, 0, 1), w = 40 + cap * 7;
    ctx.fillStyle = 'rgba(7,4,5,0.7)'; ctx.fillRect(sx0 - 4, py0 - 13, w + 26, 10); tx('NOS', sx0, py0 - 12, { col: '#4adfff', size: 5 }); ctx.fillStyle = 'rgba(74,223,255,0.18)'; ctx.fillRect(sx0 + 18, py0 - 10, w, 4); ctx.fillStyle = v.nosOn ? (Math.floor(G.t * 12) % 2 ? '#ffffff' : '#4adfff') : '#4adfff'; ctx.fillRect(sx0 + 18, py0 - 10, w * k, 4); };
  /* ------------- the workshop ------------- */
  var BAY = null, BAYM = null;
  function bayMesh() { if (BAYM) return BAYM; var m = new R3.Mesh(), g = new R3.Mesh(), W = 9, D = 7, H = 5;
    boxT(m, -W, -0.3, -D, W, 0, D, { wall: 'concrete', top: 'concrete', u: 4, v: 4 }); m.quad([-W, H, -D], [W, H, -D], [W, H, D], [-W, H, D], UV1, TL('metal'), [0.25, 0.25, 0.27], [0, -1, 0]);
    [[-W, -D, W, -D, [0, 0, 1]], [W, -D, W, D, [-1, 0, 0]], [W, D, -W, D, [0, 0, -1]], [-W, D, -W, -D, [1, 0, 0]]].forEach(function (q) { m.quad([q[0], 0, q[1]], [q[2], 0, q[3]], [q[2], H, q[3]], [q[0], H, q[1]], uvR(Math.hypot(q[2] - q[0], q[3] - q[1]) / 3, H / 3), TL('w_shed'), [0.42, 0.4, 0.4], q[4]); m.quad([q[0], 0, q[1]], [q[2], 0, q[3]], [q[2], 1.1, q[3]], [q[0], 1.1, q[1]], UV1, TL('white'), litc('#c4121c', q[4]), q[4]); });
    tub(m, [0, 0, 0], [0, 0.08, 0], 3.1, 3.1, '#3a3a40', 24, { cap: 1 }); tub(g, [0, 0.081, 0], [0, 0.09, 0], 3.12, 3.05, '#ffe36a', 24); // the turntable
    for (var k = -2; k <= 2; k++) { m.quad([k * 3 - 0.06, 0.01, -D + 0.6], [k * 3 + 0.06, 0.01, -D + 0.6], [k * 3 + 0.06, 0.01, -3.6], [k * 3 - 0.06, 0.01, -3.6], UV1, TL('white'), [0.5, 0.45, 0.1], [0, 1, 0]); }
    for (var s = -1; s <= 1; s++) { boxC(g, s * 5 - 1.6, H - 0.12, -0.12, s * 5 + 1.6, H - 0.05, 0.12, '#f4f8ff'); boxC(m, s * 5 - 1.7, H - 0.05, -0.18, s * 5 + 1.7, H, 0.18, '#2a2a2e'); } // strip lights
    [[-W + 0.6, -3], [-W + 0.6, -1], [-W + 0.6, 1]].forEach(function (q, i) { boxC(m, q[0] - 0.3, 0, q[1] - 0.8, q[0] + 0.5, 1.1, q[1] + 0.8, '#c4121c'); for (var d = 0; d < 4; d++) boxC(m, q[0] + 0.5, 0.15 + d * 0.24, q[1] - 0.7, q[0] + 0.52, 0.32 + d * 0.24, q[1] + 0.7, '#8a8a90'); }); // tool chests
    [[W - 1, -4.5], [W - 1, -2.6]].forEach(function (q) { tub(m, [q[0], 0, q[1]], [q[0], 3.8, q[1]], 0.18, 0.18, '#ffe36a', 8); boxC(m, q[0] - 0.4, 0, q[1] - 0.4, q[0] + 0.4, 0.1, q[1] + 0.4, '#3a3a3e'); }); boxC(m, W - 1.1, 3.7, -4.6, W - 0.9, 3.9, -2.5, '#ffe36a'); // the lift
    for (var y = 0; y < 5; y++) tub(m, [W - 1.6, y * 0.26, 3.6], [W - 1.6, y * 0.26 + 0.24, 3.6], 0.36, 0.36, '#1a1a1c', 12, { cap: 1 }); for (var y2 = 0; y2 < 3; y2++) tub(m, [W - 2.5, y2 * 0.26, 4.4], [W - 2.5, y2 * 0.26 + 0.24, 4.4], 0.36, 0.36, '#1a1a1c', 12, { cap: 1 }); // tyres
    boxC(m, -3, 0.9, D - 0.7, 3, 0.98, D - 0.1, '#5a3a20'); [-2.8, 2.8].forEach(function (x) { boxC(m, x - 0.06, 0, D - 0.65, x + 0.06, 0.9, D - 0.15, '#3a3a3e'); }); // the bench
    standQ(g, 0, D - 0.02, Math.PI, 6, 2.2, 4.2, TL('sign_custom'), 1.2); standQ(g, -W + 0.02, 1.5, Math.PI / 2, 4, 1.6, 3.2, TL('n_cum'), 1.2); standQ(g, W - 0.02, 0.5, -Math.PI / 2, 3.5, 1.8, 3.2, TL('n_open'), 1.2);
    for (var r2 = 0; r2 < 12; r2++) boxC(m, -W * 0.8 + r2 * 1.45, 0, -D + 0.02, -W * 0.8 + r2 * 1.45 + 1.2, 4.2, -D + 0.08, r2 % 2 ? '#6a6a6e' : '#5a5a5e'); // the roller door at the back
    return (BAYM = { m: m.upload(), g: g.upload() }); }
  var df = drawFx; drawFx = function () { df.apply(this, arguments); if (!BAY || !BAY.on) return; var M = bayMesh(), Mx = MD(BAY.x, BAY.y, BAY.z, 0, 0, 0); R3.draw(M.m, ATT, { m: Mx }); R3.draw(M.g, ATT, { m: Mx, lit: false });
    var F = BAY.fake; F.cust = BAY.prev; applyLook(F); F.a = BAY.spin; drawVeh(F); };
  function applyLook(F) { var c = F.cust || {}; F.col = c.paint ? colIndex(F.type, c.paint) : BAY.v.col; }
  function now() { return performance.now() / 1000; }
  var CSS = document.createElement('style'); CSS.textContent = '#menu.cust200{background:linear-gradient(90deg,rgba(5,3,4,0) 40%,rgba(5,3,4,.55))!important;backdrop-filter:none!important;justify-content:flex-end!important}' +
    '#menu.cust200 .mbox{width:min(400px,44vw);margin-right:2vw;max-height:94vh;overflow-y:auto;background:linear-gradient(180deg,rgba(18,6,9,.94),rgba(8,4,5,.94));border:2px solid #c4121c;box-shadow:0 0 30px rgba(196,18,28,.35)}' +
    '#menu.cust200 h1{font-family:"Pirata One",serif;letter-spacing:1px}#menu.cust200 .mlist.grid{grid-template-columns:1fr 1fr}' +
    '#menu.cust200g{background:transparent!important;backdrop-filter:none!important}#menu.cust200g .mbox{display:none}' +
    '.c2s{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;font:11px "Archivo Narrow",sans-serif;color:#d8cfc8;margin:4px 0 8px}.c2s b{color:#a6968f;font-weight:normal;letter-spacing:1px}.c2b{height:7px;background:rgba(255,255,255,.08);position:relative;align-self:center}.c2b i{position:absolute;left:0;top:0;bottom:0;background:#c4121c}.c2b u{position:absolute;top:0;bottom:0;background:#7aff6a}.c2b s{position:absolute;top:0;bottom:0;background:#ff2630;opacity:.6}' +
    '.c2m{font:12px "Archivo Narrow",sans-serif;color:#ffe36a;text-align:right;margin-top:-4px}.c2plate{width:100%;font:bold 26px "Archivo Narrow",sans-serif;text-transform:uppercase;text-align:center;background:#f4f0e0;color:#12040a;border:3px solid #12040a;padding:6px;box-sizing:border-box}' +
    '@media (max-aspect-ratio:1/1){#menu.cust200{justify-content:center!important;align-items:flex-end!important}#menu.cust200 .mbox{width:96vw;margin:0 0 1vh;max-height:44%}}';
  document.head.appendChild(CSS);
  function stats(c) { var t = VT[BAY.v.type], e = c.engine || 0, g = c.grip || 0, a = c.armour || 0, n = c.nos || 0; return [['SPEED', t.top * (1 + 0.07 * e) / 90], ['ACCEL', t.acc * (1 + 0.12 * e) / 24], ['GRIP', t.grip * (1 + 0.09 * g) / 14], ['ARMOUR', (1 - [1, 0.72, 0.52, 0.36][a]) / 0.7 * 0.8 + 0.2], ['NOS', NOSCAP[n] / 8]]; }
  function statHtml(prev) { var A = stats(BAY.v.cust), B = stats(prev); return '<div class="c2m">$' + Math.floor(SV.money).toLocaleString('en-GB') + '</div><div class="c2s">' + A.map(function (q, i) { var a = clamp(q[1], 0, 1), b = clamp(B[i][1], 0, 1), lo = Math.min(a, b);
      return '<b>' + q[0] + '</b><div class="c2b"><i style="width:' + (lo * 100) + '%"></i>' + (b > a ? '<u style="left:' + (a * 100) + '%;width:' + ((b - a) * 100) + '%"></u>' : b < a ? '<s style="left:' + (b * 100) + '%;width:' + ((a - b) * 100) + '%"></s>' : '') + '</div>'; }).join('') + '</div>'; }
  function clone(c) { return JSON.parse(JSON.stringify(c || {})); }
  /* a menu whose items preview on the car when you move onto them */
  function shopMenu(o) { BAY.prevs = o.items.map(function (it) { return it.prev || null; }); KIT.menu({ cls: 'cust200', title: o.title, sub: o.sub, html: statHtml(BAY.prev), grid: o.grid, items: o.items });
    var box = document.querySelector('#menu .mbox'); if (!box) return; var bs = box.querySelectorAll('.mlist .mbtn'); bs.forEach(function (b, i) { b.__prev = BAY.prevs[i]; b.addEventListener('mouseenter', function () { BAY.hover = b; }); b.addEventListener('focus', function () { BAY.hover = b; }); }); BAY.base = o.base || clone(BAY.v.cust); }
  function buy(name, price, fn, back) { var v = BAY.v; if (price <= 0) { fn(); applyCust(v); custSave(v); back(); return; } KIT.confirm({ cls: 'cust200', title: name, sub: v.t.n, price: price, have: Math.floor(SV.money), unit: '$', yes: function () { if (SV.money < price) { toast('Not enough money.'); back(); return; } money(-price); fn(); applyCust(v); custSave(v); try { sfx.play('coin'); } catch (e) {} BAY.flash = now(); back(); }, no: back }); }
  function with_(k, val) { var c = clone(BAY.v.cust); c[k] = val; return c; }
  function part(key, title) { var v = BAY.v, c = v.cust, L = CUSTS[key]; shopMenu({ title: title, sub: 'Fitted: ' + L[c[key] || 0][0], items: L.map(function (o, i) { return { label: o[0] + (i === (c[key] || 0) ? '  ✓' : ''), sub: i === (c[key] || 0) ? 'FITTED' : o[1] ? '$' + o[1].toLocaleString('en-GB') : 'FREE', prev: with_(key, i), fn: function () { if (i === (c[key] || 0)) return; buy(title + ': ' + o[0], o[1], function () { c[key] = i; if (key === 'nos') v.nos = NOSCAP[i]; }, function () { part(key, title); }); } }; }).concat([{ label: 'BACK', back: true, fn: main }]) }); }
  function paint() { var c = BAY.v.cust; shopMenu({ title: 'Paint', sub: '$300 a coat', grid: true, items: CUSTP.map(function (p) { return { label: '<i style="display:inline-block;width:10px;height:10px;background:' + p[1] + ';border:1px solid #f1e7d0;margin-right:6px"></i>' + p[0] + (c.paint === p[1] ? ' ✓' : ''), prev: with_('paint', p[1]), fn: function () { buy('Paint: ' + p[0], 300, function () { c.paint = p[1]; }, paint); } }; }).concat([{ label: 'BACK', back: true, fn: main }]) }); }
  function decals() { var c = BAY.v.cust, hx = VT[BAY.v.type].col[BAY.v.col % VT[BAY.v.type].col.length], lum = rgb01(hx).reduce(function (a, b) { return a + b; }, 0) / 3, dc = c.decal ? (c.dcol || 0) : lum > 0.55 ? 1 : 0; shopMenu({ title: 'Decals', sub: 'Now: ' + DECALS[c.decal || 0][0] + (c.decal ? ' in ' + DECOL[c.dcol || 0][0] : ''), grid: true, items: DECALS.map(function (d, i) { var p = clone(c); p.decal = i; p.dcol = dc; return { label: d[0] + (i === (c.decal || 0) ? ' ✓' : ''), sub: d[1] ? '$' + d[1].toLocaleString('en-GB') : 'FREE', prev: p, fn: function () { if (!i) { buy('Take the decals off', 0, function () { c.decal = 0; }, decals); return; } decalCol(i); } }; }).concat([{ label: 'BACK', back: true, fn: main }]) }); }
  function decalCol(i) { var c = BAY.v.cust; shopMenu({ title: DECALS[i][0], sub: 'Pick a colour', grid: true, items: DECOL.map(function (q, j) { var p = clone(c); p.decal = i; p.dcol = j; return { label: '<i style="display:inline-block;width:10px;height:10px;background:' + q[1] + ';border:1px solid #f1e7d0;margin-right:6px"></i>' + q[0], prev: p, fn: function () { buy('Decals: ' + DECALS[i][0] + ' (' + q[0] + ')', DECALS[i][1], function () { c.decal = i; c.dcol = j; }, decals); } }; }).concat([{ label: 'BACK', back: true, fn: decals }]) }); }
  function plates() { var c = BAY.v.cust; shopMenu({ title: 'Licence Plates', sub: 'Now: ' + (c.plate || 'standard') + ' · $250 a plate', grid: true, items: [{ label: 'TYPE YOUR OWN', sub: 'up to 8', prev: c.plate ? clone(c) : with_('plate', 'YOURS'), fn: plateType }].concat(PLATES.map(function (s) { return { label: s, prev: with_('plate', s), fn: function () { plateStyle(s); } }; })).concat([{ label: 'BACK', back: true, fn: main }]) }); }
  function plateType() { var c = BAY.v.cust; KIT.menu({ cls: 'cust200', title: 'Your Plate', sub: 'Letters, numbers and spaces, up to 8', html: '<input class="c2plate" id="c2pin" maxlength="8" value="' + (c.plate || '') + '" autocomplete="off">', items: [{ label: 'NEXT: PICK A STYLE', fn: function () { var el = document.getElementById('c2pin'), s = (el && el.value || '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().slice(0, 8); if (!s) { toast('Type something first.'); return; } plateStyle(s); } }, { label: 'BACK', back: true, fn: plates }] });
    var el = document.getElementById('c2pin'); if (el) { el.addEventListener('input', function () { BAY.prev = with_('plate', (el.value || ' ').toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 8) || ' '); }); el.addEventListener('keydown', function (e) { e.stopPropagation(); }); setTimeout(function () { try { el.focus(); } catch (e) {} }, 50); } }
  function plateStyle(s) { var c = BAY.v.cust; shopMenu({ title: s, sub: 'Plate style', grid: true, items: PSTY.map(function (q, j) { var p = with_('plate', s); p.pst = j; return { label: '<i style="display:inline-block;width:14px;height:9px;background:' + q[1] + ';border:2px solid ' + q[2] + ';margin-right:6px"></i>' + q[0], prev: p, fn: function () { buy('Plate: ' + s + ' (' + q[0] + ')', 250, function () { c.plate = s; c.pst = j; }, plates); } }; }).concat([{ label: 'BACK', back: true, fn: plates }]) }); }
  function main() { var v = BAY.v; BAY.prev = clone(v.cust); shopMenu({ title: 'Cream Customs', sub: v.t.n + (v.owned && v.slot !== undefined ? ' · yours: it keeps everything' : ' · not yours: the work goes when the car does'), grid: true, items: [
    { label: 'PAINT', fn: paint }, { label: 'DECALS', fn: decals }, { label: 'PLATES', fn: plates }, { label: 'UNDERGLOW', fn: function () { part('neon', 'Underglow'); } },
    { label: 'SPOILER', fn: function () { part('spoiler', 'Spoiler'); } }, { label: 'NOS', fn: function () { part('nos', 'NOS'); } }, { label: 'ENGINE', fn: function () { part('engine', 'Engine'); } }, { label: 'HANDLING', fn: function () { part('grip', 'Handling'); } },
    { label: 'ARMOUR', fn: function () { part('armour', 'Armour'); } }, { label: 'REPAIR', sub: v.hp >= 100 ? 'NOT NEEDED' : '$150', fn: function () { if (v.hp >= 100) return; buy('Repair', 150, function () { v.hp = 100; v.fire = 0; }, main); } },
    { label: 'DRIVE OUT', back: true, fn: leave }] }); }
  /* the drive in, the bay, the drive out (all under a menu, so the world waits) */
  var RAF = null; function loop() { RAF = requestAnimationFrame(loop); if (!BAY) return; var t = now() - BAY.t0, v = BAY.v, D = BAY.door, nx = Math.sin(D.a), nz = Math.cos(D.a), sx = Math.cos(D.a), sz = -Math.sin(D.a);
    if (BAY.ph === 'in' || BAY.ph === 'out') { var T = BAY.ph === 'in' ? 3.2 : 2.6, u = clamp(t / T, 0, 1), pts = BAY.ph === 'in' ? [[BAY.sx, BAY.sz], [D.x + nx * 6, D.z + nz * 6], [D.x - nx * 7, D.z - nz * 7]] : [[D.x - nx * 6, D.z - nz * 6], [D.x + nx * 3, D.z + nz * 3], [D.x + nx * 9, D.z + nz * 9]];
      var e = u * u * (3 - 2 * u), q = e < 0.5 ? e * 2 : (e - 0.5) * 2, A = e < 0.5 ? pts[0] : pts[1], B = e < 0.5 ? pts[1] : pts[2], x = A[0] + (B[0] - A[0]) * q, z = A[1] + (B[1] - A[1]) * q, a = Math.atan2(B[0] - A[0], B[1] - A[1]);
      v.x = x; v.z = z; v.y = standY(x, z, v.y + 1); v.a = a; v.sp = 6; v.vx = v.vz = 0; v.wheelA += 0.2; P.x = v.x; P.z = v.z;
      CAM.x = D.x + nx * 15 + sx * 7; CAM.z = D.z + nz * 15 + sz * 7; CAM.y = groundY(D.x + nx * 15, D.z + nz * 15) + 3.6; CAM.at = [v.x, v.y + 0.8, v.z]; CAM.snap = 1;
      var fade = BAY.ph === 'in' ? clamp((t - (T - 0.7)) / 0.7, 0, 1) : clamp(1 - t / 0.6, 0, 1); BAY.fadeEl.style.opacity = fade;
      if (u >= 1) { if (BAY.ph === 'in') { BAY.ph = 'bay'; BAY.on = 1; BAY.t0 = now(); v.x = D.x - nx * 7; v.z = D.z - nz * 7; main(); } else finish(); } return; }
    if (BAY.ph === 'bay') { BAY.fadeEl.style.opacity = clamp(1 - t / 0.5, 0, 1); var pads = navigator.getGamepads ? navigator.getGamepads() : [], rs = 0; for (var i = 0; i < pads.length; i++) if (pads[i] && pads[i].axes && Math.abs(pads[i].axes[2]) > 0.2) rs = pads[i].axes[2];
      BAY.ang += (rs * 1.8 + (BAY.drag ? 0 : 0.12)) / 60; BAY.spin += 0; var R = 7.2, ang = BAY.ang; CAM.x = BAY.x + Math.sin(ang) * R; CAM.z = BAY.z + Math.cos(ang) * R; CAM.y = BAY.y + 2.1; var wide = innerWidth > innerHeight, ox = wide ? Math.cos(ang) * 2.1 : 0, oz = wide ? -Math.sin(ang) * 2.1 : 0; CAM.at = [BAY.x + ox, BAY.y + (wide ? 0.7 : -1.7), BAY.z + oz]; CAM.snap = 1;
      var fo = document.querySelector('#menu .hs-focus'); if (fo !== BAY.lastFo) { BAY.lastFo = fo; if (fo) BAY.hover = fo; } var f = BAY.hover && document.body.contains(BAY.hover) ? BAY.hover : fo; if (f && f.__prev) { if (BAY.prevFrom !== f) { BAY.prevFrom = f; BAY.prev = clone(f.__prev); var hh = document.querySelector('#menu .mhtml'); if (hh) hh.innerHTML = statHtml(BAY.prev); } } else if (!document.getElementById('c2pin') && BAY.prevFrom) { BAY.prevFrom = null; BAY.prev = clone(BAY.v.cust); var hh2 = document.querySelector('#menu .mhtml'); if (hh2 && !document.getElementById('c2pin')) hh2.innerHTML = statHtml(BAY.prev); }
      if (!KIT.menuOpen || true) { var mEl = document.getElementById('menu'); if (mEl && mEl.hidden) main(); } } }
  window.BAY200 = function () { return BAY; };
  function finish() { var v = BAY.v; v.sp = 0; v.vx = v.vz = 0; BAY.fadeEl.remove(); document.removeEventListener('pointermove', BAY.pm, true); BAY = null; cancelAnimationFrame(RAF); RAF = null; KIT.closeMenu(); CAM.yaw = v.a; CAM.snap = 1; }
  function leave() { if (!BAY) return; BAY.on = 0; BAY.ph = 'out'; BAY.t0 = now(); KIT.menu({ cls: 'cust200g', items: [] }); BAY.v.a = BAY.door.a; }
  customMenu = function () { var v = P.veh; if (!v || v.dead) return; if (v.t.cls !== 'car' && v.t.cls !== 'bike') { toast('Cream Customs only does cars and bikes.'); return; } if (BAY) return;
    v.cust = v.cust || {}; var s = SHOPS.custom, D = doorOf(s.b), fe = document.createElement('div'); fe.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:9'; (document.getElementById('menu').parentNode || document.body).appendChild(fe);
    BAY = { v: v, door: D, sx: v.x, sz: v.z, ph: 'in', t0: now(), x: D.x, y: -400, z: D.z, ang: 0.6, spin: 0.35, on: 0, fadeEl: fe, prev: clone(v.cust), lights: [], hover: null,
      fake: { type: v.type, t: v.t, col: v.col, cust: null, x: D.x, y: -400 + 0.09, z: D.z, a: 0, pitch: 0, roll: 0, wheelA: 0, steer: 0, sp: 0, hp: 100, driver: null, passRig: null, owned: 1, rest: 1 } };
    BAY.lights = [{ x: D.x - 5, y: -400 + 4.6, z: D.z, r: 12, c: [1, 0.96, 0.9], k: 1.3 }, { x: D.x + 5, y: -400 + 4.6, z: D.z, r: 12, c: [1, 0.96, 0.9], k: 1.3 }, { x: D.x, y: -400 + 4.6, z: D.z, r: 10, c: [1, 0.96, 0.9], k: 1.0 }, { x: D.x, y: -400 + 2, z: D.z + 6, r: 8, c: [1, 0.3, 0.3], k: 0.8 }];
    var drag = null; BAY.pm = function (e) { if (!BAY || BAY.ph !== 'bay') return; if (e.buttons && (e.target.id === 'menu')) { if (drag !== null) BAY.ang -= (e.clientX - drag) * 0.01; drag = e.clientX; BAY.drag = 1; } else { drag = null; BAY.drag = 0; } }; document.addEventListener('pointermove', BAY.pm, true);
    try { radioOff && 0; } catch (e) {} KIT.menu({ cls: 'cust200g', items: [] }); if (!RAF) loop(); };
  // the use point: the same as before (drive up to the doors)
  var cf = window.__camFix; window.__camFix = function () { if (cf) cf(); };
})();
