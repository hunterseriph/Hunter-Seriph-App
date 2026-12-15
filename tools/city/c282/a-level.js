/* ---------- update 282 (his ask: the level up system and the extra things to work towards) ----------
   LEVELS: everything you do pays XP (missions, jobs, odd jobs, mini games, races, stunts, fights, driving, walking,
   fishing, new parts of town, quests). The levels never end. Every level pays cash and a perk point, and every 5 levels
   gives a new title. PERKS: spend points on Big Heart, Thick Skin, Heavy Hands, Steady Aim, Deep Pockets, Haggler,
   Second Helping and Street Smart; once they are full, points go into Legend, which never ends. WEAPON MASTERY: kills
   with each weapon (fists and the car too) climb tiers that pay out and add damage with it. MASTERY: twelve activities
   with tiers that never end, each paying cash and XP. All of it is in the LEVEL app on the phone, and the level and its
   bar sit under the wanted stars. Saved with the game (a new game starts at level 1). */
(function () {
  function D() { var s = SV.lv282; if (!s) s = SV.lv282 = { lv: 1, xp: 0, tot: 0, pts: 0, perk: {}, wk: {}, wt: {}, ac: {}, at: {}, hpAdd: 0 }; return s; }
  function need(l) { return Math.round((500 + l * 125) / 50) * 50; }
  var TITLES = ['Fresh Drop', 'Dribbler', 'Squirt', 'Splasher', 'Loader', 'Big Load', 'Heavy Load', 'Load Runner', 'Load Baron', 'Cream King', 'Cum Lord'];
  function title(l) { var i = Math.floor((l - 1) / 5); return i < TITLES.length ? TITLES[i] : 'Load Legend ' + (i - TITLES.length + 1); }
  function lvCash(l) { return Math.min(5000, 100 * l); }
  function gb(n) { return '$' + Math.round(n).toLocaleString('en-GB'); }
  function n0(n) { return Math.floor(n).toLocaleString('en-GB'); }

  /* ---- perks ---- */
  var PERKS = [
    { k: 'heart', n: 'Big Heart', max: 15, d: function (r) { return '+' + r * 10 + ' max health'; } },
    { k: 'skin', n: 'Thick Skin', max: 10, d: function (r) { return r * 4 + '% less damage taken'; } },
    { k: 'hands', n: 'Heavy Hands', max: 10, d: function (r) { return '+' + r * 6 + '% damage with fists and melee weapons'; } },
    { k: 'aim', n: 'Steady Aim', max: 10, d: function (r) { return '+' + r * 5 + '% damage with guns and throwables'; } },
    { k: 'cash', n: 'Deep Pockets', max: 10, d: function (r) { return '+' + r * 3 + '% on all money you earn'; } },
    { k: 'hag', n: 'Haggler', max: 10, d: function (r) { return r * 3 + '% back on everything you buy'; } },
    { k: 'regen', n: 'Second Helping', max: 5, d: function (r) { return r ? 'heal ' + r + ' health a second after 6 seconds without a hit' : 'heal on your own after 6 seconds without a hit'; } },
    { k: 'xp', n: 'Street Smart', max: 10, d: function (r) { return '+' + r * 5 + '% XP'; } },
    { k: 'legend', n: 'Legend', max: 0, d: function (r) { return '+' + r + '% XP and money. Never full. Opens when every other perk is full'; } }];
  function pr(k) { return D().perk[k] || 0; }
  function full() { return PERKS.every(function (p) { return !p.max || pr(p.k) >= p.max; }); }
  function syncHp() { var s = D(), want = pr('heart') * 10; if (s.hpAdd !== want) { SV.maxHp = (SV.maxHp || 100) + want - s.hpAdd; s.hpAdd = want; } }

  /* ---- XP ---- */
  function addXp(n, why, quiet) { if (!SV || !(n > 0)) return; var s = D(); n = Math.round(n * (1 + pr('xp') * 0.05 + pr('legend') * 0.01)); s.xp += n; s.tot += n; if (!quiet) G.xp282 = { n: n, t: 2.2, why: why || '' };
    var up = 0; while (s.xp >= need(s.lv)) { s.xp -= need(s.lv); s.lv++; s.pts++; up++; var c = lvCash(s.lv); money(c);
      var nt = (s.lv - 1) % 5 === 0; bigText('LEVEL ' + s.lv, (nt ? 'New title: ' + title(s.lv) + '  ·  ' : '') + '+' + gb(c) + '  ·  +1 perk point (phone: LEVEL)', '#ffe36a', 4.5); }
    if (up) { try { sfx.play('win'); } catch (e) {} try { persist(); } catch (e) {} } }
  window.XPADD282 = addXp;
  var XP = { kill: 8, 'kill:hostile': 7, 'kill:cop': 12, boom: 25, stunt: 120, race: 100, racewin: 300, act: 150, actperfect: 150, jobdrop: 60, mini: 100, minia: 150, crush: 40, smoke: 15, sit: 5, eats: 20, taxi: 20, pickup: 5, custom: 40, spray: 30, event: 200, km: 30, walk: 50, district: 40, fish: 40, rob: 80, lose: 100 };
  var WHY = { stunt: 'Stunt', racewin: 'Race won', race: 'Race', act: 'Odd job', actperfect: 'Perfect', jobdrop: 'Drop', mini: 'Mini game', minia: 'A rank', crush: 'Crushed', event: 'Street event', district: 'New part of town', fish: 'Fish', rob: 'Till robbed', lose: 'Lost the cops', boom: 'Boom', custom: 'Custom part' };
  /* mastery: what each one counts, its first tier, and its name */
  var ACT = [['km', 5, 'Wheelman', 'km driven'], ['walk', 2, 'Pavement Pounder', 'km walked'], ['stunt', 3, 'Stuntman', 'stunt jumps'], ['racewin', 2, 'Street Racer', 'races won'], ['jobdrop', 10, 'Grafter', 'Jobs app drops'],
    ['act', 3, 'Odd Jobber', 'odd jobs'], ['mini', 3, 'Arcade Rat', 'job site mini games'], ['fish', 5, 'Angler', 'fish caught'], ['kill:hostile', 25, 'Brawler', 'goons put down'], ['boom', 10, 'Demolition', 'cars blown up'],
    ['pickup', 20, 'Scavenger', 'pickups grabbed'], ['mission', 3, 'Main Man', 'missions passed']];
  function tierAt(base, t) { return base * t * (t + 1) / 2; }   // tier 1 at base, then 3x, 6x, 10x... never ends
  function bump(key, n) { var s = D(), A = ACT.filter(function (a) { return a[0] === key; })[0]; if (!A) return; s.ac[key] = (s.ac[key] || 0) + n; var t = s.at[key] || 0;
    while (s.ac[key] >= tierAt(A[1], t + 1)) { t++; s.at[key] = t; var c = 200 * t, x = 150 * t; money(c); bigText(A[2].toUpperCase() + ' ' + t, 'Mastery tier ' + t + '  ·  +' + gb(c) + '  ·  +' + n0(x) + ' XP', '#7aff6a', 4); try { sfx.play('win'); } catch (e) {} addXp(x, A[2]); } }
  window.XP282 = function (key, n) { n = n || 1; if (key === 'mission' || key.indexOf('mission:') === 0 || key.indexOf('visit:') === 0 || key.indexOf('shop:') === 0) return;
    var x = XP[key]; if (x) addXp(x * n, WHY[key] || '', key === 'km' || key === 'walk' || key === 'sit' || key === 'pickup'); bump(key, n); };
  window.XPQUEST282 = function (kind) { addXp(kind === 'WEEKLY' ? 1000 : kind === 'CONTRACT' ? 400 : 300, kind === 'WEEKLY' ? 'Weekly' : kind === 'CONTRACT' ? 'Contract' : 'Daily'); };
  var mp = missionPass; missionPass = function () { var m = MS && MS.m, r = mp.apply(this, arguments); try { if (m) { addXp(600, 'Mission passed'); bump('mission', 1); } } catch (e) {} return r; };

  /* ---- weapon mastery ---- */
  var WT = [25, 75, 150, 300, 500];
  function wNeed(t) { return t < WT.length ? WT[t] : 500 + (t - WT.length + 1) * 300; }   // kills for the next tier
  function wName(k) { return k === 'car' ? 'Your Car' : WPN[k] ? WPN[k].n : k; }
  function wBonus(k) { return Math.min(0.5, (D().wt[k] || 0) * 0.04); }
  function wKill(k) { var s = D(); s.wk[k] = (s.wk[k] || 0) + 1; var t = s.wt[k] || 0; if (s.wk[k] >= wNeed(t)) { t++; s.wt[k] = t; var c = 250 * t, x = 200 * t; money(c);
      bigText(wName(k).toUpperCase() + ' ' + t, 'Weapon mastery  ·  ' + Math.round(wBonus(k) * 100) + '% more damage  ·  +' + gb(c), '#ff2630', 4); try { sfx.play('win'); } catch (e) {} addXp(x, wName(k)); } }

  /* ---- the perks at work ---- */
  var hp0 = hurtPed; hurtPed = function (p, dmg, by, dir, car) { if (by === P && P && dmg > 0) { var k = car ? 'car' : P.wpn, W0 = WPN[k];
      var m = 1 + wBonus(k) + pr('legend') * 0.01; if (!car && W0) m += W0.melee ? pr('hands') * 0.06 : pr('aim') * 0.05; dmg *= m; arguments[1] = dmg; }
    var was = p && p.dead, r = hp0.apply(this, arguments); try { if (p && p.dead && !was && by === P) wKill(car ? 'car' : P.wpn); } catch (e) {} return r; };
  var hpl = hurtPlayer; hurtPlayer = function (dmg, by) { if (dmg > 0) { dmg *= 1 - pr('skin') * 0.04; arguments[0] = dmg; G.hit282 = G.t; } return hpl.apply(this, arguments); };
  var mo = money; money = function (n) { if (n > 0 && !money.raw) { var b = pr('cash') * 0.03 + pr('legend') * 0.01; if (b) n = Math.round(n * (1 + b)); arguments[0] = n; } return mo.apply(this, arguments); };
  var kc = KIT.confirm; KIT.confirm = function (o) { if (o && o.yes && o.unit === '$' && pr('hag')) { var y = o.yes; o.yes = function () { var m0 = SV.money, r = y.apply(this, arguments), spent = m0 - SV.money;
      if (spent > 0) { var back = Math.round(spent * pr('hag') * 0.03); if (back > 0) { money.raw = 1; try { money(back); } finally { money.raw = 0; } toast('Haggled: ' + gb(back) + ' back'); } } return r; }; } return kc.apply(this, arguments); };
  setInterval(function () { if (!P || G.mode !== 'play' || !SV) return; syncHp(); var r = pr('regen'); if (r && P.state !== 'dead' && P.hp > 0 && P.hp < SV.maxHp && G.t - (G.hit282 || -99) > 6) P.hp = Math.min(SV.maxHp, P.hp + r * 0.5); }, 500);

  /* ---- the HUD: level and bar under the wanted stars, and the XP pop ---- */
  var ds = drawStatus; drawStatus = function (ctx) { var r = ds.apply(this, arguments); try { var s = D(), mx = 10 + 34 + 8, y = 9 + 21 + 26, bw = 110, k = clamp(s.xp / need(s.lv), 0, 1), lt = 'LV ' + s.lv;
      tx(lt, mx, y, { col: '#ffe36a', size: 6 }); var lx = mx + tw2(lt, 6) + 5; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(lx, y + 2, bw - (lx - mx), 2); ctx.fillStyle = '#ffe36a'; ctx.fillRect(lx, y + 2, (bw - (lx - mx)) * k, 2);
      if (s.pts) { ctx.fillStyle = Math.floor(G.t * 2) % 2 ? '#ff2630' : '#c4121c'; ctx.beginPath(); ctx.arc(mx + bw + 6, y + 3, 2.5, 0, 6.283); ctx.fill(); }
      var X = G.xp282; if (X && X.t > 0) { X.t -= 1 / 60; ctx.globalAlpha = Math.min(1, X.t * 2); tx('+' + n0(X.n) + ' XP' + (X.why ? '  ' + X.why.toUpperCase() : ''), mx, y + 8, { col: '#f1e7d0', size: 6 }); ctx.globalAlpha = 1; } } catch (e) {} return r; };

  /* ---- the LEVEL app ---- */
  PIC2.level = ['#ffe36a', '#8a5a0a', '<path d="M30 10 l5.5 11.5 12.5 1.8 -9 8.8 2.1 12.4 -11.1-5.9 -11.1 5.9 2.1-12.4 -9-8.8 12.5-1.8z" fill="#12040a"/><text x="30" y="35" text-anchor="middle" font-family="Archivo Narrow,sans-serif" font-weight="700" font-size="11" fill="#ffe36a">LV</text>'];
  function barH(k, col) { return '<span style="display:block;height:5px;background:#2a1418;border-radius:3px;margin-top:4px;overflow:hidden"><span style="display:block;height:100%;width:' + Math.round(clamp(k, 0, 1) * 100) + '%;background:' + col + '"></span></span>'; }
  function head() { var s = D(); return pbar2() + '<div style="padding:8px 12px 4px"><div style="font:400 26px \'Pirata One\',serif;color:#ffe36a;line-height:1">LEVEL ' + s.lv + '</div><div style="font:600 12px \'Archivo Narrow\',sans-serif;letter-spacing:.08em;color:#f1e7d0">' + title(s.lv).toUpperCase() + '</div>' +
      '<div style="font-size:12px;color:#a6968f;margin-top:2px">' + n0(s.xp) + ' / ' + n0(need(s.lv)) + ' XP to level ' + (s.lv + 1) + ' · ' + n0(s.tot) + ' XP in all</div>' + barH(s.xp / need(s.lv), '#ffe36a') + '</div>'; }
  function tabs(t) { var s = D(); return [['lv', 'LEVEL'], ['perks', 'PERKS' + (s.pts ? ' (' + s.pts + ')' : '')], ['wpn', 'WEAPONS'], ['mast', 'MASTERY']].map(function (q) { return { label: (q[0] === t ? '▸ ' : '') + q[1], cls: 'ptab ptab282' + (q[0] === t ? ' on' : ''), fn: function () { app(q[0]); } }; }); }
  function back() { return { label: '‹ Apps', back: true, cls: 'pback', fn: phoneOpen }; }
  function app(t) { t = t || app.t || 'lv'; app.t = t; var s = D(), it = tabs(t);
    if (t === 'lv') { for (var l = s.lv + 1; l <= s.lv + 10; l++) it.push({ label: prow('level', 'Level ' + l + ((l - 1) % 5 === 0 ? ': ' + title(l) : ''), '+1 perk point' + ((l - 1) % 5 === 0 ? ' · new title' : ''), gb(lvCash(l))), cls: '', fn: function () { app('lv'); } });
      it.push({ label: prow('jobs', 'How to earn XP', 'Missions 600 · races 100 (win 300) · odd jobs 150 · mini games 100 · stunts 120 · street events 200 · Jobs app drops 60 · driving 30 a km · walking 50 a km · a new part of town 40 a day · fights · fish · quests · mastery tiers'), cls: '', fn: function () { app('lv'); } }); }
    if (t === 'perks') { var lg = full(); PERKS.forEach(function (p) { var r = pr(p.k), open = p.k !== 'legend' || lg, mx = p.max && r >= p.max;
        it.push({ label: prow('level', p.n + (p.max ? '  ' + r + '/' + p.max : '  ' + r), (r ? 'Now: ' + p.d(r) + '. ' : '') + (mx ? 'FULL' : open ? 'Next: ' + p.d(r + 1) : p.d(r)) + (p.max ? barH(r / p.max, mx ? '#7aff6a' : '#ff2630') : ''), mx ? '✓' : open ? '1 pt' : '🔒'), cls: mx || !open ? 'pdone' : '', fn: function () { if (mx || !open) { app('perks'); return; } spend(p); } }); }); }
    if (t === 'wpn') { var ks = ['fists'].concat(Object.keys(SV.weapons || {}).filter(function (k) { return WPN[k] && k !== 'fists'; })).concat(['car']); Object.keys(s.wk).forEach(function (k) { if (ks.indexOf(k) < 0 && (WPN[k] || k === 'car')) ks.push(k); });
      ks.forEach(function (k) { var t2 = s.wt[k] || 0, kl = s.wk[k] || 0, lo = t2 ? wNeed(t2 - 1) : 0, hi = wNeed(t2); it.push({ label: prow('armour', wName(k) + '  · tier ' + t2, n0(kl) + ' / ' + n0(hi) + ' kills · ' + Math.round(wBonus(k) * 100) + '% more damage' + barH((kl - lo) / (hi - lo), '#ff2630'), gb(250 * (t2 + 1))), cls: '', fn: function () { app('wpn'); } }); }); }
    if (t === 'mast') ACT.forEach(function (A) { var t2 = s.at[A[0]] || 0, v = s.ac[A[0]] || 0, lo = tierAt(A[1], t2), hi = tierAt(A[1], t2 + 1), dec = A[0] === 'km' || A[0] === 'walk';
      it.push({ label: prow('map', A[2] + '  · tier ' + t2, (dec ? (Math.floor(v * 10) / 10) : n0(v)) + ' / ' + n0(hi) + ' ' + A[3] + barH((v - lo) / (hi - lo), '#7aff6a'), gb(200 * (t2 + 1))), cls: '', fn: function () { app('mast'); } }); });
    KIT.menu({ cls: 'phone', title: 'Level', html: head() + '<p style="margin:2px 12px 6px;color:#c8b8b0;font-size:12px">' + (t === 'lv' ? 'The next ten levels. The levels never end.' : t === 'perks' ? 'You have ' + s.pts + ' perk point' + (s.pts === 1 ? '' : 's') + '. One a level.' : t === 'wpn' ? 'Kills with each weapon climb its tiers. Each tier: 4% more damage with it (up to 50%) and a payout.' : 'Every activity has tiers that never end. Each tier pays cash and XP.') + '</p>', items: it.concat([back()]) }); }
  function spend(p) { var s = D(); if (s.pts < 1) { KIT.menu({ cls: 'phone', title: p.n, sub: 'No perk points. You get one every level.', items: [{ label: 'Back', back: true, fn: function () { app('perks'); } }] }); return; }
    KIT.confirm({ cls: 'phone', title: p.n + ' ' + (pr(p.k) + 1), sub: p.d(pr(p.k) + 1) + '. Costs 1 perk point (you have ' + s.pts + ').', yesLabel: 'Spend 1 point', yes: function () { if (D().pts < 1) return app('perks'); D().pts--; D().perk[p.k] = pr(p.k) + 1; syncHp(); if (p.k === 'heart' && P) P.hp = Math.min(SV.maxHp, P.hp + 10); try { sfx.play('coin'); } catch (e) {} toast(p.n + ' ' + pr(p.k) + ': ' + p.d(pr(p.k))); try { persist(); } catch (e) {} app('perks'); }, no: function () { app('perks'); } }); }
  var st = document.createElement('style'); st.textContent = '#menu.phone .ptab282{display:inline-flex!important;width:auto!important;min-height:0!important;padding:6px 10px!important;margin:2px 2px 6px!important;font-size:11px!important;letter-spacing:.06em}#menu.phone .ptab282.on{background:#3a0c14!important;border-color:#ff2630!important}#menu.phone .pdone{opacity:.62}'; document.head.appendChild(st);
  window.levelApp282 = app;
  var km0 = KIT.menu; KIT.menu = function (o) { if (o && o.cls === 'phone home' && o.items && !o.items.some(function (q) { return q.lv282; })) { var at = Math.min(5, o.items.length - 1); o.items.splice(at, 0, { label: picon2('level') + 'Level' + (SV && D().pts ? ' •' : ''), cls: 'app', lv282: 1, fn: function () { app(); } }); } return km0.apply(this, arguments); };
})();
