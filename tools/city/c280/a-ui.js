/* ---------- update 280: the shops and the bag restyled (his ask: "more modern while keeping my black and red style").
   Shops: a header with your money, the goods as cards in a grid, the price on a red tag, LEAVE along the bottom.
   Buying still asks first, on its own card. The bag and the other inventories: rounded panels, pill tabs, softer slots. ---------- */
(function () {
  var css = [
    /* the shop */
    '#menu.shop280 .mbox{width:min(780px,100%);border-radius:16px;clip-path:none;padding:20px 20px 16px;background:linear-gradient(165deg,rgba(32,10,14,.97),rgba(12,5,7,.98) 55%,rgba(8,4,5,.98));box-shadow:0 0 0 1px rgba(255,38,48,.5),0 0 0 4px rgba(18,4,10,.9),0 24px 60px rgba(0,0,0,.75),0 0 60px rgba(196,18,28,.2)}',
    '#menu.shop280 .mbox::before{display:none}',
    '#menu.shop280 .mbox h1{text-align:left;font-size:clamp(28px,5.2vw,40px);padding:0 150px 10px 2px;margin:0;border-bottom:1px solid rgba(255,38,48,.28)}',
    '#menu.shop280 .mbox h1::after{display:none}',
    '#menu.shop280 .msub{text-align:left;font-style:italic;color:#c9b5ab;font-size:15px;padding-left:2px}',
    '#menu.shop280 .mhtml{position:absolute;top:22px;right:20px}',
    '.wal280{display:flex;flex-direction:column;align-items:flex-end;gap:2px;padding:8px 14px;border-radius:12px;background:linear-gradient(180deg,rgba(196,18,28,.22),rgba(196,18,28,.08));box-shadow:inset 0 0 0 1px rgba(255,38,48,.45)}',
    '.wal280 span{font-family:var(--pixel);font-size:7px;letter-spacing:.12em;color:#c9a9a0}.wal280 b{font-family:var(--pixel);font-size:13px;color:#ffe36a !important;font-weight:400;text-shadow:0 0 10px rgba(255,227,106,.35)}',
    '#menu.shop280 .mlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:10px;margin-top:4px}',
    '#menu.shop280 .mbtn{border-radius:12px;min-height:88px;padding:14px 14px 12px;justify-content:space-between;align-items:flex-start;gap:10px;background:linear-gradient(180deg,#1f0c10,#130709);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),inset 0 1px 0 rgba(255,255,255,.06),0 3px 0 rgba(0,0,0,.45);transform:none;transition:transform .12s ease-out,box-shadow .12s,background .12s}',
    '#menu.shop280 .mbtn::before{display:none}',
    '#menu.shop280 .mbtn span{font-family:var(--body);font-size:16px;font-weight:700;letter-spacing:.01em;line-height:1.2;color:#f1e7d0;text-transform:none}',
    '#menu.shop280 .mbtn small{font-family:var(--pixel);font-size:9px;line-height:1}',
    '#menu.shop280 .mbtn .pr280{display:inline-block;padding:5px 9px 4px;border-radius:999px;background:linear-gradient(180deg,#e0161f,#9a0c14);color:#fff6dc;box-shadow:0 0 12px rgba(255,38,48,.35)}',
    '#menu.shop280 .mbtn .pr280.free{background:linear-gradient(180deg,#ffe36a,#c8a020);color:#12040a;box-shadow:0 0 12px rgba(255,227,106,.3)}',
    '#menu.shop280 .mbtn:hover,#menu.shop280 .mbtn:focus-visible,#menu.shop280 .mbtn.hs-focus{transform:translateY(-3px);background:linear-gradient(180deg,#3a0e14,#1e080b);box-shadow:inset 0 0 0 2px #ff2630,0 10px 24px rgba(0,0,0,.55),0 0 22px rgba(255,38,48,.35)}',
    '#menu.shop280 .mbtn:disabled{opacity:.42;transform:none}#menu.shop280 .mbtn:disabled .pr280{background:#3a2a2c;box-shadow:none;color:#a6968f}',
    '#menu.shop280 .mbtn[data-back]{grid-column:1/-1;min-height:0;padding:11px;align-items:center;justify-content:center;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,38,48,.35)}',
    '#menu.shop280 .mbtn[data-back] span{font-family:var(--pixel);font-size:10px;letter-spacing:.12em;color:#c9b5ab}',
    '#menu.shop280 .mbtn[data-back]:hover,#menu.shop280 .mbtn[data-back]:focus-visible,#menu.shop280 .mbtn[data-back].hs-focus{background:rgba(196,18,28,.18);transform:none}',
    '#menu.shop280 .mclose{border-radius:10px;clip-path:none}',
    '@media (max-width:520px){#menu.shop280 .mbox h1{padding-right:2px}#menu.shop280 .mhtml{position:static}.wal280{align-items:flex-start}#menu.shop280 .mlist{grid-template-columns:1fr 1fr}}',
    /* buying: its own card */
    '#menu.buy280 .mbox{width:min(440px,100%);text-align:center}#menu.buy280 .mbox h1{text-align:center;padding:0 0 10px}#menu.buy280 .mhtml{position:static}',
    '#menu.buy280 .mcost{font-size:16px;margin:6px 0 2px}#menu.buy280 .mlist{grid-template-columns:1fr 1fr}#menu.buy280 .mbtn{min-height:0;align-items:center;justify-content:center}',
    '#menu.buy280 .mbtn:not([data-back]){background:linear-gradient(180deg,#e0161f,#8a0c14);box-shadow:inset 0 0 0 1px #ff2630,0 0 18px rgba(255,38,48,.35)}#menu.buy280 .mbtn[data-back]{grid-column:auto}',
    /* the bag and every other inventory */
    '.ibox{border-radius:16px;background:linear-gradient(165deg,rgba(32,10,14,.97),rgba(12,5,7,.98) 55%,rgba(8,4,5,.98));box-shadow:0 0 0 1px rgba(255,38,48,.5),0 0 0 4px rgba(18,4,10,.9),0 24px 60px rgba(0,0,0,.75),0 0 60px rgba(196,18,28,.2)}',
    '.ihead{padding-bottom:10px;border-bottom:1px solid rgba(255,38,48,.28)}.ihead h2{font-size:32px}',
    '.itab{border-radius:999px;padding:8px 13px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,38,48,.3)}',
    '.itab.on{background:linear-gradient(180deg,#e0161f,#9a0c14);color:#fff6dc;box-shadow:0 0 14px rgba(255,38,48,.4)}',
    '.igrid{border-radius:12px;gap:8px;padding:10px;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,38,48,.18)}',
    '.islot{border-radius:10px;background:linear-gradient(180deg,#22100f,#150809);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 2px 0 rgba(0,0,0,.45)}',
    '.islot.empty{background:rgba(255,255,255,.015);box-shadow:inset 0 0 0 1px rgba(255,255,255,.04)}',
    '.islot.gold{box-shadow:inset 0 0 0 2px #ffe36a,0 0 14px rgba(255,227,106,.25)}',
    '.islot:not(.empty):hover,.islot:focus-visible,.islot.hs-focus{transform:translateY(-2px) scale(1.04);box-shadow:inset 0 0 0 2px #ff2630,0 8px 18px rgba(0,0,0,.5),0 0 16px rgba(255,38,48,.4)}',
    '.islot i{right:5px;bottom:4px;padding:2px 4px;border-radius:6px;background:rgba(0,0,0,.6);text-shadow:none}.islot em{border-radius:6px;left:4px;top:4px}',
    '.idet{border-radius:12px;background:linear-gradient(180deg,rgba(196,18,28,.12),rgba(0,0,0,.3));box-shadow:inset 0 0 0 1px rgba(255,38,48,.25)}',
    '.iart{border-radius:50%}.idet h3{font-size:26px}.istats{padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.3)}',
    /* the bag (and the home studio) sit on a panel now */
    '#ui222 .wrap{box-sizing:border-box;padding:18px 20px 12px;border-radius:18px;background:linear-gradient(165deg,rgba(32,10,14,.92),rgba(12,5,7,.95) 55%,rgba(8,4,5,.96));box-shadow:0 0 0 1px rgba(255,38,48,.5),0 0 0 4px rgba(18,4,10,.9),0 24px 60px rgba(0,0,0,.75),0 0 60px rgba(196,18,28,.2)}',
    '#ui222 h2{padding-bottom:10px;border-bottom:1px solid rgba(255,38,48,.28)}#ui222 .grid{border-radius:14px;padding:10px;background:rgba(0,0,0,.32);box-shadow:inset 0 0 0 1px rgba(255,38,48,.16)}',
    '#ui222 .card{border:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 3px 0 rgba(0,0,0,.45);background:linear-gradient(180deg,#22100f,#140709)}#ui222 .card em{padding:1px 6px;border-radius:8px;background:rgba(0,0,0,.55)}',
    '#ui222 .card.on{transform:translateY(-3px) scale(1.04);box-shadow:inset 0 0 0 2px #ff2630,0 10px 22px rgba(0,0,0,.55),0 0 22px rgba(255,38,48,.4)}',
    '#ui222 .side{border:0;box-shadow:inset 0 0 0 1px rgba(255,38,48,.3);background:linear-gradient(180deg,rgba(196,18,28,.14),rgba(0,0,0,.35))}#ui222 .bt{border:0;box-shadow:inset 0 0 0 1px rgba(255,38,48,.4)}#ui222 .bt.on{background:linear-gradient(180deg,#e0161f,#9a0c14);box-shadow:0 0 16px rgba(255,38,48,.4)}',
    '.iact{border-radius:10px}.ifoot{border-top-color:rgba(255,38,48,.28)}.ibox .mclose{border-radius:10px;clip-path:none}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'ui280'; st.textContent = css; document.head.appendChild(st);
  /* a menu whose goods are "name  ·  $price" (the shops, the vending machines, the taxi ranks) becomes a shop card grid */
  var PR = /^([^<]*?)\s+·\s+(\$[\d,]+|FREE)\s*$/;
  var km = KIT.menu; KIT.menu = function (o) {
    if (o && o.items && !o.shop280 && !/phone|cust200|pause227/.test(o.cls || '') && !o.logo && !o.cv) {
      var goods = o.items.filter(function (it) { return it && !it.back; }), priced = goods.filter(function (it) { return typeof it.label === 'string' && PR.test(it.label); });
      if (priced.length >= 2 && priced.length >= goods.length * 0.6) { o.shop280 = 1; o.cls = ((o.cls || '') + ' shop280').trim(); o.wide = true;
        o.items = o.items.map(function (it) { if (!it || typeof it.label !== 'string') return it; var m = PR.exec(it.label); if (!m) return it; var c = {}; for (var k in it) c[k] = it[k];
          c.label = m[1]; c.sub = '<b class="pr280' + (m[2] === 'FREE' ? ' free' : '') + '">' + m[2] + '</b>' + (it.sub ? ' ' + it.sub : ''); return c; });
        if (typeof SV !== 'undefined' && SV && SV.money !== undefined) o.html = (o.html || '') + '<div class="wal280"><span>YOUR MONEY</span><b>$' + Math.floor(SV.money).toLocaleString('en-GB') + '</b></div>'; } }
    return km.apply(this, arguments); };
  var kc = KIT.confirm; if (kc) KIT.confirm = function (o) { try { var el = document.getElementById('menu'); if (o && el && /shop280/.test(el.className)) o.cls = ((o.cls || '') + ' shop280 buy280').trim(); } catch (e) {} return kc.apply(this, arguments); };
})();
