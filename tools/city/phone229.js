/* ---------- update 229 (his ask: "really focus on that phone"): the CumPhone, tidied and made into a proper phone.
   - The home screen is laid out like a phone: the apps in a set order (people and money first, getting about next, then
     the camera, photos, games and settings) and a dock along the bottom with Texts, Camera, Photos and Settings. The
     Radio app is gone (it did nothing useful).
   - CAMERA: a real camera. The view goes to your eyes and you aim it: drag (mouse or finger), the sticks or the
     arrow keys / WASD look round; zoom with the wheel, LB / RB, Q / E or the + and - buttons; flip to a selfie with Y,
     C or the flip button (you hold the phone out and the camera looks back at you); take the photo with the round
     button, A, RT, Space or Enter; B, Esc or the back arrow puts the phone away. The game's HUD is hidden while you shoot,
     and the photo is only the picture, no HUD. Photos are kept on this device.
   - PHOTOS: everything you have taken, newest first. Open one to see it big, where and when it was taken, and to set it
     as the phone's background, save it to your device, or delete it.
   - SETTINGS: the background (seven of its own, or any of your photos), the ringtone and the message tone (six each, you
     hear each one as you pick it; or Silent), and vibrate on or off. The message tone plays for every text; the
     ringtone plays when someone invites you to their party and when a Spooger driver or a Spooger Eats courier rings to
     say they are outside.
   - On a phone held upright the CumPhone is a phone again: nearly the whole screen, with its edge showing round it.
   ---------- */
