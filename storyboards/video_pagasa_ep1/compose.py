# Original score + sound design for "Barangay Pag-asa" Episode 1 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
# every hit is placed from timeline.json. Writes music.wav and sfx.wav.
import json, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR); S = {s['id']: s for s in tl['shots']}
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']; R = np.random.default_rng(7)
M = np.zeros((N + 12 * SR, 2)); X = np.zeros((N + 12 * SR, 2))
def put(B, y, t, a=1.0, pan=0.0):
    i = max(0, int(t * SR)); y = y[:len(B) - i]; B[i:i + len(y), 0] += y * a * np.sqrt((1 - pan) / 2) * 1.414; B[i:i + len(y), 1] += y * a * np.sqrt((1 + pan) / 2) * 1.414
hz = lambda n: 440 * 2 ** ((n - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
lp = lambda y, f, o=2: ss.lfilter(*ss.butter(o, f / (SR / 2)), y); hp = lambda y, f: ss.lfilter(*ss.butter(2, f / (SR / 2), 'high'), y); bp = lambda y, a, b: ss.lfilter(*ss.butter(2, [a / (SR / 2), b / (SR / 2)], 'band'), y)
def piano(n, d=2.0, v=.3):
    t = tt(d + 2); f = hz(n); y = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * t) / k ** 1.5 * np.exp(-t * (.9 + .5 * k)) for k in range(1, 8)); return y * np.minimum(1, t / .004) * np.exp(-np.maximum(0, t - d) * 4) * v
def strings(n, d, v=.1, att=.6, rel=.8, bright=2200, trem=0):
    t = tt(d + rel); y = np.zeros(len(t))
    for c in (-.09, -.03, .04, .1): f = hz(n + c); y += ss.sawtooth(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * (4.7 + c * 3) * t) * .02 + R.uniform(0, 6))
    y = lp(y, min(bright, 9000)) * np.minimum(1, t / att) * np.clip((d + rel - t) / rel, 0, 1) * v / 4
    return y * (1 - .55 * (np.sin(2 * np.pi * trem * t) > 0)) if trem else y
def choir(n, d, v=.08):
    t = tt(d + 1.2); y = sum(ss.sawtooth(2 * np.pi * hz(n + c) * t + .05 * np.sin(2 * np.pi * 5.1 * t + c * 9)) for c in (-.12, 0, .11)); y = bp(y, 500, 900) + .7 * bp(y, 950, 1350) + .2 * bp(y, 2400, 3000); return y * np.minimum(1, t / .7) * np.clip((d + 1.2 - t) / 1.2, 0, 1) * v
def stab(n, v=.12): t = tt(.32); return lp(ss.sawtooth(2 * np.pi * hz(n) * t) + ss.sawtooth(2 * np.pi * hz(n + .07) * t), 2600) * np.exp(-t * 11) * np.minimum(1, t / .005) * v
def boom(v=.9, d=3.2, f0=62): t = tt(d); return (np.sin(2 * np.pi * (32 * t + (f0 - 32) / 9 * (1 - np.exp(-9 * t)))) * np.exp(-t * 1.5) + lp(R.normal(0, 1, len(t)), 220) * np.exp(-t * 6) * 1.6) * v
def taiko(v=.5): t = tt(.8); return (np.sin(2 * np.pi * (70 * t + 5 * (1 - np.exp(-14 * t)))) * np.exp(-t * 6) + lp(R.normal(0, 1, len(t)), 900) * np.exp(-t * 32) * .6) * v
def braam(n=26, v=.5, d=2.6): t = tt(d); y = sum(ss.sawtooth(2 * np.pi * hz(n + o + c) * t) for o in (0, 7, 12) for c in (-.08, .08)); env = np.minimum(1, t / .04) * np.exp(-t * 1.1); return np.tanh(lp(y, 900) * .5) * env * v
def riser(d, v=.25): t = tt(d); w = R.normal(0, 1, len(t)); out = np.zeros(len(t)); k = 12
    # noise that opens up plus a climbing tone
def riser(d, v=.25):
    t = tt(d); p = t / d; w = hp(R.normal(0, 1, len(t)), 900) * p ** 3 * .35; tone = np.sin(2 * np.pi * np.cumsum(120 * 2 ** (p * 3)) / SR) * p ** 2 * .4; return (w + tone) * v
