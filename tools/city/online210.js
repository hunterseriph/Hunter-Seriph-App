/* ---------- update 210: CUM CITY ONLINE, new game / continue and the character select ----------
   (his ask: "when selecting cum city online, it should be a new game/continue game, if you select new game it should
   bring up the select a character menu, make the select a character menu show their model, their stats, their passive
   ability, and a little bit of lore behind the character. make there a secret way aswell to select cumhead like he
   doesnt show up on the list. i want the menu to look nice. the new game has a are you sure screen when selecting new
   game. selecting continue brings you back to the character you was playing as.")
   - CUM CITY ONLINE opens its own menu: CONTINUE (who you were and how long you have played) and NEW GAME, which
     always asks first and then opens the character select.
   - The select: the character stands in front of their own place at night, turning slowly, and the panel beside them
     shows their name, where they live, five stats, their passive and a bit about them. The roster is below; moving
     over a name (stick, d-pad, mouse) changes who is stood there.
   - The stats and the passive are real while you play online: HEALTH (max health), SPEED (running), STRENGTH (hits),
     DRIVING (top speed) and STYLE (money earned), and each passive does what it says.
   - Cumhead is not on the list. The secret: on the select, press LB, RB, LB, RB on a controller, type CUMHEAD on a
     keyboard, or tap the little droplet by the title 5 times. Then the owner code (asked once per device). ---- */
