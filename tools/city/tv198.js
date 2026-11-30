/* ---- update 198 (his ask): the SprayStation feels like sitting down at a real console. Cumhead picks the controller up
   off the coffee table and sits down on the sofa, the camera moves in to the telly, the SprayStation starts up on its
   screen (the set powers on, static, the droplet falls and the logo comes in with its chime), then the game select: the
   covers of the cartridges you own on a carousel you move through with the stick, the arrows, a swipe or a tap. The game
   you pick plays inside the telly, with the frame of the TV from Hunter Seriph's channel round it the whole time.
   Hold Select (Esc, two fingers) in a game to go back to the select screen; B (Esc) on the select screen gets you up off
   the sofa. The same director moves the camera for the chapter scenes in the Clubhouse (see the chapter block). ---- */
(function () {
  var SCR = { l: 158 / 1671, t: 62 / 941, w: (1345 - 158) / 1671, h: (840 - 62) / 941 };
  /* ---- the director: scripted camera and pose in the Clubhouse ---- */
  window.DIR198 = null;
  var sc = stepCamera; stepCamera = function (dt) { var r = sc.apply(this, arguments); var D = DIR198; if (!D) return r; D.t += dt; var c = D.cam(D.t);
    CAM.x = c[0]; CAM.y = c[1]; CAM.z = c[2]; CAM.at = c[3]; CAM.snap = 1; if (D.step) D.step(D.t, dt); return r; };
  var sf = stepFoot; stepFoot = function (dt) { if (DIR198 || SB.on) { P.vx = P.vz = 0; P.sp = 0; return; } return sf.apply(this, arguments); };
  var po = poseOfPlayer; poseOfPlayer = function () { var D = DIR198; if (D && D.pose) { var Q = D.pose(D.t); if (Q) return Q; } return po.apply(this, arguments); };
  var dp = drawPlayer; drawPlayer = function () { dp.apply(this, arguments); var D = DIR198; if (D && D.prop) D.prop(D.t); };
  function lerp(a, b, k) { return a + (b - a) * k; } function ease(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
  function mixCam(A, B, k) { k = ease(k); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k), [lerp(A[3][0], B[3][0], k), lerp(A[3][1], B[3][1], k), lerp(A[3][2], B[3][2], k)]]; }
  window.DIRMIX198 = mixCam;
  var PADM = null; function padMesh() { if (PADM) return PADM; var m = new R3.Mesh(); boxC(m, -0.09, -0.02, -0.04, 0.09, 0.02, 0.04, '#12040a'); ell(m, -0.08, 0, -0.01, 0.05, 0.025, 0.05, '#12040a', 6, 3); ell(m, 0.08, 0, -0.01, 0.05, 0.025, 0.05, '#12040a', 6, 3); boxC(m, 0.03, 0.02, 0, 0.05, 0.026, 0.02, '#c4121c'); boxC(m, -0.06, 0.02, 0, -0.03, 0.026, 0.02, '#f1e7d0'); PADM = m.upload(); return PADM; }
  window.SPRAYPAD198 = padMesh;
  /* where the sofa and the telly are */
  function room() { var I = G.interior, C = I && I.RM && I.RM.club; if (!C) return null; return { sx: C.sofa.x, sz: C.sofa.z, tvx: 0.62, tvy: 1.3, tvz: C.sofa.z }; }
  window.CLUBROOM198 = room;

  /* ---- the console ---- */
  var SB = window.SB198 = { on: 0, phase: '', el: null, cv: null, g: null, t: 0, sel: 0, items: [], raf: 0, last: 0, keys: {}, pad: {}, mx: 0, hint: 0 };
  function own() { SV.carts = SV.carts || {}; return Object.keys(SPRAYGAMES).filter(function (g) { return SV.carts[g]; }); }
  function build() { if (SB.el) return; var el = document.createElement('div'); el.id = 'sprayTV';
    el.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;display:none;opacity:0;transition:opacity .35s;touch-action:none';
    el.innerHTML = '<div id="stvBox" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">'
      + '<div id="stvScr" style="position:absolute;left:' + SCR.l * 100 + '%;top:' + SCR.t * 100 + '%;width:' + SCR.w * 100 + '%;height:' + SCR.h * 100 + '%;background:#000;overflow:hidden;border-radius:4% / 6%">'
      + '<canvas id="stvCv" width="640" height="420" style="position:absolute;inset:0;width:100%;height:100%"></canvas>'
      + '<iframe id="stvF" style="position:absolute;inset:0;width:100%;height:100%;border:0;display:none;background:#000" allow="autoplay; fullscreen; gamepad"></iframe>'
      + '<div id="stvGlass" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.06),rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)"></div></div>'
      + '<img src="../assets/tv-frame.webp" alt="" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none">'
      + '<div id="stvNote" style="position:absolute;left:0;right:0;bottom:1.5%;text-align:center;font:600 13px \'Archivo Narrow\',sans-serif;color:#f1e7d0;opacity:0;transition:opacity .6s;text-shadow:0 1px 3px #000;pointer-events:none"></div></div>';
    document.body.appendChild(el); SB.el = el; SB.cv = el.querySelector('#stvCv'); SB.f = el.querySelector('#stvF');
    function fit() { var b = el.querySelector('#stvBox'), W = innerWidth, H = innerHeight, k = Math.min(W / 1671, H / 941); b.style.width = 1671 * k + 'px'; b.style.height = 941 * k + 'px'; } fit(); addEventListener('resize', fit);
    var tx0 = null; SB.cv.addEventListener('pointerdown', function (e) { tx0 = [e.clientX, e.clientY, Date.now()]; });
    SB.cv.addEventListener('pointerup', function (e) { if (!tx0) return; var r = SB.cv.getBoundingClientRect(), dx = e.clientX - tx0[0]; if (Math.abs(dx) > 30) { move(dx < 0 ? 1 : -1); } else { var u = (e.clientX - r.left) / r.width; if (SB.phase !== 'menu') key('Enter'); else if (u < 0.3) move(-1); else if (u > 0.7) move(1); else key('Enter'); } tx0 = null; });
    // the game's own keys: Esc held leaves it (as the SprayStation always did)
    SB.f.onload = function () { try { var cw = SB.f.contentWindow; cw.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Backspace') SPH.key = 1; }, true); cw.addEventListener('keyup', function (e) { if (e.key === 'Escape' || e.key === 'Backspace') SPH.key = 0; }, true);
      cw.addEventListener('touchstart', function (e) { SPH.touch = e.touches.length >= 2 ? 1 : 0; }, true); cw.addEventListener('touchend', function (e) { SPH.touch = e.touches.length >= 2 ? 1 : 0; }, true); cw.focus(); } catch (x) {} }; }
  // keys go to the console (not the game) while it is on, except inside a game
  addEventListener('keydown', function (e) { if (!SB.on || SB.phase === 'game') return; SB.keys[e.key] = 1; if (SB.phase === 'boot' || SB.phase === 'menu') key(e.key); e.stopImmediatePropagation(); e.preventDefault(); }, true);
  addEventListener('keyup', function (e) { if (!SB.on || SB.phase === 'game') return; SB.keys[e.key] = 0; e.stopImmediatePropagation(); }, true);
  function note(s, ms) { var n = SB.el.querySelector('#stvNote'); n.textContent = s; n.style.opacity = '1'; clearTimeout(note.t); note.t = setTimeout(function () { n.style.opacity = '0'; }, ms || 5000); }
  /* sound: a little console chime made on the spot */
  var AC = null; function chime() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime; [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.42]].forEach(function (n) { var o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(0, t + n[1]); g.gain.linearRampToValueAtTime(0.16, t + n[1] + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + n[1] + 1.4); o.connect(g); g.connect(AC.destination); o.start(t + n[1]); o.stop(t + n[1] + 1.5); }); } catch (e) {} }
  function blip(f) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f || 660; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.13); } catch (e) {} }

  /* ---- 1: pick up the pad, sit down, the camera goes to the telly ---- */
  function start() { var R = room(); if (!R) return; SB.on = 1; SB.phase = 'sit'; KIT.closeMenu();
    P.x = R.sx; P.z = R.sz; P.y = 0; P.a = -Math.PI / 2; var back = [R.sx + 3.2, 2.3, R.sz + 2.2, [R.tvx, 1.1, R.tvz]], side = [R.sx + 1.6, 1.7, R.sz - 1.8, [R.sx - 1.2, 0.9, R.sz]], tv = [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]];
    DIR198 = { t: 0, cam: function (t) { return t < 1.6 ? mixCam(side, back, t / 1.6) : mixCam(back, tv, (t - 1.6) / 1.4); },
      pose: function (t) { var Q = pose0(); if (t < 0.7) { var k = Math.sin(Math.min(1, t / 0.7) * Math.PI); Q.lean = 0.7 * k; Q.sh[0] = [0.3 + 1.2 * k, 0.2, 0]; Q.sh[1] = [0.3 + 1.2 * k, -0.2, 0]; Q.el[0] = Q.el[1] = 0.3; return Q; }
        poseSit(Q); var k2 = Math.min(1, (t - 0.7) / 0.6); Q.y = -0.45 * k2; Q.sh[0] = [1.0, 0.35, 0]; Q.sh[1] = [1.0, -0.35, 0]; Q.el[0] = Q.el[1] = 1.4; return Q; },
      prop: function (t) { var a = P.a, k = t < 0.7 ? 0 : 1, hx = P.x + Math.sin(a) * (0.32 + (1 - k) * 0.4), hz = P.z + Math.cos(a) * (0.32 + (1 - k) * 0.4), hy = t < 0.7 ? 0.45 : P.y + 0.55; R3.draw(padMesh(), ATT, { m: MD(hx, hy, hz, a, -0.5, 0) }); },
      step: function (t) { P.x = R.sx; P.z = R.sz; P.a = -Math.PI / 2; if (t > 3.0 && SB.phase === 'sit') boot(); } }; sfx.play('select'); }
  /* ---- 2: the screen ---- */
  function boot() { build(); SB.phase = 'boot'; SB.t = 0; SB.items = own(); SB.items.push('__where'); SB.sel = Math.min(SB.sel, SB.items.length - 1);
    G.spray = { menu: 1, tv: 1 }; try { music.stop(); } catch (e) {} if (window.HSPad && HSPad.audioPause) HSPad.audioPause(true);
    SB.el.style.display = 'block'; requestAnimationFrame(function () { SB.el.style.opacity = '1'; }); SB.f.style.display = 'none'; SB.cv.style.display = 'block'; SB.last = 0; cancelAnimationFrame(SB.raf); SB.raf = requestAnimationFrame(loop);
    SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } }
  function move(d) { if (SB.phase === 'boot') { SB.t = Math.max(SB.t, 3.4); return; } if (SB.phase !== 'menu') return; SB.sel = (SB.sel + d + SB.items.length) % SB.items.length; SB.mx = d; blip(d > 0 ? 700 : 600); }
  function key(k) { if (k === 'ArrowLeft' || k === 'a' || k === 'A') move(-1); else if (k === 'ArrowRight' || k === 'd' || k === 'D') move(1);
    else if (k === 'Enter' || k === ' ' || k === 'z' || k === 'Z' || k === 'Shift') { if (SB.phase === 'boot') SB.t = Math.max(SB.t, 3.4); else if (SB.phase === 'menu') pickIt(); }
    else if (k === 'Escape' || k === 'Backspace' || k === 'x' || k === 'X' || k === 'c') { if (SB.phase === 'menu' || SB.phase === 'boot') leave(); } }
  function pickIt() { var g = SB.items[SB.sel]; if (g === '__where') { var ids = Object.keys(ARCADES).filter(function (a) { return SHOPS[a]; }); var a = ids[Math.floor(Math.random() * ids.length)]; if (a) { var d = doorOf(SHOPS[a].b); SV.way = [d.x, d.z]; } note('Waypoint set to one of Potbelly\'s arcades. He sells the cartridges.'); blip(880); return; }
    SB.phase = 'insert'; SB.t = 0; SB.g = g; chime(); }
  function play(g) { SB.phase = 'game'; var Gm = SPRAYGAMES[g]; SB.cv.style.display = 'none'; SB.f.style.display = 'block'; SB.f.src = Gm[1]; G.spray = { g: g, how: 'console', tv: 1 }; SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } note('HOLD SELECT / ESC TO TURN OFF THE GAME', 6000); }
  function leave() { SB.phase = 'off'; SB.el.style.opacity = '0'; setTimeout(function () { if (SB.phase === 'off') { SB.el.style.display = 'none'; SB.f.src = 'about:blank'; } }, 380); cancelAnimationFrame(SB.raf); G.spray = null; if (window.HSPad && HSPad.audioPause) HSPad.audioPause(false);
    var R = room(); if (!R) { SB.on = 0; DIR198 = null; return; } var tv = [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]], back = [R.sx + 3.2, 2.3, R.sz + 2.2, [R.tvx, 1.1, R.tvz]];
    DIR198 = { t: 0, cam: function (t) { return mixCam(tv, back, t / 1.1); }, pose: function (t) { var Q = pose0(); poseSit(Q); Q.y = -0.45 * (1 - ease((t - 0.8) / 0.5)); return Q; }, step: function (t) { if (t > 1.4) { DIR198 = null; SB.on = 0; P.x = R.sx + 0.9; P.z = R.sz; P.a = Math.PI / 2; CAM.snap = 1; } } }; try { window.focus(); } catch (e) {} }
  /* leaving a game (held Select) goes back to the select screen */
  var scl = sprayClose; sprayClose = function () { if (G.spray && G.spray.tv) { if (SB.phase === 'game') { SB.f.src = 'about:blank'; SB.f.style.display = 'none'; SB.cv.style.display = 'block'; SB.phase = 'menu'; SB.t = 3.6; G.spray = { menu: 1, tv: 1 }; SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } try { window.focus(); } catch (e) {} SB.last = 0; SB.raf = requestAnimationFrame(loop); return; } leave(); return; } return scl.apply(this, arguments); };
  var sm0 = sprayMenu; sprayMenu = function () { if (room()) start(); else return sm0.apply(this, arguments); };
  /* the pad, read straight off the controller while the screen is up */
  function pads() { var gp = []; try { gp = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) {} var any = {}; for (var i = 0; i < gp.length; i++) { var p = gp[i]; if (!p) continue;
      var ax = p.axes[0] || 0; if (ax < -0.55 || p.buttons[14] && p.buttons[14].pressed) any.l = 1; if (ax > 0.55 || p.buttons[15] && p.buttons[15].pressed) any.r = 1; if (p.buttons[0] && p.buttons[0].pressed) any.a = 1; if (p.buttons[1] && p.buttons[1].pressed) any.b = 1; if (p.buttons[9] && p.buttons[9].pressed) any.a = 1; }
    ['l', 'r', 'a', 'b'].forEach(function (k) { if (any[k] && !SB.pad[k]) { if (k === 'l') move(-1); else if (k === 'r') move(1); else if (k === 'a') key('Enter'); else key('Escape'); } SB.pad[k] = any[k]; }); }
  /* ---- the screen's pictures ---- */
  var IMG = {}; function cover(g) { if (IMG[g]) return IMG[g]; var im = new Image(); im.src = '../assets/cover-' + (GAMEART[g] ? GAMEART[g][0] : g) + '.webp'; IMG[g] = im; return im; }
  function loop(ts) { if (!SB.on || SB.phase === 'off' || SB.phase === 'game') return; var dt = SB.last ? Math.min(0.1, (ts - SB.last) / 1000) : 0; SB.last = ts; SB.t += dt; pads();
    var c = SB.cv.getContext('2d'), W = SB.cv.width, H = SB.cv.height, t = SB.t; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (SB.phase === 'boot') { drawBoot(c, W, H, t); if (t > 4.2) { SB.phase = 'menu'; SB.t = 0; } }
    else if (SB.phase === 'menu') drawMenu(c, W, H, t, 1);
    else if (SB.phase === 'insert') { drawMenu(c, W, H, t + 9, Math.max(0, 1 - t / 0.5)); drawInsert(c, W, H, t); if (t > 1.6) { play(SB.g); return; } }
    // scan lines over everything
    c.globalAlpha = 0.08; c.fillStyle = '#000'; for (var y = 0; y < H; y += 3) c.fillRect(0, y, W, 1); c.globalAlpha = 1;
    SB.raf = requestAnimationFrame(loop); }
  function drop(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -1.3); c.bezierCurveTo(0.35, -0.6, 0.9, -0.1, 0.9, 0.35); c.arc(0, 0.35, 0.9, 0, Math.PI); c.bezierCurveTo(-0.9, -0.1, -0.35, -0.6, 0, -1.3); c.fillStyle = col; c.fill(); c.restore(); }
  function drawBoot(c, W, H, t) {
    if (t < 0.45) { var k = t / 0.45, h = Math.max(2, H * k * k); c.fillStyle = '#e8f0ff'; c.globalAlpha = 1 - k * 0.6; c.fillRect(W / 2 - W * Math.min(1, k * 3) / 2, H / 2 - h / 2, W * Math.min(1, k * 3), h); c.globalAlpha = 1; return; }
    if (t < 1.05) { var id = c.createImageData(160, 105); for (var i = 0; i < id.data.length; i += 4) { var v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } var tmp = drawBoot.tmp || (drawBoot.tmp = document.createElement('canvas')); tmp.width = 160; tmp.height = 105; tmp.getContext('2d').putImageData(id, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(tmp, 0, 0, W, H); return; }
    var u = t - 1.05; var gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7); gr.addColorStop(0, '#2a0610'); gr.addColorStop(1, '#000'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    // the droplet falls and splashes
    var dy = Math.min(H * 0.42, -40 + u * u * 900); if (u < 0.55) drop(c, W / 2, dy, 26, '#c4121c');
    if (u >= 0.55) { var s = u - 0.55; if (s === s && s < 0.3) chimeOnce(); c.strokeStyle = 'rgba(255,38,48,' + Math.max(0, 1 - s / 0.9) + ')'; c.lineWidth = 3; for (var r = 0; r < 3; r++) { c.beginPath(); c.ellipse(W / 2, H * 0.42 + 10, 20 + s * 260 + r * 22, (20 + s * 260 + r * 22) * 0.22, 0, 0, 6.283); c.stroke(); }
      for (var p = 0; p < 10; p++) { var a = p / 10 * Math.PI, sp = 160 + p * 13; drop(c, W / 2 + Math.cos(a) * sp * s, H * 0.42 - Math.sin(a) * sp * s + 300 * s * s, 4 * Math.max(0, 1 - s / 0.8), '#ff2630'); }
      var k2 = Math.min(1, s / 0.6), L = 'SPRAYSTATION'; c.font = 'bold 56px "Pirata One", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; var tw = c.measureText(L).width, x0 = W / 2 - tw / 2;
      for (var i = 0; i < L.length; i++) { var lk = Math.max(0, Math.min(1, (s - i * 0.045) / 0.35)); if (!lk) continue; var lx = x0 + c.measureText(L.slice(0, i)).width + c.measureText(L[i]).width / 2; c.globalAlpha = lk; c.shadowColor = '#ff2630'; c.shadowBlur = 18 * lk; c.fillStyle = i < 5 ? '#ff2630' : '#f1e7d0'; c.fillText(L[i], lx, H * 0.42 + (1 - lk) * 40); }
      c.shadowBlur = 0; c.globalAlpha = Math.max(0, Math.min(1, (s - 0.9) / 0.4)); c.font = '600 15px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; c.fillText('HUNTER SERIPH ENTERTAINMENT', W / 2, H * 0.42 + 46);
      var sh = (s - 1.2) / 0.8; if (sh > 0 && sh < 1) { c.globalCompositeOperation = 'lighter'; var gx = -100 + sh * (W + 200), g2 = c.createLinearGradient(gx - 60, 0, gx + 60, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(0.5, 'rgba(255,220,220,0.35)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, H * 0.3, W, H * 0.25); c.globalCompositeOperation = 'source-over'; }
      c.globalAlpha = 1; } }
  var chimed = 0; function chimeOnce() { if (chimed && SB.t - chimed < 3) return; chimed = SB.t; chime(); }
  function drawMenu(c, W, H, t, alpha) { c.globalAlpha = alpha; var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1a0208'); bg.addColorStop(1, '#050103'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 14; i++) { var px = (i * 97 + t * (12 + i % 5 * 6)) % (W + 40) - 20, py = H - ((i * 53 + t * (18 + i % 4 * 7)) % (H + 40)) + 20; c.globalAlpha = alpha * 0.16; drop(c, px, py, 5 + i % 4 * 2, '#ff2630'); }
    c.globalAlpha = alpha; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = 'bold 24px "Pirata One", serif'; c.fillStyle = '#ff2630'; c.fillText('SPRAY', 22, 26); c.fillStyle = '#f1e7d0'; c.fillText('STATION', 22 + c.measureText('SPRAY').width, 26);
    c.textAlign = 'right'; c.font = '600 14px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; var hh = Math.floor(G.time || 0), mm = Math.floor(((G.time || 0) % 1) * 60); c.fillText((hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm, W - 22, 26);
    c.fillStyle = 'rgba(255,38,48,.5)'; c.fillRect(22, 44, W - 44, 1);
    var N = SB.items.length; SB.anim = (SB.anim === undefined ? SB.sel : SB.anim); SB.anim += (SB.sel - SB.anim) * Math.min(1, 0.18); if (Math.abs(SB.sel - SB.anim) > N / 2) SB.anim = SB.sel;
    for (var j = -3; j <= 3; j++) { var idx = ((Math.round(SB.anim) + j) % N + N) % N, off = idx - SB.anim; if (off > N / 2) off -= N; if (off < -N / 2) off += N; if (Math.abs(off) > 3.2) continue;
      var sc = Math.max(0.45, 1 - Math.abs(off) * 0.22), cw = 150 * sc, ch = 205 * sc, cx = W / 2 + off * 150, cy = H * 0.5 + Math.abs(off) * 10;
      c.save(); c.globalAlpha = alpha * (Math.abs(off) < 0.5 ? 1 : 0.55); var g = SB.items[idx];
      if (Math.abs(off) < 0.5) { c.shadowColor = '#ff2630'; c.shadowBlur = 24 + 8 * Math.sin(t * 4); }
      c.fillStyle = '#12040a'; c.fillRect(cx - cw / 2 - 4, cy - ch / 2 - 4, cw + 8, ch + 8); c.shadowBlur = 0;
      if (g === '__where') { c.fillStyle = '#2a0a10'; c.fillRect(cx - cw / 2, cy - ch / 2, cw, ch); c.fillStyle = '#ffe36a'; c.textAlign = 'center'; c.font = 'bold ' + Math.round(17 * sc) + 'px "Archivo Narrow", sans-serif'; c.fillText(own().length ? 'MORE GAMES' : 'NO GAMES YET', cx, cy - 14 * sc); c.font = Math.round(13 * sc) + 'px "Archivo Narrow", sans-serif'; c.fillStyle = '#f1e7d0'; c.fillText('Find Potbelly\'s', cx, cy + 10 * sc); c.fillText('arcades', cx, cy + 26 * sc); }
      else { var im = cover(g); if (im.complete && im.naturalWidth) c.drawImage(im, cx - cw / 2, cy - ch / 2, cw, ch); else { var A = GAMEART[g] || ['', '#2a0a10', '#ffe36a']; c.fillStyle = A[1]; c.fillRect(cx - cw / 2, cy - ch / 2, cw, ch); c.fillStyle = A[2]; c.textAlign = 'center'; c.font = 'bold 14px "Archivo Narrow", sans-serif'; c.fillText(SPRAYGAMES[g][0], cx, cy); } }
      if (Math.abs(off) < 0.5) { c.strokeStyle = '#ff2630'; c.lineWidth = 3; c.strokeRect(cx - cw / 2 - 4, cy - ch / 2 - 4, cw + 8, ch + 8); } c.restore(); }
    var g0 = SB.items[SB.sel]; c.globalAlpha = alpha; c.textAlign = 'center'; c.font = 'bold 22px "Archivo Narrow", sans-serif'; c.fillStyle = '#f1e7d0'; c.fillText(g0 === '__where' ? 'WHERE ARE THE ARCADES?' : SPRAYGAMES[g0][0].toUpperCase(), W / 2, H - 52);
    c.font = '600 13px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; c.fillText('◀ ▶ CHOOSE     A / ENTER  ' + (g0 === '__where' ? 'SET A WAYPOINT' : 'PLAY') + '     B / ESC  GET UP', W / 2, H - 26);
    c.fillText((SB.items.length - 1) + ' OF ' + Object.keys(SPRAYGAMES).length + ' CARTRIDGES', W / 2, 62); c.globalAlpha = 1; }
  function drawInsert(c, W, H, t) { var g = SB.g, k = Math.min(1, t / 0.6), cw = 150 + 40 * k, ch = 205 + 55 * k, y = H * 0.5 - k * 10; c.globalAlpha = 1; var im = cover(g); if (im.complete && im.naturalWidth) c.drawImage(im, W / 2 - cw / 2, y - ch / 2, cw, ch);
    if (t > 0.6) { var f = Math.min(1, (t - 0.6) / 0.6); c.fillStyle = 'rgba(0,0,0,' + f + ')'; c.fillRect(0, 0, W, H); c.fillStyle = '#ff2630'; c.textAlign = 'center'; c.font = 'bold 18px "Archivo Narrow", sans-serif'; c.globalAlpha = f; c.fillText('LOADING ' + SPRAYGAMES[g][0].toUpperCase() + '...', W / 2, H / 2); c.fillRect(W / 2 - 100, H / 2 + 20, 200 * Math.min(1, (t - 0.6) / 1.0), 3); c.globalAlpha = 1; } }
})();
