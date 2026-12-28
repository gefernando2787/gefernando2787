# Logo + house captions for both cuts; words follow the voice activity in voice.json (made by mouth.py). usage: captions.py
import json, re, sys, bisect
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line
A = json.load(open('voice.json'))
# 16:9: the logo sits top right, because the story tags (ANG NARINIG NI REY / RECORDING) are top left
right = lambda L: [l.replace('pos(40,30)', 'pos(1440,30)').replace('clip(56,', 'clip(1456,').replace('move(-512,90,88,90', 'move(888,90,1488,90') for l in L]
for ar in ('169', '916'):
    tl = json.load(open(f'timeline_{ar}.json')); ev = []
    for s in tl['shots']:
        if not s['ln']: continue
        act = A[s['id'] if s['id'] in A else s['id'].rstrip('R')]; t0 = s['start'] + s['at']; g = chunk_line(0, 1, re.sub(r'\[[^\]]*\]\s*', '', s['ln'])); at = lambda p: t0 + bisect.bisect_left(act, p - 1e-6) / 100
        ev += [(at(p), min(at(q) + .1, at(g[i + 1][0]) if i + 1 < len(g) else 1e9), re.sub(r'^…', '', t).strip()) for i, (p, q, t) in enumerate(g)]
    open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join((right if ar == '169' else list)(logo(tl['total'], ar)) + [cap(a, b, t, ar) for a, b, t in ev]) + '\n'); d = sorted((round(b - a, 2), t) for a, b, t in ev); print(ar, len(ev), 'chunks; shortest', d[:5], 'longest', d[-3:])
