"""Update 291 for Cum City Nights: run after c290/inject290.py.
His ask: move the prompt text to the bottom of the screen, no red border on it, and a cleaner, more modern HUD.
Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)

# ---- the prompt: a pill at the bottom, no border, the button as a little key ----
rep("""{ var lw0 = tw2(pr, 7) + 14, py1 = Hd * (up ? 0.52 : 0.7); ctx.fillStyle = 'rgba(7,4,5,0.8)'; ctx.fillRect(Wd / 2 - lw0 / 2, py1, lw0, 14); ctx.strokeStyle = G.fish && G.fish.st === 'bite' ? '#ffe36a' : '#c4121c'; ctx.strokeRect(Wd / 2 - lw0 / 2 + 0.5, py1 + 0.5, lw0 - 1, 13); tx(pr, Wd / 2 - lw0 / 2 + 7, py1 + 4, { col: '#ffe36a', size: 7 }); pr = null; }""",
    """{ pill291(ctx, pr, Wd, Hd, up, G.fish && G.fish.st === 'bite'); pr = null; } /* update 291: the prompt at the bottom */""")
rep("""if (pr) { var lab = (u ? BTN280('use') : BTN280('car')) + '  ' + pr, lw = tw2(lab, 7) + 14; ctx.fillStyle = 'rgba(7,4,5,0.8)'; ctx.fillRect(Wd / 2 - lw / 2, Hd * (up ? 0.52 : 0.7), lw, 14); ctx.strokeStyle = '#c4121c'; ctx.strokeRect(Wd / 2 - lw / 2 + 0.5, Hd * (up ? 0.52 : 0.7) + 0.5, lw - 1, 13); tx(lab, Wd / 2 - lw / 2 + 7, Hd * (up ? 0.52 : 0.7) + 4, { col: '#ffe36a', size: 7 }); }""",
    """if (pr) pill291(ctx, (u ? BTN280('use') : BTN280('car')) + '  ' + pr, Wd, Hd, up); /* update 291: the prompt at the bottom */""")

# ---- the weapon badge, money, bars: softer, rounded, no red rings ----
rep("""ctx.fillStyle = '#0b0607'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill(); ctx.strokeStyle = '#c4121c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R - 0.5, 0, 6.283); ctx.stroke();""",
    """ctx.fillStyle = 'rgba(12,9,10,0.7)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R - 0.5, 0, 6.283); ctx.stroke(); /* update 291 */""")
rep("""ctx.fillStyle = '#c4121c'; var aw = tw2(am, 6) + 6; ctx.fillRect(cx - aw / 2, cy + R - 5, aw, 9); tx(am, cx - tw2(am, 6) / 2, cy + R - 4, { col: '#fff6dc', size: 6 });""",
    """ctx.fillStyle = 'rgba(244,237,228,0.95)'; var aw = tw2(am, 6) + 8; rr291(ctx, cx - aw / 2, cy + R - 5, aw, 9, 4.5); ctx.fill(); tx(am, cx - tw2(am, 6) / 2, cy + R - 4, { col: '#140d0e', size: 6 });""")
rep("""ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(mx, by, bw, 3); ctx.fillStyle = flash ? '#ff2630' : '#e0202a'; ctx.fillRect(mx, by, bw * clamp(P.hp / SV.maxHp, 0, 1), 3); if (P.hp > SV.maxHp) { ctx.fillStyle = '#ffe36a'; ctx.fillRect(mx, by, bw * clamp((P.hp - SV.maxHp) / 50, 0, 1), 3); }""",
    """bar291(ctx, mx, by - 0.5, bw, 4, clamp(P.hp / SV.maxHp, 0, 1), flash ? '#ff2630' : '#e0202a'); if (P.hp > SV.maxHp) bar291(ctx, mx, by - 0.5, bw, 4, clamp((P.hp - SV.maxHp) / 50, 0, 1), '#ffe36a', 1);""")
rep("""ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(mx, by + 6, bw, 2); ctx.fillStyle = '#f1e7d0'; ctx.fillRect(mx, by + 6, bw * clamp((P.armour || 0) / 100, 0, 1), 2);""",
    """bar291(ctx, mx, by + 6, bw, 2.5, clamp((P.armour || 0) / 100, 0, 1), '#f1e7d0');""")
rep("""ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(lx, y + 2, bw - (lx - mx), 2); ctx.fillStyle = '#ffe36a'; ctx.fillRect(lx, y + 2, (bw - (lx - mx)) * k, 2);""",
    """bar291(ctx, lx, y + 1.75, bw - (lx - mx), 2.5, k, '#ffe36a');""")
