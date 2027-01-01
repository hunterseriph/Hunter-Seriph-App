/* ---------- update 340, boot.js: UNCLE BEEB'S TAVERN SPLODERS, the front door ----------
   The game itself is in games/sploders/*.js. It is opened as games/cum-city-nights.html?sploders: the same engine, the same fighting, its own tavern, its own
   quests, its own save (ts-save). window.SPLMODE is set before the city's own save is read, and while it is on nothing of the city's is read or written. ---------- */
(function () {
  if (!window.SPLMODE || !window.N322) return;
  var N = window.N322, S = window.SPL = window.SPL || {}, V = '?v=341', el, bar, n = 0, all;
  N.BY.splhub = { id: 'splhub', n: 'Beebs Tavern', k: '#b58cff' }; N.BY.spl = { id: 'spl', n: 'Tavern Sploders', k: '#e9a23b' }; N.count.splhub = 1; N.count.spl = 420;
  /* only what it needs */ N.FILES = ['core', 'look', 'fx', 'den', 'streets', 'bigs', 'foes', 'boss', 'props', 'props2', 'rogue', 'rooms', 'rooms2', 'quest', 'net'];
  S.FILES = ['quests', 'quests2', 'data', 'data2', 'core', 'arms2', 'ui', 'gear', 'hub', 'skills', 'places', 'places2', 'places3', 'beasts', 'beasts2', 'run', 'jobs', 'jobs2', 'hunt', 'hunt2', 'club', 'trophy', 'tap', 'party', 'songs', 'songs2', 'start'];
  function screen() { el = document.createElement('div'); el.id = 'spload'; el.innerHTML = '<img src="../assets/ts-logo.webp" alt="Uncle Beeb\'s Tavern Sploders"><div class="b"><i></i></div><p>Warming the beer</p>'; var st = document.createElement('style'); st.textContent = '#spload{position:fixed;inset:0;z-index:80;background:#0a0609;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;transition:opacity .6s}#spload img{width:min(560px,82vw);height:auto}#spload .b{width:min(300px,60vw);height:6px;background:#2a1a1c}#spload .b i{display:block;height:100%;width:0;background:#e9a23b;transition:width .25s}#spload p{margin:0;color:#a6968f;font:500 16px/1.2 "Archivo Narrow",sans-serif}'; document.head.appendChild(st); document.body.appendChild(el); bar = el.querySelector('i'); }
  S.loaded = function () { if (!el) return; el.style.opacity = 0; setTimeout(function () { if (el) { el.remove(); el = null; } }, 650); };
  function tick() { n++; if (bar) bar.style.width = Math.round(100 * n / all) + '%'; }
  function add(src, next) { var s = document.createElement('script'); s.src = src + V; s.onload = function () { tick(); setTimeout(next, 0); }; s.onerror = function () { (S.miss = S.miss || []).push(src); tick(); setTimeout(next, 0); }; document.head.appendChild(s); }
  S.title = function () { G.mode = 'title'; P = null; KIT.closeMenu(); };
  S.boot = function () { if (S.up) return; S.up = 1; all = N.FILES.length + S.FILES.length; screen(); var A = N.FILES.map(function (f) { return 'nights/' + f + '.js'; }).concat(S.FILES.map(function (f) { return 'sploders/' + f + '.js'; })), i = 0, k = N.FILES.length; N.load0 = N.load; N.load = function (fn) { if (fn) fn(); }; (function go() { if (i === k) N.ready = 1; if (i >= A.length) { try { S.start(); } catch (e) { console.error('sploders start', e); } return; } add(A[i++], go); })(); };
  setTimeout(S.boot, 30);
})();
