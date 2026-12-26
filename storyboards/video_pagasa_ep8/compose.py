# Original score + sound design for "Barangay Pag-asa" Episode 8 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: where is my child, and three knocks ----
put(M, boom(1.1, 4), st('1a') + .1); put(M, braam(25, .36, 3), st('1a') + .1); hum('1a', '1c', 25, .15); heart(st('1b') + .2, en('1c'), .34, 66); tension('1b', '1c', 73, .05); put(M, riser(S['1c']['dur'], .4), st('1c'))
put(M, piano(63, 3, .2), st('1b') + 3.6); put(M, strings(37, S['1d']['dur'], .07, .1, .4, 700), st('1d'))
put(M, boom(1.0, 3), st('1e')); put(M, bell(58, .09), st('1e') + .1); put(M, bell(57, .07), st('1e') + 1.2)
x = st('1f'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 3.7, .08, .15, 1, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.5, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 behind the door: almost no music ----
hum('2a', '2j', 25, .11); heart(st('2b'), en('2c'), .3, 92); tension('2c', '2c', 72, .035); put(M, piano(59, 4, .18), st('2d') + .3); put(M, piano(58, 4, .18), st('2d') + 2.8); tension('2d', '2e', 74, .04)
himig(st('2f') + .5, S['2f']['dur'] - 1, ULAN, .05); put(M, strings(48, S['2f']['dur'], .04, 1, .6, 1300), st('2f'))
put(M, strings(82, S['2g']['dur'], .03, 1.5, .2, 3500, 12), st('2g')); put(M, boom(1.1), st('2h')); put(M, braam(24, .36), st('2h')); put(M, piano(57, 4, .2), st('2h') + 3.0)
heart(st('2i') + .1, en('2i'), .42, 112); put(M, riser(S['2i']['dur'], .42), st('2i')); tension('2i', '2i', 76, .05); put(M, boom(1.2), st('2j')); put(M, strings(62, S['2j']['dur'], .1, .1, .8, 2600), st('2j')); put(M, strings(69, S['2j']['dur'], .08, .1, .8, 2600), st('2j'))
# ---- 3 the lights: one note for every window, then the drums ----
put(M, strings(41, S['3a']['dur'], .06, 1, .5, 900), st('3a')); put(M, piano(57, 5, .16), st('3a') + 1.2)
for t0, n in ((1.65, 64), (2.85, 67), (4.3, 72), (4.6, 76)): put(M, bell(n, .1), st('3b') + t0); put(M, piano(n, 3, .28), st('3b') + t0); put(M, strings(n - 12, S['3b']['dur'] - t0, .05, .4, .6, 1900), st('3b') + t0)
put(M, boom(1.0), st('3c')); put(M, stab(52, .2), st('3c'))
P3 = [(40, (59, 64, 67)), (36, (60, 64, 67)), (43, (59, 62, 67)), (38, (57, 62, 66))]
t0, t1 = st('3d'), en('3j') - .3; i = 0
for q in np.arange(t0, t1, .5):
    g = (q - t0) / (t1 - t0); put(M, taiko(.16 + .34 * g), q)
    if i % 4 == 3: put(M, taiko(.12 + .25 * g), q + .25)
    if i % 8 == 0:
        r, ch = P3[(i // 8) % 4]
        for n in (r, ch[0], ch[2]): put(M, strings(n, 4, .03 + .06 * g, .5, .5, 1300 + 1500 * g), q)
        if g > .45: put(M, piano(ch[1] + 12, 3, .22), q); put(M, choir(ch[1], 3.6, .05 * g), q)
    i += 1
put(M, boom(1.2, 4), st('3j') + .1); put(M, braam(28, .34, 3), st('3j') + .1); put(M, boom(.9), st('3i') + 1.1)
put(M, strings(52, S['3k']['dur'], .06, .6, .8, 1500), st('3k')); put(M, piano(71, 4, .22), st('3k') + .5); put(M, piano(67, 4, .22), st('3k') + 3.0)
# ---- 4 her answer ----
hum('4a', '4a', 25, .16); tension('4a', '4a', 75, .05); put(M, piano(64, 5, .16), st('4b') + 2.8); put(M, strings(52, S['4b']['dur'] - 2.7, .05, 1.2, .3, 1500), st('4b') + 2.7)
put(M, boom(1.0, 3), st('4d') + .05); bars(st('4d') + .2, en('4d'), [(45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 72), (77, 76)], .13, .03, 4, .24)
x = st('4e'); bars(x, en('4e'), [(48, (64, 67, 72)), (43, (62, 67, 71))], [(79, 84), (83, 86)], .26, .05, 6, .3)
for n in (60, 64, 67, 72): put(M, choir(n, S['4e']['dur'], .06), x)
put(M, boom(.9), x); put(M, boom(1.1), x + 2.7)
warm('4f', '4f', .12, .2, 2); bars(st('4g'), en('4h'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71))], [(76, 72), (77, 72), (79, 76), (74, 71)], .15, .02, 4, .22)
# ---- 5 coffee at four ----
warm('5a', '5a', .09, .22, 0); pizz(st('5b') + .05, en('5b'), SUN, [(79, 0, 83, 0)], .05, .4); warm('5c', '5d', .1, .22, 2)
for i in range(10): n = (60, 64, 67, 69, 72, 74, 76, 79, 81, 84)[i]; put(M, bell(n, .05), st('5e') + 1.0 + i * .32); put(M, piano(n, 1.6, .15), st('5e') + 1.0 + i * .32)
put(M, strings(55, S['5e']['dur'], .06, 1, .8, 1700), st('5e')); hum('5f', '5f', 25, .13); put(M, piano(59, 4, .18), st('5f') + .3); put(M, piano(58, 4, .18), st('5f') + 3.2); tension('5f', '5f', 71, .03)
put(M, piano(64, 4, .18), st('5g') + .4); himig(st('5h') + .2, en('5i') - st('5h') - .5, ULAN + ULAN[:4], .045); put(M, strings(53, en('5i') - st('5h'), .06, 1, .8, 1600), st('5h'))
put(M, piano(57, 5, .18), st('5j') + .3); put(M, piano(64, 5, .16), st('5j') + 2.4); bars(st('5k') + .1, en('5k'), [(41, (60, 65, 69)), (43, (59, 62, 67))], [(72, 77), (79, 74)], .15, .03, 4, .24)
# ---- 6 the photograph ----
heart(st('6a') + .3, en('6a'), .3, 70); hum('6a', '6d', 25, .13); put(M, boom(1.0), st('6b')); put(M, piano(59, 5, .2), st('6b') + .5); put(M, piano(58, 5, .18), st('6b') + 3.0); heart(st('6c'), en('6c'), .36, 104); tension('6d', '6d', 73, .04); put(M, riser(3.75, .32), st('6e')); hum('6e', '6f', 26, .12)
x = st('6e') + 3.77; put(M, boom(1.2, 4), x); put(M, braam(26, .34, 3), x); ising('6f', '6f', (76, 79, 74, 71, 72), .05); put(M, strings(45, S['6f']['dur'], .06, .8, .6, 1300), st('6f'))
for i, t0 in enumerate((.8, 2.27, 2.95, 3.9)): put(M, piano((64, 60, 59, 57)[i], 4, .24), st('6g') + t0)
hum('6g', '6g', 23, .15); put(M, boom(1.25, 4), st('6g') + 3.9); put(M, braam(23, .4, 3), st('6g') + 4.0)
hum('6h', '6h', 23, .17); heart(st('6h') + .5, en('6h') - .2, .42, 54); put(M, strings(82, S['6h']['dur'] - .1, .04, 2.5, .05, 3500, 12), st('6h')); put(M, riser(S['6h']['dur'], .44), st('6h'))
x = st('6i'); put(M, boom(1.25, 4), x + .35); ising_ = (76, 79, 74, 71)
for i, n in enumerate(ising_): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

def hold(t0, t1, fl=.0, r=16):   # the music stops
    a, b_ = int(t0 * SR), int(t1 * SR); M[a:b_] *= np.maximum(fl, np.exp(-np.arange(b_ - a) / SR * r))[:, None]
hold(en('1c') - .12, en('1d') - .8, .05, 25); hold(en('4a') - .1, st('4b') + 2.7, .05, 9); hold(en('4b') - .3, en('4c'), .02, 7); hold(en('6h') - .02, st('6i') + .33, 0, 18); hold(st('6g') - .1, st('6g') + .7, .1, 8)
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
for k in ('1f', '3a', '5h', '5j', '6e'): put(X, whoosh(), max(0, st(k) - .25))
rain(st('1a'), en('1d'), .1); put(X, thunder(.8), st('1a') + .15); put(X, thunder(.4), st('1c') + .3); hangin(st('1a'), en('1d'), .1)
for d in (.4, 1.14, 1.94): put(X, kalabog(1.25), st('1d') + d)          # right under the three words
rain(st('1e'), en('1e'), .04)
rain(st('2a'), en('2j'), .042); hangin(st('2a'), en('2j'), .06)
for d in (.02, .24, .46): put(X, kalabog(1.0), st('2a') + d)
for d in (1.75, 1.97, 2.2, 2.42): put(X, kalabog(.8), st('2a') + d)
for d in (.1, .32, 2.2): put(X, kalabog(.4), st('2b') + d)
put(X, kalabog(.5), st('2c') + .1); put(X, kalabog(.5), en('2c') - .45); hithit(st('2b') + .1); hithit(st('2e') + .2); put(X, langitngit(.5, .05), st('2d') + .4); put(X, step(.25), st('2d') + .15)
put(X, paper(.9, .26), st('2g') + .3); put(X, paper(.6, .16), st('2g') + 1.3); put(X, langitngit(.5, .06), st('2h') + 5.2)
for d in (2.05, 2.95): put(X, kalabog(1.1), st('2i') + d); put(X, clang(1500, .3), st('2i') + d + .02)
put(X, kalabog(.9), st('2i') + 3.8); put(X, clang(1100, .12), st('2i') + 3.82)
for d in (.05, .3): put(X, kalabog(.9), st('2j') + d)
rain(st('3a'), en('4h'), .06); put(X, thunder(.35), st('3a') + .3)
for d in (1.65, 2.85, 4.3, 4.6): put(X, click(.7), st('3b') + d); put(X, ting(.05), st('3b') + d)
put(X, click(.6), st('3c') + .1); put(X, thunder(.5), st('3c') + 1.4); steps('3f', .3, .2, '3f') if False else [put(X, step(.24), st('3f') + .05 + i * .24) for i in range(3)]; [put(X, step(.26), st('3g') + .05 + i * .3) for i in range(4)]
put(X, paper(.4, .16), st('3h') + .1); put(X, paper(.75, .42), st('3i') + 1.1); put(X, thunder(.7), st('3j') + .3); put(X, thunder(.6), st('3j') + 3.2); put(X, thunder(.7), st('4a') + .6)
for d in (.58, 1.44, 2.26): put(X, clang(1900, .16), st('4b') + d); put(X, click(.7), st('4b') + d)
put(X, langitngit(1.0, .16), st('4b') + 2.75); put(X, step(.3), st('4d') + .2); put(X, step(.25), st('4d') + .55)
sirena(st('4f') - .4, en('4g') - .5, .05); put(X, clang(500, .12), st('4f') + .5); steps('4g', .5, .16)
crickets(st('5a'), en('5g')); crickets(st('5j'), en('6b')); put(X, murmur(S['5a']['dur'], .04), st('5a')); put(X, clang(2600, .06), st('5a') + .5); put(X, clang(2900, .05), st('5a') + 3.8); put(X, clang(1300, .08), st('5b') + .1); put(X, clap(.8, .02), en('5b') - .7)
for i in range(10): put(X, paper(.2, .09), st('5e') + 1.0 + i * .32)
put(X, langitngit(.35, .07), st('5g') + .15); rain(st('5h'), en('5i'), .02); put(X, paper(.4, .12), st('5i') + .4); put(X, langitngit(.3, .08), st('6a') + .1)
jeepS(st('6b') + .3, st('6b') + 3.2, .05, 34); rain(st('6c'), en('6g'), .05); put(X, thunder(.4), st('6c') + .1); [put(X, step(.26), st('6c') + .05 + i * .27) for i in range(5)]; put(X, paper(.5, .2), st('6d') + .4); put(X, paper(.9, .16), st('6e') + 1.4); put(X, click(.5), st('6e') + 3.77); put(X, paper(.4, .12), st('6g') + .1); pencil(st('6g') + 2.9, 7)
rain(st('6h'), en('6h'), .12); put(X, thunder(1.0), st('6h') + .5); put(X, thunder(.8), st('6h') + 2.6); hangin(st('6h'), en('6h'), .16); t = tt(S['6h']['dur']); put(X, fade(lp(R.normal(0, 1, len(t)), 420) * (.3 + .7 * t / t[-1]) * (1 + .3 * np.sin(2 * np.pi * .9 * t)), .6, .1) * .32, st('6h'))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