(function () {
  var O = window.ONL; if (!O || !O.enterWorld) return;
  /* [health, speed, strength, driving, style], passive [name, what it does, effect], lore */
  var C = {
    cumhead: [[5, 4, 4, 4, 5], ['Main Character', 'Earns 25% more money and takes 25% less damage.', { cash: 1.25, def: 0.75 }], 'The cream droplet who runs the Clubhouse and the face on every poster in Cum City. Half the city loves him, the other half owes him money. He has seen Blumhead off before and he would do it again.'],
    tb: [[3, 3, 5, 2, 3], ['Fuck Muck', 'Hits do double damage.', { dmg: 2 }], 'Runs TB\'s Suck n\' Fuck and says whatever comes into that head, usually at full volume. Nobody has ever won an argument with TB, mostly because nobody understood the argument.'],
    lab: [[4, 3, 3, 3, 3], ['At Your Service', 'Every crime brings half the heat.', { heat: 0.5 }], 'Shithead Laboozie, at your service. Keeps the Clubhouse ticking over and knows every back way out of it. The cops have a file on Shithead Laboozie that nobody can read.'],
    greebo: [[4, 2, 3, 3, 3], ['Mystery Filling', 'Health slowly comes back on its own.', { regen: 1.2 }], 'Bakes the cream pies at Greebo\'s Gourmet Goonery. Do not ask what is in them. People who asked are still not sure they wanted the answer.'],
    spermaid: [[5, 2, 2, 3, 4], ['Sanctum Blessing', '+50 max health.', { hp: 50 }], 'Keeps the Sanctum Stall open for anyone who wanders in, and calls everyone sweetie. The safest place in Cum City is wherever Spermaid is.'],
    amy: [[3, 4, 3, 3, 3], ['Dynamite', 'Runs 15% faster.', { run: 1.15 }], 'Amy\'s Willy Chilli comes three ways: mild, hot or dynamite. Amy has only ever eaten the dynamite, and moves like it.'],
    saba: [[3, 3, 3, 4, 3], ['Hitless', 'Takes 30% less damage.', { def: 0.7 }], 'Saba\'s Hitless Hemporium sells to anyone, but Saba only respects a hitless run. Takes nothing on the chin because nothing gets near the chin.'],
    joff: [[3, 3, 4, 3, 2], ['Fight Me', 'Hits do 50% more damage.', { dmg: 1.5 }], 'Joff puts pineapple on every pizza at the Pineapple Pizzaria and will fight anyone who says otherwise. Has fought most of the city. Has not lost the argument yet.'],
    beeb: [[4, 2, 3, 3, 4], ['First One\'s Warm', 'Earns 20% more money.', { cash: 1.2 }], 'Uncle Beeb pulls the pints at the Tavern and has heard every secret in Cum City across that bar. The first one is always warm. The rest cost extra.'],
    harold: [[3, 2, 2, 3, 4], ['Mad Tea', 'Health comes back quickly on its own.', { regen: 2 }], 'Hosts the Mad Tea Party every day, all day. Potions, tea, same thing really. Nobody has ever left Harold\'s feeling worse than they came in.'],
    kaya: [[3, 5, 2, 3, 3], ['On the Coffee', 'Runs 20% faster.', { run: 1.2 }], 'Kaya runs the coffee side of the Cum Café and drinks most of it. Kaya does not walk anywhere.'],
    elden: [[4, 3, 3, 3, 3], ['On the Grill', 'Takes 20% less damage.', { def: 0.8 }], 'Elden works the grill at the Cum Café. Years over a hot flat top and nothing burns Elden any more.'],
    ali: [[3, 3, 4, 3, 3], ['Garlic Breath', 'Hits do 25% more damage and she takes 10% less.', { dmg: 1.25, def: 0.9 }], 'Ali runs Ali\'s Garlic Grub, where everything is better with garlic. She can smell trouble coming three streets away, and trouble can smell her.'],
    potbelly: [[4, 2, 3, 3, 3], ['Free Play', '15% off everything you buy.', { shop: 0.85 }], 'Potbelly keeps the Arcade\'s cabinets free to play and knows every high score on them. Has never paid full price for anything in their life.'],
    pulsar: [[3, 3, 2, 3, 5], ['Just Vibes', '20% off everything you buy.', { shop: 0.8 }], 'PulsarOctopus makes the music Cum City moves to, live from PulsarOctopus Beats. Just vibes, free of charge, and somehow everyone gives Pulsar a discount back.'],
    bonjo: [[3, 3, 3, 4, 4], ['Let Me Get the Door', 'Cars go 12% faster.', { drive: 1.12 }], 'Bonjo runs the BJ Boutique with perfect manners, and always gets the door. Also always gets there first.'],
    t: [[3, 3, 3, 5, 4], ['Hussy Hauler', 'Cars go 15% faster.', { drive: 1.15 }], 'T runs T\'s Hussy House and treats every guest like a darling. Drives like the house is on fire.'],
    jessiah: [[5, 2, 3, 3, 3], ['Hollow Man', '+40 max health.', { hp: 40 }], 'An empty stomach makes a hollow man, and Jessiah does not let anyone leave hollow. Built like the kitchen, and about as hard to knock down.'],
    natty: [[3, 3, 5, 3, 3], ['A Blade With Bite', 'Hits do 40% more damage.', { dmg: 1.4 }], 'Nattyboro enchants blades for a living. A blade without a bite is merely a stick, and Nattyboro does not carry sticks.'],
    judge: [[3, 3, 3, 3, 4], ['Light or Shadow', 'Every crime brings 40% less heat.', { heat: 0.6 }], 'Judgement sells spells of light and shadow, and both have a price. The cops never quite remember seeing Judgement there.'],
    fate: [[3, 3, 3, 3, 5], ['Stacked Deck', 'Earns 30% more money.', { cash: 1.3 }], 'Stacked Fate deals at his own table, and the deck was never yours. He always seems to know how the next hand goes.'],
    bates: [[4, 3, 3, 3, 3], ['Inner Peace', 'Health comes back on its own.', { regen: 1.6 }], 'Master Bates keeps an Emporium and a very clear head. One must clear one\'s head before one proceeds.'],
    jizzelle: [[3, 4, 2, 4, 5], ['Guest List', 'Earns 20% more money, and 10% off everything you buy.', { cash: 1.2, shop: 0.9 }], 'Spermaid\'s relative, new in town. Runs The Drop, the red light district\'s nightclub, and lives over it. Lashes like spiders, and everyone\'s on her guest list until they aren\'t.'],
    bigwad: [[5, 2, 5, 3, 2], ['Mosh Pit', 'Hits do 50% more damage, and he takes 15% less damage.', { dmg: 1.5, def: 0.85 }], 'Spermaid\'s brother and the biggest load in Cum City. Runs the motor shop now Saba\'s busy with his Hemporium. Doesn\'t talk much. Doesn\'t need to.'],
    dribbles: [[3, 5, 2, 4, 3], ['Hyper', 'Runs 20% faster, and cars go 10% faster.', { run: 1.2, drive: 1.1 }], 'Cumhead\'s cousin. Works the bays at Cream Customs and has never once sat still. Goggles on, tongue out, foot down.']
  };
  var ORDER = Object.keys(C).filter(function (k) { return k !== 'cumhead' && CAST[k]; }), STN = ['HEALTH', 'SPEED', 'STRENGTH', 'DRIVING', 'STYLE'];
  function homeOf(k) { var s = CAST[k] && CAST[k].shop; return SHOPS[s] ? s : 'club'; }
  /* ---- what the stats and passive do while you play online ---- */
  var FX = {}; function fx(n, d) { return O.on && FX[n] !== undefined ? FX[n] : d; }
  O.onEnter = function (ch, fresh) { var c = C[ch] || C.greebo, st = c[0], e = c[1][2]; FX = { run: (0.94 + st[1] * 0.03) * (e.run || 1), drive: (0.94 + st[3] * 0.03) * (e.drive || 1), dmg: (0.85 + st[2] * 0.075) * (e.dmg || 1), cash: (0.95 + st[4] * 0.025) * (e.cash || 1), def: e.def || 1, shop: e.shop || 1, heat: e.heat || 1, regen: e.regen || 0 };
    var hp = 70 + st[0] * 10 + (e.hp || 0); if (fresh || !SV.onlHpBase) { SV.maxHp = hp; SV.onlHpBase = hp; } else if (SV.onlHpBase !== hp) { SV.maxHp += hp - SV.onlHpBase; SV.onlHpBase = hp; } P.hp = SV.maxHp; };
  window.RUNMUL210 = function () { return fx('run', 1); }; window.DRVMUL210 = function () { return fx('drive', 1); };
  var mo = money; money = function (n) { if (O.on && n) n = Math.round(n * (n > 0 ? fx('cash', 1) : fx('shop', 1))); return mo.call(this, n); };
  var hpd = hurtPed; hurtPed = function (p, dmg, by) { if (by === P && O.on) arguments[1] = dmg * fx('dmg', 1); return hpd.apply(this, arguments); };
  var hpl = hurtPlayer; hurtPlayer = function (dmg) { if (O.on) arguments[0] = dmg * fx('def', 1); return hpl.apply(this, arguments); };
  var cr = crime; crime = function (k, x, z, mul) { if (O.on) arguments[3] = (mul || 1) * fx('heat', 1); return cr.apply(this, arguments); };
  var lastT = 0, dfx = drawFx; drawFx = function () { var t = G.t, dt = Math.min(0.1, Math.max(0, t - lastT)); lastT = t; if (O.on && P && fx('regen', 0) && P.hp > 0 && P.hp < SV.maxHp && !(P.hurtT > 0)) P.hp = Math.min(SV.maxHp, P.hp + fx('regen', 0) * dt); return dfx.apply(this, arguments); };
  /* ---- the menus ---- */
  function saved() { var s = KIT.load('ccn-online', null); return s && s.onlChar ? s : null; }
  function isOwner() { try { return localStorage.getItem('ccno-owner') === O.OWNER; } catch (e) { return false; } }
  O.mainMenu = function () { CS = null; var s = saved(); KIT.menu({ cls: 'clear', title: 'Cum City Online', sub: 'One world, up to 15 players. Everyone lives at their own place.', items: [
    s ? { label: 'CONTINUE', sub: (s.onlChar === 'cumhead' ? 'Cumhead' : CAST[s.onlChar].name) + ' · $' + Math.floor(s.money || 0).toLocaleString('en-GB') + '', cls: 'hot', def: true, fn: function () { if (s.onlChar === 'cumhead' && !isOwner()) { O.ownerOk = function () { O.enterWorld('cumhead'); }; O.selBack = O.mainMenu; O.ownerCode(); return; } O.enterWorld(s.onlChar); } } : null,
    { label: 'NEW GAME', cls: s ? '' : 'hot', fn: function () { KIT.confirm({ title: 'Start a New Game?', sub: s ? 'Your online character, money, flat and everything in it will be gone.' : 'You will pick who you are in Cum City Online.', yesLabel: 'Yes, start new', yes: select, no: O.mainMenu }); } },
    { label: 'BACK', back: true, fn: titleMenu }] }); };
  O.selBack = select;
  var CS = null;
  function bars(v) { var h = ''; for (var i = 0; i < 5; i++) h += '<i class="' + (i < v ? 'on' : '') + '"></i>'; return h; }
  function info(k) { var c = C[k], sh = SHOPS[homeOf(k)];
    return '<div class="csn">' + (k === 'cumhead' ? 'Cumhead' : CAST[k].name) + '</div><div class="csh">Lives over ' + (sh ? sh.name : 'The Clubhouse') + '</div>' +
      '<div class="css">' + STN.map(function (n, i) { return '<div class="csr"><b>' + n + '</b><span>' + bars(c[0][i]) + '</span></div>'; }).join('') + '</div>' +
      '<div class="csp"><small>PASSIVE</small><b>' + c[1][0] + '</b><p>' + c[1][1] + '</p></div><p class="csl">' + c[2] + '</p>'; }
  function select() { buildAtlas(); buildCityRigs(); buildLandmarks(); var first = CS && CS.k || ORDER[0];
    KIT.menu({ cls: 'csel210', title: 'Who Are You?', html: '<div class="csdrop" title=""></div><div id="csInfo">' + info(first) + '</div>', grid: true,
      items: ORDER.map(function (k) { return { label: '<em data-k="' + k + '"></em>' + CAST[k].name, def: k === first, fn: function () { pick(k); } }; }).concat([{ label: 'BACK', back: true, fn: O.mainMenu }]) });
    CS = { k: first, t: 0, seq: [], taps: 0, cut: 1 };
    var dr = document.querySelector('#menu .csdrop'); if (dr) dr.addEventListener('click', function () { if (++CS.taps >= 5) secret(); });
    document.querySelectorAll('#menu .mbtn').forEach(function (b) { var e = b.querySelector('[data-k]'); if (e) b.addEventListener('mouseenter', function () { show(e.getAttribute('data-k')); }); }); }
  function show(k) { if (!CS || CS.k === k) return; CS.k = k; CS.t = 0; CS.cut = 1; var el = document.getElementById('csInfo'); if (el) el.innerHTML = info(k); }
  function pick(k) { KIT.confirm({ title: 'Play as ' + CAST[k].name + '?', sub: 'You live over ' + (SHOPS[homeOf(k)] ? SHOPS[homeOf(k)].name : 'The Clubhouse') + '. ' + C[k][1][0] + ': ' + C[k][1][1], yesLabel: 'Play', yes: function () { CS = null; O.enterWorld(k, true); }, no: function () { CS.k = k; select(); } }); }
  function secret() { if (!CS) return; CS.seq = []; CS.taps = 0; sfx.play('coin'); O.ownerOk = function () { CS = { k: 'cumhead', t: 0, cut: 1 }; KIT.confirm({ title: 'Play as Cumhead?', sub: 'Owner only. You live over The Clubhouse. Main Character: ' + C.cumhead[1][1], yesLabel: 'Play', yes: function () { CS = null; O.enterWorld('cumhead', true); }, no: function () { CS = null; select(); } }); }; O.selBack = select; O.ownerCode(); }
  /* the secret: LB RB LB RB, or type CUMHEAD */
  var prev = {}; function padSeq() { if (!CS || !document.querySelector('#menu.csel210')) return; var gp = navigator.getGamepads ? navigator.getGamepads() : []; for (var i = 0; i < gp.length; i++) { var g = gp[i]; if (!g) continue; [4, 5].forEach(function (b) { var on = g.buttons[b] && g.buttons[b].pressed, key = i + ':' + b; if (on && !prev[key]) { CS.seq.push(b); CS.seq = CS.seq.slice(-4); if (CS.seq.join() === '4,5,4,5') secret(); } prev[key] = on; }); } }
  var typed = ''; window.addEventListener('keydown', function (e) { if (!CS || !document.querySelector('#menu.csel210') || !e.key || e.key.length !== 1) return; typed = (typed + e.key.toUpperCase()).slice(-7); if (typed === 'CUMHEAD') { typed = ''; secret(); } });
  /* who has the focus: their model and info */
  (function watch() { requestAnimationFrame(watch); if (!CS) return; padSeq(); var m = document.querySelector('#menu.csel210'); if (!m) return; var f = m.querySelector('.mbtn.hs-focus') || (document.activeElement && document.activeElement.closest && document.activeElement.closest('#menu .mbtn')), e = f && f.querySelector('[data-k]'); if (e && f !== CS.lastF) { CS.lastF = f; show(e.getAttribute('data-k')); } })();
  /* the stage: the character outside their own place at night */
  var dtb = drawTitleBack; drawTitleBack = function () { if (!CS || !RIGS[(CAST[CS.k] && CAST[CS.k].rig) || CS.k]) { if (G.dynLights && G.dynLights.cs210) G.dynLights = []; return dtb.apply(this, arguments); }
    var sh = SHOPS[homeOf(CS.k)], d = doorOf(sh.b), ox = Math.sin(d.a), oz = Math.cos(d.a), sx = Math.cos(d.a), sz = -Math.sin(d.a), X = d.x + ox * 3, Z = d.z + oz * 3, Y = groundY(X, Z), port = KIT.H > KIT.W;
    CS.t += 1 / 60; var cd = port ? 5.2 : 3.7, side = port ? 0 : 1.4, cx = X + ox * cd + sx * side, cz = Z + oz * cd + sz * side, ax = X + sx * side * 0.95, az = Z + sz * side * 0.95;
    updateChunks(X, Z, 3); G.time = 21.5; var look = worldLook(); R3.begin([look.fog[0], look.fog[1], look.fog[2]]); R3.setCam([cx, Y + 1.55, cz], [ax, Y + (port ? 0.6 : 0.95), az], 1.0);
    G.dynLights = [{ x: X + ox * 2.2, y: Y + 2.6, z: Z + oz * 2.2, r: 7, c: [1, 0.85, 0.75], k: 1.4 }, { x: X - ox * 1.2 + sx * 1.6, y: Y + 2.2, z: Z - oz * 1.2 + sz * 1.6, r: 5, c: [1, 0.15, 0.2], k: 1.2 }]; G.dynLights.cs210 = 1;
    drawSky(look); drawWorld(look);
    var Q = pose0(), b = Math.sin(CS.t * 2.2); Q.y = b * 0.012; Q.sh[0] = [0.05 + b * 0.03, 0.12]; Q.sh[1] = [0.05 - b * 0.03, 0.12]; Q.hy = Math.sin(CS.t * 0.7) * 0.15;
    var yaw = d.a + Math.sin(CS.t * 0.5) * 0.55; try { drawPerson(rigOf(CS.k), X, Y, Z, yaw, Q, { still: 1 }); } catch (e) {}
    if (CS.cut > 0) { CS.cut = Math.max(0, CS.cut - 1 / 20); var cx2 = KIT.ctx; cx2.fillStyle = 'rgba(0,0,0,' + CS.cut + ')'; cx2.fillRect(0, 0, KIT.W, KIT.H); } };
  var css = document.createElement('style'); css.textContent =
    '#menu.csel210{background:linear-gradient(90deg,rgba(5,3,4,0) 38%,rgba(5,3,4,.7) 60%)!important;backdrop-filter:none!important;justify-content:flex-end!important}' +
    '#menu.csel210 .mbox{position:relative;width:min(460px,50vw);margin-right:2vw;max-height:96vh;overflow-y:auto;background:linear-gradient(180deg,rgba(20,6,10,.95),rgba(8,4,5,.95));border:2px solid #c4121c;box-shadow:0 0 34px rgba(196,18,28,.4);padding-top:14px}' +
    '#menu.csel210 h1{font-family:"Pirata One",serif;letter-spacing:2px;font-size:22px;color:#a6968f;margin:0 0 6px;text-transform:uppercase}' +
    '#menu.csel210 .csdrop{float:right;margin:6px 4px 0 0;width:16px;height:22px;background:#f1e7d0;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;clip-path:polygon(50% 0,100% 62%,92% 88%,50% 100%,8% 88%,0 62%);opacity:.55;cursor:default}' +
    '#menu.csel210 .csn{font-family:"Pirata One",serif;font-size:40px;line-height:1;color:#f1e7d0;text-shadow:0 0 14px rgba(196,18,28,.8),2px 2px 0 #5a0a10}' +
    '#menu.csel210 .csh{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#ff2630;margin:4px 0 10px}' +
    '#menu.csel210 .css{display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;margin-bottom:10px}#menu.csel210 .csr{display:flex;justify-content:space-between;align-items:center}' +
    '#menu.csel210 .csr b{font-size:10px;letter-spacing:1px;color:#a6968f}#menu.csel210 .csr span{display:flex;gap:3px}' +
    '#menu.csel210 .csr i{width:12px;height:8px;background:#2a1418;transform:skewX(-20deg)}#menu.csel210 .csr i.on{background:linear-gradient(180deg,#ff2630,#a80e18);box-shadow:0 0 6px rgba(255,38,48,.6)}' +
    '#menu.csel210 .csp{border-left:3px solid #ffe36a;background:rgba(255,227,106,.07);padding:6px 10px;margin-bottom:8px}#menu.csel210 .csp small{display:block;font-size:9px;letter-spacing:2px;color:#ffe36a}' +
    '#menu.csel210 .csp b{display:block;font-size:15px;color:#f1e7d0}#menu.csel210 .csp p{margin:2px 0 0;font-size:12px;color:#e8d8c8}' +
    '#menu.csel210 .csl{font-size:12px;line-height:1.45;color:#c8b8b0;font-style:italic;margin:0 0 10px;min-height:52px}' +
    '#menu.csel210 .mlist.grid{grid-template-columns:repeat(4,1fr);gap:4px}#menu.csel210 .mbtn{padding:6px 3px;font-size:10px;min-height:0;line-height:1.2}#menu.csel210 .mbtn[data-back]{grid-column:1/-1}' +
    '@media (max-aspect-ratio:1/1){#menu.csel210{justify-content:center!important;align-items:flex-end!important;background:linear-gradient(180deg,rgba(5,3,4,0) 35%,rgba(5,3,4,.75) 55%)!important}#menu.csel210 .mbox{width:96vw;margin:0 0 1vh;max-height:60%}#menu.csel210 .csn{font-size:30px}#menu.csel210 .mlist.grid{grid-template-columns:repeat(3,1fr)}#menu.csel210 .csl{min-height:0}}';
  document.head.appendChild(css);
  /* the title menu can open before this code runs: open it again so CUM CITY ONLINE is on it from the start */
  if (G.mode === 'title' && !P && document.querySelector('#menu .mlogo') && !/CUM CITY ONLINE/.test(document.getElementById('menu').textContent)) titleMenu();
})();