def bell(n, v=.1): t = tt(4); return sum(np.sin(2 * np.pi * hz(n) * r * t) * a * np.exp(-t * d) for r, a, d in ((1, 1, 1), (2, .5, 1.6), (3.01, .25, 2.4), (4.2, .1, 3))) * v
def heart(t0, t1, v=.45, bpm=72):
    x = t0
    while x < t1: put(M, taiko(v) * .8, x); put(M, taiko(v * .6) * .8, x + .22); x += 60 / bpm
def drone(t0, t1, n=26, v=.13): put(M, lp(strings(n, t1 - t0, 1, 1.2, .5, 300) + strings(n + 7, t1 - t0, .5, 1.5, .5, 260), 420) * v * 3, t0)

def bars(t0, t1, prog, lead, v=.1, swell=.02, arp=6, pv=.26):
    """slow piano + strings: prog = (root, chord), lead = notes per bar"""
    n = len(prog); bar = (t1 - t0) / n
    for i, (r, ch) in enumerate(prog):
        x = t0 + i * bar; put(M, piano(r, bar, pv * 1.1), x); put(M, piano(r - 12, bar, pv * .6), x)
        for k in range(arp): put(M, piano(ch[(0, 1, 2, 1)[k % 4]], bar / 4, pv * .4), x + k * bar / arp + R.uniform(-.01, .01), 1, -.25)
        for k, m in enumerate(lead[i % len(lead)]):
            if m: put(M, piano(m, bar / 2, pv), x + k * bar / len(lead[i % len(lead)]), 1, .15)
        for m in (r, ch[0], ch[2]): put(M, strings(m, bar, v * .35 + swell * i / 3, .9, .9, 1500 + 90 * i), x)
