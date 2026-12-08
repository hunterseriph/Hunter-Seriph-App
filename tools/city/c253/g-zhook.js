/* update 253: the drive talk hook: a job with its own conversation (TALK253) plays that one, once per run of the job */
(function () {
  if (!window.TALK253) return;
  window.DTALK253 = function (m) { var L = TALK253[m.id]; if (!L) return null; return L.map(function (q) { var i = q.indexOf('|'), w = q.slice(0, i), t = q.slice(i + 1); return [w === 'C' ? 'cumhead' : w === 'G' ? m.who : w, t]; }); };
})();