# the panel behind them a little lighter
rep("""g.addColorStop(0, 'rgba(7,4,5,0.66)'); g.addColorStop(1, 'rgba(7,4,5,0)');""", """g.addColorStop(0, 'rgba(7,4,5,0.5)'); g.addColorStop(1, 'rgba(7,4,5,0)');""")

# ---- the clock and place: no red stripe, a rounded card ----
rep("""ctx.fillStyle = gg; ctx.fillRect(rx - rr - 6, by0 - 3, gw + 20, 25); ctx.fillStyle = '#c4121c'; ctx.fillRect(rx - rr - 6, by0 - 3, 2, 25);""",
    """ctx.fillStyle = gg; rr291(ctx, rx - rr - 6, by0 - 3, gw + 20, 25, 6); ctx.fill(); /* update 291: no red stripe */""")
# ---- toasts: a rounded pill, no red stripe ----
rep("""ctx.fillStyle = 'rgba(7,4,5,0.8)'; var tw = tw2(T.s, 7) + 14; ctx.fillRect(8, 86, tw, 15); ctx.fillStyle = '#c4121c'; ctx.fillRect(8, 86, 2, 15); tx(T.s, 15, 90, { col: '#f1e7d0', size: 7 });""",
    """ctx.fillStyle = 'rgba(12,9,10,0.66)'; var tw = tw2(T.s, 7) + 16; rr291(ctx, 8, 86, tw, 15, 7.5); ctx.fill(); tx(T.s, 16, 90, { col: '#f4ede4', size: 7 });""")

# ---- the buttons along the top: rounded glass, no red outline ----
css = "<style>/* update 291 (his ask: a cleaner, modern HUD) */#top button,.tbtn{clip-path:none!important;border-radius:12px!important;background:rgba(12,9,10,0.55)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.14)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}#top button:active,.tbtn:active{background:rgba(196,18,28,0.6)!important}</style>"
if css not in s: s = s.replace("</style></head><body>", "</style>" + css + "</head><body>", 1)   # the first one is the page's own head

# ---- the helpers ----
JS = r'''
/* ==== c291 begin ==== */
/* update 291: rounded shapes for the HUD, and the prompt as a pill at the bottom of the screen */
function rr291(ctx, x, y, w, h, r) { r = Math.min(r, h / 2, w / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function bar291(ctx, x, y, w, h, k, col, noTrack) { if (!noTrack) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; rr291(ctx, x, y, w, h, h / 2); ctx.fill(); } if (k > 0.001) { ctx.fillStyle = col; rr291(ctx, x, y, Math.max(h, w * k), h, h / 2); ctx.fill(); } }
function pill291(ctx, pr, Wd, Hd, up, hot) {
  var segs = String(pr).split(/\s{3,}/).filter(function (q) { return q.trim(); }).map(function (q) { var m = /^(\S{1,7})\s{2}(\S.*)$/.exec(q.trim()); return m ? { k: m[1], t: m[2] } : { k: null, t: q.trim() }; });
  var gap = 12, w = 16; segs.forEach(function (g, i) { g.kw = g.k ? tw2(g.k, 6) + 7 : 0; g.w = (g.k ? g.kw + 5 : 0) + tw2(g.t, 7); w += g.w + (i ? gap : 0); });
  var h = 17, x = Wd / 2 - w / 2, y = up ? Hd * 0.56 : Hd - h - 10; if (G.sub && G.sub.t > 0) y -= 34;
  ctx.fillStyle = 'rgba(12,9,10,0.68)'; rr291(ctx, x, y, w, h, h / 2); ctx.fill();
  var cx = x + 8; segs.forEach(function (g, i) { if (i) cx += gap; if (g.k) { ctx.fillStyle = hot ? '#ffe36a' : 'rgba(244,237,228,0.95)'; rr291(ctx, cx, y + 3.5, g.kw, 10, 3); ctx.fill(); tx(g.k, cx + 3.5, y + 5.5, { col: '#140d0e', size: 6 }); cx += g.kw + 5; } tx(g.t, cx, y + 5, { col: '#f4ede4', size: 7 }); cx += tw2(g.t, 7); }); }
/* ==== c291 end ==== */
'''
if '/* ==== c291 begin ==== */' not in s:
    a = '/* ==== c287 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c291 in')
