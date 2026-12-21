/* ---------- update 312, rooms312.js: what is made of what. Anything not listed goes by its colour (core312.js).
   'sofa' = soft cushions in cloth (long backs and seats become several cushions), 'lsofa' leather, 'vsofa' velvet, 'tsofa'
   buttoned; '+cloth' and so on = one padded piece. ---------- */
(function () {
  var M3 = MAT312, U = M3.using;
  function wrap(name, get, set, mk) { var f = get(); if (typeof f !== 'function') return; set(function () { var a = arguments, me = this, c = mk.apply(null, a); return c ? U(c, f, me, a) : f.apply(me, a); }); }
  /* thin and wide = a worktop */
  function top(s, big, thin, low) { return s === 'box' && low < 0.07 && thin > 0.45 && big > 1.2 ? 'marble' : undefined; }
  function seatish(s, big, thin, low) { return s === 'tub' && big < 0.7 ? 'leather' : s === 'ell' ? 'cloth' : undefined; }
  function curtain(s, big, thin, low) { return s === 'box' && low < 0.12 && big > 1.6 ? 'velvet' : 'sofa'; }

  /* ---- beds: a quilted duvet, linen, a buttoned headboard, a knitted throw ---- */
  wrap('BED240', function () { return window.BED240; }, function (f) { window.BED240 = f; }, function (m, g, x0, z0, x1, z1, ax, acc, pal) { acc = acc || '#8a0c18'; pal = pal || {}; function dk(h, k) { return '#' + hexrgb(h).map(function (v) { v = Math.max(0, Math.min(255, Math.round(v * k))).toString(16); return v.length < 2 ? '0' + v : v; }).join(''); } var q = {}, L = function (h, v) { if (q[h.toLowerCase()] === undefined) q[h.toLowerCase()] = v; };
    L(acc, function (s, big, thin, low) { return s !== 'box' ? 'quilt' : low < 0.03 ? 'quilt' : '+quilt'; }); L(pal.head || dk(acc, 0.7), function (s, big) { return s === 'box' ? big > 1 ? 'tufted' : 'velvet' : 'velvet'; }); L(dk(acc, 0.75), 'cloth'); L(pal.btn || dk(acc, 0.4), 'leather'); L(pal.cream || '#f4efe2', 'cloth'); L(pal.pillow || '#ffffff', 'cloth'); L(pal.throwc || '#12040a', 'knit'); L('#c4121c', 'knit'); L(pal.wood || '#3a2416', 'wood'); L(pal.dark || '#2a1a10', 'wood'); L('#4a3020', 'wood'); return { map: q, top: 1 }; });
  wrap('BEDCLUB241', function () { return window.BEDCLUB241; }, function (f) { window.BEDCLUB241 = f; }, function () { return { map: { '#141012': 'wood', '#8a0c18': 'velvet', '#5a0a14': 'velvet', '#2a080d': 'tufted' } }; });
  wrap('TVSTAND223', function () { return window.TVSTAND223; }, function (f) { window.TVSTAND223 = f; }, function () { return { map: { '#2a1a10': 'wood', '#1e1208': 'wood', '#120a06': 'wood' } }; });

  /* ---- rooms ---- */
  var RED = { '#5a0a14': curtain, '#4a0a10': curtain, '#7a1a24': 'sofa', '#6a1420': 'sofa', '#8a0c18': 'velvet', '#a00a14': 'velvet', '#8a0a14': seatish, '#3a3a3e': top, '#2a2a2e': top, '#1a1a1e': top, '#4a4440': function (s, b, t) { return b > 1 ? 'blocks' : undefined; }, '#2a2420': 'marble', '#8a4a2a': 'terracotta', '#c8c8c0': 'enamel', '#5a3a24': function (s) { return s === 'tub' ? 'terracotta' : undefined; }, '#3a3a40': function (s, b) { return s === 'tub' && b > 3 ? 'tiles' : undefined; }, '#8a0a10': 'velvet', '#2a3a5a': 'leather', '#8ab8c8': 'cloth' };
  function roomCtx(id) { var R0 = ROOMS[id] || {}, q = {}, k; for (k in RED) q[k] = RED[k]; if (R0.place === 'home' || R0.look !== undefined) { var H = null; try { H = HOMEDEF[R0.look]; } catch (e) {} if (H) { q[H.sofa.toLowerCase()] = function (s, big, thin, low) { return s === 'box' && (big > 0.8 && thin > 0.24) ? (H.sofa === '#12040a' ? 'lsofa' : 'sofa') : undefined; }; q[H.acc.toLowerCase()] = seatish; } } return { map: q }; }
  if (typeof roomMesh === 'function') { var rm = roomMesh; roomMesh = function (id) { var a = arguments; M3.indoors(1); try { return U(roomCtx(id), rm, this, a); } finally { M3.indoors(-1); } }; }
  if (typeof drawInterior === 'function') { var di = drawInterior; drawInterior = function () { M3.indoors(1); try { return U({ map: RED }, di, this, arguments); } finally { M3.indoors(-1); } }; } // rooms finish some pieces the first time they are drawn

  /* ---- the Home Store and the skate decorations, item by item ---- */
  var BLK = '#12040a', S = 'sofa', IT = {
    armchair: { '#5a0a14': S, '#4a0a10': S, '#7a1a24': S, '#12040a': 'wood' }, sofa2: { '#5a0a14': S, '#4a0a10': S, '#7a1a24': S, '#6a1420': S, '#12040a': 'wood' },
    chesterfield: { '#1a1214': 'tsofa', '#221618': 'lsofa', '#2a1e20': 'lsofa', '#3a2a2c': 'leather' }, beanbag: { '#c4121c': 'leather', '#a00a14': 'leather' }, gchair: { '#c4121c': 'lsofa', '#12040a': function (s, b, t, l) { return s === 'box' ? '+leather' : 'plastic'; } },
    stool: { '#c4121c': 'leather', '#c8ccd2': 'polished' }, throne: { '#1a1618': 'wood', '#8a0c18': function (s, b) { return b > 1 ? 'tufted' : '+velvet'; } }, pew: { '#3a2214': 'wood', '#2a180e': 'wood' }, eggchair: { '#f1e7d0': 'wicker', '#12040a': 'cloth', '#c4121c': 'velvet' }, loveseat: { '#e04a90': 'velvet', '#ff7ab8': 'tufted' },
    desk: { '#12040a': function (s, b, t) { return b > 1 ? 'wood' : 'plastic'; }, '#c4121c': 'lsofa', '#1a1a1e': 'plastic' }, bookcase: { '#5a1a14': 'leather', '#2a3a5a': 'leather', '#3a4a2a': 'leather', '#4a3a20': 'leather', '#c4121c': 'leather' }, homebar: { '#3a1a10': 'boards', '#12040a': 'marble' }, wardrobe: { '#1a0e08': 'wood' }, trophyshelf: { '#1a0e08': 'wood' }, nightstand: { '#f1e7d0': 'cloth' }, minifridge: { '#12040a': 'enamel' },
    tvset: { '#1a0a0c': 'plastic', '#12040a': 'wood' }, arcadecab: { '#12040a': 'plastic' }, pool: { '#8a0c18': 'velvet', '#c8a060': 'wood' }, drums: { '#c4121c': 'enamel', '#12040a': 'leather', '#d8b040': 'polished' }, jukebox: { '#5a0a14': 'wood' }, piano: { '#0a0808': 'enamel' }, guitar: { '#c4121c': 'enamel' }, punchbag: { '#c4121c': 'leather', '#12040a': 'leather' },
    treadmill: { '#2a2a2e': function (s, b, t, l) { return l < 0.02 ? 'rubber' : undefined; } }, weights: { '#12040a': function (s) { return s === 'box' ? '+leather' : 'rubber'; } }, pole: { '#e8ecf0': 'polished' }, hottub: { '#3a2a1e': 'boards', '#5a3a24': 'wood' }, lamp: { '#e8d8b0': 'cloth' }, plant: { '#8a4a2a': 'terracotta' }, palm: { '#5a3a24': 'terracotta', '#7a5a34': 'bark', '#6a4a2a': 'bark' }, cactus: { '#c86a3a': 'terracotta' }, oildrum: { '#4a3a30': 'corrugated', '#3a2a22': 'brushed' },
    fireplace: { '#1a1618': 'blocks', '#2a2224': 'marble', '#3a2414': 'bark' }, statue: { '#8a8a86': 'marble', '#f1e7d0': 'marble' }, stevestatue: { '#3a3a40': 'marble' }, gargoyle: { '#5a5856': 'concrete', '#4a4846': 'concrete', '#3a3836': 'concrete' }, coffin: { '#1a0e08': 'wood', '#8a0c18': 'tufted', '#a00a14': 'velvet' }, speakers: { '#12040a': 'grit' }, armour: { '#a8acb4': 'polished', '#b8bcc4': 'polished' },
    furrug: { '#121014': 'shag', '#1a161a': 'shag' }, pinkrug: { '#ff7ab8': 'shag', '#ffb0d8': 'shag' }, cumrug: { '#f1e7d0': 'shag', '#12040a': 'shag' }, tank: { '#c8b080': 'grit' }, rug: null, boxing: { '#2a8a3a': 'cloth' }
  };
  if (window.MESH264) { var mh = window.MESH264; window.MESH264 = function (k) { var q = IT[k]; M3.indoors(1); try { return k === 'rug' ? U({ def: 'carpet' }, mh, this, arguments) : q ? U({ map: q }, mh, this, arguments) : mh.apply(this, arguments); } finally { M3.indoors(-1); } }; }

  /* ---- vehicles: paint, rubber, chrome, leather seats ---- */
  function vdef(h, s) { var c = hexrgb(h), mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx - mn < 14 && mx > 150 && mx < 235 ? 'polished' : mx < 60 && mx - mn < 24 ? 'plastic' : 'paint'; }
  if (typeof vmesh === 'function') { var vm = vmesh; vmesh = function () { return U({ def: vdef, map: { '#5a3a20': 'wood', '#6a3a20': 'wood', '#3a2010': 'leather' } }, vm, this, arguments); }; }
})();
