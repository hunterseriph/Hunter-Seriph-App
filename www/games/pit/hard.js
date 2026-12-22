/* =====================================================================================================
   PITHARD: the second list. The same thirty names, twice the health, and when they go down they get back up as this.
   n: what they are called now, t: his line, k: the pit's colours, L: who stands up [n the body, kit what it knows, s how
   big, hp its share of the bar, dx how far to the side, ride whose back it sits on].
   Each kit is the old one with everything it learned, faster, plus tricks of its own (first: what it opens with).
   lk: what comes through the skin: c colour, k 0 cracks 1 flowing 2 ghost 3 stars 4 goo 5 red hot, d how dark the rest
   goes, p what drifts off it (pn how much).
   ===================================================================================================== */
(function () {
  var K = window.PITKIT, H = window.PITHARD = {};
  function pr(p, from, sp, o) { return Object.assign({ k: 'proj', p: p, from: from, sp: sp, r: 0.34, d: 0.8 }, o); }
  function wave(r, c, o) { return Object.assign({ k: 'wave', r: r, sp: 8.5, h: 0.75, d: 0.7, c: c }, o); }
  function erupt(p, n, o) { return Object.assign({ k: 'erupt', p: p, n: n, r: 1.1, dly: 0.9, d: 0.8, gap: 0.22 }, o); }
  function rain(p, n, o) { return Object.assign({ k: 'rain', p: p, n: n, area: 7, r: 1.35, dly: 1.15, gap: 0.16, d: 0.8 }, o); }
  function line(p, n, o) { return Object.assign({ k: 'line', p: p, n: n, gap: 1.25, dly: 0.09, r: 0.85, d: 0.8, ways: 1 }, o); }
  function lane(m, n, c, look, o) { return Object.assign({ k: 'lane', m: m, n: n, c: c, look: look, w: 1.2, dly: 1.05, gap: 0, d: 0.85 }, o); }
  function spin(arms, c, look, o) { return Object.assign({ k: 'spiral', arms: arms, c: c, look: look, dur: 2.2, every: 0.16, turn: 90, sp: 6.8, r: 0.30, d: 0.5 }, o); }
  function ring(n, c, look, o) { return Object.assign({ k: 'orbit', n: n, c: c, look: look, R: 3.6, r: 0.34, sp: 1.9, life: 7, go: 13, d: 0.5 }, o); }
  function roam(n, look, c, o) { return Object.assign({ k: 'roam', n: n, look: look, c: c, r: 1.3, sp: 2.6, life: 9, d: 0.45 }, o); }
  function pods(n, c, o) { return Object.assign({ k: 'pod', n: n, c: c, area: 8, r: 2.0, dly: 2.4, d: 0.8 }, o); }
  function edge(r, c, look, o) { return Object.assign({ k: 'rim', r: r, c: c, look: look, life: 16, tel: 1.8, d: 0.3 }, o); }
  function ghosts(n, m, o) { return Object.assign({ k: 'clone', n: n, m: m, R: 5.5, gap: 0.24, d: 0.7 }, o); }
  function pool(r, life, c, o) { return Object.assign({ r: r, life: life, c: c, d: 0.12 }, o); }
  function late(s, t) { return Object.assign({}, s, { after: t }); }
  function up(b, o) { var B = K[b], k = Object.assign({}, B, o), m = {}, f = o.rs || 1, q; [B.m, B.p2 || {}].forEach(function (M) { for (var n in M) { q = m[n] = Object.assign({}, M[n]); if (f !== 1 && (q.mx || 4) < 13) { q.mx = (q.mx || 4) * f; if (q.mn) q.mn *= f; } } }); k.m = Object.assign(m, o.m); k.p2 = null; if (!o.wait) k.wait = [B.wait[0] * 0.85, B.wait[1] * 0.8]; if (!o.sp) k.sp = B.sp * 1.03; k.poise = o.poise || B.poise * 1.15; K[b + '*'] = k; }
  /* one after another without a breath: n times, the last leading in to `then` */
  function chain(m, id, c, n, o, then) { for (var i = 0; i < n; i++) m[i ? id + i : id] = Object.assign({ c: Array.isArray(c) ? c[i % c.length] : c }, o, i ? { w: 0, mn: 0, mx: 60, cd: 0, sp: (o.sp || 1) * (1 + 0.05 * i) } : {}, { nx: i < n - 1 ? [id + (i + 1), 3] : then || null }); return m; }
  function one(id, n, t, k, look, o) { H[id] = Object.assign({ n: n, t: t, k: k, L: [Object.assign({ n: look[0], kit: look[0] + '*' }, look[1])] }, o); }

  /* 1 ---------------- left in even longer */
  up('piegolem', { sp: 0.94, first: 'oven', lk: { k: 0, c: '#ff7a18', d: 0.34, p: 'ember', pn: 26 }, dc: '#ff7a18', trail: { every: 1.6, r: 0.9, life: 4.5, c: '#ff6a10', d: 0.14, fire: 1 }, m: chain({
    oven: { c: 'tbeam', w: 5, mx: 12, arc: 90, cd: 9, on: { cast: [{ k: 'breath', from: 'chest', len: 8.5, dur: 1.8, sweep: [-48, 48], d: 0.4, c: '#ff7a18', arc: 17 }] } },
    star: { c: 'leap', w: 4, mn: 4, mx: 13, cd: 8, on: { slam: [wave(7, '#ff7a18'), line('', 5, { ways: 5, spread: 36, look: 'fire', c: '#ff6a10' })] } },
    pies: { c: 'cast', w: 4, mn: 4, mx: 26, cd: 6, on: { cast: [pr('pie', 'handL', 13, { lob: 1, n: 5, spread: 17, r: 0.4, burst: 1.3, c: '#ff7a18', fire: 1, pool: pool(1.0, 4, '#ff6a10', { fire: 1, d: 0.16 }) })] } } }, 'pound', 'slam2', 3, { w: 3, mx: 5, cd: 9, sp: 1.1, on: { slam: [wave(6, '#ff7a18')] } }) });
  one('piegolem', 'The Burnt Golem', 'Nobody heard the timer', ['#ff9040', '#ff4a08'], ['piegolem']);
  /* 2 */
  up('ratking', { sp: 1.04, first: 'miasma', lk: { k: 4, c: '#7ad020', d: 0.8, p: 'drip', pn: 20 }, dc: '#8ad030', m: {
    miasma: { c: 'qRoar', w: 5, mx: 40, cd: 13, on: { roar: [roam(3, 'gas', '#7ab020', { r: 1.5, sp: 2.4, d: 0.5 })] } },
    dig: { c: 'qDig', w: 5, mn: 4, mx: 40, cd: 9, on: { slam: [wave(7, '#8ad030')] } },
    brood: { c: 'qRoar', w: 6, mx: 40, cd: 22, on: { roar: [{ k: 'add', n: 4, m: 'ratking', s: 0.26, max: 4 }] } },
    spew: { c: 'qCast', w: 4, mn: 3, mx: 18, cd: 6, on: { cast: [pr('', 'head', 11, { n: 8, spread: 70, r: 0.32, d: 0.5, look: 'goo', c: '#8ad030', pool: pool(1.1, 6, '#5a9018') })] } } } });
  one('ratking', 'The Plague King', 'The crown has gone green', ['#c8e070', '#4a8a10'], ['ratking']);
  /* 3 */
  up('mama', { sp: 0.98, first: 'spray', lk: { k: 4, c: '#9a7a1c', d: 0.85, p: 'drip', pn: 28 }, dc: '#c8a040', m: chain(chain({
    spray: { c: 'tbeam', w: 5, mx: 20, arc: 180, cd: 10, on: { cast: [spin(3, '#a8a040', 'goo', { dur: 1.9, every: 0.13, turn: 150, sp: 7.4, r: 0.34 })] } } },
    'tan', ['stomp', 'stompL'], 4, { w: 4, mx: 7, arc: 120, cd: 9, sp: 1.25, on: { slam: [wave(7, '#c8a040')] } }), 'flop', 'leap', 3, { w: 4, mn: 3, mx: 13, cd: 9, on: { slam: [wave(8, '#c8a040')] } }) });
  one('mama', 'Mama Muckies, Burst', 'It had to go somewhere', ['#e8d080', '#8a5a10'], ['mama']);
  /* 4 */
  up('clockmouse', { sp: 1.0, first: 'wind', unwind: 1, lk: { k: 5, c: '#ff480f', d: 0.32, p: 'steam', pn: 22 }, dc: '#ff8a30', m: chain({
    wind: { c: 'qRoar', w: 10, mx: 60, arc: 180, cd: 17, on: { roar: [{ k: 'buff', sp: 1.42, t: 8.5, c: '#ffb040' }] } },
    cogs: { c: 'qCast', w: 4, mn: 2, mx: 30, cd: 8, on: { cast: [spin(2, '#ffd080', 'orb', { p: 'gear', spin: 14, dur: 1.8, every: 0.2, turn: 110, sp: 8.5, r: 0.36 })] } } },
    'tri', 'qCharge', 3, { w: 6, mn: 5, mx: 34, cd: 9, sp: 1.12 }) });
  one('clockmouse', 'The Overwound Mouse', 'Tick. Tick. Tick. Tick', ['#ffb070', '#ff3a10'], ['clockmouse']);
  /* 5 */
  up('cake', { sp: 1.0, first: 'slices', lk: { k: 1, c: '#ff669e', d: 0.7, p: 'flame', pc: '#ffa030', pn: 16 }, dc: '#ffb060', m: chain({
    slices: { c: 'castUp', w: 6, mx: 60, arc: 180, cd: 11, on: { cast: [lane('rad', 8, '#ff8a30', 'fire', { w: 1.7, dly: 1.2 }), lane('rad', 8, '#ff8a30', 'fire', { w: 1.7, dly: 1.1, off: 0.5, wait: 1.15 })] } },
    candles: { c: 'castUp', w: 4, mx: 40, cd: 13, on: { cast: [ring(6, '#ffa030', 'fire', { fire: 1, R: 3.9, r: 0.36, sp: 1.7 })] } } },
    'hops', 'hopSlam', 4, { w: 4, mn: 2, mx: 12, cd: 9, on: { slam: [wave(6, '#ffc0d8')] } }) });
  one('cake', 'The Birthday Cake', 'Make a wish', ['#ffc8e0', '#ff4a80'], ['cake']);
  /* 6 */
  up('stag', { sp: 1.08, first: 'herd', lk: { k: 0, c: '#7affb8', d: 0.55, p: 'ghost', pn: 12 }, dc: '#8affc0', m: chain({
    herd: { c: 'roar', w: 6, mx: 40, cd: 11, on: { roar: [ghosts(4, 'gore', { line: 1, R: 10, gap: 0.34 })] } },
    ambush: { c: 'castUp', w: 4, mx: 40, cd: 13, on: { cast: [ghosts(4, 'leap', { R: 6.5, gap: 0.36 })] } } },
    'gores', 'charge', 2, { w: 4, mn: 4, mx: 26, cd: 8, sp: 1.08 }, ['mad', 2]) });
  one('stag', 'The Unstitched Herd', 'Every one of them remembers the hunter', ['#b0f0d0', '#1a7a50'], ['stag']);
  /* 7 */
  up('wasp', { sp: 1.08, first: 'swarm', lk: { k: 1, c: '#ff9914', d: 0.6, p: 'swarm', pn: 40 }, dc: '#ffc040', m: chain({
    swarm: { c: 'castUp', w: 6, mx: 60, cd: 11, on: { cast: [roam(4, 'swarm', '#ffc030', { r: 1.1, sp: 3.4, turn: 1.6 })] } },
    honey: { c: 'wShoot', w: 4, mn: 3, mx: 26, cd: 8, on: { cast: [pr('', 'sting', 13, { n: 2, spread: 34, lob: 0.7, r: 0.38, d: 0.4, look: 'goo', c: '#ffb020', pool: pool(1.9, 9, '#e89a10', { slow: 1, d: 0.02 }) })] } } },
    'dives', 'wDive', 3, { w: 5, mn: 4, mx: 18, cd: 8, sp: 1.1 }, ['sting', 2]) });
  one('wasp', 'The Swarm Mother', 'All of her daughters are here', ['#ffd860', '#c87a08'], ['wasp']);
  /* 8 ---------------- one on top of the other */
  up('piggy', { sp: 1.02, first: 'rams', poise: 260, rs: 1.15, wait: [0.7, 1.4], lk: { k: 0, c: '#ff210a', d: 0.62, p: 'steam', pn: 22 }, dc: '#ff7a40', m: chain({
    buck: { c: 'qStomp', w: 4, mx: 7, arc: 120, cd: 7, nx: ['buck2', 2], on: { slam: [wave(10, '#ffb088')] } }, buck2: { c: 'qStomp', w: 0, mx: 60, sp: 1.15, on: { slam: [wave(10, '#ffb088'), line('spike', 6, { ways: 6, spread: 60 })] } } },
    'rams', 'qCharge', 3, { w: 6, mn: 5, mx: 34, cd: 9, sp: 1.05 }) });
  up('cowboy', { sp: 1.08, first: 'mugs', wait: [0.9, 1.9], lk: { k: 0, c: '#ff210a', d: 0.62, p: '', pn: 0 }, dc: '#ff7a40', rideO: [-0.02, 0.60], rideP: { f: 1, FL: [0.42, 0.42, 0.42], FR: [-0.42, 0.42, 0.42], r: [0, 0, 0] } });
  K['cowboy*'].m = { mug: K.cowboy.m.mug, mugs: { c: 'cast', w: 4, mn: 2, mx: 60, arc: 100, cd: 6, on: { cast: [pr('mug', 'handL', 15, { lob: 1, n: 5, spread: 15, r: 0.34, burst: 1.1, c: '#e8a830', spin: 9 })] } }, lasso: { c: 'thrust', w: 3, mn: 5, mx: 11, arc: 60, cd: 9, on: { lash: [{ k: 'pull1', len: 12 }] } }, last: { c: 'castUp', w: 2, mx: 60, arc: 180, cd: 15, on: { cast: [rain('mug', 9, { area: 8, r: 1.1, c: '#e8a830' })] } } };
  H.brothers = { n: 'Brothers Load, Saddled Up', t: 'One to steer, one to squeal', k: ['#ffb080', '#e03010'], L: [{ n: 'piggy', kit: 'piggy*', s: 1.25 }, { n: 'cowboy', kit: 'cowboy*', add: 1, ride: 0 }] };
  /* 9 */
  var cut = { k: 'arc', c: '#b060ff', sp: 13, r: 1.4, d: 0.65 };
  up('execu', { first: 'blades', lk: { k: 1, c: '#8c33ff', d: 0.45, p: 'ember', pn: 18 }, dc: '#b060ff', m: {
    r: { c: 'slashR', w: 4, mx: 7.5, g: 1, nx: ['l', 0.8], on: { lash: [cut] } }, l: { c: 'slashL', w: 2, mx: 7.5, g: 1, nx: ['chop', 0.5, 'whirl', 0.4], on: { lash: [cut] } },
    chop: { c: 'over', w: 3, mx: 6, cd: 4, g: 1, on: { thud: [line('', 7, { ways: 3, spread: 26, look: 'crack', c: '#a040ff' })] } },
    whirl: { c: 'spin', w: 3, mx: 9, cd: 8, g: 1, nx: ['slow', 0.6], on: { lash: [Object.assign({}, cut, { n: 7, spread: 308 })] } },
    blades: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [lane('grid', 5, '#b060ff', 'slash', { sp: 3.8, w: 1.3, dly: 1.15, gap: 0.12 }), lane('grid', 5, '#b060ff', 'slash', { sp: 3.8, w: 1.3, dly: 1.15, gap: 0.12, x: 1, wait: 1.0 })] } },
    necks: { c: 'roar', w: 3, mx: 40, cd: 16, on: { roar: [ring(6, '#b060ff', 'orb', { p: 'skull', R: 3.8, r: 0.38 })] } } } });
  one('execu', 'The Blum Executioner, Unchained', 'He has stopped counting necks', ['#c090ff', '#7a18d0'], ['execu']);
  /* 10 ---------------- where there were two heads, there are four */
  up('twins', { first: 'circus', poise: 150, wait: [0.8, 1.7], lk: { k: 1, c: '#ff2e47', d: 0.6, p: 'petal', cs: ['#ff3a50', '#ffd040', '#40c0ff', '#ffffff'], pn: 12 }, dc: '#ffd040', m: {
    circus: { c: 'castUp', w: 4, mx: 40, cd: 14, on: { cast: [ring(5, '#ffd040', 'orb', { p: 'knife', R: 3.1, sp: 2.3, life: 6, go: 16 })] } },
    fans: { c: 'castUp', w: 4, mn: 3, mx: 30, cd: 8, on: { cast: [pr('knife', 'handR', 15, { n: 9, spread: 100, r: 0.24, d: 0.6, spin: 12 })] } } } });
  H.twins = { n: 'The Smiles Family', t: 'Two more heads, four more knives, still no jokes', k: ['#ffe080', '#ff2040'], L: [{ n: 'twins', kit: 'twins*', hp: 0.5, dx: -1.8, dm: 1.0, name: 'The Older Twins' }, { n: 'twins', kit: 'twins*', hp: 0.5, dx: 1.8, dm: 1.0, name: 'The Younger Twins' }] };
  /* 11 */
  up('boner', { first: 'all', grow: 0.55, lk: { k: 0, c: '#ff3018', d: 0.8, p: 'ember', pn: 20 }, dc: '#ff6a40', m: {
    r: { c: 'slashR', w: 3, mx: 6.4, nx: ['l', 0.75] }, l: { c: 'slashL', w: 2, mx: 6.4, nx: ['over', 0.5, 'thr', 0.45] },
    all: { c: 'overD', w: 5, mx: 11, arc: 120, cd: 9, on: { thud: [line('spike', 8, { ways: 8, spread: 45 }), wave(9, '#ffd8a0')] } },
    spears: { c: 'cast', w: 3, mn: 5, mx: 30, cd: 5, on: { cast: [pr('bonespear', 'handL', 18, { n: 5, spread: 26, r: 0.26, d: 0.7 })] } },
    hail: { c: 'castUp', w: 4, mx: 60, cd: 11, on: { cast: [rain('bonespear', 13, { area: 8, r: 0.95, dly: 1.0, gap: 0.10, d: 0.7, c: '#ffd8a0' })] } } } });
  one('boner', 'The Bigger Boner', 'It was not finished growing', ['#ffd0a0', '#e02010'], ['boner']);
  /* 12 */
  up('rot', { first: 'seeds', lk: { k: 1, c: '#ff5cb8', d: 0.7, p: 'petal', cs: ['#ff90d0', '#ffd0e8', '#c0ff80', '#ff50a0'], pn: 28 }, dc: '#ff90d0', m: {
    seeds: { c: 'tRoar', w: 5, mx: 60, arc: 180, cd: 9, on: { cast: [pods(8, '#a0e040', { area: 9, r: 2.1, dly: 2.3, gas: 2.6 })] } },
    hedge: { c: 'tRoar', w: 6, mx: 60, arc: 180, cd: 26, one: 1, nx: ['dig', 3], on: { cast: [edge(10.5, '#8ac030', 'gas', { p: 'thorn' })] } },
    spores: { c: 'tRoar', w: 4, mx: 60, arc: 180, cd: 15, on: { cast: [roam(3, 'gas', '#e070c0', { r: 1.6, sp: 2.2, life: 10 })] } },
    dig: { c: 'tDown', w: 3, mn: 6, mx: 60, arc: 180, cd: 11, nx: ['dig2', 3], on: { slam: [wave(7, '#ff90d0')] } }, dig2: { c: 'tDown', w: 0, mx: 60, sp: 1.15, on: { slam: [wave(7, '#ff90d0'), erupt('thorn', 6, { r: 1.15, gap: 0.10, area: 5 })] } } } });
  one('rot', 'The Rot Mother in Bloom', 'Everything she ate is flowering', ['#ffb0e0', '#5aa020'], ['rot']);
  /* 13 */
  up('kraken', { first: 'tides', lk: { k: 4, c: '#fff0d0', d: 0.95, p: 'drip', pn: 30 }, dc: '#fff4dc', m: chain({
    tides: { c: 'tRoar', w: 5, mx: 60, arc: 180, cd: 13, on: { cast: [{ k: 'tide', n: 3, gap: 1.25, sp: 8, c: '#fff4dc', d: 0.7 }] } },
    drain: { c: 'tRoar', w: 4, mx: 60, arc: 180, cd: 16, on: { cast: [{ k: 'pull', dur: 3.0, f: 5.4, r: 18 }, late(wave(13, '#fff4dc'), 3.1)] } } },
    'beat', ['tSlamL', 'tSlamR', 'tSlamB'], 3, { w: 5, mx: 6.4, arc: 90, cd: 7, sp: 1.15 }, ['bite', 2]) });
  one('kraken', 'The Whipped Kraken', 'The tub is empty', ['#fff4e0', '#c89058'], ['kraken']);
  /* 14 */
  up('sissi', { first: 'waltz', lk: { k: 3, c: '#ff4ab0', d: 0.9, p: 'star', pn: 26 }, dc: '#ff70c0', m: {
    waltz: { c: 'castUp', w: 5, mx: 60, cd: 11, on: { cast: [spin(4, '#ff3a90', 'kiss', { dur: 2.3, every: 0.17, turn: 95, sp: 6.4 })] } },
    lipstick: { c: 'cast', w: 5, mn: 2, mx: 60, cd: 8, on: { cast: [lane('aim', 5, '#ff2060', 'slash', { gap: 0.34, w: 1.25, dly: 0.95 })] } },
    mirror: { c: 'tele', w: 4, mn: 2, mx: 60, cd: 12, nx: ['r', 1], on: { here: [ghosts(3, ['rush', 'r', 'up'], { R: 4.6, gap: 0.30 })] } } } });
  one('sissi', 'The Sissifier, Dressed to Kill', 'Hold still. That was the polite version', ['#ffa0e0', '#ff1080'], ['sissi']);
  /* 15 ---------------- both of them, and everybody they buried */
  up('bride', { first: 'graves', poise: 170, wait: [0.7, 1.6], lk: { k: 2, c: '#90ffc8', d: 0.8, p: 'ghost', pn: 14 }, dc: '#a0ffd0', m: {
    graves: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [erupt('gravehand', 14, { r: 1.0, hold: 1.4, area: 7, gap: 0.12, dly: 1.0, c: '#80ffb0' })] } },
    wail: { c: 'roar', w: 4, mx: 40, cd: 13, on: { roar: [spin(3, '#90ffc8', 'orb', { dur: 1.8, every: 0.2, turn: 60, sp: 6.2 })] } } } });
  up('groom', { sp: 0.92, first: 'tomb', poise: 240, wait: [1.0, 2.1], lk: { k: 2, c: '#a0c8ff', d: 0.8, p: 'ghost', pn: 14 }, dc: '#b0d0ff', m: {
    tomb: { c: 'overD', w: 4, mx: 7, g: 1, cd: 7, on: { thud: [wave(8, '#a0c8ff'), line('gravehand', 8, { ways: 3, spread: 32, gap: 1.2 })] } },
    grasp: { c: 'castUp', w: 3, mx: 60, cd: 14, on: { cast: [{ k: 'pull', dur: 1.6, f: 5.5, r: 14 }] } } } });
  H.bride = { n: 'The Graveyard Wedding', t: 'Till death did not part them', k: ['#b8ffe0', '#1a8a60'], L: [{ n: 'bride', kit: 'bride*', hp: 0.56, dx: -2, dm: 1.0, name: 'The Gravedigger Bride' }, { n: 'groom', kit: 'groom*', hp: 0.44, dx: 2, dm: 1.0, name: 'The Grave Lord' }] };
  /* 16 */
  K.gooling = { t: 'b', n: 'gooling', sp: 1.25, pref: [1.0, 2.0], wait: [0.8, 2.0], poise: 10, m: { r: { c: 'swipeR', w: 3, mx: 1.9 }, leap: { c: 'leap', w: 3, mn: 2, mx: 7, cd: 4 } } };
  up('goobeast', { first: 'melt', rs: 1.12, lk: { k: 4, c: '#9a40ff', d: 0.8, p: 'drip', pn: 30 }, dc: '#a050ff', m: {
    melt: { c: 'tDown2', w: 5, mn: 4, mx: 60, arc: 180, cd: 9, on: { slam: [wave(9, '#9a40ff'), line('crystal', 6, { ways: 8, spread: 45, look: 'crystal', c: '#8a50ff' })] } },
    ring8: { c: 'slam2', w: 4, mx: 8, arc: 120, cd: 9, on: { slam: [wave(10, '#7a30f0'), line('crystal', 7, { ways: 8, spread: 45, look: 'crystal', c: '#8a50ff' })] } },
    spit: { c: 'castUp', w: 5, mx: 60, cd: 21, on: { cast: [{ k: 'add', n: 3, m: 'goobeast', s: 0.32, max: 3, kit: 'gooling' }] } } } });
  one('titan', 'The Goo Unbound', 'There was never a titan', ['#d0a0ff', '#7a10ff'], ['goobeast', { s: 1.15 }]);
  /* 17 */
  var moon = { k: 'arc', c: '#d8e8ff', sp: 15, r: 1.6, d: 0.7 };
  up('sirj', { first: 'moonfall', lives: 1, lk: { k: 1, c: '#bcd8ff', d: 0.7, p: 'star', pn: 22 }, dc: '#d8e8ff', m: chain({
    r: { c: 'qSweep', w: 4, mx: 9, nx: ['l', 0.8], on: { lash: [moon] } }, l: { c: 'qSweepL', w: 2, mx: 9, nx: ['whirl', 0.4, 'r', 0.35], on: { lash: [moon] } },
    moonfall: { c: 'qRoar', w: 5, mx: 60, arc: 180, cd: 11, on: { roar: [lane('aim', 6, '#d8e8ff', 'slash', { gap: 0.28, w: 1.5, dly: 1.0 })] } } },
    'flips', 'qFlip', 3, { w: 5, mn: 2, mx: 14, cd: 9, sp: 1.05, on: { slam: [line('', 7, { ways: 3, spread: 28, look: 'crack', c: '#e8f0ff' })] } }) });
  one('sirj', 'Sir Johnathan, Moonlit', 'Faithful to the last swing', ['#d8e8ff', '#3a6ad0'], ['sirj']);
  /* 18 ---------------- three men in one suit */
  up('knight', { sp: 1.0, first: 'oath', guard: 0.35, poise: 300, rs: 1.7, pref: [3.4, 6.5], wait: [0.5, 1.2], lk: { k: 0, c: '#ff8a20', d: 0.6, p: 'flame', pn: 26 }, dc: '#ff9a40', m: {
    oath: { c: 'roar', w: 4, mx: 60, cd: 14, on: { roar: [ghosts(3, ['thr', 'dash', 'leap'], { who: 'knight', s: 1.0, R: 6 })] } },
    ground: { c: 'overD', w: 5, mx: 8.5, cd: 8, on: { thud: [wave(11, '#ff9a40'), line('', 7, { ways: 5, spread: 32, look: 'fire', c: '#ff7a20' })] } },
    swords: { c: 'castUp', w: 4, mx: 60, cd: 11, on: { cast: [rain('knife', 13, { area: 8, r: 1.1, s: 2.1, dly: 1.05, gap: 0.12, d: 0.75, c: '#ff9a40' })] } } } });
  one('knights', 'Sir Cum-a-lot', 'The whole oath, in one suit', ['#ffc890', '#ff3a08'], ['knight', { s: 2.05 }]);
  /* 19 */
  up('queen', { first: 'lances', leech: 0.012, lk: { k: 1, c: '#ff0f29', d: 0.55, p: 'drip', pn: 20 }, dc: '#ff3050', m: {
    lances: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 9, on: { cast: [lane('grid', 7, '#ff1838', 'blood', { sp: 2.9, w: 1.1, dly: 1.05, gap: 0.10, p: 'spike', hot: 1, hold: 0.5 })] } },
    bats: { c: 'tele', w: 4, mn: 3, mx: 60, arc: 180, cd: 10, nx: ['thr', 2], on: { here: [ghosts(2, ['thr', 'dash'], { R: 5 })] } },
    halo: { c: 'cast', w: 4, mx: 40, cd: 13, on: { cast: [ring(6, '#ff1838', 'orb', { R: 3.4, sp: 2.2, go: 14 })] } } } });
  one('queen', 'The Pale Queen, Gorged', 'Not so pale now', ['#ff9098', '#d00018'], ['queen']);
  /* 20 */
  up('tbbot', { first: 'button', lk: { k: 5, c: '#ff4d0f', d: 0.28, p: 'steam', pn: 30 }, dc: '#ff8a40', m: {
    button: { c: 'tbeam', w: 5, mx: 60, arc: 180, cd: 12, on: { cast: [{ k: 'beam', ways: 4, from: 'gear', len: 24, w: 0.42, dur: 2.2, sweep: [0, 92], d: 0.5, c: '#ff4a20', low: 1 }] } },
    mines: { c: 'castUp', w: 4, mx: 60, arc: 180, cd: 12, on: { cast: [pods(8, '#ff5a20', { p: 'pill', area: 9, r: 2.2, dly: 2.8, fire: 1, d: 0.9 })] } },
    rockets: { c: 'castUp', w: 4, mn: 4, mx: 60, cd: 8, on: { cast: [pr('pill', 'chest', 9, { n: 11, spread: 280, up: 8, r: 0.34, d: 0.65, home: 2.6, burst: 1.4, c: '#ff8a30', fire: 1, trail: '#ffb060' })] } } } });
  one('tbbot', 'The Mega TB-Bot, Overclocked', 'Warranty void', ['#ffb080', '#ff3008'], ['tbbot']);
  /* 21 */
  up('hotload', { first: 'boil', lk: { k: 1, c: '#ff660d', d: 0.9, p: 'flame', pc: '#ff8a20', pn: 34 }, dc: '#ffa030', trail: { every: 2.3, r: 1.1, life: 3.6, c: '#ff6a10', d: 0.12, fire: 1 }, m: {
    boil: { c: 'castUp', w: 7, mx: 60, arc: 180, cd: 27, one: 1, on: { cast: [edge(11, '#ff6a10', 'fire', { life: 18, d: 0.35 })] } },
    geysers: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 9, on: { cast: [erupt('', 11, { area: 8, r: 1.7, gap: 0.14, dly: 1.05, look: 'fire', fire: 1, c: '#ff7a20', d: 0.9 })] } },
    breath: { c: 'tbeam', w: 5, mx: 16, arc: 90, cd: 9, on: { cast: [{ k: 'breath', from: 'head', len: 11, dur: 2.0, sweep: [-72, 72], d: 0.4, c: '#ff8a20', arc: 20 }] } } } });
  one('hotload', 'The Hot Load, Boiling Over', 'Stand back. Further', ['#ffc860', '#ff5a08'], ['hotload']);
  /* 22 ---------------- four of them make one of these */
  up('demon', { sp: 1.05, first: 'many', poise: 320, rs: 1.7, pref: [3.6, 7.5], wait: [0.4, 1.0], lk: { k: 0, c: '#ff3010', d: 0.45, p: 'smoke', c2: '#1a0404', pn: 24 }, dc: '#ff5a30', m: chain({
    many: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 13, on: { cast: [ghosts(4, ['dive', 'dash', 'r', 'tail'], { who: 'demon', s: 1.0, R: 6 })] } },
    fire: { c: 'cast', w: 4, mn: 4, mx: 40, cd: 5, on: { cast: [pr('', 'head', 15, { n: 5, spread: 48, r: 0.42, d: 0.65, look: 'fire', c: '#ff5a18', burst: 1.3, fire: 1 })] } },
    flock: { c: 'roar', w: 4, mx: 60, cd: 24, on: { roar: [{ k: 'add', n: 3, m: 'demon', s: 0.42, max: 3, kit: 'bat' }] } } },
    'fall', 'flyUp', 3, { w: 5, mn: 3, mx: 26, cd: 9, sp: 1.1, on: { slam: [wave(9, '#ff4010')] } }) });
  one('legion', 'The Legion, As One', 'We are one. You are none', ['#ff9070', '#e01000'], ['demon', { s: 2.0 }]);
  /* 23 */
  up('storm', { first: 'grid', lk: { k: 0, c: '#c8a0ff', d: 0.6, p: 'bolt', pn: 14 }, dc: '#d8b0ff', m: chain({
    grid: { c: 'bRoar', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [lane('grid', 5, '#d8b0ff', 'bolt', { sp: 4, w: 1.4, dly: 1.15, gap: 0.10 }), lane('grid', 5, '#d8b0ff', 'bolt', { sp: 4, w: 1.4, dly: 1.15, gap: 0.10, x: 1, wait: 1.0 })] } },
    twisters: { c: 'bRoar', w: 5, mx: 60, arc: 180, cd: 15, on: { cast: [roam(3, 'wind', '#a898c8', { r: 1.5, sp: 3.2, life: 10, d: 0.6, turn: 1.0 })] } } },
    'dives', 'bDive', 3, { w: 5, mn: 4, mx: 30, cd: 9, sp: 1.1, on: { slam: [wave(8, '#c890ff'), { k: 'bolts', n: 4, area: 4, r: 1.2, dly: 0.6, gap: 0.08, d: 0.8, c: '#d8a8ff' }] } }) });
  one('storm', 'Stormwing, Eye of the Storm', 'There is no calm in the middle', ['#d8c0ff', '#6a20ff'], ['storm']);
  /* 24 */
  up('beast', { first: 'gloom', hunger: 0.42, lk: { k: 0, c: '#d81018', d: 0.4, p: 'drip', pn: 26 }, dc: '#ff2020', trail: { every: 1.7, r: 0.9, life: 6, c: '#5a060a', d: 0.02, slow: 1 }, m: chain({
    gloom: { c: 'qRoar', w: 5, mx: 60, arc: 180, cd: 26, on: { roar: [{ k: 'dark', t: 9 }, wave(12, '#8a0c14')] } },
    spill: { c: 'qStomp', w: 4, mx: 10, arc: 120, cd: 8, on: { slam: [wave(10, '#8a0c14'), line('spike', 8, { ways: 7, spread: 34, hot: 1, c: '#d81018' })] } } },
    'eat', ['qClawR', 'qClawL', 'qBite', 'qBite3'], 4, { w: 5, mx: 5.6, cd: 7, sp: 1.08 }, ['leap', 2]) });
  delete K['beast*'].m.howl; delete K['beast*'].m.black;
  one('beast', 'The Beast That Ate Itself', 'It ran out of everything else', ['#ff9090', '#c00008'], ['beast']);
  /* 25 */
  up('kingblum', { first: 'bars', lk: { k: 1, c: '#9433ff', d: 0.42, p: 'ember', pn: 20 }, dc: '#b060ff', m: {
    bars: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 12, on: { cast: [lane('grid', 5, '#a040ff', 'spike', { sp: 3.8, w: 1.0, dly: 1.05, p: 'spike', hot: 1, hold: 1.3 }), lane('grid', 5, '#a040ff', 'spike', { sp: 3.8, w: 1.0, dly: 1.05, p: 'spike', hot: 1, hold: 1.3, x: 1, wait: 0.9 })] } },
    cells: { c: 'castUp', w: 4, mx: 60, arc: 180, cd: 12, on: { cast: [{ k: 'jail', n: 10, r: 2.6, dly: 1.0, p: 'spike', d: 0.9 }, { k: 'jail', n: 10, r: 2.6, dly: 1.0, p: 'spike', d: 0.9, after: 2.2 }] } },
    keys: { c: 'cast', w: 4, mx: 40, cd: 13, on: { cast: [ring(7, '#a040ff', 'orb', { R: 4, r: 0.40, sp: 1.6, life: 8, go: 11 })] } } } });
  one('king', 'King Blumhead, Keyless', 'Nobody gets out, and that includes him', ['#d090ff', '#8a10ff'], ['kingblum']);
  /* 26 */
  up('supertb', { first: 'high', lk: { k: 1, c: '#73ff26', d: 0.55, p: 'bubble', pn: 24 }, dc: '#90ff40', m: {
    high: { c: 'castUp', w: 6, mx: 60, arc: 180, cd: 19, on: { cast: [{ k: 'trip', t: 10 }, ghosts(3, ['leap', 'over', 'r'], { R: 6, gap: 0.34 })] } },
    lines: { c: 'overD', w: 5, mx: 9, g: 1, arc: 90, cd: 8, on: { thud: [lane('fan', 5, '#7ae030', 'fire', { spread: 128, w: 1.4, dly: 0.55, d: 0.8, burn: 2.6 })] } },
    batch: { c: 'castUp', w: 4, mx: 60, arc: 180, cd: 12, on: { cast: [pods(8, '#7ae030', { p: 'pill', area: 9, r: 2.1, dly: 2.5, pool: pool(1.2, 5, '#5ac020') })] } } } });
  one('tb', 'TB, Overdosed', 'He has taken what he was selling', ['#c0ff80', '#4ad010'], ['supertb']);
  /* 27 */
  up('sperm', { first: 'lasers', lk: { k: 0, c: '#ff330f', d: 0.45, p: 'ember', pn: 24 }, dc: '#ff6a40', m: {
    lasers: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 8, on: { cast: [lane('aim', 8, '#ff2a18', 'beam', { gap: 0.22, w: 0.95, dly: 0.85, d: 0.7 })] } },
    drones: { c: 'roar', w: 4, mx: 60, cd: 14, on: { roar: [ring(5, '#ff4030', 'orb', { R: 4.2, r: 0.32, sp: 2.4, life: 6, go: 21 })] } },
    nova: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [spin(4, '#fff0c0', 'orb', { dur: 2.5, every: 0.17, turn: 70, sp: 7.8, r: 0.27, d: 0.42 })] } } } });
  one('sperm', 'The Sperminator, Core Exposed', 'It does not have an off switch', ['#fff0d0', '#ff2a10'], ['sperm']);
  /* 28 */
  up('moon', { first: 'crack', lk: { k: 0, c: '#ff6a20', d: 0.30, p: 'ember', pn: 36 }, dc: '#ff8a40', m: {
    crack: { c: 'mRoar', w: 6, mx: 60, arc: 180, cd: 27, one: 1, on: { roar: [edge(11.5, '#ff5a18', 'fire', { life: 18, d: 0.4 })] } },
    three: { c: 'mCast', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [{ k: 'beam', ways: 3, from: 'mouth', len: 34, w: 0.75, dur: 1.4, sweep: [-12, 100], d: 0.55, c: '#ff6a20', low: 1 }] } },
    tide: { c: 'mRoar', w: 4, mx: 60, arc: 180, cd: 16, on: { roar: [{ k: 'pull', dur: 2.6, f: 6, r: 18 }, late(wave(16, '#ff6a20'), 2.7)] } },
    fall: { c: 'mCast', w: 4, mx: 60, arc: 180, cd: 12, on: { cast: [rain('moonrock', 22, { area: 12, gap: 0.09, c: '#ff4a28', burst: 1 })] } } } });
  one('moon', 'The Moon Inside the Moon', 'It hatched', ['#ff9a60', '#ff2a00'], ['moon']);
  /* 29 */
  up('void', { first: 'holes', lk: { k: 3, c: '#b060ff', d: 0.6, p: 'star', pn: 36 }, dc: '#c080ff', m: {
    holes: { c: 'vRoar', w: 5, mx: 60, arc: 180, cd: 16, on: { cast: [roam(3, 'void', '#a050ff', { r: 1.0, sp: 1.8, life: 11, d: 0.38, turn: 1.2 })] } },
    eyes: { c: 'vRoar', w: 5, mx: 60, arc: 180, cd: 11, on: { cast: [spin(4, '#8a40ff', 'void', { dur: 2.6, every: 0.19, turn: 80, sp: 6.4, r: 0.34, d: 0.42 })] } },
    close: { c: 'vRoar', w: 6, mx: 60, arc: 180, cd: 28, one: 1, on: { cast: [edge(10, '#8a40ff', 'void', { d: 0.45 })] } } } });
  one('void', 'The Void, Wide Awake', 'It can see you better like this', ['#d0a0ff', '#ff0868'], ['void']);
  /* 30 ---------------- all of it */
  up('megablum', { first: 'last', rs: 1.1, lk: { k: 1, c: '#ff3373', d: 0.6, p: 'flame', pc: '#ff4a90', pn: 40 }, dc: '#ff70a0', m: {
    last: { c: 'roar', w: 6, mx: 60, arc: 180, cd: 30, one: 1, on: { roar: [wave(16, '#ff3a80'), late(wave(16, '#a040ff'), 0.6), edge(11.5, '#ff2a70', 'fire', { life: 18, d: 0.4 })] } },
    split: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 14, on: { cast: [ghosts(3, ['rush', 'leap', 'hl'], { who: 'superblum', s: 1.0, R: 6, gap: 0.34 })] } },
    drops: { c: 'castUp', w: 5, mx: 60, arc: 180, cd: 12, on: { cast: [spin(5, '#ff70a0', 'orb', { dur: 2.4, every: 0.17, turn: 75, sp: 7.4 })] } },
    lines: { c: 'slam2', w: 5, mx: 8, arc: 110, cd: 8, on: { slam: [wave(12, '#ff3a80'), lane('rad', 8, '#ff3a80', 'fire', { w: 1.4, dly: 0.7 })] } },
    crown: { c: 'cast', w: 3, mx: 60, cd: 15, on: { cast: [ring(8, '#ff3a80', 'orb', { R: 4.2, r: 0.38, sp: 1.8, go: 14 })] } },
    beam: { c: 'tbeam', w: 4, mn: 3, mx: 60, arc: 120, cd: 9, on: { cast: [{ k: 'beam', ways: 2, from: 'eye3', len: 34, w: 0.65, dur: 2.0, sweep: [-50, 60], d: 0.6, c: '#ff3a80', low: 1 }] } } } });
  one('blumhead', 'Blumhead, Every Last Drop', 'There is no fifth form. He checked', ['#ff90b8', '#ff0850'], ['megablum', { s: 1.1 }]);
})();
