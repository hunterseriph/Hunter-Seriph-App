"""Update 304 for Cum City Nights: run after c303/inject303.py.
His ask: missions that only appear when you're in a party, harder ones with more steps. At least 10 per world state,
started from a board at the Clubhouse (party leader only, party of 2 or more). Rewards: big cash for everyone, extra XP,
and unlocks you can only get from party jobs (a weapon at 5 jobs done in a world state, a car at all 10). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
# party members find party jobs too when the leader starts one
rep("ME.pm303s = function (msg) { var p = party(); if (!p || p.lead !== msg.from) return; var m = MISSIONS.filter(",
    "ME.pm303s = function (msg) { var p = party(); if (!p || p.lead !== msg.from) return; var m = MISSIONS.concat(window.PARTYM304 || []).filter(")
MISS = open(os.path.join(HERE, 'missions304.js'), encoding='utf-8').read()
JS = r"""
/* ==== c304 begin ==== */
""" + MISS + r"""
(function () {
  var O = window.ONL, PM = window.PARTYM304; if (!PM) return;
  var CH = ['one', 'zombie', 'robot', 'blum'], CHN = { one: 'Welcome to Cum City', zombie: 'Dead Loads', robot: 'Rise of the Machines', blum: "Blumhead's Plan" };
  function party() { var t = window.TEXTS221 || {}; return O && O.on && O.me && t.party ? t.party : null; }
  function size() { var p = party(); return p && p.m ? Object.keys(p.m).length : 0; }
  function chap() { return CH.indexOf(G.chapter) >= 0 ? G.chapter : 'blum'; }
  function D() { SV.partyDone = SV.partyDone || {}; return SV.partyDone; }
  function nDone(c) { var d = D(); return PM.filter(function (m) { return m.chap === c && d[m.id]; }).length; }

  /* ---- what only party jobs give you ---- */
  var EXW = { one: ['goldspit', 'smg', { n: 'Golden Load Spitter', dmg: 22, clip: 45 }], zombie: ['gravepie', 'shotgun', { n: 'Grave Pie Shotgun', dmg: 17, pellets: 9, clip: 8 }],
    robot: ['circuit', 'rifle', { n: 'Circuit Breaker', dmg: 46, rate: 0.11, clip: 40 }], blum: ['goonuke', 'rocket', { n: 'Goo Nuke Launcher', dmg: 320, rate: 1.0, clip: 3 }] };
  var EXC = { one: ['partywagon', 'limo', { n: 'Party Wagon', top: 52, acc: 12, col: ['#c4121c', '#ffe36a', '#12040a'] }], zombie: ['deadhearse', 'hearse', { n: 'Dead Load Hearse', top: 56, acc: 13, armour: 1, col: ['#3a4a2a', '#12040a'] }],
    robot: ['chromejizz', 'supercar', { n: 'Chrome Jizzarro', top: 84, acc: 23, grip: 11.5, col: ['#c8ccd0', '#5aff6a'] }], blum: ['blumbuster', 'muscle', { n: 'Blumbuster', top: 70, acc: 19, armour: 1, col: ['#6a1a8a', '#12040a', '#f1e7d0'] }] };
  CH.forEach(function (c) { var w = EXW[c]; if (!WPN[w[0]] && WPN[w[1]]) { WPN[w[0]] = Object.assign({}, WPN[w[1]], w[2], { cost: 0, party304: 1 }); WORDER.splice(WORDER.indexOf(w[1]) + 1, 0, w[0]); }
    var v = EXC[c]; if (!VT[v[0]] && VT[v[1]]) VT[v[0]] = Object.assign({}, VT[v[1]], v[2], { cost: 0, secret: 1, party304: 1 }); });

  function unlocks(c) { var n = nDone(c), w = EXW[c], v = EXC[c], got = [];
    if (n >= 5 && !SV.weapons[w[0]]) { giveWeapon(w[0], (WPN[w[0]].clip || 1) * 4); got.push(WPN[w[0]].n); }
    if (n >= 10 && !ownsCar(v[0])) { SV.cars.push({ type: v[0], col: 0 }); got.push(VT[v[0]].n);
      try { if (!G.interior && P) { var car = makeVeh(v[0], P.x + Math.sin(P.a) * 6, P.z + Math.cos(P.a) * 6, P.a, { owned: 1, col: 0 }); car.keep = 1; car.slot = SV.cars.length - 1; } } catch (e) {} }
    if (got.length) setTimeout(function () { bigText('PARTY EXCLUSIVE', 'Unlocked: ' + got.join(' and '), '#c4121c', 4.5); try { sfx.play('win'); } catch (e) {} }, 3800); }

  var mp = missionPass; missionPass = function () { var m = MS && MS.m, r;
    if (!m || !m.party304) return mp.apply(this, arguments);
    var first = !D()[m.id]; D()[m.id] = 1; r = mp.apply(this, arguments);
    try { var k = CH.indexOf(m.chap); if (window.XPADD282) XPADD282(2000 + k * 600 + (first ? 1000 : 0), 'Party job'); } catch (e) {}
    try { unlocks(m.chap); } catch (e) {} try { persist(); } catch (e) {} return r; };
  /* a party job starts outside, even when it was picked from the board inside (for the leader and for everyone who gets it) */
  var sm = startMission; startMission = function (m) { if (m && m.party304 && G.interior && !G.interior.home) { try { leaveShop(); } catch (e) {} } return sm.apply(this, arguments); };

  /* ---- the board ---- */
  function board() { var p = party(), c = chap();
    if (!p || size() < 2) { toast('Party jobs need a party of 2 or more. Start one from the online menu.'); return; }
    if (p.lead !== O.me.id) { toast('Only your party leader can start a party job.'); return; }
    if (G.mission) { toast('Finish or quit the mission you are on first.'); return; }
    var w = EXW[c], v = EXC[c], n = nDone(c);
    KIT.menu({ title: 'Party Jobs', sub: CHN[c] + ' · ' + n + ' of 10 done · ' + size() + ' in your party · 5 done: ' + WPN[w[0]].n + ' · 10 done: ' + VT[v[0]].n,
      items: PM.filter(function (m) { return m.chap === c; }).map(function (m) { return { label: (D()[m.id] ? '✓ ' : '') + m.title, sub: (CAST[m.who] ? CAST[m.who].name : '') + ' · ' + m.steps.length + ' steps · $' + m.pay.toLocaleString('en-GB') + ' each',
        fn: function () { KIT.confirm({ title: m.title, sub: 'Start this for the whole party? Everyone gets $' + m.pay.toLocaleString('en-GB') + ' and extra XP if you pass it.', yes: function () { KIT.closeMenu(); if (size() < 2) { toast('Your party has broken up.'); return; } startMission(m); }, no: board }); } }; })
        .concat([{ label: 'BACK', back: true, fn: KIT.closeMenu }]) }); }
  window.PARTYBOARD304 = board;
  var at = { x: 13.98, z: 6.8, w: 2.0 };   /* update 313 (his ask: "the party mission board needs to be flush with the wall"): on the wall between the two posters, under the candle */
  if (typeof onEnterShop === 'function') { var oe = onEnterShop; onEnterShop = function (id) { var r = oe.apply(this, arguments); try { add(id); } catch (e) {} return r; }; }
  else onEnterShop = function (id) { try { add(id); } catch (e) {} };
  function add(id) { var I = G.interior; if (id !== 'club' || !I || I.home || !O || !O.on) return; var RM = I.RM;
    G.indoorUses.push({ x: at.x - 0.9, z: at.z, r: 1.4, label: size() >= 2 ? 'PARTY JOBS BOARD' : 'PARTY JOBS BOARD (PARTY ONLY)', fn: board }); }
  /* off line the board isn't there, so nothing is in the way */
  var lv = leaveShop; leaveShop = function () { var I = G.interior; try { if (I && I.RM && I.RM.pj304box && I.RM.boxes) { var k = I.RM.boxes.indexOf(I.RM.pj304box); if (k >= 0) I.RM.boxes.splice(k, 1); I.RM.pj304box = null; } } catch (e) {} return lv.apply(this, arguments); };

  /* the board itself: a black panel in an iron frame on the left wall, PARTY JOBS in red neon, job sheets pinned under it */
  HIPAINT.pj304_title = function (g) { g.clearRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 16); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '9px "Pirata One", serif'; var t = 'Party Jobs', tw = g.measureText(t).width, k = Math.min(1, 58 / tw);
    g.translate(32, 8.4); g.scale(k, 1); g.shadowColor = '#ff2630'; g.shadowBlur = 3; g.fillStyle = '#ff4a50'; g.fillText(t, 0, 0); g.shadowBlur = 0; g.fillStyle = '#ffd0d0'; g.fillText(t, 0, 0); g.restore(); };
  HIPAINT.pj304_title.big = true;
  HIPAINT.pj304_sheets = function (g) { g.fillStyle = '#0a0708'; g.fillRect(0, 0, 64, 64);
    for (var i = 0; i < 6; i++) { var x = 4 + (i % 3) * 20, y = 5 + Math.floor(i / 3) * 30, r = ((i * 37) % 7 - 3) * 0.03; g.save(); g.translate(x + 8, y + 12); g.rotate(r); g.fillStyle = i % 2 ? '#e8dcc0' : '#f1e7d0'; g.fillRect(-8, -12, 16, 24);
      g.fillStyle = '#3a2a2a'; for (var l = 0; l < 5; l++) g.fillRect(-6, -7 + l * 4, l === 0 ? 12 : 6 + ((i + l) * 5) % 7, 1); g.fillStyle = '#c4121c'; g.beginPath(); g.arc(0, -10, 1.6, 0, 6.3); g.fill(); g.restore(); } };
  HIPAINT.pj304_sheets.big = true;
  (function addNow() { if (!window.ATL || !ATL.add) { setTimeout(addNow, 500); return; } var n = 0; ['pj304_title', 'pj304_sheets'].forEach(function (k) { if (!ATL.slots[k]) { ATL.add(k, HIPAINT[k], { hi: true, flat: true }); n++; } }); if (n) try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} })();
  /* a cork-backed board in a thin iron frame, flat against the wall */
  function boardMesh(RM) { if (RM.pj304) return RM.pj304; var m = new R3.Mesh(), g = new R3.Mesh(), iron = '#1a1618', x = RM.w, z = at.z, W = at.w, y0 = 1.04, y1 = 2.18, a = -Math.PI / 2, f = x - 0.035;
    boxC(m, f, y0, z - W / 2, x, y1, z + W / 2, iron);
    [[y0 - 0.05, y0 + 0.01, -W / 2 - 0.05, W / 2 + 0.05], [y1 - 0.01, y1 + 0.05, -W / 2 - 0.05, W / 2 + 0.05], [y0, y1, -W / 2 - 0.05, -W / 2 + 0.01], [y0, y1, W / 2 - 0.01, W / 2 + 0.05]].forEach(function (q) { boxC(m, x - 0.06, q[0], z + q[2], x, q[1], z + q[3], iron); });
    [-1, 1].forEach(function (i) { [y0 - 0.02, y1 + 0.02].forEach(function (y) { ell(m, x - 0.062, y, z + i * (W / 2 + 0.02), 0.014, 0.022, 0.022, '#6a6a70', 6, 3); }); });
    standQ(m, f - 0.004, z, a, W - 0.06, y0 + 0.02, y1 - 0.36, TL('pj304_sheets'), 1);
    boxC(g, f - 0.012, y1 - 0.35, z - W / 2 + 0.03, f, y1 - 0.33, z + W / 2 - 0.03, '#ff2630');
    standQ(g, f - 0.006, z, a, W * 0.8, y1 - 0.32, y1 - 0.01, TL('pj304_title'), 1.6);
    RM.pj304 = { m: m.upload(), g: g.upload() }; return RM.pj304; }
  var di = drawInterior; drawInterior = function (look) { var r = di.apply(this, arguments); var I = G.interior;
    if (I && I.id === 'club' && !I.home && !I.flat && I.RM && I.RM.w && O && O.on) { try { var X = boardMesh(I.RM); R3.draw(X.m, ATT); R3.draw(X.g, ATT, { lit: false, tint: [1, 0.93 + 0.07 * Math.sin(G.t * 7), 0.93 + 0.07 * Math.sin(G.t * 7)] }); } catch (e) {} } return r; };
})();
/* ==== c304 end ==== */
"""
if '/* ==== c304 begin ==== */' not in s:
    a = '/* ==== c303 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c304 in')
