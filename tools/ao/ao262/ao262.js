/* ---------- update 262 (his ask: the new cast in every game, with their passives made to fit it): Jizzelle, Big Wad and
   Dribbles in Arcade Overdrive. PLAYING AS on the title now goes round all five. In the micro games and walking the arcade
   floor (not on the cabinets' screens) Cumhead's frames are swapped for theirs (the Grinding of Cumhead's chibis), the way Shithead Laboozie's are.
   JIZZELLE. Guest List: every fourth game she wins counts twice.
   BIG WAD. Mosh Pit: he takes an extra life into every run.
   DRIBBLES. Hyper: he moves 20% faster in every game you walk in. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __AO262_SPR__; IMG.src = '__AO262_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  var CAST = ['cum', 'lab', 'jizzelle', 'bigwad', 'dribbles'], PRE = { jizzelle: 'chjz', bigwad: 'chbw', dribbles: 'chdb' };
  var NAME = { cum: 'CUMHEAD', lab: 'SHITHEAD LABOOZIE', jizzelle: 'JIZZELLE', bigwad: 'BIG WAD', dribbles: 'DRIBBLES' };
  var PAS = { cum: 'Second Wind: once a run, a lost game costs no life', lab: 'Covered In It: every game gives him 15% longer',
    jizzelle: 'Guest List: every fourth game she wins counts twice', bigwad: 'Mosh Pit: an extra life in every run', dribbles: 'Hyper: moves 20% faster in every game you walk in' };
  function who() { return PRE[SV.who] ? SV.who : null; }

  /* ---- their frames in place of Cumhead's ---- */
  function newName(n, p) {
    var m = /^ch_(idle|walk|rn|run|jump|attack|hurt|death|icon)(\d*)$/.exec(n), k;
    if (m) { k = +(m[2] || 0); var a = m[1];
      if (a === 'idle') return [p + '_s' + (k % 2 ? 2 : 0), 1.45]; if (a === 'walk' || a === 'run' || a === 'rn') return [p + '_s' + (k % 4), 1.45];
      if (a === 'jump') return [p + '_s1', 1.45]; if (a === 'attack') return [p + '_s0_o', 1.45]; if (a === 'hurt' || a === 'death') return [p + '_d0_o', 1.45]; return [p + '_icon', 1.2]; }
    m = /^chb_([dus]\d(_o)?)$/.exec(n); if (m) { var q = p + '_' + m[1]; if (!X[q]) q = p + '_' + m[1].replace('_o', ''); return [q, 1]; }
    return null; }
  var sp0 = spr; spr = function (n, x, y, o) { var w = who();
    if (w && typeof n === 'string' && (G.mode === 'micro' || G.mode === 'between' || G.mode === 'result' || (G.mode === 'hub' && HUB && x === HUB.x && y === FLOOR + 2))) { var r = newName(n, PRE[w]); if (r) { o = Object.assign({}, o || {}); o.sc = (o.sc || 1) * r[1]; n = r[0]; return KIT.spr(n, x, y, o); } }
    return sp0(n, x, y, o); };

  /* ---- the passives ---- */
  var ng = nextGame; nextGame = function (first) { if (first && run && who() === 'bigwad') run.lives++; if (first && run) run.guest = 0; return ng.apply(this, arguments); };
  var fm = finishMicro; finishMicro = function (won) { fm(won); if (won && run && who() === 'jizzelle') { run.guest = (run.guest || 0) + 1; if (run.guest >= 4) { run.guest = 0; run.score++; G.guestAt = G.t; } } };
  var sc = stageClear; stageClear = function () { if (run && run.lives > 3) run.lives = 3; return sc.apply(this, arguments); }; // the stars still top out at three
  var mv = moveLR; moveLR = function (p, dt, sp) { return mv(p, dt, who() === 'dribbles' ? sp * 1.2 : sp); };

  /* ---- PLAYING AS goes round all five; the game over line names who played ---- */
  var tm = titleMenu; titleMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km;
      var cur = CAST.indexOf(SV.who) >= 0 ? SV.who : 'cum'; o.items[1] = { label: 'PLAYING AS: ' + NAME[cur], sub: PAS[cur], fn: function () { SV.who = CAST[(CAST.indexOf(cur) + 1) % CAST.length]; persist(); titleMenu(); } };
      return km.apply(this, arguments); };
    try { return tm.apply(this, arguments); } finally { KIT.menu = km; } };
  var go = gameOver; gameOver = function () { var w = who(), km = KIT.menu; if (w) KIT.menu = function (o) { KIT.menu = km; if (o.sub) o.sub = o.sub.replace('Cumhead cleared', { jizzelle: 'Jizzelle', bigwad: 'Big Wad', dribbles: 'Dribbles' }[w] + ' cleared').replace('before the machine spat him out', 'before the machine spat ' + (w === 'jizzelle' ? 'her' : 'him') + ' out'); return km.apply(this, arguments); };
    try { return go.apply(this, arguments); } finally { KIT.menu = km; } };
  // Guest List's double, said on the result screen
  var dr = drawResult; drawResult = function () { dr.apply(this, arguments); if (G.guestAt !== undefined && G.t - G.guestAt < 1.1 && G.won) text('GUEST LIST! x2', W / 2, H * 0.72, { align: 'center', size: 10, col: '#ff7ab8' }); };
  var hm = helpMenu; helpMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km; o.html += '<p>Who you play as (PLAYING AS on the title): <b>Cumhead</b>, Second Wind. <b>Shithead Laboozie</b>, Covered In It. <b>Jizzelle</b>, Guest List: every fourth game she wins counts twice. <b>Big Wad</b>, Mosh Pit: an extra life in every run. <b>Dribbles</b>, Hyper: moves 20% faster.</p>'; return km.apply(this, arguments); };
    try { return hm.apply(this, arguments); } finally { KIT.menu = km; } };
  if (G.mode === 'title') titleMenu();
})();
