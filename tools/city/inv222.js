/* ---------- update 222 (his asks): "i think we need an inventory system aswell where you can collect things for your homes
   and food for the fridge, maybe a cooking game where you can make different dishes that give different effects for a
   good while. make a cool interactive inventory menu instead of the basic ones youve been doing. make there more things
   to buy, like at the vending machine we could have 'Spuzz energy' and 'Iced Cumpacino'"
   - THE BAG: everything you buy that you don't use straight away goes in your bag: drinks and snacks, ingredients,
     dishes you have cooked, medicine and things for your home. Open it with O on a keyboard, the bag button at the top
     of the screen, or the BAG app on the phone. It is its own screen: tabs along the top (ALL, FOOD & DRINK, COOKING,
     DISHES, MEDS, HOME), a grid of cards with the item's picture and how many you have, and a big panel showing the one
     you are on (what it is, what it does, how many) with USE / EAT / DRINK, PLACE (things for the home, in your own
     home) and DROP. Stick, d-pad or arrows move, A / Enter uses, LB / RB or Q / E change tab, B / Esc closes.
   - EFFECTS last a good while and show along the top of the screen with a timer: Quick (you run faster), Regen (health
     comes back), Tough (you take less damage), Strong (your punches hit twice as hard), Loaded (more cash from
     everything you earn), Overfed (health over the top).
   - THE FRIDGE in every home you own (and your flat): put food and ingredients in it and take them out; it keeps them
     for that home.
   - COOKING at the cooker in every home you own (and your flat): pick a dish, then cook it in three steps: CHOP (hit A
     as the knife passes the green), FRY (hold A to keep the heat in the green) and PLATE (press A as the ring closes on
     the plate). The better you cook, the longer the dish's effect lasts (one to three stars). The ingredients come out
     of the fridge first, then the bag. Eight dishes.
   - VENDING MACHINES sell Cum Cola, Spuzz Energy, Iced Cumpacino, Load Crisps and a Choco Spunk Bar.
   - SPERM WORLD has six more shops: CUMSBURY'S (ingredients), LOADEA (things for your home), BOOTS & BALLS (medicine),
     the SNACK SHACK, THE SPERM BANK (your bank) and TRIM & TUG (a fresh cut). ---------- */
