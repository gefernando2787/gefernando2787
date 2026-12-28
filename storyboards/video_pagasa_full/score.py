# Full-series score: every cue is the theme song "Babalikan Kita" in a different dress. usage: score.py <ep> -> <out>/m<ep>.npy (float32 stereo, episode time)
import sys, json, re, numpy as np, scipy.signal as ss
from cues import CUES
EP = int(sys.argv[1]); OUT = sys.argv[2]
src = open('../theme_pagasa/theme.py').read(); a = src.index('def put('); b = src.index('# rain:')
SR = 48000; R = np.random.default_rng(EP); exec(src[a:b])
tl = json.load(open(f'../video_pagasa_ep{EP}/timeline.json')); SH = tl['shots']; IDS = [s['id'] for s in SH]; N = int((tl['total'] + 8) * SR); D = np.zeros((N, 2)); V = np.zeros((N, 2))
C_ = {}
def note(f, n, d, *k):   # cache: the same note is not synthesised twice
    d = round(max(.12, d), 1); q = (f.__name__, n, d, k)
    if q not in C_: C_[q] = f(n, 1.0) if f in (guitar, box) else f(n, d, 1.0, *k)
    return C_[q]
def pizz(n, d, v): t = tt(.5); return flt(ss.sawtooth(2 * np.pi * hz(n) * t), 1500) * np.exp(-t * 9) * np.minimum(1, t / .004) * v
def boom(v): t = tt(3.4); return (np.sin(2 * np.pi * (32 * t + 3.2 * (1 - np.exp(-9 * t)))) * np.exp(-t * 1.4) + flt(R.normal(0, 1, len(t)), 200) * np.exp(-t * 6) * 1.4) * v
def drum(v): t = tt(.7); return (np.sin(2 * np.pi * (64 * t + 4 * (1 - np.exp(-14 * t)))) * np.exp(-t * 6) + flt(R.normal(0, 1, len(t)), 800) * np.exp(-t * 32) * .5) * v
VERSE = ([(45, (57, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64)), (43, (55, 59, 62)), (45, (57, 60, 64)), (48, (55, 60, 64)), (38, (57, 62, 65)), (43, (55, 59, 62))],
  [[(0, 64), (1, 64), (2, 67), (3, 67), (4, 64), (5, 62), (6, 60), (8, 60), (9, 62), (10, 64), (11, 65), (12, 62), (13, 60)], [(0, 64), (1, 64), (2, 67), (3, 67), (4, 69), (5, 67), (6, 64), (7, 62), (8, 59), (9, 62), (10, 62), (11, 64), (13, 62)],
   [(0, 69), (1, 69), (2, 71), (3, 72), (5, 71), (6, 69), (7, 67), (8, 64), (9, 64), (10, 67), (11, 69), (12, 67)], [(0, 65), (1, 65), (2, 69), (3, 67), (4, 65), (5, 64), (6, 65), (8, 67), (9, 69), (10, 71), (11, 74)]])
CH = re.search(r"^CH = .*$", src, re.M)[0]; exec(CH); i = src.index('L = [['); j = src.index('cues = []'); exec(src[i:j])
CHOR = (CH, [[(k, n) for k, n, w in ln] for ln in L]); SC = [0, 2, 4, 5, 7, 9, 11]
def third(n):   # the tune two scale steps lower: C major becomes A minor
    o, p = divmod(n, 12); k = SC.index(p) if p in SC else 0; k -= 2; return 12 * (o + (k < 0) * -1) + SC[k % 7]
