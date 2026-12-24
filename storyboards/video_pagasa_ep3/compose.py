# Original score + sound design for "Barangay Pag-asa" Episode 3 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: the hand on his shoulder ----
hum('1a', '1h', 28, .15); heart(st('1a') + .2, en('1a'), .36, 76); put(M, boom(.9), st('1a') + 1.45)
put(M, boom(1.1), st('1b')); put(M, braam(28, .42), st('1b')); tension('1b', '1e', 71, .045)
for k in np.arange(0, en('1e') - st('1d'), .52): put(M, taiko(.26), st('1d') + k)
put(M, piano(64, 3, .2), st('1f') + .2); put(M, piano(63, 3, .2), st('1f') + 1.5); heart(st('1f'), en('1f'), .34, 88)
put(M, boom(1.0), st('1g')); put(M, stab(52, .3), st('1g'))
for k in np.arange(0, S['1g']['dur'] - .1, .26): put(M, taiko(.3), st('1g') + k)
put(M, strings(71, S['1h']['dur'], .05, 1, .3, 2500), st('1h')); put(M, riser(S['1h']['dur'], .4), st('1h'))
x = st('1i'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 the tambay: gossip pizzicato that loses its smile when he walks by ----
pizz(st('2a') + .1, en('2c'), SAD, [(71, 0, 70, 71), (0, 72, 0, 71), (72, 0, 71, 69), (71, 0, 0, 0)], .075, .42)
put(M, piano(64, 3, .22), st('2d') + .2); put(M, piano(62, 3, .2), st('2d') + 1.5); put(M, strings(52, S['2d']['dur'], .06, .8, .6), st('2d'))
hum('2e', '2e', 28, .12); put(M, piano(59, 3, .2), st('2e') + .2)
bars(st('2f'), en('2f'), [(40, (59, 64, 67)), (36, (60, 64, 67)), (45, (60, 64, 69)), (35, (59, 63, 66))], [(71, 67), (72, 71), (69, 72), (71, 0)], .1, .012, 4, .22)
put(M, stab(55, .25), st('2g')); put(M, boom(.5), st('2g'))
WP = [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (41, (60, 65, 69)), (43, (62, 65, 71))]
WL = [(76, 79), (74, 71), (72, 76), (69, 72), (79, 84), (83, 79), (81, 77), (74, 77)]
bars(st('2h'), en('2h'), WP[:2], WL[:2], .1, .01, 4, .22); bars(st('2i'), en('2i'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69))], [(76, 72), (71, 67), (69, 0)], .15, .02, 4, .24)
# ---- 3 under the street lamp: his own hopeful theme, then it slips out of tune at 3i ----
def aral(k0, k1, v=.1, prog=WP, pv=.24):
    n = max(2, round((en(k1) - st(k0)) / 2.5)); bars(st(k0) + .1, en(k1), [prog[i % len(prog)] for i in range(n)], WL, v, .01, 6, pv)
