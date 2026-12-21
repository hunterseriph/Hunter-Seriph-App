/* ---------- update 308: how strong surface detail is follows DETAIL: full on the highest, lighter as the game turns detail
   down to keep the frame rate, off on the lowest. The surfaces themselves are update 312's materials (c312). ---------- */
(function () {
  var STR = [1, 0.85, 0.25, 0];
  window.DET308 = 1;
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); var lv = (typeof PQ258 !== 'undefined' && PQ258.lv) || 0; window.DET308 = STR[Math.min(STR.length - 1, lv)]; };
})();
