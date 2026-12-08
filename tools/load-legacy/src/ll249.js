/* ---------- update 249 (his ask: the new cast in every game, with the classes he approved): three new heirs.
   Jizzelle, the Hostess: heel kicks, every third one a lash of her chain whip; the VIP Rope special spins the chain all
   round her and stuns. Drops +25%.
   Big Wad, the Bruiser: the most health of anyone; a heavy swing of Nattyboro's glowing spanner, and every hit staggers;
   the special throws the spanner, which spins out through everything and comes back.
   Dribbles, the Speedster: fast, triple jump, weaker hits; green exhaust flames up close; the special is a dash he can't be
   hit in, leaving a trail of green fire. ---------- */
(function () {
  var CI = new Image(), SP = __LL249_SPR__; CI.src = '__LL249_SHEET__'; imgs.cast = CI;
  Object.keys(SP).forEach(function (n) { var r = SP[n]; SPR[n] = [r[0], r[1], r[2], r[3], 3]; });
  [['jizzelle', 'chjz'], ['bigwad', 'chbw'], ['dribbles', 'chdb']].forEach(function (q) { for (var i = 0; i < 4; i++) SPR[q[0] + '_s' + i] = SPR[q[1] + '_s' + i]; SPR[q[0] + '_d'] = SPR[q[1] + '_d0']; });
  CLASSES.jizzelle = { name: 'Jizzelle', hp: 120, mana: 55, dmg: 11, spd: 1.05, jumps: 2, atk: 'heel', cd: 0.3, spec: 'rope', specCost: 30,
    pas: 'Guest List', pd: '+25% drops from everything.', ad: 'Heel Kick: kick, kick, then a lash of her chain whip that reaches twice as far.', sd: 'VIP Rope: the chain whips all round her, hitting everything close and stunning it.' };
  CLASSES.bigwad = { name: 'Big Wad', hp: 190, mana: 45, dmg: 18, spd: 0.88, jumps: 2, atk: 'spanner', cd: 0.6, spec: 'throw', specCost: 35,
    pas: 'Mosh Pit', pd: 'The most health of any heir. Every hit staggers what it lands on.', ad: "Heavy Spanner: a big swing of Nattyboro's glowing spanner.", sd: 'Spanner Throw: it spins out through everything and comes back to him.' };
  CLASSES.dribbles = { name: 'Dribbles', hp: 105, mana: 60, dmg: 8, spd: 1.25, jumps: 3, atk: 'flame', cd: 0.16, spec: 'dash', specCost: 14,
    pas: 'Hyper', pd: 'Faster than anyone, and a triple jump. His hits are weaker.', ad: 'Green Exhaust: short bursts of green fire right in front of him.', sd: 'Nitro Dash: a dash he cannot be hit in, leaving green fire behind.' };
  CLASSORDER.push('jizzelle', 'bigwad', 'dribbles');
  var MINE = { jizzelle: ['chjz_s', 1.55], bigwad: ['chbw_s', 1.48], dribbles: ['chdb_s', 1.62] };
  /* stats: Jizzelle's drops */
  var cs0 = calcStats; calcStats = function () { var s = cs0.apply(this, arguments); if (RUN && RUN.cls === 'jizzelle') s.dropMul *= 1.25; return s; };
  /* attacks */
  function melee(reach, h, m, look, extra) { var o = { k: 'melee', x: P.x, y: P.y, life: 0.14, m: m, hit: {}, reach: reach, h: h, look: look }; for (var k in extra || {}) o[k] = extra[k]; pshots.push(o); return o; }
  var a0 = attack0; attack0 = function () { var c = CLASSES[RUN.cls]; if (!MINE[RUN.cls] || homOn()) return a0.apply(this, arguments);
    var cd = c.cd * ST.atkMul; P.atkCd = cd; P.attackT = 0.22;
    if (c.atk === 'heel') { P.combo = G.t - (P.lastAtk || -9) < 0.7 ? (P.combo || 0) + 1 : 0; P.lastAtk = G.t;
      if (P.combo % 3 === 2) { sfx.whip(); melee(72, 30, 1.25, 'chain', { back: 8 }); P.atkCd = cd * 1.5; } else { sfx.whip(); melee(34, 26, 1, 'heel'); } }
    else if (c.atk === 'spanner') { sfx.splat(); melee(48, 40, 1, 'spanner', { back: 10, stag: 1 }); }
    else { for (var i = 0; i < 2; i++) pshots.push({ k: 'gflame', x: P.x + P.face * 10, y: P.y - P.h * 0.5 + (i ? 3 : -3), vx: P.face * (230 + Math.random() * 40), vy: (Math.random() - 0.5) * 50, life: 0.2, r: 7, rv: 7, m: 0.7, pierce: 1, hit: {} }); if (Math.random() < 0.3) sfx.spit(); } };
  var s0 = special; special = function () { var c = CLASSES[RUN.cls]; if (!MINE[RUN.cls] || homOn()) return s0.apply(this, arguments);
    if (P.mana < c.specCost || P.state !== 'normal') { if (P.mana < c.specCost) sfx.no(); return; } P.mana -= c.specCost; P.attackT = 0.3;
    if (c.spec === 'rope') { sfx.magic(); P.ropeT = 0.6; fx.push({ k: 'ring', x: P.x, y: P.y - 20, age: 0, c: '#ff6ab4' }); }
    else if (c.spec === 'throw') { sfx.lob(); pshots.push({ k: 'wspan', x: P.x + P.face * 10, y: P.y - P.h * 0.6, vx: P.face * 330, vy: 0, life: 2, r: 12, rv: 12, m: 1.6, pierce: 1, hit: {}, t0: 0, stag: 1 }); }
    else { sfx.magic(); P.dashT = 0.22; P.inv = Math.max(P.inv, 0.3); } };
  /* hits: Big Wad's stagger */
  var hs0 = hitShot; hitShot = function (s, e) { hs0(s, e); if (RUN && RUN.cls === 'bigwad' && e.alive !== false) e.stun = Math.max(e.stun || 0, e.boss ? 0.15 : 0.6); };
  /* each step: the dash, the VIP rope, the thrown spanner coming back, the flames */
  var up0 = updatePlayer; updatePlayer = function (dt) {
    if (P.dashT > 0 && P.state !== 'dead' && G.mode === 'play') { P.dashT -= dt; P.vx = P.face * 540; P.vy = 0; moveBody(P, dt, 0); P.inv = Math.max(P.inv, 0.06);
      P.trail = (P.trail || 0) - dt; if (P.trail <= 0) { P.trail = 0.03; pshots.push({ k: 'gflame', x: P.x - P.face * 6, y: P.y - P.h * 0.4, vx: 0, vy: -20, life: 0.5, r: 8, rv: 10, m: 0.6, pierce: 1, hit: {} }); } return; }
    up0(dt);
    if (P.ropeT > 0) { P.ropeT -= dt; P.ropeA = (P.ropeA || 0) + dt * 18; P.ropeHit = (P.ropeHit || 0) - dt; if (P.ropeHit <= 0) { P.ropeHit = 0.15; var s = { m: 0.7, k: 'rope', hit: null }; enemies.concat(bosses).forEach(function (e) { if (e.alive && !e.hidden && Math.hypot(e.x - P.x, (e.y - e.h / 2) - (P.y - P.h / 2)) < 64 + e.w / 2) { hitShot(s, e); e.stun = Math.max(e.stun || 0, e.boss ? 0.3 : 1.5); } }); } } };
  var us0 = updateShots; updateShots = function (dt) {
    pshots.forEach(function (s) { if (s.k === 'wspan') { s.t0 += dt; if (s.t0 > 0.35) { var dx = P.x - s.x, dy = (P.y - P.h * 0.6) - s.y, d = Math.hypot(dx, dy) || 1; s.vx += (dx / d * 420 - s.vx) * Math.min(1, dt * 5); s.vy += (dy / d * 420 - s.vy) * Math.min(1, dt * 5); if (d < 14) s.life = 0; } if (Math.floor(s.t0 * 6) !== Math.floor((s.t0 - dt) * 6)) s.hit = {}; }
      if (s.k === 'gflame') { s.vx *= 0.92; } });
    var keep = pshots.filter(function (s) { return s.k === 'wspan'; }); pshots = pshots.filter(function (s) { return s.k !== 'wspan'; });
    keep.forEach(function (s) { s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt; shotHits(s, s.x - s.r, s.y - s.rv, s.x + s.r, s.y + s.rv); });
    us0(dt); pshots = pshots.concat(keep.filter(function (s) { return s.life > 0; })); };
  /* drawing */
  var dp0 = drawPlayer; drawPlayer = function (cx) { var cls = G.mode === 'town' ? townHeir() : RUN && RUN.cls; var q = MINE[cls]; if (!q) return dp0.apply(this, arguments);
    if (P.inv > 0 && P.state !== 'dead' && !(P.dashT > 0) && Math.floor(G.t * 20) % 2 === 0) return;
    var x = P.x - cx, y = P.y, flip = P.face < 0, sp = Math.abs(P.vx), nm = q[0] + (P.state === 'dead' ? 0 : !P.onGround ? 1 : sp > 10 ? Math.floor(P.anim * 0.8) % 4 : 0);
    ctx.save(); var jq = !P.onGround ? clamp(-P.vy / 4200, -0.05, 0.085) : sp < 10 ? Math.sin(G.t * 3) * 0.015 : 0;
    ctx.translate(x, y); if (P.state === 'dead') ctx.rotate(flip ? -1.4 : 1.4); else if (P.dashT > 0) ctx.rotate(P.face * 0.25); else if (P.state === 'hurt') ctx.rotate(-P.face * 0.2); ctx.scale(1 - jq * 0.75, 1 + jq);
    if (P.dashT > 0) { ctx.globalAlpha = 0.35; spr(nm, -P.face * 14, 0, flip, q[1]); spr(nm, -P.face * 7, 0, flip, q[1]); ctx.globalAlpha = 1; }
    spr(nm, 0, 0, flip, q[1]);
    if (P.ropeT > 0) { ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 2; ctx.beginPath(); for (var i = 0; i <= 10; i++) { var a = P.ropeA + i * 0.3, r = 20 + i * 4.4, px = Math.cos(a) * r, py = -P.h * 0.5 + Math.sin(a) * r * 0.5; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.restore(); };
  var dm0 = drawHomMelee; drawHomMelee = function (s) { if (s.look !== 'heel' && s.look !== 'chain' && s.look !== 'spanner') return dm0.apply(this, arguments);
    var a = (0.14 - s.life) / 0.14, cx = Math.round(P.x - G.cam.x), cy = Math.round(P.y - s.h * 0.5);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(P.face, 1); ctx.globalAlpha = Math.max(0, 1 - a);
    if (s.look === 'heel') { ctx.strokeStyle = '#ff6ab4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(6, 6, s.reach * 0.8, -0.9 + a, 0.5 + a); ctx.stroke(); R(ctx, '#12040a', s.reach - 10, 2 - a * 6, 9, 5); R(ctx, '#c4121c', s.reach - 9, 3 - a * 6, 7, 3); }
    else if (s.look === 'chain') { ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, 0); for (var i = 1; i <= 12; i++) ctx.lineTo(i / 12 * s.reach, Math.sin(i * 1.3 + a * 10) * (6 - a * 4)); ctx.stroke(); for (var k = 0; k < 6; k++) R(ctx, '#ffffff', k / 6 * s.reach + 4, Math.sin(k * 2.6 + a * 10) * 4 - 1, 2, 2); }
    else { ctx.strokeStyle = 'rgba(125,255,58,0.6)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(2, 0, s.reach * 0.8, -1.3 + a * 1.6, -0.1 + a * 1.6); ctx.stroke(); ctx.rotate(-1.2 + a * 2); spr('sv_spanner', s.reach * 0.7, 8, false, 1.6); }
    ctx.restore(); };
  var ds0 = drawShots; drawShots = function (cx) { ds0(cx); pshots.forEach(function (s) { var x = Math.round(s.x - cx), y = Math.round(s.y);
      if (s.k === 'gflame') { ctx.save(); ctx.globalAlpha = Math.min(1, s.life * 5); spr('sv_gflame', x, y + 7, s.vx < 0, 1.3 + (0.5 - Math.min(0.5, s.life)) * 2); ctx.restore(); }
      else if (s.k === 'wspan') { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#7dff3a'; ctx.beginPath(); ctx.arc(x, y, 14, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1; ctx.translate(x, y); ctx.rotate(G.t * 16); spr('sv_spanner', 0, 9, false, 1.8); ctx.restore(); } }); };
  var hp0 = heirPic; heirPic = function (cls) { if (MINE[cls]) return sprCanvas(MINE[cls][0] + '0', 1.8); return hp0.apply(this, arguments); };
})();
