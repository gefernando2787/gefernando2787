# -*- coding: utf-8 -*-
"""What Soft Mode still needs recorded: words no earlier script has, words the same character has never said, and scripts without the lines the trailer already has."""
import re, glob, json, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/../..')
strip = lambda t: re.sub(r'\[[^\]]*\]', '', t).strip(); norm = lambda t: re.findall(r"[a-zñ0-9]+(?:-[a-zñ0-9]+)*", re.sub(r"['’‘]", '', t.lower()))
def L(f): return [(m[1], m[1].split(' (')[0], m[2]) for m in (re.match(r'([^:\[]+?):\s*(.*)', l.strip()) for l in open(f)) if m]
SM = [x for i in (1, 2, 3) for x in L(f'soft-mode_dialogue_part{i}.txt')]; TR = L('terms-and-conditions-trailer_dialogue.txt')
have = {tuple(norm(strip(t))) for _, _, t in TR}
old = {w for f in glob.glob('*_dialogue*.txt') + glob.glob('*_narration*.txt') if not f.startswith('soft-mode') for l in open(f) for w in norm(strip(l.split(':', 1)[-1]))}
own = {}
for _, n, t in TR: own.setdefault(n, set()).update(norm(strip(t)))
need, new = [], {}
seen = set()
for lab, n, t in SM:
    k = tuple(norm(strip(t)))
    if k in have or (n, k) in seen: continue
    seen.add((n, k)); need.append((lab, n, t))
    for w in k:
        if w not in old: new.setdefault(n, []).append(w)
words = {n: list(dict.fromkeys(w)) for n, w in new.items()}
print('lines needed', len(need), 'chars', sum(len(a) * 0 + len(t) for a, _, t in need)); print({n: len(w) for n, w in words.items()}, len({w for v in words.values() for w in v}))
for n in ('ALMA', 'REY', 'MS. VERA'):
    w = {x for _, m, t in SM if m == n for x in norm(strip(t))}; print(n, 'words', len(w), 'already said by same character', len(w & own.get(n, set())))
hit = [x for x in need if any(w not in old for w in norm(strip(x[2])))]; print('lines holding a new word', len(hit), sum(len(t) for _, _, t in hit))
def split(rows, name):
    P, cur = [], []
    for lab, _, t in rows:
        s = f'{lab}: {t}'
        if sum(len(c) + 2 for c in cur) + len(s) > 4400: P.append(cur); cur = []
        cur.append(s)
    P.append(cur)
    for i, p in enumerate(P, 1): f = f'soft-mode_{name}{f"_part{i}" if len(P) > 1 else ""}.txt'; open(f, 'w').write('\n\n'.join(p) + '\n'); print(f, len(p), sum(len(c) + 2 for c in p))
ids = {tuple(norm(strip(s['ln']))) for s in json.load(open(sys.argv[1]))['shots'] if s['ln']}
split([x for x in need if tuple(norm(strip(x[2]))) in ids], 'reels-lang')
split([x for x in need if tuple(norm(strip(x[2]))) not in ids], 'youtube-dagdag')
open('soft-mode_mga-bagong-salita.txt', 'w').write('MGA SALITANG WALA PA SA KAHIT ANONG SCRIPT\n\n' + '\n\n'.join(f'{n} ({len(w)})\n' + ', '.join(w) for n, w in words.items()) + '\n')
