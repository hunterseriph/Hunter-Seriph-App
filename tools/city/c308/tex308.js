/* ---------- update 308 (his ask: "alot of objects are just plane colours, theres no textures to things can you make
   everything look more textured") ----------
   Every surface that was a plain colour (walls, roofs, kerbs, benches, bins, cars, rides, the subway) now has a surface to
   it, worked out on the graphics card from where it sits in the world, so it never stretches, repeats or flickers:
   - patches of grime and weathering that you see from a distance,
   - streaks running down every wall and speckle across every top,
   - fine grit when you get close.
   People, lights, neon and water are left alone. It follows DETAIL: full on the highest, lighter as the game turns
   detail down to keep the frame rate, and off on the lowest. The shader itself is patched by inject308.py. ---------- */
(function () {
  var STR = [1, 0.85, 0.55, 0];
  window.DET308 = 1;
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); var lv = (typeof PQ258 !== 'undefined' && PQ258.lv) || 0; window.DET308 = STR[Math.min(STR.length - 1, lv)]; };
})();
