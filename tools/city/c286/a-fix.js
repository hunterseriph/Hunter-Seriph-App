/* ---------- update 286 (his hotfixes) ----------
   - FIRST PERSON ON FOOT: the stick moves you the way it points from where you look: up forward, down backwards, sideways
     a sidestep (it was turning you round so down walked forward too). You face where you look; sprint is forward only.
   - FIRST PERSON IN CARS: the view sits further forward in every car (more again in the low sports cars) so you see
     over the dash, and the whole driver's seat is higher in the lorries and the vans (the driver sits higher too).
   - HEALTH BAR: it gets longer with your max health (up to 2.4 times as long).
   - TALKING: nobody talks over anybody. A line waits for the one being spoken to finish, then plays with its subtitle;
     people in the street wait their turn too (their bubble and voice come when it is quiet). Pressing on in a cutscene
     still moves straight to the next line.
   - MINI GAMES: far fewer on jobs, and only where they fit: the place you have arrived at has to be the place the game is
     for (pints at Beeb's, latte art at the café, wheel nuts at Cum Motors...), or the job has to be plainly about it
     (a bomb to defuse, a robot to hack, the dead at the door, a car with no keys). Crack the Safe, Pick the Lock, Stitch
     Them Up, Pull Start, Scrub the Goo, Drop the Beat, Find Death, Dress to Impress, Reel It In, Take the Shot and the
     cameos (Load the Boot, the SprayStation Portable, the Meatnado, Spermaid, the rune door) are off the jobs and are in a
     new MINI GAME CABINET at Potbelly's Arcade (by Potbelly, $5 a go, asked first). */
