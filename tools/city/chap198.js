/* ---- update 198 (his ask: "chapter 2 activated out of nowhere, you need to complete every mission before the next
   chapter, there needs to be a cutscene for transitioning in to the next chapter"):
   - the next chapter only opens once every mission in this one is done (the story, the side jobs and the chapter jobs);
     the chapter's last story mission waits until every chapter job is done too. The missions list says how many are left.
   - when a chapter starts: Cumhead is sat on the Clubhouse sofa with a joint, watching the telly; it cuts to breaking
     news on the screen telling the town what is happening; he takes one last toke, puts the joint out in the ashtray,
     gets up and goes outside. Then the chapter's first mission begins. ---- */
(function () {
  var mixCam = DIRMIX198;
  var PREV = { zombie: 'one', robot: 'zombie', blum: 'robot' }, NAME = { one: 'Chapter One', zombie: 'Dead Loads', robot: 'Rise of the Machines', blum: "Blumhead's Plan" };
  function leftIn(ch, except) { return MISSIONS.filter(function (q) { return q !== except && q.chap === ch && !SV.done[q.id] && !q.startChap; }).length; }
  var ma = missionAvailable; missionAvailable = function (m) { if (!ma.apply(this, arguments)) return false;
    if (m.startChap && PREV[m.startChap] && leftIn(PREV[m.startChap], m) > 0) return false;
    if (m.endChap && MISSIONS.some(function (q) { return q.chapJob && q.chap === m.chap && !SV.done[q.id]; })) return false; return true; };
  window.chapterLeft198 = function () { var ch = G.chapter === 'free' ? null : G.chapter; if (!ch) return 0; return leftIn(ch, null); };
  var mm = missionsMenu; missionsMenu = function () { var r = mm.apply(this, arguments); try { var ch = G.chapter, n = ch && ch !== 'free' ? leftIn(ch, null) : 0, nx = { one: 'Dead Loads', zombie: 'Rise of the Machines', robot: "Blumhead's Plan" }[ch];
      if (n && nx) { var s = document.querySelector('#menu .msub, #menu .sub, #menu p'); var line = n + ' mission' + (n === 1 ? '' : 's') + ' left before ' + nx + '.'; if (s) s.textContent += '  ·  ' + line; else toast(line); } } catch (e) {} return r; };
  /* tell him when the next chapter is ready */
  var mp = missionPass; missionPass = function () { var before = MISSIONS.filter(function (q) { return q.startChap && missionAvailableQuiet(q); }).length, r = mp.apply(this, arguments);
    var now = MISSIONS.filter(function (q) { return q.startChap && missionAvailableQuiet(q); }); if (now.length > before) { var q = now[0]; setTimeout(function () { bigText('A NEW CHAPTER', 'Every job is done. ' + (CAST[q.who] ? CAST[q.who].name : 'Someone') + ' needs you.', '#c4121c', 4); var p = placeOf(q.at); if (p) SV.way = [p.x, p.z]; }, 4200); } return r; };
  function missionAvailableQuiet(q) { var g = G.mission; G.mission = null; var ok = missionAvailable(q); G.mission = g; return ok; }

  /* ---- the scene ---- */
  var NEWS = {
    zombie: { head: 'THE DEAD ARE WALKING', tick: 'STAY INDOORS  •  BOARD UP YOUR WINDOWS  •  DO NOT DRINK THE TEA  •  HAROLD\'S MAD TEA PARTY NAMED AS THE SOURCE  •  ', lines: [
      ['news', 'This is Cum City News. We interrupt this programme with breaking news.'],
      ['news', 'Reports are coming in from across Cum City of people attacking their neighbours. Witnesses say the attackers are dead.'],
      ['news', 'Harold\'s Mad Tea Party has been named as the source. Stay indoors, board up your windows, and do not, under any circumstances, drink the tea.']], last: ['cumhead', 'Bloody Harold.'] },
    robot: { head: 'THE MACHINES HAVE TAKEN OVER', tick: 'CURFEW IN FORCE  •  ROBOTS SCANNING FACES ON EVERY STREET  •  KEEP YOUR HOUSE TIDY  •  THE ARMY HAS BEEN TIDIED AWAY  •  ', lines: [
      ['news', 'Breaking news. The cleaning robots at Spunk Brain Labs have stopped taking orders.'],
      ['news', 'Robots are on every street in Cum City, scanning faces and arresting anyone they find untidy. The army has been tidied away.'],
      ['news', 'Stay calm, stay clean, and if you see the mayor, tell him we need him.']], last: ['cumhead', 'Tidy this.'] },
    blum: { head: 'BLUMHEAD\'S GOO SPREADS', tick: 'DO NOT TOUCH THE GOO  •  A GIANT EGG SEEN INSIDE BLUMHEAD\'S CASTLE  •  CULT MEMBERS CHANTING IN THE STREETS  •  ', lines: [
      ['news', 'Breaking news. A purple goo is pouring out of Blumhead\'s Castle and across Cum City.'],
      ['news', 'Those who touch it are joining a cult. They wear robes. They chant his name. A giant egg has been seen glowing inside the castle.'],
      ['news', 'Experts say whatever is inside that egg is going to hatch. Soon. Mister Mayor, if you are watching, please hurry.']], last: ['cumhead', 'Right. Let\'s go and crack an egg.'] } };
  window.NEWS198 = NEWS;
  var ASH = null; function ashM() { if (ASH) return ASH; var m = new R3.Mesh(); tub(m, [0, 0, 0], [0, 0.04, 0], 0.12, 0.13, '#3a3a40', 10); ell(m, 0, 0.04, 0, 0.1, 0.01, 0.1, '#1a1a1a', 8, 2); ASH = m.upload(); return ASH; }
  var sm = startMission; startMission = function (m) { if (m && m.startChap && NEWS[m.startChap] && !m.__cs && SHOPS.club && !G.guest) { var self = this, args = arguments; scene(m.startChap, function () { m.__cs = 1; try { sm.apply(self, args); } finally { m.__cs = 0; } }); return; } return sm.apply(this, arguments); };
  function scene(ch, done) { var N = NEWS[ch]; KIT.closeMenu(); if (!G.interior || G.interior.id !== 'club') { if (G.interior) leaveShop(); enterShop('club'); }
    var R = CLUBROOM198(); if (!R) { done(); return; } var I = G.interior, door = [I.RM.w / 2, 0.9];
    P.x = R.sx; P.z = R.sz; P.y = 0; P.a = -Math.PI / 2; G.scene198 = 1;
    var back = [R.sx + 3.0, 2.2, R.sz + 2.0, [R.tvx, 1.1, R.tvz]], tv = [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]], face = [R.sx - 1.3, 1.25, R.sz + 0.9, [R.sx, 0.95, R.sz]], wide = [R.sx - 1.0, 2.6, R.sz - 3.2, [door[0], 1.0, 2.0]];
    var T1 = 4.0, T2 = T1 + 1.3, TN = 0, T3, T4, T5, T6, walk = 0, ended = 0, newsOn = 0;
    DIR198 = { t: 0, cam: function (t) { if (t < T1) return mixCam(back, [back[0] - 0.4, back[1] - 0.2, back[2] - 0.3, back[3]], t / T1); if (t < T2) return mixCam(back, tv, (t - T1) / (T2 - T1)); if (!T3 || t < T3) return tv; if (t < T3 + 0.9) return mixCam(tv, face, (t - T3) / 0.9); if (t < T5) return face; return mixCam(face, wide, (t - T5) / 1.2); },
      pose: function (t) { if (!T3 || t < T4) { return sitPose('bench', true, t, 0, 0); } if (t < T5) { var Q = sitPose('bench', false, 0, 0, 0), k = Math.sin(Math.min(1, (t - T4) / 1.0) * Math.PI); Q.lean = 0.5 * k; Q.sh[1] = [0.6 + 0.9 * k, -0.1, 0]; Q.el[1] = 0.4; return Q; }
        var u = t - T5; if (u < 0.6) { var Q2 = pose0(); poseSit(Q2); Q2.y = -0.45 * (1 - u / 0.6); return Q2; } var Q3 = pose0(); poseWalk(Q3, u * 9, 1); return Q3; },
      prop: function (t) { var ax = 2.1, az = R.sz - 0.3; R3.draw(ashM(), ATT, { m: MD(ax, 0.43, az, 0, 0, 0) }); if (!T4 || t < T4 + 0.5) drawJoint(P.x, P.y, P.z, P.a, t); else R3.draw(RIGS.jointM || ashM(), ATT, { m: MD(ax + 0.03, 0.47, az, 0.6, 0, 1.4) }); },
      step: function (t, dt) {
        if (t < T5) { P.x = R.sx; P.z = R.sz; P.a = -Math.PI / 2; P.y = 0; }
        if (t > T2 && !newsOn) { newsOn = 1; TN = t; showNews(ch, function () { T3 = DIR198.t; T4 = T3 + 2.6; T5 = T4 + 1.3; T6 = T5 + 4.0; G.high = Math.max(G.high || 0, 0.4); var hx = P.x - 0.35, hz = P.z; for (var k = 0; k < 6; k++) addFx({ k: 'puff', x: hx, y: 1.15, z: hz, vx: -0.6 + rnd(-0.2, 0.2), vy: rnd(0.3, 0.6), vz: rnd(-0.2, 0.2), life: 3 + k * 0.3, s0: 0.25, grow: 0.7, col: [0.85, 0.85, 0.82], a0: 0.5 }); }); }
        if (T3 && t > T3 + 1.2 && !walk && t < T4) { walk = 1; subtitle(CAST.cumhead.name, N.last[1], 3); voiceLine(N.last[0], N.last[1]); }
        if (T5 && t > T5 + 0.6) { var tx = door[0], tz = door[1], dx = tx - P.x, dz = tz - P.z, d = Math.hypot(dx, dz); P.a = Math.atan2(dx, dz); if (d > 0.3) { P.x += dx / d * Math.min(d, 2.6 * dt); P.z += dz / d * Math.min(d, 2.6 * dt); } if ((d < 0.5 || t > T6) && !ended) { ended = 1; DIR198 = null; G.scene198 = 0; leaveShop(); setTimeout(done, 700); } } } };
  }
  /* the broadcast, inside the telly's frame */
  function showNews(ch, after) { var N = NEWS[ch], el = document.getElementById('newsTV'); if (!el) { el = document.createElement('div'); el.id = 'newsTV'; el.style.cssText = 'position:fixed;inset:0;z-index:9997;background:#000;opacity:0;transition:opacity .4s;pointer-events:none';
      el.innerHTML = '<div id="nwBox" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"><canvas id="nwCv" width="640" height="420" style="position:absolute;left:9.46%;top:6.59%;width:71.03%;height:82.68%;border-radius:4% / 6%"></canvas><img src="../assets/tv-frame.webp" style="position:absolute;inset:0;width:100%;height:100%"></div><div id="nwSub" style="position:absolute;left:8%;right:8%;bottom:2%;text-align:center;font:600 16px \'Archivo Narrow\',sans-serif;color:#f1e7d0;text-shadow:0 1px 4px #000,0 0 2px #000"></div>';
      document.body.appendChild(el); var fit = function () { var b = el.querySelector('#nwBox'), k = Math.min(innerWidth / 1671, innerHeight / 941); b.style.width = 1671 * k + 'px'; b.style.height = 941 * k + 'px'; }; fit(); addEventListener('resize', fit); }
    el.style.display = 'block'; requestAnimationFrame(function () { el.style.opacity = '1'; }); var cv = el.querySelector('#nwCv'), c = cv.getContext('2d'), t0 = performance.now(), li = -1, nextAt = 0.6, endAt = 0, raf;
    function frame(now) { var t = (now - t0) / 1000; drawNews(c, 640, 420, t, ch, N);
      if (li < N.lines.length && t >= nextAt) { li++; if (li < N.lines.length) { var L = N.lines[li]; el.querySelector('#nwSub').innerHTML = '<b style="color:#ffe36a">Cum City News:</b> ' + L[1]; voiceLine(L[0], L[1]); var dur = (window.CCNVDUR && CCNVDUR[voiceKey198(L[0], L[1])]) || Math.max(3.5, L[1].length * 0.068); nextAt = t + dur + 0.5; } else { endAt = t + 0.6; el.querySelector('#nwSub').textContent = ''; } }
      if (endAt && t > endAt) { el.style.opacity = '0'; setTimeout(function () { el.style.display = 'none'; }, 420); after(); return; } raf = requestAnimationFrame(frame); } raf = requestAnimationFrame(frame); }
  window.voiceKey198 = function (who, text) { var h = 0x811c9dc5, s = who + '|' + text; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return 'v' + h.toString(36); };
  function drawNews(c, W, H, t, ch, N) { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H);
    // the studio: a desk, the newsreader, the station's colours
    var bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0a1430'); bg.addColorStop(1, '#2a0610'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 8; i++) { c.fillStyle = 'rgba(255,255,255,0.03)'; c.fillRect(i * 90 + (t * 6) % 90, 0, 40, H); }
    // the footage, top right
    var fx = 300, fy = 46, fw = 310, fh = 190; c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip(); footage(c, fx, fy, fw, fh, t, ch); c.restore(); c.strokeStyle = '#f1e7d0'; c.lineWidth = 2; c.strokeRect(fx, fy, fw, fh);
    c.fillStyle = '#c4121c'; c.fillRect(fx + 8, fy + 8, 44, 16); c.fillStyle = '#fff'; c.font = 'bold 11px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LIVE', fx + 30, fy + 16);
    if (Math.sin(t * 6) > 0) { c.fillStyle = '#ff2630'; c.beginPath(); c.arc(fx + 60, fy + 16, 4, 0, 6.283); c.fill(); }
    // the newsreader
    var nx = 150, ny = 260, bob = Math.sin(t * 2) * 1.5, talk = Math.abs(Math.sin(t * 13)) * (Math.sin(t * 2.3) > -0.6 ? 1 : 0);
    c.fillStyle = '#1a2440'; c.beginPath(); c.moveTo(nx - 70, ny + 60); c.quadraticCurveTo(nx, ny - 30 + bob, nx + 70, ny + 60); c.fill();
    c.fillStyle = '#e8c8a8'; c.beginPath(); c.ellipse(nx, ny - 55 + bob, 30, 36, 0, 0, 6.283); c.fill(); c.fillStyle = '#3a2418'; c.beginPath(); c.ellipse(nx, ny - 78 + bob, 32, 18, 0, Math.PI, 6.283); c.fill();
    c.fillStyle = '#12040a'; c.fillRect(nx - 13, ny - 62 + bob, 6, 4); c.fillRect(nx + 7, ny - 62 + bob, 6, 4); c.fillStyle = '#6a1a1a'; c.beginPath(); c.ellipse(nx, ny - 38 + bob, 9, 2 + talk * 5, 0, 0, 6.283); c.fill();
    c.fillStyle = '#c4121c'; c.fillRect(nx - 8, ny - 18 + bob, 16, 30); c.fillStyle = '#3a2418'; c.fillRect(0, ny + 40, W, 120); c.fillStyle = '#5a3a28'; c.fillRect(0, ny + 40, W, 6);
    // the banner and the ticker
    c.fillStyle = '#c4121c'; c.fillRect(0, H - 96, W, 40); c.fillStyle = '#ffe36a'; c.fillRect(0, H - 96, 150, 40); c.fillStyle = '#12040a'; c.textAlign = 'center'; c.font = 'bold 18px "Archivo Narrow", sans-serif'; c.fillText('BREAKING NEWS', 75, H - 76);
    c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = 'bold 22px "Archivo Narrow", sans-serif'; c.fillText(N.head, 164, H - 76);
    c.fillStyle = '#12040a'; c.fillRect(0, H - 56, W, 26); c.fillStyle = '#f1e7d0'; c.font = '600 14px "Archivo Narrow", sans-serif'; var tk = N.tick + N.tick + N.tick, tw = c.measureText(N.tick).width; c.fillText(tk, -((t * 80) % tw), H - 43);
    c.fillStyle = '#05070c'; c.fillRect(0, H - 30, W, 30); c.fillStyle = '#ff2630'; c.font = 'bold 15px "Pirata One", serif'; c.fillText('CUM CITY NEWS 24', 14, H - 15); c.fillStyle = '#c8b8a8'; c.font = '600 13px "Archivo Narrow", sans-serif'; c.textAlign = 'right'; var hh = Math.floor(G.time || 0), mm = Math.floor(((G.time || 0) % 1) * 60); c.fillText((hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm, W - 14, H - 15);
    c.globalAlpha = 0.07; c.fillStyle = '#000'; for (var y = 0; y < H; y += 3) c.fillRect(0, y, W, 1); c.globalAlpha = 1; }
  function footage(c, x, y, w, h, t, ch) { var sky = c.createLinearGradient(0, y, 0, y + h); if (ch === 'zombie') { sky.addColorStop(0, '#3a0a0a'); sky.addColorStop(1, '#8a3a10'); } else if (ch === 'robot') { sky.addColorStop(0, '#1a1e24'); sky.addColorStop(1, '#4a4e54'); } else { sky.addColorStop(0, '#2a0a4a'); sky.addColorStop(1, '#0a3a1a'); }
    c.fillStyle = sky; c.fillRect(x, y, w, h); var pan = (t * 10) % 60;
    if (ch === 'blum') { c.fillStyle = '#7aff6a'; c.globalAlpha = 0.25 + 0.15 * Math.sin(t * 3); c.fillRect(x + w * 0.62, y, 18, h); c.globalAlpha = 1; c.fillStyle = '#e8d8ff'; c.beginPath(); c.ellipse(x + w * 0.65, y + h * 0.45, 26, 34, 0, 0, 6.283); c.fill(); c.fillStyle = 'rgba(160,90,255,' + (0.4 + 0.3 * Math.sin(t * 4)) + ')'; c.beginPath(); c.ellipse(x + w * 0.65, y + h * 0.45, 34, 42, 0, 0, 6.283); c.fill(); }
    // the skyline
    for (var i = 0; i < 14; i++) { var bx = x + i * 26 - pan, bh = 40 + ((i * 37) % 60), on = ch === 'robot' ? 0.2 : 0.6; c.fillStyle = '#0a0a10'; c.fillRect(bx, y + h - bh - 30, 22, bh + 30); c.fillStyle = 'rgba(255,200,120,' + on + ')'; for (var r = 0; r < 4; r++) if ((i + r) % 3) c.fillRect(bx + 4 + (r % 2) * 9, y + h - bh - 22 + Math.floor(r / 2) * 14, 5, 6);
      if (ch === 'zombie' && i % 3 === 0) { for (var f = 0; f < 5; f++) { c.fillStyle = 'rgba(255,' + (90 + f * 30) + ',20,' + (0.7 - f * 0.12) + ')'; c.beginPath(); c.ellipse(bx + 11 + Math.sin(t * 7 + f) * 3, y + h - bh - 34 - f * 9, 9 - f, 12 - f, 0, 0, 6.283); c.fill(); } c.fillStyle = 'rgba(40,40,40,0.5)'; c.beginPath(); c.ellipse(bx + 11 + t * 4 % 30, y + h - bh - 80, 20, 14, 0, 0, 6.283); c.fill(); } }
    c.fillStyle = '#1a1416'; c.fillRect(x, y + h - 30, w, 30);
    // what is in the street
    for (var k = 0; k < 7; k++) { var px = x + ((k * 53 + t * (ch === 'robot' ? 18 : 10)) % (w + 40)) - 20, py = y + h - 30, sw = Math.sin(t * 5 + k) * 3;
      if (ch === 'zombie') { c.fillStyle = '#3a4a2a'; c.fillRect(px - 3, py - 22, 7, 16); c.beginPath(); c.arc(px + sw * 0.3, py - 26, 5, 0, 6.283); c.fill(); c.fillRect(px + 2, py - 20, 10, 3); c.fillRect(px - 3, py - 6, 3, 6 + sw); c.fillRect(px + 2, py - 6, 3, 6 - sw); }
      else if (ch === 'robot') { c.fillStyle = '#c8ccd4'; c.fillRect(px - 5, py - 26, 10, 16); c.fillRect(px - 4, py - 34, 8, 7); c.fillStyle = '#ff2630'; c.fillRect(px - 3, py - 32, 6, 2); c.fillStyle = '#c8ccd4'; c.fillRect(px - 4, py - 10, 3, 10 + sw * 0.5); c.fillRect(px + 1, py - 10, 3, 10 - sw * 0.5); c.fillStyle = 'rgba(255,240,180,0.12)'; c.beginPath(); c.moveTo(px, py - 30); c.lineTo(px + 40, py); c.lineTo(px - 10, py); c.fill(); }
      else { c.fillStyle = '#4a1a6a'; c.beginPath(); c.moveTo(px - 7, py); c.lineTo(px, py - 30); c.lineTo(px + 7, py); c.fill(); c.fillStyle = '#7aff6a'; c.fillRect(px - 2, py - 24, 4, 2); } }
    if (ch === 'blum') for (var q = 0; q < 3; q++) { c.strokeStyle = '#5a1a7a'; c.lineWidth = 6; c.beginPath(); var bx2 = x + 40 + q * 110; c.moveTo(bx2, y + h - 30); c.quadraticCurveTo(bx2 + Math.sin(t * 2 + q) * 30, y + h - 80, bx2 + Math.sin(t * 1.4 + q) * 20, y + h - 120); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,' + (0.03 + Math.random() * 0.04) + ')'; c.fillRect(x, y, w, h); }
  /* no HUD over the scenes */
  var dh = drawHud; drawHud = function () { if (!DIR198) return dh.apply(this, arguments); var ctx = KIT.ctx, h = KIT.H * 0.1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, KIT.W, h); ctx.fillRect(0, KIT.H - h, KIT.W, h);
    if (G.sub && G.sub.t > 0) { G.sub.t -= 1 / 60; var who = G.sub.who ? G.sub.who + ': ' : '', L = KIT.wrap(who + G.sub.s, KIT.W * 0.84, 9, 'body'); L.forEach(function (l, i) { subLine(l, i === 0 ? who : '', KIT.W / 2 - tw2(l, 9) / 2, KIT.H - h + 4 + i * 10, 9); }); } };
})();
