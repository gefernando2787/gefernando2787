# Original score + sound design for "Barangay Pag-asa" Episode 5 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
# ---- 1 hook: a polite stranger, and two eyes behind him ----
hum('1a', '1f', 26, .15); put(M, boom(.8), st('1a') + .3); put(M, piano(64, 3, .2), st('1a') + 2.4); put(M, piano(63, 3, .2), st('1a') + 4.2)
heart(st('1b') + .3, en('1c'), .28, 62); put(M, boom(.9), st('1c') + .05); tension('1c', '1d', 72, .045); put(M, piano(59, 3, .22), st('1d') + .1)
put(M, boom(1.1), st('1e')); put(M, braam(26, .34), st('1e')); heart(st('1e') + .5, en('1f'), .36, 88); tension('1e', '1f', 74, .045); put(M, riser(S['1f']['dur'], .42), st('1f')); put(M, choir(62, 3, .05), st('1f') + 2.4)
x = st('1g'); put(M, boom(1.2, 4), x); put(M, braam(26, .45, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 4, .08, .15, 1.2, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.8, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 an hour before ----
put(M, boom(.9), st('2a')); hum('2a', '2b', 28, .13); heart(st('2a') + .2, en('2b'), .34, 108); tension('2a', '2b', 73, .04)
for k in np.arange(st('2a') + .1, en('2b') - .2, .28): put(M, stab(52 if int((k - st('2a')) / .28) % 4 else 55, .06), k)
pizz(st('2c') + .05, en('2c'), SAD, [(71, 0, 70, 71)], .075, .4); bars(st('2d'), en('2e'), [(45, (60, 64, 69)), (40, (59, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67))], [(76, 72), (71, 67), (72, 69), (74, 0)], .11, .02, 4, .2)
warm('2f', '2f', .1, .2, 2); pizz(st('2g') + .05, en('2g') - 1.4, SUN, [(79, 0, 83, 0), (76, 79, 0, 0)], .07, .36); put(M, piano(63, 4, .2), en('2g') - 1.5); tension('2g', '2g', 71, .03)
ising('2h', '2h', (76, 79, 74, 71, 72, 76), .055); put(M, piano(59, 3, .2), st('2i') + .3); put(M, piano(58, 3, .2), st('2i') + 1.8); ising('2j', '2j', (76, 79, 74, 71, 72, 70), .055)
for n in (45, 52, 60): put(M, strings(n, en('2j') - st('2h'), .05, 1, .9, 1500), st('2h'))
# ---- 3 the answer ----
put(M, boom(1.1), st('3a')); hum('3a', '3f', 26, .15); heart(st('3a') + .3, en('3b'), .36, 76); tension('3b', '3b', 73, .045)
pizz(st('3c') + .05, en('3c'), SAD, [(0, 71, 0, 70)], .065, .38); put(M, boom(.8), st('3d') + .1); put(M, piano(63, 3, .2), st('3d') + .3); tension('3d', '3e', 72, .04); pizz(st('3e') + .05, en('3e'), SAD, None, .05, .42)
for k in np.arange(0, S['3f']['dur'] - .1, .45): put(M, taiko(.3), st('3f') + k)
put(M, strings(52, S['3f']['dur'], .09, .8, .6, 2200), st('3f')); put(M, strings(59, S['3f']['dur'], .07, .8, .6, 2200), st('3f')); put(M, piano(71, 2, .22), st('3f') + 1); put(M, piano(70, 2, .22), st('3f') + 3)
for k in np.arange(0, en('3h') - st('3g') - .2, .26): put(M, taiko(.32), st('3g') + k); put(M, stab(52 if int(k / .26) % 4 else 55, .09), st('3g') + k)
put(M, strings(64, en('3h') - st('3g'), .07, .3, .3, 2600), st('3g')); put(M, riser(en('3h') - st('3g'), .28), st('3g'))
# ---- 4 the tarp ----
put(M, boom(1.0), st('4a')); hum('4a', '4h', 25, .16); put(M, piano(59, 3, .2), st('4a') + .3); put(M, piano(58, 3, .2), st('4a') + 2.4); pizz(st('4b') + .05, en('4b'), SAD, None, .055, .38)
put(M, boom(1.0), st('4c')); tension('4c', '4f', 73, .05); heart(st('4c') + .4, en('4f'), .34, 80); put(M, stab(56, .2), st('4d')); put(M, piano(63, 3, .22), st('4f') + .4)
heart(st('4g'), en('4g'), .46, 104); tension('4g', '4g', 76, .055); put(M, riser(S['4g']['dur'], .42), st('4g'))
heart(st('4h') + .2, en('4h') - .6, .42, 58); put(M, strings(82, S['4h']['dur'] - .3, .03, 1.2, .1, 3500, 12), st('4h')); put(M, riser(1.6, .3), en('4h') - 1.6)
put(M, stab(67, .3), st('4i') + .02); put(M, stab(72, .3), st('4i') + .2); pizz(st('4j') + .05, en('4j'), SUN, [(79, 0, 83, 0), (76, 79, 0, 0)], .08, .36)
# ---- 5 Joy ----
hum('5a', '5c', 25, .11); put(M, piano(59, 4, .18), st('5a') + .6); put(M, piano(64, 4, .2), st('5b') + .3); put(M, piano(71, 4, .2), st('5b') + 1.7); tension('5c', '5c', 72, .035); heart(st('5c') + .3, en('5c'), .24, 60)
put(M, boom(.9), st('5d')); bars(st('5d') + .1, en('5d'), [(45, (60, 64, 69)), (40, (59, 64, 67))], [(76, 72), (71, 67)], .11, .02, 4, .2); hum('5e', '5e', 23, .15); tension('5e', '5e', 74, .045); put(M, riser(S['5e']['dur'], .3), st('5e'))
put(M, boom(1.25, 4), st('5f') + .1); put(M, braam(23, .4, 3), st('5f') + .1); put(M, choir(59, S['5g']['dur'] + 1, .06), st('5g')); put(M, strings(47, S['5g']['dur'], .07, .8, .8, 1500), st('5g'))
for i, n in enumerate((76, 74, 71, 69)): put(M, piano(n, 2.2, .2), st('5g') + .4 + i * 1.15)
bars(st('5h'), en('5i'), [(45, (60, 64, 69)), (41, (60, 65, 69)), (48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69))], [(76, 72), (77, 76), (79, 76), (74, 71), (72, 0)], .17, .03, 4, .26)
for n in (57, 64): put(M, choir(n, S['5i']['dur'], .055), st('5i'))
# ---- 6 the terminal ----
put(M, boom(.9), st('6a')); hum('6a', '6d', 26, .14); tension('6b', '6b', 72, .035); heart(st('6b') + .3, en('6b'), .26, 72); put(M, boom(1.0), st('6c')); put(M, stab(51, .2), st('6c')); heart(st('6c') + .3, en('6d'), .34, 88); tension('6c', '6d', 73, .045)
put(M, strings(57, 3.4, .1, .8, .6, 2000), st('6e')); put(M, strings(64, 3.4, .08, .9, .6, 2000), st('6e')); put(M, piano(76, 2, .22), st('6e') + .4); put(M, piano(72, 2, .22), st('6e') + 1.6)
put(M, piano(63, 4, .24), st('6e') + 3.7); tension('6e', '6e', 71, .04); hum('6f', '6f', 23, .18); put(M, boom(1.2, 4), st('6f')); put(M, braam(23, .42, 3), st('6f')); put(M, bell(70, .07), st('6f') + 1.2)
# ---- 7 found, and the other half ----
pizz(st('7a') + .05, en('7a'), SUN, None, .07, .32); warm('7b', '7b', .14, .27, 0)
for n in (60, 64, 67): put(M, choir(n, S['7b']['dur'], .06), st('7b'))
warm('7c', '7d', .13, .25, 2); hum('7e', '7g', 26, .14); ising('7e', '7e', (76, 79, 74, 70), .05); tension('7e', '7e', 71, .03)
put(M, boom(1.2), st('7f')); put(M, braam(28, .34), st('7f')); put(M, piano(64, 4, .22), st('7f') + 3.0); put(M, boom(1.1), st('7f') + 4.7); put(M, piano(63, 4, .24), st('7f') + 4.7); tension('7f', '7g', 74, .045); heart(st('7g') + .2, en('7g'), .32, 70)
hum('7i', '7i', 23, .17); put(M, boom(1.0), st('7i') + .1); put(M, piano(59, 4, .2), st('7i') + .5); put(M, strings(82, S['7i']['dur'] - .1, .04, 2.5, .05, 3500, 12), st('7i')); put(M, riser(S['7i']['dur'], .42), st('7i'))
x = st('7j'); put(M, boom(1.25, 4), x + .35)
for i, n in enumerate((76, 79, 74, 71)): put(M, bell(n, .1), x + .9 + i * .6); put(M, piano(n, 2, .2), x + .9 + i * .6)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

a, b_ = int((en('7i') - .02) * SR), int((st('7j') + .33) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 18)[:, None]   # cut to black = silence
a, b_ = int(st('7h') * SR), int(en('7h') * SR); M[a:b_] *= np.maximum(.12, np.exp(-np.arange(b_ - a) / SR * 4))[:, None]   # quiet for the knocks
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
for k in ('1d', '1g', '2a', '2c', '3a', '4d', '5d', '5h', '6f', '7a', '7f'): put(X, whoosh(), max(0, st(k) - .25))
ride = lambda a, b, v=.09, f=46: put(X, engine(en(b) - st(a), v, f), st(a))
ride('1a', '1c', .035, 34); ride('1e', '1f', .035, 34); ride('2f', '2f', .07); ride('2j', '2j', .06); ride('3a', '3b', .04, 36); ride('3c', '3f', .08, 50); ride('4a', '4f', .07, 48); ride('4g', '4g', .03, 34); ride('5a', '5c', .06, 46); ride('5h', '5i', .045, 44); ride('6e', '6e', .1, 30)
steps('1a', .55, .16); put(X, ting(.1), st('1d') + .1); put(X, paper(.4, .14), st('1f') + .5); put(X, paper(.3, .12), st('1f') + 3)
for d in (0, .22, .44): put(X, knock(.8), st('2a') + .05 + d)
for d in (.3, 1.1, 1.9, 2.8): put(X, paper(.3, .12), st('2b') + d)
steps('2g', .26, .13); put(X, paper(.5, .16), en('2g') - 1.3); put(X, clang(2400, .08), st('2h') + 1.2); put(X, clang(2600, .06), st('2h') + 1.45)
put(X, whoosh(.18, .8), st('3f') + .4); steps('3g', .24, .3, '3h'); put(X, whoosh(.2, .9), st('4a') + .1)
for d in (0, .35, .8, 1.5): put(X, paper(.34, .22), st('4c') + d)
put(X, click(.6), en('4f') - .6); steps('4g', 1.15, .5); put(X, paper(.7, .3), en('4h') - .35); put(X, whoosh(.35, .5), en('4h') - .3); put(X, pop(.35), st('4i') + .1); put(X, pop(.18), st('4j') + .3)
rain(st('5d'), en('5g')); put(X, thunder(.6), st('5d') + .1); put(X, thunder(.75), st('5f') + .05); put(X, thunder(.35), st('5g') + 2.5); steps('5g', .62, .24)
put(X, murmur(en('6e') - st('6a'), .05), st('6a')); put(X, horn(.12), st('6a') + .1); put(X, horn(.2, 250), st('6e') + .15); put(X, paper(.6, .16), st('6e') + 4.4); put(X, paper(.5, .16), st('6f') + .3)
put(X, paper(.4, .3), st('7a') + .02); put(X, step(.3), st('7b') + .3); steps('7c', .24, .26); put(X, clang(700, .1), st('7e') + 3.0); put(X, paper(.5, .14), st('7f') + .1); put(X, click(.3), st('7g') + 1.4)
q = json.load(open('voice.json'))['meta']['7h']
for d in (0, .5, 1.02): put(X, knock(1.0), st('7h') + q['off'] - .02 + d * .72 + .0)
for x in np.arange(st('2c') + .4, en('2f') - .4, 2.3): chirp(x)
for x in np.arange(st('3c') + .5, en('4b') - .4, 2.9): chirp(x)
for x in np.arange(st('7b') + .5, en('7d') - .4, 2.4): chirp(x)
for a, b_ in (('1a', '1c'), ('1e', '1f'), ('7e', '7g'), ('7i', '7i')): crickets(st(a), en(b_))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
