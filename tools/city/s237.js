/* ---------- update 237 (his ask):
   1. SABA'S SPACE JAMS RADIO: a new station on the dial, after Sounds of the Seriph. Saba's own jams (20 of them, shuffled,
      every jam once before any repeats) and, every two to four jams, one of Saba's recorded links at random.
   2. Everyone with a channel has it advertised in their business and in the streets: Saba (twitch.tv/sabashjon), Uncle
      Beeb (twitch.tv/unclebeeb), Nattyboro (twitch.tv/nattyboro), Stackedfate (twitch.tv/stackedfate), Potbelly's Arcade
      (twitch.tv/potbellyarcade), PulsarOctopus (twitch.tv/pulsaroctopus), Jessiah (twitch.tv/jessiah_hollowslayer) and
      Harold The Hatter (twitch.tv/harold_the_hatter). Each has a billboard and a street poster in the city's mix, and a
      framed poster on the wall inside their place (all four of Potbelly's arcades).
   3. The tellies in the Clubhouse, your flat and the houses you buy play his YouTube videos when the phone or PC is
      online: a random video from his Souls-Like Demos playlist each time you go in, on the telly's screen, with the
      sound getting quieter the further you are from it. Offline (or if YouTube cannot be reached) they show the channels
      as before. The video stops while the SprayStation is on and when you leave.
   4. The SprayStation: you sit on the sofa first. Sat there you can light a joint (as on any seat) or turn the
      SprayStation on: Cumhead leans forward, picks the controller up off the coffee table and sits back as the camera
      goes in to the telly. If he is smoking, the camera first comes in close on him taking another long toke and blowing
      the smoke out, then he puts it down and picks up the controller. ---------- */
