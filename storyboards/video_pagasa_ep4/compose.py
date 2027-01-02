# Original score + sound design for "Barangay Pag-asa" Episode 4 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: her finger over the button, then a million ----
hum('1a', '1e', 28, .15); heart(st('1a') + .3, en('1a'), .34, 72); put(M, boom(.9), st('1a') + .2); put(M, piano(64, 3, .2), st('1b') + .1); put(M, piano(63, 3, .2), st('1b') + 1.6)
pizz(st('1c'), en('1c'), SAD, [(71, 0, 70, 71)], .07, .42); tension('1d', '1d', 73, .05)
for k in np.arange(0, S['1d']['dur'] - .1, .4): put(M, taiko(.3), st('1d') + k)
put(M, riser(S['1d']['dur'], .4), st('1d')); put(M, boom(1.0), st('1e') + .1)
for k in np.arange(0, 1.75, .125): put(M, stab(60 + int(k * 8), .1), st('1f') + k)
put(M, riser(1.8, .4), st('1f')); put(M, boom(1.2, 4), st('1f') + 1.8); put(M, braam(28, .42, 3), st('1f') + 1.8); hum('1f', '1f', 28, .14); heart(st('1f') + 2.6, en('1f'), .36, 80)
x = st('1g'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 famous: a cheeky little band that runs out of steam ----
pizz(st('2a') + .1, en('2c'), SUN, [(79, 0, 83, 0), (76, 79, 0, 0), (0, 76, 79, 76), (74, 0, 78, 0)], .085, .3)
for k in np.arange(st('2a') + .1, en('2c') - .2, .6): put(M, taiko(.16), k)
pizz(st('2d') + .1, st('2d') + S['2d']['dur'] * .62, SUN, None, .06, .3); tension('2d', '2d', 71, .035); hum('2d', '2d', 28, .1)
put(M, stab(55, .25), st('2e')); put(M, boom(.5), st('2e')); put(M, piano(59, 3, .2), st('2e') + .2); pizz(st('2f') + .05, en('2f'), SAD, None, .06, .42)
hum('2g', '2g', 28, .13); heart(st('2g') + .2, en('2g'), .26, 84); pizz(st('2h') + .05, en('2h'), SUN, [(76, 0, 79, 0)], .06, .4)
ising('2i', '2i', (76, 79, 74, 71, 72, 76), .06)
for n in (45, 52, 60): put(M, strings(n, en('2k') - st('2i'), .05, 1, .9, 1500), st('2i'))
tension('2j', '2j', 72, .04); heart(st('2j') + .3, en('2j') - .8, .24, 66); ising('2k', '2k', (76, 74, 71), .05)
# ---- 3 the birthday: her own little music box (original tune) that nobody comes to hear ----
def kahon(k0, k1, notes, v=.07, slow=1):
    a, d = st(k0) + .2, (en(k1) - st(k0) - .4) / len(notes)
    for i, n in enumerate(notes):
        if n: put(M, bell(n, v), a + i * d * slow); put(M, piano(n - 12, 1.4, v * 1.9), a + i * d * slow)
warm('3a', '3b', .09, .2); kahon('3a', '3a', (79, 84, 83, 79, 81, 77, 79, 0), .06); kahon('3b', '3b', (84, 88, 86, 84), .05)
put(M, piano(64, 3, .22), st('3c') + .2); put(M, piano(62, 3, .2), st('3c') + 1.6); put(M, piano(59, 4, .2), st('3c') + 3.2); put(M, strings(52, S['3c']['dur'], .05, .8, .8), st('3c'))
bars(st('3d'), en('3d'), [(45, (60, 64, 69)), (40, (59, 64, 67))], [(76, 72), (71, 67)], .1, .01, 4, .2); hum('3e', '3e', 28, .1); kahon('3e', '3e', (79, 77, 74, 71), .045)
bars(st('3f'), en('3f'), [(41, (60, 65, 69)), (40, (59, 64, 67)), (45, (60, 64, 69))], [(77, 76), (74, 71), (72, 0)], .15, .02, 4, .24)
put(M, strings(60, S['3g']['dur'], .035, 1.2, .8, 1200), st('3g')); put(M, strings(67, S['3g']['dur'], .03, 1.4, .8, 1200), st('3g'))   # she sings almost alone
warm('3i', '3j', .11, .24, 2)
# ---- 4 the soup ----
warm('4a', '4d', .12, .24, 0); kahon('4c', '4c', (79, 84, 83, 79, 81, 84), .05); warm('4e', '4e', .13, .26, 4)
put(M, strings(71, 1.6, .05, .6, .2, 2600, 8), en('4e') - 1.4); pizz(st('4f') + .05, en('4f'), SUN, [(79, 0, 83, 0)], .06, .34)
hum('4g', '4j', 26, .15); put(M, boom(.8), st('4g')); tension('4g', '4g', 72, .05); heart(st('4g') + .4, en('4g'), .34, 88); put(M, riser(S['4g']['dur'], .3), st('4g'))
put(M, boom(1.2), st('4h')); put(M, braam(28, .4), st('4h')); tension('4h', '4i', 74, .045); heart(st('4h') + .5, en('4i'), .34, 104); put(M, piano(64, 4, .2), st('4j') + .3); put(M, piano(63, 4, .2), st('4j') + 1.6)
# ---- 5 the truth: almost no music, then one piano ----
hum('5a', '5c', 25, .11); put(M, piano(59, 4, .18), st('5a') + 1.2); put(M, piano(58, 4, .18), st('5a') + 3.4)
put(M, piano(64, 4, .17), st('5b') + .4); put(M, piano(62, 4, .17), st('5b') + 3); put(M, strings(73, S['5c']['dur'], .028, 2, .8, 2600, 8), st('5c')); put(M, boom(.8), st('5c')); heart(st('5c') + .4, en('5c'), .26, 60)
bars(st('5d'), en('5d'), [(45, (60, 64, 69)), (40, (59, 64, 67))], [(76, 72), (71, 0)], .1, .01, 4, .2); ising('5e', '5e', (76, 79, 74, 71, 72, 76), .05)
for n in (41, 48, 57): put(M, strings(n, S['5e']['dur'], .045, 1.2, .8, 1500), st('5e'))
put(M, boom(1.0), st('5f')); hum('5f', '5h', 23, .15); put(M, choir(59, S['5g']['dur'] + 1, .05), st('5g')); put(M, bell(70, .06), st('5g') + .1)
heart(st('5h') + .2, en('5h'), .36, 92); tension('5h', '5h', 71, .05); put(M, piano(67, 3, .2), st('5i') + .6); put(M, piano(71, 3, .2), st('5i') + 1.5)
warm('5j', '5j', .1, .2, 2)
bars(st('5k'), en('5k'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71))], [(76, 72), (77, 76), (79, 76), (74, 71)], .17, .03, 4, .26)
warm('5l', '5l', .15, .27, 4)
for n in (60, 64, 67): put(M, choir(n, S['5l']['dur'], .07), st('5l'))
kahon('5l', '5l', (79, 84, 83, 79, 84), .05); warm('5m', '5n', .11, .23, 0); pizz(st('5n') + .1, en('5n') - .4, SUN, None, .04, .44)
# ---- 6 the chat she forgot ----
warm('6a', '6a', .1, .22, 4); kahon('6a', '6a', (79, 84, 83, 79, 0), .06); hum('6b', '6g', 25, .15); put(M, piano(64, 4, .18), st('6b') + .7); put(M, piano(63, 4, .18), st('6b') + 2.6)
heart(st('6c') + .2, en('6d'), .3, 64); tension('6c', '6d', 73, .04); put(M, boom(1.0), st('6d') + .5)
put(M, boom(1.2), st('6e')); put(M, braam(28, .45), st('6e')); tension('6e', '6f', 74, .05); heart(st('6f'), en('6f'), .42, 100)
put(M, boom(1.25, 4), st('6g') + .2); put(M, braam(23, .5, 3.4), st('6g') + .2); put(M, strings(82, S['6g']['dur'], .055, 1.5, .1, 3500, 12), st('6g'))
for k in np.arange(0, en('6i') - st('6h') - .2, .27): put(M, taiko(.36), st('6h') + k); put(M, stab(52 if int(k / .27) % 4 else 55, .11), st('6h') + k)
put(M, strings(64, en('6i') - st('6h'), .07, .4, .3, 2400), st('6h')); put(M, riser(en('6i') - st('6h'), .3), st('6h'))
put(M, boom(1.0), st('6j')); ising('6j', '6j', (76, 79, 74, 70), .05); put(M, strings(82, S['6j']['dur'] - .1, .04, 2.5, .05, 3500, 12), st('6j')); put(M, riser(S['6j']['dur'], .45), st('6j'))
x = st('6k'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int((en('6j') - .02) * SR), int((st('6k') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
a, b_ = int(st('3h') * SR), int(en('3h') * SR); M[a:b_] *= np.maximum(.12, np.exp(-np.arange(b_ - a) / SR * 4))[:, None]   # quiet for the knocks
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
for k in ('1e', '1g', '2a', '3a', '4g', '4h', '5g', '5m', '6e', '6h'): put(X, whoosh(), max(0, st(k) - .25))
put(X, ting(.2), en('1d') - .25); put(X, ting(.16), st('1e') + .2)
for k in np.arange(.1, 1.75, .09): put(X, click(.22), st('1f') + k)
put(X, murmur(en('2c') - st('2a'), .06), st('2a')); put(X, clap(S['2a']['dur'], .1), st('2a')); put(X, click(1.0), en('2c') - .5); put(X, murmur(en('2h') - st('2e'), .025), st('2e'))
for i in range(11): put(X, pop(.15), st('2d') + .2 + i * .42); put(X, ting(.05), st('2d') + .35 + i * .6) if i % 2 else None
put(X, ting(.12), st('3c') + .05); put(X, pop(.2), st('3c') + 1.5)
for y in np.arange(st('3d') + .2, en('3h') - .4, 1.0): put(X, click(.12), y); put(X, click(.07), y + .5)   # the clock in the empty house
for i in range(3): put(X, clang(523, .05), st('3e') + .5 + i * 1.25)
put(X, paper(.25, .12), st('3g') + .1)
for d in (.5, 1.5, 2.5): put(X, knock(1.1), st('3h') + d)
put(X, clang(1450, .06), st('4a') + .2); put(X, paper(), st('4c') + .15); put(X, clang(1700, .07), st('4d') + .2)
put(X, ting(.2), st('4e') + 3.3); put(X, ting(.16), st('4e') + 3.75); put(X, basag(.7), st('4h') + .02); put(X, thunder(.35), st('5c') + .2)
put(X, click(.9), en('5h') - .15); put(X, ting(.1), st('5i') + .55); put(X, click(.7), st('5m') + 1.1); put(X, paper(.2, .1), st('5m') + 1.2); steps('5n', .5, .13)
put(X, lp(R.normal(0, 1, int(.5 * SR)), 1400) * np.exp(-tt(.5) * 6) * .12, st('6a') + .5)   # the candle
put(X, ting(.24), st('6b') + .15); put(X, ting(.18), st('6b') + .65); put(X, pop(.22), st('6c') + .2); put(X, pop(.2), st('6c') + 3.6); put(X, pop(.35), st('6d') + .5)
for k in np.arange(.3, S['6f']['dur'] - .2, .26): put(X, click(.2), st('6f') + k)
put(X, ting(.26), st('6g') + .2); put(X, knock(.6), st('6h') + .02); steps('6h', .24, .32, '6i')
for a, b_, d in (('2a', '2h', 2.1),):
    for x in np.arange(st(a) + .3, en(b_) - .4, d): chirp(x)
for a, b_ in (('1a', '1e'), ('2i', '2k'), ('3h', '3i'), ('5m', '5n'), ('6h', '6j')): crickets(st(a), en(b_))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