MIN = lambda S_: ([(third(r), tuple(third(c) for c in ch)) for r, ch in S_[0]], [[(k, third(n)) for k, n in ln] for ln in S_[1]])
low = lambda r: r - 12 if r > 43 else r
def cue(style, t0, t1, sec=0):
    d = t1 - t0
    if d < 1.2: return
    BPM = dict(box=66, piano=68, guitar=80, warm=84, sad=62, violin=60, light=104, uneasy=92, tense=60, drive=112, full=80)[style]; bar = 240 / BPM
    nb = max(1, round(d / bar)); bar = d / nb; e = bar / 8; mn = style in ('sad', 'uneasy', 'tense', 'drive', 'violin'); order = [VERSE, CHOR] if sec % 2 == 0 else [CHOR, VERSE]
    if style in ('full', 'violin'): order = [CHOR, CHOR]
    fin = nb - 1
    for q in range(nb):
        ch, ln = order[(q // 8) % 2]
        if mn: ch, ln = MIN((ch, ln))
        x = t0 + q * bar; rt, cc = ch[q % 8]; g = min(1, .75 + .06 * q); mel = [(k - 8 * (q % 2), n) for k, n in ln[(q % 8) // 2] if (k >= 8) == (q % 2 == 1)]
        md = [(k, n, ((mel[i + 1][0] if i + 1 < len(mel) else 8.5) - k) * e) for i, (k, n) in enumerate(mel)]; rest = (q // 2) % 4 == 3 and nb > 5   # let the tune breathe every fourth phrase
        P = lambda y, t, a, pan=0, rev=.4: put(y, t, a, pan, rev)
        if style == 'box':
            for k, n, l in md: P(note(box, n + 12, 1), x + k * e, .10, .1, .8)
            P(note(bow, low(rt), bar, .8, .9, 500, .0), x, .035); [P(note(piano, m, bar), x, .03, -.2) for m in cc[:2]]
        elif style in ('piano', 'sad', 'violin'):
            for k, m in enumerate((rt, cc[0], cc[1], cc[2])): P(note(piano, m - (12 if k == 0 and rt > 43 else 0), bar / 2), x + 2 * k * e + R.uniform(-.01, .01), (.13 if k == 0 else .06) * g, -.15)
            if not rest:
                for k, n, l in md:
                    if style == 'violin': P(note(bow, n + 12, l * .98, .09, .25, 3200), x + k * e, .10, .1, .8)
                    elif style == 'sad' and (q // 4) % 2: P(note(bow, n - 12, l * .98, .09, .25, 1900), x + k * e, .13, .05, .6)
                    else: P(note(piano, n + 12 * (style == 'sad'), l), x + k * e, .15 * g, .1, .5)
            if q >= 2 or style != 'piano': [P(note(bow, m, bar, .8, .9, 1300), x, .035 * g, p_, .8) for m, p_ in zip(cc, (-.5, 0, .5))]
        elif style in ('guitar', 'warm'):
            for k, m in enumerate((rt, cc[0], cc[1], cc[2], cc[1], cc[2], cc[1], cc[0])): P(note(guitar, m, 1), x + k * e + R.uniform(-.008, .008), (.15 if k == 0 else .09), -.25, .3)
            P(note(piano, low(rt), bar), x, .07)
            if not rest: [P(note(flute if style == 'warm' else piano, n, l), x + k * e, .05 if style == 'warm' else .12, .15, .6) for k, n, l in md]
            if style == 'warm': [P(note(bow, m, bar, .6, .8, 1700), x, .04 * g, p_, .7) for m, p_ in zip(cc, (-.5, 0, .5))]
        elif style in ('light', 'uneasy'):
            for k in range(0, 8, 2): P(note(pizz, (rt, cc[1], rt, cc[2])[k // 2] - (12 if k == 0 and rt > 45 else 0), 1), x + k * e, .10, -.3 + .2 * (k // 2), .25); P(note(pizz, cc[k // 2 % 3] + 12, 1), x + (k + 1) * e, .035, .3, .25)
            if not rest: [P(note(pizz, n + (0 if style == 'uneasy' else 12), 1), x + k * e, .13, .1, .4) or P(note(box, n + 12, 1), x + k * e, .025, .2, .6) for k, n, l in md]
            if style == 'uneasy': P(note(bow, low(rt), bar, .5, .5, 420), x, .06)
        elif style == 'tense':
            P(note(bow, 33 if q % 4 < 2 else 29, bar, .9, 1.2, 330, .0), x, .16, 0, .2); P(note(bow, 40 if q % 4 < 2 else 36, bar, 1.2, 1.2, 300), x, .06)
            if q >= 1: P(note(bow, (76, 76, 77, 76)[q % 4], bar, 1.4, .9, 2600), x, .012 + .01 * q / nb, .3, .9)
            if q % 2 == 1: [P(note(piano, n - 12, l * 1.5), x + k * e, .07, -.1, .9) for k, n, l in md[:3]]
            for k in (0, 1.2): P(note(drum_, 1, 1), x + k * e, .10 + .07 * q / nb, 0, .1)
        elif style == 'drive':
            for k in range(8): P(note(bow, (rt, cc[0], rt, cc[1], rt, cc[2], rt, cc[1])[k] - 0, e * .7, .02, .08, 1600), x + k * e, .075 * g, -.2 + .1 * (k % 4), .25)
            P(note(bow, low(rt), bar, .1, .3, 600), x, .08)
            if q % 8 >= 4: [P(note(bow, n, l, .06, .2, 2400), x + k * e, .07, .15, .6) for k, n, l in md]
            for k in (0, 3, 4, 6): P(note(drum_, 1, 1), x + k * e, (.22 if k == 0 else .13) * g, 0, .15)
        elif style == 'full':
            for k, m in enumerate((rt, cc[0], cc[1], cc[2], cc[1], cc[2], cc[1], cc[0])): P(note(guitar, m, 1), x + k * e, .09, -.3, .3)
            P(note(piano, low(rt), bar), x, .13); P(note(bow, low(rt), bar, .2, .4, 500), x, .09); [P(note(bow, m + o, bar, .4, .7, 2300), x, .05, p_, .8) for m, p_ in zip(cc, (-.5, 0, .5)) for o in (0, 12)]
            for k, n, l in md: P(note(bow, n, l, .07, .2, 2800), x + k * e, .10, .1, .7); P(note(piano, n, l), x + k * e, .12); P(note(bow, n - 12, l, .07, .2, 2000), x + k * e, .09, -.1, .6)
            for k in (0, 4): P(note(drum_, 1, 1), x + k * e, .22, 0, .2)
def drum_(n, d, v): return drum(v)
s_ = lambda k: next(s for s in SH if s['id'] == k)
B = np.zeros((N, 2))
for n, (k0, k1, style) in enumerate(CUES[EP]):
    if k1 == '+': k1 = [i for i in IDS if i[0] == k0[0]][-1]
    q = s_(k1)
    if (q.get('act') or '').startswith(('BLACK. Itu', 'TITLE')): q = SH[IDS.index(k1) - 1]
    t0, t1 = s_(k0)['start'] + .1, q['start'] + q['dur']
    if style == 'boom': D[:] = 0; V[:] = 0; put(boom(.5), t0 - .1, 1, 0, .5); B += D + .5 * V; continue
    D[:] = 0; V[:] = 0; cue(style, t0, t1, n + EP)
    i0, i1 = max(0, int((t0 - .1) * SR)), min(N, int((t1 + 1.4) * SR)); w = i1 - i0; ir_ = globals().get('IR')
    if ir_ is None: ir = R.normal(0, 1, (int(2.2 * SR), 2)); ti = np.arange(len(ir)) / SR; ir_ = np.stack([flt(ir[:, c], 4000) * np.exp(-ti * 2.8) * np.minimum(1, ti / .02) for c in (0, 1)], 1); ir_ /= np.sqrt((ir_ ** 2).sum(0)); IR = ir_
    seg = D[i0:i1] + .7 * np.stack([ss.fftconvolve(V[i0:i1, c], IR[:, c])[:w] for c in (0, 1)], 1)
    env = np.ones(w); f = int(1.5 * SR); env[-f:] = np.linspace(1, 0, f) ** 1.2; seg *= env[:, None]
    r = np.sqrt((seg ** 2).mean()) + 1e-9; seg *= dict(tense=.05, box=.05, piano=.062, sad=.07, violin=.065, guitar=.065, warm=.075, light=.06, uneasy=.055, drive=.085, full=.105)[style] / r   # level per mood
    B[i0:i1] += seg
m = np.stack([flt(B[:, c], 30, 'high') for c in (0, 1)], 1)[:int(tl['total'] * SR)]; m = np.tanh(m * 1.3) / 1.3; np.save(f'{OUT}/m{EP}.npy', m.astype(np.float32)); print(EP, 'ok peak', round(np.abs(m).max(), 2))
