/* ---------- update 339, smooth.js (his ask: "im still getting a small touch of lag ... it should support up to 120fps") ----------
   1. The city moves on sixty times a second and always did, but it was also only DRAWN where those sixty steps left it. On a 120Hz screen every other
      picture was the same one again, and on a 60Hz screen a frame now and then showed no step or two of them: the small touch of lag.
      Now each picture is drawn between the last two steps, so it moves as often as the screen can show it. (LERP339; the loop is in the kit.)
   2. Building the streets ahead has one allowance a frame that fits the screen's speed. It used to take up to 30 thousandths in one go when you drove fast.
   3. KEEP IT SMOOTH: when the graphics chip can't keep up, the picture is made a little less sharp for a while, and sharp again when it can.
   4. FRAME RATE and SHOW FPS in the display options. ---------- */
(function () {
  if (typeof KIT === 'undefined' || !window.R3 || !R3.ok) return;
  var LS = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, SS = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  /* ================= 1. between the steps ================= */
  var POS = ['x', 'y', 'z'], ANG = ['a', 'yaw', 'pit', 'pitch', 'roll', 'yaw2', 'lean', 'rock'], LIN = ['ph', 'wheelA', 'steer', 's', 'd', 'sink', 'h', 'bank', 'rt', 'nS', 'pa', 'sP', 'rho', 'wh'], NF = POS.length + ANG.length + LIN.length, KEYS = POS.concat(ANG, LIN), PI2 = Math.PI * 2;
  var O = [], PV = new Float64Array(NF * 512), SV0 = new Float64Array(NF * 512), SW = new Float64Array(NF * 512), seen = new Set(), n = 0, on = 0, atP = null, atS = null, good = 0;
  var L = window.LERP339 = { off: 0, lists: [], n: 0 };
  function add(o) { if (n >= 512 || !o || seen.has(o)) return; seen.add(o); O[n] = o; for (var i = n * NF, k = 0; k < NF; k++) { var v = o[KEYS[k]]; PV[i + k] = typeof v === 'number' ? v : NaN; } n++; }
  var SKIP = { B: 1, T: 1, D: 1, L: 1, o: 1, sv: 1, box: 1, back: 1, M: 1, walls: 1 };
  function scan(R) { for (var k in R) { if (SKIP[k]) continue; var v = R[k]; if (!v || typeof v !== 'object') continue; if (Array.isArray(v)) { var m = v.length; if (!m || m > 160 || typeof v[0] !== 'object' || !v[0]) continue; if ((typeof v[0].x !== 'number' || typeof v[0].z !== 'number') && typeof v[0].s !== 'number') continue; for (var i = 0; i < m; i++) add(v[i]); } else if (typeof v.x === 'number' && typeof v.z === 'number') add(v); } }
  function can() { return !L.off && P && G.mode === 'play' && !G.cut && !G.ride && !G.spray && !(window.SUB307 && SUB307.ride) && P.state !== 'bus' && !(G.spz && G.spz.phase === 'ride'); }
  /* before each step: where everything is now */
  L.pre = function () { n = 0; seen.clear(); good = 0; if (!can()) return; good = 1; add(CAM); atP = CAM.at ? [CAM.at[0], CAM.at[1], CAM.at[2]] : null; add(P); var i, q, cx = CAM.x, cz = CAM.z; if (P.veh) add(P.veh);
    for (i = 0; i < VEH.length; i++) { q = VEH[i]; if (Math.abs(q.x - cx) < 240 && Math.abs(q.z - cz) < 240) add(q); } for (i = 0; i < PEDS.length; i++) { q = PEDS[i]; if (Math.abs(q.x - cx) < 110 && Math.abs(q.z - cz) < 110) add(q); }
    if (window.N322 && N322.run) { var R9 = N322.run; scan(R9); add(R9); if (R9.lp339) R9.lp339.forEach(function (l) { l.forEach(add); }); } /* what a game keeps by how far along the road it is (rt, nS, pa) goes with it */ if (G.job) scan(G.job); add(KID); add(DIVE); if (window.DRONES301) DRONES301.forEach(add); if (window.FLY322) FLY322.forEach(add); for (i = 0; i < FX.length && i < 120; i++) if (FX[i].vx !== undefined) add(FX[i]); for (i = 0; i < L.lists.length; i++) { q = L.lists[i](); if (q) q.forEach(add); } L.n = n; };
  /* before the picture: a is how far it is from the last step but one (0) to the last (1) */
  L.on = function (a) { on = 0; if (!good || !n || a >= 0.999 || !can()) return; on = 1; var c = O[0], far = Math.hypot(c.x - PV[0], c.y - PV[1], c.z - PV[2]) > 6; if (far) { on = 0; return; }
    for (var j = 0; j < n; j++) { var o = O[j], i = j * NF, k, v, p, d, mv = true; for (k = 0; k < 3; k++) { v = o[KEYS[k]]; if (typeof v === 'number' && Math.abs(v - PV[i + k]) > 5) { mv = false; break; } }
      for (k = 0; k < NF; k++) { p = PV[i + k]; SV0[i + k] = NaN; if (!mv || p !== p) continue; v = o[KEYS[k]]; if (typeof v !== 'number' || v === p) continue; d = v - p; if (k >= 3 && k < 3 + ANG.length) { if (d > Math.PI) d -= PI2 * Math.round(d / PI2); else if (d < -Math.PI) d += PI2 * Math.round(-d / PI2); if (Math.abs(d) > 1.2) continue; } else if (k >= 3 && Math.abs(d) > 3) continue; SV0[i + k] = v; SW[i + k] = o[KEYS[k]] = v - d * (1 - a); } }
    atS = CAM.at; if (atS && atP) { var w = 1 - a; CAM.at = [atS[0] - (atS[0] - atP[0]) * w, atS[1] - (atS[1] - atP[1]) * w, atS[2] - (atS[2] - atP[2]) * w]; } };
  /* after it: everything back where the step left it (and if drawing moved something, it stays moved) */
  L.done = function () { if (!on) return; on = 0; for (var j = 0; j < n; j++) { var o = O[j], i = j * NF, k, v; for (k = 0; k < NF; k++) { v = SV0[i + k]; if (v !== v) continue; var w = o[KEYS[k]]; if (w === SW[i + k]) o[KEYS[k]] = v; else if (typeof w === 'number') o[KEYS[k]] = v + (w - SW[i + k]); } } if (atS && atP) CAM.at = atS; };

  /* ================= 2. how long there is ================= */
  var F = window.FR339 = { hz: 60, ms: 16.7, cap: LS('ccn-fps', 0), show: LS('ccn-showfps', false), smooth: LS('ccn-smooth', true), k: 1, fps: 60 };
  if ([0, 120, 60, 30].indexOf(F.cap) < 0) F.cap = 0;
  var D = [], dn = 0, lastT = 0, HZ = [60, 72, 75, 90, 100, 120, 144, 165, 240];
  /* what the kit's loop tells us: the screen's own clock, every time it ticks */
  F.tick = function (t) { var d = t - lastT; lastT = t; if (d > 2 && d < 100) { D[dn++ % 90] = d; if (dn % 45 === 0) { var S = D.slice().sort(function (a, b) { return a - b; }), q = S[Math.floor(S.length * 0.2)], h = 1000 / q, b = 60; HZ.forEach(function (z) { if (Math.abs(z - h) < Math.abs(b - h)) b = z; }); F.hz = h < 50 ? 60 : b; var c = F.cap ? Math.min(F.cap, F.hz) : F.hz; F.ms = 1000 / c; } } };
  /* what there is for building things this frame, in thousandths of a second */
  F.room = function (near) { var f = Math.min(F.ms, 17) * (F.ms > 11 ? 1 : F.idle ? 1.5 : 0.7); /* on a fast screen the pictures between two steps have the time to spare */ return near ? f * 0.34 : f * 0.16; };

  /* ================= 3. keep it smooth ================= */
  /* update 343: it chased the speed of the screen, so on a 120 or 144Hz one it went soft at a perfectly good 90 pictures a second and stayed there. Now it only steps in under fifty, and never below the sharpness the game always had (see lines() in R3) */
  var STEP = [1, 0.86, 0.74], lv = 0, acc = 0, cnt = 0, was = 0, hold = 0, okT = 0, tried = 0;
  F.drawn = function (d) { /* after each picture: d thousandths since the last one */ if (d > 250) return; acc += d; cnt++; if (acc < 1400) return; var m = acc / cnt; F.fps = Math.round(1000 / m); acc = 0; cnt = 0; hold -= 1.4; if (!F.smooth) { if (lv) { lv = 0; F.k = 1; } return; } if (G.mode !== 'play' || KIT.menuOpen()) { tried = 0; return; }
    if (tried) { /* did making it softer help? if not, it is not the graphics chip that is busy, so it goes back */ tried = 0; if (m > was * 0.95) { lv--; F.k = STEP[lv]; hold = 30; return; } }
    var T = Math.max(F.ms, 16.7); if (m > T * 1.22) { okT = 0; if (hold <= 0 && lv < STEP.length - 1) { was = m; lv++; F.k = STEP[lv]; tried = 1; } } else if (m < T * 1.1) { okT += 1.4; if (okT > 6 && lv > 0 && hold <= 0) { lv--; F.k = STEP[lv]; okT = 0; hold = 10; } } else okT = 0; };
  F.level = function () { return lv; };

  /* ================= 4. the number in the corner ================= */
  var el = null; setInterval(function () { if (!F.show) { if (el) { el.remove(); el = null; } return; } if (!el) { el = document.createElement('div'); el.id = 'fps339'; el.style.cssText = 'position:absolute;left:50%;top:calc(4px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:9;font:700 12px "Archivo Narrow",sans-serif;color:#f1e7d0;background:rgba(18,4,10,.72);padding:2px 8px;border-radius:3px;pointer-events:none'; (document.getElementById('view') || document.body).appendChild(el); } el.textContent = F.fps + ' fps'; }, 500);
  F.opts = function () { return [
    { label: 'FRAME RATE', sub: 'Screen goes as fast as your screen can (120 on a 120Hz one). 60 or 30 saves battery.', hso: { k: 'choice', n: 'FRAME RATE', sec: 'DISPLAY', opts: ['SCREEN', '120', '60', '30'], get: function () { return F.cap ? String(F.cap) : 'SCREEN'; }, set: function (v) { F.cap = v === 'SCREEN' ? 0 : +v; SS('ccn-fps', F.cap); } } },
    { label: 'KEEP IT SMOOTH', sub: 'Makes the picture a little less sharp for a while when the game is struggling.', hso: { k: 'toggle', n: 'KEEP IT SMOOTH', sec: 'DISPLAY', get: function () { return F.smooth; }, set: function (v) { F.smooth = !!v; SS('ccn-smooth', F.smooth); } } },
    { label: 'SHOW FPS', sub: 'Puts the frame rate at the top of the screen.', hso: { k: 'toggle', n: 'SHOW FPS', sec: 'DISPLAY', get: function () { return F.show; }, set: function (v) { F.show = !!v; SS('ccn-showfps', F.show); } } }]; };
})();
