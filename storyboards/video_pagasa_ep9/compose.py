# Original score + sound design for "Barangay Pag-asa" Episode 9 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
SAD = [(40, (59, 64, 67)), (36, (60, 64, 67)), (45, (60, 64, 69)), (35, (59, 63, 66))]
def ising(k0, k1, notes=(76, 79, 74, 71, 72, 76, 69, 72), v=.06):   # Ising's waiting tune, as a music box
    a, d = st(k0) + .3, (en(k1) - st(k0) - .6) / len(notes)
    for i, n in enumerate(notes): put(M, bell(n, v), a + i * d); put(M, piano(n, 1.6, v * 2.3), a + i * d)
WP = [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (41, (60, 65, 69)), (43, (62, 65, 71))]
WL = [(76, 79), (74, 71), (72, 76), (69, 72), (79, 84), (83, 79), (81, 77), (74, 77)]
def warm(k0, k1, v=.1, pv=.23, off=0):
    n = max(1, round((en(k1) - st(k0)) / 2.5)); bars(st(k0) + .1, en(k1), [WP[(i + off) % 8] for i in range(n)], WL[off:] + WL[:off], v, .012, 5, pv)
def kahon(k0, k1, notes, v=.07, slow=1):
    a, d = st(k0) + .2, (en(k1) - st(k0) - .4) / len(notes)
    for i, n in enumerate(notes):
        if n: put(M, bell(n, v), a + i * d * slow); put(M, piano(n - 12, 1.4, v * 1.9), a + i * d * slow)

ULAN = (67, 69, 67, 64, 62, 64, 60, 62)   # the volunteer's lullaby (own melody)
def himig(t0, d, notes=ULAN, v=.06, oct=12, pv=2.2):
    for i, n in enumerate(notes): put(M, bell(n + oct, v), t0 + i * d / len(notes)); put(M, piano(n + oct, 1.6, v * pv), t0 + i * d / len(notes))
