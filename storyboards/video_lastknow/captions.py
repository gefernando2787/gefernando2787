# Subtitles of the trailer. No voice yet, so each phrase is shown whole (house font, size and place); with a recording they go back to two-word chunks like every other video.
import json, re, sys
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap
tl = json.load(open('timeline.json')); T = tl['total']; ends = next(s['start'] for s in tl['shots'] if s['id'] == 'soon')
def phrases(line, lim):
    out = []
    for p in re.findall(r'[^.!?…,]+[.!?…,]*', line.replace(' … ', ' ')):
        p = p.strip()
        if not p: continue
        if out and len(out[-1]) + len(p) < lim * .75 and not re.search(r'[.!?]$', out[-1]): out[-1] += ' ' + p
        elif out and len(p) < 7 and len(out[-1]) + len(p) < lim: out[-1] += ' ' + p
        else: out.append(p)
    return out
def wrap(p, n):
    if len(p) <= n: return p
    w = p.split(); best = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:])))); return ' '.join(w[:best]) + r'\N' + ' '.join(w[best:])
for ar, n in (('916', 19), ('169', 38)):
    ev = logo(T, ar)
    for s in tl['shots']:
        if not s['ln']: continue
        P = phrases(re.sub(r'\[[^\]]*\]\s*', '', s['ln']), 34); tot = sum(len(p) + 4 for p in P); t = s['start'] + s['at']; end = s['start'] + s['dur'] - .06; span = min(s['len'] + .1, end - t)
        for i, p in enumerate(P): d = span * (len(p) + 4) / tot; ev.append(cap(t, end if i == len(P) - 1 else t + d, wrap(p.lstrip('…— ').strip(), n), ar).replace('\\n', '\\N').replace(r'\N', r'\N')); t += d
    open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(ev) + '\n')
print(open('captions_916.ass').read().split('Text\n')[1])