(function () {
  /* ---- the catalogue ---- */
  var IT = {
    cola: { n: 'Cum Cola', c: 'food', ic: '🥤', p: 3, d: 'Ice cold. Mostly cola.', fx: { hp: 15, quick: 30 } },
    spuzz: { n: 'Spuzz Energy', c: 'food', ic: '⚡', p: 6, d: 'Tastes like a battery. Feels like a rocket.', fx: { hp: 10, quick: 150 } },
    cumpa: { n: 'Iced Cumpacino', c: 'food', ic: '🧋', p: 5, d: 'Whipped, iced and suspiciously creamy.', fx: { hp: 20, regen: 120 } },
    crisps: { n: 'Load Crisps', c: 'food', ic: '🥔', p: 2, d: 'Salt and vinegar. Mostly salt.', fx: { hp: 10 } },
    choc: { n: 'Choco Spunk Bar', c: 'food', ic: '🍫', p: 3, d: 'A chocolate bar with a gooey middle.', fx: { hp: 15, strong: 45 } },
    donut: { n: "Drippy's Donut", c: 'food', ic: '🍩', p: 8, d: 'Glazed. Dripping.', fx: { hp: 30 } },
    bread: { n: 'Bread', c: 'ing', ic: '🍞', p: 2 }, eggs: { n: 'Eggs', c: 'ing', ic: '🥚', p: 3 }, mince: { n: 'Mince', c: 'ing', ic: '🥩', p: 6 }, cheese: { n: 'Cheese', c: 'ing', ic: '🧀', p: 4 },
    cream: { n: 'Cream', c: 'ing', ic: '🥛', p: 3 }, chilli: { n: 'Chillies', c: 'ing', ic: '🌶️', p: 2 }, noodles: { n: 'Noodles', c: 'ing', ic: '🍜', p: 2 }, rice: { n: 'Rice', c: 'ing', ic: '🍚', p: 2 },
    chicken: { n: 'Chicken', c: 'ing', ic: '🍗', p: 7 }, veg: { n: 'Veg', c: 'ing', ic: '🥕', p: 3 }, butter: { n: 'Butter', c: 'ing', ic: '🧈', p: 2 }, flour: { n: 'Flour', c: 'ing', ic: '🌾', p: 2 }, sugar: { n: 'Sugar', c: 'ing', ic: '🍬', p: 2 },
    toastie: { n: 'Cheesy Load Toastie', c: 'dish', ic: '🥪', d: 'Golden, oozing, perfect.', fx: { hp: 30, regen: 240 }, rec: ['bread', 'cheese', 'butter'] },
    burger: { n: 'Spunk Burger', c: 'dish', ic: '🍔', d: 'A double stack with the special sauce.', fx: { hp: 40, tough: 300 }, rec: ['bread', 'mince', 'cheese'] },
    chilli2: { n: 'Chilli Con Cumhead', c: 'dish', ic: '🍲', d: 'Hot enough to punch through a wall.', fx: { hp: 35, strong: 300 }, rec: ['mince', 'chilli', 'rice'] },
    pie: { n: 'Cream Pie', c: 'dish', ic: '🥧', d: 'Greebo would weep.', fx: { over: 60, regen: 180 }, rec: ['flour', 'cream', 'sugar', 'butter'] },
    noodle2: { n: 'Drip Noodles', c: 'dish', ic: '🍝', d: 'Slurp. Go.', fx: { hp: 30, quick: 300 }, rec: ['noodles', 'chicken', 'veg'] },
    brekkie: { n: 'Big Load Breakfast', c: 'dish', ic: '🍳', d: 'Eggs, toast, the lot. Sets you up for anything.', fx: { hp: 50, regen: 180, tough: 180 }, rec: ['eggs', 'bread', 'butter', 'mince'] },
    jamba: { n: 'Jizz Jambalaya', c: 'dish', ic: '🥘', d: 'Spicy, smoky, gets you moving.', fx: { hp: 40, quick: 240, strong: 240 }, rec: ['rice', 'chicken', 'chilli', 'veg'] },
    custard: { n: 'Custard Load', c: 'dish', ic: '🍮', d: 'Sweet, rich, lucky.', fx: { hp: 25, loaded: 420 }, rec: ['cream', 'eggs', 'sugar'] },
    pills: { n: 'Painkillers', c: 'med', ic: '💊', p: 30, d: 'Takes the edge off a beating.', fx: { hp: 50 } }, bandage: { n: 'Bandage', c: 'med', ic: '🩹', p: 12, d: 'Patch yourself up.', fx: { hp: 25 } },
    hang: { n: 'Hangover Cure', c: 'med', ic: '🧃', p: 15, d: 'Sobers you right up.', fx: { sober: 1, hp: 10 } }, vits: { n: 'Vitamins', c: 'med', ic: '🟡', p: 20, d: 'Slow and steady.', fx: { regen: 420 } },
    plant: { n: 'Pot Plant', c: 'home', ic: '🪴', p: 40, d: 'Something green for the corner.' }, lava: { n: 'Lava Lamp', c: 'home', ic: '🧪', p: 60, d: 'Red goo, rising and falling.' }, neon: { n: 'Cumhead Neon', c: 'home', ic: '💡', p: 150, d: 'His face, in red neon, on a stand.' },
    chair: { n: 'Gaming Chair', c: 'home', ic: '🪑', p: 220, d: 'Black and red, with the drip on the back.' }, tank: { n: 'Fish Tank', c: 'home', ic: '🐠', p: 300, d: 'Three fish and a little castle.' }, rug: { n: 'Shag Rug', c: 'home', ic: '🟥', p: 80, d: 'Deep red. Deeply questionable.' },
    minibar: { n: 'Mini Bar', c: 'home', ic: '🍾', p: 260, d: 'A little bar with a light inside.' }, statue: { n: 'Golden Cumhead', c: 'home', ic: '🏆', p: 500, d: 'A gold statue of the man himself.' }, disco: { n: 'Disco Ball', c: 'home', ic: '🪩', p: 180, d: 'Turns slowly, throws spots.' }
  };
  var CATS = [['all', 'ALL'], ['food', 'FOOD & DRINK'], ['ing', 'COOKING'], ['dish', 'DISHES'], ['med', 'MEDS'], ['home', 'HOME']];
  var FXN = { quick: ['Quick', '🏃', '#4adfff'], regen: ['Regen', '💚', '#5aff6a'], tough: ['Tough', '🛡️', '#c8ccd4'], strong: ['Strong', '💪', '#ff6a3a'], loaded: ['Loaded', '💰', '#ffe36a'] };
  window.ITEMS222 = IT;
  function bag() { SV.bag = SV.bag || {}; return SV.bag; }
  function add(id, n) { var b = bag(); b[id] = (b[id] || 0) + (n || 1); }
  function take(id, n) { var b = bag(); b[id] = Math.max(0, (b[id] || 0) - (n || 1)); if (!b[id]) delete b[id]; }
  window.BAGADD222 = add;
  function fxText(fx) { if (!fx) return ''; var L = []; if (fx.hp) L.push('+' + fx.hp + ' health'); if (fx.over) L.push('health ' + fx.over + ' over the top'); Object.keys(FXN).forEach(function (k) { if (fx[k]) L.push(FXN[k][0] + ' for ' + Math.round(fx[k] / 60 * 10) / 10 + ' min'); }); if (fx.sober) L.push('sober'); return L.join(' · '); }
  /* ---- effects ---- */
  var BUFF = {}; window.BUFF222 = BUFF;
  function apply(fx, mul) { mul = mul || 1; if (fx.hp) P.hp = Math.min((SV.maxHp || 100) + (BUFF.over || 0), P.hp + fx.hp); if (fx.over) { BUFF.over = fx.over; P.hp = Math.max(P.hp, (SV.maxHp || 100) + fx.over); }
    Object.keys(FXN).forEach(function (k) { if (fx[k]) BUFF[k] = Math.max(BUFF[k] || 0, fx[k] * mul); }); if (fx.sober) { G.drunk = 0; G.high = 0; } }
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); if (!P || G.mode !== 'play') return; Object.keys(FXN).forEach(function (k) { if (BUFF[k] > 0) BUFF[k] = Math.max(0, BUFF[k] - dt); });
    if (BUFF.regen > 0 && P.hp > 0) P.hp = Math.min((SV.maxHp || 100) + (BUFF.over || 0), P.hp + dt * 1.2); if (BUFF.over && P.hp <= (SV.maxHp || 100)) BUFF.over = 0; };
  var rm = window.RUNMUL210; window.RUNMUL210 = function () { return (rm ? rm() : 1) * (BUFF.quick > 0 ? 1.3 : 1); };
  var hp0 = hurtPlayer; hurtPlayer = function (dmg, by) { if (BUFF.tough > 0) dmg *= 0.6; return hp0.call(this, dmg, by); };
  var hd0 = hurtPed; hurtPed = function (p, dmg, by) { if (by === P && BUFF.strong > 0 && WPN[P.wpn] && WPN[P.wpn].melee) { var a = Array.prototype.slice.call(arguments); a[1] = dmg * 2; return hd0.apply(this, a); } return hd0.apply(this, arguments); };
  var mo = money; money = function (n) { if (n > 0 && BUFF.loaded > 0) n = Math.round(n * 1.25); return mo.call(this, n); };
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); if (!P || G.mode !== 'play' || G.cut) return; var on = Object.keys(FXN).filter(function (k) { return BUFF[k] > 0; }); if (!on.length) return;
    var c = KIT.ctx, w = 40, x = KIT.W / 2 - on.length * (w + 3) / 2, y = 4; c.save(); c.textBaseline = 'middle';
    on.forEach(function (k, i) { var X = x + i * (w + 3), t = BUFF[k], s = Math.ceil(t), lbl = s >= 60 ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) : s + 's'; c.fillStyle = 'rgba(7,4,5,0.78)'; c.fillRect(X, y, w, 13); c.fillStyle = FXN[k][2]; c.fillRect(X, y + 12, w * Math.min(1, t / 300), 1);
      c.font = '8px sans-serif'; c.textAlign = 'left'; c.fillText(FXN[k][1], X + 2, y + 7); c.font = 'bold 6px "Archivo Narrow", sans-serif'; c.fillStyle = '#f1e7d0'; c.fillText(lbl, X + 14, y + 7); }); c.restore(); };
  /* ---- the screens (bag, fridge, cooking) share one overlay ---- */
  var CSS = document.createElement('style'); CSS.textContent = '#menu.ui222{background:transparent!important;backdrop-filter:none!important}#menu.ui222 .mbox{display:none}'
    + '#ui222{position:fixed;inset:0;z-index:62;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,rgba(40,6,12,.92),rgba(5,2,3,.96));font-family:"Archivo Narrow",sans-serif;color:#f1e7d0;user-select:none;touch-action:none}'
    + '#ui222 .wrap{width:min(980px,96vw);height:min(600px,92vh);display:grid;grid-template-rows:auto auto 1fr auto;gap:10px}'
    + '#ui222 h2{margin:0;font:400 34px "Pirata One",serif;letter-spacing:1px;display:flex;align-items:baseline;gap:14px}#ui222 h2 small{font:600 14px "Archivo Narrow",sans-serif;color:#a6968f;letter-spacing:2px}#ui222 h2 i{margin-left:auto;font-style:normal;color:#ffe36a;font-size:20px}'
    + '#ui222 .tabs{display:flex;gap:6px;flex-wrap:wrap}#ui222 .tab{padding:7px 14px;border-radius:20px;border:1px solid #4a1a1e;background:rgba(26,8,12,.8);font-weight:700;letter-spacing:1px;font-size:13px;cursor:pointer}#ui222 .tab.on{background:#c4121c;border-color:#ff5a62;box-shadow:0 0 14px rgba(196,18,28,.6)}'
    + '#ui222 .body{display:grid;grid-template-columns:1fr minmax(240px,34%);gap:14px;min-height:0}#ui222 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:9px;align-content:start;overflow-y:auto;padding:4px}'
    + '#ui222 .card{position:relative;aspect-ratio:1;border-radius:14px;background:linear-gradient(160deg,#2a0e14,#12060a);border:2px solid #3a1418;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:transform .12s,border-color .12s}'
    + '#ui222 .card b{font-size:40px;line-height:1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6))}#ui222 .card span{font-size:11px;margin-top:6px;text-align:center;padding:0 4px;color:#d8cfc8;line-height:1.1}#ui222 .card em{position:absolute;top:5px;right:7px;font-style:normal;font-weight:700;font-size:13px;color:#ffe36a}'
    + '#ui222 .card.on{border-color:#ff2630;transform:scale(1.05);box-shadow:0 0 18px rgba(255,38,48,.45)}#ui222 .card.dim{opacity:.4}'
    + '#ui222 .side{border-radius:16px;background:linear-gradient(180deg,rgba(32,10,14,.95),rgba(14,5,8,.95));border:1px solid #4a1a1e;padding:16px;display:flex;flex-direction:column;gap:8px;min-height:0;overflow-y:auto}'
    + '#ui222 .side .big{font-size:84px;text-align:center;line-height:1.1;filter:drop-shadow(0 6px 10px rgba(255,38,48,.3))}#ui222 .side h3{margin:0;font:400 26px "Pirata One",serif;text-align:center}#ui222 .side p{margin:0;color:#c8b8a8;font-size:14px;text-align:center}#ui222 .side .fx{color:#7aff6a;font-size:13px;text-align:center}'
    + '#ui222 .btns{display:flex;flex-direction:column;gap:6px;margin-top:auto}#ui222 .bt{padding:10px;border-radius:12px;border:2px solid #5a1a1e;background:#2a0c10;font-weight:700;letter-spacing:1px;text-align:center;cursor:pointer}#ui222 .bt.on{background:#c4121c;border-color:#ff6a70}#ui222 .bt.off{opacity:.35}'
    + '#ui222 .hint{color:#a6968f;font-size:12px;letter-spacing:1px;text-align:center}#ui222 .empty{color:#8a7a70;padding:30px;text-align:center;grid-column:1/-1}'
    + '#ui222 canvas{width:100%;height:100%;border-radius:16px;background:#0a0406}@media (max-width:640px){#ui222 .body{grid-template-columns:1fr}#ui222 .side{max-height:40vh}#ui222 .card b{font-size:30px}}';
  document.head.appendChild(CSS);
  var U = { on: 0, mode: '', tab: 0, sel: 0, btn: 0, focus: 'grid', pad: {}, el: null, raf: 0 };
  function el() { if (U.el) return U.el; var d = document.createElement('div'); d.id = 'ui222'; document.body.appendChild(d); U.el = d;
    d.addEventListener('pointerdown', function (e) { var t = e.target.closest('[data-k]'); if (!t) return; e.preventDefault(); e.stopPropagation(); var k = t.getAttribute('data-k'), v = +t.getAttribute('data-v');
      if (k === 'tab') { U.tab = v; U.sel = 0; U.btn = 0; draw(); } else if (k === 'card') { if (U.sel === v && U.focus === 'grid') { U.focus = 'btn'; U.btn = 0; } else { U.sel = v; U.focus = 'grid'; } draw(); } else if (k === 'btn') { U.btn = v; act(); } else if (k === 'close') close(); else if (U.mode === 'cook' && k === 'tap') cookA(true); });
    d.addEventListener('pointerup', function () { if (U.mode === 'cook') cookA(false); }); return d; }
  function open(mode, ctx) { U.on = 1; U.mode = mode; U.ctx = ctx || null; U.tab = 0; U.sel = 0; U.btn = 0; U.focus = 'grid'; KIT.menu({ cls: 'ui222', items: [] }); window.PGON200 = 1; el().style.display = 'flex'; draw(); cancelAnimationFrame(U.raf); U.last = 0; U.raf = requestAnimationFrame(loop); }
  function close() { U.on = 0; window.PGON200 = 0; if (U.el) U.el.style.display = 'none'; cancelAnimationFrame(U.raf); if (KIT.menuOpen()) KIT.closeMenu(); G.phone = 0; persist && persist(); }
  /* the list for the current screen */
  function fridge() { var k = U.ctx; SV.fridge = SV.fridge || {}; return SV.fridge[k] || (SV.fridge[k] = {}); }
  function list() { if (U.mode === 'fridge') { var src = U.tab === 0 ? fridge() : bag(); return Object.keys(src).filter(function (id) { return IT[id] && /food|ing|dish/.test(IT[id].c) && src[id] > 0; }).map(function (id) { return { id: id, n: src[id] }; }); }
    var c = CATS[U.tab][0], b = bag(); return Object.keys(b).filter(function (id) { return IT[id] && b[id] > 0 && (c === 'all' || IT[id].c === c); }).sort(function (a, z) { return CATS.findIndex(function (q) { return q[0] === IT[a].c; }) - CATS.findIndex(function (q) { return q[0] === IT[z].c; }) || IT[a].n.localeCompare(IT[z].n); }).map(function (id) { return { id: id, n: b[id] }; }); }
  function homeKey() { var I = G.interior; if (!I) return null; if (I.flat) return 'flat'; if (I.home) return 'h:' + I.home; if (I.id === 'motel212') return 'motel'; return null; }
  function buttons(it) { if (!it) return []; var t = IT[it.id], L = [];
    if (U.mode === 'fridge') { L.push({ t: U.tab === 0 ? 'TAKE OUT' : 'PUT IN THE FRIDGE', f: function () { var a = U.tab === 0 ? fridge() : bag(), b2 = U.tab === 0 ? bag() : fridge(); a[it.id]--; if (!a[it.id]) delete a[it.id]; b2[it.id] = (b2[it.id] || 0) + 1; sfx.play('blip'); } }); if (it.n > 1) L.push({ t: U.tab === 0 ? 'TAKE ALL OUT' : 'PUT ALL IN', f: function () { var a = U.tab === 0 ? fridge() : bag(), b2 = U.tab === 0 ? bag() : fridge(); b2[it.id] = (b2[it.id] || 0) + a[it.id]; delete a[it.id]; sfx.play('blip'); } }); return L; }
    if (t.fx) L.push({ t: t.c === 'food' ? (/🥤|⚡|🧋/.test(t.ic) ? 'DRINK' : 'EAT') : t.c === 'dish' ? 'EAT' : 'USE', f: function () { take(it.id); apply(t.fx, t.c === 'dish' ? [1, 0.7, 1, 1.4][(SV.cookQ && SV.cookQ[it.id]) || 2] : 1); sfx.play('blip'); toast(t.n + (fxText(t.fx) ? ': ' + fxText(t.fx) : '') + '.'); } });
    if (t.c === 'home') { var hk = homeKey(); L.push({ t: 'PLACE HERE', off: !hk, f: function () { if (!hk) { toast('Place it inside one of your homes.'); return; } place(it.id, hk); take(it.id); close(); } }); }
    L.push({ t: 'DROP ONE', f: function () { take(it.id); sfx.play('back'); } }); return L; }
  function draw() { var d = el(); if (U.mode === 'cook') { drawCookUI(); return; } var L = list(); U.sel = clamp(U.sel, 0, Math.max(0, L.length - 1)); var it = L[U.sel], t = it && IT[it.id], B = buttons(it); U.btn = clamp(U.btn, 0, Math.max(0, B.length - 1)); U.B = B;
    var tabs = U.mode === 'fridge' ? [['f', 'THE FRIDGE'], ['b', 'YOUR BAG']] : CATS;
    var h = '<div class="wrap"><h2>' + (U.mode === 'fridge' ? 'The Fridge' : 'Your Bag') + '<small>' + (U.mode === 'fridge' ? 'kept in this home' : Object.keys(bag()).length + ' kinds of thing') + '</small><i>$' + Math.floor(SV.money).toLocaleString('en-GB') + '</i><b class="bt" data-k="close" style="padding:6px 14px;margin-left:10px">✕</b></h2>'
      + '<div class="tabs">' + tabs.map(function (q, i) { return '<b class="tab' + (i === U.tab ? ' on' : '') + '" data-k="tab" data-v="' + i + '">' + q[1] + '</b>'; }).join('') + '</div>'
      + '<div class="body"><div class="grid">' + (L.length ? L.map(function (q, i) { var T = IT[q.id]; return '<div class="card' + (i === U.sel ? ' on' : '') + '" data-k="card" data-v="' + i + '"><em>×' + q.n + '</em><b>' + T.ic + '</b><span>' + T.n + '</span></div>'; }).join('') : '<div class="empty">' + (U.mode === 'fridge' ? (U.tab === 0 ? 'The fridge is empty. Put food and ingredients in from your bag.' : 'Nothing in your bag that goes in a fridge.') : 'Nothing here yet. Vending machines, Sperm World and the shops sell things that go in your bag.') + '</div>') + '</div>'
      + '<div class="side">' + (t ? '<div class="big">' + t.ic + '</div><h3>' + t.n + '</h3><p>' + (t.d || (t.c === 'ing' ? 'An ingredient. Cook with it at the cooker in one of your homes.' : '')) + '</p>' + (t.fx ? '<div class="fx">' + fxText(t.fx) + '</div>' : '') + (t.rec ? '<p style="font-size:12px">Made from ' + t.rec.map(function (r) { return IT[r].ic + ' ' + IT[r].n; }).join(', ') + '</p>' : '') + '<p>You have ' + it.n + '</p>'
        + '<div class="btns">' + B.map(function (b, i) { return '<b class="bt' + (U.focus === 'btn' && i === U.btn ? ' on' : '') + (b.off ? ' off' : '') + '" data-k="btn" data-v="' + i + '">' + b.t + '</b>'; }).join('') + '</div>' : '<p style="margin:auto">Pick something.</p>') + '</div></div>'
      + '<div class="hint">◀ ▶ ▲ ▼ CHOOSE   ·   A / ENTER ' + (U.focus === 'grid' ? 'SELECT' : 'DO IT') + '   ·   LB / RB  Q / E  TABS   ·   B / ESC ' + (U.focus === 'btn' ? 'BACK' : 'CLOSE') + '</div></div>';
    d.innerHTML = h; var on = d.querySelector('.card.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' }); }
  function act() { var b = U.B && U.B[U.btn]; if (!b || b.off) { if (b && b.off) b.f(); return; } b.f(); if (U.on) { U.focus = list().length ? U.focus : 'grid'; draw(); } }
  function cols() { var g = U.el && U.el.querySelector('.grid'), c = g && g.querySelector('.card'); if (!g || !c) return 4; return Math.max(1, Math.round(g.clientWidth / (c.offsetWidth + 9))); }
  function key(k) { if (!U.on) return; if (U.mode === 'cook') { cookKey(k); return; } var n = list().length;
    if (k === 'back') { if (U.focus === 'btn') { U.focus = 'grid'; draw(); } else close(); return; }
    if (k === 'tl' || k === 'tr') { var nt = (U.mode === 'fridge' ? 2 : CATS.length); U.tab = (U.tab + (k === 'tr' ? 1 : nt - 1)) % nt; U.sel = 0; U.focus = 'grid'; draw(); sfx.play('blip'); return; }
    if (U.focus === 'btn') { if (k === 'up') U.btn = Math.max(0, U.btn - 1); else if (k === 'down') U.btn = Math.min((U.B || []).length - 1, U.btn + 1); else if (k === 'a') { act(); return; } else if (k === 'left') U.focus = 'grid'; draw(); return; }
    var c = cols(); if (k === 'left') U.sel = Math.max(0, U.sel - 1); else if (k === 'right') { if (U.sel % c === c - 1 || U.sel === n - 1) { U.focus = 'btn'; U.btn = 0; } else U.sel = Math.min(n - 1, U.sel + 1); } else if (k === 'up') U.sel = Math.max(0, U.sel - c); else if (k === 'down') U.sel = Math.min(n - 1, U.sel + c); else if (k === 'a' && n) { U.focus = 'btn'; U.btn = 0; }
    draw(); }
  window.addEventListener('keydown', function (e) { if (!U.on) { if (e.code === 'KeyO' && window.G && G.mode === 'play' && P && !G.cut && !KIT.menuOpen() && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) { e.preventDefault(); open('bag'); } return; }
    if (document.activeElement && /INPUT/.test(document.activeElement.tagName)) return; var m = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Enter: 'a', Space: 'a', KeyZ: 'a', Escape: 'back', Backspace: 'back', KeyX: 'back', KeyO: 'back', KeyQ: 'tl', KeyE: 'tr' }[e.code];
    e.stopImmediatePropagation(); e.preventDefault(); if (m && !e.repeat) key(m); if (U.mode === 'cook' && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyZ')) COOK.hold = true; }, true);
  window.addEventListener('keyup', function (e) { if (!U.on) return; e.stopImmediatePropagation(); if (U.mode === 'cook' && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyZ')) COOK.hold = false; }, true);
  function loop(ts) { if (!U.on) return; var dt = U.last ? Math.min(0.05, (ts - U.last) / 1000) : 0; U.last = ts; var gp = []; try { gp = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) {} var any = {};
    for (var i = 0; i < gp.length; i++) { var p = gp[i]; if (!p) continue; var ax = p.axes[0] || 0, ay = p.axes[1] || 0, B = function (n) { return p.buttons[n] && p.buttons[n].pressed; }; if (ax < -0.6 || B(14)) any.left = 1; if (ax > 0.6 || B(15)) any.right = 1; if (ay < -0.6 || B(12)) any.up = 1; if (ay > 0.6 || B(13)) any.down = 1; if (B(0)) any.a = 1; if (B(1)) any.back = 1; if (B(4)) any.tl = 1; if (B(5)) any.tr = 1; }
    ['left', 'right', 'up', 'down', 'a', 'back', 'tl', 'tr'].forEach(function (k) { if (any[k] && !U.pad[k]) key(k); U.pad[k] = any[k]; }); if (U.mode === 'cook') { COOK.padHold = !!any.a; cookStep(dt); }
    if (U.on && !KIT.menuOpen()) KIT.menu({ cls: 'ui222', items: [] }); U.raf = requestAnimationFrame(loop); }
  window.BAG222 = function () { open('bag'); };
  /* ---- placing things in your home ---- */
  var DM = {}; function decoMesh(id) { if (DM[id]) return DM[id]; var m = new R3.Mesh(), g = new R3.Mesh();
    if (id === 'plant') { tub(m, [0, 0, 0], [0, 0.45, 0], 0.22, 0.28, '#8a4a2a', 10, { cap: 1 }); for (var k = 0; k < 8; k++) { var a = k * 0.8; tub(m, [0, 0.45, 0], [Math.cos(a) * 0.35, 1.0 + (k % 3) * 0.15, Math.sin(a) * 0.35], 0.03, 0.01, '#2e6a26', 4); ell(m, Math.cos(a) * 0.38, 1.02 + (k % 3) * 0.15, Math.sin(a) * 0.38, 0.12, 0.05, 0.08, '#3a8a2a', 6, 3); } }
    else if (id === 'lava') { tub(m, [0, 0, 0], [0, 0.18, 0], 0.12, 0.08, '#c8a040', 10, { cap0: 1 }); tub(g, [0, 0.18, 0], [0, 0.62, 0], 0.08, 0.06, '#ff3a20', 10); tub(m, [0, 0.62, 0], [0, 0.72, 0], 0.06, 0.03, '#c8a040', 10, { cap: 1 }); }
    else if (id === 'neon') { boxC(m, -0.5, 0, -0.1, 0.5, 0.06, 0.1, '#12040a'); tub(m, [0, 0.06, 0], [0, 0.4, 0], 0.02, 0.02, '#8a8a90', 4); ell(g, 0, 0.85, 0, 0.36, 0.44, 0.04, '#ff2630', 12, 6); ell(m, 0, 0.85, -0.03, 0.3, 0.38, 0.02, '#12040a', 12, 6); ell(g, -0.12, 0.92, 0.03, 0.06, 0.07, 0.01, '#ffe0e4', 6, 3); ell(g, 0.12, 0.92, 0.03, 0.06, 0.07, 0.01, '#ffe0e4', 6, 3); }
    else if (id === 'chair') { boxC(m, -0.32, 0.42, -0.3, 0.32, 0.55, 0.3, '#12040a'); boxC(m, -0.3, 0.55, -0.32, 0.3, 1.35, -0.2, '#12040a'); boxC(m, -0.18, 0.75, -0.205, 0.18, 1.15, -0.2, '#c4121c'); tub(m, [0, 0.1, 0], [0, 0.42, 0], 0.04, 0.04, '#5a5a62', 6); for (var k2 = 0; k2 < 5; k2++) { var a2 = k2 * 1.256; tub(m, [0, 0.08, 0], [Math.cos(a2) * 0.32, 0.03, Math.sin(a2) * 0.32], 0.025, 0.025, '#2a2a2e', 4); } }
    else if (id === 'tank') { boxC(m, -0.6, 0, -0.25, 0.6, 0.7, 0.25, '#2a1a10'); boxC(g, -0.58, 0.7, -0.23, 0.58, 1.25, 0.23, '#2a6aaa'); boxC(m, -0.6, 1.25, -0.25, 0.6, 1.3, 0.25, '#12040a'); [[-0.2, 0.95, '#ff7a20'], [0.2, 1.05, '#ffe36a'], [0.05, 0.85, '#ff3aa0']].forEach(function (f) { ell(m, f[0], f[1], 0.05, 0.06, 0.04, 0.02, f[2], 6, 3); }); }
    else if (id === 'rug') { m.quad([-1.2, 0.02, -0.8], [-1.2, 0.02, 0.8], [1.2, 0.02, 0.8], [1.2, 0.02, -0.8], UV1, TL('velvet'), [0.62, 0.08, 0.1], [0, 1, 0]); }
    else if (id === 'minibar') { boxC(m, -0.6, 0, -0.3, 0.6, 1.05, 0.3, '#3a1a10'); boxC(m, -0.62, 1.05, -0.32, 0.62, 1.1, 0.32, '#c8a040'); boxC(g, -0.55, 0.1, 0.301, 0.55, 0.9, 0.31, '#ffb030'); for (var b2 = 0; b2 < 4; b2++) tub(m, [-0.4 + b2 * 0.26, 1.1, 0], [-0.4 + b2 * 0.26, 1.4, 0], 0.04, 0.03, ['#3a6a2a', '#8a3a1a', '#2a2a5a', '#c8a040'][b2], 6, { cap: 1 }); }
    else if (id === 'statue') { boxC(m, -0.3, 0, -0.3, 0.3, 0.5, 0.3, '#12040a'); ell(m, 0, 1.0, 0, 0.3, 0.4, 0.3, '#d8b040', 12, 8); tub(m, [0, 1.35, 0], [0.08, 1.55, 0.02], 0.08, 0.01, '#d8b040', 8, { cap: 1 }); tub(m, [0, 0.5, 0], [0, 0.65, 0], 0.16, 0.2, '#d8b040', 10); }
    else if (id === 'disco') { tub(m, [0, 2.6, 0], [0, 3.4, 0], 0.01, 0.01, '#8a8a90', 3); ell(g, 0, 2.4, 0, 0.25, 0.25, 0.25, '#e8ecf8', 10, 8); }
    return (DM[id] = { m: m.upload(), g: g.upload() }); }
  function decos(hk) { SV.decor = SV.decor || {}; return SV.decor[hk] || (SV.decor[hk] = []); }
  function place(id, hk) { var a = P.a, x = P.x + Math.sin(a) * 1.2, z = P.z + Math.cos(a) * 1.2; decos(hk).push({ id: id, x: +x.toFixed(2), z: +z.toFixed(2), a: +(a + Math.PI).toFixed(2) }); toast(IT[id].n + ' placed. Walk up to it to pick it up again.'); refreshUses(); persist(); }
  function refreshUses() { var hk = homeKey(); if (!hk || !G.indoorUses) return; G.indoorUses = G.indoorUses.filter(function (u) { return !u.deco222; }); decos(hk).forEach(function (q, i) { G.indoorUses.push({ deco222: 1, x: q.x, z: q.z, r: 1.0, label: 'PICK UP THE ' + IT[q.id].n.toUpperCase(), fn: function () { decos(hk).splice(decos(hk).indexOf(q), 1); add(q.id); toast(IT[q.id].n + ' back in your bag.'); refreshUses(); persist(); } }); }); }
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var hk = homeKey(); if (!hk || !SV.decor || !SV.decor[hk]) return; SV.decor[hk].forEach(function (q) { var M = decoMesh(q.id), y = 0, spin = q.id === 'disco' ? G.t * 0.6 : q.a; R3.draw(M.m, ATT, { m: MD(q.x, y, q.z, spin, 0, 0) }); R3.draw(M.g, ATT, { m: MD(q.x, y, q.z, spin, 0, 0), lit: false, tint: q.id === 'lava' ? [1, 0.7 + 0.3 * Math.sin(G.t * 1.3), 0.6] : [1, 1, 1] }); }); };
  /* ---- kitchens: the fridge and the cooker ---- */
  var es = enterShop; enterShop = function (id, homeId, special) { var r = es.apply(this, arguments); var I = G.interior; if (!I || !I.RM || !G.indoorUses) return r; var hk = homeKey(); if (!hk) return r; var RM = I.RM, w = RM.w, d = RM.d, fr = null, ck = null;
    if (I.flat) { fr = { x: w - 1.2, z: 1.5 }; ck = { x: w - 1.2, z: 3.1 }; } else if (I.home) { var kx0 = w - 7.2; fr = { x: w - 0.75, z: d - 1.8 }; ck = { x: kx0 + 2.6, z: d - 1.6 }; } else if (I.id === 'motel212') { fr = { x: 1.2, z: d - 1.5 }; }
    G.indoorUses = G.indoorUses.filter(function (u) { return u.label !== 'RAID THE FRIDGE'; });
    if (fr) G.indoorUses.push({ x: fr.x, z: fr.z, r: 1.2, label: 'OPEN THE FRIDGE', fn: function () { open('fridge', hk); } });
    if (ck) G.indoorUses.push({ x: ck.x, z: ck.z, r: 1.2, label: 'COOK SOMETHING', fn: function () { open('cook', hk); COOK.st = 'pick'; COOK.sel = 0; draw(); } });
    refreshUses(); return r; };
  /* ---- cooking ---- */
  var RECIPES = ['toastie', 'burger', 'chilli2', 'pie', 'noodle2', 'brekkie', 'jamba', 'custard'];
  var COOK = { st: 'pick', sel: 0, hold: false, padHold: false, t: 0, score: [], phase: 0 };
  function haveIng(id) { var f = (SV.fridge && SV.fridge[U.ctx]) || {}; return (f[id] || 0) + (bag()[id] || 0); }
  function useIng(id) { var f = fridge(); if (f[id]) { f[id]--; if (!f[id]) delete f[id]; } else take(id); }
  function canCook(r) { return IT[r].rec.every(function (q) { return haveIng(q) > 0; }); }
  function drawCookUI() { var d = el(); if (!d.querySelector('canvas')) { d.innerHTML = '<div class="wrap"><h2>The Kitchen<small>cook a dish</small><b class="bt" data-k="close" style="padding:6px 14px;margin-left:auto">✕</b></h2><div></div><div data-k="tap" style="min-height:0"><canvas id="ck222" width="960" height="520"></canvas></div><div class="hint" id="ck222h"></div></div>'; } paintCook(); }
  function cookKey(k) { if (COOK.st === 'pick') { if (k === 'up') COOK.sel = (COOK.sel + RECIPES.length - 1) % RECIPES.length; else if (k === 'down') COOK.sel = (COOK.sel + 1) % RECIPES.length; else if (k === 'left' || k === 'right') COOK.sel = (COOK.sel + (k === 'right' ? 4 : RECIPES.length - 4)) % RECIPES.length; else if (k === 'a') startCook(); else if (k === 'back') close(); sfx.play('blip'); paintCook(); return; }
    if (COOK.st === 'done') { if (k === 'a' || k === 'back') { COOK.st = 'pick'; paintCook(); } return; } if (k === 'back') { if (confirm0()) return; } if (k === 'a') cookA(true); }
  function confirm0() { return false; }
  function startCook() { var r = RECIPES[COOK.sel]; if (!canCook(r)) { toast('You need ' + IT[r].rec.filter(function (q) { return haveIng(q) <= 0; }).map(function (q) { return IT[q].n; }).join(', ') + '. Cumsbury\'s at Sperm World sells them.'); return; }
    IT[r].rec.forEach(useIng); COOK.r = r; COOK.st = 'chop'; COOK.t = 0; COOK.score = []; COOK.chops = 0; COOK.knife = 0; COOK.dir = 1; COOK.heat = 0.2; COOK.inZone = 0; COOK.fry = 0; COOK.ring = 1; sfx.play('select'); }
  function cookA(down) { if (!U.on || U.mode !== 'cook') return; if (!down) { COOK.hold = false; return; } if (COOK.st === 'pick' || COOK.st === 'done') { cookKey('a'); return; }
    if (COOK.st === 'chop') { var z = COOK.zone, d = Math.abs(COOK.knife - z); COOK.score.push(d < 0.05 ? 1 : d < 0.12 ? 0.7 : d < 0.2 ? 0.35 : 0); COOK.chops++; tone(d < 0.12 ? 880 : 300, 0.06); COOK.flash = 0.15; if (COOK.chops >= 4) { COOK.st = 'fry'; COOK.t = 0; } else newZone(); }
    else if (COOK.st === 'fry') COOK.hold = true;
    else if (COOK.st === 'plate') { var e = Math.abs(COOK.ring - 0.32); COOK.score.push(e < 0.04 ? 1 : e < 0.1 ? 0.7 : e < 0.2 ? 0.35 : 0); finish(); } }
  function newZone() { COOK.zone = 0.15 + Math.random() * 0.7; }
  function cookStep(dt) { var hold = COOK.hold || COOK.padHold; if (COOK.st === 'chop') { if (COOK.zone === undefined || COOK.chops === 0 && COOK.t === 0) newZone(); COOK.t += dt; COOK.knife += COOK.dir * dt * (1.1 + COOK.chops * 0.25); if (COOK.knife > 1) { COOK.knife = 1; COOK.dir = -1; } if (COOK.knife < 0) { COOK.knife = 0; COOK.dir = 1; } }
    else if (COOK.st === 'fry') { COOK.t += dt; COOK.heat = clamp(COOK.heat + (hold ? 0.75 : -0.6) * dt + Math.sin(COOK.t * 5) * 0.12 * dt, 0, 1); var lo = 0.45 + Math.sin(COOK.t * 0.9) * 0.12, hi = lo + 0.22; COOK.band = [lo, hi]; if (COOK.heat > lo && COOK.heat < hi) COOK.inZone += dt; if (COOK.t >= 6) { COOK.score.push(COOK.inZone / 6 > 0.75 ? 1 : COOK.inZone / 6 > 0.5 ? 0.7 : COOK.inZone / 6 > 0.25 ? 0.35 : 0); COOK.st = 'plate'; COOK.ring = 1; tone(660, 0.1); } if (Math.floor(COOK.t * 8) !== Math.floor((COOK.t - dt) * 8) && hold) tone(140 + Math.random() * 60, 0.04, 'sawtooth', 0.02); }
    else if (COOK.st === 'plate') { COOK.ring -= dt * 0.55; if (COOK.ring < 0.05) { COOK.score.push(0); finish(); } }
    if (COOK.flash > 0) COOK.flash -= dt; paintCook(); }
  function finish() { var q = COOK.score.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, COOK.score.length), stars = q > 0.8 ? 3 : q > 0.45 ? 2 : 1; COOK.stars = stars; COOK.st = 'done'; var id = COOK.r; add(id); SV.cookQ = SV.cookQ || {}; SV.cookQ[id] = Math.max(SV.cookQ[id] || 0, stars);
    COOK.mul = [0, 0.7, 1, 1.4][stars]; COOK.boost = COOK.boost || {}; COOK.boost[id] = COOK.mul; tone(523, 0.12, 'triangle', 0.08); setTimeout(function () { tone(784, 0.18, 'triangle', 0.08); }, 120); if (stars === 3) setTimeout(function () { tone(1047, 0.25, 'triangle', 0.08); }, 260); persist(); }
  var AC = null; function tone(f, d, type, v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'square'; o.frequency.value = f; g.gain.setValueAtTime((v || 0.05) * (sfx.muted ? 0 : 1), t); g.gain.exponentialRampToValueAtTime(0.0005, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
  function paintCook() { var cv = document.getElementById('ck222'); if (!cv) return; var c = cv.getContext('2d'), W = cv.width, H = cv.height, h = document.getElementById('ck222h'); c.clearRect(0, 0, W, H); var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1e0a0e'); bg.addColorStop(1, '#0a0406'); c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textBaseline = 'middle';
    if (COOK.st === 'pick') { if (h) h.textContent = '▲ ▼ ◀ ▶ CHOOSE   ·   A / ENTER COOK   ·   B / ESC CLOSE';
      RECIPES.forEach(function (r, i) { var col = i % 2, row = Math.floor(i / 2), x = 24 + col * 312, y = 22 + row * 122, on = i === COOK.sel, ok = canCook(r); c.fillStyle = on ? '#3a0c14' : '#1a0a0e'; c.strokeStyle = on ? '#ff2630' : '#3a1418'; c.lineWidth = on ? 3 : 1.5; rr(c, x, y, 296, 110, 14); c.fill(); c.stroke();
        c.font = '54px sans-serif'; c.textAlign = 'center'; c.globalAlpha = ok ? 1 : 0.45; c.fillText(IT[r].ic, x + 52, y + 55); c.globalAlpha = 1; c.textAlign = 'left'; c.font = '26px "Pirata One", serif'; c.fillStyle = '#f1e7d0'; c.fillText(IT[r].n, x + 98, y + 28);
        c.font = '22px sans-serif'; IT[r].rec.forEach(function (q, k) { c.globalAlpha = haveIng(q) > 0 ? 1 : 0.3; c.fillText(IT[q].ic, x + 98 + k * 34, y + 62); }); c.globalAlpha = 1; c.font = '600 13px "Archivo Narrow", sans-serif'; c.fillStyle = ok ? '#7aff6a' : '#a6968f'; c.fillText(ok ? 'READY TO COOK' : 'MISSING: ' + IT[r].rec.filter(function (q) { return haveIng(q) <= 0; }).map(function (q) { return IT[q].n; }).join(', '), x + 98, y + 92);
        var st = SV.cookQ && SV.cookQ[r]; if (st) { c.fillStyle = '#ffe36a'; c.textAlign = 'right'; c.font = '18px sans-serif'; c.fillText('★★★'.slice(0, st), x + 284, y + 24); } });
      var r0 = RECIPES[COOK.sel]; c.textAlign = 'left'; c.fillStyle = '#f1e7d0'; c.font = '600 15px "Archivo Narrow", sans-serif'; c.fillText(IT[r0].d + '  ' + fxText(IT[r0].fx), 648, 40, 300);
      c.font = '120px sans-serif'; c.textAlign = 'center'; c.fillText(IT[r0].ic, 800, 220); c.font = '30px "Pirata One", serif'; c.fillText(IT[r0].n, 800, 330); c.font = '600 14px "Archivo Narrow", sans-serif'; c.fillStyle = '#c8b8a8'; wrap(c, fxText(IT[r0].fx), 800, 370, 290, 20); return; }
    var r = COOK.r; c.textAlign = 'center'; c.font = '28px "Pirata One", serif'; c.fillStyle = '#f1e7d0'; c.fillText(IT[r].n, W / 2, 34); var steps = ['CHOP', 'FRY', 'PLATE']; steps.forEach(function (s, i) { var cur = ['chop', 'fry', 'plate'].indexOf(COOK.st), x = W / 2 - 160 + i * 160; c.fillStyle = i < cur || COOK.st === 'done' ? '#5aff6a' : i === cur ? '#ffe36a' : '#5a4a48'; c.font = 'bold 16px "Archivo Narrow", sans-serif'; c.fillText((i + 1) + '. ' + s, x, 70); });
    if (COOK.st === 'chop') { if (h) h.textContent = 'PRESS A (SPACE, TAP) AS THE KNIFE PASSES THE GREEN   ·   CHOP ' + (COOK.chops + 1) + ' OF 4'; var bx = 120, bw = W - 240, by = 300; c.fillStyle = '#2a1a14'; rr(c, bx - 20, by - 70, bw + 40, 150, 16); c.fill(); c.fillStyle = '#d8b080'; rr(c, bx, by - 40, bw, 80, 10); c.fill(); for (var g = 0; g < 14; g++) { c.fillStyle = 'rgba(120,80,40,.25)'; c.fillRect(bx + g * bw / 14, by - 40, 2, 80); }
      c.font = '56px sans-serif'; IT[r].rec.forEach(function (q, k) { c.fillText(IT[q].ic, bx + 80 + k * (bw - 160) / Math.max(1, IT[r].rec.length - 1), by - 120); });
      var zx = bx + COOK.zone * bw; c.fillStyle = 'rgba(90,255,106,.35)'; c.fillRect(zx - bw * 0.05, by - 44, bw * 0.1, 88); c.fillStyle = 'rgba(255,227,106,.2)'; c.fillRect(zx - bw * 0.12, by - 44, bw * 0.24, 88);
      var kx = bx + COOK.knife * bw; c.save(); c.translate(kx, by - 10); c.rotate(-0.15); c.fillStyle = '#d8dce4'; c.beginPath(); c.moveTo(-8, -110); c.lineTo(10, -110); c.lineTo(8, 30); c.lineTo(-12, 0); c.closePath(); c.fill(); c.fillStyle = '#2a1410'; c.fillRect(-9, -170, 18, 62); c.restore();
      if (COOK.flash > 0) { c.fillStyle = 'rgba(255,255,255,' + COOK.flash * 2 + ')'; c.fillRect(0, 0, W, H); } }
    else if (COOK.st === 'fry') { if (h) h.textContent = 'HOLD A (SPACE, HOLD A TAP) TO TURN THE HEAT UP, LET GO TO TURN IT DOWN   ·   KEEP IT IN THE GREEN   ·   ' + Math.max(0, Math.ceil(6 - COOK.t)) + 's';
      c.fillStyle = '#2a2a30'; c.beginPath(); c.ellipse(W / 2 - 80, 300, 170, 70, 0, 0, 6.283); c.fill(); c.fillStyle = '#16161a'; c.beginPath(); c.ellipse(W / 2 - 80, 292, 150, 56, 0, 0, 6.283); c.fill(); c.fillStyle = '#2a2a30'; c.fillRect(W / 2 + 80, 286, 160, 18);
      c.font = '40px sans-serif'; IT[r].rec.forEach(function (q, k) { c.fillText(IT[q].ic, W / 2 - 160 + k * 55, 290 + Math.sin(COOK.t * 9 + k) * 6 * COOK.heat); });
      for (var f = 0; f < 10; f++) { var fx = W / 2 - 200 + f * 26, fh = 20 + COOK.heat * 60 * (0.7 + 0.3 * Math.sin(COOK.t * 20 + f)); var gr = c.createLinearGradient(0, 380, 0, 380 - fh); gr.addColorStop(0, '#ff6a10'); gr.addColorStop(1, 'rgba(255,40,20,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(fx - 10, 384); c.quadraticCurveTo(fx, 384 - fh * 1.2, fx + 10, 384); c.fill(); }
      var gx = W - 130, gy0 = 120, gh = 320; c.fillStyle = '#1a1014'; rr(c, gx - 22, gy0 - 10, 44, gh + 20, 12); c.fill(); var b0 = COOK.band || [0.45, 0.67]; c.fillStyle = 'rgba(90,255,106,.45)'; c.fillRect(gx - 16, gy0 + gh * (1 - b0[1]), 32, gh * (b0[1] - b0[0])); var hy = gy0 + gh * (1 - COOK.heat), inb = COOK.heat > b0[0] && COOK.heat < b0[1]; c.fillStyle = inb ? '#5aff6a' : '#ff2630'; c.fillRect(gx - 22, hy - 4, 44, 8);
      c.fillStyle = '#f1e7d0'; c.font = 'bold 14px "Archivo Narrow", sans-serif'; c.fillText('HEAT', gx, gy0 - 24); c.fillStyle = '#ffe36a'; c.fillRect(120, H - 40, (W - 240) * Math.min(1, COOK.t / 6), 6); }
    else if (COOK.st === 'plate') { if (h) h.textContent = 'PRESS A (SPACE, TAP) WHEN THE RING MEETS THE PLATE'; var R = 120; c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(W / 2, 300, R, 0, 6.283); c.fill(); c.strokeStyle = '#d8d0c0'; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, 300, R * 0.8, 0, 6.283); c.stroke(); c.font = '110px sans-serif'; c.fillText(IT[r].ic, W / 2, 304);
      c.strokeStyle = '#ffe36a'; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, 300, R * COOK.ring / 0.32, 0, 6.283); c.stroke(); }
    else if (COOK.st === 'done') { if (h) h.textContent = 'A / ENTER  COOK SOMETHING ELSE   ·   B / ESC CLOSE'; c.font = '140px sans-serif'; c.fillText(IT[r].ic, W / 2, 250); c.font = '64px sans-serif'; c.fillStyle = '#ffe36a'; c.fillText('★★★'.slice(0, COOK.stars) + '☆☆☆'.slice(0, 3 - COOK.stars), W / 2, 380);
      c.font = '30px "Pirata One", serif'; c.fillStyle = '#f1e7d0'; c.fillText([null, 'Edible.', 'Tasty!', 'Perfect!'][COOK.stars] + ' It\'s in your bag.', W / 2, 450); c.font = '600 15px "Archivo Narrow", sans-serif'; c.fillStyle = '#7aff6a'; c.fillText('Effects last ' + Math.round(COOK.mul * 100) + '% as long.', W / 2, 486); } }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function wrap(c, s, x, y, w, lh) { var words = String(s).split(' '), line = ''; words.forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (c.measureText(t).width > w && line) { c.fillText(line, x, y); y += lh; line = wd; } else line = t; }); if (line) c.fillText(line, x, y); }
  /* cooked dishes keep how well they were cooked: eating one uses the best you have made */
  var ap0 = apply; apply = function (fx, mul) { return ap0(fx, mul); };
  /* ---- buying ---- */
  function buyBag(id, n) { n = n || 1; var t = IT[id], p = t.p * n; KIT.confirm({ title: t.ic + ' ' + t.n + (n > 1 ? ' ×' + n : ''), sub: (t.d || '') + (t.fx ? ' ' + fxText(t.fx) + '.' : '') + ' Goes in your bag.', price: p, have: Math.floor(SV.money), unit: '$', yes: function () { if (SV.money < p) { toast('Not enough money.'); KIT.closeMenu(); return; } money(-p); add(id, n); sfx.play('coin'); toast(t.n + (n > 1 ? ' ×' + n : '') + ' in your bag (O, or the bag on your phone).'); persist(); KIT.closeMenu(); }, no: KIT.closeMenu }); }
  window.BUYBAG222 = buyBag;
  /* vending machines */
  function vendMenu() { KIT.menu({ title: 'Vending Machine', sub: 'Pick something. It goes in your bag.', items: ['cola', 'spuzz', 'cumpa', 'crisps', 'choc'].map(function (id) { var t = IT[id]; return { label: t.ic + '  ' + t.n + '  ·  $' + t.p, sub: fxText(t.fx), dis: SV.money < t.p, fn: function () { if (SV.money < t.p) return; money(-t.p); add(id); sfx.play('coin'); toast('Clunk. ' + t.n + ' in your bag.'); persist(); vendMenu(); } }; }).concat([{ label: 'OPEN YOUR BAG', fn: function () { KIT.closeMenu(); open('bag'); } }, { label: 'BACK', back: true, fn: KIT.closeMenu }]) }); }
  var sf2 = stepFun; stepFun = function (dt) { sf2.apply(this, arguments); var L = G.uses; if (!L || L.v222 === L.length) return; L.v222 = L.length; L.forEach(function (u) { if (u.vend207 && !u.v222) { u.v222 = 1; u.label = 'USE THE VENDING MACHINE'; u.fn = vendMenu; } }); };
  /* Sperm World's new shops */
  if (window.MALLSHOPS) {
    function lineB(id, n) { var t = IT[id]; n = n || 1; return [t.ic + ' ' + t.n + (n > 1 ? ' ×' + n : ''), t.p * n, function () { add(id, n); toast(t.n + ' in your bag.'); }]; }
    MALLSHOPS.push({ n: "CUMSBURY'S", c: '#ff8a20', items: ['bread', 'eggs', 'mince', 'cheese', 'cream', 'chilli', 'noodles', 'rice', 'chicken', 'veg', 'butter', 'flour', 'sugar'].map(function (id) { return lineB(id); }).concat([['A weekly shop (two of everything)', 70, function () { ['bread', 'eggs', 'mince', 'cheese', 'cream', 'chilli', 'noodles', 'rice', 'chicken', 'veg', 'butter', 'flour', 'sugar'].forEach(function (id) { add(id, 2); }); toast('Two of everything, in your bag.'); }]]) });
    MALLSHOPS.push({ n: 'LOADEA', c: '#ffe36a', items: ['plant', 'lava', 'rug', 'disco', 'neon', 'chair', 'minibar', 'tank', 'statue'].map(function (id) { return lineB(id); }) });
    MALLSHOPS.push({ n: 'BOOTS & BALLS', c: '#4adfff', items: ['bandage', 'pills', 'hang', 'vits'].map(function (id) { return lineB(id); }).concat([lineB('pills', 3)]) });
    MALLSHOPS.push({ n: 'THE SNACK SHACK', c: '#ff7ab0', items: ['cola', 'spuzz', 'cumpa', 'crisps', 'choc', 'donut'].map(function (id) { return lineB(id); }).concat([lineB('spuzz', 4)]) });
    MALLSHOPS.push({ n: 'THE SPERM BANK', c: '#7aff6a', items: [['Open your account (free)', 0, function () { setTimeout(function () { if (typeof bankMenu198 === 'function') bankMenu198('bank'); }, 60); }]] });
    MALLSHOPS.push({ n: 'TRIM & TUG', c: '#c48aff', items: [['A fresh cut (Loaded: +25% cash for 10 minutes)', 25, function () { BUFF.loaded = Math.max(BUFF.loaded || 0, 600); toast('Looking sharp. Everything you earn is up a quarter for ten minutes.'); }], ['The full works (Loaded for 25 minutes)', 60, function () { BUFF.loaded = Math.max(BUFF.loaded || 0, 1500); toast('Shave, cut and a hot towel. Loaded for twenty-five minutes.'); }]] });
    MALLSHOPS.forEach(function (S, i) { if (!HIPAINT['sg_ms' + i]) HIPAINT['sg_ms' + i] = parkSign(S.n, '#12040a', S.c); });
    var don = MALLSHOPS[0] && MALLSHOPS[0].items && MALLSHOPS[0].items[0]; if (don) MALLSHOPS[0].items.push(lineB('donut', 6));
  }
  /* the phone: a BAG app; the top bar: a bag button */
  PIC2.bag222 = ['#c4121c', '#4a0a10', '<path d="M14 22 h32 l-3 30 h-26z" fill="#f1e7d0"/><path d="M22 22 v-4 a8 8 0 0 1 16 0 v4" stroke="#f1e7d0" stroke-width="3" fill="none"/><circle cx="30" cy="36" r="5" fill="#c4121c"/>'];
  var km = KIT.menu; KIT.menu = function (o) { if (o && /(^| )phone( |$)/.test(o.cls || '') && /home/.test(o.cls || '') && o.items && !o.bag222) { o.bag222 = 1; o.items.splice(1, 0, { label: picon2('bag222') + 'Bag', cls: 'app', fn: function () { G.phone = 0; KIT.closeMenu(); open('bag'); } }); } return km.apply(this, arguments); };
  (function addBtn() { var top = document.getElementById('top'); if (!top || document.getElementById('bagBtn')) { if (!top) setTimeout(addBtn, 500); return; } var b = document.createElement('button'); b.id = 'bagBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Bag'); b.className = (document.getElementById('fpBtn') || {}).className || '';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 8 h14 l-1.4 12 h-11.2z" fill="none" stroke="#f1e7d0" stroke-width="1.8"/><path d="M9 8 v-1.5 a3 3 0 0 1 6 0 v1.5" stroke="#f1e7d0" stroke-width="1.8" fill="none"/><circle cx="12" cy="13.5" r="2" fill="#c4121c"/></svg>';
    b.addEventListener('click', function () { if (G.mode === 'play' && P && !G.cut) open('bag'); }); var ph = document.getElementById('fpBtn') || document.getElementById('phoneBtn'); top.insertBefore(b, ph ? ph.nextSibling : top.firstChild); })();
  window.UI222 = U; window.COOK222 = COOK;
})();
/* ---- update 222 (his ask: "during online mode only i think the clock ingame should mirror your PC clock so when its night
   time in real life its night time in the game"): online, the game's clock is your computer's clock. ---- */