# ---- 1 hook: the river is here, and one old man will not move ----
put(M, boom(1.1, 4), st('1a') + .1); put(M, braam(25, .34, 3), st('1a') + .1); hum('1a', '1e', 25, .13)
for q in np.arange(st('1a') + .5, en('1c'), .5): put(M, taiko(.2 + .1 * (int(q * 2) % 4 == 0)), q)
tension('1b', '1c', 73, .04); put(M, strings(45, S['1d']['dur'], .07, 1, .8, 1400), st('1d')); put(M, piano(64, 4, .2), st('1d') + .3); put(M, piano(60, 4, .18), st('1d') + 2.6); put(M, strings(48, S['1e']['dur'], .06, 1, .8, 1500), st('1e'))
ising('1f', '1f', (76, 79, 74, 71, 72), .06); put(M, strings(33, S['1f']['dur'], .07, 1, .3, 700), st('1f')); put(M, riser(1.6, .35), en('1f') - 1.6)
x = st('1g'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 3.7, .08, .15, 1, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.5, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 everyone out: quick drums, warm chords, then a cold note ----
P3 = [(40, (59, 64, 67)), (36, (60, 64, 67)), (43, (59, 62, 67)), (38, (57, 62, 66))]
def martsa(t0, t1, g0=.3, g1=.8, step_=.5):
    for i, q in enumerate(np.arange(t0, t1 - .1, step_)):
        g = g0 + (g1 - g0) * (q - t0) / (t1 - t0); put(M, taiko(.14 + .34 * g), q)
        if i % 4 == 3: put(M, taiko(.1 + .22 * g), q + step_ / 2)
        if i % 8 == 0:
            r, ch = P3[(i // 8) % 4]; L = min(8 * step_, t1 - q)
            for n in (r, ch[0], ch[2]): put(M, strings(n, L, .03 + .06 * g, .4, .4, 1300 + 1500 * g), q)
            if g > .5: put(M, piano(ch[1] + 12, 3, .2), q); put(M, choir(ch[1], L, .05 * g), q)
martsa(st('2a'), en('2c'), .3, .7); warm('2d', '2d', .1, .2, 2); put(M, piano(60, 4, .18), st('2e') + .4); put(M, strings(53, S['2e']['dur'], .06, 1, .6, 1600), st('2e'))
for i in range(12): put(M, stab((60, 64, 67, 72)[i % 4], .06 + i * .006), st('2f') + 1 + i * .48)
put(M, strings(48, S['2f']['dur'], .07, 1.5, .5, 1800), st('2f')); put(M, riser(3, .22), en('2f') - 3); hum('2g', '2h', 25, .13); put(M, piano(58, 4, .2), st('2g') + 3.1)
heart(st('2h') + .1, en('2h') - .2, .32, 76); tension('2h', '2h', 73, .04)
# ---- 3 the man who runs: one lonely guitar-like piano ----
bars(st('3a') + .1, en('3a'), [(45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 72), (69, 72)], .06, .01, 4, .2); hum('3b', '3b', 26, .1)
kahon('3c', '3c', (72, 76, 79, 76, 77, 74, 72, 71, 72), .06); put(M, strings(53, S['3c']['dur'], .06, 1.2, .8, 1500), st('3c')); bars(st('3d') + .1, en('3d'), [(38, (57, 62, 65)), (45, (60, 64, 69))], [(74, 69), (72, 69)], .13, .02, 4, .22)
put(M, boom(1.1, 3), st('3e') + .05); put(M, riser(S['3e']['dur'] - 1.5, .42), st('3e') + 1.5); tension('3e', '3e', 74, .04)
# ---- 4 one is missing ----
put(M, piano(64, 3, .16), st('4a') + .3); put(M, piano(62, 3, .16), st('4a') + 2.4); put(M, strings(82, S['4b']['dur'], .03, 2, .2, 3500, 12), st('4b')); put(M, boom(1.0), st('4c')); put(M, strings(62, S['4c']['dur'], .1, .1, .5, 2600, 10), st('4c'))
kahon('4d', '4d', (72, 74, 76, 72, 71, 69), .05); hum('4d', '4d', 25, .1); put(M, piano(57, 4, .22), st('4e') + .5); hum('4e', '4g', 25, .14); heart(st('4e') + .5, en('4e'), .3, 84); heart(st('4f'), st('4g') + 2.2, .42, 108); put(M, riser(2.35, .42), st('4g')); x = st('4g') + 2.35; put(M, boom(1.25, 4), x); put(M, braam(23, .36, 3), x)
# ---- 5 in the dark: almost nothing but rain ----
put(M, strings(45, S['5a']['dur'], .06, 1.5, .8, 1300), st('5a')); put(M, piano(60, 4, .16), st('5a') + 2.6); ising('5b', '5b', (76, 79, 74, 71), .055); put(M, strings(41, S['5b']['dur'], .06, 1, .6, 1300), st('5b'))
martsa(st('5c'), en('5d'), .3, .6, .44); tension('5c', '5d', 74, .035); hum('5e', '5h', 23, .09); himig(st('5f') + .5, S['5f']['dur'] - .8, ULAN, .03); heart(st('5g') + .3, en('5h') - .4, .26, 58); put(M, strings(81, S['5g']['dur'] + 2, .025, 4, .2, 3200, 9), st('5g'))
x = st('5i') + .72; put(M, boom(1.2, 4), x)
for n in (45, 57, 64, 69, 76): put(M, strings(n, en('5i') - x, .09, .1, .8, 3000), x); put(M, choir(n, en('5i') - x, .05), x)
for n in (57, 60, 64): put(M, strings(n, S['5j']['dur'], .05, .8, .9, 1700), st('5j'))
put(M, piano(76, 4, .22), st('5j') + .6)
# ---- 6 the hand: the whole orchestra ----
x = st('6a'); put(M, riser(1.9, .3), x); put(M, boom(1.1, 4), x + 1.9); martsa(st('6a') + 1.9, en('6b'), .5, .9); martsa(st('6c'), en('6c'), .7, 1.15)
for i, k in enumerate((0, 1.1, 2.4, 3.7, 4.85)): put(M, piano((64, 67, 69, 72, 76)[i], 2.5, .26), st('6c') + .6 + k); put(M, boom(.35, 1.2), st('6c') + .6 + k)
warm('6d', '6d', .1, .2, 2); put(M, riser(1.4, .3), en('6d') - 1.0); put(M, braam(24, .34), st('6e') + .1); martsa(st('6e'), en('6e'), .8, 1, .25); put(M, boom(1.25, 4), st('6f') + .1); put(M, stab(57, .25), st('6f') + .1)
put(M, piano(64, 5, .2), st('6g') + .4); put(M, piano(60, 5, .2), st('6g') + 2.6); put(M, strings(45, S['6g']['dur'], .05, 1.5, .4, 1300), st('6g'))
bars(st('6h'), en('6h'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(77, 81), (79, 83)], .24, .05, 6, .28); martsa(st('6h') + 2.6, en('6h'), .6, 1.1)
x = st('6i'); bars(x, en('6i'), [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(79, 84), (83, 79), (84, 88), (86, 84)], .28, .02, 6, .3); put(M, boom(1.2, 4), x)
for n in (60, 64, 67, 72): put(M, choir(n, S['6i']['dur'], .06), x)
martsa(x, en('6i') - .8, .8, .6)
# ---- 7 morning ----
warm('7a', '7a', .12, .24, 0); pizz(st('7b') + .05, en('7b'), SUN, [(79, 0, 83, 0), (84, 0, 0, 0)], .05, .42); warm('7c', '7c', .07, .18, 2); put(M, piano(57, 5, .2), st('7d') + .4); put(M, piano(56, 5, .18), st('7d') + 2.4); hum('7d', '7d', 26, .1); put(M, strings(69, S['7d']['dur'], .03, 2.5, .1, 2500, 8), st('7d'))
put(M, bell(76, .09), st('7e') + .9); put(M, strings(52, S['7e']['dur'], .06, 1, .6, 1500), st('7e')); put(M, strings(76, S['7e']['dur'] + S['7f']['dur'], .025, 4, .3, 3000, 9), st('7e')); put(M, piano(64, 4, .2), st('7f') + .5); heart(st('7f') + .3, en('7f') - .2, .3, 80); put(M, riser(2.2, .24), en('7f') - 2.2)
x = st('7h'); put(M, boom(1.25, 4), x + .05); put(M, braam(26, .34, 3), x + .05); put(M, strings(38, S['7h']['dur'], .08, .3, .3, 1200), x); put(M, strings(81, S['7h']['dur'], .04, 3, .05, 3500, 12), x); heart(x + 1.2, en('7h') - .3, .36, 60); put(M, riser(3.2, .42), en('7h') - 3.2); put(M, piano(57, 4, .24), x + 3.0)
x = st('7i'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

def hold(t0, t1, fl=.0, r=16):   # the music stops
    a, b_ = int(t0 * SR), int(t1 * SR); M[a:b_] *= np.maximum(fl, np.exp(-np.arange(b_ - a) / SR * r))[:, None]
hold(st('4b') + 1.55, en('4b'), .06, 12); hold(st('4g') + 3.6, st('5a') + .1, .15, 5); hold(en('5h') - .35, st('5i') + .7, 0, 25); hold(en('7f') - .02, en('7g'), 0, 14); hold(en('7h') - .02, st('7i') + .33, 0, 18)
# ---- sound design ----
nz = lambda d, lo, hi: bp(R.normal(0, 1, int(d * SR)), lo, hi)
def fade(y, i=.25, o=.3): t = np.arange(len(y)) / SR; return y * np.minimum(1, t / i) * np.clip((len(y) / SR - t) / o, 0, 1)
def thunder(v=.5): t = tt(3.2); return lp(R.normal(0, 1, len(t)), 170) * np.exp(-t * 1.2) * (1 + .7 * np.sin(2 * np.pi * 3.1 * t + 1)) * v * 2.2 + hp(R.normal(0, 1, len(t)), 1500) * np.exp(-t * 14) * v * .25
def knock(v=.8): t = tt(.35); return (np.sin(2 * np.pi * 95 * t) * np.exp(-t * 20) + bp(R.normal(0, 1, len(t)), 200, 1400) * np.exp(-t * 45) * 1.4) * v
def click(v=.3): t = tt(.05); return hp(R.normal(0, 1, len(t)), 2500) * np.exp(-t * 150) * v
def whoosh(v=.2, d=.5): t = tt(d); return bp(R.normal(0, 1, len(t)), 400, 5000) * np.sin(np.pi * t / d) ** 3 * v
def engine(d, v=.09, f=46): t = tt(d); return fade(lp(ss.square(2 * np.pi * f * t) + R.normal(0, .8, len(t)), 420) * (1 + .5 * np.sin(2 * np.pi * f / 2 * t)), .4, .6) * v
def paper(d=.5, v=.12): t = tt(d); return hp(R.normal(0, 1, len(t)), 3000) * (np.sin(2 * np.pi * 9 * t) > -.2) * np.sin(np.pi * t / d) * v
def step(v=.16): t = tt(.12); return lp(R.normal(0, 1, len(t)), 900) * np.exp(-t * 40) * v
def chirp(x):
    for j in range(3): t = tt(.09); put(X, np.sin(2 * np.pi * (3200 + 900 * np.sin(2 * np.pi * 11 * t)) * t) * np.sin(np.pi * t / .09) * .035, x + j * .13, 1, .5)
def crickets(a, b): t = tt(b - a); put(X, np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 14 * t) > .6) * (np.sin(2 * np.pi * .7 * t) > -.2) * .011, a)
def murmur(d, v=.05): t = tt(d); return fade(sum(bp(R.normal(0, 1, len(t)), f, f * 1.5) * np.clip(np.sin(2 * np.pi * (2.3 + j * .6) * t + j) + .3, 0, 1) for j, f in enumerate((260, 420, 700, 1000))), .5, .5) * v
def steps(k, gap, v=.16, k1=None):
    for y in np.arange(st(k) + .1, en(k1 or k) - .1, gap): put(X, step(v), y)
def clang(f=1900, v=.3): t = tt(.9); return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) * a for r, a, d in ((1, 1, 7), (1.51, .7, 9), (2.37, .5, 13), (3.1, .3, 18))) * v + hp(R.normal(0, 1, len(t)), 2500) * np.exp(-t * 60) * v
def pencil(t0, n, v=.07):
    for j in range(n): put(X, paper(.11, v), t0 + j * .13)