(function () {
  var ST = { wall: 'moon', ring: 'synth', msg: 'drip', vib: 1 }; try { var sv = JSON.parse(localStorage.getItem('ccn-phone229') || 'null'); if (sv) for (var k in sv) ST[k] = sv[k]; } catch (e) {}
  function saveST() { try { localStorage.setItem('ccn-phone229', JSON.stringify(ST)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* ===== the photos (kept on this device) ===== */
  var PH = []; try { PH = JSON.parse(localStorage.getItem('ccn-photos229') || '[]') || []; } catch (e) { PH = []; }
  function savePH() { for (var tries = 0; tries < 50; tries++) { try { localStorage.setItem('ccn-photos229', JSON.stringify(PH)); return true; } catch (e) { if (PH.length <= 1) return false; PH.pop(); } } return false; }
  /* ===== sounds: ringtones and message tones, made on the spot ===== */
  var AC = null; function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function muted() { try { return localStorage.getItem('hs-muted') === '1'; } catch (e) { return false; } }
  function tone(f, t0, d, type, vol, f2) { var A = ac(); if (!A) return; var o = A.createOscillator(), g = A.createGain(), t = A.currentTime + t0; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.05); }
  function noise(t0, d, vol, f) { var A = ac(); if (!A) return; var n = A.createBuffer(1, Math.floor(A.sampleRate * d), A.sampleRate), b = n.getChannelData(0); for (var i = 0; i < b.length; i++) b[i] = (Math.random() * 2 - 1) * (1 - i / b.length); var s = A.createBufferSource(), g = A.createGain(), fl = A.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f || 1800; s.buffer = n; g.gain.value = vol || 0.3; s.connect(fl); fl.connect(g); g.connect(A.destination); s.start(A.currentTime + t0); }
  var RINGS = {
    synth: ['Cum City Synth', function () { [523, 659, 784, 1047, 784, 659].forEach(function (f, i) { tone(f, i * 0.12, 0.16, 'square', 0.07); }); [523, 659, 784, 1047, 784, 659].forEach(function (f, i) { tone(f, 0.9 + i * 0.12, 0.16, 'square', 0.07); }); }],
    bell: ['Old Bell', function () { for (var i = 0; i < 2; i++) for (var j = 0; j < 10; j++) tone(j % 2 ? 1250 : 1000, i * 1.1 + j * 0.05, 0.06, 'square', 0.06); }],
    retro: ['Retro Beep', function () { [0, 0.25, 0.5, 1.1, 1.35, 1.6].forEach(function (t) { tone(1400, t, 0.16, 'square', 0.06); }); }],
    organ: ['Haunted Organ', function () { [[262, 330, 392], [247, 311, 370], [233, 294, 349]].forEach(function (c, i) { c.forEach(function (f) { tone(f, i * 0.5, 0.55, 'triangle', 0.08); tone(f / 2, i * 0.5, 0.55, 'sine', 0.06); }); }); }],
    squelch: ['Squelch', function () { [0, 0.5, 1.0].forEach(function (t) { tone(140, t, 0.35, 'sawtooth', 0.12, 60); tone(300, t + 0.05, 0.2, 'sine', 0.08, 120); }); }],
    moan: ['Cumhead Hum', function () { tone(196, 0, 0.6, 'triangle', 0.12, 233); tone(233, 0.6, 0.6, 'triangle', 0.12, 175); tone(175, 1.2, 0.8, 'triangle', 0.12, 196); }],
    silent: ['Silent', function () {}]
  };
  var MSGS = {
    drip: ['Drip', function () { tone(1400, 0, 0.18, 'sine', 0.25, 500); tone(900, 0.12, 0.12, 'sine', 0.12, 1300); }],
    ping: ['Ping', function () { tone(1760, 0, 0.35, 'sine', 0.18); tone(2637, 0.06, 0.3, 'sine', 0.08); }],
    pop: ['Pop', function () { tone(600, 0, 0.08, 'sine', 0.3, 1400); }],
    chime: ['Chime', function () { tone(1047, 0, 0.3, 'triangle', 0.15); tone(1319, 0.12, 0.3, 'triangle', 0.15); tone(1568, 0.24, 0.45, 'triangle', 0.15); }],
    squirt: ['Squirt', function () { noise(0, 0.25, 0.5, 2400); tone(500, 0, 0.2, 'sine', 0.1, 1600); }],
    bloop: ['Bloop', function () { tone(300, 0, 0.12, 'square', 0.08, 600); tone(600, 0.12, 0.14, 'square', 0.08, 300); }],
    silent: ['Silent', function () {}]
  };
  function buzz(p) { if (!ST.vib) return; try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  window.PTONE229 = function (kind) { if (muted()) return; var L = kind === 'ring' ? RINGS : MSGS, k = kind === 'ring' ? ST.ring : ST.msg; try { (L[k] || L[Object.keys(L)[0]])[1](); } catch (e) {} buzz(kind === 'ring' ? [400, 200, 400] : [60, 40, 60]); };
  // the courier rings when they are outside
  if (typeof arrive === 'function') { var ar0 = arrive; arrive = function (S) { try { PTONE229('ring'); } catch (e) {} return ar0.apply(this, arguments); }; }
  /* ===== backgrounds ===== */
  function svgU(s) { return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s) + '")'; }
  function skyline() { var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 600" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12040a"/><stop offset=".6" stop-color="#4a0a16"/><stop offset="1" stop-color="#c4121c"/></linearGradient></defs><rect width="300" height="600" fill="url(#a)"/><circle cx="210" cy="170" r="46" fill="#ff2630" opacity=".85"/>', x = 0, r = 7;
    while (x < 300) { r = (r * 9301 + 49297) % 233280; var w = 22 + r % 30, h = 120 + (r >> 3) % 200; s += '<rect x="' + x + '" y="' + (600 - h) + '" width="' + (w + 1) + '" height="' + h + '" fill="' + (r % 2 ? '#0a0406' : '#140a0c') + '"/>'; for (var wy = 600 - h + 10; wy < 590; wy += 14) for (var wx = x + 4; wx < x + w - 5; wx += 8) { r = (r * 9301 + 49297) % 233280; if (r % 3 === 0) s += '<rect x="' + wx + '" y="' + wy + '" width="4" height="6" fill="#ffe36a" opacity=".8"/>'; } x += w; }
    return svgU(s + '</svg>') + ' center bottom/cover no-repeat'; }
  function drips() { var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 600" preserveAspectRatio="xMidYMin slice"><rect width="300" height="600" fill="#0a0406"/><path d="M0 0H300V40', x = 300, r = 3;
    while (x > 0) { r = (r * 9301 + 49297) % 233280; var w = 14 + r % 26, d = 40 + (r >> 2) % 220; s += 'Q' + (x - w * 0.2) + ' ' + (d + 30) + ' ' + (x - w / 2) + ' ' + (d + 30) + 'Q' + (x - w * 0.8) + ' ' + (d + 30) + ' ' + (x - w) + ' 40'; x -= w; }
    return svgU(s + 'V0z" fill="#9a0a14"/><path d="M0 0H300V18H0z" fill="#c4121c"/></svg>') + ' center top/cover no-repeat'; }
  function grid() { return 'linear-gradient(180deg,#12040a 0%,#3a0620 45%,#ff2630 50%,#12040a 51%),repeating-linear-gradient(90deg,transparent 0 28px,rgba(255,38,48,.5) 28px 30px)'; }
  var WALLS = {
    moon: ['Red Moon', null],
    cumhead: ['Cumhead', function () { var e = window.EMO227 ? window.EMO227('grin') : ''; return 'url("' + e + '") center 58%/62% no-repeat, radial-gradient(circle at 50% 55%,#5a0a14,#12040a 70%)'; }],
    city: ['Cum City at Night', skyline],
    drip: ['Dripping', drips],
    neon: ['Neon Grid', grid],
    cream: ['Cream Drops', function () { var e = window.EMO227 ? window.EMO227('splash') : ''; return 'url("' + e + '") 0 0/64px 64px repeat, linear-gradient(160deg,#f1e7d0,#c8b890)'; }],
    black: ['Midnight', function () { return '#050304'; }]
  };
  var wallCss = null; function applyWall() { var bg = null; if (/^photo:/.test(ST.wall)) { var t = +ST.wall.slice(6), p = PH.filter(function (q) { return q.t === t; })[0]; if (p) bg = 'linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.15) 40%,rgba(0,0,0,.55)),url("' + p.d + '") center/cover no-repeat'; }
      else if (WALLS[ST.wall] && WALLS[ST.wall][1]) bg = WALLS[ST.wall][1]();
    if (!wallCss) { wallCss = document.createElement('style'); document.head.appendChild(wallCss); }
    wallCss.textContent = bg ? '#menu.phone.home .mbox{background:' + bg + ' !important}' : ''; }
  applyWall();
  /* ===== the look ===== */
  (function () { var st = document.createElement('style'); st.textContent = [
    '#menu.phone.home .mlist.grid{grid-template-columns:repeat(4,1fr)!important}',
        '#menu.phone.home .mlist .dsep229{grid-column:1/-1;height:0;margin:2px 6px 0;border-top:1px solid rgba(241,231,208,.18);min-height:0;padding:0;background:none;pointer-events:none}',
    '#menu.phone.home .mbtn.app.dock229{background:rgba(255,255,255,.06)}',
    '.ph229g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:4px}.ph229g button{appearance:none;border:0;padding:0;aspect-ratio:1;background:#12080a center/cover no-repeat;border-radius:6px;cursor:pointer}',
    '.ph229v{width:100%;border-radius:10px;display:block;box-shadow:0 4px 16px rgba(0,0,0,.6)}.ph229i{color:#a6968f;font-size:12px;text-align:center;margin:6px 0 2px}',
    '.set229{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.set229 button{appearance:none;border:2px solid transparent;border-radius:10px;aspect-ratio:.6;cursor:pointer;padding:0;background-size:cover;background-position:center;position:relative;color:#f1e7d0;font:600 10px "Archivo Narrow",sans-serif}.set229 button.on{border-color:#ff2630}.set229 button span{position:absolute;left:0;right:0;bottom:4px;text-align:center;text-shadow:0 1px 2px #000}',
    /* upright phone: the phone with its edge showing (not the whole screen) */
    '@media (orientation:portrait) and (max-width:760px){#menu.phone .mbox{width:92vw!important;max-width:92vw!important;height:92vh!important;height:92dvh!important;border-radius:34px!important;box-shadow:0 0 0 6px #0b0b0d,0 0 0 8px #4a4a52,0 0 0 9px #1a1a1e,0 20px 50px rgba(0,0,0,.7)!important;margin:auto!important}#menu.phone{align-items:center!important;justify-content:center!important;background:rgba(5,3,4,.55)!important}#menu.phone .mbox::after{display:block!important}#menu.phone.tx227 .mbox::after{display:none!important}#menu.phone .mbox{padding-top:30px!important;padding-bottom:16px!important}#menu.phone .pbar{top:10px!important}}',
    /* the camera */
    'html.cam229 #top,html.cam229 #pad,html.cam229 #acts,html.cam229 #hsTouchTgl{display:none!important}',
    '#cam229{position:fixed;inset:0;z-index:55;touch-action:none;user-select:none;font-family:"Archivo Narrow",sans-serif;color:#f1e7d0}',
    '#cam229 .vf{position:absolute;inset:7% 6% 20% 6%;pointer-events:none}#cam229 .vf i{position:absolute;width:28px;height:28px;border:3px solid rgba(241,231,208,.85)}#cam229 .vf i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#cam229 .vf i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}#cam229 .vf i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}#cam229 .vf i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}',
    '#cam229 .vf b{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border:2px solid rgba(241,231,208,.7);border-radius:50%}',
    '#cam229 .bar{position:absolute;left:0;right:0;bottom:0;height:18%;min-height:96px;display:flex;align-items:center;justify-content:space-around;background:linear-gradient(0deg,rgba(0,0,0,.75),rgba(0,0,0,0));padding-bottom:env(safe-area-inset-bottom,0px)}',
    '#cam229 button{appearance:none;border:0;background:rgba(10,6,8,.6);color:#f1e7d0;cursor:pointer;font:700 13px "Archivo Narrow",sans-serif;letter-spacing:.06em;border-radius:50%;width:54px;height:54px;display:flex;align-items:center;justify-content:center}',
    '#cam229 .shut{width:76px;height:76px;background:#f1e7d0;box-shadow:0 0 0 4px rgba(10,6,8,.6),0 0 0 7px #f1e7d0}#cam229 .shut:active{transform:scale(.92)}',
    '#cam229 .thumb{border-radius:12px;background:#12080a center/cover no-repeat;box-shadow:0 0 0 2px #f1e7d0}',
    '#cam229 .top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px;background:linear-gradient(180deg,rgba(0,0,0,.6),rgba(0,0,0,0))}#cam229 .top span{flex:1;font-weight:700;letter-spacing:.14em;font-size:13px}#cam229 .top button{width:42px;height:42px;font-size:22px}',
    '#cam229 .zoom{position:absolute;right:12px;top:30%;display:flex;flex-direction:column;gap:8px}#cam229 .zoom button{width:44px;height:44px;font-size:22px}#cam229 .zoom em{font-style:normal;text-align:center;font-size:12px}',
    '#cam229 .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s}#cam229 .help{position:absolute;left:0;right:0;top:calc(60px + env(safe-area-inset-top,0px));text-align:center;font-size:12px;color:rgba(241,231,208,.8);text-shadow:0 1px 2px #000;pointer-events:none}'
  ].join('\n'); document.head.appendChild(st); })();
  /* ===== the home screen ===== */
  PIC2.photos = ['#ffe36a', '#e08a20', '<rect x="14" y="16" width="32" height="28" rx="4" fill="#f1e7d0"/><path d="M17 40 l8-10 l6 7 l4-4 l8 7z" fill="#3a8a3a"/><circle cx="38" cy="23" r="3.4" fill="#ff7a30"/>'];
  PIC2.settings = ['#6a6a72', '#2a2a30', '<circle cx="30" cy="30" r="12" fill="none" stroke="#f1e7d0" stroke-width="5" stroke-dasharray="5 3.4"/><circle cx="30" cy="30" r="5" fill="#f1e7d0"/>'];
  var ORDER = ['Spooger', 'Spooger Eats', 'Bank', 'Bag', 'Map', 'Jobs', 'Quests', 'Insurance', 'Sperm Snake'] /* update 236: Quests (online) */, DOCK = ['Texts', 'Camera', 'Photos', 'Settings'];
  function txt(l) { return String(l || '').replace(/<[^>]*>/g, '').replace(/\s*\(\d+\)\s*$/, '').trim(); }
  function bname(b) { var sp = b.querySelector('span'), n = sp && sp.lastChild; return String(n && n.nodeType === 3 ? n.textContent : b.textContent).replace(/\s*\(\d+\)\s*$/, '').trim(); }
  var km = KIT.menu; KIT.menu = function (o) { var home = o && o.cls === 'phone home' && o.items;
    if (home && !o.p229) { o.p229 = 1; o.items = o.items.filter(function (it) { return it && txt(it.label) !== 'Radio'; }); o.items.forEach(function (it) { if (txt(it.label) === 'Camera') it.fn = camOpen; });
      var at = o.items.findIndex(function (it) { return it.back; }); o.items.splice(at < 0 ? o.items.length : at, 0, { label: picon2('photos') + 'Photos', cls: 'app', fn: photosApp }, { label: picon2('settings') + 'Settings', cls: 'app', fn: settingsApp }); }
    var r = km.apply(this, arguments);
    // laid out once every app is in (other parts add theirs on the way): the main apps in order, a line, the dock, Close
    if (home) try { var list = document.querySelector('#menu .mlist'); if (list) { var bs = [].slice.call(list.children), close = bs.filter(function (b) { return b.hasAttribute('data-back'); }), apps = bs.filter(function (b) { return !b.hasAttribute('data-back'); });
      var dock = apps.filter(function (b) { return DOCK.indexOf(bname(b)) >= 0; }), main = apps.filter(function (b) { return dock.indexOf(b) < 0; }), rank = function (b) { var i = ORDER.indexOf(bname(b)); return i < 0 ? 50 : i; };
      main.sort(function (a, b) { return rank(a) - rank(b); }); dock.sort(function (a, b) { return DOCK.indexOf(bname(a)) - DOCK.indexOf(bname(b)); }); dock.forEach(function (b) { b.classList.add('dock229'); });
      var sep = document.createElement('div'); sep.className = 'dsep229'; main.concat([sep], dock, close).forEach(function (b) { list.appendChild(b); }); } } catch (e) {}
    return r; };
  function sub(title, subt, html, items, back) { KIT.menu({ cls: 'phone', title: title, sub: subt, html: (typeof pbar2 === 'function' ? pbar2() : '') + (html || ''), items: (items || []).concat([{ label: '‹ ' + (back ? back[0] : 'Apps'), back: true, cls: 'pback', fn: back ? back[1] : phoneOpen }]) }); }
  /* ===== settings ===== */
  function settingsApp() { sub('Phone Settings', 'Make the CumPhone yours.', '', [
    { label: prow('photos', 'Background', (/^photo:/.test(ST.wall) ? 'One of your photos' : (WALLS[ST.wall] || WALLS.moon)[0])), fn: wallMenu },
    { label: prow('music', 'Ringtone', RINGS[ST.ring] ? RINGS[ST.ring][0] : ''), fn: function () { toneMenu('ring'); } },
    { label: prow('texts221' in PIC2 ? 'texts221' : 'music', 'Message tone', MSGS[ST.msg] ? MSGS[ST.msg][0] : ''), fn: function () { toneMenu('msg'); } },
    { label: prow('settings', 'Vibrate', ST.vib ? 'On' : 'Off'), fn: function () { ST.vib = ST.vib ? 0 : 1; saveST(); if (ST.vib) buzz(120); settingsApp(); } }]); }
  function wallMenu() { var cells = Object.keys(WALLS).map(function (k) { var bg = WALLS[k][1] ? WALLS[k][1]() : 'radial-gradient(circle at 70% 18%,#5a0a10 0 14%,#2a060a 15%,transparent 46%),linear-gradient(175deg,#1c0b0e,#070405 70%)'; return '<button data-w="' + k + '" class="' + (ST.wall === k ? 'on' : '') + '" style="background:' + bg.replace(/"/g, "'") + '"><span>' + esc(WALLS[k][0]) + '</span></button>'; });
    PH.slice(0, 12).forEach(function (p) { var k = 'photo:' + p.t; cells.push('<button data-w="' + k + '" class="' + (ST.wall === k ? 'on' : '') + '" style="background-image:url(\'' + p.d + '\')"><span>Photo</span></button>'); });
    sub('Background', PH.length ? 'Pick one, or one of your photos.' : 'Pick one. Your photos show here too once you take some.', '<div class="set229">' + cells.join('') + '</div>', [], ['Phone Settings', settingsApp]);
    [].forEach.call(document.querySelectorAll('#menu [data-w]'), function (b) { b.addEventListener('click', function () { ST.wall = b.getAttribute('data-w'); saveST(); applyWall(); try { sfx.play('select'); } catch (e) {} toast('Background set.'); wallMenu(); }); }); }
  function toneMenu(kind) { var L = kind === 'ring' ? RINGS : MSGS, cur = kind === 'ring' ? ST.ring : ST.msg;
    sub(kind === 'ring' ? 'Ringtone' : 'Message tone', 'Pick one to hear it.', '', Object.keys(L).map(function (k) { return { label: (k === cur ? '✓  ' : '') + L[k][0], fn: function () { if (kind === 'ring') ST.ring = k; else ST.msg = k; saveST(); if (!muted()) L[k][1](); toneMenu(kind); } }; }), ['Phone Settings', settingsApp]); }
  /* ===== photos ===== */
  function when(t) { var d = new Date(t); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
  function photosApp() { if (!PH.length) { sub('Photos', 'No photos yet.', '<p style="color:#a6968f;font-size:13px;text-align:center;margin:30px 10px">Open the Camera and take some.</p>', [{ label: prow('cam', 'Open the Camera', ''), fn: camOpen }]); return; }
    sub('Photos', PH.length + ' photo' + (PH.length === 1 ? '' : 's'), '<div class="ph229g">' + PH.map(function (p, i) { return '<button data-p="' + i + '" aria-label="Photo ' + (i + 1) + '" style="background-image:url(\'' + p.d + '\')"></button>'; }).join('') + '</div>', []);
    [].forEach.call(document.querySelectorAll('#menu [data-p]'), function (b) { b.addEventListener('click', function () { photoView(+b.getAttribute('data-p')); }); }); }
  function photoView(i) { var p = PH[i]; if (!p) { photosApp(); return; }
    sub('Photo', '', '<img class="ph229v" src="' + p.d + '" alt=""><div class="ph229i">' + esc((p.w ? p.w + ' · ' : '') + when(p.t)) + '</div>', [
      { label: 'SET AS BACKGROUND', fn: function () { ST.wall = 'photo:' + p.t; saveST(); applyWall(); toast('Background set.'); } },
      { label: 'SAVE TO YOUR DEVICE', fn: function () { saveOut(p); } },
      i > 0 ? { label: '‹ NEWER', fn: function () { photoView(i - 1); } } : null, i < PH.length - 1 ? { label: 'OLDER ›', fn: function () { photoView(i + 1); } } : null,
      { label: 'DELETE', fn: function () { KIT.menu({ cls: 'phone', title: 'Delete this photo?', items: [{ label: 'DELETE', fn: function () { if (ST.wall === 'photo:' + p.t) { ST.wall = 'moon'; saveST(); applyWall(); } PH.splice(i, 1); savePH(); toast('Deleted.'); photosApp(); } }, { label: 'KEEP IT', back: true, fn: function () { photoView(i); } }] }); } }].filter(Boolean), ['Photos', photosApp]); }
  function saveOut(p) { var name = 'cum-city-' + new Date(p.t).toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.jpg';
    try { var bin = atob(p.d.split(',')[1]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); var file = new File([u], name, { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: 'Cum City Nights' }).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 3000); toast('Saved: ' + name); } catch (e) { toast('This device would not save it.'); } }
  /* ===== the camera ===== */
  var CM = null, UI = null;
  function camOpen() { if (typeof phoneClose === 'function') phoneClose(); if (!P || G.mode !== 'play' || G.cut) return; if (P.state !== 'foot') { toast('Get out of the vehicle to take photos.'); return; }
    CM = G.cam229 = { yaw: P.a, pit: 0, fov: 1.0, selfie: 0, snap: 0, last: 0 }; document.documentElement.classList.add('cam229'); buildUI(); try { sfx.play('blip'); } catch (e) {} }
  function camClose() { if (!CM) return; CM = G.cam229 = null; document.documentElement.classList.remove('cam229'); if (UI) { UI.remove(); UI = null; } CAM.snap = 1; }
  window.CAM229 = { open: camOpen, close: camClose };
  function buildUI() { if (UI) UI.remove(); UI = document.createElement('div'); UI.id = 'cam229';
    UI.innerHTML = '<div class="vf"><i></i><i></i><i></i><i></i><b></b></div><div class="top"><button data-c="back" aria-label="Put the phone away">‹</button><span>PHOTO</span></div><div class="help">Drag to aim · ' + (KIT.gamepad ? 'sticks aim, A takes it, Y selfie, B back' : 'arrows or WASD aim, Space takes it, C selfie, Esc back') + '</div>' +
      '<div class="zoom"><button data-c="zin" aria-label="Zoom in">+</button><em id="cz229">1×</em><button data-c="zout" aria-label="Zoom out">−</button></div>' +
      '<div class="bar"><button class="thumb" data-c="photos" aria-label="Photos" style="' + (PH[0] ? 'background-image:url(\'' + PH[0].d + '\')' : '') + '"></button><button class="shut" data-c="shot" aria-label="Take the photo"></button><button data-c="flip" aria-label="Selfie">⟲</button></div><div class="flash"></div>';
    document.body.appendChild(UI);
    UI.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b || dragged) return; var c = b.getAttribute('data-c'); if (c === 'back') camClose(); else if (c === 'shot') shot(); else if (c === 'flip') flip(); else if (c === 'zin') zoom(1); else if (c === 'zout') zoom(-1); else if (c === 'photos') { camClose(); phoneOpen(); photosApp(); } });
    var drag = null, dragged = false; UI.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) { dragged = false; return; } drag = [e.clientX, e.clientY]; dragged = false; });
    UI.addEventListener('pointermove', function (e) { if (!drag || !CM) return; var dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) > 3) dragged = true; drag = [e.clientX, e.clientY]; var k = 0.006 * CM.fov; CM.yaw -= dx * k * (CM.selfie ? -1 : 1); CM.pit = clamp(CM.pit - dy * k, -1.2, 1.2); });
    UI.addEventListener('pointerup', function () { drag = null; setTimeout(function () { dragged = false; }, 0); });
    UI.addEventListener('wheel', function (e) { e.preventDefault(); zoom(e.deltaY < 0 ? 1 : -1); }, { passive: false }); }
  function zoom(d) { if (!CM) return; CM.fov = clamp(CM.fov * (d > 0 ? 0.8 : 1.25), 0.25, 1.2); var el = document.getElementById('cz229'); if (el) el.textContent = (1.0 / CM.fov).toFixed(1).replace(/\.0$/, '') + '×'; }
  function flip() { if (!CM) return; CM.selfie = CM.selfie ? 0 : 1; CM.yaw += Math.PI; CM.pit = CM.selfie ? -0.15 : 0; try { sfx.play('select'); } catch (e) {} }
  function shot() { if (!CM || CM.snap) return; CM.snap = 1; }
  function shutterSound() { if (muted()) return; noise(0, 0.05, 0.5, 3000); noise(0.07, 0.06, 0.4, 2000); }
  // keys and the controller while the camera is up
  var KEYS = {}; window.addEventListener('keydown', function (e) { if (!CM) return; KEYS[e.code] = 1; var c = e.code;
    if (c === 'Space' || c === 'Enter') { shot(); e.preventDefault(); } else if (c === 'Escape' || c === 'Backspace') { camClose(); e.preventDefault(); } else if (c === 'KeyC' || c === 'KeyF') flip(); else if (c === 'KeyE' || c === 'Equal') zoom(1); else if (c === 'KeyQ' || c === 'Minus') zoom(-1); });
  window.addEventListener('keyup', function (e) { KEYS[e.code] = 0; });
  var GPW = {}; function padStep(dt) { var gp = navigator.getGamepads ? navigator.getGamepads() : [], g = null; for (var i = 0; i < gp.length; i++) if (gp[i] && gp[i].connected) { g = gp[i]; break; } var turn = 0, tilt = 0;
    if (KEYS.ArrowLeft || KEYS.KeyA) turn += 1; if (KEYS.ArrowRight || KEYS.KeyD) turn -= 1; if (KEYS.ArrowUp || KEYS.KeyW) tilt += 1; if (KEYS.ArrowDown || KEYS.KeyS) tilt -= 1;
    if (g) { var ax = (g.axes[2] || 0) + (g.axes[0] || 0), ay = (g.axes[3] || 0) + (g.axes[1] || 0); if (Math.abs(ax) > 0.15) turn -= ax; if (Math.abs(ay) > 0.15) tilt -= ay;
      [[0, shot], [7, shot], [1, camClose], [3, flip], [5, function () { zoom(1); }], [4, function () { zoom(-1); }]].forEach(function (q) { var b = g.buttons[q[0]], on = !!(b && (b.pressed || b.value > 0.5)); if (on && !GPW[q[0]]) q[1](); GPW[q[0]] = on; }); }
    if (!CM) return; CM.yaw += turn * dt * 1.8 * CM.fov * (CM.selfie ? -1 : 1); CM.pit = clamp(CM.pit + tilt * dt * 1.4 * CM.fov, -1.2, 1.2); }
  // you stand still and hold the phone up
  var sf = stepFoot; stepFoot = function (dt) { if (!CM) return sf(dt); P.vx = P.vz = 0; P.sp = 0; if (CM.selfie) P.a = CM.yaw + Math.PI; else P.a = CM.yaw; P.y = standY(P.x, P.z, P.y + 0.5); if (P.state !== 'foot' || P.hurtT > 0.3) camClose(); };
  var po = poseOfPlayer; poseOfPlayer = function () { var Q = po.apply(this, arguments); if (CM && CM.selfie && Q) { Q.sh[1] = [1.55, -0.35, 0.1]; Q.el[1] = 0.15; } return Q; };
  var dp = drawPlayer; drawPlayer = function () { if (CM && !CM.selfie) return; return dp.apply(this, arguments); };
  var sc = stepCamera; stepCamera = function (dt) { var r = sc.apply(this, arguments); if (!CM) return r; if (G.mode !== 'play' || !P || G.cut || P.state !== 'foot' || KIT.menuOpen()) { if (G.cut || P.state !== 'foot') camClose(); return r; } padStep(Math.min(0.1, dt || 0.016));
    var ey = P.y + ((RIGS[P.rig] && RIGS[P.rig].eyeY) || 1.55), cy = Math.cos(CM.pit), f = [Math.sin(CM.yaw) * cy, Math.sin(CM.pit), Math.cos(CM.yaw) * cy];
    if (CM.selfie) { var hx = P.x, hz = P.z, hy = ey - 0.05; CAM.x = hx - f[0] * 2.0; CAM.y = hy - f[1] * 2.0 + 0.15; CAM.z = hz - f[2] * 2.0; CAM.at = [hx, hy - 0.2, hz]; }
    else { CAM.x = P.x + Math.sin(CM.yaw) * 0.12; CAM.y = ey; CAM.z = P.z + Math.cos(CM.yaw) * 0.12; CAM.at = [CAM.x + f[0] * 10, CAM.y + f[1] * 10, CAM.z + f[2] * 10]; }
    CAM.yaw = CM.yaw; CAM.snap = 1; return r; };
  var scam = R3.setCam; R3.setCam = function (eye, at, fov, up) { if (CM && G.mode === 'play') fov = CM.fov; return scam.call(this, eye, at, fov, up); };
  // the picture is taken as the frame is drawn (the 3D picture only, no HUD); the HUD is not drawn while the camera is up
  var dh = drawHud; drawHud = function () { if (!CM) return dh.apply(this, arguments);
    if (CM.snap === 1) { CM.snap = 2; try { var cv = R3.canvas, W = cv.width, H = cv.height, k = Math.min(1, 960 / W), c2 = document.createElement('canvas'); c2.width = Math.round(W * k); c2.height = Math.round(H * k); c2.getContext('2d').drawImage(cv, 0, 0, c2.width, c2.height);
        var d = c2.toDataURL('image/jpeg', 0.82), w = ''; try { var di = typeof dAt === 'function' && !G.interior ? dAt(P.x, P.z) : null; w = G.interior ? (G.interior.name || (SHOPS[G.interior.key] && SHOPS[G.interior.key].name) || 'Indoors') : di && di.name ? di.name : ''; } catch (e) {}
        PH.unshift({ d: d, t: Date.now(), w: w }); if (PH.length > 60) PH.length = 60; var ok = savePH(); shutterSound(); var fl = UI && UI.querySelector('.flash'); if (fl) { fl.style.transition = 'none'; fl.style.opacity = '0.9'; requestAnimationFrame(function () { fl.style.transition = 'opacity .35s'; fl.style.opacity = '0'; }); }
        var th = UI && UI.querySelector('.thumb'); if (th) th.style.backgroundImage = 'url("' + d + '")'; if (!ok) toast('The phone is full: delete some photos.'); } catch (e) { toast('The photo did not take.'); }
      setTimeout(function () { if (CM) CM.snap = 0; }, 350); } };
})();
