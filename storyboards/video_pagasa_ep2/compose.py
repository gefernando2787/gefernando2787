# Original score + sound design for "Barangay Pag-asa" Episode 2 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: straight on from Episode 1's last cry ----
hum('1a', '1g', 28, .15); put(M, boom(.8), .05)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .08), .3 + i * .9)
put(M, boom(1.0), st('1b')); put(M, braam(28, .42), st('1b')); tension('1b', '1d', 71, .05)
for k in np.arange(0, en('1d') - st('1c'), .4): put(M, taiko(.34), st('1c') + k)
put(M, boom(1.1), st('1e') + .1); put(M, braam(28, .35), st('1e') + .1); heart(st('1f'), en('1f'), .34, 80)
put(M, piano(64, 3, .2), st('1f') + .3); put(M, piano(63, 3, .2), st('1f') + 1.8); put(M, boom(.6), st('1g')); put(M, strings(71, S['1g']['dur'], .05, 1, .3, 2500), st('1g'))
hum('1h', '1h', 23, .16); put(M, riser(S['1h']['dur'], .4), st('1h'))
x = st('1i'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 the greedy one: busybody pizzicato that turns heavy at 2l ----
pizz(st('2a') + .1, en('2b'), SAD, None, .075, .42); put(M, boom(.8), st('2c')); put(M, stab(52, .3), st('2c'))
pizz(st('2d'), en('2d'), SUN, [(74, 0, 79, 78)]); hum('2e', '2e', 28, .13); put(M, piano(63, 3, .22), st('2e') + .3)
pizz(st('2f') + .1, en('2g'), SAD, [(71, 0, 70, 71), (0, 72, 0, 71), (72, 0, 71, 69), (71, 0, 0, 0)], .07, .44)
bars(st('2h'), en('2i'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (43, (62, 67, 71))], [(76, 72), (69, 72), (71, 0)], .08, .01, 4, .2)
put(M, boom(.7), st('2j')); hum('2j', '2j', 28, .13); tension('2j', '2j', 71, .04)
ising('2k', '2k', (76, 79, 74, 71), .06); put(M, boom(1.2), st('2l')); put(M, braam(28, .5), st('2l')); tension('2l', '2l', 74, .05)
put(M, piano(64, 4, .22), st('2m') + .5); put(M, strings(52, S['2m']['dur'], .05, .8, .8), st('2m'))
for k in np.arange(0, S['2n']['dur'] - .2, .5): put(M, taiko(.36), st('2n') + k); put(M, stab(52, .12), st('2n') + k + .25)
bars(st('2o'), en('2o'), [(45, (60, 64, 69)), (35, (59, 63, 66))], [(72, 76), (75, 71)], .1, .01, 4, .22)
# ---- 3 the follow: nervous plucks, then the truth opens up at 3e ----
for i, n in enumerate((64, 67, 71, 70)): put(M, piano(n, 1.8, .2), st('3a') + .3 + i * 1.3)
put(M, strings(52, S['3a']['dur'], .05, 1, .8), st('3a')); hum('3b', '3d', 28, .13); tension('3b', '3b', 71, .04); heart(st('3b') + .3, en('3b'), .28, 70)
pizz(st('3c'), en('3d'), SAD, None, .08, .36); put(M, riser(S['3d']['dur'], .22), st('3d'))
WP = [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (41, (60, 65, 69)), (43, (62, 65, 71))]
WL = [(76, 79), (74, 71), (72, 76), (69, 72), (79, 84), (83, 79), (81, 77), (74, 77)]
bars(st('3e') + .3, en('3h'), WP, WL, .11, .015); put(M, piano(72, 3, .24), st('3i') + .2); put(M, piano(79, 3, .22), st('3i') + 1.1)
for n in (48, 55, 64): put(M, strings(n, S['3i']['dur'], .05, .6, .6), st('3i'))
bars(st('3j'), en('3j'), [(41, (60, 65, 69)), (43, (62, 67, 71)), (48, (64, 67, 72))], [(84, 81), (83, 86), (88, 0)], .16, .03, 4, .26)
for n in (60, 64, 67): put(M, choir(n, S['3j']['dur'] - .5, .06), st('3j'))
# ---- 4 the ledger: warm piano, her wound, his house ----
put(M, stab(52, .3), st('4a')); put(M, boom(.6), st('4a')); bars(st('4b') + .2, en('4d'), WP[:6], WL[:6], .12, .015, 6, .24)
put(M, boom(.6), st('4e')); bars(st('4e'), en('4f'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69)), (40, (59, 64, 68))], [(76, 72), (71, 67), (69, 72), (71, 0)], .13, .015, 4, .22)
bars(st('4g'), en('4h'), [(45, (60, 64, 69)), (43, (62, 67, 71)), (41, (60, 65, 69))], [(72, 0), (74, 71), (72, 69)], .09, .01, 4, .2)
ising('4i', '4i', (76, 79, 74, 71, 72, 76), .07)
for n in (45, 52, 60): put(M, strings(n, en('4j') - st('4i'), .05, 1, .6, 1700), st('4i'))
put(M, piano(72, 3, .24), st('4j') + .3); put(M, piano(71, 3, .22), st('4j') + 1.7); put(M, piano(69, 3, .22), st('4j') + 3)
bars(st('4k'), en('4k'), [(41, (60, 65, 69)), (43, (62, 67, 71)), (48, (64, 67, 72))], [(81, 77), (79, 83), (84, 0)], .17, .03, 4, .27)
# ---- 5 the missing letter ----
hum('5a', '5g', 28, .13); put(M, piano(64, 3, .22), st('5a') + .3); put(M, piano(63, 3, .2), st('5a') + 2)
tension('5b', '5c', 71, .035); put(M, boom(.9), st('5c')); put(M, piano(76, 3, .2), st('5d') + .3); put(M, piano(75, 3, .2), st('5d') + 1.8)
put(M, boom(1.0), st('5e')); put(M, braam(28, .35), st('5e')); heart(st('5e') + .5, en('5f'), .32, 66)
bars(st('5g'), en('5g'), [(40, (59, 64, 67)), (36, (60, 64, 67))], [(83, 79), (76, 72)], .17, .02, 4, .25); bars(st('5h'), en('5h'), [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(76, 79), (74, 71), (72, 76), (69, 0)], .12, .01, 4, .24)
hum('5i', '5j', 23, .16); tension('5i', '5j', 74, .045); put(M, riser(en('5j') - st('5i'), .4), st('5i')); put(M, boom(.9), st('5k') + .05)
for k in np.arange(0, en('5l') - st('5k') - .2, .33): put(M, taiko(.36), st('5k') + .3 + k); put(M, stab(52 if int(k * 3) % 4 else 51, .11), st('5k') + .3 + k)
tension('5k', '5l', 76, .05)
# ---- 6 under the street lamp ----
hum('6a', '6g', 28, .15); heart(st('6a') + .2, en('6c'), .34, 78); put(M, piano(64, 3, .2), st('6b') + .2); put(M, piano(63, 3, .2), st('6b') + 1.7); tension('6c', '6d', 71, .04)
put(M, boom(.9), st('6d')); put(M, boom(1.1, 4), st('6e')); put(M, braam(28, .35, 3), st('6e')); ising('6d', '6e', (76, 79, 74, 71, 72, 76, 69, 71), .07)
put(M, strings(76, S['6f']['dur'], .06, .5, .4, 2500), st('6f')); put(M, strings(67, S['6f']['dur'], .06, .5, .4, 2000), st('6f'))
x = st('6g'); heart(x, en('6g') - .3, .45, 64); put(M, strings(82, S['6g']['dur'] - .1, .055, 2.5, .05, 3500, 12), x); put(M, braam(23, .45, 3), x + .1); put(M, riser(S['6g']['dur'], .55), x)
x = st('6h'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int(en('6g') * SR), int((st('6h') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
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
for a, b_, v in (('1a', '1e', .055), ('1f', '1f', .022), ('1g', '1g', .05)):
    for lo, hi, p in ((700, 7000, -.2), (500, 5000, .2)): put(X, fade(nz(en(b_) - st(a), lo, hi), .3, .2), st(a), v, p)
for k, d in (('1a', .2), ('1a', 2.4), ('1c', .5), ('1e', .1), ('1g', 1.3)): put(X, thunder(.42), st(k) + d)
for k in ('1b', '1d', '2a', '2c', '2l', '2n', '3b', '3e', '4e', '4i', '5h', '5l', '6g'): put(X, whoosh(), max(0, st(k) - .25))
put(X, knock(1.3), st('1e') + .1); put(X, thunder(.3)[:SR], st('1e') + .1); put(X, click(.5), st('1e') + .5); put(X, click(.5), st('1f') + .1)   # door slammed and locked
put(X, paper(.3, .2), st('1c') + .1); put(X, paper(.4, .1), st('1h') + .1)
for j in range(13): put(X, paper(.12, .16 + .01 * j), st('1h') + .9 + j * .1)   # the page tears
def steps(k, gap, v=.16, k1=None):
    for y in np.arange(st(k) + .1, en(k1 or k) - .1, gap): put(X, step(v), y)
steps('1d', .24, .32); steps('2a', .46); steps('2n', .4, .2); steps('3b', .62, .3); steps('3c', .5, .2); steps('3d', .55, .15); steps('3j', .55, .14); steps('5l', .2, .36)
def clang(f=1900, v=.3): t = tt(.9); return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) * a for r, a, d in ((1, 1, 7), (1.51, .7, 9), (2.37, .5, 13), (3.1, .3, 18))) * v + hp(R.normal(0, 1, len(t)), 2500) * np.exp(-t * 60) * v
for d, f, v in ((0, 1900, .5), (.16, 2300, .34), (.29, 1700, .28), (.39, 2100, .2), (.47, 1950, .14)): put(X, clang(f, v), st('5k') + .02 + d)   # the can he kicks
for d, v in ((.1, .16), (.35, .1), (.6, .07)): put(X, clang(2100, v), st('5l') + d)
for k, d in (('4h', .25), ('4i', .3), ('4j', .2)):
    for j in range(4): put(X, clang(4200 + 500 * j, .035), st(k) + d + j * .07)   # keys
put(X, knock(.6), st('4b') + .05); put(X, paper(), st('4b') + .1)
for i in range(5): put(X, knock(.42), st('4b') + .25 + i * .38 + .14)   # BAYAD NA, five stamps
for k in ('2b', '4c', '5i', '6c', '6d', '6f'): put(X, paper(), st(k) + .15)
for k, d in (('3e', .5), ('3f', .4), ('3f', 1.9), ('5b', .3), ('5i', .5)): put(X, knock(.22), st(k) + d); put(X, paper(.3, .07), st(k) + d)
put(X, clang(620, .16), st('5e') + .1)
t = tt(1.5); put(X, fade(bp(ss.sawtooth(2 * np.pi * np.cumsum(430 + 70 * np.sin(2 * np.pi * 1.5 * t)) / SR), 700, 2200) * np.clip(np.sin(2 * np.pi * 1.4 * t), 0, 1), .1, .2) * .05, st('3f') + 1.0)   # a baby behind the door
put(X, engine(1.4, .09), st('2n'))
for a, b_, d in (('2a', '2k', 2.1), ('2o', '3a', 2.3), ('5h', '5h', 1.5)):
    for x in np.arange(st(a) + .3, en(b_) - .4, d): chirp(x)
for a, b_ in (('3b', '3j'), ('4a', '4d'), ('4f', '4h'), ('5a', '5g'), ('5i', '5j'), ('6a', '6g')): crickets(st(a), en(b_))
put(X, murmur(S['2a']['dur']), st('2a')); put(X, murmur(S['2f']['dur'], .06), st('2f'))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
