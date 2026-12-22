"""Update 314: recorded voices for the new lines in the opening scenes (everybody but Cumhead, TB and Steve), added to
www/games/ccn-voice without touching any line that is already there. python3 voices314.py missions.json"""
import json, os, sys, subprocess, multiprocessing
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
import voices as V0
OUT = V0.OUT
def scenes():
    return json.loads(open(os.path.join(HERE, 'scenes314.js'), encoding='utf-8').read().replace('window.SCENE314 = ', '').rstrip().rstrip(';'))
def lines(mis):
    who = {m['id']: m['who'] for m in json.load(open(mis))}; out = []
    for i, L in scenes().items():
        if len(L) > 2: w = who[i]; out.append(('lab' if w in ('tb', 'steve') else w, L[2]))
    return out
def job(q):
    w, t, out = q
    try: V0.speak(t.replace('...', ', '), V0.V[w], out); return None
    except Exception as e: return str(e)
def dur(p): return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout), 2)
if __name__ == '__main__':
    L = lines(sys.argv[1]); todo = []; keys = []
    for w, t in L:
        k = V0.key(w, t); keys.append(k); p = os.path.join(OUT, k + '.mp3')
        if not os.path.exists(p): todo.append((w, t, p))
    with multiprocessing.Pool(int(os.environ.get('JOBS', '2'))) as pool: errs = [e for e in pool.map(job, todo) if e]
    f = os.path.join(OUT, 'voices.js'); have = json.loads(open(f).read().replace('window.CCNVOICE = ', '').rstrip().rstrip(';'))
    f2 = os.path.join(OUT, 'durs.js'); s = open(f2).read(); a = s.index('{"'); b = s.rindex('}') + 1; du = json.loads(s[a:b])
    for k in keys: have[k] = 1; du[k] = dur(os.path.join(OUT, k + '.mp3'))
    open(f, 'w').write('window.CCNVOICE = ' + json.dumps(have, separators=(',', ':')) + ';\n'); open(f2, 'w').write(s[:a] + json.dumps(du, separators=(',', ':')) + s[b:])
    print(len(L), 'lines,', len(todo), 'made, errors', errs[:3])
