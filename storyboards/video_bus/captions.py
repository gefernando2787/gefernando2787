# Burned-in branding + word captions for "Ang Huling Bus Pauwi" (house spec from storyboards/captions_lib.py), matched to the user's CapCut sample:
#  - top-left "KWENTONGPAGONG" (Bebas Neue) beside a yellow bar; the text slides out from behind the bar at the start.
#  - captions two words at a time, uppercase, Bungee, off-white with a dark drop shadow, lower middle; each chunk fades/blurs in.
# Word times: Whisper word timestamps on vo/narration_clean.wav (words_bus.json), aligned to the script text.
import json, re, difflib, sys
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap
tl = json.load(open('timeline.json')); T = tl['total']
lines = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open('../ang-huling-bus-pauwi_narration.txt').read().split('\n') if l.strip()]
asr = json.load(open('words_bus.json'))
assert len(lines) == len(tl['shots'])
def toks(s):
    s = s.replace('…', ' ').replace('—', ' ').replace('-', ' ')
    out = []
    for w in s.split():
        w = re.sub(r"^[^\w]+|[^\w]+$", '', w)
        if w: out.append(w.upper())
    return out
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
events = []
for sh, line in zip(tl['shots'], lines):
    a0, a1 = sh['start'], sh['start'] + sh['dur']
    W = toks(line)
    A = [w for w in asr if a0 - .05 <= w[0] < a1 - .05]
    t = [None] * len(W)
    sm = difflib.SequenceMatcher(None, [norm(w) for w in W], [norm(w[2]) for w in A], autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): t[blk.a + k] = A[blk.b + k][0]
    s0 = A[0][0] if A else a0 + .1; s1 = A[-1][1] if A else a1 - .2
    # fill the gaps by interpolating on word length
    known = [(-1, s0)] + [(i, v) for i, v in enumerate(t) if v is not None] + [(len(W), s1)]
    for (i, ti), (j, tj) in zip(known, known[1:]):
        if j - i > 1:
            L = [len(W[k]) + 2 for k in range(i + 1, j)]; tot = sum(L) + (len(W[i]) + 2 if i >= 0 else 0); acc = len(W[i]) + 2 if i >= 0 else 0
            for k, l in zip(range(i + 1, j), L):
                t[k] = ti + (tj - ti) * acc / max(tot, 1); acc += l
    for k in range(1, len(t)): t[k] = max(t[k], t[k - 1] + .12)
    brk = []
    for w in line.replace('…', '… ').replace('—', ' ').replace('-', ' ').split():
        if re.sub(r"^[^\w]+|[^\w]+$", '', w): brk.append(bool(re.search(r'[.!?,…]["”]?$', w)))
    assert len(brk) == len(W), (line, len(brk), len(W))
    groups = []; k = 0
    while k < len(W):
        n = 1 if (brk[k] if k < len(brk) else False) else 2
        groups.append((k, min(k + n, len(W)))); k += n
    for gi, (k, k2) in enumerate(groups):
        st = t[k]; en = t[k2] if k2 < len(W) else min(s1 + .35, a1 - .02)
        events.append((st, max(en, st + .3), ' '.join(W[k:k2])))
events.sort()
events = [(st, min(en, events[i + 1][0]) if i + 1 < len(events) else en, tx) for i, (st, en, tx) in enumerate(events)]
for ar in ('916', '169'):
    ev = logo(T, ar) + [cap(st, en, txt, ar) for st, en, txt in events]
    open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(ev) + '\n')
json.dump(events, open('events.json', 'w'), ensure_ascii=False)
print(len(events), 'caption chunks')