def ting(v=.12): t = tt(1.0); return (np.sin(2 * np.pi * 1568 * t) * np.exp(-t * 6) + np.sin(2 * np.pi * 2349 * t) * np.exp(-np.maximum(0, t - .09) * 6) * (t > .09)) * v
def pop(v=.2): t = tt(.12); return np.sin(2 * np.pi * (420 * t + 1500 * t * t)) * np.exp(-t * 26) * v
def basag(v=.5): t = tt(1.3); return (hp(R.normal(0, 1, len(t)), 2200) * np.exp(-t * 16) + sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * .35 for f, d in ((2100, 9), (3170, 11), (4390, 14), (5230, 12)))) * v
def clap(d, v=.05): t = tt(d); y = np.zeros(len(t)); n = int(d * 26); return fade(sum(np.roll(np.pad(bp(R.normal(0, 1, 1400), 900, 3500) * np.exp(-np.arange(1400) / 260), (0, max(0, len(t) - 1400))), R.integers(0, len(t))) for _ in range(n)), .3, .5) * v
def rain(a, b, v=.09): put(X, fade(bp(R.normal(0, 1, int((b - a) * SR)), 900, 6500), .4, .4) * v, a)
def horn(v=.16, f=310): t = tt(.7); return fade(lp(ss.sawtooth(2 * np.pi * f * t) + ss.sawtooth(2 * np.pi * f * 1.26 * t), 1800), .03, .12) * v
def apoyS(a, b, v=.12):   # fire bed: low roar plus random crackles
    t = tt(b - a); y = lp(R.normal(0, 1, len(t)), 320) * (1 + .35 * np.sin(2 * np.pi * .7 * t) + .25 * np.sin(2 * np.pi * 1.9 * t + 1)) * 1.7 + bp(R.normal(0, 1, len(t)), 700, 2600) * .12
    for x in np.sort(R.uniform(0, max(.05, b - a - .06), int((b - a) * 13))): i = int(x * SR); c = click(R.uniform(.5, 2.4)); y[i:i + len(c)] += c[:len(y) - i]
    put(X, fade(y, .15, .25) * v, a)
