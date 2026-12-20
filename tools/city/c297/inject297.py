"""Update 297 for Cum City Nights: run after c294/inject294.py.
His asks: a cleaner Options menu with sub menus (Audio, Display, Game, Controls), and the extra options we talked about for
running smoother: a loading screen that gets the city ready before you play (so it doesn't stutter loading in), and a
detail setting (Auto, or fixed High to Lowest). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
JS = r"""
/* ==== c297 begin ==== */
/* update 297 (his asks: Options split into Audio / Display / Game / Controls; a loading screen and a detail setting) */
window.HSO_TABS = 1;   // hs-options.js draws Options as sub menus for this game
(function () {
  var LS = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, SS = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---- detail: Auto lets the game drop detail when it's struggling (as before); the others hold it at one level ---- */
  var DN = ['AUTO', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST'], DET = LS('ccn-detail', 'AUTO'); if (DN.indexOf(DET) < 0) DET = 'AUTO';
  var LVS = [{ ped: 75, lod: 25, car: 230, det: 130, veg: 80, front: 330, units: 420, glass: 200, club: 1600 },
    { ped: 60, lod: 18, car: 180, det: 100, veg: 60, front: 260, units: 300, glass: 140, club: 1200 },
    { ped: 48, lod: 12, car: 140, det: 75, veg: 45, front: 200, units: 220, glass: 100, club: 900 },
    { ped: 36, lod: 8, car: 110, det: 55, veg: 35, front: 150, units: 160, glass: 70, club: 700 }];
  Object.keys(PQ258).forEach(function (k) { var v = PQ258[k]; Object.defineProperty(PQ258, k, { configurable: true, enumerable: true,
    get: function () { if (DET === 'AUTO') return v; var L = LVS[DN.indexOf(DET) - 1]; return k === 'lv' ? DN.indexOf(DET) - 1 : (L[k] !== undefined ? L[k] : v); }, set: function (x) { v = x; } }); });

  /* ---- loading screen: before you play, the city round you is built and drawn once, so it doesn't stutter in ---- */
  var LOADON = LS('ccn-loadscreen', true) !== false;
  function loadScreen() {
    /* update 302: it builds round wherever you are each frame (joining Cum City Online moves you to your shop straight after
       the game starts, so the old fixed spot never finished and the loading screen stuck), and it never waits more than 20 s */
    function wantAt(cx, cz) { var R = VIEWR + 40, want = [], i0 = Math.max(0, Math.floor((cx - R) / CS)), i1 = Math.min(CXN - 1, Math.floor((cx + R) / CS)), j0 = Math.max(0, Math.floor((cz - R) / CS)), j1 = Math.min(CZN - 1, Math.floor((cz + R) / CS));
      for (var cj = j0; cj <= j1; cj++) for (var ci = i0; ci <= i1; ci++) if (Math.hypot((ci + 0.5) * CS - cx, (cj + 0.5) * CS - cz) < R) want.push(chunkKey(ci, cj)); return want; }
    var warm = 0, done = false, t00 = performance.now();
    KIT.menu({ title: 'Loading', html: '<div class="ld297"><div class="ld297-t">Getting Cum City ready</div><div class="ld297-b"><i id="ld297f"></i></div><div class="ld297-p" id="ld297p">0%</div></div>', items: [] });
    function step() { if (done) return; var t0 = performance.now();
      try { CAM.snap = 1; stepCamera(1 / 60); } catch (e) {}   /* the camera comes with you, so the world loads round you and not where you started */
      var cx = P.x, cz = P.z, want = wantAt(cx, cz), total = want.length || 1; updateChunks(cx, cz, 45);   // as much as fits in a frame, nearest first
      var have = want.filter(function (k) { return CHUNKS[k]; }).length, f = have / total; if (performance.now() - t00 > 20000) { have = total; warm = 4; }
      if (have >= total) { warm++; f = Math.min(1, 0.95 + warm * 0.0125); }   // a few frames drawn with it all there: the graphics card gets everything ready too
      var fe = document.getElementById('ld297f'), pe = document.getElementById('ld297p'); if (fe) fe.style.width = (f * 100).toFixed(1) + '%'; if (pe) pe.textContent = Math.round(f * 100) + '%';
      if (warm >= 4 || !document.getElementById('ld297f')) { done = true; if (document.getElementById('ld297f')) KIT.closeMenu(); return; }
      requestAnimationFrame(step); }
    requestAnimationFrame(step); }
  var st = document.createElement('style'); st.textContent = '.ld297{display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 4px 6px;min-width:min(380px,80vw)}.ld297-t{font:600 14px/1.2 var(--body,system-ui,sans-serif);color:#cfc3b6;letter-spacing:.04em}.ld297-b{width:100%;height:8px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}.ld297-b i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#7a0a10,#ff2630);transition:width .12s}.ld297-p{font:800 13px/1 var(--body,system-ui,sans-serif);color:#fff;letter-spacing:.1em}';
  document.head.appendChild(st);
  var sg = startGame; startGame = function () { var r = sg.apply(this, arguments); try { if (LOADON && G.mode === 'play' && P) loadScreen(); } catch (e) {} return r; };

  /* ---- the Options rows: each in its sub menu, and the two new ones under Display ---- */
  var km = KIT.menu; KIT.menu = function (o) {
    if (o && o.title === 'Options' && o.items) { var items = o.items.slice();
      items.forEach(function (it) { if (!it || it.sec || (it.hso && it.hso.sec)) return; var L = String(it.label || '').toUpperCase();
        if (/^MOUSE/.test(L) || /^PLANE STICK/.test(L) || /^AIM ASSIST/.test(L)) it.sec = 'CONTROLS'; else if (/^FIRST PERSON/.test(L)) it.sec = 'GAMEPLAY'; else if (/^RADIO:/.test(L)) it.sec = 'AUDIO'; });
      var at = items.length - 1;
      items.splice(at, 0,
        { label: 'DETAIL', sub: 'Auto lowers the detail when the game is struggling. The others keep it fixed.', hso: { k: 'choice', n: 'DETAIL', sec: 'DISPLAY', opts: DN, get: function () { return DET; }, set: function (v) { DET = v; SS('ccn-detail', v); } } },
        { label: 'LOADING SCREEN', sub: 'Gets the city ready before you play, so it doesn\u2019t stutter loading in.', hso: { k: 'toggle', n: 'LOADING SCREEN', sec: 'DISPLAY', get: function () { return LOADON; }, set: function (v) { LOADON = !!v; SS('ccn-loadscreen', LOADON); } } });
      var o2 = {}; for (var k in o) o2[k] = o[k]; o2.items = items; return km.call(this, o2); }
    return km.apply(this, arguments); };
})();
/* ==== c297 end ==== */
"""
if '/* ==== c297 begin ==== */' not in s:
    a = '/* ==== c292 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c297 in')
