"""Splices update 247 (ck247.js, the new drivers) into www/games/cumhead-kart.html with the base changes it needs (canvas
sprites; Dribbles' faster drift charge; Big Wad's bumps). Their menu pictures come from tools/grinding/gr246-sheet.png. Safe to run again."""
import os, io, json, base64
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'cumhead-kart.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== ck247 begin ==== */', '/* ==== ck247 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep("g.drawImage(KIT.sheet, f[0], f[1], f[2], f[3], Math.round((size - w) / 2)", "g.drawImage(f[4] || KIT.sheet, f[0], f[1], f[2], f[3], Math.round((size - w) / 2)")
rep("(k.ch === 'hom' ? 1.2 : 1); var lv = k.driftT", "(k.ch === 'hom' ? 1.2 : k.ch === 'dribbles' ? 1.25 : 1); var lv = k.driftT")
rep("nx = dx / d, nz = dz / d, ov = KR * 2 - d, wa = bw / (aw + bw), wb = 1 - wa;\n",
    "nx = dx / d, nz = dz / d, ov = KR * 2 - d, wa = bw / (aw + bw), wb = 1 - wa;\n      if (A.ch === 'bigwad' && B.ch !== 'bigwad') { wa = 0.08; wb = 0.92; } else if (B.ch === 'bigwad' && A.ch !== 'bigwad') { wa = 0.92; wb = 0.08; } /* update 247: Big Wad's Mosh Pit */\n")
rep("var push = 6 + Math.abs(A.spd - B.spd) * 0.3; A.kx -= nx * push * wa; A.kz -= nz * push * wa; B.kx += nx * push * wb; B.kz += nz * push * wb;",
    "var push = 6 + Math.abs(A.spd - B.spd) * 0.3, pa = A.ch === 'bigwad' ? 0.2 : B.ch === 'bigwad' ? 2.4 : 1, pb = B.ch === 'bigwad' ? 0.2 : A.ch === 'bigwad' ? 2.4 : 1; A.kx -= nx * push * wa * pa; A.kz -= nz * push * wa * pa; B.kx += nx * push * wb * pb; B.kz += nz * push * wb * pb;")
rep(".replace(/^King /, 'K.').split(' ')[0].toUpperCase() : '???')", ".replace(/^King /, 'K.').replace('Big Wad', 'Big\\u00a0Wad').split(' ')[0].toUpperCase() : '???')")
rep("m.c.n.toUpperCase().replace(/^(THE|UNCLE|SIR|KING) /, '').split(' ')[0].slice(0, 8)", "m.c.n.toUpperCase().replace(/^(THE|UNCLE|SIR|KING) /, '').replace('BIG WAD', 'BIG\\u00a0WAD').split(' ')[0].slice(0, 8)")
G = os.path.join(HERE, '..', 'grinding'); sh = Image.open(os.path.join(G, 'gr246-sheet.png')).convert('RGBA'); gs = json.load(open(os.path.join(G, 'gr246-spr.json')))
names = [p + '_' + v for p in ('chjz', 'chbw', 'chdb') for v in ('d0', 's0')]; out = Image.new('RGBA', (sum(gs[n][2] + 1 for n in names), max(gs[n][3] for n in names))); spr = {}; x = 0
for n in names: r = gs[n]; out.paste(sh.crop((r[0], r[1], r[0] + r[2], r[1] + r[3])), (x, 0)); spr[n] = [x, 0, r[2], r[3]]; x += r[2] + 1
b = io.BytesIO(); out.save(b, 'PNG', optimize=True)
js = open(os.path.join(HERE, 'ck247.js'), encoding='utf-8').read().replace('__CK247_SPR__', json.dumps(spr, separators=(',', ':'))).replace('__CK247_SHEET__', 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
