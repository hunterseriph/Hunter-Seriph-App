"""Turns scenes1..5.txt into scenes314.js (the extra lines for each job's opening scene).
Each row: job | what Cumhead says as he walks in | what he says back to the first line | (one more line from whoever gives the job)."""
import glob, json, os
H = os.path.dirname(os.path.abspath(__file__)); D = {}
for f in sorted(glob.glob(os.path.join(H, 'scenes*.txt'))):
    for ln in open(f, encoding='utf-8'):
        p = ln.rstrip('\n').split('|')
        if len(p) > 2: D[p[0]] = p[1:]
open(os.path.join(H, 'scenes314.js'), 'w', encoding='utf-8').write('window.SCENE314 = {\n' + ',\n'.join(json.dumps(k) + ':' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in D.items()) + '\n};\n')
print(len(D), 'scenes')
