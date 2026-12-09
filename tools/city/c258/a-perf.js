/* ---------- update 258 (his ask: "right now the game is starting to lag ... can you look in to why its getting lag and
   optimise it as much as you can"). What was found and what was done:
   - THE LAG THAT BUILT UP: lights that are meant to last one frame (the shop fronts' glow, TB's neon, the Clubhouse's
     uplight, police sirens) were never taken away again, so the list of lights grew by dozens every second at night and
     was sorted every frame. After a while that alone could cost more than the whole rest of the frame. Each frame's lights
     are now cleared once they have been used.
   - The game watches its own frame rate. When it cannot hold it, it draws people, cars, trees and the small details a
     little less far away (and goes back up when it can), so a busy street at night stays smooth.
   - Road look-up caches that grew without end as you drove round are cleared now and then.
   - The car damage system no longer checks every mesh the city builds, only the cars'. ---------- */
(function () {
  /* ---- 1. one-frame lights are used once, then let go ---- */
  var dw = drawWorld; drawWorld = function (look) { try { tick(); return dw.apply(this, arguments); } finally { var L = G.dynLights; if (L && L.length) { var keep = []; for (var i = 0; i < L.length; i++) if (L[i].life !== undefined) keep.push(L[i]); if (keep.length > 48) keep = keep.slice(keep.length - 48); G.dynLights = keep; } } };

  /* ---- 2. the frame-rate governor ---- */
  var LV = [{ ped: 75, lod: 25, car: 230, det: 130, veg: 80, front: 330, units: 420, glass: 200, club: 1600 },
    { ped: 60, lod: 18, car: 180, det: 100, veg: 60, front: 260, units: 300, glass: 140, club: 1200 },
    { ped: 48, lod: 12, car: 140, det: 75, veg: 45, front: 200, units: 220, glass: 100, club: 900 },
    { ped: 36, lod: 8, car: 110, det: 55, veg: 35, front: 150, units: 160, glass: 70, club: 700 }];
  function set(lv) { var o = LV[lv]; for (var k in o) PQ258[k] = o[k]; PQ258.lv = lv; }
  var last = 0, avg = 16.7, slowT = 0, fastT = 0;
  function tick() { var now = performance.now(); if (last) { var dt = Math.min(100, now - last); avg += (dt - avg) * 0.05;
      if (G.mode === 'play' && !G.interior) { if (avg > 22) { slowT += dt; fastT = 0; } else if (avg < 18.5) { fastT += dt; slowT = 0; } else { slowT = Math.max(0, slowT - dt); fastT = Math.max(0, fastT - dt); }
        if (slowT > 2000 && PQ258.lv < LV.length - 1) { set(PQ258.lv + 1); slowT = 0; } else if (fastT > 6000 && PQ258.lv > 0) { set(PQ258.lv - 1); fastT = 0; } } }
    last = now; }
  window.PERF258 = function () { return { lv: PQ258.lv, avgMs: +avg.toFixed(1), lights: (G.dynLights || []).length }; };

  /* ---- 3. caches that grew without end ---- */
  setInterval(function () { try { if (typeof RFU !== 'undefined') RFU = {}; if (typeof RTP !== 'undefined') RTP = {}; } catch (e) {} }, 120000);

  /* ---- 4. the car damage hook only looks at meshes made outside the city's squares ---- */
  var bc = buildChunk; buildChunk = function () { window.INCHUNK258 = (window.INCHUNK258 || 0) + 1; try { return bc.apply(this, arguments); } finally { window.INCHUNK258--; } };
})();
