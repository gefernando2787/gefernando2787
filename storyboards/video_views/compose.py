# Original talk-show score + sound design for "Dalawang Views" (no third-party audio). Instruments from video_pagasa/compose.py;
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

# ---- the house band: brushed swing at 112 bpm ----
BT = 60 / 112
def kick(v=.5): t = tt(.4); return np.sin(2 * np.pi * (52 * t + 5 * (1 - np.exp(-30 * t)))) * np.exp(-t * 11) * v
def snare(v=.2): t = tt(.25); return (bp(R.normal(0, 1, len(t)), 900, 6500) * np.exp(-t * 22) + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * .5) * v
def hat(v=.07, d=.06): t = tt(d + .05); return hp(R.normal(0, 1, len(t)), 7000) * np.exp(-t / d * 3) * v
def bass(n, d=.42, v=.34): t = tt(d); f = hz(n); return lp(np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .22 * np.sin(6 * np.pi * f * t), 1100) * np.minimum(1, t / .008) * np.exp(-t * 3.2) * np.clip((d - t) / .05, 0, 1) * v
def rhodes(n, d=.5, v=.13): t = tt(d + .4); f = hz(n); return (np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t * 5) * np.sin(2 * np.pi * f * 2 * t)) + .15 * np.sin(2 * np.pi * f * 7 * t) * np.exp(-t * 16)) * np.exp(-t * 2.6) * np.minimum(1, t / .004) * np.clip((d + .4 - t) / .3, 0, 1) * v
def horn(n, d=.24, v=.09): t = tt(d + .12); return lp(sum(ss.sawtooth(2 * np.pi * hz(n + c) * t) for c in (-.05, .06)), 2900) * np.minimum(1, t / .02) * np.clip((d + .12 - t) / .12, 0, 1) * v
P1 = [(36, (64, 67, 71)), (45, (60, 64, 67)), (38, (60, 65, 69)), (43, (59, 65, 69))]
HAPPY = [(41, (64, 67, 72)), (43, (62, 65, 71)), (40, (62, 67, 71)), (45, (60, 64, 67))]
LEAD = [(79, 0, 76, 0, 79, 81, 0, 0), (76, 0, 72, 0, 74, 0, 76, 0), (77, 0, 74, 0, 77, 79, 0, 0), (74, 0, 71, 0, 74, 0, 0, 0)]
def groove(t0, t1, prog=P1, lead=LEAD, v=1.0, drums=1, brass=0):
    x, i = t0, 0
    while x < t1 - .25:
        r, ch = prog[i % len(prog)]; walk = (r, r + 7, r + 12, r + 7)
        for k in range(4):
            y = x + k * BT
            if y > t1 - .15: break
            put(M, bass(walk[k]) * v, y)
            if drums:
                if k in (0, 2): put(M, kick(.4 * drums) * v, y)
                if k in (1, 3): put(M, snare(.15 * drums) * v, y, 1, .1)
                put(M, hat(.06 * drums) * v, y, 1, .35); put(M, hat(.04 * drums) * v, y + BT * .66, 1, .35)
            if k in (1, 3):
                for n in ch: put(M, rhodes(n, .3) * v, y + (BT * .66 if k == 3 else 0), 1, -.2)
        if lead:
            for k, m in enumerate(lead[i % len(lead)]):
                y = x + (k // 2) * BT + (BT * .66 if k % 2 else 0)
                if m and y < t1 - .2: put(M, piano(m, .35, .15) * v, y, 1, .15)
        if brass and i % 2 == 1:
            for y in (x + 2.66 * BT, x + 3 * BT):
                if y < t1 - .3: [put(M, horn(n + 12) * v, y, 1, .2) for n in ch]
        x += 4 * BT; i += 1
def hit(t, ch=(60, 64, 67, 71), v=1.0): put(M, kick(.8) * v, t); put(M, snare(.3) * v, t); [put(M, horn(n + 5, .3, .1) * v, t, 1, .15) for n in ch]; put(M, hat(.2, .7) * v, t, 1, .3)
def soft(t0, t1, v=.09, prog=None, lead=None): prog = prog or [(45, (60, 64, 69)), (41, (60, 65, 69)), (36, (60, 64, 67)), (43, (59, 62, 67))]; n = max(1, round((t1 - t0) / 2.7)); bars(t0, t1, [prog[i % len(prog)] for i in range(n)], lead or [(72, 76), (77, 72), (76, 72), (74, 71)], v, .01, 4, .2)
# 1 hook: only bass and finger snaps, then the title
for k in np.arange(st('1a') + .15, en('1c') - .1, BT): i = int(round((k - st('1a')) / BT)); put(M, bass((36, 43, 45, 43, 41, 43, 38, 43)[i % 8], .3, .3), k); (i % 2) and put(M, snare(.1), k)
for i, n in enumerate((72, 76, 79)): put(M, piano(n, .5, .2), st('1d') + .1 + i * .09)
hit(st('1e') + .05); groove(st('1e') + BT * .5, en('1e') - .1, HAPPY, LEAD, 1.15, 1.1, 1); hit(en('1e') - .28, v=.8)
# 2 welcome and the VTRs
groove(st('2a') + .1, en('2c'), P1, LEAD, .85, .9, 1); groove(st('2d') + .1, en('2g') - .1, HAPPY, LEAD, .95, 1, 1)
# 3 comments
groove(st('3a') + .1, en('3b'), P1, None, .7, .6); groove(st('3c') + .3, en('3d'), HAPPY, LEAD, .7, .7); soft(st('3e') + .2, en('3f'), .1)
hum('3g', '3g', 28, .15); put(M, boom(.7), st('3g') + .1); put(M, piano(63, 3, .2), st('3g') + .4); put(M, piano(62, 3, .2), st('3g') + 2)
put(M, stab(51, .3), st('3h') + .15); put(M, stab(45, .3), st('3h') + .4); put(M, piano(57, 3, .18), st('3h') + 1.2)
# 4 honest part: piano, opening up again at the tips
soft(st('4a') + .1, en('4c'), .06); put(M, piano(76, 3, .2), st('4d') + .3); put(M, piano(72, 3, .2), st('4d') + 1.6); put(M, strings(60, S['4d']['dur'], .05, 1, .6), st('4d'))
soft(st('4e'), en('4f'), .1); soft(st('4g') + .1, st('4g') + 2.6, .1); groove(st('4g') + 2.6, en('4g') - .1, HAPPY, LEAD, .7, .7)
# 5 the new dish
groove(st('5a') + .1, en('5c'), P1, None, .65, .55); groove(st('5d') + .1, en('5e'), HAPPY, LEAD, .8, .8); soft(st('5f'), en('5g'), .12)
for k in np.arange(0, 1.75, .055): put(M, snare(.05 + .06 * k), st('5h') + .15 + k)
hit(st('5h') + 1.95, v=1.1); groove(st('5h') + 2.0, en('5h'), HAPPY, None, .9, .9, 1); soft(st('5i'), en('5i'), .13)
# 6 thanks, applause, and the teaser
soft(st('6a') + .1, en('6c'), .12); hit(st('6d') + .1, v=.8); groove(st('6d') + .2, en('6e') - .1, HAPPY, LEAD, 1.0, 1.1, 1)
hum('6f', '6g', 31, .11); tension('6f', '6g', 74, .03)
x = st('6h'); [put(M, piano(n, .4, .18), x + .55 + i * .12) for i, n in enumerate((67, 71, 74, 79))]; groove(x + 1.1, en('6h') - .5, P1, LEAD, .8, .8); hit(en('6h') - .45)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .16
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

def clap(d, v=.1, dens=60):   # an audience of single claps
    B = np.zeros(int((d + .3) * SR))
    for c in R.uniform(0, d, int(d * dens)):
        t = tt(.05); y = bp(R.normal(0, 1, len(t)), 700 + R.uniform(0, 500), 2600 + R.uniform(0, 1500)) * np.exp(-t * 90) * R.uniform(.4, 1); i = int(c * SR); B[i:i + len(y)] += y
    return fade(B, .35, .7) * v * 2.2
def ting(t, v=.14): put(X, bell(88, v), t); put(X, bell(95, v * .6), t + .07)
def pop(v=.25): t = tt(.12); return np.sin(2 * np.pi * (380 * t + 2600 * t * t)) * np.exp(-t * 28) * v
def boink(v=.3): t = tt(.5); return np.sin(2 * np.pi * np.cumsum(210 + 130 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 6)) / SR) * np.exp(-t * 7) * v
for a, b in (('1a', '3b'), ('5a', '5c'), ('5g', '6g')): put(X, murmur(en(b) - st(a), .008), st(a))
put(X, whoosh(.2, .45), st('1d') - .15); put(X, pop(), st('1d') + .15); put(X, whoosh(.25, .6), st('1e') - .25); put(X, clap(S['1e']['dur'] - .4, .05), st('1e') + .3)
put(X, clap(S['2a']['dur'] * .6, .1, 90), st('2a')); put(X, clap(S['2b']['dur'] * .6, .06), st('2b'))
for k in ('2d', '2e', '2f', '2g', '3d', '5d'): put(X, whoosh(.14, .5), st(k) - .1); put(X, click(.4), st(k) + .1)
steps('2e', .628, .16); t = tt(S['2f']['dur'] - .2); put(X, fade(hp(R.normal(0, 1, len(t)), 2600) * (.6 + .4 * np.sin(2 * np.pi * 7 * t)), .2, .3) * .05, st('2f') + .1)
t = tt(1.5); put(X, np.sin(2 * np.pi * (420 * t + 22 * np.sin(2 * np.pi * 1.1 * t))) * np.sin(np.pi * t / 1.5) * .06, st('2g') + .5)
for k in ('3c', '3e', '6f'): ting(st(k) + .22)
ting(st('3g') + .2, .08); put(X, boink(), st('3h') + .2)
for y in np.arange(st('4b') + .3, en('4b') - .5, .115): put(X, click(R.uniform(.1, .22)), y + R.uniform(-.02, .02))
for y in np.arange(st('4f') + .1, st('4f') + 1.1, .07): put(X, click(.14), y)
put(X, pop(.2), st('4f') + 3.0)
import re
L = re.sub(r'\[[^\]]*\]\s*', '', S['4g']['ln'])
for w in ('Tuloy-', 'Lagyan', 'Sariling', 'At mag'): y = st('4g') + .3 + (S['4g']['dur'] - .75) * L.index(w) / len(L); put(X, whoosh(.1, .3), y - .1); put(X, pop(.22), y + .15)
put(X, clap(S['5h']['dur'] - 2, .1, 90), st('5h') + 1.95); put(X, clap(en('6e') - st('6d') - 1, .13, 120), st('6d') + .8); put(X, whoosh(.2, .4), st('6h') + .4)
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
