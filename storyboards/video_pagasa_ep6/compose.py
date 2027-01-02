# Original score + sound design for "Barangay Pag-asa" Episode 6 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: fire, and one man with a bag ----
FALL = 3.92; HIT = FALL + .43   # 5k: the roof snaps, then lands (same numbers as shots.js)
for d in (0, 1.6): put(M, bell(57, .13), st('1a') + .1 + d)
hum('1a', '1f', 26, .15); put(M, boom(1.0), st('1a') + .1); put(M, braam(26, .3), st('1b')); tension('1a', '1b', 73, .045)
for k in np.arange(st('1b'), en('1b') - .1, .3): put(M, stab(52 if int((k - st('1b')) / .3) % 4 else 55, .08), k)
put(M, piano(59, 3, .22), st('1c') + .2); put(M, piano(58, 3, .22), st('1c') + 2.4); heart(st('1c') + .3, en('1c'), .3, 66)
put(M, boom(1.1), st('1d')); heart(st('1d') + .3, en('1e'), .38, 100); tension('1d', '1e', 74, .05); put(M, riser(S['1e']['dur'], .32), st('1e'))
put(M, choir(62, 5, .05), st('1f') + .3); put(M, piano(64, 3, .2), st('1f') + .5); put(M, piano(63, 3, .2), st('1f') + 2.4); heart(st('1f') + 1, en('1f') - .3, .34, 60); put(M, riser(2.4, .4), en('1f') - 2.4)
x = st('1g'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 the night before ----
hum('2a', '2e', 26, .11); put(M, piano(59, 3, .2), st('2a') + .3); put(M, piano(62, 3, .18), st('2a') + 2.6); tension('2b', '2c', 71, .03); put(M, piano(63, 3, .22), st('2d') + .1); put(M, boom(.7), st('2d') + .1)
put(M, boom(.9), st('2e')); put(M, choir(59, S['2e']['dur'], .06), st('2e'))
for i, n in enumerate((64, 71, 67, 62)): put(M, piano(n, 2.4, .2), st('2e') + .4 + i * 1.35)
warm('2f', '2g', .1, .21, 2)
# ---- 3 the verdict of the street ----
pizz(st('3a') + .05, en('3c') - .9, SUN, [(79, 0, 83, 0), (76, 79, 0, 0)], .075, .34); put(M, piano(63, 3, .2), en('3c') - 1.0)
pizz(st('3d') + .05, en('3d'), SAD, [(71, 0, 70, 0)], .05, .42); hum('3e', '3e', 25, .13); heart(st('3e') + .2, en('3e'), .28, 62); tension('3e', '3e', 72, .035)
bars(st('3f') + .2, en('3g'), [(48, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 79), (74, 71), (72, 76), (69, 72)], .13, .02, 4, .24)
put(M, boom(1.0), st('3h')); hum('3h', '3h', 26, .15); tension('3h', '3h', 72, .04); put(M, piano(59, 3, .2), st('3h') + .3)
# ---- 4 the brother ----
bars(st('4a') + .1, en('4a'), [(45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 72), (77, 76)], .11, .02, 4, .22); put(M, piano(71, 4, .24), st('4b') + .3); put(M, strings(64, en('4c') - st('4b'), .06, 1, .6, 2000), st('4b'))
warm('4c', '4c', .12, .24, 0); put(M, piano(64, 3, .2), st('4d') + .2); put(M, piano(63, 3, .2), st('4d') + 2.2); hum('4d', '4d', 28, .09)
warm('4e', '4e', .13, .25, 0); ising('4e', '4e', (84, 83, 79, 76, 79), .05)
put(M, piano(57, 4, .2), st('4f') + .4); put(M, piano(52, 4, .22), st('4f') + 2.6)
bars(st('4g'), en('4h'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67))], [(76, 72), (71, 67), (72, 69), (74, 71)], .15, .03, 4, .25)
# ---- 5 the fire ----
hum('5a', '5c', 25, .13); ising('5a', '5a', (76, 79, 74, 71), .05); put(M, piano(63, 3, .2), st('5b') + .4); put(M, piano(64, 3, .16), st('5b') + 2.4); tension('5b', '5c', 72, .035); heart(st('5c') + .3, en('5c'), .3, 60); put(M, riser(S['5c']['dur'], .34), st('5c'))
a_, b_ = st('5d'), en('5h'); put(M, boom(1.2), a_)
for k in np.arange(0, b_ - a_ - .15, .27): put(M, taiko(.36), a_ + k); put(M, stab(52 if int(k / .27) % 4 else 55, .1), a_ + k)
for n in (52, 59, 64): put(M, strings(n, b_ - a_, .07, .3, .3, 2600), a_)
put(M, riser(en('5g') - st('5e'), .3), st('5e')); put(M, braam(28, .36), st('5g')); put(M, boom(1.2, 3), st('5h') + .1)
for n in (45, 57, 64): put(M, choir(n + 12 if n < 50 else n, en('5j') - st('5i'), .045), st('5i'))
ising('5i', '5i', (76, 79, 74, 71, 72), .05); put(M, piano(64, 4, .18), st('5j') + .3); put(M, piano(67, 4, .18), st('5j') + 1.9)
heart(st('5k') + .1, st('5k') + FALL - .5, .42, 58); put(M, strings(82, FALL - .2, .03, 1.2, .05, 3500, 12), st('5k')); put(M, riser(FALL - .3, .36), st('5k'))
put(M, boom(1.35, 4.5), st('5k') + HIT); put(M, braam(21, .5, 3.4), st('5k') + HIT)
for i, (n, d) in enumerate(((45, 0), (52, .3), (57, .6), (60, 1.0), (64, 1.5), (69, 2.1))): put(M, strings(n, S['5l']['dur'] - d - .3, .08, 1.4, 1.2, 2400), st('5l') + d); put(M, choir(n + 12 if n < 55 else n, S['5l']['dur'] - d - .3, .05), st('5l') + d)
for i, n in enumerate((64, 69, 72, 76)): put(M, piano(n, 2.2, .24), st('5l') + .5 + i * 1.3)
for k in np.arange(.4, S['5l']['dur'] - .5, 1.3): put(M, taiko(.4), st('5l') + k)
# ---- 6 the one who confessed ----
put(M, piano(57, 4, .2), st('6a') + .3); put(M, strings(45, en('6b') - st('6a'), .06, 1, .8, 1500), st('6a')); put(M, piano(64, 4, .22), st('6b') + .9)
hum('6c', '6c', 26, .12); tension('6c', '6c', 71, .035); put(M, boom(1.1), st('6d')); put(M, piano(63, 3, .18), st('6e') + .3)
put(M, piano(57, 4, .2), st('6f') + .5); put(M, piano(60, 4, .2), st('6f') + 2.2); put(M, piano(56, 4, .2), st('6f') + 4.2); put(M, strings(57, S['6f']['dur'], .045, 2, .6, 1500), st('6f'))
bars(st('6g'), en('6i'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72))], [(76, 72), (77, 76), (79, 76), (74, 71), (76, 72), (81, 79), (76, 84)], .17, .03, 4, .26)
for n in (60, 64, 67): put(M, choir(n, S['6i']['dur'], .06), st('6i'))
# ---- 7 the letter, and the one who remembers ----
put(M, piano(59, 4, .2), st('7a') + .3); put(M, piano(63, 4, .18), st('7a') + 2.4); hum('7a', '7b', 26, .1); heart(st('7b') + .2, en('7b'), .28, 62)
ising('7c', '7c', (76, 79, 74, 71, 72), .07); bars(st('7d'), en('7d'), [(41, (60, 65, 69)), (48, (64, 67, 72))], [(77, 81), (79, 84)], .2, .03, 4, .28)
hum('7e', '7e', 23, .18); put(M, boom(1.0), st('7e')); put(M, piano(59, 4, .2), st('7e') + 2.0); put(M, piano(58, 4, .22), st('7e') + 3.9); tension('7e', '7e', 72, .04)
for n in (57, 64): put(M, choir(n, en('7g') - st('7f'), .05), st('7f'))
ising('7f', '7f', (76, 79, 74, 70), .055); tension('7g', '7g', 72, .04); heart(st('7g') + .2, en('7g'), .34, 70)
hum('7h', '7h', 23, .17); put(M, boom(1.2), st('7h') + .05); heart(st('7h') + .5, en('7h') - .2, .42, 54); put(M, strings(82, S['7h']['dur'] - .1, .04, 2.2, .05, 3500, 12), st('7h')); put(M, riser(S['7h']['dur'], .42), st('7h'))
x = st('7i'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int((en('7h') - .02) * SR), int((st('7i') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
a, b_ = int((st('5k') + FALL - .35) * SR), int((st('5k') + HIT - .01) * SR); M[a:b_] *= np.maximum(.1, np.exp(-np.arange(b_ - a) / SR * 9))[:, None]   # the music holds its breath before the roof lands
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
for k in ('1d', '1g', '2a', '3a', '4a', '5d', '5h', '6d', '7e'): put(X, whoosh(), max(0, st(k) - .25))
apoyS(st('1a'), en('1b'), .13); apoyS(st('1c'), en('1e'), .1); apoyS(st('1f'), en('1f'), .13); apoyS(st('5c') + 1.3, en('5c'), .08); apoyS(st('5d'), en('5h'), .14); apoyS(st('5i'), en('5j'), .1); apoyS(st('5k'), en('5k'), .15); apoyS(st('5l'), en('5l'), .09); apoyS(st('6a'), en('6d'), .045); apoyS(st('6e'), en('6f'), .035); apoyS(st('6h'), en('7b'), .03); apoyS(st('7f'), en('7h'), .025)
put(X, murmur(en('1e') - st('1d'), .07), st('1d')); put(X, murmur(S['3a']['dur'], .06), st('3a')); put(X, murmur(S['3b']['dur'], .04), st('3b')); put(X, murmur(S['5g']['dur'], .06), st('5g')); put(X, murmur(S['6f']['dur'], .025), st('6f'))
for d in (0, .3): put(X, knock(.7), st('2a') + .05 + d)
put(X, clang(620, .22), st('2e') + .05); put(X, clang(480, .12), st('2e') + 3.0); put(X, paper(.7, .3), st('2f') + .4); put(X, pop(.14), st('2g') + 3.9)
steps('3d', .38, .16); put(X, clang(2700, .07), st('3d') + 1.9); put(X, paper(.3, .14), st('3f') + .3); steps('3h', .5, .22)
put(X, step(.3), st('4a') + .4); put(X, langitngit(.6, .08), st('4b') + .05); put(X, paper(.4, .14), st('4e') + .3); put(X, clang(2500, .05), st('4e') + 1.4); put(X, langitngit(.7, .08), st('4f') + 1.9); put(X, knock(.7), st('4f') + 3.7)
put(X, clang(1500, .08), st('5a') + .5); put(X, paper(.3, .08), st('5b') + 1.1); steps('5d', .24, .3); steps('5g', .24, .3); steps('5l', .55, .26)
ubo(st('5j') + .1); ubo(st('5l') + 5.2, .06)
z = st('5k'); put(X, langitngit(1.1, .3), z + FALL - 1.0); put(X, basag(.5), z + FALL); put(X, clang(300, .3), z + FALL + .05); put(X, whoosh(.5, .5), z + FALL + .1); put(X, guho(1.0), z + HIT); put(X, clang(410, .34), z + HIT + .06)
for i, d in enumerate((.55, .68, .8, .86, .98, 1.12, 1.3, 1.45)): put(X, clang((520, 900, 700, 1250, 610, 1000, 760, 1400)[i], .2 - i * .015), z + HIT + d, 1, (-1) ** i * .5); put(X, knock(.45 - i * .03), z + HIT + d, 1, (-1) ** i * .5)
put(X, fade(bp(R.normal(0, 1, int(2.6 * SR)), 300, 1800), .25, 1.8) * .12, z + HIT + .1)
put(X, paper(.4, .2), st('7a') + .8); put(X, paper(.6, .2), st('7b') + .5); put(X, paper(.5, .16), st('7c') + .1); steps('7e', .55, .24)
for x in np.arange(st('3a') + .5, en('4a') - .4, 2.9): chirp(x)
for a, b_ in (('2a', '2d'), ('2f', '2g'), ('4f', '4h'), ('5a', '5b'), ('7e', '7e')): crickets(st(a), en(b_))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
