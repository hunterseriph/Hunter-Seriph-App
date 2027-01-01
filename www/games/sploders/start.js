/* ---------- sploders/start.js: the last thing that is loaded, and the first that happens ---------- */
(function () {
  var S = window.SPL, N = window.N322;
  /* songs: whatever there is for it, and quiet if there is nothing */
  S.SONG = { title: 'tavern340', tavern: 'tavern340' };
  S.song = function (k) { var id = S.SONG[k] || k; if (!music.songs || !music.songs[id]) id = music.songs && music.songs[S.SONG2 && S.SONG2[k]] ? S.SONG2[k] : null; if (N.song === id && id) return; N.music(id); };
  S.start = function () { SV.intro = 1; SV.time = 21; G.time = 21; startGame(false); G.weather = 'clear'; G.wxT = 1e9; if (typeof radioOff === 'function') radioOff(); G.toasts = []; G.big = null; S.home(); S.front(); S.ok = 1; S.loaded(); /* the ring is fetched while you are having a look round */ setTimeout(function () { PIT315.load(S.regBoss); }, 900); };
  /* the city stays where it is: nobody is out there, and none of it is built */
  ['spawnPeds', 'spawnTraffic', 'stepTraffic', 'railStep', 'randomEvent', 'stepMission', 'stepCops', 'netStep'].forEach(function (k) { if (typeof window[k] === 'function') window[k] = function () {}; });
  updateChunks = function () { return 0; };
  /* the bag button at the top opens this game's own */ (function bag() { var b = document.getElementById('bagBtn'); if (!b) { setTimeout(bag, 300); return; } var c = b.cloneNode(true); b.parentNode.replaceChild(c, b); c.addEventListener('click', function () { if (S.cur && !S.front0 && !KIT.menuOpen()) S.bag(); }); })();
  /* stopping it is ours as well */ N.pause = function () { S.pause(); };
  /* the city's own map, phone and weapon wheel */
  if (typeof mapMenu === 'function') mapMenu = function () { if (S.cur && !S.front0) S.bag(); };
})();