def langitngit(d, v=.2): t = tt(d); f = 180 + 90 * (t / d) ** 2 + 26 * np.sin(2 * np.pi * 5 * t); return fade(bp(ss.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (R.uniform(.2, 1, len(t) // 900 + 1).repeat(900)[:len(t)]), 250, 2200), .15, .05) * v   # timber creak
def guho(v=.9): t = tt(3.4); return (lp(R.normal(0, 1, len(t)), 260) * np.exp(-t * 1.5) * 3 + bp(R.normal(0, 1, len(t)), 300, 2600) * np.exp(-t * 3) * 1.1 + np.sin(2 * np.pi * (38 * t + 4 * (1 - np.exp(-8 * t)))) * np.exp(-t * 2) * 1.2) * np.minimum(1, t / .004) * v
def ubo(x, v=.1):
    for d in (0, .26): t = tt(.2); put(X, bp(R.normal(0, 1, len(t)), 300, 1500) * np.exp(-t * 18) * np.minimum(1, t / .008) * v, x + d)
def jeepS(a, b, v=.14, f=38): d = b - a; t = tt(d); put(X, fade(lp(ss.sawtooth(2 * np.pi * np.cumsum(f * (1 + .5 * (t / d) ** .7)) / SR) + R.normal(0, .9, len(t)), 380) * (1 + .5 * np.sin(2 * np.pi * 13 * t)), .3, .7) * v, a)
def hangin(a, b, v=.12): t = tt(b - a); put(X, fade(bp(R.normal(0, 1, len(t)), 180, 700) * (.6 + .4 * np.sin(2 * np.pi * .35 * t + 1)), .3, .4) * v, a)
def tisaS(v=.14): t = tt(.17); return (bp(R.normal(0, 1, len(t)), 1800, 5200) * np.sin(np.pi * t / .17) + np.exp(-t * 90) * np.sin(2 * np.pi * 900 * t) * 1.2) * v
def palak(v=.4): t = tt(.16); return bp(R.normal(0, 1, len(t)), 800, 3600) * np.exp(-t * 42) * v
def kampana(x, n=7, v=.1):   # hand bell of the school
    for i in range(n): t = tt(.5); put(X, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((2093, 9), (3140, 12), (4710, 16))) * v / 2, x + i * .13)
def kalabog(v=1.): t = tt(.9); return (np.sin(2 * np.pi * (58 * t + 3 * (1 - np.exp(-22 * t)))) * np.exp(-t * 9) * 1.3 + bp(R.normal(0, 1, len(t)), 120, 1100) * np.exp(-t * 20) * 1.6 + hp(R.normal(0, 1, len(t)), 2200) * np.exp(-t * 60) * .3) * v   # fist on a wooden door
def sirena(a, b, v=.05): t = tt(b - a); f = 780 + 330 * np.sin(2 * np.pi * .42 * t); put(X, fade(lp(ss.sawtooth(2 * np.pi * np.cumsum(f) / SR), 2300), .8, 1.0) * v, a)
def hithit(t0, v=.05):
    for q in (0, .55): t = tt(.4); put(X, bp(R.normal(0, 1, len(t)), 700, 2600) * np.sin(np.pi * t / .4) * v, t0 + q)
def agos(a, b, v=.16):   # the flood: a low rush that never stops
    t = tt(b - a); put(X, fade((lp(R.normal(0, 1, len(t)), 480) * 1.5 + bp(R.normal(0, 1, len(t)), 500, 1800) * .35) * (.75 + .25 * np.sin(2 * np.pi * .43 * t) + .12 * np.sin(2 * np.pi * 1.1 * t)), .4, .4) * v, a)
def lusong(k, gap=.5, v=.12):   # wading
    for q in np.arange(st(k) + .1, en(k) - .3, gap): t = tt(.42); put(X, bp(R.normal(0, 1, len(t)), 350, 2600) * np.sin(np.pi * np.minimum(1, t / .42)) ** 2 * v, q, 1, R.uniform(-.3, .3))
def saboy(v=.5): t = tt(1.4); return (bp(R.normal(0, 1, len(t)), 300, 4200) * np.exp(-t * 4.5) * np.minimum(1, t / .02) + lp(R.normal(0, 1, len(t)), 200) * np.exp(-t * 6) * 2) * v
def static(d, v=.05): t = tt(d); return fade(hp(R.normal(0, 1, len(t)), 1800) * (.4 + .6 * (R.uniform(0, 1, len(t) // 2400 + 1).repeat(2400)[:len(t)] > .45)), .05, .1) * v
for k in ('1g', '2f', '3a', '4d', '7a'): put(X, whoosh(), max(0, st(k) - .25))
rain(st('1a'), en('1f'), .085); agos(st('1a'), en('1f'), .15); hangin(st('1a'), en('1f'), .1); put(X, thunder(.9), st('1a') + .4); put(X, thunder(.6), st('1a') + 3.1); put(X, thunder(.5), st('1b') + .15); sirena(st('1a') + .3, en('1b'), .028); put(X, static(.3, .1), st('1b') + .05); lusong('1c'); steps('1f', .3, .1)
rain(st('2a'), en('2c'), .08); agos(st('2a'), en('2c'), .15); lusong('2a', .62, .16); put(X, thunder(.6), st('2a') + 2.4); put(X, clang(900, .1), st('2b') + .1); put(X, paper(.4, .14), st('2b') + 1.4); lusong('2c', .5, .15)
rain(st('2d'), en('2h'), .03); put(X, murmur(en('2e') - st('2d'), .035), st('2d')); pencil(st('2e') + .1, 3, .05)
for i in range(9): put(X, click(.18), st('2f') + 2.6 + i * .42)
for d in (.7, 1.75, 3.1): put(X, ting(.12 if d > 3 else .05), st('2g') + d); put(X, pop(.12), st('2g') + d)
rain(st('3a'), en('3e'), .07); engine_ = engine(en('3d') - st('3a'), .075, 42); put(X, engine_, st('3a')); put(X, static(.75, .13), st('3b')); put(X, static(S['3b']['dur'] - .8, .022), st('3b') + .75); put(X, static(.4, .1), en('3b') - .42); put(X, paper(.6, .18), st('3c') + 1.6)
t = tt(.7); put(X, fade(bp(R.normal(0, 1, len(t)), 900, 3600) + .6 * np.sin(2 * np.pi * (1900 - 500 * t) * t), .02, .25) * .16, st('3e') + .02); put(X, thunder(.6), st('3e') + .1); put(X, engine(1.5, .2, 58), en('3e') - 1.5)
rain(st('4a'), en('4c'), .035); rain(st('4e'), en('4e'), .035); put(X, langitngit(.5, .06), st('4d') + .1); rain(st('4d'), en('4d'), .06); agos(st('4d'), en('4d'), .08)
rain(st('4f'), en('6i'), .075); agos(st('4f'), en('6d'), .13); hangin(st('4f'), en('6i'), .09); put(X, thunder(.6), st('4f') + 1.2); lusong('4f', .45, .14); put(X, thunder(.6), st('4g') + .5); put(X, basag(.5), st('4g') + 2.35); put(X, kalabog(1.2), st('4g') + 2.33); t = tt(.7); put(X, fade(lp(ss.square(2 * np.pi * 60 * t), 1600) * (R.uniform(0, 1, len(t) // 1500 + 1).repeat(1500)[:len(t)] > .5), .01, .3) * .2, st('4g') + 2.3)
put(X, thunder(.5), st('5b') + .3); put(X, thunder(.5), st('5b') + 2.8); lusong('5c', .42, .15); put(X, thunder(.5), st('5c') + 2); lusong('5d', .5, .13); put(X, saboy(.3), st('5e') + .1); put(X, thunder(.8), st('5i') + .72); lusong('5j', 1.4, .1)
put(X, engine(S['6a']['dur'], .2, 50), st('6a')); put(X, horn(.12), st('6a') + 1.95); put(X, saboy(.45), st('6a') + 2.2); put(X, thunder(.6), st('6a') + 1.6); put(X, saboy(.7), st('6b') + .05); lusong('6b', .45, .15); lusong('6c', .55, .15); put(X, thunder(.6), st('6c') + 3.4)
agos(st('6e'), en('6h'), .24); put(X, saboy(.9), st('6e') + .05); put(X, thunder(.8), st('6e') + .2); put(X, saboy(.7), st('6f') + .05); put(X, palak(.7), st('6f') + .22); agos(st('6i'), en('6i'), .15); put(X, langitngit(1.1, .13), st('6i') + .2); put(X, langitngit(1.0, .12), st('6i') + 2.6); lusong('6i', .7, .15)
def walis(a, b):
    for q in np.arange(a, b, .85): put(X, paper(.38, .045), q, 1, -.2)
for q in np.arange(st('7a') + .3, en('7d'), 1.9): chirp(q + R.uniform(0, .8))
walis(st('7a') + .5, en('7a')); walis(st('7c') + .2, en('7c')); put(X, murmur(S['7a']['dur'], .025), st('7a')); put(X, pop(.12), st('7b') + .5); put(X, clang(2600, .04), st('7c') + .3)
put(X, engine(1.6, .13, 48), st('7e') - .8); put(X, horn(.13), st('7e') + .1); put(X, horn(.1), st('7e') + .42); put(X, step(.24), st('7e') + 2.7); put(X, step(.24), st('7e') + 3.2); put(X, clang(2600, .05), st('7f') + .1)
for i in range(3): put(X, step(.2), st('7g') + .1 + i * .36)
put(X, whoosh(.3, .4), st('7h') - .1)
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
