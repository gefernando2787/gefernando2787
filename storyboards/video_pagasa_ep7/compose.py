# Original score + sound design for "Barangay Pag-asa" Episode 7 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: the night of 1996 ----
TUNE = (67, 67, 72, 71, 69, 67, 64, 67)   # the lullaby of Ma'am Tess (own melody)
def himig(t0, d, notes=TUNE, v=.06, oct=12, pv=2.2):
    for i, n in enumerate(notes): put(M, bell(n + oct, v), t0 + i * d / len(notes)); put(M, piano(n + oct, 1.6, v * pv), t0 + i * d / len(notes))
hum('1a', '1e', 25, .15); put(M, boom(1.15, 4), st('1a') + .1); put(M, braam(25, .34, 3), st('1a') + .1); tension('1a', '1b', 73, .045); put(M, riser(S['1a']['dur'], .28), st('1a'))
for k in np.arange(st('1b'), en('1b') - .1, .3): put(M, stab(52 if int((k - st('1b')) / .3) % 4 else 55, .08), k)
himig(st('1c') + .3, 3.9, (79, 76, 72, 71), .05, 0); put(M, strings(60, en('1d') - st('1c'), .06, 1, .6, 1800), st('1c')); put(M, piano(64, 3, .24), st('1d') + .3); put(M, piano(67, 3, .22), st('1d') + 1.6)
for n in (45, 57, 60, 64): put(M, strings(n, S['1e']['dur'], .085, .5, .8, 2400), st('1e'))
put(M, choir(69, S['1e']['dur'], .06), st('1e')); put(M, piano(76, 3, .26), st('1e') + .4); put(M, piano(72, 3, .24), st('1e') + 2.0); put(M, riser(1.5, .3), en('1e') - 1.5)
put(M, boom(1.1), st('1f')); heart(st('1f') + .4, en('1g'), .36, 88); hum('1f', '1g', 26, .14); tension('1f', '1g', 74, .045); put(M, riser(S['1g']['dur'], .32), st('1g'))
put(M, piano(63, 4, .16), st('1h') + 3.2)
x = st('1i'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 a memory like a weak signal ----
warm('2a', '2b', .1, .22, 0); put(M, piano(64, 3, .2), st('2c') + .2); put(M, piano(69, 3, .2), st('2c') + 2.2); put(M, strings(57, en('2c') - st('2c'), .05, .8, .5, 1700), st('2c'))
pizz(st('2d') + .05, en('2d') - .5, SUN, [(79, 0, 76, 0)], .06, .4)
bars(st('2e') + .1, en('2e'), [(45, (60, 64, 69)), (40, (59, 64, 67))], [(76, 72), (71, 67)], .11, .02, 4, .22)
hum('2f', '2f', 25, .14); put(M, boom(.9), st('2f')); tension('2f', '2f', 72, .04); put(M, piano(59, 4, .2), st('2f') + .4); put(M, piano(58, 4, .2), st('2f') + 3.2)
# ---- 3 the idea ----
pizz(st('3a') + .05, en('3a'), [(45, (60, 64, 69)), (43, (59, 62, 67))], [(72, 0, 76, 0)], .055, .42); put(M, stab(64, .2), st('3b') + .05); put(M, stab(52, .2), st('3b') + .05)
bars(st('3c') + .1, en('3d'), [(48, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 79), (74, 71), (72, 76), (77, 79)], .14, .03, 4, .25)
put(M, stab(72, .16), st('3e') + .1)
for i, n in enumerate((67, 72, 76, 79, 84)): put(M, piano(n, .7, .22), st('3e') + 1.5 + i * .22); put(M, bell(n, .05), st('3e') + 1.5 + i * .22)
# ---- 4 class ----
CLS = [(48, (60, 64, 67)), (41, (60, 65, 69)), (48, (60, 64, 67)), (43, (59, 62, 67))]
pizz(st('4a') + .05, en('4f') - .1, CLS, [(79, 0, 76, 79), (81, 0, 77, 0), (79, 76, 72, 0), (74, 0, 79, 0)], .085, .32); put(M, strings(60, en('4d') - st('4a'), .05, 1, .6, 2200), st('4a')); put(M, strings(67, en('4d') - st('4a'), .04, 1, .6, 2200), st('4a'))
pizz(st('4g') + .05, st('4g') + 2.6, CLS, None, .05, .4); put(M, piano(63, 4, .2), st('4g') + 3.9)
put(M, piano(60, 5, .18), st('4h') + .1); himig(st('4i') + .2, 3.6, (79, 76, 72, 71), .05, 0)
for n in (45, 57, 64): put(M, strings(n, S['4j']['dur'], .075, 1.2, .8, 2000), st('4j'))
put(M, piano(69, 4, .24), st('4j') + .3); put(M, piano(72, 4, .24), st('4j') + 2.4); put(M, piano(76, 4, .22), st('4j') + 3.5)
put(M, boom(1.2, 3.6), st('4k') + .05); hum('4k', '4k', 25, .16); tension('4k', '4k', 73, .04); put(M, braam(25, .38), en('4k') - 1.0)
# ---- 5 the list ----
hum('5a', '5c', 25, .14); heart(st('5a') + .3, en('5b'), .32, 64); put(M, piano(59, 4, .2), st('5b') + .1); put(M, piano(63, 4, .16), st('5b') + 1.6); tension('5c', '5c', 72, .045); put(M, riser(6.1, .34), st('5c')); put(M, boom(1.2, 3.4), st('5c') + 6.25); put(M, braam(24, .42), st('5c') + 6.25)
put(M, piano(57, 5, .2), st('5d') + .2); put(M, piano(60, 5, .18), st('5d') + 3.2); put(M, strings(45, S['5d']['dur'], .05, 1.4, .6, 1300), st('5d'))
bars(st('5e') + .1, en('5f'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69)), (40, (59, 62, 68))], [(72, 71), (67, 64), (69, 72), (71, 68)], .15, .03, 4, .24)
put(M, piano(57, 6, .18), st('5g') + .2); put(M, piano(64, 6, .16), st('5g') + 6.4)
for n in (41, 53, 60, 65, 69): put(M, strings(n, en('5h') - st('5h'), .075, .9, .9, 2200), st('5h'))
put(M, piano(77, 4, .24), st('5h') + .4); put(M, piano(76, 4, .22), st('5h') + 2.6)
hum('5i', '5i', 25, .15); put(M, boom(1.0), st('5i')); tension('5i', '5i', 71, .04); put(M, piano(58, 4, .2), st('5i') + .4)
# ---- 6 the song ----
heart(st('6a') + .3, en('6a'), .34, 96); hum('6a', '6b', 26, .13); tension('6a', '6a', 73, .04)
for i, n in enumerate((71, 69, 67, 64, 62, 59)): put(M, piano(n, 2.5, .2 - i * .015), st('6b') + .3 + i * .95)
for n in (48, 55): put(M, strings(n, en('6g') - st('6d'), .05, 2.5, 1.2, 1500), st('6d'))   # only a soft pad: the voices carry the song
for n in (60, 64): put(M, strings(n, en('6g') - st('6f'), .055, 1.2, 1.2, 1900), st('6f'))
put(M, choir(67, en('6g') - st('6f'), .04), st('6f')); himig(st('6g') + 1.0, 3.8, TUNE[:5], .035)
# ---- 7 the name ----
himig(st('7a') + .1, 4.0, TUNE, .055); put(M, strings(48, en('7b') - st('7a'), .07, .8, .8, 1800), st('7a')); put(M, strings(64, en('7b') - st('7b'), .06, .6, .8, 2200), st('7b')); put(M, piano(72, 4, .24), st('7b') + .2); put(M, piano(76, 4, .24), st('7b') + 2.1)
heart(st('7c') + .2, en('7e'), .36, 62); hum('7c', '7f', 25, .13); tension('7d', '7e', 73, .045); put(M, riser(en('7e') - st('7d'), .34), st('7d')); put(M, riser(2.5, .3), st('7f'))
put(M, boom(1.35, 4.5), st('7f') + 2.58); put(M, braam(25, .5, 3.4), st('7f') + 2.58)
hum('7g', '7g', 25, .15)
for i, n in enumerate((79, 76, 74, 71, 72)): put(M, bell(n, .06), st('7g') + .3 + i * 1.15); put(M, piano(n, 2.4, .15), st('7g') + .3 + i * 1.15)
tension('7g', '7h', 72, .045); put(M, boom(1.2, 3.6), st('7h')); put(M, braam(23, .4, 3), st('7h')); hum('7h', '7h', 23, .15); put(M, piano(59, 5, .22), st('7i') + .1)
hum('7j', '7j', 23, .17); put(M, boom(1.1), st('7j')); heart(st('7j') + .5, en('7j') - .2, .42, 54); put(M, strings(82, S['7j']['dur'] - .1, .04, 2.2, .05, 3500, 12), st('7j')); put(M, riser(S['7j']['dur'], .42), st('7j'))
x = st('7k'); put(M, boom(1.25, 4), x + .35); himig(x + .9, 2.4, TUNE[:4], .1, 0, 2)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

