# house captions + logo for the fast trailer, words placed by the voice activity in ../voice.json
import bisect, json, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, '../..'); from captions_lib import HDR, logo, cap, chunk_line
A = json.load(open('../voice.json')); J = json.load(open('edit.json')); ev = []
for v in J['voices']:
    act = A[v['line']][int(v['a'] * 100):max(int(v['a'] * 100) + 2, round(v['b'] * 100))]; lo, hi = act[0], act[-1]; at = lambda p: v['t'] + bisect.bisect_left(act, lo + p * (hi - lo) - 1e-6) / 100; g = chunk_line(0, 1, v['text'])
    ev += [(at(p), min(at(q) + .06, at(g[i + 1][0]) if i + 1 < len(g) else 1e9), t.strip()) for i, (p, q, t) in enumerate(g)]
for ar in ('169', '916'): open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(logo(J['total'], ar) + [cap(a, b, t, ar) for a, b, t in ev]) + '\n')
d = sorted((round(b - a, 2), t) for a, b, t in ev); print(len(ev), 'chunks; shortest', d[:6], 'longest', d[-3:])
