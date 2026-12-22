"""Update 314: Jessiah's voice for everything he says down in the pit (his lines are SAY in www/games/pit/club.js and told in
pit315.js). Adds to www/games/ccn-voice without touching any line that is already there; run it again after changing a line.
python3 voices315.py"""
import json, os, re, sys, subprocess, multiprocessing
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..')); sys.argv = sys.argv[:1]
import voices as V0
OUT = V0.OUT; PIT = os.path.join(V0.ROOT, 'www', 'games', 'pit')
def lines():
    s = open(os.path.join(PIT, 'club.js'), encoding='utf-8').read(); a = s.index('SAY = C.SAY = {') + len('SAY = C.SAY = '); b = s.index('};', a) + 1
    t = open(os.path.join(HERE, 'pit315.js'), encoding='utf-8').read(); a2 = t.index('I315.SAY = {') + len('I315.SAY = '); b2 = t.index('};', a2) + 1
    js = 'var o=[];(function f(v){typeof v==="string"?o.push(v):Object.keys(v).forEach(function(k){f(v[k])})})([%s,%s]);console.log(JSON.stringify(o))' % (s[a:b], t[a2:b2])
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
def job(q):
    t, out = q
    try: V0.speak(t.replace('...', ', '), V0.V['jessiah'], out); return None
    except Exception as e: return str(e)
def dur(p): return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout), 2)
if __name__ == '__main__':
    L = lines(); todo = []; keys = []
    for t in L:
        k = V0.key('jessiah', t); keys.append(k); p = os.path.join(OUT, k + '.mp3')
        if not os.path.exists(p): todo.append((t, p))
    with multiprocessing.Pool(int(os.environ.get('JOBS', '2'))) as pool: errs = [e for e in pool.map(job, todo) if e]
    f = os.path.join(OUT, 'voices.js'); have = json.loads(open(f).read().replace('window.CCNVOICE = ', '').rstrip().rstrip(';'))
    f2 = os.path.join(OUT, 'durs.js'); s = open(f2).read(); a = s.index('{"'); b = s.rindex('}') + 1; du = json.loads(s[a:b])
    for k in keys: have[k] = 1; du[k] = dur(os.path.join(OUT, k + '.mp3'))
    open(f, 'w').write('window.CCNVOICE = ' + json.dumps(have, separators=(',', ':')) + ';\n'); open(f2, 'w').write(s[:a] + json.dumps(du, separators=(',', ':')) + s[b:])
    print(len(L), 'lines,', len(todo), 'made, errors', errs[:3])
