/* ---------- update 254 (his asks after 253): Jizzelle, Big Wad and Dribbles one job at a time, no car horns heard indoors,
   and nothing standing in the road. ---------- */
(function () {
  /* ---- their jobs open one after another: each needs every one of theirs before it ---- */
  var THREE = { jizzelle: 1, bigwad: 1, dribbles: 1 };
  function chainOK(m) { if (!m || !THREE[m.who] || !window.MISSIONS) return true; var i = MISSIONS.indexOf(m); if (i < 0) return true;
    for (var k = 0; k < i; k++) { var q = MISSIONS[k]; if (q.who === m.who && !SV.done[q.id]) return false; } return true; }
  window.CHAIN254 = chainOK;
  var ma = missionAvailable; missionAvailable = function (m) { if (!chainOK(m)) return false; return ma.apply(this, arguments); };
  var sm = startMission; startMission = function (m) { if (m && !chainOK(m)) { try { toast((CAST[m.who] ? CAST[m.who].name : 'They') + ' has an earlier job for you first.'); } catch (e) {} return; } return sm.apply(this, arguments); };

  /* ---- car horns are outside: none heard once you are in a building ---- */
  if (window.sfx && sfx.play) { var sp = sfx.play; sfx.play = function (n) { if (n === 'horn' && G.interior) return; return sp.apply(this, arguments); }; }
  if (typeof honk === 'function') { var hk = honk; honk = function (v) { if (G.interior) return; return hk.apply(this, arguments); }; }

  /* ---- nothing standing in a road (lamp posts, traffic lights, street furniture) ---- */
  window.ONROAD254 = function (x, z, pad) { var k = kAt(x, z); if (k === K_ROAD) return true; var r = nearestRoad(x, z, 16); return !!(r && r.E && !r.E.track && !r.E.off && r.d < r.E.w / 2 + (pad || 0)); };
  if (window.sfSpot200) { var sf = window.sfSpot200; window.sfSpot200 = function (t, kind) { var r = sf.apply(this, arguments); if (r && ONROAD254(r[0], r[1], kind === 'lamp' ? 0.3 : 0.4)) return null; return r; }; }
})();
