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
  function room() { var R = room0(); if (R) { var RM = G.interior.RM; if (RM.crt && window.CRTCAM223) { R.cam = CRTCAM223(RM.crt); R.tvx = RM.crt.x; R.tvy = R.cam[1]; R.tvz = RM.crt.z; } } return R; }
  function room0() { var I = G.interior, RM = I && I.RM, C = RM && RM.club;
    /* update 217 (his ask): every SprayStation works like the Clubhouse one: your flat upstairs, and the houses you buy */
    if (RM && I.flat && RM.flat && RM.flat.sofa) { var F = RM.flat; return { sx: F.sofa.x + 0.1, sz: F.sofa.z, tvx: 0.6, tvy: 1.36, tvz: F.sofa.z, up: F.sofa.x }; }
    if (!C && RM && RM.tv && ROOMS[I.key] && ROOMS[I.key].place === 'home') { var T = RM.tv; return { sx: 4.0, sz: T.z, tvx: T.x + 0.02, tvy: (T.y0 + T.y1) / 2, tvz: T.z, up: 3.9 }; }
    if (!C) return null; return { sx: C.sofa.x, sz: C.sofa.z, tvx: 0.62, tvy: 1.3, tvz: C.sofa.z }; }
  window.CLUBROOM198 = room;

  /* ---- the console ---- */
  var SB = window.SB198 = { on: 0, phase: '', el: null, cv: null, g: null, t: 0, sel: 0, items: [], raf: 0, last: 0, keys: {}, pad: {}, mx: 0, hint: 0 };
  function own() { SV.carts = SV.carts || {}; return Object.keys(SPRAYGAMES).filter(function (g) { return SV.carts[g]; }); }
  function build() { if (SB.el) return; var el = document.createElement('div'); el.id = 'sprayTV';
    el.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;display:none;opacity:0;transition:opacity .35s;touch-action:none';
    el.innerHTML = '<div id="stvBox" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"><div id="stvBezel" style="position:absolute;inset:0;display:none;pointer-events:none"></div>'
      + '<div id="stvScr" style="position:absolute;left:' + SCR.l * 100 + '%;top:' + SCR.t * 100 + '%;width:' + SCR.w * 100 + '%;height:' + SCR.h * 100 + '%;background:#000;overflow:hidden;border-radius:4% / 6%">'
      + '<canvas id="stvCv" width="640" height="420" style="position:absolute;inset:0;width:100%;height:100%"></canvas>'
      + '<iframe id="stvF" style="position:absolute;inset:0;width:100%;height:100%;border:0;display:none;background:#000" allow="autoplay; fullscreen; gamepad"></iframe>'
      + '<div id="stvGlass" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.06),rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)"></div></div>'
      + '<img id="stvFrame" src="../assets/tv-frame.webp" alt="" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none">'
      + '<div id="stvNote" style="position:absolute;left:0;right:0;bottom:1.5%;text-align:center;font:600 13px \'Archivo Narrow\',sans-serif;color:#f1e7d0;opacity:0;transition:opacity .6s;text-shadow:0 1px 3px #000;pointer-events:none"></div></div>';
    document.body.appendChild(el); SB.el = el; SB.cv = el.querySelector('#stvCv'); SB.f = el.querySelector('#stvF');
    function fit() { var b = el.querySelector('#stvBox'), W = innerWidth, H = innerHeight, k = Math.min(W / 1671, H / 941); b.style.width = 1671 * k + 'px'; b.style.height = 941 * k + 'px'; } fit(); addEventListener('resize', fit);
    var tx0 = null; SB.cv.addEventListener('pointerdown', function (e) { tx0 = [e.clientX, e.clientY, Date.now()]; });
    SB.cv.addEventListener('pointerup', function (e) { if (!tx0) return; var r = SB.cv.getBoundingClientRect(), dx = e.clientX - tx0[0]; if (Math.abs(dx) > 30) { move(dx < 0 ? 1 : -1); } else { var u = (e.clientX - r.left) / r.width; if (SB.phase === 'menu' && !SB.cab && SB.cells) { var px = u * SB.cv.width, py = (e.clientY - r.top) / r.height * SB.cv.height, hit = -1; SB.cells.forEach(function (q, i) { if (q && px >= q[0] && px < q[0] + q[2] && py >= q[1] && py < q[1] + q[3]) hit = i; }); if (hit >= 0) { if (hit === SB.sel) key('Enter'); else { SB.sel = hit; blip(700); } } tx0 = null; return; } if (SB.phase !== 'menu') key('Enter'); else if (u < 0.3) move(-1); else if (u > 0.7) move(1); else key('Enter'); } tx0 = null; });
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
    P.x = R.sx; P.z = R.sz; P.y = 0; P.a = -Math.PI / 2; var back = [R.sx + 3.2, 2.3, R.sz + 2.2, [R.tvx, 1.1, R.tvz]], side = [R.sx + 1.6, 1.7, R.sz - 1.8, [R.sx - 1.2, 0.9, R.sz]], tv = R.cam || [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]];
    DIR198 = { t: 0, cam: function (t) { return t < 1.6 ? mixCam(side, back, t / 1.6) : mixCam(back, tv, (t - 1.6) / 1.4); },
      pose: function (t) { var Q = pose0(); if (t < 0.7) { var k = Math.sin(Math.min(1, t / 0.7) * Math.PI); Q.lean = 0.7 * k; Q.sh[0] = [0.3 + 1.2 * k, 0.2, 0]; Q.sh[1] = [0.3 + 1.2 * k, -0.2, 0]; Q.el[0] = Q.el[1] = 0.3; return Q; }
        poseSit(Q); var k2 = Math.min(1, (t - 0.7) / 0.6); Q.y = -0.45 * k2; Q.sh[0] = [1.0, 0.35, 0]; Q.sh[1] = [1.0, -0.35, 0]; Q.el[0] = Q.el[1] = 1.4; return Q; },
      prop: function (t) { var a = P.a, k = t < 0.7 ? 0 : 1, hx = P.x + Math.sin(a) * (0.32 + (1 - k) * 0.4), hz = P.z + Math.cos(a) * (0.32 + (1 - k) * 0.4), hy = t < 0.7 ? 0.45 : P.y + 0.55; R3.draw(padMesh(), ATT, { m: MD(hx, hy, hz, a, -0.5, 0) }); },
      step: function (t) { P.x = R.sx; P.z = R.sz; P.a = -Math.PI / 2; if (t > 3.0 && SB.phase === 'sit') boot(); } }; sfx.play('select'); }
  /* ---- 2: the screen ---- */
  function boot() { build(); SB.phase = 'boot'; SB.t = 0; SB.items = Object.keys(SPRAYGAMES); SB.sel = Math.min(SB.sel, SB.items.length - 1); if (!SV.carts || !SV.carts[SB.items[SB.sel]]) { var o0 = SB.items.filter(function (g) { return SV.carts && SV.carts[g]; })[0]; if (o0) SB.sel = SB.items.indexOf(o0); }
    G.spray = { menu: 1, tv: 1 }; try { music.stop(); } catch (e) {} if (window.HSPad && HSPad.audioPause) HSPad.audioPause(true);
    SB.el.style.display = 'block'; requestAnimationFrame(function () { SB.el.style.opacity = '1'; }); SB.f.style.display = 'none'; SB.cv.style.display = 'block'; SB.last = 0; cancelAnimationFrame(SB.raf); SB.raf = requestAnimationFrame(loop);
    SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } }
  function vmove(d) { if (SB.phase !== 'menu' || SB.cab) return; var n = SB.items.length, r = SB.sel + d * 8; if (r < 0 || r >= n) { if (d > 0 && Math.floor(SB.sel / 8) < Math.floor((n - 1) / 8)) r = n - 1; else return; } SB.sel = r; blip(d > 0 ? 560 : 760); }
  function move(d) { if (SB.phase === 'boot') { SB.t = Math.max(SB.t, 3.4); return; } if (SB.phase !== 'menu') return; SB.sel = (SB.sel + d + SB.items.length) % SB.items.length; SB.mx = d; blip(d > 0 ? 700 : 600); }
  function key(k) { if (!SB.cab && (k === 'ArrowUp' || k === 'w' || k === 'W')) { vmove(-1); return; } if (!SB.cab && (k === 'ArrowDown' || k === 's' || k === 'S')) { vmove(1); return; } if (k === 'ArrowLeft' || k === 'a' || k === 'A' || SB.cab && (k === 'ArrowUp' || k === 'w' || k === 'W')) move(-1); else if (k === 'ArrowRight' || k === 'd' || k === 'D' || SB.cab && (k === 'ArrowDown' || k === 's' || k === 'S')) move(1);
    else if (k === 'Enter' || k === ' ' || k === 'z' || k === 'Z' || k === 'Shift') { if (SB.phase === 'boot') SB.t = Math.max(SB.t, 3.4); else if (SB.phase === 'menu') pickIt(); }
    else if (k === 'Escape' || k === 'Backspace' || k === 'x' || k === 'X' || k === 'c') { if (SB.phase === 'menu' || SB.phase === 'boot') leave(); } }
  function pickIt() { var g = SB.items[SB.sel]; if (SB.cab) { cabPick(g); return; } if (g !== '__where' && !(SV.carts && SV.carts[g])) { var sell = Object.keys(ARCADES).filter(function (a) { return SHOPS[a] && ARCADES[a].games.indexOf(g) >= 0; }); var a1 = sell[0] || Object.keys(ARCADES).filter(function (a) { return SHOPS[a]; })[0]; if (a1) { var d1 = doorOf(SHOPS[a1].b); SV.way = [d1.x, d1.z]; } note('You haven\'t got ' + SPRAYGAMES[g][0] + '. Waypoint set to ' + (a1 ? ARCADES[a1].name : 'Potbelly\'s') + ': Potbelly sells the cartridge.'); blip(880); return; }
    if (g === '__where') { var ids = Object.keys(ARCADES).filter(function (a) { return SHOPS[a]; }); var a = ids[Math.floor(Math.random() * ids.length)]; if (a) { var d = doorOf(SHOPS[a].b); SV.way = [d.x, d.z]; } note('Waypoint set to one of Potbelly\'s arcades. He sells the cartridges.'); blip(880); return; }
    SB.phase = 'insert'; SB.t = 0; SB.g = g; chime(); }
  function play(g) { SB.phase = 'game'; var Gm = SPRAYGAMES[g]; SB.cv.style.display = 'none'; SB.f.style.display = 'block'; SB.f.src = Gm[1]; G.spray = { g: g, how: SB.cab ? 'cabinet' : 'console', tv: 1 }; SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } note('HOLD SELECT / ESC TO TURN OFF THE GAME', 6000); }
  function leave() { SB.phase = 'off'; SB.el.style.opacity = '0'; setTimeout(function () { if (SB.phase === 'off') { SB.el.style.display = 'none'; SB.f.src = 'about:blank'; } }, 380); cancelAnimationFrame(SB.raf); G.spray = null; if (window.HSPad && HSPad.audioPause) HSPad.audioPause(false);
    if (SB.cab) { leaveCab(); return; }
    var R = room(); if (!R) { SB.on = 0; DIR198 = null; return; } var tv = R.cam || [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]], back = [R.sx + 3.2, 2.3, R.sz + 2.2, [R.tvx, 1.1, R.tvz]];
    DIR198 = { t: 0, cam: function (t) { return mixCam(tv, back, t / 1.1); }, pose: function (t) { var Q = pose0(); poseSit(Q); Q.y = -0.45 * (1 - ease((t - 0.8) / 0.5)); return Q; }, step: function (t) { if (t > 1.4) { DIR198 = null; SB.on = 0; P.x = R.up != null ? R.up : R.sx + 0.9; P.z = R.sz; P.a = Math.PI / 2; CAM.snap = 1; } } }; try { window.focus(); } catch (e) {} }
  /* leaving a game (held Select) goes back to the select screen */
  var scl = sprayClose; sprayClose = function () { if (G.spray && G.spray.tv) { if (SB.phase === 'game') { SB.f.src = 'about:blank'; SB.f.style.display = 'none'; SB.cv.style.display = 'block'; SB.phase = 'menu'; SB.t = 3.6; G.spray = { menu: 1, tv: 1 }; SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } try { window.focus(); } catch (e) {} SB.last = 0; SB.raf = requestAnimationFrame(loop); return; } leave(); return; } return scl.apply(this, arguments); };
  var sm0 = sprayMenu; sprayMenu = function () { if (room()) start(); else return sm0.apply(this, arguments); };
  /* the pad, read straight off the controller while the screen is up */
  function pads() { var gp = []; try { gp = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) {} var any = {}; for (var i = 0; i < gp.length; i++) { var p = gp[i]; if (!p) continue;
      var ax = p.axes[0] || 0; if (ax < -0.55 || p.buttons[14] && p.buttons[14].pressed) any.l = 1; if (ax > 0.55 || p.buttons[15] && p.buttons[15].pressed) any.r = 1; if (!SB.cab) { var ay2 = p.axes[1] || 0; if (ay2 < -0.55 || p.buttons[12] && p.buttons[12].pressed) any.u = 1; if (ay2 > 0.55 || p.buttons[13] && p.buttons[13].pressed) any.d = 1; } if (SB.cab) { var ay = p.axes[1] || 0; if (ay < -0.55 || p.buttons[12] && p.buttons[12].pressed) any.l = 1; if (ay > 0.55 || p.buttons[13] && p.buttons[13].pressed) any.r = 1; } if (p.buttons[0] && p.buttons[0].pressed) any.a = 1; if (p.buttons[1] && p.buttons[1].pressed) any.b = 1; if (p.buttons[9] && p.buttons[9].pressed) any.a = 1; }
    ['l', 'r', 'u', 'd', 'a', 'b'].forEach(function (k) { if (any[k] && !SB.pad[k]) { if (k === 'u') vmove(-1); else if (k === 'd') vmove(1); else if (k === 'l') move(-1); else if (k === 'r') move(1); else if (k === 'a') key('Enter'); else key('Escape'); } SB.pad[k] = any[k]; }); }
  /* ---- the screen's pictures ---- */
  var IMG = {}; function cover(g) { if (IMG[g]) return IMG[g]; var im = new Image(); im.src = '../assets/cover-' + (GAMEART[g] ? GAMEART[g][0] : g) + '.webp'; IMG[g] = im; return im; }
  function loop(ts) { if (!SB.on || SB.phase === 'off' || SB.phase === 'game') return; var dt = SB.last ? Math.min(0.1, (ts - SB.last) / 1000) : 0; SB.last = ts; SB.t += dt; pads();
    var c = SB.cv.getContext('2d'), W = SB.cv.width, H = SB.cv.height, t = SB.t; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (SB.phase === 'boot') { if (SB.cab) drawCabBoot(c, W, H, t); else drawBoot(c, W, H, t); if (t > (SB.cab ? 3.6 : 4.2)) { SB.phase = 'menu'; SB.t = 0; } }
    else if (SB.phase === 'menu') { if (SB.cab) drawCabMenu(c, W, H, t, 1); else drawMenu(c, W, H, t, 1); }
    else if (SB.phase === 'insert') { if (SB.cab) drawCabMenu(c, W, H, t + 9, Math.max(0, 1 - t / 0.5)); else drawMenu(c, W, H, t + 9, Math.max(0, 1 - t / 0.5)); drawInsert(c, W, H, t); if (t > 1.6) { play(SB.g); return; } }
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
  /* update 223 (his ask): the select screen is the Clubhouse cartridge cabinet: every game on its shelves with its cover
     showing, eight a shelf. The ones you own are lit; the ones you haven't got are dark, and picking one sets a waypoint
     to the arcade that sells it. Move with the stick or the arrows (up and down change shelf). */
  function drawMenu(c, W, H, t, alpha) { c.globalAlpha = alpha; var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1a0208'); bg.addColorStop(1, '#050103'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = 'bold 22px "Pirata One", serif'; c.fillStyle = '#ff2630'; c.fillText('SPRAY', 44, 22); c.fillStyle = '#f1e7d0'; c.fillText('STATION', 44 + c.measureText('SPRAY').width, 22);
    var N = SB.items.length, nOwn = SB.items.filter(function (g) { return SV.carts && SV.carts[g]; }).length;
    c.textAlign = 'right'; c.font = '600 13px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; var hh = Math.floor(G.time || 0), mm = Math.floor(((G.time || 0) % 1) * 60); c.fillText(nOwn + ' OF ' + N + ' CARTRIDGES   ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm, W - 44, 22);
    // the cabinet: dark wood, three shelves, the glass doors open
    var cx0 = 22, cy0 = 40, cw0 = W - 44, ch0 = H - 40 - 70; var wd = c.createLinearGradient(0, cy0, 0, cy0 + ch0); wd.addColorStop(0, '#3a2418'); wd.addColorStop(1, '#24160e'); c.fillStyle = wd; c.fillRect(cx0, cy0, cw0, ch0);
    c.fillStyle = '#12080a'; c.fillRect(cx0 + 8, cy0 + 8, cw0 - 16, ch0 - 16);
    var rows = Math.ceil(N / 8), rh = (ch0 - 16) / rows, cell = (cw0 - 16) / 8, cvw = Math.min(cell - 12, (rh - 18) * 0.855), cvh = cvw / 0.855;
    for (var r = 0; r < rows; r++) { var sy = cy0 + 8 + (r + 1) * rh; var sg = c.createLinearGradient(0, sy - 7, 0, sy); sg.addColorStop(0, '#5a3a24'); sg.addColorStop(1, '#2a1810'); c.fillStyle = sg; c.fillRect(cx0 + 8, sy - 7, cw0 - 16, 7); c.fillStyle = 'rgba(255,38,48,.35)'; c.fillRect(cx0 + 8, sy - 8, cw0 - 16, 1); }
    var selDraw = null;
    for (var i = 0; i < N; i++) { var g = SB.items[i], row = Math.floor(i / 8), k = i % 8, inRow = Math.min(8, N - row * 8), x = cx0 + 8 + (8 - inRow) * cell / 2 + k * cell + cell / 2, yb = cy0 + 8 + (row + 1) * rh - 8;
      SB.cells = SB.cells || []; SB.cells[i] = [x - cell / 2, yb - cvh - 10, cell, cvh + 12]; if (i === SB.sel) { selDraw = [g, x, yb]; continue; } drawCart(c, g, x, yb, cvw, cvh, alpha, 0, t); }
    if (selDraw) drawCart(c, selDraw[0], selDraw[1], selDraw[2], cvw, cvh, alpha, 1, t);
    var g0 = SB.items[SB.sel], has = SV.carts && SV.carts[g0]; c.globalAlpha = alpha; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 20px "Archivo Narrow", sans-serif'; c.fillStyle = has ? '#f1e7d0' : '#8a7a70'; c.fillText(SPRAYGAMES[g0][0].toUpperCase() + (has ? '' : '  (NOT GOT IT)'), W / 2, H - 44);
    c.font = '600 12px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; c.fillText('◀ ▶ ▲ ▼ CHOOSE     A / ENTER  ' + (has ? 'PLAY' : 'WHERE TO BUY IT') + '     B / ESC  GET UP', W / 2, H - 20); c.globalAlpha = 1; }
  function drawCart(c, g, x, yb, w, h, alpha, on, t) { var has = SV.carts && SV.carts[g], s = on ? 1.32 + 0.03 * Math.sin(t * 4) : 1, cw = w * s, ch = h * s, y = yb - ch - (on ? 10 : 0);
    c.save(); c.globalAlpha = alpha;
    if (on) { c.shadowColor = has ? '#ff2630' : '#8a7a70'; c.shadowBlur = 22; } c.fillStyle = '#0a0406'; c.fillRect(x - cw / 2 - 3, y - 3, cw + 6, ch + 6); c.shadowBlur = 0;
    var im = cover(g); if (!has) c.filter = 'grayscale(1) brightness(0.42)';
    if (im.complete && im.naturalWidth) c.drawImage(im, x - cw / 2, y, cw, ch); else { var A = GAMEART[g] || ['', '#2a0a10', '#ffe36a']; c.fillStyle = A[1]; c.fillRect(x - cw / 2, y, cw, ch); c.fillStyle = A[2]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 9px "Archivo Narrow", sans-serif'; c.fillText(SPRAYGAMES[g][0], x, y + ch / 2); }
    c.filter = 'none'; if (!has) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(x - cw / 2, y + ch - 16 * s, cw, 16 * s); c.fillStyle = '#c8b8a8'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold ' + Math.round(8 * s) + 'px "Archivo Narrow", sans-serif'; c.fillText('POTBELLY\'S', x, y + ch - 8 * s); }
    // the case's spine catches the light
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x - cw / 2, y, 2, ch);
    if (on) { c.strokeStyle = has ? '#ff2630' : '#c8b8a8'; c.lineWidth = 2.5; c.strokeRect(x - cw / 2 - 3, y - 3, cw + 6, ch + 6); }
    c.restore(); }
  function drawInsert(c, W, H, t) { var g = SB.g, k = Math.min(1, t / 0.6), cw = 150 + 40 * k, ch = 205 + 55 * k, y = H * 0.5 - k * 10; c.globalAlpha = 1; var im = cover(g); if (im.complete && im.naturalWidth) c.drawImage(im, W / 2 - cw / 2, y - ch / 2, cw, ch);
    if (t > 0.6) { var f = Math.min(1, (t - 0.6) / 0.6); c.fillStyle = 'rgba(0,0,0,' + f + ')'; c.fillRect(0, 0, W, H); c.fillStyle = '#ff2630'; c.textAlign = 'center'; c.font = 'bold 18px "Archivo Narrow", sans-serif'; c.globalAlpha = f; c.fillText('LOADING ' + SPRAYGAMES[g][0].toUpperCase() + '...', W / 2, H / 2); c.fillRect(W / 2 - 100, H / 2 + 20, 200 * Math.min(1, (t - 0.6) / 1.0), 3); c.globalAlpha = 1; } }
  /* ---- update 217 (his ask): the arcade cabinets work like the Clubhouse SprayStation. You step up to the cabinet and take
     the stick, the camera moves in to its screen, the cabinet powers up (the line, the static, the game's logo drops in
     with the chime), then its own menu: INSERT COIN ($5) or WALK AWAY. The game plays inside the cabinet's bezel; hold
     Select (Esc, two fingers) to come back to the cabinet's menu. ---- */
  function cabGeo(c) { var a = c.a, f = [Math.sin(a), Math.cos(a)], r = [Math.cos(a), -Math.sin(a)], S = [c.x + f[0] * 0.62, c.z + f[1] * 0.62], Sc = [c.x + f[0] * 0.03, 1.39, c.z + f[1] * 0.03];
    return { a: a, f: f, r: r, S: S, Sc: Sc, tv: [Sc[0] + f[0] * 0.95, 1.39, Sc[2] + f[1] * 0.95, Sc], back: [S[0] + f[0] * 1.25 + r[0] * 0.35, 1.9, S[1] + f[1] * 1.25 + r[1] * 0.35, [Sc[0], 1.3, Sc[2]]],
      side: [S[0] + f[0] * 1.4 + r[0] * 1.5, 1.7, S[1] + f[1] * 1.4 + r[1] * 1.5, [S[0], 1.1, S[1]]] }; }
  function cabPose(t) { var Q = pose0(), k = ease((t - 0.35) / 0.55); Q.sh[0] = [0.25 + 0.85 * k, 0.25 * k, 0]; Q.sh[1] = [0.25 + 0.95 * k, -0.15 * k, 0]; Q.el[0] = Q.el[1] = 0.25 + 0.45 * k; Q.lean = 0.08 * k; return Q; }
  function startCab(c) { if (SB.on) return; var K = cabGeo(c); SB.cab = c; SB.on = 1; SB.phase = 'sit'; KIT.closeMenu(); P.x = K.S[0]; P.z = K.S[1]; P.y = 0; P.a = K.a + Math.PI;
    DIR198 = { t: 0, cam: function (t) { return t < 1.2 ? mixCam(K.side, K.back, t / 1.2) : mixCam(K.back, K.tv, (t - 1.2) / 1.2); }, pose: cabPose,
      step: function (t) { P.x = K.S[0]; P.z = K.S[1]; P.a = K.a + Math.PI; if (t > 2.5 && SB.phase === 'sit') bootCab(); } }; sfx.play('select'); }
  function bezel(on) { build(); var bz = SB.el.querySelector('#stvBezel'), fr = SB.el.querySelector('#stvFrame'); fr.style.display = on ? 'none' : 'block'; bz.style.display = on ? 'block' : 'none'; if (!on) return;
    var g = SB.cab.g, A = GAMEART[g] || ['', '#2a0a10', '#ff2630'], nm = (SPRAYGAMES[g] ? SPRAYGAMES[g][0] : '').toUpperCase();
    bz.style.background = 'linear-gradient(180deg,#0a0a0c 0%,' + A[1] + ' 30%,#0a0a0c 100%)'; bz.style.borderRadius = '2%'; bz.style.boxShadow = 'inset 0 0 0 6px #0a0a0c, inset 0 0 0 9px ' + A[2] + ', inset 0 0 40px rgba(0,0,0,.9)';
    bz.innerHTML = '<div style="position:absolute;left:0;right:0;top:0;height:' + SCR.t * 100 + '%;display:flex;align-items:center;justify-content:center;font:700 2.2vmin \'Archivo Narrow\',sans-serif;letter-spacing:.3em;color:' + A[2] + ';text-shadow:0 0 8px ' + A[2] + '">' + nm + '</div>'
      + '<div style="position:absolute;left:0;right:0;bottom:0;height:' + (100 - (SCR.t + SCR.h) * 100) + '%;display:flex;align-items:center;justify-content:center;font:700 1.8vmin \'Pirata One\',serif;letter-spacing:.2em;color:#f1e7d0;text-shadow:0 0 6px #ff2630">POTBELLY\'S ARCADE</div>'; }
  function bootCab() { build(); bezel(true); SB.phase = 'boot'; SB.t = 0; SB.items = ['__coin', '__leave']; SB.sel = 0; SB.anim = 0;
    G.spray = { menu: 1, tv: 1 }; try { music.stop(); } catch (e) {} if (window.HSPad && HSPad.audioPause) HSPad.audioPause(true);
    SB.el.style.display = 'block'; requestAnimationFrame(function () { SB.el.style.opacity = '1'; }); SB.f.style.display = 'none'; SB.cv.style.display = 'block'; SB.last = 0; cancelAnimationFrame(SB.raf); SB.raf = requestAnimationFrame(loop);
    SPH.t = 0; SPH.lock = 1; if (!SPH.run) { SPH.run = 1; requestAnimationFrame(sprayHoldLoop); } }
  function cabPick(it) { if (it === '__leave') { leave(); return; }
    if (SV.money < 5) { note('A go is $5. You have $' + Math.floor(SV.money) + '.'); blip(220); return; }
    money(-5); SB.phase = 'insert'; SB.t = 0; SB.g = SB.cab.g; blip(990); setTimeout(function () { blip(1320); }, 90); chime(); }
  function leaveCab() { var c = SB.cab, K = cabGeo(c); bezel(false);
    DIR198 = { t: 0, cam: function (t) { return mixCam(K.tv, K.back, t / 1.0); }, pose: function (t) { return cabPose(0.9 - t); }, step: function (t) { if (t > 1.1) { DIR198 = null; SB.on = 0; SB.cab = null; P.x = K.S[0] + K.f[0] * 0.25; P.z = K.S[1] + K.f[1] * 0.25; P.a = K.a + Math.PI; CAM.yaw = P.a; CAM.snap = 1; } } }; try { window.focus(); } catch (e) {} }
  window.CABSTART217 = startCab;
  /* the cabinet's screen: power on, static, the logo, then its menu */
  function logoIm(g) { return typeof LOGO !== 'undefined' && LOGO[g] && LOGO[g].ok ? LOGO[g] : null; }
  function fitName(c, g, W, y, px, col) { var t = SPRAYGAMES[g][0].toUpperCase(); c.font = 'bold ' + px + 'px "Pirata One", serif'; var w = c.measureText(t).width; if (w > W * 0.86) { px = Math.floor(px * W * 0.86 / w); c.font = 'bold ' + px + 'px "Pirata One", serif'; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = col; c.shadowBlur = 14; c.fillStyle = col; c.fillText(t, W / 2, y); c.shadowBlur = 0; }
  function drawCabBoot(c, W, H, t) { var g = SB.cab.g, A = GAMEART[g] || ['', '#2a0a10', '#ff2630'];
    if (t < 1.05) { drawBoot(c, W, H, t); return; } var u = t - 1.05; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    var gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7); gr.addColorStop(0, A[1]); gr.addColorStop(1, '#000'); c.globalAlpha = Math.min(1, u / 0.5); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
    var im = logoIm(g), y = Math.min(H * 0.42, -80 + u * u * 1400); if (u > 0.4 && u < 0.6) chimeOnce();
    if (im) { var k = Math.min(W * 0.7 / im.width, H * 0.45 / im.height); c.drawImage(im, W / 2 - im.width * k / 2, y - im.height * k / 2, im.width * k, im.height * k); }
    else fitName(c, g, W, y, 44, A[2]);
    c.globalAlpha = Math.max(0, Math.min(1, (u - 0.9) / 0.4)); c.font = '600 15px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillStyle = '#c8b8a8'; c.fillText('A POTBELLY\'S ARCADE CABINET', W / 2, H * 0.78); c.globalAlpha = 1; }
  function drawCabMenu(c, W, H, t, alpha) { var g = SB.cab.g, A = GAMEART[g] || ['', '#2a0a10', '#ff2630']; c.globalAlpha = alpha;
    var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, A[1]); bg.addColorStop(1, '#050103'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 12; i++) { var px = (i * 97 + t * (14 + i % 5 * 6)) % (W + 40) - 20, py = (i * 61 + t * (10 + i % 3 * 9)) % (H + 20) - 10; c.globalAlpha = alpha * 0.25; c.fillStyle = A[2]; c.fillRect(px, py, 3, 3); }
    c.globalAlpha = alpha; var im = logoIm(g), ly = H * 0.26 + Math.sin(t * 2) * 4; if (im) { var k = Math.min(W * 0.6 / im.width, H * 0.32 / im.height); c.drawImage(im, W / 2 - im.width * k / 2, ly - im.height * k / 2, im.width * k, im.height * k); }
    else fitName(c, g, W, ly, 40, A[2]);
    c.textAlign = 'center'; c.textBaseline = 'middle'; var L = [['INSERT COIN  ($5)', '__coin'], ['WALK AWAY', '__leave']];
    L.forEach(function (q, j) { var on = SB.sel === j, y = H * 0.58 + j * 46; if (on) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(W / 2 - 150, y - 19, 300, 38); c.strokeStyle = A[2]; c.lineWidth = 2; c.strokeRect(W / 2 - 150, y - 19, 300, 38); }
      c.font = 'bold ' + (on ? 24 : 20) + 'px "Archivo Narrow", sans-serif'; c.fillStyle = on ? (j === 0 && Math.floor(t * 2.5) % 2 ? '#ffe36a' : '#f1e7d0') : '#8a7a70'; c.fillText(q[0], W / 2, y); });
    c.font = '600 14px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; c.fillText('CREDIT: $' + Math.floor(SV.money).toLocaleString('en-GB'), W / 2, H * 0.58 + 104);
    c.font = '600 13px "Archivo Narrow", sans-serif'; c.fillText('▲ ▼ CHOOSE     A / ENTER  OK     B / ESC  WALK AWAY', W / 2, H - 24); c.globalAlpha = 1; }
  /* the cabinets in Potbelly's arcades start the cabinet scene (the $5 goes in at INSERT COIN) */
  var au217 = arcadeUses; arcadeUses = function (id, I) { var n0 = G.indoorUses.length, r = au217.apply(this, arguments), spots = cabSpots(id, I.RM), k = 0;
    for (var i = n0; i < G.indoorUses.length && k < spots.length; i++) { var u = G.indoorUses[i]; if (/^PLAY .*\(\$5\)$/.test(u.label)) { (function (c) { u.fn = function () { startCab(c); }; })(spots[k++]); } } return r; };
})();
