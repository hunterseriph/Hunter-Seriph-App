/* ---------- update 282 (his ask: the level up system and the extra things to work towards) ----------
   LEVELS: everything you do pays XP (missions, jobs, odd jobs, mini games, races, stunts, fights, driving, walking,
   fishing, new parts of town, quests). The levels never end. Every level pays cash and a perk point, and every 5 levels
   gives a new title. PERKS: spend points on Big Heart, Thick Skin, Heavy Hands, Steady Aim, Deep Pockets, Haggler,
   Second Helping and Street Smart; once they are full, points go into Legend, which never ends. WEAPON MASTERY: kills
   with each weapon (fists and the car too) climb tiers that pay out and add damage with it. MASTERY: twelve activities
   with tiers that never end, each paying cash and XP. All of it is in the LEVEL app on the phone, and the level and its
   bar sit under the wanted stars. Saved with the game (a new game starts at level 1).
   Update 285 (his ask): the app is first on the phone and is just your level and the perks, redone; the mastery pages moved
   to the pause menu's STATS. 25 perks: stat perks with ranks, PASSIVE abilities, many opening at set levels (up to 75).
   It never ends: past level 50 every stat perk gets 5 more ranks every 25 levels, Legend has no cap, and from level 100
   there is a new Ascension every 25 levels, forever. */