def hold(t0, t1, fl=.0, r=16):   # the music stops
    a, b_ = int(t0 * SR), int(t1 * SR); M[a:b_] *= np.maximum(fl, np.exp(-np.arange(b_ - a) / SR * r))[:, None]
hold(st('1h') - .05, st('1h') + 3.1, .06, 9); hold(st('4h') - .1, st('4h') + .1, .1); hold(st('5c') + 5.7, st('5c') + 6.24, .08); hold(en('7j') - .02, st('7k') + .33, 0, 18); hold(st('7f') + 2.2, st('7f') + 2.57, .08, 12)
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
for k in ('1f', '2a', '3a', '4a', '5f', '7a', '7b', '7h'): put(X, whoosh(), max(0, st(k) - .25))
rain(st('1a'), en('1e'), .11); hangin(st('1a'), en('1e'), .13); put(X, thunder(.8), st('1a') + .2); put(X, thunder(.45), st('1c') + .2); jeepS(st('1a') + .2, en('1d'), .06, 34); jeepS(st('1e'), en('1e') + .2, .17, 40); put(X, horn(.1, 290), st('1b') + 2.4); put(X, clang(700, .12), st('1e') + .1)
apoyS(st('1f'), en('1h'), .03); put(X, murmur(S['1f']['dur'], .03), st('1f'))
for x in np.arange(st('2a') + .5, en('2e'), 3.1): chirp(x)
put(X, clang(2600, .06), st('2a') + .7); put(X, clang(2900, .05), st('2b') + 3.9); steps('2c', .4, .14, '2c') if S['2c']['dur'] < 1.4 else [put(X, step(.16), st('2c') + .1 + i * .38) for i in range(3)]; put(X, paper(.5, .16), st('2e') + .2); crickets(st('2f'), en('2f'))
for i in range(4): put(X, step(.17), st('3a') + .2 + i * .4)
put(X, ting(.12), st('3e') + 1.45); kampana(st('4a') + .05); put(X, murmur(2.2, .06), st('4a') + .2); put(X, clap(1.2, .05), en('4c') - .8)
for i in range(4): put(X, knock(.25), st('4c') + .05 + i * .07, 1, (-1) ** i * .4)
put(X, knock(.8), st('4e') + .05); put(X, knock(.45), st('4f') + .08); put(X, murmur(1.2, .05), en('4f') - 1.0); put(X, paper(.5, .18), st('4g') + .1); put(X, langitngit(.5, .05), st('4h') + .5); pencil(st('4i') + 2.9, 5)
put(X, knock(.6), st('4k') + .45)
for i in range(3): put(X, step(.18), st('5b') + .1 + i * .4)
put(X, langitngit(.6, .12), en('5b') - .9); put(X, clang(420, .1), en('5b') - .4); put(X, paper(.6, .26), st('5c') + .1); put(X, paper(.4, .14), st('5e') + .2); put(X, step(.4), st('5h') + .15)
jeepS(st('5f') + .1, st('5f') + 2.2, .05, 34)
rain(st('5i'), en('6g'), .045); rain(st('7a'), en('7a'), .1); hangin(st('7a'), en('7a'), .1); jeepS(st('7a'), en('7a'), .06, 34); rain(st('7b'), en('7g'), .04); rain(st('7h'), en('7h'), .11); rain(st('7i'), en('7i'), .04); rain(st('7j'), en('7j'), .1)
put(X, thunder(.75), st('5i') + .1); put(X, thunder(1.0), st('6a') + .02); put(X, thunder(.6), st('7h') + .05); put(X, step(.3), st('6b') + .15)
for d in (.2, .6, 1.0, 1.2, 4.4, 4.8, 5.2, 5.4): put(X, palak(.38 if d < 2 else .24), st('6c') + d)
for d in np.arange(.2, S['6d']['dur'] - .2, .84): put(X, palak(.1), st('6d') + d)
for d in np.arange(.3, S['6f']['dur'] - .1, .84):
    for j in range(5): put(X, palak(.07), st('6f') + d + R.uniform(0, .04), 1, R.uniform(-.6, .6))
put(X, click(.5), st('7d') + 4.0)
for i in range(7): put(X, tisaS(), st('7e') + .5 * i + .42)
for i in (2, 3): put(X, tisaS(.16), st('7f') + .85 * i - .06)
put(X, clang(2300, .05), st('7f') + 3.6)
for i, k in enumerate((.6, 1.1, 1.5, 2.1)): put(X, langitngit(.4, .05), st('7g') + k, 1, (-1) ** i * .5)
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