(function () { var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); if (window.ONL && ONL.on && window.G && G.mode === 'play') { var d = new Date(); G.time = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; } }; })();
/* ---- update 222: Sperm World inside: twice as long, sixteen shops (the six new ones above), and down the middle an info
   desk with the store map, two sweet carts, benches and planters in pairs, a red runner of tiles down the centre,
   banners hanging from the roof in each shop's colour, and a second fountain at the far end by the food court ---- */
(function () { var rm = roomMesh; roomMesh = function (id) { var RM = rm.apply(this, arguments), R0 = ROOMS[id]; if (!R0 || R0.place !== 'mall' || RM.mall222) return RM; RM.mall222 = 1; var m = new R3.Mesh(), g = new R3.Mesh(), w = RM.w, d = RM.d, cx = w / 2, h = R0.h || 11;
    for (var z = 3; z < d - 20; z += 2) m.quad([cx - 1.2, 0.012, z], [cx - 1.2, 0.012, z + 1.9], [cx + 1.2, 0.012, z + 1.9], [cx + 1.2, 0.012, z], UV1, TL('white'), [0.42, 0.06, 0.09], [0, 1, 0]); // the runner
    // the info desk with the store map
    var iz = 12; boxC(m, cx - 2.2, 0, iz - 0.9, cx + 2.2, 1.1, iz + 0.9, '#12040a'); boxC(g, cx - 2.2, 1.08, iz - 0.92, cx + 2.2, 1.14, iz + 0.92, '#ff7ab0'); boxC(m, cx - 0.12, 1.1, iz - 0.1, cx + 0.12, 3.4, iz + 0.1, '#2a2a2e'); boxC(m, cx - 1.6, 2.2, iz - 0.12, cx + 1.6, 3.6, iz - 0.1, '#12040a');
    MALLSHOPS.forEach(function (S, k) { var col = k % 2, row = Math.floor(k / 2), x = cx - 1.45 + col * 1.5, y = 3.45 - row * 0.16; boxC(g, x, y - 0.12, iz - 0.13, x + 1.35, y, iz - 0.125, S.c); }); RM.boxes.push([cx - 2.2, iz - 0.9, cx + 2.2, iz + 0.9]);
    // sweet carts
    [[cx - 6, 52, '#ff7ab0'], [cx + 6, 62, '#4adfff']].forEach(function (q) { boxC(m, q[0] - 1.1, 0.3, q[1] - 0.6, q[0] + 1.1, 1.05, q[1] + 0.6, q[2]); [-0.8, 0.8].forEach(function (o) { tub(m, [q[0] + o, 0.3, q[1] - 0.65], [q[0] + o, 0.3, q[1] - 0.66], 0.3, 0.3, '#2a2a2e', 12, { cap: 1 }); }); [-1, 1].forEach(function (o) { tub(m, [q[0] + o, 1.05, q[1]], [q[0] + o, 2.3, q[1]], 0.03, 0.03, '#c8c8d0', 4); }); boxC(m, q[0] - 1.3, 2.3, q[1] - 0.8, q[0] + 1.3, 2.4, q[1] + 0.8, '#f1e7d0'); for (var b = 0; b < 6; b++) ell(m, q[0] - 0.8 + b * 0.32, 1.12, q[1], 0.12, 0.08, 0.12, ['#ff2630', '#ffe36a', '#7aff6a', '#ff7ab0', '#4adfff', '#f1e7d0'][b], 6, 3); RM.boxes.push([q[0] - 1.3, q[1] - 0.8, q[0] + 1.3, q[1] + 0.8]); });
    // benches and planters in pairs down the middle
    [44, 58, 70].forEach(function (z) { [-1, 1].forEach(function (s) { var x = cx + s * 4.5; boxC(m, x - 1.1, 0.4, z - 0.25, x + 1.1, 0.48, z + 0.25, '#5a3a20'); [-0.9, 0.9].forEach(function (o) { boxC(m, x + o - 0.05, 0, z - 0.2, x + o + 0.05, 0.4, z + 0.2, '#2a2a2e'); }); tub(m, [x, 0, z + 1.4], [x, 0.7, z + 1.4], 0.55, 0.5, '#12040a', 12, { cap: 1 }); for (var f = 0; f < 7; f++) { var a = f * 0.9; ell(m, x + Math.cos(a) * 0.3, 0.95 + (f % 2) * 0.15, z + 1.4 + Math.sin(a) * 0.3, 0.28, 0.22, 0.28, f % 2 ? '#2e6a26' : '#3a8a2a', 6, 4); } RM.boxes.push([x - 0.6, z + 0.85, x + 0.6, z + 1.95]); }); });
    // banners from the roof, one per shop, in its colour
    MALLSHOPS.forEach(function (S, k) { var side = k < Math.ceil(MALLSHOPS.length / 2) ? -1 : 1, z = 8 + (k % Math.ceil(MALLSHOPS.length / 2)) * 9.5, x = cx + side * 9; tub(m, [x, h, z], [x, h - 1.5, z], 0.01, 0.01, '#2a2a2e', 3); boxC(m, x - 0.04, h - 1.55, z - 0.9, x + 0.04, h - 1.5, z + 0.9, '#2a2a2e'); boxC(g, x - 0.02, h - 4.2, z - 0.85, x + 0.02, h - 1.55, z + 0.85, S.c); boxC(m, x - 0.03, h - 3.5, z - 0.7, x + 0.03, h - 2.2, z + 0.7, '#12040a'); });
    // the second fountain by the food court
    var fz = d - 24; tub(m, [cx, 0, fz], [cx, 0.5, fz], 3, 3, '#c8c4bc', 20, { cap: 1 }); tub(g, [cx, 0.52, fz], [cx, 0.54, fz], 2.7, 2.7, '#ff7ab0', 20, { cap: 1 }); for (var j = 0; j < 6; j++) { var aj = j / 6 * 6.283; tub(g, [cx + Math.cos(aj) * 1.6, 0.55, fz + Math.sin(aj) * 1.6], [cx + Math.cos(aj) * 0.4, 2.2, fz + Math.sin(aj) * 0.4], 0.04, 0.03, '#bfe2ff', 4); } RM.boxes.push([cx - 3, fz - 3, cx + 3, fz + 3]);
    RM.x222 = { m: m.upload(), g: g.upload() }; return RM; };
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var I = G.interior, X = I && I.RM && I.RM.x222; if (!X) return; R3.draw(X.m, ATT); R3.draw(X.g, ATT, { lit: false }); };
  var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); var I = G.interior; if (I && I.RM && I.RM.x222 && L && L.fogR) L.fogR = [80, 160]; return L; }; })();