(function () {
  function D() { var s = SV.lv282; if (!s) s = SV.lv282 = { lv: 1, xp: 0, tot: 0, pts: 0, perk: {}, wk: {}, wt: {}, ac: {}, at: {}, hpAdd: 0 }; return s; }
  function need(l) { return Math.round((500 + l * 125 + l * l * 12) / 50) * 50; }   // update 286 (his ask): the levels get further apart the higher you go
  var TITLES = ['Fresh Drop', 'Dribbler', 'Squirt', 'Splasher', 'Loader', 'Big Load', 'Heavy Load', 'Load Runner', 'Load Baron', 'Cream King', 'Cum Lord'];
  function title(l) { var i = Math.floor((l - 1) / 5); return i < TITLES.length ? TITLES[i] : 'Load Legend ' + (i - TITLES.length + 1); }
  function lvCash(l) { return Math.min(5000, 100 * l); }
  function gb(n) { return '$' + Math.round(n).toLocaleString('en-GB'); }
  function n0(n) { return Math.floor(n).toLocaleString('en-GB'); }

  /* ---- perks (update 285: reworked; the old ranks carry over) ---- */
  /* t: 'stat' ranks, 'abil' a one-off passive, 'asc' Ascension; lv: the level it opens at; c: points a rank; max: ranks before level 50 (every 25 levels after 50 adds 5 more, so they never stop) */
  var PERKS = [
    { k: 'heart', n: 'Big Heart', t: 'stat', lv: 1, c: 1, max: 15, ic: 'heart', d: function (r) { return '+' + r * 10 + ' max health'; } },
    { k: 'skin', n: 'Thick Skin', t: 'stat', lv: 1, c: 1, max: 10, ic: 'shield', d: function (r) { return Math.round((1 - Math.pow(0.96, r)) * 100) + '% less damage taken'; } },
    { k: 'hands', n: 'Heavy Hands', t: 'stat', lv: 1, c: 1, max: 10, ic: 'fist', d: function (r) { return '+' + r * 6 + '% damage with fists and melee weapons'; } },
    { k: 'aim', n: 'Steady Aim', t: 'stat', lv: 1, c: 1, max: 10, ic: 'cross', d: function (r) { return '+' + r * 5 + '% damage with guns and throwables'; } },
    { k: 'cash', n: 'Deep Pockets', t: 'stat', lv: 1, c: 1, max: 10, ic: 'coin', d: function (r) { return '+' + r * 3 + '% on all money you earn'; } },
    { k: 'xp', n: 'Street Smart', t: 'stat', lv: 1, c: 1, max: 10, ic: 'brain', d: function (r) { return '+' + r * 5 + '% XP'; } },
    { k: 'hag', n: 'Haggler', t: 'stat', lv: 3, c: 1, max: 10, ic: 'tag', d: function (r) { return Math.round((1 - Math.pow(0.97, r)) * 100) + '% back on everything you buy'; } },
    { k: 'regen', n: 'Second Helping', t: 'stat', lv: 5, c: 1, max: 5, ic: 'plus', d: function (r) { return 'heal ' + r + ' health a second after 6 seconds without a hit'; } },
    { k: 'pick', n: 'Pickpocket', t: 'abil', lv: 6, c: 2, ic: 'hand', d: function () { return 'every goon you put down pays $10 to $40'; } },
    { k: 'foot', n: 'Lead Foot', t: 'stat', lv: 8, c: 1, max: 8, ic: 'wheel', d: function (r) { return '+' + r * 3 + '% top speed and pull in anything you drive'; } },
    { k: 'fall', n: 'Fall Guy', t: 'abil', lv: 9, c: 1, ic: 'feather', d: function () { return 'falls do half damage and never waste you'; } },
    { k: 'nine', n: 'Nine Lives', t: 'abil', lv: 10, c: 3, ic: 'skull', d: function () { return 'once every 5 minutes, a hit that would waste you leaves you on 30% health'; } },
    { k: 'luck', n: 'Lucky Load', t: 'stat', lv: 12, c: 1, max: 10, ic: 'clover', d: function (r) { return r + '% chance any money you earn comes in double'; } },
    { k: 'adren', n: 'Adrenaline', t: 'abil', lv: 14, c: 2, ic: 'bolt', d: function () { return 'under a quarter health: 25% more damage and 15% less taken'; } },
    { k: 'cage', n: 'Roll Cage', t: 'stat', lv: 16, c: 1, max: 10, ic: 'car', d: function (r) { return 'anything you drive takes ' + Math.round((1 - Math.pow(0.96, r)) * 100) + '% less damage'; } },
    { k: 'owl', n: 'Night Owl', t: 'stat', lv: 18, c: 1, max: 5, ic: 'moon', d: function (r) { return '+' + r * 6 + '% XP and money from 10pm to 6am'; } },
    { k: 'feed', n: 'Feeding Frenzy', t: 'abil', lv: 20, c: 2, ic: 'drop', d: function () { return 'every kill with fists or a melee weapon heals 10 health'; } },
    { k: 'crit', n: 'Headhunter', t: 'stat', lv: 22, c: 1, max: 10, ic: 'target', d: function (r) { return r * 2 + '% chance a hit does double damage'; } },
    { k: 'over', n: 'Overtime', t: 'abil', lv: 24, c: 3, ic: 'clock', d: function () { return '25% more XP from missions, odd jobs, Jobs app drops and mini games'; } },
    { k: 'dodge', n: 'Slippery', t: 'stat', lv: 30, c: 1, max: 10, ic: 'swirl', d: function (r) { return Math.round((1 - Math.pow(0.985, r)) * 100) + '% chance to shrug a hit off completely'; } },
    { k: 'legend', n: 'Legend', t: 'stat', lv: 30, c: 1, max: -1, ic: 'flame', d: function (r) { return '+' + r + '% XP, money and damage. Never full'; } },
    { k: 'mom', n: 'Momentum', t: 'abil', lv: 35, c: 3, ic: 'arrow', d: function () { return 'every level up gives 2 minutes of double XP'; } },
    { k: 'king', n: 'Kingpin', t: 'abil', lv: 45, c: 5, ic: 'crown', d: function () { return 'another 10% back on everything you buy'; } },
    { k: 'untouch', n: 'Untouchable', t: 'abil', lv: 60, c: 5, ic: 'star', d: function () { return 'dropping under a quarter health makes you take no damage for 5 seconds (once a minute)'; } },
    { k: 'royal', n: 'Cum City Royalty', t: 'abil', lv: 75, c: 8, ic: 'crown', d: function () { return 'a bonus perk point every 5 levels'; } }];
  /* Ascensions: one every 25 levels from 100, forever */
  function ascLv(i) { return 100 + i * 25; }
  function asc(i) { return { k: 'asc' + i, n: 'Ascension ' + roman(i + 1), t: 'asc', lv: ascLv(i), c: 5, ic: 'drop', i: i, d: function () { return '+25 max health, +5% damage, money and XP'; } }; }
  function roman(n) { var r = '', V = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; V.forEach(function (v) { while (n >= v[0]) { r += v[1]; n -= v[0]; } }); return r; }
  function nAsc() { var n = 0, a = D().perk; while (a['asc' + n]) n++; return n; }
  function pr(k) { return D().perk[k] || 0; }
  function cap(p) { if (p.t !== 'stat') return 1; if (p.max < 0) return Infinity; return p.max + 5 * Math.floor(Math.max(0, D().lv - 50) / 25); }
  var A5 = function () { return nAsc() * 0.05; };   // what the Ascensions add
  function syncHp() { var s = D(), want = pr('heart') * 10 + nAsc() * 25; if (s.hpAdd !== want) { SV.maxHp = (SV.maxHp || 100) + want - s.hpAdd; s.hpAdd = want; } }
  function night() { var h = G.time || 12; return h >= 22 || h < 6; }
  function xpMul() { return 1 + pr('xp') * 0.05 + pr('legend') * 0.01 + A5() + (night() ? pr('owl') * 0.06 : 0) + (G.mom285 > G.t ? 1 : 0); }
  function cashMul() { return 1 + pr('cash') * 0.03 + pr('legend') * 0.01 + A5() + (night() ? pr('owl') * 0.06 : 0); }
  /* ---- XP ---- */
  function addXp(n, why, quiet) { if (!SV || !(n > 0)) return; var s = D(); n = Math.round(n * xpMul()); s.xp += n; s.tot += n; if (!quiet) G.xp282 = { n: n, t: 2.2, why: why || '' };
    var up = 0; while (s.xp >= need(s.lv)) { s.xp -= need(s.lv); s.lv++; s.pts++; up++; if (pr('royal') && s.lv % 5 === 0) s.pts++; if (pr('mom')) G.mom285 = Math.max(G.mom285 || 0, G.t) + 120; var c = lvCash(s.lv); money(c);
      var nt = (s.lv - 1) % 5 === 0; bigText('LEVEL ' + s.lv, (nt ? 'New title: ' + title(s.lv) + '  ·  ' : '') + '+' + gb(c) + '  ·  +1 perk point (phone: PERKS)', '#ffe36a', 4.5); }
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
    var x = XP[key]; if (x && pr('over') && (key === 'act' || key === 'jobdrop' || key === 'mini' || key === 'minia' || key === 'actperfect')) x *= 1.25; if (x) addXp(x * n, WHY[key] || '', key === 'km' || key === 'walk' || key === 'sit' || key === 'pickup'); bump(key, n); };
  window.XPQUEST282 = function (kind) { addXp(kind === 'WEEKLY' ? 1000 : kind === 'CONTRACT' ? 400 : 300, kind === 'WEEKLY' ? 'Weekly' : kind === 'CONTRACT' ? 'Contract' : 'Daily'); };
  var mp = missionPass; missionPass = function () { var m = MS && MS.m, r = mp.apply(this, arguments); try { if (m) { addXp(pr('over') ? 750 : 600, 'Mission passed'); bump('mission', 1); } } catch (e) {} return r; };

  /* ---- weapon mastery ---- */
  var WT = [25, 75, 150, 300, 500];
  function wNeed(t) { return t < WT.length ? WT[t] : 500 + (t - WT.length + 1) * 300; }   // kills for the next tier
  function wName(k) { return k === 'car' ? 'Your Car' : WPN[k] ? WPN[k].n : k; }
  function wBonus(k) { return Math.min(0.5, (D().wt[k] || 0) * 0.04); }
  function wKill(k) { var s = D(); s.wk[k] = (s.wk[k] || 0) + 1; var t = s.wt[k] || 0; if (s.wk[k] >= wNeed(t)) { t++; s.wt[k] = t; var c = 250 * t, x = 200 * t; money(c);
      bigText(wName(k).toUpperCase() + ' ' + t, 'Weapon mastery  ·  ' + Math.round(wBonus(k) * 100) + '% more damage  ·  +' + gb(c), '#ff2630', 4); try { sfx.play('win'); } catch (e) {} addXp(x, wName(k)); } }

  /* ---- the perks at work ---- */
  function low() { return P && SV && P.hp < SV.maxHp * 0.25; }
  var hp0 = hurtPed; hurtPed = function (p, dmg, by, dir, car) { if (by === P && P && dmg > 0) { var k = car ? 'car' : P.wpn, W0 = WPN[k];
      var m = 1 + wBonus(k) + pr('legend') * 0.01 + A5() + (pr('adren') && low() ? 0.25 : 0); if (!car && W0) m += W0.melee ? pr('hands') * 0.06 : pr('aim') * 0.05; dmg *= m;
      if (pr('crit') && Math.random() < pr('crit') * 0.02) { dmg *= 2; G.crit285 = G.t; } arguments[1] = dmg; }
    var was = p && p.dead, r = hp0.apply(this, arguments);
    try { if (p && p.dead && !was && by === P) { wKill(car ? 'car' : P.wpn);
        if (pr('pick') && !p.cop) { var c = 10 + Math.floor(Math.random() * 31); money(c); toast('Pickpocket: +' + gb(c)); }
        if (pr('feed') && !car && WPN[P.wpn] && WPN[P.wpn].melee && SV) P.hp = Math.min(SV.maxHp, P.hp + 10); } } catch (e) {} return r; };
  var hpl = hurtPlayer; hurtPlayer = function (dmg, by) { if (dmg > 0 && P && P.state !== 'dead' && !G.god) { var now = G.t;
      if (G.untouch285 > now) return; if (pr('dodge') && Math.random() < 1 - Math.pow(0.985, pr('dodge'))) { G.dodge285 = now; return; }
      dmg *= Math.pow(0.96, pr('skin')); if (pr('adren') && low()) dmg *= 0.85;
      if (by === 'fall' && pr('fall')) { dmg *= 0.5; if (dmg >= P.hp + (P.armour || 0)) dmg = Math.max(0, P.hp + (P.armour || 0) - 1); }
      var lethal = dmg >= P.hp + (P.armour || 0) * 0.7 + 0.01 && G.windLife;   // the game's own once-a-life second wind goes first
      if (lethal && pr('nine') && now - (D().nine285 || -1e9) > 300 && (D().nine285 = now)) { dmg = 0; P.hp = Math.round(SV.maxHp * 0.3); bigText('NINE LIVES', 'Back up on 30% health', '#ffe36a', 2.5); }
      arguments[0] = dmg; G.hit282 = now; }
    var r = hpl.apply(this, arguments);
    if (pr('untouch') && P && P.hp > 0 && low() && !(G.untouch285 > G.t) && G.t - (G.untA285 || -1e9) > 60) { G.untouch285 = G.t + 5; G.untA285 = G.t; bigText('UNTOUCHABLE', '5 seconds', '#ffe36a', 2); }
    return r; };
  var mo = money; money = function (n) { if (n > 0 && !money.raw) { n = n * cashMul(); if (pr('luck') && Math.random() < pr('luck') * 0.01) { n *= 2; toast('Lucky Load: doubled'); } arguments[0] = Math.round(n); } return mo.apply(this, arguments); };
  function back$() { return (1 - Math.pow(0.97, pr('hag'))) + (pr('king') ? 0.1 : 0); }
  var kc = KIT.confirm; KIT.confirm = function (o) { if (o && o.yes && o.unit === '$' && back$() > 0) { var y = o.yes; o.yes = function () { var m0 = SV.money, r = y.apply(this, arguments), spent = m0 - SV.money;
      if (spent > 0) { var bk = Math.round(spent * back$()); if (bk > 0) { money.raw = 1; try { money(bk); } finally { money.raw = 0; } toast('Haggled: ' + gb(bk) + ' back'); } } return r; }; } return kc.apply(this, arguments); };
  if (typeof DRVMUL210 === 'function') { var dm = DRVMUL210; DRVMUL210 = function () { return dm.apply(this, arguments) * (1 + pr('foot') * 0.03); }; }
  var hv = hurtVeh; hurtVeh = function (v, dmg) { if (P && v && v === P.veh && dmg > 0 && pr('cage')) arguments[1] = dmg * Math.pow(0.96, pr('cage')); return hv.apply(this, arguments); };
  setInterval(function () { if (!P || G.mode !== 'play' || !SV) return; syncHp(); var r = pr('regen'); if (r && P.state !== 'dead' && P.hp > 0 && P.hp < SV.maxHp && G.t - (G.hit282 || -99) > 6) P.hp = Math.min(SV.maxHp, P.hp + r * 0.5); }, 500);

  /* ---- the HUD: level and bar under the wanted stars, and the XP pop ---- */
  var ds = drawStatus; drawStatus = function (ctx) { var r = ds.apply(this, arguments); try { var s = D(), mx = 10 + 34 + 8, y = 9 + 21 + 26, bw = 110, k = clamp(s.xp / need(s.lv), 0, 1), lt = 'LV ' + s.lv;
      tx(lt, mx, y, { col: '#ffe36a', size: 6 }); var lx = mx + tw2(lt, 6) + 5; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(lx, y + 2, bw - (lx - mx), 2); ctx.fillStyle = '#ffe36a'; ctx.fillRect(lx, y + 2, (bw - (lx - mx)) * k, 2);
      if (s.pts) { ctx.fillStyle = Math.floor(G.t * 2) % 2 ? '#ff2630' : '#c4121c'; ctx.beginPath(); ctx.arc(mx + bw + 6, y + 3, 2.5, 0, 6.283); ctx.fill(); }
      var X = G.xp282; if (X && X.t > 0) { X.t -= 1 / 60; ctx.globalAlpha = Math.min(1, X.t * 2); tx('+' + n0(X.n) + ' XP' + (X.why ? '  ' + X.why.toUpperCase() : ''), mx, y + 8, { col: '#f1e7d0', size: 6 }); ctx.globalAlpha = 1; } } catch (e) {} return r; };

  /* ---- the LEVEL app (update 285: just your level and the perks; weapon and activity mastery are on the pause menu's STATS page) ---- */
  PIC2.level = ['#ffe36a', '#8a5a0a', '<path d="M30 10 l5.5 11.5 12.5 1.8 -9 8.8 2.1 12.4 -11.1-5.9 -11.1 5.9 2.1-12.4 -9-8.8 12.5-1.8z" fill="#12040a"/><text x="30" y="35" text-anchor="middle" font-family="Archivo Narrow,sans-serif" font-weight="700" font-size="11" fill="#ffe36a">LV</text>'];
  var IC = { heart: 'M12 20.5 4.6 13.4a4.6 4.6 0 0 1 7.4-5.4 4.6 4.6 0 0 1 7.4 5.4z', shield: 'M12 3 19 6v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6z', fist: 'M7 10V7.5a1.5 1.5 0 0 1 3 0V9V6.5a1.5 1.5 0 0 1 3 0V9V7a1.5 1.5 0 0 1 3 0v2.5a1.5 1.5 0 0 1 3 0V14c0 3.5-2.5 6-6 6h-1c-3 0-5-2-5-5z',
    cross: 'M11 3h2v5h-2zM11 16h2v5h-2zM3 11h5v2H3zM16 11h5v2h-5zM12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z', coin: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm-1 4v1.2c-1.6.3-2.6 1.3-2.6 2.6 0 3 4.6 2 4.6 3.6 0 .6-.6 1-1.5 1-1 0-1.7-.5-1.9-1.3l-1.6.5c.3 1.2 1.3 2 2.9 2.2V18h2v-1.3c1.6-.3 2.6-1.3 2.6-2.7 0-3.1-4.6-2-4.6-3.5 0-.5.5-.9 1.3-.9.9 0 1.4.4 1.6 1.1l1.5-.6c-.4-1.1-1.3-1.8-2.6-2V7z',
    brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 2V5a3 3 0 0 0-2-1zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 2V5a3 3 0 0 1 2-1z', tag: 'M3 12V4h8l10 10-8 8zM7 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
    plus: 'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z', hand: 'M8 21v-9L5.5 9.6a1.4 1.4 0 0 1 2-2L9 9V4.5a1.5 1.5 0 0 1 3 0V10V3.5a1.5 1.5 0 0 1 3 0V10V5a1.5 1.5 0 0 1 3 0v10c0 3.5-2.5 6-6 6z', wheel: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 2.5a6.5 6.5 0 0 0-6.3 5h4.1a2.5 2.5 0 0 1 4.4 0h4.1A6.5 6.5 0 0 0 12 5.5zM5.8 13a6.5 6.5 0 0 0 5.2 5.4V15a2.5 2.5 0 0 1-1.6-2zm12.4 0h-3.6a2.5 2.5 0 0 1-1.6 2v3.4a6.5 6.5 0 0 0 5.2-5.4z',
    feather: 'M20 3C12 4 6 9 5 17l-2 4 2-1c1-3 4-6 8-8-3 2-5 4-6 7 6 0 10-4 11-9l-3 1 3-3c1-1.5 1.5-3 2-5z', skull: 'M12 3c4.4 0 8 3.2 8 7.5 0 2.4-1.1 4-3 5V19h-3v-2h-1v2h-2v-2h-1v2H7v-3.5c-1.9-1-3-2.6-3-5C4 6.2 7.6 3 12 3zm-3.5 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    clover: 'M12 11a3.5 3.5 0 1 1 3.5-5.5A3.5 3.5 0 1 1 13 12a3.5 3.5 0 1 1-1 5.5 3.5 3.5 0 1 1-1-6.5zM11 13h2v8h-2z', bolt: 'M13 2 5 13h6l-1 9 8-11h-6z', car: 'M5 11l2-5h10l2 5h1v6h-2v2h-3v-2H9v2H6v-2H4v-6zm3-3-1.2 3h10.4L16 8zM7 13.5a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm10 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z',
    moon: 'M14 3a8 8 0 1 0 7 11A7 7 0 0 1 14 3z', drop: 'M12 2c3 5 7 8.5 7 12.5a7 7 0 0 1-14 0C5 10.5 9 7 12 2z', target: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6z', clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm-1 4v6l5 3 1-1.6-4-2.4V7z',
    swirl: 'M12 4c4.4 0 8 3 8 7 0 3-2.5 5-5 5-2 0-3.5-1.4-3.5-3 0-1.3 1-2.2 2.2-2.2-1.5-1.8-6.7-1-6.7 3.2 0 3 2.6 6 6.5 6v2C8 22 4 18 4 13.5 4 8 7.5 4 12 4z', flame: 'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z', arrow: 'M4 11h11l-4-4 1.5-1.5L19 12l-6.5 6.5L11 17l4-4H4z',
    crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5zM5 19h14v2H5z', star: 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z' };
  function icon(p, st) { var col = st === 'lock' ? '#5a4a4e' : p.t === 'asc' ? '#c07aff' : p.t === 'abil' ? '#ffe36a' : '#ff2630';
    return '<span class="pk-ic ' + st + ' ' + p.t + '"><svg viewBox="0 0 24 24" width="22" height="22"><path d="' + (IC[p.ic] || IC.star) + '" fill="' + col + '"/></svg></span>'; }
  function pips(r, m) { if (!isFinite(m) || m > 15) return '<span class="pk-rk">' + r + (isFinite(m) ? ' / ' + m : '') + '</span>'; var h = ''; for (var i = 0; i < m; i++) h += '<i' + (i < r ? ' class="on"' : '') + '></i>'; return '<span class="pk-pips">' + h + '</span>'; }
  function list() { var s = D(), L = PERKS.slice(), n = nAsc(); for (var i = 0; i <= n; i++) L.push(asc(i)); return L; }
  function state(p) { var s = D(), r = p.t === 'asc' ? (pr(p.k) ? 1 : 0) : pr(p.k), m = cap(p);
    if (s.lv < p.lv) return { st: 'lock', r: r, m: m }; if (r >= m) return { st: 'full', r: r, m: m }; return { st: s.pts >= p.c ? 'buy' : 'poor', r: r, m: m }; }
  function head() { var s = D(), k = clamp(s.xp / need(s.lv), 0, 1), C = 2 * Math.PI * 30;
    return pbar2() + '<div class="pk-head"><div class="pk-badge"><svg viewBox="0 0 72 72" width="72" height="72"><circle cx="36" cy="36" r="30" stroke="#2a1418" stroke-width="5" fill="none"/><circle cx="36" cy="36" r="30" stroke="#ffe36a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="' + (C * k).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 36 36)"/></svg><b>' + s.lv + '</b><small>LEVEL</small></div>' +
      '<div class="pk-hi"><div class="pk-ti">' + title(s.lv).toUpperCase() + '</div><div class="pk-xp">' + n0(s.xp) + ' / ' + n0(need(s.lv)) + ' XP</div><div class="pk-pts' + (s.pts ? ' live' : '') + '"><b>' + s.pts + '</b> PERK POINT' + (s.pts === 1 ? '' : 'S') + '</div></div></div>'; }
  function back() { return { label: '‹ Apps', back: true, cls: 'pback', fn: phoneOpen }; }
  function card(p, S, sec) { var lk = S.st === 'lock', cost = lk ? '🔒 LV ' + p.lv : S.st === 'full' ? '✓' : p.c + ' PT' + (p.c > 1 ? 'S' : ''), isS = p.t === 'stat';
    var txt = lk ? p.d(isS ? 1 : 0) : isS ? (S.r ? p.d(S.r) : p.d(1)) + (S.r && S.st !== 'full' ? ' <em>→ ' + p.d(S.r + 1) + '</em>' : '') : p.d();
    return (sec ? '<span class="pk-sec">' + sec + '</span>' : '') + '<span class="pk-card ' + S.st + ' ' + p.t + '">' + icon(p, lk ? 'lock' : S.st) + '<span class="pk-mid"><span class="pk-n">' + p.n + (p.t === 'abil' ? ' <u>PASSIVE</u>' : p.t === 'asc' ? ' <u class="a">ASCENSION</u>' : '') + '</span>' + (isS && !lk ? pips(S.r, S.m) : '') + '<span class="pk-d">' + txt + '</span></span><span class="pk-c">' + cost + '</span></span>'; }
  function app() { var s = D(), it = [], L = list(), lastSec = null;
    var open = L.filter(function (p) { return s.lv >= p.lv; }), locked = L.filter(function (p) { return s.lv < p.lv; }).slice(0, 4);
    var ord = { buy: 0, poor: 1, full: 2 }; open.sort(function (a, b) { var A = state(a), B = state(b); return (ord[A.st] - ord[B.st]) || (a.lv - b.lv); });
    open.forEach(function (p) { var S = state(p), sec = S.st === 'full' ? 'MAXED' : 'AVAILABLE'; it.push({ label: card(p, S, sec !== lastSec ? sec : ''), cls: 'pk285', fn: function () { if (S.st === 'full') return app(); spend(p); } }); lastSec = sec; });
    locked.forEach(function (p, i) { it.push({ label: card(p, state(p), i ? '' : 'COMING UP'), cls: 'pk285', fn: function () { app(); } }); });
    KIT.menu({ cls: 'phone', title: 'Perks', html: head(), items: it.concat([back()]) }); }
  function spend(p) { var s = D(), S = state(p); if (s.pts < p.c) { KIT.menu({ cls: 'phone', title: p.n, sub: 'Needs ' + p.c + ' perk point' + (p.c > 1 ? 's' : '') + '. You have ' + s.pts + '. You get one every level.', items: [{ label: 'Back', back: true, fn: app }] }); return; }
    var nx = p.t === 'stat' ? p.d(S.r + 1) : p.d();
    KIT.confirm({ cls: 'phone', title: p.n + (p.t === 'stat' ? ' ' + (S.r + 1) : ''), sub: nx.charAt(0).toUpperCase() + nx.slice(1) + '. Costs ' + p.c + ' perk point' + (p.c > 1 ? 's' : '') + ' (you have ' + s.pts + ').', yesLabel: 'Spend ' + p.c + ' point' + (p.c > 1 ? 's' : ''), yes: function () { var d = D(); if (d.pts < p.c) return app(); d.pts -= p.c; d.perk[p.k] = (d.perk[p.k] || 0) + 1; syncHp();
      if ((p.k === 'heart' || p.t === 'asc') && P) P.hp = Math.min(SV.maxHp, P.hp + (p.t === 'asc' ? 25 : 10)); try { sfx.play('coin'); } catch (e) {} bigText(p.n.toUpperCase() + (p.t === 'stat' ? ' ' + d.perk[p.k] : ''), nx, p.t === 'asc' ? '#c07aff' : p.t === 'abil' ? '#ffe36a' : '#ff2630', 2.5); try { persist(); } catch (e) {} app(); }, no: app }); }
  var st = document.createElement('style'); st.textContent = [
    '#menu.phone .pk-head{display:flex;align-items:center;gap:12px;padding:6px 4px 10px;border-bottom:1px solid #3a1418;margin-bottom:6px}',
    '#menu.phone .pk-badge{position:relative;width:72px;height:72px;flex:none;filter:drop-shadow(0 0 8px rgba(255,227,106,.25))}#menu.phone .pk-badge svg{position:absolute;inset:0}',
    '#menu.phone .pk-badge b{position:absolute;left:0;right:0;top:15px;text-align:center;font:400 30px "Pirata One",serif;color:#ffe36a;line-height:1}#menu.phone .pk-badge small{position:absolute;left:0;right:0;top:46px;text-align:center;font:700 8px "Archivo Narrow",sans-serif;letter-spacing:.2em;color:#a6968f}',
    '#menu.phone .pk-ti{font:400 22px "Pirata One",serif;color:#f1e7d0;line-height:1}#menu.phone .pk-xp{font-size:11px;color:#a6968f;margin:2px 0 6px}',
    '#menu.phone .pk-pts{display:inline-block;font:700 10px "Archivo Narrow",sans-serif;letter-spacing:.12em;color:#a6968f;border:1px solid #3a1418;border-radius:20px;padding:3px 9px}#menu.phone .pk-pts b{font-size:13px;color:#f1e7d0}',
    '#menu.phone .pk-pts.live{color:#ffe36a;border-color:#ff2630;background:#3a0c14;animation:pk285 1.6s ease-in-out infinite}#menu.phone .pk-pts.live b{color:#ffe36a}@keyframes pk285{50%{box-shadow:0 0 12px rgba(255,38,48,.7)}}',
    '#menu.phone .mbtn.pk285{display:block;padding:0;background:none;border:0;min-height:0;margin:0 0 6px;text-align:left;box-shadow:none}',
    '#menu.phone .pk-sec{display:block;font:700 9px "Archivo Narrow",sans-serif;letter-spacing:.24em;color:#ff2630;margin:8px 2px 5px}',
    '#menu.phone .pk-card{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;background:linear-gradient(135deg,#24100f,#140809);border:1px solid #3a1418;position:relative;overflow:hidden}',
    '#menu.phone .pk-card.buy{border-color:#c4121c;background:linear-gradient(135deg,#3a0c14,#160709)}#menu.phone .pk-card.buy.abil{border-color:#c89a10;background:linear-gradient(135deg,#33260a,#140c05)}#menu.phone .pk-card.buy.asc{border-color:#8a3ad0;background:linear-gradient(135deg,#2a1240,#10061a)}',
    '#menu.phone .pk-card.full{opacity:.7}#menu.phone .pk-card.lock{opacity:.5;filter:grayscale(.6)}',
    '#menu.phone .pk-ic{flex:none;width:38px;height:38px;display:grid;place-items:center;clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%);background:#0b0507}#menu.phone .pk-ic.buy{background:#12040a;box-shadow:inset 0 0 0 2px #c4121c}',
    '#menu.phone .pk-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}#menu.phone .pk-n{font:700 13px "Archivo Narrow",sans-serif;letter-spacing:.04em;color:#f1e7d0}',
    '#menu.phone .pk-n u{text-decoration:none;font-size:8px;letter-spacing:.16em;color:#12040a;background:#ffe36a;border-radius:4px;padding:1px 4px;vertical-align:2px}#menu.phone .pk-n u.a{background:#c07aff}',
    '#menu.phone .pk-d{font-size:11px;line-height:1.3;color:#b8a8a0}#menu.phone .pk-d em{font-style:normal;color:#ffe36a}',
    '#menu.phone .pk-pips{display:flex;gap:2px}#menu.phone .pk-pips i{flex:1;max-width:12px;height:4px;border-radius:2px;background:#3a1418}#menu.phone .pk-pips i.on{background:#ff2630;box-shadow:0 0 4px rgba(255,38,48,.6)}#menu.phone .pk-rk{font:700 10px "Archivo Narrow",sans-serif;color:#ff2630}',
    '#menu.phone .pk-c{flex:none;font:700 10px "Archivo Narrow",sans-serif;letter-spacing:.08em;color:#a6968f;text-align:right;min-width:34px}#menu.phone .pk-card.buy .pk-c{color:#ffe36a}#menu.phone .pk-card.full .pk-c{color:#7aff6a;font-size:14px}',
    '@media (max-height:600px){#menu.phone .pk-badge{width:52px;height:52px}#menu.phone .pk-badge svg{width:52px;height:52px}#menu.phone .pk-badge b{top:10px;font-size:22px}#menu.phone .pk-badge small{top:33px;font-size:7px}#menu.phone .pk-ti{font-size:18px}#menu.phone .pk-head{padding:2px 4px 6px}}',
    '#menu.phone .mbtn.pk285.hs-focus .pk-card,#menu.phone .mbtn.pk285:focus .pk-card,#menu.phone .mbtn.pk285:hover .pk-card{outline:2px solid #ffe36a;outline-offset:1px}'].join('');
  document.head.appendChild(st);
  window.levelApp282 = app;
  var km0 = KIT.menu; KIT.menu = function (o) { if (o && o.cls === 'phone home' && o.items && !o.items.some(function (q) { return q.lv282; })) { o.items.splice(0, 0, { label: picon2('level') + 'Perks' + (SV && D().pts ? ' •' : ''), cls: 'app', lv282: 1, fn: function () { app(); } }); }
    var r = km0.apply(this, arguments);
    if (o && o.cls === 'phone home') try { var l = document.querySelector('#menu .mlist'), b = l && [].slice.call(l.children).filter(function (x) { return /Perks/.test(x.textContent || '') && !x.hasAttribute('data-back'); })[0]; if (b && l.firstChild !== b) l.insertBefore(b, l.firstChild); } catch (e) {}   // first on the phone
    return r; };

  /* ---- the pause menu's STATS page: weapon mastery and activity mastery moved here ---- */
  function rowsH(R) { return '<div class="ms285">' + R.map(function (r) { return '<div class="ms-r"><div class="ms-t"><b>' + r[0] + '</b><span>TIER ' + r[1] + '</span></div><div class="ms-b"><i style="width:' + Math.round(clamp(r[2], 0, 1) * 100) + '%;background:' + r[4] + '"></i></div><div class="ms-s">' + r[3] + '</div></div>'; }).join('') + '</div>'; }
  function wMenu() { var s = D(), ks = ['fists'].concat(Object.keys(SV.weapons || {}).filter(function (k) { return WPN[k] && k !== 'fists'; })).concat(['car']); Object.keys(s.wk).forEach(function (k) { if (ks.indexOf(k) < 0 && (WPN[k] || k === 'car')) ks.push(k); });
    KIT.menu({ title: 'Weapon Mastery', sub: 'Kills with each weapon climb its tiers. Each tier: 4% more damage with it (up to 50%) and a payout.', html: rowsH(ks.map(function (k) { var t2 = s.wt[k] || 0, kl = s.wk[k] || 0, lo = t2 ? wNeed(t2 - 1) : 0, hi = wNeed(t2); return [wName(k), t2, (kl - lo) / (hi - lo), n0(kl) + ' / ' + n0(hi) + ' kills · ' + Math.round(wBonus(k) * 100) + '% more damage · next tier pays ' + gb(250 * (t2 + 1)), '#ff2630']; })), items: [{ label: 'BACK', back: true, fn: statsMenu }] }); }
  function aMenu() { var s = D(); KIT.menu({ title: 'Mastery', sub: 'Every activity has tiers that never end. Each tier pays cash and XP.', html: rowsH(ACT.map(function (A) { var t2 = s.at[A[0]] || 0, v = s.ac[A[0]] || 0, lo = tierAt(A[1], t2), hi = tierAt(A[1], t2 + 1), dec = A[0] === 'km' || A[0] === 'walk';
      return [A[2], t2, (v - lo) / (hi - lo), (dec ? (Math.floor(v * 10) / 10) : n0(v)) + ' / ' + n0(hi) + ' ' + A[3] + ' · next tier pays ' + gb(200 * (t2 + 1)), '#7aff6a']; })), items: [{ label: 'BACK', back: true, fn: statsMenu }] }); }
  var st2 = document.createElement('style'); st2.textContent = '.ms285{display:flex;flex-direction:column;gap:8px;text-align:left;max-width:520px;margin:0 auto}.ms285 .ms-t{display:flex;justify-content:space-between;font:700 13px "Archivo Narrow",sans-serif;letter-spacing:.05em;color:#f1e7d0}.ms285 .ms-t span{color:#ffe36a;font-size:11px;letter-spacing:.14em}.ms285 .ms-b{height:5px;background:#2a1418;border-radius:3px;overflow:hidden;margin:3px 0}.ms285 .ms-b i{display:block;height:100%}.ms285 .ms-s{font-size:11px;color:#a6968f}'; document.head.appendChild(st2);
  if (typeof statsMenu === 'function') { var sm0 = statsMenu; statsMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km; if (o && o.items) o.items = [{ label: 'WEAPON MASTERY', fn: wMenu }, { label: 'MASTERY', fn: aMenu }].concat(o.items); return km.apply(this, arguments); }; try { return sm0.apply(this, arguments); } finally { KIT.menu = km; } }; }
})();