(function () {
  /* ================= 1. Saba's Space Jams Radio ================= */
  var at = STATIONS.length - 1; STATIONS.forEach(function (s, i) { if (s.id === 'ss') at = i + 1; else if (s.id === 'talk' && at === STATIONS.length - 1) at = i; });
  STATIONS.splice(at, 0, { id: 'sj', name: "SABA'S SPACE JAMS RADIO", dj: 'Saba', pitch: 1.0, rate: 1.0, songs: [], tag: 'Space jams for the soul.' });
  var lg = liveGen; liveGen = function (L, st) { if (st.id !== 'sj') return lg.apply(this, arguments); var real = radReal(st), V = window.CCNRADIO && CCNRADIO.sjv;
    if (!real) return { k: 'talk', parts: [], dur: 5 };
    if (L.left === undefined) L.left = 2 + Math.floor(Math.random() * 3);
    if (L.left <= 0 && V && V.length) { L.left = 2 + Math.floor(Math.random() * 3); var v = radioDeal('realsjv', V); return { k: 'real', src: v, dur: ((window.CCNRADIO_DUR && CCNRADIO_DUR[v]) || 12) + 0.6, voice: 1 }; }
    L.left--; var src = radioDeal('realsj', real); return { k: 'real', src: src, dur: (window.CCNRADIO_DUR && CCNRADIO_DUR[src]) || 240 }; };
  var ls0 = liveStart; liveStart = function (st, L, tuned) { var r = ls0.apply(this, arguments); if (st && st.id === 'sj' && L.item && L.item.voice) { G.radioSong = "Saba on the mic · Saba's Space Jams Radio"; G.radioArt = null; } return r; };

  /* ================= 2. the channels ================= */
  var TW = [['saba', 'SABA', 'sabashjon', ['saba'], 'guitar'], ['beeb', 'UNCLE BEEB', 'unclebeeb', ['beebs'], 'pint'], ['natty', 'NATTYBORO', 'nattyboro', ['natty'], 'wand'], ['fate', 'STACKEDFATE', 'stackedfate', ['fate'], 'cards'],
    ['potbelly', "POTBELLY'S ARCADE", 'potbellyarcade', ['arcade', 'arcade2', 'arcade3', 'arcade4'], 'stick'], ['pulsar', 'PULSAROCTOPUS', 'pulsaroctopus', ['pulsar'], 'octo'], ['jessiah', 'JESSIAH', 'jessiah_hollowslayer', ['jessiah'], 'sword'], ['harold', 'HAROLD THE HATTER', 'harold_the_hatter', ['harold'], 'hat']];
  function F(k, s) { return k === 'p' ? s + 'px "Pirata One", serif' : 'bold ' + s + 'px "Archivo Narrow", "Arial Narrow", sans-serif'; }
  function fitText(g, s, x, y, maxW, size, kind, col, stroke) { var z = size; g.font = F(kind, z); while (g.measureText(s).width > maxW && z > 3) { z -= 0.5; g.font = F(kind, z); } if (stroke) { g.lineWidth = Math.max(1, z / 6); g.strokeStyle = stroke; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  var ICON = {
    guitar: function (g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-0.6); g.fillStyle = '#c4121c'; g.beginPath(); g.ellipse(0, 8 * s, 8 * s, 9 * s, 0, 0, 6.283); g.fill(); g.beginPath(); g.ellipse(0, -1 * s, 6 * s, 6.5 * s, 0, 0, 6.283); g.fill(); g.fillStyle = '#12040a'; g.beginPath(); g.arc(0, 4 * s, 2.4 * s, 0, 6.283); g.fill(); g.fillStyle = '#3a2418'; g.fillRect(-1.3 * s, -20 * s, 2.6 * s, 18 * s); g.fillStyle = '#12040a'; g.fillRect(-2.2 * s, -24 * s, 4.4 * s, 5 * s); g.restore();
      g.fillStyle = '#ffe36a'; [[12, -12, 1.6], [-13, -8, 1.2], [14, 8, 1]].forEach(function (q) { var cx = x + q[0] * s, cy = y + q[1] * s, r = q[2] * 3 * s; g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.35 : r; g.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } g.fill(); }); },
    pint: function (g, x, y, s) { g.fillStyle = '#c8841a'; g.beginPath(); g.moveTo(x - 8 * s, y - 10 * s); g.lineTo(x + 8 * s, y - 10 * s); g.lineTo(x + 6 * s, y + 14 * s); g.lineTo(x - 6 * s, y + 14 * s); g.fill(); g.fillStyle = '#f4f0e0'; g.beginPath(); g.ellipse(x, y - 11 * s, 9 * s, 4 * s, 0, 0, 6.283); g.fill(); g.beginPath(); g.arc(x - 5 * s, y - 13 * s, 3.5 * s, 0, 6.283); g.arc(x + 3 * s, y - 14 * s, 4 * s, 0, 6.283); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x - 5 * s, y - 6 * s, 2 * s, 16 * s); },
    wand: function (g, x, y, s) { g.save(); g.translate(x, y); g.rotate(0.7); g.fillStyle = '#2a1a10'; g.fillRect(-1.5 * s, -4 * s, 3 * s, 22 * s); g.fillStyle = '#f1e7d0'; g.fillRect(-1.5 * s, -4 * s, 3 * s, 3 * s); g.restore(); g.fillStyle = '#c48aff'; [[-6, -10, 6], [6, -14, 3.5], [-12, -2, 2.5], [2, -4, 2.5], [10, -6, 2]].forEach(function (q) { var cx = x + q[0] * s, cy = y + q[1] * s, r = q[2] * s; g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.3 : r; g.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } g.fill(); }); },
    cards: function (g, x, y, s) { for (var i = 0; i < 4; i++) { g.save(); g.translate(x - 6 * s + i * 4 * s, y + 2 * s - i * 2 * s); g.rotate(-0.3 + i * 0.2); g.fillStyle = '#f1e7d0'; rr(g, -6 * s, -9 * s, 12 * s, 17 * s, 1.5 * s); g.fill(); g.strokeStyle = '#12040a'; g.lineWidth = 0.6 * s; g.stroke(); g.fillStyle = i % 2 ? '#c4121c' : '#12040a'; g.font = F('p', 8 * s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(['A', 'K', 'Q', 'J'][i], 0, 0); g.restore(); } },
    stick: function (g, x, y, s) { g.fillStyle = '#2a2a30'; rr(g, x - 16 * s, y + 2 * s, 32 * s, 12 * s, 3 * s); g.fill(); g.fillStyle = '#8a8e96'; g.fillRect(x - 9 * s, y - 10 * s, 2.5 * s, 13 * s); g.fillStyle = '#c4121c'; g.beginPath(); g.arc(x - 7.8 * s, y - 11 * s, 5 * s, 0, 6.283); g.fill(); g.fillStyle = '#ffe36a'; g.beginPath(); g.arc(x + 4 * s, y + 7 * s, 3 * s, 0, 6.283); g.fill(); g.fillStyle = '#4aa8ff'; g.beginPath(); g.arc(x + 11 * s, y + 6 * s, 3 * s, 0, 6.283); g.fill(); },
    octo: function (g, x, y, s) { g.fillStyle = '#ff7ab0'; g.beginPath(); g.ellipse(x, y - 5 * s, 10 * s, 9 * s, 0, 0, 6.283); g.fill(); g.strokeStyle = '#ff7ab0'; g.lineWidth = 2.6 * s; g.lineCap = 'round'; for (var i = 0; i < 6; i++) { var bx = x - 8 * s + i * 3.2 * s; g.beginPath(); g.moveTo(bx, y + 2 * s); g.quadraticCurveTo(bx + (i % 2 ? 4 : -4) * s, y + 9 * s, bx + (i < 3 ? -3 : 3) * s, y + 15 * s); g.stroke(); } g.fillStyle = '#12040a'; g.beginPath(); g.arc(x - 3.5 * s, y - 6 * s, 1.8 * s, 0, 6.283); g.arc(x + 3.5 * s, y - 6 * s, 1.8 * s, 0, 6.283); g.fill(); g.fillStyle = '#7adfff'; g.font = F('a', 9 * s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♪', x + 14 * s, y - 12 * s); g.fillText('♫', x - 14 * s, y - 10 * s); },
    sword: function (g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-0.75); g.fillStyle = '#d8dde6'; g.beginPath(); g.moveTo(-2 * s, 6 * s); g.lineTo(-2 * s, -18 * s); g.lineTo(0, -22 * s); g.lineTo(2 * s, -18 * s); g.lineTo(2 * s, 6 * s); g.fill(); g.fillStyle = '#8a8e96'; g.fillRect(-0.4 * s, -18 * s, 0.8 * s, 23 * s); g.fillStyle = '#c8a040'; g.fillRect(-7 * s, 6 * s, 14 * s, 2.5 * s); g.fillStyle = '#3a2418'; g.fillRect(-1.6 * s, 8.5 * s, 3.2 * s, 8 * s); g.fillStyle = '#c8a040'; g.beginPath(); g.arc(0, 17.5 * s, 2.2 * s, 0, 6.283); g.fill(); g.restore(); },
    hat: function (g, x, y, s) { g.fillStyle = '#12040a'; g.beginPath(); g.ellipse(x, y + 8 * s, 16 * s, 4 * s, 0, 0, 6.283); g.fill(); g.fillRect(x - 9 * s, y - 14 * s, 18 * s, 22 * s); g.fillStyle = '#c4121c'; g.fillRect(x - 9 * s, y + 1 * s, 18 * s, 4 * s); g.fillStyle = '#f1e7d0'; g.fillRect(x + 3 * s, y - 7 * s, 5 * s, 7 * s); g.fillStyle = '#12040a'; g.font = F('a', 3.2 * s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10/6', x + 5.5 * s, y - 3.5 * s); }
  };
  function liveDot(g, x, y, r) { g.fillStyle = '#ff2630'; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
  function board(fn) { return function (g) { g.save(); g.translate(0, 8); g.scale(0.5, 1); g.beginPath(); g.rect(0, 0, 128, 48); g.clip(); fn(g); g.restore(); g.fillStyle = '#12040a'; g.fillRect(0, 8, 64, 1.5); g.fillRect(0, 54.5, 64, 1.5); }; }
  var P0 = POSTERS.length, ADB = [], ADP = {};
  TW.forEach(function (T, i) { var bk = 'tw237_' + T[0], pk = 'pp_' + POSTERS.length;
    HIPAINT[bk] = board(function (g) { var gr = g.createLinearGradient(0, 0, 128, 48); gr.addColorStop(0, '#2a1250'); gr.addColorStop(1, '#6a3ac8'); g.fillStyle = gr; g.fillRect(0, 0, 128, 48);
      g.fillStyle = 'rgba(255,255,255,.07)'; for (var k = 0; k < 7; k++) g.fillRect(k * 22 - 6, 0, 8, 48);
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(22, 24, 19, 0, 6.283); g.fill(); ICON[T[4]](g, 22, 25, 0.95);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2630'; rr(g, 50, 4, 30, 9, 2); g.fill(); liveDot(g, 55, 8.5, 1.6); fitText(g, 'LIVE ON TWITCH', 67, 8.8, 22, 5, 'a', '#f1e7d0');
      fitText(g, T[1], 86, 22, 76, 13, 'a', '#f1e7d0', '#12040a'); fitText(g, 'twitch.tv/' + T[2], 86, 34, 76, 7, 'a', '#e0c8ff'); fitText(g, 'FOLLOW. CHAT. LURK.', 86, 43, 70, 4.5, 'a', '#c8b0f0'); });
    HIPAINT[bk].big = true; // painted at twice the size, so the address reads
    POSTERS.push([T[1], '', '', '#3a1a6a', '#f1e7d0', 'twitch.tv/' + T[2]]);
    HIPAINT[pk] = function (g) { var H = 107; g.save(); g.scale(1, 64 / H); var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a1250'); gr.addColorStop(1, '#6a3ac8'); g.fillStyle = gr; g.fillRect(0, 0, 64, H); g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 3); g.fillRect(0, H - 3, 64, 3); g.fillRect(0, 0, 3, H); g.fillRect(61, 0, 3, H);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2630'; rr(g, 12, 8, 40, 10, 2); g.fill(); liveDot(g, 18, 13, 1.8); fitText(g, 'LIVE ON TWITCH', 34, 13.3, 28, 6, 'a', '#f1e7d0');
      g.save(); g.translate(32, 44); g.scale(1, 107 / 64 * 0.62); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(0, 0, 21, 0, 6.283); g.fill(); ICON[T[4]](g, 0, 1, 1.05); g.restore();
      var nm = T[1].split(' '); if (nm.length > 1 && T[1].length > 10) { fitText(g, nm.slice(0, -1).join(' '), 32, 70, 56, 12, 'a', '#f1e7d0', '#12040a'); fitText(g, nm[nm.length - 1], 32, 81, 56, 12, 'a', '#f1e7d0', '#12040a'); } else fitText(g, T[1], 32, 76, 56, 14, 'a', '#f1e7d0', '#12040a');
      fitText(g, 'twitch.tv/', 32, 91, 54, 6, 'a', '#c8b0f0'); fitText(g, T[2], 32, 99, 56, 8, 'a', '#f1e7d0'); g.restore(); };
    ADB.push(bk); ADP[T[0]] = pk; });
  // in the streets: each one twice in the billboard mix, and twice in the poster mix
  ADB.forEach(function (k) { BILLS.push(k); }); ADB.forEach(function (k) { BILLS.push(k); }); var n = POSTERS.length; for (var q = P0; q < n; q++) POSTERS.push(POSTERS[q]);
  // painted for the duplicates too (they share the painter)
  for (var q2 = n; q2 < POSTERS.length; q2++) HIPAINT['pp_' + q2] = HIPAINT['pp_' + (q2 - n + P0)];
  (function addNow() { if (!window.ATL || !ATL.add) return; var added = 0; ADB.concat(POSTERS.slice(P0).map(function (x, j) { return 'pp_' + (P0 + j); })).forEach(function (k) { if (!ATL.slots[k]) { ATL.add(k, HIPAINT[k], { hi: true, flat: true }); added++; } }); if (added) try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} })();
  // inside their places: a framed poster on the left wall
  var SHOPAD = {}; TW.forEach(function (T) { T[3].forEach(function (s) { SHOPAD[s] = ADP[T[0]]; }); }); var ADM = {};
  window.SHOPAD237 = SHOPAD;
  function adMesh(id) { if (ADM[id]) return ADM[id]; var R0 = ROOMS[id] || {}, d = R0.d || 9, z = d >= 8.4 ? 6.8 : 3.6, /* between the framed pictures (every 3.2 m from 2 m) */ m = new R3.Mesh();
    boxC(m, 0.0, 1.22, z - 0.54, 0.06, 2.98, z + 0.54, '#12040a'); boxC(m, 0.0, 1.18, z - 0.58, 0.05, 1.24, z + 0.58, '#c8a040'); boxC(m, 0.0, 2.96, z - 0.58, 0.05, 3.02, z + 0.58, '#c8a040');
    standQ(m, 0.065, z, Math.PI / 2, 0.96, 1.3, 2.9, TL(SHOPAD[id]), 1.35); /* update 240: the poster's own shape */ return ADM[id] = m.upload(); }
  var di = drawInterior; drawInterior = function (look) { var r = di.apply(this, arguments); var I = G.interior; if (I && !I.home && SHOPAD[I.id]) try { R3.draw(adMesh(I.id), ATT, { lit: false }); } catch (e) {} return r; };

  /* ================= 3. his videos on the tellies ================= */
  var LIST = 'PLBVdhTyv18cE', Y = { box: null, pl: null, key: null, fail: 0, t: 0, ok: 0, playing: 0 };
  function api(cb) { if (window.YT && YT.Player) return cb(); if (Y.fail) return; if (!api.q) { api.q = []; var prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = function () { if (prev) try { prev(); } catch (e) {} var q = api.q; api.q = []; q.forEach(function (f) { try { f(); } catch (e) {} }); };
      var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = function () { Y.fail = 1; }; document.head.appendChild(s); setTimeout(function () { if (!(window.YT && YT.Player)) Y.fail = 1; }, 15000); } api.q.push(cb); }
  function view() { var c = document.getElementById('gl'); return c && c.parentNode; }
  function kill() { Y.hole = null; if (Y.pl) try { Y.pl.destroy(); } catch (e) {} Y.pl = null; if (Y.box) Y.box.remove(); Y.box = null; Y.key = null; Y.ok = 0; Y.playing = 0; }
  function make(key, sc) { kill(); var v = view(), gl = document.getElementById('gl'); if (!v || !gl) return; Y.key = key; var asp = sc.w / (sc.y1 - sc.y0), W = 640, H = Math.round(W / asp);
    var b = Y.box = document.createElement('div'); b.id = 'yt237'; b.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;transform-origin:0 0;pointer-events:none;overflow:hidden;background:#000;visibility:hidden';
    b.innerHTML = '<div id="yt237p" style="position:absolute;inset:0"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.07),rgba(0,0,0,0) 55%,rgba(0,0,0,.4) 100%)"></div>'; b.W = W; b.H = H;
    v.insertBefore(b, gl); gl.style.background = 'transparent'; if (!v.style.background) v.style.background = '#000'; // under the picture: it shows only through the telly's screen (o.hole), behind anything in front of it
    if (window.__ytTest) { b.querySelector('#yt237p').style.background = 'linear-gradient(135deg,#c4121c,#3a1a6a)'; Y.ok = 1; return; }
    api(function () { if (Y.box !== b) return; try { Y.pl = new YT.Player('yt237p', { width: W, height: H, playerVars: { listType: 'playlist', list: LIST, autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, modestbranding: 1, iv_load_policy: 3 },
      events: { onReady: function (e) { if (Y.box !== b) return; var p = e.target; Y.ok = 1; try { p.setShuffle(true); p.setLoop(true); var L = p.getPlaylist(); if (L && L.length) p.playVideoAt(Math.floor(Math.random() * L.length)); else p.playVideo(); } catch (x) {} vol(); Y.t = 0; },
        onStateChange: function (e) { Y.playing = e.data === 1 ? 1 : Y.playing && e.data !== 0 && e.data !== 2 ? 1 : 0; }, onError: function () { if (Y.box === b) { try { Y.pl.nextVideo(); } catch (x) {} Y.errs = (Y.errs || 0) + 1; if (Y.errs > 3) { kill(); Y.fail = 1; } } } } }); } catch (x) { Y.fail = 1; kill(); } }); }
  function vol() { var p = Y.pl; if (!p || !p.setVolume || !Y.sc) return; var d = Math.hypot(P.x - Y.sc.x, P.z - Y.sc.z), k = Math.max(0, 1 - d / 14), v = sfx.muted ? 0 : Math.round(85 * k * k * sndV('music') * (G.homeRadio || RAD.on ? 0.35 : 1));
    try { if (v !== Y.v) { p.setVolume(v); Y.v = v; } } catch (e) {} }
  // the corners of the screen on the page (a perspective transform of the video onto them)
  function adj(m) { return [m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4], m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5], m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3]]; }
  function mm(a, b) { var c = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var s = 0; for (var k = 0; k < 3; k++) s += a[3 * i + k] * b[3 * k + j]; c[3 * i + j] = s; } return c; }
  function mv(m, v) { return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]; }
  function basis(p) { var m = [p[0][0], p[1][0], p[2][0], p[0][1], p[1][1], p[2][1], 1, 1, 1], v = mv(adj(m), [p[3][0], p[3][1], 1]); return mm(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]); }
  function homo(src, dst) { return mm(basis(dst), adj(basis(src))); }
  function toPage(x, y, z, rc) { var m = R3.cam.m, cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15]; if (cw < 0.05) return null; return [rc.x + (cx / cw * 0.5 + 0.5) * rc.w, rc.y + (0.5 - cy / cw * 0.5) * rc.h]; }
  function rect() { var gl = document.getElementById('gl'), v = view(), r = gl.getBoundingClientRect(), vr = v.getBoundingClientRect(), a = gl.width / gl.height, w = r.width, h = r.height; if (w / h > a) w = h * a; else h = w / a; return { x: r.left - vr.left + (r.width - w) / 2, y: r.top - vr.top + (r.height - h) / 2, w: w, h: h }; }
  function place(sc) { var b = Y.box, rc = rect(), x = sc.x + 0.004, zl = sc.z + sc.w / 2, zr = sc.z - sc.w / 2;
    var q = [toPage(x, sc.y1, zl, rc), toPage(x, sc.y1, zr, rc), toPage(x, sc.y0, zr, rc), toPage(x, sc.y0, zl, rc)];
    if (q.some(function (p) { return !p; }) || P.x < sc.x + 0.05) { b.style.visibility = 'hidden'; Y.hole = null; return; }
    var t = homo([[0, 0], [b.W, 0], [b.W, b.H], [0, b.H]], q); for (var i = 0; i < 9; i++) t[i] /= t[8];
    b.style.transform = 'matrix3d(' + [t[0], t[3], 0, t[6], t[1], t[4], 0, t[7], 0, 0, 1, 0, t[2], t[5], 0, t[8]].join(',') + ')';
    b.style.visibility = Y.ok ? 'visible' : 'hidden'; Y.hole = Y.ok && Y.playing !== -1 ? sc : null; }
  var di2 = drawInterior; drawInterior = function (look) { var r = di2.apply(this, arguments); try { tvStep(); } catch (e) { } return r; };
  function tvStep() { var I = G.interior, c = I && I.RM && I.RM.crt, on = c && navigator.onLine !== false && !Y.fail && G.mode === 'play' && !SV.tvOff239; /* update 239: the TV can be turned off */
    if (!on) { if (Y.box) kill(); return; } var key = (I.key || I.id) + ':' + (I.home || ''); if (Y.key !== key) make(key, CRTSCREEN223(c)); if (!Y.box) return; var sc = Y.sc = CRTSCREEN223(c);
    var busy = (window.SB198 && SB198.on) || (window.MINI236 && MINI236.on()) || G.cut;
    if (busy) { Y.box.style.visibility = 'hidden'; Y.hole = null; if (Y.pl && Y.pl.pauseVideo && Y.playing) try { Y.pl.pauseVideo(); Y.paused = 1; } catch (e) {} return; }
    if (Y.paused && Y.pl && Y.pl.playVideo) { try { Y.pl.playVideo(); } catch (e) {} Y.paused = 0; }
    vol(); place(sc); }
  // leaving, the menu out to the title, the app going to the background
  setInterval(function () { if (Y.box && (!G.interior || G.mode !== 'play')) kill(); }, 500);
  document.addEventListener('visibilitychange', function () { if (document.hidden && Y.pl && Y.pl.pauseVideo) try { Y.pl.pauseVideo(); } catch (e) {} else if (!document.hidden && Y.pl && Y.pl.playVideo && !(window.SB198 && SB198.on)) try { Y.pl.playVideo(); } catch (e) {} });
  var HOLE = {}; var dfx = drawFx; drawFx = function () { var r = dfx.apply(this, arguments); var sc = Y.hole; if (sc && Y.box && G.interior) try { var k = [sc.x, sc.z, sc.w, sc.y0, sc.y1].join(','); if (!HOLE[k]) { var m = new R3.Mesh(); standQ(m, sc.x + 0.008, sc.z, Math.PI / 2, sc.w, sc.y0, sc.y1, TL('white'), 1); HOLE[k] = m.upload(); } R3.draw(HOLE[k], ATT, { lit: false, hole: 1 }); } catch (e) {} return r; };
  window.YT237 = Y;

  /* ================= 4. the sofa, the joint and the SprayStation ================= */
  var GO = 0;
  // update 238: on the sofa itself (its seat), not on the floor in front of it. x: the seat, y: its height, tx: the near edge of the coffee table
  function seatAt() { var I = G.interior, RM = I && I.RM, R = CLUBROOM198(); if (!R) return null;
    if (I.flat && RM.flat) return { x: RM.flat.sofa.x + 0.3 + 0.35, y: 0.6, tx: 2.7, ty: 0.42 };
    if (RM.club) return { x: RM.club.sofa.x + 0.4 + 0.35, y: 0.6, tx: 2.6, ty: 0.42 };
    return { x: 4.82, y: 0.48, tx: 3.5, ty: 0.46 }; }
  function couchSeat() { var R = CLUBROOM198(), A = seatAt(); if (!R || !A) return null; return { id: 'spray237', x: A.x - 0.08, z: R.sz, y: A.y, a: -Math.PI / 2, kind: 'sofa', spray: 1 }; }
  var sm = sprayMenu; sprayMenu = function () { if (!GO && CLUBROOM198() && !G.seat) { var s = couchSeat(); if (s) { sitDown(s); return; } } return sm.apply(this, arguments); };
  // the use spot says what it does now
  var sf0 = stepFoot; stepFoot = function (dt) { if (G.indoorUses) G.indoorUses.forEach(function (u) { if (u.label === 'PLAY THE SPRAYSTATION') u.label = 'SIT ON THE SOFA'; });
    var S = G.seat; if (S && S.s.spray && !DIR198 && S.t > 0.3 && KIT.pressed('a')) { sprayGo(); return; }
    // after the SprayStation: getting up off the sofa comes down to the floor (not stood on the cushions)
    if (UP && DIR198 && DIR198 !== UP.D) { var kk = Math.max(0, Math.min(1, (DIR198.t - 0.8) / 0.5)); P.y = UP.y * (1 - kk); } else if (UP && !DIR198) { P.y = 0; UP = null; }
    return sf0.apply(this, arguments); };
  var UP = null;
  function lerp(a, b, k) { return a + (b - a) * k; } function ease(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
  function sprayGo() { var S = G.seat, smoking = !!(S && S.lit && (typeof holding !== 'function' || holding(S))); G.seat = null;
    var from = [CAM.x, CAM.y, CAM.z, CAM.at ? [CAM.at[0], CAM.at[1], CAM.at[2]] : [P.x, P.y + 1, P.z]];
    GO = 1; try { sprayMenu(); } finally { GO = 0; } var D = DIR198, R = CLUBROOM198(), A = seatAt(); if (!D || !R || !A) return; UP = { D: D, y: A.y }; var SS = S && S.s, SX = SS ? SS.x + 0.08 : A.x, SY = SS ? SS.y : A.y, SZ = SS ? SS.z : R.sz, reach = SX - A.tx + 0.15; UP.y = SY; /* update 239: from whichever seat on the sofa you are in */
    var mix = window.DIRMIX198, T0 = smoking ? 2.7 : 0, a = -Math.PI / 2, fx = Math.sin(a), fz = Math.cos(a), rx = Math.cos(a), rz = -Math.sin(a);
    var head = [SX + fx * 0.06, SY + 1.12, SZ + fz * 0.06], close = [head[0] + fx * 1.45 - rx * 0.6, head[1] + 0.08, head[2] + fz * 1.45 - rz * 0.6, [head[0] + rx * 0.12, head[1] - 0.12, head[2] + rz * 0.12]];
    var side = [SX + fx * 1.0 - rx * 2.1, SY + 1.0, SZ + fz * 1.0 - rz * 2.1, [SX + fx * 0.6, SY + 0.2, SZ + fz * 0.6]], tv = R.cam || [R.tvx + 1.25, R.tvy, R.tvz, [R.tvx, R.tvy, R.tvz]], step0 = D.step, puffed = 0;
    function toke(t) { if (t < 0.3) return 0; if (t < 0.75) return ease((t - 0.3) / 0.45); if (t < 1.65) return 1; if (t < 2.05) return 1 - ease((t - 1.65) / 0.4); return 0; }
    D.cam = function (t) { if (t < T0) return t < 0.85 ? mix(from, close, t / 0.85) : close; var u = t - T0, A = smoking ? close : from; if (u < 0.7) return mix(A, side, u / 0.7); if (u < 1.4) return side; return mix(side, tv, (u - 1.4) / 1.6); }; // to his side to watch him reach for the pad, then in to the telly
    D.pose = function (t) { var Q = pose0(); poseSit(Q); Q.y = -0.45;
      if (t < T0) { var up = toke(t); Q.sh[1] = [0.55 + up * 1.05, -0.15, 0.2 - up * 0.05]; Q.el[1] = 1.3 + up * 1.05; Q.hp = -0.1 * up - (t > 1.7 && t < 2.3 ? 0.18 * Math.sin((t - 1.7) / 0.6 * Math.PI) : 0); Q.sh[0][0] = 0.6; return Q; }
      var u = t - T0; if (u < 0.95) { var k = Math.sin(Math.min(1, u / 0.95) * Math.PI); Q.lean = 0.85 * k; Q.sh[0] = [0.6 + 0.9 * k, 0.2, 0]; Q.sh[1] = [0.6 + 0.9 * k, -0.2, 0]; Q.el[0] = Q.el[1] = 0.6 - 0.3 * k; return Q; }
      var k2 = ease((u - 0.95) / 0.35); Q.sh[0] = [lerp(0.6, 1.0, k2), 0.35, 0]; Q.sh[1] = [lerp(0.6, 1.0, k2), -0.35, 0]; Q.el[0] = Q.el[1] = lerp(0.4, 1.4, k2); return Q; };
    D.prop = function (t) { var u = t - T0, k = u < 0.45 ? 0 : ease((u - 0.45) / 0.5), fwd = lerp(reach, 0.32, k) - scoot(u) * (1 - k), hy = lerp(A.ty + 0.03, P.y + 0.68, k); R3.draw(SPRAYPAD198(), ATT, { m: MD(P.x + fx * fwd, hy, P.z + fz * fwd, a, -0.5 * k, 0, 1.7) }); /* the size of his hands */
      if (t < T0 + 0.5 && smoking && window.drawJoint) { var up = t < T0 ? toke(t) : 0, tj = up >= 1 ? 0.35 * 2.4 / 2 : Math.asin(Math.min(1, up)) / Math.PI * 0.35 * 2.4; drawJoint(P.x, P.y, P.z, P.a, tj); } };
    function scoot(u) { return u > 0 && u < 1.3 ? 0.35 * Math.sin(Math.min(1, u / 1.3) * Math.PI) : 0; } // shuffles to the edge of the seat to reach the table, then back
    D.step = function (t, dt) { var fin = function () { var u = t - T0; P.x = SX + fx * scoot(u); P.z = SZ; P.a = a; P.y = SY; }; fin();
      if (smoking && t > 1.85 && !puffed) { puffed = 1; G.high = Math.min(0.9, (G.high || 0) + 0.15); for (var k = 0; k < 9; k++) addFx({ k: 'puff', x: head[0] + fx * 0.2, y: head[1] - 0.05, z: head[2] + fz * 0.2, vx: fx * rnd(0.3, 0.7) + rnd(-0.15, 0.15), vy: rnd(0.15, 0.45), vz: fz * rnd(0.3, 0.7) + rnd(-0.15, 0.15), life: 2.6 + k * 0.2, s0: 0.12, grow: 0.7, col: [0.88, 0.88, 0.85], a0: 0.5 }); }
      if (t >= T0 && step0) step0(t - T0, dt); fin(); };
  }
  // getting up off it puts you where the SprayStation always did (not into the coffee table)
  var su = standUp; standUp = function () { var S = G.seat; if (!S || !S.s.spray) return su.apply(this, arguments); if (S.lit) toast('You flick the end away. Nice.'); G.seat = null; var R = CLUBROOM198(); if (R) { P.x = R.up != null ? R.up : R.sx + 0.9; P.z = R.sz; P.a = Math.PI / 2; P.y = 0; CAM.snap = 1; } };
  window.SPRAYGO237 = sprayGo;
  /* update 238 (his ask): Shithead Laboozie stops talking to himself in the Clubhouse. He still talks when you talk to him,
     in the cutscenes and on his jobs; it is only his idle lines that are gone. */
  var sy = say; say = function (p, txt) { if (p && p.who === 'lab' && G.interior && G.interior.id === 'club' && !G.cut && !G.talk && !(KIT.menuOpen && KIT.menuOpen())) return; return sy.apply(this, arguments); };
})();
