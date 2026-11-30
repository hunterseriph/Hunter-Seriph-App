/* ---- update 198 (his ask): a new radio station, SOUNDS OF THE SERIPH: his own music (48 tracks, shuffled, every track
   once before any repeats), the cover and the track name up top when a song starts, and now and then a short word from
   the station's DJ, the Seriph. No adverts. It sits after Pulsar's station on the dial. ---- */
(function () {
  var at = 0; STATIONS.forEach(function (s, i) { if (s.id === 'talk') at = i; });
  STATIONS.splice(at, 0, { id: 'ss', name: 'SOUNDS OF THE SERIPH', dj: 'The Seriph', pitch: 0.85, rate: 1.0, songs: [], tag: 'Dark music for dark streets.' });
  if (window.RADIO2 && RADIO2.dj) RADIO2.dj.ss = ['Sounds of the Seriph. Dark music for dark streets.', 'You are listening to Sounds of the Seriph. Keep your lights off and your eyes on the road.', 'Sounds of the Seriph. No adverts. No talking. Well, a little talking.', 'This is the Seriph. Turn it up, Cum City.', 'Sounds of the Seriph. Music from under the red moon.', 'The Seriph is watching over you tonight. Drive safe. Or do not.'];
  if (window.DJTALK) DJTALK.ss = (window.RADIO2 && RADIO2.dj.ss) || ['Sounds of the Seriph.'];
  var lg = liveGen; liveGen = function (L, st) { if (st.id !== 'ss') return lg.apply(this, arguments); L.count = (L.count || 0) + 1; var real = radReal(st);
    if (!real || L.count % 4 === 0) { var line = radioDeal('djss', RADIO2.dj.ss), d = liveLineDur('ss', line); return { k: 'talk', parts: [{ who: 'ss', s: line, at: 0.3, d: d }], bed: null, dur: d + 0.8 }; }
    var src = radioDeal('realss', real); return { k: 'real', src: src, dur: (window.CCNRADIO_DUR && CCNRADIO_DUR[src]) || 200 }; };
})();
