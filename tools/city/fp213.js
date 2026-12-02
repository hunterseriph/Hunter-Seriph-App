/* ---------- update 213: FIRST PERSON, and the car interiors (his ask: "we need a first person mode, and 1st person in cars
   too, so all cars need a good interior, the person driving should have thair hands accurately grabbing the steering
   wheel in the right place and rotate when steering. really focus on the car interiors and steering mechanics. remember
   some cars have 4 seats and passengers can lean out the window to aim")
   - FIRST PERSON: press N on a keyboard, Select (View/Back) on a controller, or the eye button at the top of the screen.
     It works on foot (from your own eyes), in every car (from the driver's seat), as a passenger, on bikes and boards
     (from the rider's head), in boats, helicopters and planes (from the cockpit). The right stick / mouse looks round.
   - EVERY CAR'S INSIDE is rebuilt: bucket seats with bolsters and headrests (and a rear bench with two headrests in the
     four-seaters), a dashboard with a hood over two lit dials (the speed needle moves), a centre stack with the lit radio
     and air vents, a glovebox, a centre console with the gear stick, handbrake and cup holders, pedals, door cards with
     armrests, handles, speakers and window switches, a roof lining, sun visors, a rear-view mirror and the A-pillars.
   - THE STEERING WHEEL is its own part: a three-spoke wheel on a column, tilted to the driver, and it turns with your
     steering (about a quarter turn each way). The driver's hands hold the rim at ten to two and go round with it: each
     arm is fitted to that character's own arm lengths and seat, so every character's hands are on the wheel.
   - PASSENGERS: aiming from a passenger seat leans you out of the window (body and camera), on either side.
   ---- */
