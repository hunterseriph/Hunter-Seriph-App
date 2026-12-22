"""Update 314: Cumhead's own recorded lines for the mission scenes go in the game's voice list. python3 addvoice.py lines.csv"""
import csv, json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'www', 'games', 'ccn-voice'))
ks = [r['file'] for r in csv.DictReader(open(sys.argv[1], encoding='utf-8'))]
def dur(p): return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout), 2)
f = os.path.join(OUT, 'voices.js'); have = json.loads(open(f).read().replace('window.CCNVOICE = ', '').rstrip().rstrip(';'))
f2 = os.path.join(OUT, 'durs.js'); s = open(f2).read(); a = s.index('{"'); b = s.rindex('}') + 1; du = json.loads(s[a:b])
for k in ks:
    p = os.path.join(OUT, k + '.mp3'); assert os.path.getsize(p) > 1500, k; have[k] = 1; du[k] = dur(p)
open(f, 'w').write('window.CCNVOICE = ' + json.dumps(have, separators=(',', ':')) + ';\n'); open(f2, 'w').write(s[:a] + json.dumps(du, separators=(',', ':')) + s[b:])
print(len(ks), 'lines in,', len(have), 'voices')
