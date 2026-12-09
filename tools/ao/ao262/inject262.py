"""Splices update 262 (ao262.js and its sheet) into www/games/arcade-overdrive.html, with the base changes it needs
(frames can come from a second sheet; Second Wind stays Cumhead's). Safe to run again.
Rebuild the sheet first if the chibis change: python3 sprites262.py"""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', '..', 'www', 'games', 'arcade-overdrive.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== ao262 begin ==== */', '/* ==== ao262 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep("else if (SV.who !== 'lab' && !run.wind)", "else if ((!SV.who || SV.who === 'cum') && !run.wind)")
js = open(os.path.join(HERE, 'ao262.js'), encoding='utf-8').read().replace('__AO262_SPR__', open(os.path.join(HERE, 'ao262-spr.json')).read()).replace('__AO262_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'ao262-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