(function () {
  /* ---- first person in cars: how far forward and up the view goes, and how much higher the seat is ---- */
  var LOW = { sports: 1, supercar: 1, coupe: 1, muscle: 1 }, BIG = { truck: 0.32, van: 0.2, icecream: 0.2 };
  window.LEAN286 = function (v) { var b = v && v.t && v.t.body; return LOW[b] ? [0.13, 0.08] : BIG[b] ? [0.16, 0.03] : [0.11, 0.06]; };
  window.SEATUP286 = function (body) { return BIG[body] || 0; };

  /* ---- talking: one voice at a time ---- */
  function on(a) { return a && !a.paused && !a.ended; }
  var LQ = [], BQ = [], cur = null, vl = voiceLine;
  voiceLine = function (who, text) { if (SV.voiceOff) return vl.apply(this, arguments);
    if (window.__press286) { LQ.length = 0; BQ.length = 0; if (VOX.bark) { VOX.bark.pause(); VOX.bark = null; } cur = { sub: G.sub }; return vl.apply(this, arguments); }
    if (on(VOX.line) || on(VOX.bark)) { var sub = G.sub && G.sub.s === text ? G.sub : null; if (sub && cur && cur.sub && cur.sub !== sub) G.sub = cur.sub; LQ.push({ who: who, text: text, sub: sub, at: Date.now() }); return; }
    cur = { sub: G.sub && G.sub.s === text ? G.sub : null }; return vl.apply(this, arguments); };
  var cn = cutNext; cutNext = function () { window.__press286 = !!(G.cut && G.cut.i >= 0); try { return cn.apply(this, arguments); } finally { window.__press286 = false; } };
  var sy = say; say = function (p, txt) { if (p && !G.cut && !p.cutWho && P && (on(VOX.line) || on(VOX.bark) || LQ.length) && Math.hypot(p.x - P.x, p.z - P.z) < 18) { if (BQ.length < 3 && !BQ.some(function (q) { return q.p === p; })) BQ.push({ p: p, txt: txt, at: Date.now() }); return; } return sy.apply(this, arguments); };
  setInterval(function () { if (on(VOX.line) || on(VOX.bark)) { if (cur && cur.sub && G.sub === cur.sub) cur.sub.t = Math.max(cur.sub.t, 0.5); return; }
    var now = Date.now(); while (LQ.length && now - LQ[0].at > 20000) LQ.shift();
    if (LQ.length) { var q = LQ.shift(); if (q.sub) { G.sub = q.sub; q.sub.t = Math.max(q.sub.t, 2.5); } cur = { sub: q.sub }; try { vl(q.who, q.text); } catch (e) {} return; }
    while (BQ.length && (now - BQ[0].at > 6000 || !BQ[0].p || BQ[0].p.dead)) BQ.shift();
    if (BQ.length) { var b = BQ.shift(); try { sy(b.p, b.txt); } catch (e) {} } }, 150);

  /* ---- mini games on jobs: only where they fit ---- */
  var KEEP = ['pints', 'cocktail', 'door', 'chilli', 'pies', 'pizza', 'latte', 'tea', 'nuts', 'spray', 'wire', 'board', 'hack', 'defuse'];
  var ARC = [['safe', 'Crack the Safe'], ['lock', 'Pick the Lock'], ['stitch', 'Stitch Them Up'], ['gen', 'Pull Start'], ['goo', 'Scrub the Goo'], ['beat', 'Drop the Beat'], ['cards', 'Find Death'], ['dress', 'Dress to Impress'], ['fish', 'Reel It In'], ['photo', 'Take the Shot'],
    ['load', 'Load the Boot'], ['hog', 'SprayStation Portable'], ['meat', 'Meatnado'], ['maid', 'Spermaid'], ['rune', 'The Rune Door']];
  function ctx() { var m = MS && MS.m, s = m && m.steps[MS.i], words = ((m && m.title) || '') + ' ' + ((s && s.msg) || '') + ' ' + (m && m.steps || []).map(function (q) { return (q.msg || '') + ' ' + (q.lines || []).map(function (l) { return typeof l[1] === 'string' ? l[1] : ''; }).join(' '); }).join(' ');
    return { who: m && m.who, at: (s && (s.to || s.at)) || '', t: (m && m.steps || []).map(function (q) { return q.t; }), words: words.toLowerCase() }; }
  function place(at) { try { var a = (at || '').split(':'); if (a[0] === 'shop' && SHOPS[a[1]]) return SHOPS[a[1]].name; if (a[0] === 'poi') { var p = POIS.filter(function (q) { return q.k === a[1]; })[0]; if (p && p.name) return p.name; } } catch (e) {} return 'the job'; }
  window.MINI285 = function () { if (!window.MINI253) return null; var X = ctx(), GM = MINI253.games, R = SV.mini253 = SV.mini253 || { last: [], n: {} }, best = null;
    KEEP.forEach(function (id) { var g = GM[id], tg = g && g.tags; if (!tg || R.last.indexOf(id) >= 0) return; var atM = !!(tg.at && X.at && tg.at.some(function (a) { return X.at.indexOf(a) === 0; })), whoM = !!(tg.who && tg.who.indexOf(X.who) >= 0), tM = !!(tg.t && tg.t.some(function (q) { return X.t.indexOf(q) >= 0; })), nw = 0;
      (tg.words || []).forEach(function (w) { if (X.words.indexOf(w) >= 0) nw++; }); var ok = atM ? (whoM || nw >= 1) : (nw >= 2 && (whoM || tM)); if (!ok) return; var sc = (atM ? 4 : 0) + (whoM ? 3 : 0) + nw * 1.5 + Math.random(); if (!best || sc > best.sc) best = { id: id, sc: sc }; });
    if (!best || Math.random() < 0.4) return null;
    R.last.unshift(best.id); R.last = R.last.slice(0, 6); R.n[best.id] = (R.n[best.id] || 0) + 1; var L = GM[best.id].lines || ['{place}'], who = X.who && CAST[X.who] ? CAST[X.who].name : 'the boss';
    return { id: best.id, why: L[Math.floor(Math.random() * L.length)].replace(/\{place\}/g, place(X.at)).replace(/\{who\}/g, who) }; };

  /* ---- the mini game cabinet at Potbelly's Arcade ---- */
  function cabinet() { var items = ARC.map(function (a) { return { label: a[1], sub: '$5 a go', fn: function () { KIT.confirm({ title: a[1], sub: 'A go on the mini game cabinet.', price: 5, have: SV.money, unit: '$', yesLabel: 'Play ($5)', yes: function () { if (SV.money < 5) { toast('A go is $5.'); return; } money(-5); KIT.closeMenu(); try { MINI236.open(a[0], 'Potbelly\'s mini game cabinet. Go on, kid.', 0, function () {}); } catch (e) {} }, no: cabinet }); } }; });
    KIT.menu({ title: 'Mini Game Cabinet', sub: 'Potbelly\'s Arcade. $5 a go.', items: items.concat([{ label: 'BACK', back: true, fn: function () { KIT.closeMenu(); } }]) }); }
  window.MINICAB286 = cabinet;
  var au = arcadeUses; arcadeUses = function (id, I) { var r = au.apply(this, arguments); try { if (id === 'arcade' && window.MINI236) { var k = G.keeper, sp = cabSpots(id, I.RM), c0 = sp && sp[0];
        var x = k ? k.x + Math.sin(k.a || 0) * 1.3 : c0 ? c0.x : 0, z = k ? k.z + Math.cos(k.a || 0) * 1.3 : c0 ? c0.z : 0; G.indoorUses.push({ x: x, z: z, r: 1.1, label: 'MINI GAME CABINET ($5)', fn: cabinet }); } } catch (e) {} return r; };
})();
