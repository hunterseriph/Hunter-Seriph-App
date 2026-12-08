/* ---------- update 250 (his ask: the new cast in every game, with the passives he approved): Jizzelle, Big Wad and Dribbles
   fight. Their frames are made by tools/skeet/rig250.py (their own chibi heads on a posed body, every move).
   Jizzelle: heel kicks all through her combo. Guest List: +25% score (the game's money).
   Big Wad: heavy and slow. Mosh Pit: grabs (knees) and throws do double damage, and normal hits never knock him down.
   Dribbles: Hyper: moves 20% faster, and his dash attack (run, then attack) is his best move. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __SK250_SPR__; IMG.src = '__SK250_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  HEROES.jizzelle = { n: 'JIZZELLE', k: 'jz', hp: 110, spd: 82, run: 168, jump: 345, w: 18, ht: 48, scale: 1, col: '#ff6ab4',
    blurb: 'Jizzelle. Runs The Drop. Heel kicks, a chain whip and champagne corks.', stats: [3, 4, 3], face: 'hud_jz',
    combo: [MV({ an: 'kick', dmg: 6, box: [6, 30, 4, 30], arc: '#ff6ab4' }), MV({ an: 'kick', dmg: 7, box: [6, 32, 4, 30], arc: '#ff6ab4' }), MV({ an: 'rh', dmg: 9, st: 0.08, ac: 0.08, rc: 0.18, kb: 70, box: [4, 34, 18, 46], arc: '#ff6ab4' }),
      MV({ an: 'rh', n: 'STILETTO', dmg: 13, st: 0.1, ac: 0.1, rc: 0.3, kb: 120, lift: 260, kd: true, hs: 0.09, box: [2, 36, 22, 58], sfx: 'heavy', arc: '#ff3a8a', meter: 8 })],
    air: MV({ an: 'jkick', n: 'HEEL DROP', dmg: 12, st: 0.05, ac: 0.6, rc: 0.1, kb: 150, kd: true, box: [2, 30, 4, 32], hs: 0.07 }),
    dash: MV({ an: 'kick', n: 'PLATFORM KICK', dmg: 13, st: 0.04, ac: 0.22, rc: 0.22, kb: 180, kd: true, lunge: 250, box: [2, 30, 8, 36], hs: 0.08, arc: '#ff6ab4' }),
    knee: MV({ an: 'knee', dmg: 7, st: 0.06, ac: 0.06, rc: 0.16, kb: 0, stun: 0.4 }),
    sp: { fire: { n: 'CHAMPAGNE CORK', an: 'fire', st: 0.16, rc: 0.3, shot: { spr: 's_cork', spd: 300, dmg: 12, stun: 0.5, kb: 90 }, ex: { spr: 's_cork', spd: 340, dmg: 20, kd: true, pierce: 1, kb: 200, triple: 1 } },
      rise: { n: 'HIGH HEEL', an: 'rise', st: 0.04, inv: true, vh: 350, fwd: 60, hits: 3, dmg: 7, kd: true, lift: 330, box: [0, 26, 10, 68] },
      dash: { n: 'CHAIN WHIP', an: 'fire', st: 0.06, lunge: 300, dur: 0.3, dmg: 12, kd: true, kb: 220, box: [0, 40, 6, 44] },
      ground: { n: 'PLATFORM STOMP', an: 'pound', st: 0.2, ring: 52, dmg: 11, kd: true, lift: 220, fx: 'fx_cream' },
      sup: { n: 'CHAMPAGNE SHOWER', kind: 'beam', dmg: 66, col: '#ffd0ea' } },
    quote: 'You are not on the list, darling.' };
  HEROES.bigwad = { n: 'BIG WAD', k: 'bw', hp: 150, spd: 62, run: 138, jump: 300, w: 22, ht: 50, scale: 1, col: '#d4141e', armorHeavy: 1,
    blurb: "Big Wad. Spermaid's brother, from Cum Motors. Slow, and swings Nattyboro's spanner.", stats: [5, 2, 3], face: 'hud_bw',
    combo: [MV({ an: 'jab', dmg: 8, st: 0.07, box: [6, 34, 24, 44] }), MV({ an: 'cross', dmg: 9, st: 0.08, box: [6, 34, 24, 44] }), MV({ an: 'jab', dmg: 11, st: 0.1, ac: 0.08, rc: 0.2, kb: 80, box: [4, 36, 14, 44], arc: '#7dff3a' }),
      MV({ an: 'upper', n: 'SPANNER UPPER', dmg: 17, st: 0.14, ac: 0.1, rc: 0.34, kb: 140, lift: 300, kd: true, hs: 0.11, box: [2, 32, 20, 66], sfx: 'heavy', arc: '#7dff3a', meter: 8 })],
    air: MV({ an: 'jpunch', n: 'SPANNER DROP', dmg: 14, st: 0.06, ac: 0.6, rc: 0.12, kb: 160, kd: true, box: [2, 32, 4, 36], hs: 0.08 }),
    dash: MV({ an: 'dash', n: 'SHOULDER CHARGE', dmg: 15, st: 0.06, ac: 0.24, rc: 0.24, kb: 220, kd: true, lunge: 220, box: [2, 30, 8, 40], hs: 0.09 }),
    knee: MV({ an: 'knee', dmg: 14, st: 0.07, ac: 0.06, rc: 0.18, kb: 0, stun: 0.45 }),
    sp: { fire: { n: 'SPANNER TOSS', an: 'fire', st: 0.2, rc: 0.34, shot: { spr: 's_spanner', spd: 230, dmg: 16, stun: 0.6, kb: 140 }, ex: { spr: 's_spanner', spd: 260, dmg: 26, kd: true, pierce: 1, kb: 240 } },
      rise: { n: 'ENGINE HOIST', an: 'rise', st: 0.06, inv: true, vh: 320, fwd: 50, hits: 2, dmg: 11, kd: true, lift: 320, box: [0, 30, 10, 68] },
      dash: { n: 'V8 RAM', an: 'dash', st: 0.08, lunge: 300, dur: 0.34, dmg: 16, kd: true, kb: 260, box: [0, 32, 6, 46] },
      ground: { n: 'MOSH STOMP', an: 'pound', st: 0.22, ring: 60, dmg: 14, kd: true, lift: 240, fx: 'fx_cream' },
      sup: { n: 'FULL SERVICE', kind: 'flood', dmg: 70, col: '#7dff3a' } },
    quote: 'Mind the paint.' };
  HEROES.dribbles = { n: 'DRIBBLES', k: 'db', hp: 100, spd: 89, run: 190, jump: 350, w: 18, ht: 46, scale: 1, col: '#9aff2a',
    blurb: "Dribbles. Cumhead's cousin from the customs shop. Fast, with green exhaust flames.", stats: [2, 5, 3], face: 'hud_db',
    combo: [MV({ an: 'jab', dmg: 5, st: 0.04, ac: 0.06, rc: 0.1, box: [4, 30, 24, 42], arc: '#9aff2a' }), MV({ an: 'cross', dmg: 5, st: 0.04, ac: 0.06, rc: 0.1, box: [4, 30, 24, 42], arc: '#9aff2a' }), MV({ an: 'kick', dmg: 7, st: 0.06, ac: 0.07, rc: 0.14, kb: 60, box: [4, 32, 10, 34], arc: '#9aff2a' }),
      MV({ an: 'upper', n: 'NITRO UPPER', dmg: 11, st: 0.08, ac: 0.1, rc: 0.26, kb: 110, lift: 280, kd: true, hs: 0.09, box: [2, 28, 20, 62], sfx: 'heavy', arc: '#5ad81a', meter: 8 })],
    air: MV({ an: 'jkick', n: 'FLYING KICK', dmg: 11, st: 0.04, ac: 0.6, rc: 0.1, kb: 150, kd: true, box: [2, 30, 4, 32], hs: 0.07 }),
    dash: MV({ an: 'dash', n: 'BURNOUT', dmg: 17, st: 0.03, ac: 0.26, rc: 0.18, kb: 220, kd: true, lunge: 340, box: [0, 34, 6, 40], hs: 0.09, arc: '#5ad81a' }),
    knee: MV({ an: 'knee', dmg: 6, st: 0.05, ac: 0.06, rc: 0.14, kb: 0, stun: 0.4 }),
    sp: { fire: { n: 'GREEN EXHAUST', an: 'fire', st: 0.12, rc: 0.26, shot: { spr: 's_gflame', spd: 280, dmg: 11, stun: 0.45, kb: 80 }, ex: { spr: 's_gflame', spd: 320, dmg: 18, kd: true, pierce: 1, kb: 180, triple: 1 } },
      rise: { n: 'NITRO HOP', an: 'rise', st: 0.03, inv: true, vh: 380, fwd: 70, hits: 3, dmg: 6, kd: true, lift: 330, box: [0, 26, 10, 66] },
      dash: { n: 'NITRO DASH', an: 'dash', st: 0.04, lunge: 420, dur: 0.3, dmg: 13, kd: true, kb: 220, box: [0, 30, 6, 42] },
      ground: { n: 'WHEELSPIN', an: 'pound', st: 0.18, ring: 50, dmg: 10, kd: true, lift: 220, fx: 'fx_cream' },
      sup: { n: 'UNDERGLOW', kind: 'flood', dmg: 60, col: '#9aff2a' } },
    quote: 'Cuz! Look at the goggles!' };
  ['jizzelle', 'bigwad', 'dribbles'].forEach(function (id) { var H = HEROES[id]; HEROLIST.push(id); H.A = {}; for (var a in ANIMN) H.A[a] = AN(H, a);
    H.idle = H.A.idle; H.idleF = id === 'bigwad' ? 5 : 6; H.walkF = id === 'bigwad' ? 13 : 15;
    H.sp.fire.an = 'fire'; H.sp.rise.an = 'rise'; H.sp.ground.an = 'pound'; H.air.air = true; H.id = id; duelMoves(H);
    H.combo.concat([H.dash, H.knee]).forEach(function (m) { if (m.box) m.box[2] = Math.min(m.box[2], 4); });
    if (id === 'bigwad') for (var v in H.vs) H.vs[v].dmg *= 1.25;
    if (id === 'jizzelle') { H.vs.jab.an = 'kick'; H.vs.cross.an = 'rh'; } });
  SPAS.jizzelle = ['Guest List', '+25% score from everything'];
  SPAS.bigwad = ['Mosh Pit', 'Grabs and throws do double damage, and normal hits never knock him down'];
  SPAS.dribbles = ['Hyper', 'Moves 20% faster, and his dash attack hits hardest of all'];
  /* Big Wad stays on his feet through normal hits (anything under 12 damage that is not a throw) */
  var st0 = strike; strike = function (t, m, dir) { if (t && t.hid === 'bigwad' && !t.prop && m && m.kd && (m.dmg || 0) < 12 && !m.unblock && (m.meter || 0) < 10) { var mm = {}; for (var q in m) mm[q] = m[q]; mm.kd = false; mm.lift = 0; mm.kb = (m.kb || 0) * 0.5; m = mm; } return st0.call(this, t, m, dir); };
  /* Jizzelle's score */
  var ko = onKO; onKO = function (t, from) { var s0 = G.score; var r = ko.apply(this, arguments); if (G.score > s0 && players().some(function (p) { return p.hid === 'jizzelle'; })) G.score += Math.round((G.score - s0) * 0.25); return r; };
})();
