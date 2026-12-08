/* ---------- update 252 (his ask: the new cast in every game, with the passives he approved): Jizzelle, Big Wad and Dribbles
   join the journey. Big Wad and Dribbles are in Clubhouse Row, Jizzelle is in Ejaculand: talk to them and they join.
   Three fight at a time: PARTY in the menu swaps who is out front. The ones waiting get the same XP.
   Jizzelle: Guest List: shops are 20% cheaper while she is in the party, and Last Orders: after every won battle she
   heals everyone a fifth of their health.
   Big Wad: Mosh Pit: foes go for him more, and he hits back after a quarter of the blows he takes.
   Dribbles: Hyper: a quarter of the time he gets another turn straight away. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __JV252_SPR__; IMG.src = '__JV252_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  HEROES.jizzelle = { name: 'Jizzelle', hp: 50, mp: 22, atk: 10, def: 6, mag: 12, spd: 13, grow: { hp: 7, mp: 3.5, atk: 1.4, def: 1.1, mag: 2, spd: 1.1 },
    spr: { idle: 'sk_jz_idle0', act: 'sk_jz_kick1', hurt: 'sk_jz_hurt0', dead: 'sk_jz_lie0' }, wpn: 'heels', arm: 'tee', el: 'cream' };
  HEROES.bigwad = { name: 'Big Wad', hp: 74, mp: 8, atk: 16, def: 11, mag: 2, spd: 6, grow: { hp: 11, mp: 1, atk: 2.5, def: 2.1, mag: 0.3, spd: 0.5 },
    spr: { idle: 'sk_bw_idle0', act: 'sk_bw_jab1', hurt: 'sk_bw_hurt0', dead: 'sk_bw_lie0' }, wpn: 'wspanner', arm: 'tee', el: 'cream' };
  HEROES.dribbles = { name: 'Dribbles', hp: 50, mp: 14, atk: 11, def: 6, mag: 8, spd: 18, grow: { hp: 6.5, mp: 2.2, atk: 1.8, def: 1, mag: 1.2, spd: 1.6 },
    spr: { idle: 'sk_db_idle0', act: 'sk_db_fire1', hurt: 'sk_db_hurt0', dead: 'sk_db_lie0' }, wpn: 'nozzle', arm: 'tee', el: 'cream' };
  GEAR.heels = { n: 'Stilettos', w: 'jizzelle', s: 'wpn', atk: 0 }; GEAR.whip = { n: 'Chain Whip', w: 'jizzelle', s: 'wpn', atk: 7, mag: 4, price: 260 };
  GEAR.wspanner = { n: 'Glowing Spanner', w: 'bigwad', s: 'wpn', atk: 0 }; GEAR.v8 = { n: 'Engine Block', w: 'bigwad', s: 'wpn', atk: 14, price: 700 };
  GEAR.nozzle = { n: 'Exhaust Nozzle', w: 'dribbles', s: 'wpn', atk: 0 }; GEAR.nitro = { n: 'Nitro Tank', w: 'dribbles', s: 'wpn', atk: 9, mag: 4, price: 520 };
  if (BUILDINGS.natty) BUILDINGS.natty.gear = BUILDINGS.natty.gear.concat(['whip', 'nitro']); if (BUILDINGS.fate) BUILDINGS.fate.gear = BUILDINGS.fate.gear.concat(['v8']);
  SKILLS.jizzelle = [
    { id: 'corkpop', n: 'Cork Pop', lv: 1, mp: 3, tg: 'one', k: 'phys', pow: 1.6, d: 'A champagne cork, straight between the eyes.' },
    { id: 'chainwhip', n: 'Chain Whip', lv: 4, mp: 5, tg: 'rand3', k: 'phys', pow: 0.8, d: 'Three lashes at random foes.' },
    { id: 'vip', n: 'VIP Treatment', lv: 7, mp: 6, tg: 'ally', k: 'heal', pow: 1.6, base: 30, cure: 1, d: 'Heals a friend and clears what ails them.' },
    { id: 'shower', n: 'Champagne Shower', lv: 10, mp: 12, tg: 'all', k: 'mag', pow: 1.6, d: 'Bubbly over every foe.' },
    { id: 'guestlist', n: 'Guest List', lv: 14, mp: 16, tg: 'allies', k: 'heal', pow: 1.4, base: 26, d: 'Heals the whole party.' },
    { id: 'magnum', n: 'Magnum of Bubbly', lv: 19, mp: 24, tg: 'all', k: 'phys', pow: 2.2, d: 'The big bottle, at everyone.' }];
  SKILLS.bigwad = [
    { id: 'spantoss', n: 'Spanner Toss', lv: 1, mp: 3, tg: 'one', k: 'phys', pow: 1.8, d: "Nattyboro's glowing spanner, thrown hard." },
    { id: 'revup', n: 'Rev Up', lv: 4, mp: 5, tg: 'self', k: 'buff', d: 'Attack up by half for three turns.' },
    { id: 'engine', n: 'Engine Burst', lv: 8, mp: 10, tg: 'all', k: 'phys', pow: 1.2, d: 'Oil and bolts at every foe.' },
    { id: 'fullservice', n: 'Full Service', lv: 13, mp: 18, tg: 'one', k: 'phys', pow: 3.4, d: 'Everything in the toolbox.' },
    { id: 'moshpit', n: 'Mosh Pit', lv: 19, mp: 26, tg: 'all', k: 'phys', pow: 2.1, d: 'Straight through the lot of them.' }];
  SKILLS.dribbles = [
    { id: 'greenflame', n: 'Green Flame', lv: 1, mp: 3, tg: 'one', k: 'mag', pow: 1.8, d: 'A blast of green exhaust.' },
    { id: 'wheelspin', n: 'Wheelspin', lv: 3, mp: 4, tg: 'rand3', k: 'phys', pow: 0.75, d: 'Three quick hits at random foes.' },
    { id: 'nitro', n: 'Nitro', lv: 6, mp: 5, tg: 'self', k: 'buff', d: 'Attack up by half for three turns.' },
    { id: 'hotwire', n: 'Hot Wire', lv: 9, mp: 3, tg: 'one', k: 'steal', d: 'Lift some drops off a foe.' },
    { id: 'burnout', n: 'Burnout', lv: 12, mp: 12, tg: 'all', k: 'phys', pow: 1.5, d: 'Smoke and green fire over every foe.' },
    { id: 'underglow', n: 'Underglow', lv: 18, mp: 22, tg: 'all', k: 'mag', pow: 2.5, d: 'The whole floor lights up green.' }];
  ['corkpop:shot', 'chainwhip:claw3', 'vip:heal', 'shower:wave', 'guestlist:heal', 'magnum:burst', 'spantoss:shot', 'revup:aura', 'engine:burst', 'fullservice:beam', 'moshpit:spin',
    'greenflame:splash', 'wheelspin:claw3', 'nitro:aura', 'hotwire:steal', 'burnout:burst', 'underglow:wave'].forEach(function (q) { q = q.split(':'); SKILL_ANIM[q[0]] = q[1]; });
  FIGHT_ANIM.jizzelle = 'punch'; FIGHT_ANIM.bigwad = 'punch'; FIGHT_ANIM.dribbles = 'claw';
  LIMITS.jizzelle = { n: 'Last Call', d: 'Heals and revives the whole party, then a wave of bubbly over the foes.' };
  LIMITS.bigwad = { n: 'V8 Overdrive', d: 'Four blasts that hit every foe.' };
  LIMITS.dribbles = { n: 'Nitro Overload', d: 'Nine hits, one after another, at random foes.' };
  window.JVLIMKIND = { jizzelle: 'spermaid', bigwad: 'cumhead', dribbles: 'greebo' };
  JPAS.jizzelle = ['Guest List', 'Shops are 20% cheaper while she is in the party. Last Orders: after every won battle she heals everyone a fifth of their health.'];
  JPAS.bigwad = ['Mosh Pit', 'Foes go for him more, and he hits back after a quarter of the blows he takes.'];
  JPAS.dribbles = ['Hyper', 'A quarter of the time he gets another turn straight away.'];
  function inParty(id) { return S && S.party.some(function (m) { return m.id === id; }); }
  window.jvShopPrice = function (p) { return inParty('jizzelle') ? Math.max(1, Math.round(p * 0.8)) : p; };
  /* who is waiting, and joining */
  function benchOf() { if (!S.bench) S.bench = []; return S.bench; }
  function joined(id) { return inParty(id) || benchOf().some(function (m) { return m.id === id; }); }
  function newMember(id) { var h = HEROES[id], lv = Math.max(1, Math.round(S.party.reduce(function (a, m) { return a + m.lv; }, 0) / S.party.length)); var m = { id: id, lv: lv, xp: 0, wpn: h.wpn, arm: 'tee', limit: 0, st: {} }; m.hp = maxHp(m); m.mp = maxMp(m); return m; }
  var JOIN = {
    jizzelle: { town: 'E', at: [30, 24], s: 'chjz_d0', lines: ["New in town, darling. I'm opening a club. The Drop.", "Spermaid's lot? Then you're family.", 'Going after the Void? Not without me, you are not.'] },
    bigwad: { town: 'C', at: [35, 15], s: 'chbw_d0', lines: ['My sister says you are going after the Void.', 'Somebody has to stand at the front.', 'Move over.'] },
    dribbles: { town: 'C', at: [8, 15], s: 'chdb_d0', lines: ['Cuz! You are going on an adventure and nobody told me?', 'Goggles on. I am coming.'] } };
  Object.keys(JOIN).forEach(function (id) { var j = JOIN[id], sp = TOWNSPEC[j.town]; if (sp) sp.folk.push({ s: j.s, n: HEROES[id].name, at: j.at, say: j.lines, join: id }); });
  var bt0 = buildTown; buildTown = function (id) { var T = bt0.apply(this, arguments); if (T && T.folk && S) { T.folk = T.folk.filter(function (f) { var sp = (TOWNSPEC[id].folk || []).filter(function (q) { return q.n === f.n && q.at[0] === f.hx && q.at[1] === f.hy; })[0]; return !(sp && sp.join && joined(sp.join)); }); } return T; };
  var it0 = interact; interact = function () { if (G.mk === 'town') { var f = facing(), fk = folkAt(f.x, f.y), sp = fk && (TOWNSPEC[G.mid].folk || []).filter(function (q) { return q.n === fk.n && q.at[0] === fk.hx && q.at[1] === fk.hy; })[0];
      if (sp && sp.join && !joined(sp.join)) { var id = sp.join; fk.dir = { u: 'd', d: 'u', l: 'r', r: 'l' }[P.dir]; fk.talking = 1;
        say(sp.say.map(function (l) { return [fk.n, l]; }).concat([['', HEROES[id].name + ' joins you! ' + JPAS[id][0] + ': ' + JPAS[id][1]], ['', 'Three fight at a time. PARTY in the menu changes who is out front.']]), function () {
          fk.talking = 0; var m = newMember(id); if (S.party.length < 3) S.party.push(m); else benchOf().push(m); TOWNMAP[G.mid].folk = TOWNMAP[G.mid].folk.filter(function (q) { return q !== fk; }); sfx.play('power'); save(); }); return; } }
    return it0.apply(this, arguments); };
  /* PARTY: swap who is out front */
  var SHORT = { jizzelle: 'Guest List: shops 20% cheaper, heals after a win.', bigwad: 'Mosh Pit: draws blows, hits back a quarter of the time.', dribbles: 'Hyper: a quarter of the time, another turn.' };
  function partyUI() { var pickOut = null;
    var s = listScreen({ x: 6, y: 40, w: 300, h: 180, rh: 22, items: function () {
        if (!pickOut) return S.party.map(function (m) { return { label: heroName(m) + '  Lv ' + m.lv, right: m.hp + '/' + maxHp(m), d: 'Who steps back?', fn: function () { pickOut = m; s.cur = 0; s.top = 0; } }; });
        return benchOf().map(function (m) { return { label: heroName(m) + '  Lv ' + m.lv, right: m.hp + '/' + maxHp(m), d: SHORT[m.id] || (JPAS[m.id] ? JPAS[m.id][0] : ''), fn: function () {
          var i = S.party.indexOf(pickOut), j = benchOf().indexOf(m); S.party[i] = m; benchOf()[j] = pickOut; pickOut = null; s.cur = 0; s.top = 0; sfx.play('magic'); } }; }); },
      over: function () { win7(310, 40, 164, 180); text(pickOut ? 'In for ' + heroName(pickOut) + '?' : 'Waiting', 320, 46, { size: 13, font: 'body', col: pickOut ? '#ffe36a' : '#8ab0ff' }); benchOf().forEach(function (m, i) { spr(HEROES[m.id].spr.idle, 340, 100 + i * 56, { sc: 0.9 }); text(heroName(m) + ' Lv ' + m.lv, 362, 80 + i * 56, { size: 12, font: 'body', col: '#ffffff' }); }); } });
    var inp = s.input; s.input = function () { if (pickOut && KIT.pressed('b')) { pickOut = null; s.cur = 0; sfx.play('back'); return; } inp(); }; uiPush(s); }
  var fm0 = fieldMenu; fieldMenu = function () { var n0 = UI.length; fm0.apply(this, arguments); var s = UI[UI.length - 1]; if (UI.length === n0 || !S || !benchOf().length) return;
    var o = s.o.items(); if (!o.some(function (q) { return q.label === 'Party'; })) o.splice(4, 0, { label: 'Party', fn: function () { if (S.party.length + benchOf().length > 3) partyUI(); } }); s.o.h = 176; };
  /* the ones waiting get the same XP; Jizzelle's Last Orders */
  function total(m) { var n = m.xp; for (var l = 1; l < m.lv; l++) n += xpNext(l); return n; }
  var ew0 = endWin; endWin = function () { var ran = BT && BT.ran, jz = !ran && BT && S.party.some(function (m) { return m.id === 'jizzelle' && alive(m); }), before = S.party.map(total);
    ew0.apply(this, arguments);
    var gain = 0; S.party.forEach(function (m, i) { gain = Math.max(gain, total(m) - before[i]); });
    if (gain > 0) benchOf().forEach(function (m) { m.xp += gain; while (m.xp >= xpNext(m.lv)) { m.xp -= xpNext(m.lv); m.lv++; } m.hp = Math.min(maxHp(m), Math.max(m.hp, 1)); m.mp = Math.min(maxMp(m), m.mp); });
    if (jz) { S.party.forEach(function (m) { if (alive(m)) m.hp = Math.min(maxHp(m), m.hp + Math.round(maxHp(m) * 0.2)); }); var l = ['Jizzelle', 'Last orders! Drinks are on me.']; if (DLG) DLG.lines.push(l); else say([l]); } };
  /* Big Wad draws the blows and hits back; Dribbles goes again */
  var sa0 = startAnim; startAnim = function (a) { var wad = S.party.filter(function (m) { return m.id === 'bigwad' && alive(m); })[0];
    sa0.apply(this, arguments);
    if (BT.anim && a.k === 'foe' && wad && Math.random() < 0.45) BT.anim.tgt = wad;
    if (BT.anim && a.k !== 'foe' && a.who && a.who.id === 'dribbles' && alive(a.who) && Math.random() < 0.25) { a.who.atb = 0.97; popAt(a.who, 'EXTRA TURN', '#9aff2a', -16); } };
  var hh0 = hurtHero; hurtHero = function (t, d) { var A = BT && BT.anim; hh0.apply(this, arguments);
    if (t && t.id === 'bigwad' && alive(t) && A && A.a.k === 'foe' && A.a.who.hp > 0 && !A.wadC && Math.random() < 0.25) { A.wadC = 1; var f = A.a.who; hitFoe(t, f, physDmg(t, f, 1)); popAt(t, 'COUNTER', '#ff6a74', -16); fx({ k: 'star', x: foeXY(f).x, y: foeXY(f).y, life: 0.4 }); } };
  function fresh() { for (var k in TOWNMAP) delete TOWNMAP[k]; }
  var ng0 = newGame; newGame = function () { fresh(); var r = ng0.apply(this, arguments); if (S) S.bench = []; return r; };
  var lg0 = loadGame; loadGame = function () { fresh(); return lg0.apply(this, arguments); };
})();
