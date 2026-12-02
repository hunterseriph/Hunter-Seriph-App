/* ---------- update 231 (his ask: "really focus on improving the framerate"): people far away are drawn with fewer
   triangles. Every person was 10,000 to 20,000 points whatever the distance, and up to 25 of them are on screen at once.
   When the cast and the townsfolk are built, a light copy of each body part is made as well (the same shape, colours
   and face, roughly a third of the triangles), and anyone more than 25m from the camera is drawn with the light copy.
   ---------- */
(function () {
  if (!window.R3 || !R3.ok) return;
  var up = R3.Mesh.prototype.upload, cap = 0, Q = [];
  R3.Mesh.prototype.upload = function () { if (cap && this.a && this.n >= 240 && this.n <= 16000) { this.src231 = new Float32Array(this.a); Q.push(this); } return up.apply(this, arguments); };
  ['buildCityRigs', 'buildRigs', 'buildRigs2', 'buildAdvRigs', 'buildTB2', 'cumBuild', 'person', 'citizen'].forEach(function (k) { var f = window[k]; if (typeof f !== 'function') return; window[k] = function () { cap++; try { return f.apply(this, arguments); } finally { cap--; } }; });
  /* vertex clustering: snap the points to a coarse grid, keep the triangles whose corners land in three different cells */
  function lite(src) { var n = src.length / 16, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (var i = 0; i < n; i++) for (var k = 0; k < 3; k++) { var v = src[i * 16 + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
    var ext = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) || 1, cell = ext / (n > 3000 ? 10 : n > 1200 ? 8 : 6), key = new Array(n), sum = {};
    for (var i2 = 0; i2 < n; i2++) { var o = i2 * 16, kk = Math.floor((src[o] - mn[0]) / cell) + ',' + Math.floor((src[o + 1] - mn[1]) / cell) + ',' + Math.floor((src[o + 2] - mn[2]) / cell); key[i2] = kk; var s = sum[kk] || (sum[kk] = [0, 0, 0, 0]); s[0] += src[o]; s[1] += src[o + 1]; s[2] += src[o + 2]; s[3]++; }
    var out = [], m = 0; for (var t = 0; t + 2 < n; t += 3) { var a = key[t], b = key[t + 1], c = key[t + 2]; if (a === b || b === c || a === c) continue; [t, t + 1, t + 2].forEach(function (vi) { var s2 = sum[key[vi]], o2 = vi * 16; out.push(s2[0] / s2[3], s2[1] / s2[3], s2[2] / s2[3]); for (var q = 3; q < 16; q++) out.push(src[o2 + q]); }); m += 3; }
    if (m < 3 || m > n * 0.8) return null; var M = new R3.Mesh(); M.a = out; M.n = m; return up.call(M); }
  setInterval(function () { if (!Q.length) return; var t0 = performance.now(); while (Q.length && performance.now() - t0 < 14) { var me = Q.shift(); try { if (me.src231 && me.buf) me.lo = lite(me.src231); } catch (e) {} me.src231 = null; } }, 50);
})();