(function () {
  var FP = false; try { FP = localStorage.getItem('ccn-fp') === '1'; } catch (e) {}
  window.FP213 = function () { return FP; };
  function toggle() { if (!P || G.mode !== 'play' || G.cut || KIT.menuOpen()) return; FP = !FP; LASTS = null; try { localStorage.setItem('ccn-fp', FP ? '1' : '0'); } catch (e) {} CAM.snap = 1; toast(FP ? 'First person.' : 'Third person.', 1.2); }
  window.FPTOG213 = function () { FP = !FP; LASTS = null; try { localStorage.setItem('ccn-fp', FP ? '1' : '0'); } catch (e) {} CAM.snap = 1; };
  window.addEventListener('keydown', function (e) { if (e.code === 'KeyN' && !e.repeat && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) toggle(); });
  var gpPrev = false; setInterval(function () { var gp = navigator.getGamepads ? navigator.getGamepads() : []; var on = false; for (var i = 0; i < gp.length; i++) if (gp[i] && gp[i].buttons[8] && gp[i].buttons[8].pressed) on = true; if (on && !gpPrev && !(window.G && G.spray)) toggle(); gpPrev = on; }, 50);
  (function add() { var top = document.getElementById('top'); if (!top || document.getElementById('fpBtn')) { if (!top) setTimeout(add, 500); return; } var b = document.createElement('button'); b.id = 'fpBtn'; b.type = 'button'; b.setAttribute('aria-label', 'First person');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 12 Q12 3 22 12 Q12 21 2 12z" fill="none" stroke="#f1e7d0" stroke-width="1.8"/><circle cx="12" cy="12" r="3.6" fill="#c4121c"/></svg>';
    b.addEventListener('click', toggle); var ph = document.getElementById('phoneBtn'); top.insertBefore(b, ph ? ph.nextSibling : top.firstChild); })();
  /* ---- the inside of every car ---- */
  HIPAINT.st213_dials = function (c) { c.fillStyle = '#060406'; c.fillRect(0, 0, 64, 64); [[17, 32], [47, 32]].forEach(function (d, i) { var g = c.createRadialGradient(d[0], d[1], 2, d[0], d[1], 14); g.addColorStop(0, '#2a0a10'); g.addColorStop(1, '#0a0406'); c.fillStyle = g; c.beginPath(); c.arc(d[0], d[1], 13.5, 0, 6.283); c.fill(); c.strokeStyle = '#c8ccd0'; c.lineWidth = 1; c.stroke();
      for (var k = 0; k <= 10; k++) { var a = Math.PI * 0.75 + k / 10 * Math.PI * 1.5, r0 = k % 2 ? 10 : 9; c.strokeStyle = k > 7 && i ? '#ff2630' : '#f1e7d0'; c.lineWidth = k % 2 ? 0.6 : 1; c.beginPath(); c.moveTo(d[0] + Math.cos(a) * r0, d[1] + Math.sin(a) * r0); c.lineTo(d[0] + Math.cos(a) * 12.5, d[1] + Math.sin(a) * 12.5); c.stroke(); }
      c.fillStyle = '#ff2630'; c.font = 'bold 4px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText(i ? 'RPM' : 'MPH', d[0], d[1] + 8); }); c.fillStyle = '#ffb030'; c.fillRect(29, 46, 6, 2); };
  HIPAINT.st213_radio = function (c) { c.fillStyle = '#060406'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#1a0408'; c.fillRect(4, 18, 56, 28); c.fillStyle = '#ff2630'; c.font = 'bold 9px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText('CUM FM', 32, 31); c.fillStyle = '#ff8a90'; c.font = '6px "Archivo Narrow", sans-serif'; c.fillText('69.0', 32, 41); };
  var CAB = {}; function cab(type) { if (CAB[type] !== undefined) return CAB[type]; var t = VT[type], lo = t && LOFT[t.body], old = cabinOf(type); if (!old || !lo) return (CAB[type] = null);
    var L = t.len / 2, Wd = t.wid / 2, H = lo.cab ? 2.65 : t.hgt, zs = lo.st.filter(function (s) { return s[1] === 'H'; }).map(function (s) { return s[0] * L; }), zf = Math.max.apply(null, zs), zb = Math.min.apply(null, zs), low = lo.low, belt = lo.belt;
    var m = new R3.Mesh(), g = new R3.Mesh(), fz = zf - 0.35, sy = low + 0.18, rear = (zf - zb > 1.3 || (t.body === 'saloon' && zf - zb > 1.1)) && !lo.cab, iw = Wd - 0.17, /* update 223: everything inside sits well within the rounded body (the lining and the trims poked through the roof and doors) */ SEAT = '#2a1418', BOL = '#1a0a0e', TRIM = '#1c1014', DASH = '#100a0c', CH = '#8a8e96', dx = -Wd * 0.42;
    // floor (carpet) and pedals
    m.quad([-iw, low + 0.06, zb - 0.25], [-iw, low + 0.06, zf + 0.5], [iw, low + 0.06, zf + 0.5], [iw, low + 0.06, zb - 0.25], UV1, TL('carpet'), [0.16, 0.13, 0.14], [0, 1, 0]);
    [-0.12, 0.0, 0.12].forEach(function (o, i) { var px = dx + o, pz = fz + 0.62; boxC(m, px - 0.035, low + 0.08 + (i === 0 ? 0.04 : 0), pz - 0.01, px + 0.035, low + 0.2, pz + 0.03, '#2a2a2e'); });
    // bucket seats: cushion with bolsters, a backrest leaning back in two parts, a headrest on two posts, the rails
    function bucket(x, z) { var dh = Math.min(0, H - 0.12 - (sy + 0.86)); /* update 230: the headrests stay under the low roofs */ boxC(m, x - 0.25, low + 0.06, z - 0.26, x + 0.25, sy - 0.04, z + 0.26, SEAT); boxC(m, x - 0.27, sy - 0.06, z - 0.26, x - 0.17, sy + 0.04, z + 0.24, BOL); boxC(m, x + 0.17, sy - 0.06, z - 0.26, x + 0.27, sy + 0.04, z + 0.24, BOL);
      boxC(m, x - 0.25, sy - 0.02, z - 0.36, x + 0.25, sy + 0.34, z - 0.24, SEAT); boxC(m, x - 0.24, sy + 0.32, z - 0.42, x + 0.24, sy + 0.62 + dh, z - 0.3, SEAT); boxC(m, x - 0.27, sy, z - 0.4, x - 0.2, sy + 0.5, z - 0.26, BOL); boxC(m, x + 0.2, sy, z - 0.4, x + 0.27, sy + 0.5, z - 0.26, BOL);
      [-0.07, 0.07].forEach(function (k) { tub(m, [x + k, sy + 0.6 + dh, z - 0.37], [x + k, sy + 0.7 + dh, z - 0.38], 0.01, 0.01, CH, 4); }); boxC(m, x - 0.13, sy + 0.7 + dh, z - 0.43, x + 0.13, sy + 0.86 + dh, z - 0.33, SEAT);
      boxC(m, x - 0.22, low + 0.06, z - 0.3, x - 0.19, low + 0.1, z + 0.3, '#3a3a40'); boxC(m, x + 0.19, low + 0.06, z - 0.3, x + 0.22, low + 0.1, z + 0.3, '#3a3a40'); boxC(g, x - 0.25, sy + 0.04, z + 0.255, x + 0.25, sy + 0.045, z + 0.262, '#6a0a14'); }
    bucket(dx, fz); bucket(-dx, fz); var seats = { drv: old.drv, pas: old.pas };
    if (rear) { var rz = zf - zb > 1.3 ? zb + 0.35 : zb + 0.12, bw = iw - 0.12; boxC(m, -bw, low + 0.06, rz - 0.26, bw, sy - 0.02, rz + 0.26, SEAT); boxC(m, -bw, sy - 0.02, rz - 0.36, bw, sy + 0.55, rz - 0.24, SEAT); var dr2 = Math.min(0, H - 0.12 - (sy + 0.74)); [-1, 1].forEach(function (s) { var x = s * Wd * 0.4; boxC(m, x - 0.12, sy + 0.6 + dr2, rz - 0.38, x + 0.12, sy + 0.74 + dr2, rz - 0.28, SEAT); tub(m, [x, sy + 0.53, rz - 0.33], [x, sy + 0.6, rz - 0.33], 0.01, 0.01, CH, 4); });
      seats.rl = [-Wd * 0.4, sy + 0.04, rz - 0.05]; seats.rr = [Wd * 0.4, sy + 0.04, rz - 0.05]; }
    // the dashboard: the main body, the top, the hood over the dials, the centre stack, vents, glovebox
    boxC(m, -iw, belt - 0.3, zf + 0.22, iw, belt + 0.02, zf + 0.56, DASH); boxC(m, -iw, belt + 0.02, zf + 0.3, iw, belt + 0.06, zf + 0.58, '#0a0608'); boxC(m, -iw, belt - 0.32, zf + 0.2, iw, belt - 0.28, zf + 0.24, '#2a1418');
    boxC(m, dx - 0.2, belt + 0.02, zf + 0.22, dx + 0.2, belt + 0.12, zf + 0.36, DASH); var dial = TL('st213_dials'); g.quad([dx + 0.17, belt - 0.12, zf + 0.214], [dx - 0.17, belt - 0.12, zf + 0.214], [dx - 0.17, belt + 0.06, zf + 0.214], [dx + 0.17, belt + 0.06, zf + 0.214], [0, 49 / 64, 1, 49 / 64, 1, 15 / 64, 0, 15 / 64], dial, [0.62, 0.62, 0.62], [0, 0, -1]);
    boxC(m, -0.16, low + 0.2, zf + 0.12, 0.16, belt - 0.02, zf + 0.3, '#14090c'); g.quad([0.11, belt - 0.2, zf + 0.115], [-0.11, belt - 0.2, zf + 0.115], [-0.11, belt - 0.08, zf + 0.115], [0.11, belt - 0.08, zf + 0.115], [0, 46 / 64, 1, 46 / 64, 1, 18 / 64, 0, 18 / 64], TL('st213_radio'), [0.62, 0.62, 0.62], [0, 0, -1]);
    [-0.07, 0.07].forEach(function (x) { for (var k = 0; k < 4; k++) boxC(m, x - 0.05, belt - 0.05 - k * 0.016, zf + 0.112, x + 0.05, belt - 0.045 - k * 0.016, zf + 0.122, '#3a3a40'); }); [dx - 0.3, -dx + 0.35].forEach(function (x) { for (var k = 0; k < 4; k++) boxC(m, x - 0.06, belt - 0.06 - k * 0.016, zf + 0.212, x + 0.06, belt - 0.055 - k * 0.016, zf + 0.222, '#3a3a40'); });
    boxC(m, -dx - 0.22, belt - 0.24, zf + 0.214, -dx + 0.22, belt - 0.1, zf + 0.22, '#1a0e12'); boxC(m, -dx - 0.05, belt - 0.15, zf + 0.208, -dx + 0.05, belt - 0.13, zf + 0.214, CH);
    // the centre console: gear stick, handbrake, cup holders
    boxC(m, -0.12, low + 0.06, fz - 0.35, 0.12, low + 0.32, zf + 0.12, '#14090c'); boxC(m, -0.13, low + 0.32, fz - 0.35, 0.13, low + 0.36, fz + 0.05, '#2a1418');
    tub(m, [0, low + 0.32, fz + 0.28], [0, low + 0.5, fz + 0.25], 0.013, 0.013, CH, 5); ell(m, 0, low + 0.52, fz + 0.25, 0.035, 0.04, 0.035, '#12040a', 6, 4); boxC(m, -0.04, low + 0.3, fz + 0.2, 0.04, low + 0.33, fz + 0.36, '#2a2a2e');
    tub(m, [0, low + 0.34, fz - 0.05], [0, low + 0.42, fz + 0.12], 0.02, 0.02, '#1a1a1e', 5); [-0.05, 0.05].forEach(function (x) { tub(m, [x, low + 0.361, fz - 0.22], [x, low + 0.362, fz - 0.22], 0.035, 0.035, '#060406', 8, { cap: 1 }); });
    // the doors: cards with armrests, handles, speakers, window switches, and a capping along the top
    [-1, 1].forEach(function (s) { var x0 = s > 0 ? iw - 0.07 : -iw, x1 = s > 0 ? iw : -iw + 0.07; boxC(m, x0, low + 0.1, zb + 0.05, x1, belt - 0.02, zf + 0.25, TRIM); boxC(m, s > 0 ? iw - 0.13 : -iw, belt - 0.3, fz - 0.4, s > 0 ? iw : -iw + 0.13, belt - 0.24, fz + 0.25, '#3a1418');
      boxC(m, s > 0 ? iw - 0.1 : -iw + 0.07, belt - 0.12, fz + 0.12, s > 0 ? iw - 0.07 : -iw + 0.1, belt - 0.07, fz + 0.2, CH); var spz = fz + 0.05; tub(m, [s * (iw - 0.07), low + 0.2, spz], [s * (iw - 0.075), low + 0.2, spz], 0.08, 0.08, '#0a0a0c', 10, { cap: 1 });
      boxC(m, s > 0 ? iw - 0.12 : -iw + 0.07, belt - 0.24, fz - 0.15, s > 0 ? iw - 0.07 : -iw + 0.12, belt - 0.235, fz - 0.05, '#4a4a52'); boxC(m, s > 0 ? iw - 0.09 : -iw, belt, zb - 0.1, s > 0 ? iw : -iw + 0.09, belt + 0.03, zf + 0.25, '#0e0809');
      if (rear) { boxC(m, s > 0 ? iw - 0.13 : -iw, belt - 0.3, zb, s > 0 ? iw : -iw + 0.13, belt - 0.24, zb + 0.6, '#3a1418'); boxC(m, s > 0 ? iw - 0.1 : -iw + 0.07, belt - 0.12, zb + 0.6, s > 0 ? iw - 0.07 : -iw + 0.1, belt - 0.07, zb + 0.68, CH); } });
    [-1, 1].forEach(function (s) { boxC(m, s > 0 ? iw - 0.06 : -iw, low, zf + 0.18, s > 0 ? iw : -iw + 0.06, belt + 0.02, zf + 0.58, TRIM); }); /* update 221: the footwell sides, so nothing shows through below the dash */
    // the roof lining, visors, the mirror, the A-pillars
    var rl = H - 0.15; m.quad([-iw + 0.12, rl, zb + 0.05], [iw - 0.12, rl, zb + 0.05], [iw - 0.12, rl, zf - 0.08], [-iw + 0.12, rl, zf - 0.08], UV1, TL('white'), [0.24, 0.21, 0.22], [0, -1, 0]); boxC(m, -0.18, rl - 0.03, zb + 0.5, 0.18, rl, zb + 0.6, '#2a2226');
    [-1, 1].forEach(function (s) { boxC(m, s > 0 ? iw - 0.46 : -iw + 0.1, rl - 0.03, zf - 0.02, s > 0 ? iw - 0.1 : -iw + 0.46, rl - 0.01, zf + 0.1, '#2a2226'); tub(m, [s * (iw - 0.06), belt + 0.04, zf + 0.5], [s * (iw - 0.1), rl - 0.02, zf + 0.02], 0.045, 0.04, '#1a1416', 6); });
    tub(m, [0, rl, zf - 0.02], [0, rl - 0.08, zf - 0.02], 0.012, 0.012, '#1a1a1e', 4); boxC(m, -0.13, rl - 0.14, zf - 0.04, 0.13, rl - 0.08, zf, '#1a1a1e'); boxC(g, -0.12, rl - 0.135, zf - 0.044, 0.12, rl - 0.085, zf - 0.041, '#3a4a5a');
    // the parcel shelf and the firewall, as before
    boxC(m, -iw, low, zf + 0.5, iw, belt + 0.02, zf + 0.56, TRIM); boxC(m, -iw, low, zb - 0.26, iw, belt + 0.02, zb - 0.2, TRIM);
    // the steering wheel (its own mesh, drawn turned): a rim, three spokes, the hub with the horn pad
    var W = new R3.Mesh(), R = 0.19, N = 22; for (var k = 0; k < N; k++) { var a0 = k / N * 6.2832, a1 = (k + 1) / N * 6.2832; tub(W, [Math.cos(a0) * R, Math.sin(a0) * R, 0], [Math.cos(a1) * R, Math.sin(a1) * R, 0], 0.022, 0.022, k > 4 && k < 7 || k > 15 && k < 18 ? '#2a1418' : '#141416', 5); }
    [Math.PI * 0.08, Math.PI * 0.92, Math.PI * 1.5].forEach(function (a) { tub(W, [0, 0, 0.01], [Math.cos(a) * R * 0.95, Math.sin(a) * R * 0.95, 0], 0.014, 0.018, '#1e1e22', 4); }); tub(W, [0, 0, 0.02], [0, 0, -0.03], 0.06, 0.055, '#1a1a1e', 10, { cap: 1 }); ell(W, 0, 0, -0.031, 0.022, 0.022, 0.005, '#c4121c', 8, 2);
    var wc = [dx, belt - 0.02, zf + 0.08], tilt = 0.5; tub(W, [0, 0, 0.03], [0, 0, 0.75], 0.035, 0.04, '#1a1a1e', 6); /* the column, into the dash */
    var needle = new R3.Mesh(); boxC(needle, -0.002, 0, -0.001, 0.002, 0.045, 0.001, '#ff2630');
    return (CAB[type] = { m: m.upload(), g: g.upload(), wheel: W.upload(), needle: needle.upload(), wc: wc, tilt: tilt, R: R, seats: seats, roof: H, zb: zb, dials: [[dx - 0.0635, belt - 0.03, zf + 0.211], [dx + 0.0635, belt - 0.03, zf + 0.211]], old: old, belt: belt, zf: zf, iw: iw }); }
  /* ---- the driver's arms on the wheel: fitted once per character and car, for nine wheel turns ---- */
  function seatQ(rig) { var Q = pose0(); poseSit(Q); Q.y = -(rig.D.lu + rig.D.ll); Q.kn[0] = Q.kn[1] = 0.25; Q.hip[0] = Q.hip[1] = 1.4; Q.lean = -0.38; return Q; }
  function seatSc(rig, C, local) { var roofIn = C.roof - (C.seats.rl && local[2] < C.old.drv[2] - 0.4 && C.zf - C.zb < 1.3 ? 0.24 : 0.1), hipAt = local[1] + 0.02, hh = rig.drip ? 0.95 : rig.tbx ? 0.68 : 0.34, upper = (rig.D.tor + rig.D.neck + hh) * 0.93; return clamp((roofIn - hipAt) / upper, 0.45, 0.86); }
  function wheelM(C, th, G2) { var w = G2 && G2.wc || C.wc, k = G2 && G2.R ? G2.R / C.R : 1; return MD(w[0], w[1], w[2], 0, C.tilt, th, k); }
  function rim(C, th, phi, G2) { var R = G2 && G2.R || C.R; return mPt(MD((G2 && G2.wc || C.wc)[0], (G2 && G2.wc || C.wc)[1], (G2 && G2.wc || C.wc)[2], 0, C.tilt, th), Math.cos(phi) * R, Math.sin(phi) * R, -0.03); }
  var STEPS = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1], TURN = 1.6, FITS = {}, QUEUE = [];
  function fitKey(rig, type) { return (rig.__id || (rig.__id = Math.random().toString(36).slice(2))) + ':' + type; }
  function fitStep(F) { var C = cab(F.type), rig = F.rig; if (!C || !rig || !rig.D) { F.bad = 1; return; } var loc = C.old.drv, sc = seatSc(rig, C, loc), x = loc[0], y = loc[1] + 0.02, z = loc[2], dr = R3.draw;
    R3.draw = function () {}; try {
      var hands = function (sL, sR) { var Q = seatQ(rig); Q.sh[0] = [sL[0], sL[1], sL[2]]; Q.el[0] = sL[3]; Q.sh[1] = [sR[0], sR[1], sR[2]]; Q.el[1] = sR[3]; var o = drawRig(rig, x, y, z, 0, Q, { noShadow: 1, sc: sc, still: 1, noDrip: 1 }); var gy = (rig.D.hand || 0.05) * 0.85; return [mPt(o.handL, 0, gy, 0), mPt(o.hand, 0, gy, 0)]; };
      if (F.lift === undefined) { var Q0 = seatQ(rig), h0 = drawRig(rig, x, y, z, 0, Q0, { noShadow: 1, sc: sc, still: 1, noDrip: 1 }).head, s0 = drawRig(rig, 0, 0, 0, 0, pose0(), { noShadow: 1, sc: 1, still: 1, noDrip: 1 }).head; F.eo = ((rig.eyeY || 1.55) - mPt(s0, 0, 0, 0)[1]) * sc; F.eyeY0 = mPt(h0, 0, 0, 0)[1] + F.eo; F.lift = 0; }
      y += F.lift; z += F.dz || 0;
      if (!F.geo) { var dn = hands([0, 0, 0, 0], [0, 0, 0, 0]), fw = hands([1.5, 0, 0, 0], [1.5, 0, 0, 0]), dd = (Math.hypot(fw[0][0] - dn[0][0], fw[0][1] - dn[0][1], fw[0][2] - dn[0][2]) + Math.hypot(fw[1][0] - dn[1][0], fw[1][1] - dn[1][1], fw[1][2] - dn[1][2])) / 2 / Math.SQRT2;
        var S0 = [(dn[0][0] + dn[1][0]) / 2, (dn[0][1] + dn[1][1]) / 2 + dd, (dn[0][2] + dn[1][2]) / 2], F0 = [(fw[0][0] + fw[1][0]) / 2 - S0[0], (fw[0][1] + fw[1][1]) / 2 - S0[1], (fw[0][2] + fw[1][2]) / 2 - S0[2]], fl = Math.hypot(F0[0], F0[1], F0[2]) || 1, half = Math.abs(dn[0][0] - dn[1][0]) / 2;
        var wc = [S0[0] + F0[0] / fl * dd * 0.78, S0[1] - dd * 0.2, S0[2] + F0[2] / fl * dd * 0.78];
        /* short arms: the seat slides forward and the cushion rises until the hands meet the car's own wheel */
        var dz = clamp(C.wc[2] - wc[2], -0.12, 0.34), dy = clamp(C.wc[1] - wc[1], 0, clamp(C.roof - 0.16 - (F.eyeY0 || 0) - 0.22 * sc, 0, 0.1)); F.dz = dz; F.lift += dy; y += dy; z += dz;
        F.geo = { wc: [wc[0], wc[1] + dy, wc[2] + dz], R: clamp(half * 0.95, 0.15, 0.22) };
        /* the eyes: where a driver's eyes sit over the wheel, so every character sees the dials, the wheel and their hands */
        F.eyeL = [x, Math.min(C.roof - 0.26, F.geo.wc[1] + 0.36), F.geo.wc[2] - 0.5]; } /* update 227: the eyes stay under the roof lining (it sat level with them as a grey sheet across the view) */
      var st = STEPS[F.i], th = -st * TURN, tg = clamp(th, -1.05, 1.05), tA = rim(C, tg, 0.35, F.geo), tB = rim(C, tg, Math.PI - 0.35, F.geo), tL = tA[0] > tB[0] ? tA : tB, tR = tL === tA ? tB : tA, k = F.arm, T = k ? tR : tL, cur = (k ? F.pR : F.pL).slice();
      var cost = function (p) { var h = k ? hands(F.pL, p)[1] : hands(p, F.pR)[0]; return Math.hypot(h[0] - T[0], h[1] - T[1], h[2] - T[2]); };
      var c = cost(cur), sz = F.i === 4 && !F.warm ? 0.3 : 0.12; for (var it = 0; it < 120 && sz > 0.003; it++) { var imp = false; for (var d = 0; d < 4; d++) for (var sg = -1; sg <= 1; sg += 2) { var n = cur.slice(); n[d] += sg * sz; n[3] = clamp(n[3], 0, 2.6); var cn = cost(n); if (cn < c) { c = cn; cur = n; imp = true; } } if (!imp) sz *= 0.6; }
      if (k) { F.pR = cur; F.R[F.i] = cur; } else { F.pL = cur; F.L[F.i] = cur; } if (F.i === 4) (F.hit || (F.hit = []))[k] = [k ? hands(F.pL, cur)[1] : hands(cur, F.pR)[0], T]; F.err = Math.max(F.err || 0, c); (F.errs || (F.errs = []))[F.i * 2 + k] = +c.toFixed(3); } finally { R3.draw = dr; }
    if (F.arm === 0) { F.arm = 1; return; } F.arm = 0;
    /* once: move the wheel to where the two hands actually got to, then fit the centre again */
    if (F.i === 4 && !F.warm && !F.adj && F.hit && F.hit[0] && F.hit[1]) { F.adj = 1; var hL = F.hit[0][0], hR = F.hit[1][0], g = F.geo; g.wc = [g.wc[0] + ((hL[0] + hR[0]) / 2 - g.wc[0]) * 0, g.wc[1] + ((hL[1] - F.hit[0][1][1]) + (hR[1] - F.hit[1][1][1])) / 2, g.wc[2] + ((hL[2] - F.hit[0][1][2]) + (hR[2] - F.hit[1][1][2])) / 2]; g.R = clamp(Math.abs(hL[0] - hR[0]) / 2 / Math.cos(0.35), 0.14, 0.23); F.err = 0; return; } /* the centre first, then out to each side from it */
    if (F.i === 4 && !F.warm) { F.warm = 1; F.dir = 1; F.i = 5; } else if (F.dir === 1) { if (F.i < 8) F.i++; else { F.dir = -1; F.i = 3; F.pL = F.L[4]; F.pR = F.R[4]; } } else { if (F.i > 0) F.i--; else F.done = 1; } }
  function armsFor(rig, type, steer) { var k = fitKey(rig, type), F = FITS[k]; if (!F) { F = FITS[k] = { rig: rig, type: type, L: [], R: [], i: 4, arm: 0, pL: [1.25, 0.12, 0, 0.7], pR: [1.25, 0.12, 0, 0.7] }; QUEUE.push(F); return null; } if (!F.done || F.bad) return null;
    var u = (clamp(steer, -1, 1) + 1) / 2 * (STEPS.length - 1), i = Math.min(STEPS.length - 2, Math.floor(u)), f = u - i; function lerp(A) { var a = A[i], b = A[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f]; } return { L: lerp(F.L), R: lerp(F.R), geo: F.geo, lift: F.lift || 0, dz: F.dz || 0 }; }
  function pump() { var F = QUEUE[0]; if (!F) return; try { fitStep(F); } catch (e) { F.bad = 1; } if (F.done || F.bad) QUEUE.shift(); }
  window.FITS213 = FITS; window.CAB213 = cab;
  /* ---- drawing the car's inside and the people in it ---- */
  var EMPTY = null; function noHead() { if (!EMPTY) { var e = new R3.Mesh(); ell(e, 0, -50, 0, 0.001, 0.001, 0.001, '#000000', 3, 2); EMPTY = e.upload(); } return EMPTY; }
  function seatDraw(rig, v, C, local, mode, M, hideHead) { if (typeof rig === 'string') rig = rigOf(rig); if (!rig || !rig.D) return; var c = Math.cos(v.a), s = Math.sin(v.a), x = v.x + local[0] * c + local[2] * s, z = v.z - local[0] * s + local[2] * c, y = v.y + local[1] + 0.02 - Math.sin(v.pitch || 0) * local[2];
    var Q = seatQ(rig), sc = seatSc(rig, C, local), yaw = v.a;
    if (mode === 'drive') { var A = armsFor(rig, v.type, v.steer || 0); if (A) { y += A.lift; x += s * A.dz; z += c * A.dz; Q.sh[0] = [A.L[0], A.L[1], A.L[2]]; Q.el[0] = A.L[3]; Q.sh[1] = [A.R[0], A.R[1], A.R[2]]; Q.el[1] = A.R[3]; } else { Q.sh[0] = [1.25, 0.12, 0]; Q.sh[1] = [1.25, 0.12, 0]; Q.el[0] = Q.el[1] = 0.7; } Q.hy = -(v.steer || 0) * 0.15; }
    else if (mode && mode.lean) { var side = local[0] > 0 ? 1 : -1, out = 0.42; x += c * side * out; z += -s * side * out; y += 0.12; Q.roll = -side * 0.35; Q.lean = -0.1; yaw = mode.yaw; Q.sh[1] = [1.5, 0.1, 0]; Q.el[1] = 0.1; Q.sh[0] = [0.6, 0.3, 0]; }
    else { Q.sh[0][0] = 0.4; Q.sh[1][0] = 0.4; Q.hy = 0.2 * Math.sin(G.t * 0.5 + (v.id || 0) * 7); }
    var o = { noShadow: 1, sc: sc, still: 1, noDrip: 1 }; if (hideHead) o.head = noHead(); if (mode && mode.held) { o.held = mode.held; o.heldP = -Math.PI / 2; }
    drawRig(rig, x, y, z, yaw, Q, o); }
  var FPB = {};
  function fpBody(v, VM, C) { var key = v.type + ':' + v.col; if (FPB[key] !== undefined) return FPB[key]; FPB[key] = null;
    try { var up = R3.Mesh.prototype.upload, src = null, vk = v.type + ':' + v.col, old = VMESH[vk]; R3.Mesh.prototype.upload = function () { this.src224 = this.a.slice(); return up.apply(this, arguments); };
      try { delete VMESH[vk]; vmesh(v.type, v.col); } finally { R3.Mesh.prototype.upload = up; var nw = VMESH[vk]; if (nw && nw.body) src = nw.body.src224 || null; if (old) VMESH[vk] = old; if (nw && nw !== old) ['body', 'wheel', 'sh', 'tur', 'glassM'].forEach(function (k) { if (nw[k] && nw[k] !== (old && old[k]) && nw[k].free) nw[k].free(); }); }
      if (!src || !src.length) return null; var by = C.belt + 0.03, out = [], hi = [], S = 16;
      for (var i = 0; i + S * 3 <= src.length; i += S * 3) { var y0 = src[i + 1], y1 = src[i + S + 1], y2 = src[i + 2 * S + 1], z0 = src[i + 2], z1 = src[i + S + 2], z2 = src[i + 2 * S + 2];
        var dst = Math.max(y0, y1, y2) <= by ? out : hi; for (var j = 0; j < S * 3; j++) dst.push(src[i + j]); }
      var m = new R3.Mesh(); m.a = out; m.n = out.length / S; var m2 = new R3.Mesh(); m2.a = hi; m2.n = hi.length / S; FPB[key] = { lo: m.upload(), hi: m2.n ? m2.upload() : null }; } catch (e) { FPB[key] = null; }
    return FPB[key]; }
  var dv = drawVeh; drawVeh = function (v) { var VM = vmesh(v.type, v.col), C = v.t && v.t.cls === 'car' ? cab(v.type) : null, cd2 = (v.x - CAM.x) * (v.x - CAM.x) + (v.z - CAM.z) * (v.z - CAM.z);
    if (!C || !VM.glassM || v.dead || cd2 > 40 * 40) return dv(v);
    var mine = P && (P.veh === v || P.passV === v), fpIn = FP && mine && !busy(), gm = VM.glassM, rd = R3.draw, body = VM.body; VM.glassM = null;
    /* update 219 (his ask: "you cant see out the window too well"): from inside, the shell is drawn with the faces turned towards you left out, so the
       pillars and door frames you are looking at from behind no longer block the view; the bonnet and the outside still show */
    /* update 227 (his screenshot: you could see out through the door, the dash and beside the pillar): leaving out the faces turned
       towards you also left holes wherever a panel faced the other way. Now, from inside, everything below the window line (the doors, the dash,
       the sills) is drawn solid from both sides; above the window line it is as before (the pillars you look past are left out),
       which keeps the view out of the windows he asked for. */
    var fb = fpIn ? fpBody(v, VM, C) : null; if (fpIn) R3.draw = function (m, t, o) { if (m === body) { var o2 = {}; for (var k in o || {}) o2[k] = o[k]; o2.cull = 1; if (!fb) return rd.call(this, m, t, o2); if (fb.hi) rd.call(this, fb.hi, t, o2); delete o2.cull; return rd.call(this, fb.lo, t, o2); } return rd.apply(this, arguments); };
    try { dv(v); } finally { VM.glassM = gm; R3.draw = rd; }
    var M = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll); R3.draw(C.m, ATT, { m: M }); R3.draw(C.g, ATT, { m: M, lit: false });
    var th = -(v.steer || 0) * TURN, drig = v.driver === P && P.state === 'car' ? RIGS[P.rig || 'cumhead'] : v.driver && v.driver.rig, A0 = drig && typeof drig !== 'string' ? armsFor(drig, v.type, v.steer || 0) : null; R3.draw(C.wheel, ATT, { m: MM(M, wheelM(C, th, A0 && A0.geo)) });
    if (cd2 < 12 * 12) { var spd = Math.abs(v.sp || 0) * 2.237, top = (v.t.top || 40) * 2.237, ks = clamp(spd / Math.max(80, top * 1.1), 0, 1), rpm = clamp(0.15 + (spd % 40) / 50 + ks * 0.3, 0, 1); [ks, rpm].forEach(function (k, i) { var d = C.dials[i]; R3.draw(C.needle, ATT, { m: MM(M, MD(d[0], d[1], d[2], Math.PI, 0, Math.PI * 0.75 - k * Math.PI * 1.5 + Math.PI)), lit: false }); }); }
    var dr = v.driver; if (dr === P && P.state === 'car') seatDraw(RIGS[P.rig || 'cumhead'], v, C, C.old.drv, 'drive', M, fpIn); else if (dr && dr.rig) seatDraw(dr.rig, v, C, C.old.drv, 'drive', M);
    var R2 = G.coop && G.coop.other; if (R2 && R2.pv === v) seatDraw(RIGS[isGuest() ? 'cumhead' : 'laboozie'], v, C, C.old.drv, 'drive', M);
    var pl = P && P.state === 'pass' && P.passV === v ? passLocal(v) : null, used = function (L) { return pl && L && Math.abs(pl[0] - L[0]) < 0.05 && Math.abs(pl[2] - L[2]) < 0.05; }, free = function (L, alt) { return !used(L) ? L : alt && !used(alt) ? alt : null; };
    if (v.passRig === undefined) v.passRig = v.owned || v.mission || Math.random() > 0.3 ? null : rigFor('cit'); var pS = v.passRig && v.driver ? free(C.old.pas, C.seats.rl) : null; if (pS) seatDraw(v.passRig, v, C, pS, 0, M);
    if (G.ally && G.ally.inVeh === v && G.ally.rig) seatDraw(G.ally.rig, v, C, C.old.pas, 0, M);
    if (v.backRig === undefined) v.backRig = C.seats.rl && !v.owned && !v.mission && Math.random() < 0.15 ? rigFor('cit') : null; var bS = v.backRig && v.driver ? free(C.seats.rr, pS === C.seats.rl ? null : C.seats.rl) : null; if (bS) seatDraw(v.backRig, v, C, bS, 0, M);
    R3.draw(gm, ATT, { m: M, tint: fpIn ? [0.75, 0.82, 0.9] : [0.82, 0.82, 0.82], alpha: fpIn ? 0.05 : 0.38 }); };
  /* the player as a passenger: in the back of a four-seater when your partner has the front seat */
  var pl0 = passLocal; passLocal = function (v) { var C = v && v.t && v.t.cls === 'car' ? cab(v.type) : null; if (C && C.seats.rr && G.ally && G.ally.inVeh === v) return C.seats.rr; return pl0.apply(this, arguments); };
  /* the player as a passenger: leaning out of the window to aim */
  var ds = drawSeated; drawSeated = function (rig, v, yaw, aim, held) { var C = v && v.t && v.t.cls === 'car' ? cab(v.type) : null; if (!C) return ds.apply(this, arguments);
    seatDraw(rig, v, C, passLocal(v), aim ? { lean: 1, yaw: yaw, held: held } : 0, null, FP && !aim); };
  /* ---- the cameras ---- */
  function eyeOf(rig) { var R = RIGS[rig] || RIGS.cumhead; return (R && R.eyeY) || 1.55; }
  var LASTA = null, OFF = 0, POFF = 0, LASTI = undefined, LASTS = null; function busy() { return window.DIR198 || window.SB198 && SB198.on || G.spray; }
  var sc0 = stepCamera; stepCamera = function (dt) { if (FP && P && !G.cut && !busy()) CAM.free = Math.max(CAM.free || 0, 0.05); var r = sc0.apply(this, arguments); pump(); if (!FP || !P || G.cut || G.mode !== 'play' || busy()) { LASTA = null; return r; }
    var yaw = CAM.yaw, pit = CAM.pit, eye, M;
    if (G.interior !== LASTI || P.state !== LASTS) { if ((P.state === 'foot' || P.state === 'enter') && (G.interior !== LASTI || LASTS === null)) CAM.pit = -0.05; LASTI = G.interior; LASTS = P.state; } /* level the view when you go through a door */
    if (!(P.state === 'car' && P.veh) && P.state !== 'pass') LASTA = null;
    if (P.state === 'foot' || P.state === 'enter') { var lift = P.swim ? -1.1 : 0; eye = [P.x + Math.sin(P.a) * 0.08, P.y + eyeOf(P.rig) - 0.05 + lift, P.z + Math.cos(P.a) * 0.08]; if (!P.aim && P.sp > 0.3) P.a = yaw; }
    else if (P.state === 'car' && P.veh) { var v = P.veh, cl = v.t.cls; M = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll); var C = cl === 'car' ? cab(v.type) : null;
      if (C) { var rig = RIGS[P.rig || 'cumhead'], sc = rig && rig.D ? seatSc(rig, C, C.old.drv) : 0.8, ey = C.old.drv[1] + 0.02 + Math.min(C.roof - 0.26 - C.old.drv[1], ((rig && rig.D ? rig.D.tor + rig.D.neck : 0.45) + 0.2) * sc); var F2 = rig && FITS[fitKey(rig, v.type)], EL = F2 && F2.eyeL; eye = EL ? mPt(M, EL[0], EL[1], EL[2]) : mPt(M, C.old.drv[0], ey, C.old.drv[2] - 0.02); }
      else if (cl === 'bike' || cl === 'board') eye = mPt(M, 0, (cl === 'board' ? 0.15 : 0.35) + eyeOf(P.rig) * 0.82, -0.05);
      else eye = mPt(M, 0, (v.t.hgt || 2) * 0.75, (v.t.len || 4) * 0.12);
      /* update 219 (his ask: "the first person camera doesn't update with the turn very well"): the view is fixed to the car, so it
         turns with it on the same frame; looking round (right stick or the mouse) is an offset from the car's nose that
         springs back when you let go */
      var base = v.a + (G.lookBack ? Math.PI : 0), fx5 = Math.sin(v.a), fz5 = Math.cos(v.a), sl5 = (groundY(v.x + fx5 * 3, v.z + fz5 * 3) - groundY(v.x - fx5 * 3, v.z - fz5 * 3)) / 6, bp = -0.05 + Math.atan(sl5) * 0.8; /* update 221: the view follows the road's slope, not the body squatting under power */ if (LASTA !== null && (CAM.free || 0) > 0.06) { OFF = angDiff(LASTA, CAM.yaw); POFF = clamp(CAM.pit - bp, -0.9, 0.7); }
      else { var k5 = Math.min(1, (dt || 0.016) * 6); OFF -= OFF * k5; POFF -= POFF * k5; } yaw = base + OFF; pit = bp + POFF; LASTA = base; CAM.yaw = yaw; CAM.pit = pit; }
    else if (P.state === 'pass' && P.passV) { var v2 = P.passV, C2 = cab(v2.type), L2 = passLocal(v2); M = MD(v2.x, v2.y, v2.z, v2.a, v2.pitch, v2.roll); var side = L2[0] > 0 ? 1 : -1;
      var rr2 = C2 && C2.seats.rl && L2[2] < C2.old.drv[2] - 0.4; eye = P.aim ? mPt(M, side * ((v2.t.wid || 1.8) / 2 + 0.2), L2[1] + 0.98, L2[2] + (rr2 ? 0.1 : 0)) : mPt(M, L2[0] * (rr2 ? 0.7 : 1), L2[1] + (C2 ? Math.min(C2.roof - (rr2 && C2.zf - C2.zb < 1.3 ? 0.3 : 0.2) - L2[1], 0.68) : 0.6), L2[2] - 0.12);
      if (!P.aim) { var b2 = v2.a; if (LASTA !== null && (CAM.free || 0) > 0.06) { OFF = angDiff(LASTA, CAM.yaw); POFF = clamp(CAM.pit + 0.06, -0.9, 0.7); } else { var k6 = Math.min(1, (dt || 0.016) * 6); OFF -= OFF * k6; POFF -= POFF * k6; } yaw = b2 + OFF; pit = -0.06 + POFF; LASTA = b2; CAM.yaw = yaw; CAM.pit = pit; } else LASTA = null; }
    if (!eye) return r; var cp = Math.cos(pit), f = [Math.sin(yaw) * cp, Math.sin(pit), Math.cos(yaw) * cp];
    CAM.x = eye[0]; CAM.y = eye[1]; CAM.z = eye[2]; CAM.at = [eye[0] + f[0] * 10, eye[1] + f[1] * 10, eye[2] + f[2] * 10]; return r; };
  var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); if (FP && P && G.mode === 'play' && !busy()) window.GLNEAR = P.state === 'foot' || P.state === 'enter' ? 0.25 : 0.2; return L; }; /* update 221: not so close, so far signs keep their depth */
  /* your own body: not drawn on foot (you are inside it), the head hidden in the car */
  var HIDE = 0, dp = drawPlayer; drawPlayer = function () { if (FP && P && (P.state === 'foot' || P.state === 'enter') && G.mode === 'play' && !busy()) return; HIDE = FP && P && G.mode === 'play' && !busy() && P.state === 'car' ? 1 : 0; try { return dp.apply(this, arguments); } finally { HIDE = 0; } };
  /* on a bike or a board in first person, your own head is not drawn (the camera is inside it) */
  var drg = drawRig; drawRig = function (rig, x, y, z, yaw, Q, o) { if (HIDE && rig === RIGS[P.rig || 'cumhead']) { var o2 = {}; for (var k in o || {}) o2[k] = o[k]; o2.head = noHead(); o = o2; } return drg.call(this, rig, x, y, z, yaw, Q, o); };
  /* a little dot in the middle of the screen in first person on foot */
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); if (!FP || !P || G.mode !== 'play' || G.cut || P.aim || KIT.menuOpen()) return; if (P.state !== 'foot') return; var c = KIT.ctx; c.fillStyle = 'rgba(241,231,208,0.8)'; c.fillRect(KIT.W / 2 - 1, KIT.H / 2 - 1, 2, 2); };
})();