def tension(k0, k1, hi=74, v=.045): a, b = st(k0), en(k1); put(M, strings(hi, b - a, v, min(3, (b - a) * .5), .2, 3000, 10), a); put(M, strings(hi + 1, (b - a) * .6, v * .8, 1.5, .2, 3000, 10), a + (b - a) * .4)
def hum(k0, k1, r=26, v=.13): drone(st(k0), en(k1), r, v)
# ---- 1 hook: rain, drone, a door that should stay shut ----
hum('1a', '1g', 26, .15); put(M, boom(.7), .05); put(M, bell(74, .1), .6)
for i, n in enumerate((62, 65, 69, 68)): put(M, piano(n, 2, .2), st('1b') + .2 + i * 1.15)
put(M, piano(61, 3, .22), st('1d') + .1); put(M, boom(.95), st('1e')); put(M, braam(26, .4), st('1e')); tension('1e', '1g', 74, .05); heart(st('1f'), en('1g') - .4, .36, 76); put(M, riser(S['1g']['dur'], .4), st('1g'))
x = st('1h'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 gossip: light pizzicato that slowly sours ----
def pizz(t0, t1, prog, mel=None, v=.07, b=.44):
    x, i = t0, 0
    while x < t1 - .3:
        r, ch = prog[i % len(prog)]; put(M, piano(r, .5, .24), x); put(M, stab(r, v), x)
        for k in range(1, 4): put(M, stab(ch[k % 3], v * .8), x + k * b, 1, .3 * (-1) ** k)
        if mel:
            for k, m in enumerate(mel[i % len(mel)]):
                if m and x + k * b < t1 - .2: put(M, piano(m, b, .17), x + k * b, 1, .15)
        x += 4 * b; i += 1
SUN = [(43, (59, 62, 67)), (40, (59, 64, 67)), (48, (60, 64, 67)), (50, (57, 62, 66))]
pizz(st('2a') + .1, en('2d'), SUN, [(71, 0, 74, 79), (78, 76, 71, 0), (72, 0, 76, 79), (78, 0, 74, 0)])
hum('2e', '2f', 28, .12); put(M, piano(64, 3, .24), st('2e') + .3); put(M, piano(63, 3, .22), st('2e') + 2); tension('2f', '2f', 71, .035)
for i, n in enumerate((64, 67, 71, 70)): put(M, piano(n, 1.6, .2), st('2f') + .3 + i * 1.3)
pizz(st('2g') + .1, en('2h'), [(40, (59, 64, 67)), (45, (60, 64, 69)), (47, (59, 63, 66))], [(71, 0, 67, 0), (72, 0, 69, 0), (71, 0, 0, 0)])
for n in (52, 59, 64): put(M, strings(n, en('2j') - st('2i'), .05, 1, 1), st('2i'))
put(M, piano(67, 2, .22), st('2i') + .4); put(M, piano(64, 2, .2), st('2j') + .4); put(M, piano(63, 2.5, .2), st('2j') + 2); put(M, boom(.5), st('2k')); hum('2k', '2l', 28, .13); put(M, strings(75, en('2l') - st('2k'), .035, 3, .3, 2800, 8), st('2k'))
# ---- 3 the questions: ticking ostinato, then the click of a post ----
pizz(st('3a') + .1, en('3b'), [(40, (59, 64, 67)), (39, (59, 63, 66)), (38, (57, 62, 65)), (35, (59, 63, 66))], None, .075, .4); hum('3a', '3b', 28, .09)
hum('3c', '3d', 25, .15); tension('3c', '3c', 73, .05); heart(st('3c') + .2, en('3c'), .34, 92)
for i, n in enumerate((61, 64, 68)): put(M, piano(n, 2, .2), st('3d') + .3 + i * 1.2)
put(M, boom(.75), st('3e')); put(M, braam(28, .28, 2), st('3e')); pizz(st('3f'), en('3h'), [(40, (59, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (47, (59, 63, 66))], [(71, 0, 70, 71), (0, 74, 0, 71), (72, 0, 71, 69), (71, 0, 0, 0)], .07, .42)
hum('3i', '3k', 28, .13); tension('3i', '3k', 71, .04); put(M, boom(.55), st('3j')); put(M, boom(.8), st('3k')); put(M, piano(76, 3, .2), st('3l') + .2); put(M, piano(71, 3, .18), st('3l') + 1.5); put(M, piano(72, 3, .18), st('3l') + 2.8)
for n in (45, 60, 64): put(M, strings(n, S['3l']['dur'], .045, 1, .6), st('3l'))
put(M, boom(1.0, 4), st('3m')); hum('3m', '3m', 23, .2); put(M, strings(82, S['3m']['dur'] - .6, .045, 2, .1, 3500, 12), st('3m')); heart(st('3m') + .5, en('3m') - .6, .42, 60); put(M, riser(S['3m']['dur'], .35), st('3m'))
# ---- 4 Lolo Ising: the warm theme (his waiting tune comes back in Seq 6) ----
WARMP = [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (41, (60, 65, 69)), (43, (62, 65, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71))]
WL = [(76, 79), (74, 71), (72, 76), (69, 72), (79, 84), (83, 79), (81, 77), (74, 77), (76, 72), (77, 81), (84, 83), (79, 86)]
bars(st('4a') + .2, en('4g'), WARMP, WL, .1, .012)
put(M, boom(.7), st('4h')); put(M, braam(28, .25, 1.8), st('4h')); hum('4h', '4i', 28, .13); tension('4h', '4i', 71, .04)
bars(st('4j'), en('4k'), [(41, (60, 65, 69)), (43, (62, 67, 71)), (40, (59, 64, 67))], [(72, 76), (74, 71), (71, 67)], .1, .02, 4, .24)
# ---- 5 the petition: heavy strings ----
b = .5; x, i = st('5a'), 0; HP = [(40, (59, 64, 67)), (36, (60, 64, 67)), (45, (60, 64, 69)), (35, (59, 63, 66))]
while x < en('5e') - .4:
    r, ch = HP[i % 4]; put(M, taiko(.3), x); put(M, taiko(.18), x + 3 * b)
    for k in range(4): put(M, stab(ch[k % 3] - 12, .085), x + k * b, 1, .2 * (-1) ** k)
    for n in (r, ch[0]): put(M, strings(n, 4 * b, .055, .3, .4, 1800), x)
    x += 4 * b; i += 1
put(M, boom(.9), st('5f')); hum('5f', '5k', 28, .15); put(M, riser(S['5f']['dur'], .25), st('5f')); tension('5f', '5h', 71, .045); heart(st('5g'), en('5h'), .3, 70)
put(M, boom(1.0), st('5i')); put(M, braam(28, .42), st('5i'))
bars(st('5j'), en('5l'), [(40, (59, 64, 67)), (36, (60, 64, 67)), (45, (60, 64, 69)), (35, (59, 63, 66))], [(83, 79), (76, 79), (72, 76), (75, 71)], .16, .02, 4, .24)
bars(st('5m'), en('5n'), [(40, (59, 64, 67)), (36, (60, 64, 67)), (45, (60, 64, 69)), (35, (59, 63, 66))], [(71, 67), (64, 67), (69, 72), (71, 0)], .1, .01, 4, .24)
# ---- 6 the photograph ----
hum('6a', '6d', 28, .13)
for i, (r, a, c) in enumerate(((40, 67, 71), (36, 67, 72), (45, 69, 72), (35, 66, 71))):
    y = st('6a') + i * (en('6c') - st('6a')) / 4; d = (en('6c') - st('6a')) / 4
    for n in (r, a - 12, c - 12): put(M, strings(n, d, .06 + .01 * i, .8, .8, 1700), y)
    put(M, piano(a, d, .2), y + .2); put(M, piano(c + (12 if i == 1 else 0), d, .2), y + d * .55)
put(M, riser(.9, .4), st('6d') - .9); put(M, boom(1.1, 4), st('6d') + .25)
for i, n in enumerate((76, 79, 74, 71, 72, 76, 69, 72, 79, 84)): put(M, bell(n, .07), st('6e') + .3 + i * (en('6g') - st('6e') - .6) / 10); put(M, piano(n, 1.6, .17), st('6e') + .3 + i * (en('6g') - st('6e') - .6) / 10)   # Ising's waiting tune, as a music box
for n in (48, 55, 64): put(M, strings(n, en('6g') - st('6e'), .035, 4, .6, 1800), st('6e'))
put(M, boom(.9), st('6h')); hum('6h', '6k', 28, .15); tension('6h', '6i', 71, .05); put(M, riser(en('6i') - st('6h'), .5), st('6h'))
for k in np.arange(0, S['6i']['dur'] - .1, .4): put(M, taiko(.28 + .08 * k), st('6i') + k)
put(M, strings(76, en('6j') - st('6j'), .06, .8, .5, 2500), st('6j')); put(M, strings(67, en('6j') - st('6j'), .06, .8, .5, 2000), st('6j')); heart(st('6j') + .2, en('6k') - .3, .4, 56); tension('6k', '6k', 74, .05)
x = st('6l'); put(M, boom(1.25, 4), x + .1); put(M, braam(28, .55, 3), x + .1)
for n in (40, 52, 59, 64, 67, 71): put(M, strings(n, S['6l']['dur'] - .1, .1, .1, .1, 3500), x); put(M, choir(n + 12 if n < 59 else n, S['6l']['dur'] - .2, .11), x)
put(M, riser(1.6, .4), en('6l') - 1.6); x = st('6m'); put(M, boom(1.2, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int(en('6l') * SR), int((st('6m') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
# ---- sound design ----
nz = lambda d, lo, hi: bp(R.normal(0, 1, int(d * SR)), lo, hi)
def fade(y, i=.25, o=.3): t = np.arange(len(y)) / SR; return y * np.minimum(1, t / i) * np.clip((len(y) / SR - t) / o, 0, 1)
for a, b_, v in (('1a', '1g', .055), ('6a', '6d', .055), ('6e', '6g', .03), ('6h', '6l', .055)):
    for lo, hi, p in ((700, 7000, -.2), (500, 5000, .2)): put(X, fade(nz(en(b_) - st(a), lo, hi), .4, .2), st(a), v, p)
def thunder(v=.5): t = tt(3.2); return lp(R.normal(0, 1, len(t)), 170) * np.exp(-t * 1.2) * (1 + .7 * np.sin(2 * np.pi * 3.1 * t + 1)) * v * 2.2 + hp(R.normal(0, 1, len(t)), 1500) * np.exp(-t * 14) * v * .25
for k, d in (('1a', 2.2), ('1b', 1.1), ('1e', .15), ('1g', 2.4), ('6a', 2.0), ('6d', .3), ('6h', .8), ('6i', 1.2), ('6k', .2), ('6l', .1), ('6l', 1.6)): put(X, thunder(.42), st(k) + d)
def knock(v=.8): t = tt(.35); return (np.sin(2 * np.pi * 95 * t) * np.exp(-t * 20) + bp(R.normal(0, 1, len(t)), 200, 1400) * np.exp(-t * 45) * 1.4) * v
def click(v=.3): t = tt(.05); return hp(R.normal(0, 1, len(t)), 2500) * np.exp(-t * 150) * v
def whoosh(v=.2, d=.5): t = tt(d); return bp(R.normal(0, 1, len(t)), 400, 5000) * np.sin(np.pi * t / d) ** 3 * v
for k in ('1e', '2a', '3a', '3e', '4a', '4h', '5a', '5f', '5i', '6a', '6l'): put(X, whoosh(), max(0, st(k) - .25))
def engine(d, v=.09, f=46): t = tt(d); return fade(lp(ss.square(2 * np.pi * f * t) + R.normal(0, .8, len(t)), 420) * (1 + .5 * np.sin(2 * np.pi * f / 2 * t)), .4, .6) * v
put(X, engine(S['1a']['dur']), st('1a')); put(X, engine(en('1d') - st('1b'), .04), st('1b')); put(X, engine(S['5e']['dur'], .06), st('5e'))
m = engine(S['3c']['dur'], .16, 62); n = len(m); p = np.exp(-((np.arange(n) / n - .4) / .22) ** 2); put(X, m * p, st('3c'))   # the motorbike that passes
t_ = en('2l') - .95
for j in range(3): put(X, click(.5), t_ + j * .27); put(X, knock(.22), t_ + j * .27)   # three locks
put(X, knock(.35), st('2l') + .15); put(X, click(.45), st('3k') + 2.6); t = tt(.7); put(X, (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1320 * t) * (t > .1)) * np.exp(-t * 7) * .12, st('3k') + 2.65)   # post sent
for j in range(6): put(X, click(.2), st('3l') + .4 + j * .45)
def paper(d=.5, v=.12): t = tt(d); return hp(R.normal(0, 1, len(t)), 3000) * (np.sin(2 * np.pi * 9 * t) > -.2) * np.sin(np.pi * t / d) * v
for k in ('2e', '5a', '5b', '5c', '6e'): put(X, paper(), st(k) + .15)
for j in range(9): put(X, paper(.22, .07), st('5b') + .5 + j * .3)
put(X, knock(1.0), st('6d') + .25); put(X, nz(.35, 500, 5000) * np.exp(-tt(.35) * 12) * .5, st('6d') + .27)   # the bag hits wet ground
def step(v=.16): t = tt(.12); return lp(R.normal(0, 1, len(t)), 900) * np.exp(-t * 40) * v
for k, d in (('1b', .5), ('4h', .24), ('6a', .48), ('6i', .24)):
    for y in np.arange(st(k) + .1, en(k) - .1, d): put(X, step(.3 if k in ('4h', '6i') else .16), y)
def chirp(x):
    for j in range(3): t = tt(.09); put(X, np.sin(2 * np.pi * (3200 + 900 * np.sin(2 * np.pi * 11 * t)) * t) * np.sin(np.pi * t / .09) * .035, x + j * .13, 1, .5)
for a, b_, d in (('2a', '2e', 1.9), ('2g', '2k', 2.3), ('3a', '3a', 1.8), ('3f', '3h', 2.2), ('4a', '4g', 2.6), ('5a', '5e', 2.4)):
    for x in np.arange(st(a) + .3, en(b_) - .4, d): chirp(x)
def crickets(a, b): t = tt(b - a); put(X, np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 14 * t) > .6) * (np.sin(2 * np.pi * .7 * t) > -.2) * .011, a)
for a, b_ in (('2f', '2f'), ('3c', '3d'), ('3i', '3j'), ('3l', '3l'), ('5n', '5n')): crickets(st(a), en(b_))
def murmur(d, v=.05): t = tt(d); return fade(sum(bp(R.normal(0, 1, len(t)), f, f * 1.5) * np.clip(np.sin(2 * np.pi * (2.3 + j * .6) * t + j) + .3, 0, 1) for j, f in enumerate((260, 420, 700, 1000))), .5, .5) * v
put(X, murmur(S['2a']['dur']), st('2a')); put(X, murmur(S['3f']['dur']), st('3f')); put(X, murmur(en('5g') - st('5f')), st('5f'))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
