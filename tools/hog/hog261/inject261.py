"""Splices update 261 (hog261.js and its sheet) into www/games/spermhog.html, with the one base change it needs (frames
can come from a second sheet). Safe to run again. Rebuild the sheet first if the chibis change: python3 sprites261.py"""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', '..', 'www', 'games', 'spermhog.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== hog261 begin ==== */', '/* ==== hog261 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep('drawImage(KIT.sheet, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3])', 'drawImage(f[4] || KIT.sheet, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3])', 2)
js = open(os.path.join(HERE, 'hog261.js'), encoding='utf-8').read().replace('__HOG261_SPR__', open(os.path.join(HERE, 'hog261-spr.json')).read()).replace('__HOG261_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'hog261-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
