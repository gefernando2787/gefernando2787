# Logo + house captions (storyboards/captions_lib.py). Timed from the recorded voice (voice.json);
# title cards get no caption because their text is already on screen.
import json, re, sys
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line
tl = json.load(open('timeline.json')); T = tl['total']; ev = []
VO = json.load(open('voice.json'))['meta']
import bisect
for s in tl['shots']:
    if not s['ln'] or s['id'] not in VO: continue
    line = re.sub(r'\[[^\]]*\]\s*', '', s['ln']); m = VO[s['id']]; t0 = s['start'] + m['off']; act = m['act']
    at = lambda p: t0 + bisect.bisect_left(act, p - 1e-6) / 100   # position inside the spoken (non-silent) time, so captions wait through pauses
    if s['quiet']: continue
    g = chunk_line(0, 1, line); ev += [(at(p) if p else t0, min(at(q) + .08, at(g[i + 1][0]) if i + 1 < len(g) else 1e9), t) for i, (p, q, t) in enumerate(g)]
# phone close-ups in 9:16: the caption moves up onto the dark picture, off the post's own buttons
GAP = [(x['start'], x['start'] + x['dur']) for x in tl['shots'] if x['id'] in ('1f', '4g')]
pos = lambda a, ar: (540, 1200) if ar == '916' and any(u - .01 <= a < v for u, v in GAP) else None
for ar in ('916', '169'): open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(logo(T, ar) + [cap(a, b, re.sub(r'^…', '', t).strip(), ar, pos(a, ar)) for a, b, t in ev]) + '\n')
print(len(ev), 'chunks')