put(M, boom(.6), st('3a') + .2); hum('3a', '3a', 28, .12); put(M, piano(64, 3, .2), st('3a') + .6); put(M, piano(59, 3, .2), st('3a') + 2.2)
bars(st('3b'), en('3c'), [(41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71))], [(69, 72), (76, 0), (74, 71)], .09, .01, 4, .2)
aral('3d', '3d', .13); put(M, stab(55, .16), st('3e')); put(M, stab(59, .14), st('3e') + .45); aral('3f', '3h', .11)
for i, n in enumerate((79, 84, 88)): put(M, bell(n, .06), st('3h') + 2.4 + i * .12)
hum('3i', '3k', 25, .12); tension('3i', '3k', 73, .03)
for i, n in enumerate((76, 79, 73, 70)): put(M, piano(n + (.28 if i > 1 else 0), 2.4, .2), st('3i') + .2 + i * 1.1); put(M, bell(n + .3, .04), st('3i') + .2 + i * 1.1)
put(M, piano(63, 3, .2), st('3k') + .3); put(M, piano(62, 3, .2), st('3k') + 1.8); put(M, boom(.6), st('3k'))
bars(st('3l'), en('3l'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(81, 77), (79, 83)], .13, .02, 4, .25)
ising('3m', '3m', (76, 74, 71, 70, 69), .05); put(M, strings(45, S['3m']['dur'], .07, 1, .8, 900), st('3m')); put(M, strings(73, S['3m']['dur'], .025, 2, .5, 2500, 8), st('3m'))
# ---- 4 what he did ----
hum('4a', '4a', 28, .14); put(M, piano(64, 3, .2), st('4a') + .3); put(M, piano(63, 3, .2), st('4a') + 2.2)
put(M, boom(.7), st('4b')); bars(st('4b'), en('4b'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69))], [(76, 72), (71, 67), (69, 72)], .13, .015, 4, .22)
for k in np.arange(0, en('4c') - st('4c') - .2, .4): put(M, taiko(.28), st('4c') + k)
tension('4c', '4d', 71, .045); hum('4c', '4d', 28, .14); put(M, boom(.9), st('4d') + 2.5); ising('4d', '4d', (76, 79, 74, 71), .06)
put(M, boom(1.0), st('4e')); put(M, braam(28, .35), st('4e')); hum('4e', '4e', 23, .16); put(M, choir(59, S['4e']['dur'] - .5, .06), st('4e')); put(M, choir(62, S['4e']['dur'] - .5, .05), st('4e'))
bars(st('4f'), en('4f'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(77, 81), (83, 0)], .14, .03, 4, .24)
ising('4g', '4h', (76, 79, 74, 71, 72, 76, 69, 72), .06)
for n in (45, 52, 60): put(M, strings(n, en('4h') - st('4g'), .05, 1, .8, 1600), st('4g'))
bars(st('4i'), en('4l'), [WP[i % 8] for i in range(max(6, round((en('4l') - st('4i')) / 2.7)))], WL, .13, .03, 6, .25)
for n in (60, 64, 67): put(M, choir(n, S['4l']['dur'] - .8, .06), st('4l'))
# ---- 5 the exam ----
pizz(st('5a') + .1, en('5b'), SAD, None, .06, .5); put(M, strings(55, S['5c']['dur'], .06, .5, .6), st('5c')); put(M, piano(71, 3, .22), st('5c') + .2); put(M, piano(74, 3, .22), st('5c') + 1.2)
hum('5d', '5e', 28, .12); tension('5d', '5e', 71, .035); heart(st('5e'), en('5e'), .28, 84)
aral('5f', '5f', .1, WP, .2); put(M, boom(.6), st('5g')); hum('5g', '5g', 31, .1); put(M, riser(S['5g']['dur'], .2), st('5g'))
for i, n in enumerate((67, 71, 74, 79)): put(M, strings(n, en('5h') - st('5g') - i * 1.1, .035, 1.2, .8, 2200), st('5g') + i * 1.1)
bars(st('5h'), en('5h'), [(41, (60, 65, 69)), (43, (62, 67, 71)), (48, (64, 67, 72))], [(81, 84), (83, 86), (88, 0)], .16, .03, 4, .27)
# ---- 6 the letter ----
for k in np.arange(0, S['6a']['dur'] - .2, .3): put(M, taiko(.34), st('6a') + k); put(M, stab(52 if int(k / .3) % 4 else 55, .11), st('6a') + k)
put(M, strings(64, S['6a']['dur'], .07, .4, .3, 2400), st('6a')); hum('6b', '6c', 28, .13); heart(st('6b') + .2, en('6b'), .3, 70); put(M, piano(64, 3, .2), st('6b') + .4); put(M, piano(63, 3, .2), st('6b') + 2.2)
put(M, piano(59, 4, .2), st('6c') + .3); put(M, piano(58, 4, .2), st('6c') + 2.4)
x = st('6d'); put(M, strings(76, S['6d']['dur'], .06, 2.2, .3, 3000), x); put(M, strings(52, S['6d']['dur'], .06, 1.5, .3, 900), x); ising('6d', '6d', (76, 79, 74, 71), .08); put(M, boom(.9, 4), x + 2.6)
put(M, boom(1.2), st('6e')); put(M, braam(28, .45), st('6e')); tension('6e', '6e', 74, .05)
bars(st('6f'), en('6f'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (43, (62, 67, 71))], [(76, 79), (77, 76), (74, 0)], .15, .03, 4, .25)
put(M, boom(1.1), st('6g') + .5); hum('6g', '6h', 23, .16); x = st('6h'); heart(x, en('6h') - .3, .45, 64); put(M, strings(82, S['6h']['dur'] - .1, .055, 2.5, .05, 3500, 12), x); put(M, braam(23, .45, 3), x + .1); put(M, riser(S['6h']['dur'], .55), x)
x = st('6i'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int(en('6h') * SR), int((st('6i') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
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
for k in ('1b', '1g', '2a', '3d', '4b', '4e', '4f', '5d', '6a', '6e'): put(X, whoosh(), max(0, st(k) - .25))
put(X, whoosh(.2, .7), st('1a') + .85); put(X, knock(.7), st('1a') + 1.45); put(X, knock(.8), st('1b') + .05); put(X, paper(.3, .16), st('1b')); put(X, click(.5), st('1c') + .1)
for k in ('1f', '4a', '4d', '6b', '6c', '6d', '6f'): put(X, paper(), st(k) + .15)
put(X, paper(.5, .16), st('6b') + 1.5); steps('2d', .45); steps('3m', .62, .15); steps('4l', .55, .18); steps('4c', .22, .3); steps('6a', .22, .32); steps('4g', .5, .1)
put(X, clang(620, .12), st('4c') + .1); put(X, clang(620, .2), st('4d') + 2.3)
put(X, knock(1.0), st('3a') + .3)   # PUTOL NA stamp
for j in range(4): pencil(st('3h') + .25 + j * .55, 3)
pencil(st('5h') + 2.5, 8, .09)
for j in range(4): put(X, clang(3900 + 420 * j, .05), st('4i') + .5 + j * .09)   # the coins
put(X, engine(S['5a']['dur'], .035), st('5a'))
for y in np.arange(st('5d'), en('5g'), 1.0): put(X, click(.16), y); put(X, click(.09), y + .5)   # the classroom clock
for d in (0, .55): t = tt(1.4); put(X, sum(np.sin(2 * np.pi * f * t) for f in (1180, 1770, 2640)) * (np.sin(2 * np.pi * 21 * t) > -.3) * np.exp(-t * 3) * .03, st('5d') + d)
put(X, click(1.4), st('6g') + .5); put(X, click(1.0), st('6g') + .57); t = tt(1.1); put(X, np.sin(2 * np.pi * (2400 + 2600 * t) * t) * np.minimum(1, t / .3) * np.exp(-t * 2) * .02, st('6g') + .6)   # phone camera and flash
for a, b_, d in (('2a', '2i', 2.1), ('5a', '5c', 1.7), ('5d', '5d', 1.6)):
    for x in np.arange(st(a) + .3, en(b_) - .4, d): chirp(x)
for a, b_ in (('1a', '1h'), ('3b', '3g'), ('3j', '4a'), ('4f', '4l'), ('6b', '6b'), ('6e', '6h')): crickets(st(a), en(b_))
put(X, murmur(S['2a']['dur']), st('2a')); put(X, murmur(en('2d') - st('2b'), .035), st('2b')); put(X, murmur(S['2f']['dur'], .03), st('2f'))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
