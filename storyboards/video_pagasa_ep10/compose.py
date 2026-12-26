# Original score + sound design for "Barangay Pag-asa" Episode 10 (no third-party audio). Same instruments as the trailer (video_pagasa/compose.py);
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
P3 = [(40, (59, 64, 67)), (36, (60, 64, 67)), (43, (59, 62, 67)), (38, (57, 62, 66))]
def martsa(t0, t1, g0=.3, g1=.8, step_=.5):
    for i, q in enumerate(np.arange(t0, t1 - .1, step_)):
        g = g0 + (g1 - g0) * (q - t0) / (t1 - t0); put(M, taiko(.14 + .34 * g), q)
        if i % 4 == 3: put(M, taiko(.1 + .22 * g), q + step_ / 2)
        if i % 8 == 0:
            r, ch = P3[(i // 8) % 4]; L = min(8 * step_, t1 - q)
            for n in (r, ch[0], ch[2]): put(M, strings(n, L, .03 + .06 * g, .4, .4, 1300 + 1500 * g), q)
            if g > .5: put(M, piano(ch[1] + 12, 3, .2), q); put(M, choir(ch[1], L, .05 * g), q)
D = lambda k: S[k]['dur']
vo = json.load(open('voice.json'))['meta']; cue = lambda k, raw: st(k) + vo[k]['off'] + raw - vo[k]['t0']   # the moment of a word, given its second in the joined take
def soft(k0, k1, prog=SAD, lead=((76, 74), (72, 71), (69, 72), (71, 0)), v=.09, pv=.2, sw=.01, arp=4, each=2.8):
    n = max(1, round((en(k1) - st(k0)) / each)); bars(st(k0) + .1, en(k1), [prog[i % len(prog)] for i in range(n)], [lead[i % len(lead)] for i in range(n)], v, sw, arp, pv)
def pad(k0, k1, notes, v=.05, br=1500, att=1.2):
    for n in notes: put(M, strings(n, en(k1) - st(k0), v, att, .8, br), st(k0))
def note(k, n, dt=.3, v=.2, d=4): put(M, piano(n, d, v), st(k) + dt)
# ---- 1 hook: whose daughter is she? ----
hum('1a', '1b', 26, .1); note('1a', 57, .3, .2, 5); note('1b', 76, .2, .16); put(M, strings(81, D('1a') + D('1b'), .025, 3, .3, 3000, 8), st('1a'))
bars(st('1c') + .1, en('1c'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(77, 76), (74, 79)], .12, .02, 5, .24); note('1d', 74, .1, .16)
put(M, boom(1.0, 3), st('1e') + .05); pad('1e', '1f', (45, 52), .06, 900, .1); note('1f', 64, .4); note('1f', 63, 2.8, .18); tension('1f', '1f', 76, .035); put(M, riser(1.5, .3), en('1f') - 1.5)
x = st('1g'); put(M, boom(1.2, 4), x); put(M, braam(26, .4, 3), x)
for n in (38, 50, 57, 62, 66): put(M, strings(n, 3.7, .08, .15, 1, 3000), x); put(M, choir(n + 12 if n < 57 else n, 3.5, .09), x)
for i, n in enumerate((74, 78, 81, 86)): put(M, piano(n, 1.4, .26), x + .5 + i * .55); put(M, bell(n, .05), x + .5 + i * .55)
# ---- 2 the confession: cello, and the jeep song on a music box ----
hum('2a', '2b', 25, .12); note('2a', 57, .4); note('2b', 55, .2, .2, 5); pad('2b', '2b', (45,), .06, 900)
himig(st('2c') + .3, D('2c') - .5, ULAN, .055); pad('2c', '2d', (36, 48, 55), .045, 1100); himig(st('2d') + .3, D('2d') - .5, (60, 62, 64, 67, 64, 62), .035, 12, 2.6)
put(M, boom(1.0, 3), cue('2e', 38.0)); hum('2e', '2e', 25, .13); soft('2f', '2f', v=.1); pizz(st('2g') + .2, en('2g'), WP[:4], [(79, 0, 76, 0), (83, 0, 0, 0)], .035, .5); warm('2h', '2h', .1, .22, 0)
himig(st('2i') + .5, D('2i') - 1, (67, 69, 67, 64, 62, 60), .035, 12, 2); pad('2i', '2i', (33, 45), .05, 800); soft('2j', '2k', v=.11, sw=.02); note('2l', 52, .3, .22, 5); pad('2l', '2l', (40,), .07, 700)
heart(st('2m') + .1, en('2n') - .3, .3, 70); tension('2m', '2n', 74, .035); hum('2m', '2n', 26, .1)
pizz(st('2o') + .1, en('2o'), SUN, [(79, 0, 83, 0), (84, 0, 0, 0)], .045, .44); put(M, boom(1.1, 3.5), st('2p') + .05); put(M, strings(82, D('2p'), .035, .1, .3, 3200, 11), st('2p')); hum('2p', '2p', 25, .15)
put(M, braam(26, .36, 2.6), st('2q') + .05); martsa(st('2q'), en('2q'), .5, .8, .44); note('2r', 57, .3, .2, 5); pad('2r', '2r', (45, 52), .05, 1000); soft('2s', '2s', [(41, (60, 65, 69))], ((72, 69),), .1)
# ---- 3 that night: storm strings, then a lonely guitar ----
pad('3a', '3a', (38, 45, 50), .055, 1100); note('3a', 62, .6); note('3a', 60, 3.0); hum('3b', '3b', 25, .12); tension('3b', '3b', 73, .04); heart(cue('3b', 97.0), en('3b') - .1, .3, 88)
martsa(st('3c'), en('3c'), .3, .5, .46); put(M, stab(62, .14), cue('3d', 104.35)); pad('3d', '3d', (38, 45, 53), .06, 1300, .5); note('3d', 65, 2.6); put(M, riser(1.2, .28), en('3d') - 1.2)
put(M, braam(25, .36, 3), st('3e') + .05); put(M, boom(1.2, 4), en('3e') - .55); martsa(st('3f'), en('3f'), .7, 1.0, .42); soft('3g', '3g', [(45, (60, 64, 69)), (41, (60, 65, 69))], ((76, 72), (69, 72)), .08); warm('3h', '3h', .13, .24, 2)
# ---- 4 eight years of Ligaya ----
soft('4a', '4b', v=.08, pv=.2); warm('4c', '4d', .09, .2, 4); soft('4e', '4f', [(45, (60, 64, 69)), (41, (60, 65, 69)), (36, (60, 64, 67)), (43, (59, 62, 67))], ((72, 76), (74, 72), (71, 67), (69, 0)), .07, .22, .008, 6)
ising('4g', '4g', (76, 79, 74, 71, 72), .05); note('4h', 69, .5, .15, 5); note('4h', 64, 3.2, .15, 5); note('4i', 57, .2, .2, 5); pad('4i', '4i', (45, 52, 60), .07, 1500)
hum('4j', '4j', 26, .11); tension('4k', '4k', 76, .03); pad('4k', '4k', (41, 48, 53, 57), .05, 1600, 2.5); put(M, bell(79, .08), cue('4k', 184.0)); warm('4l', '4m', .12, .24, 0)
# ---- 5 the letter: piano, then the whole orchestra ----
note('5a', 64, .5); pad('5a', '5b', (41, 53), .045, 1100); note('5b', 60, .4); note('5b', 65, 2.9); soft('5c', '5d', v=.07, pv=.18)
bars(st('5e') + .3, en('5e'), [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69))], [(76, 79), (74, 71), (72, 76)], .09, .012, 5, .22); bars(st('5f') + .1, en('5f'), [(41, (60, 65, 69)), (48, (64, 67, 72)), (38, (57, 62, 65))], [(69, 72), (71, 67), (65, 0)], .09, .01, 5, .2)
ising('5g', '5g', (76, 79, 74, 71, 72, 69), .045); pad('5g', '5g', (33, 45), .055, 900); soft('5h', '5h', v=.07); warm('5i', '5i', .09, .2, 2); bars(st('5j'), en('5j'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(77, 81), (79, 83)], .18, .05, 6, .27); put(M, riser(1.6, .26), en('5j') - 1.6)
x = st('5k') + .1; bars(x, en('5k'), [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(79, 84), (83, 79), (84, 88), (86, 84)], .28, .01, 6, .3); put(M, boom(1.15, 4), x)
for n in (60, 64, 67, 72): put(M, choir(n, D('5k'), .055), x)
# ---- 6 Rosa: one violin ----
def biyolin(k0, k1, ns, v=.075):
    a, d = st(k0) + .2, (en(k1) - st(k0) - .3) / len(ns)
    for i, n in enumerate(ns): put(M, strings(n, d + .15, v, .3, .5, 3400), a + i * d)
note('6a', 72, .4, .17); note('6a', 67, 2.4, .15); hum('6b', '6b', 25, .1); biyolin('6b', '6b', (69, 67)); biyolin('6c', '6c', (69, 72, 71, 67, 64)); pad('6c', '6c', (33, 45), .05, 800); heart(st('6c') + 3.4, en('6c'), .25, 60); biyolin('6d', '6d', (65, 64), .055); biyolin('6e', '6e', (69, 72, 76, 74, 72, 67), .09); pad('6e', '6e', (41, 48), .06, 1100); martsa(cue('6e', 263.6), cue('6e', 266.4), .4, .7, .46)
biyolin('6f', '6f', (72, 71), .07); note('6f', 60, .4); warm('6g', '6g', .12, .22, 4)
# ---- 7 two fathers ----
hum('7a', '7a', 25, .1); note('7a', 57, .5); note('7a', 55, 3.4); note('7b', 62, .1, .2); pad('7b', '7c', (38, 45), .05, 900); note('7c', 60, 1.6, .16)
heart(st('7d') + .1, en('7d') - .15, .42, 92); tension('7d', '7d', 74, .045); put(M, riser(1.4, .26), en('7d') - 1.4); note('7e', 52, .3, .2, 5); pad('7e', '7e', (40, 47), .055, 900); biyolin('7f', '7f', (64, 67, 69, 72), .06); pad('7f', '7f', (41, 48, 57), .045, 1300, 2)
x = cue('7g', 304.9) + .1; bars(x, en('7h'), [(41, (60, 65, 69)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69))], [(81, 84), (83, 79), (76, 84), (81, 77)], .24, .015, 6, .28); put(M, boom(.9, 4), x)
for n in (60, 65, 69): put(M, choir(n, en('7h') - x, .05), x)
warm('7i', '7j', .18, .27, 0); put(M, bell(84, .07), cue('7j', 318.7))
# ---- 8 Pag-asa: a happy guitar ----
pizz(st('8a') + .05, en('8c'), SUN, [(79, 0, 83, 0), (84, 0, 83, 79), (76, 0, 79, 0), (78, 81, 0, 0)], .045, .43); warm('8d', '8d', .12, .22, 2); pad('8e', '8e', (43, 50, 55), .05, 1400); note('8e', 62, .6); note('8e', 67, 3.0)
x = st('8f') + 1.8; bars(x, en('8f'), [(48, (64, 67, 72))], [(79, 84)], .22, 0, 6, .28); put(M, boom(.8, 3), x); put(M, bell(84, .07), x)
soft('8g', '8i', [(48, (64, 67, 72)), (43, (62, 67, 71)), (45, (60, 64, 69)), (41, (60, 65, 69))], ((76, 72), (74, 71), (72, 69), (72, 0)), .08, .2, .006, 5)
martsa(st('8j'), en('8j'), .25, .6, .46); note('8k', 64, .4, .18); note('8k', 60, 2.4, .16); pad('8k', '8k', (45,), .05, 900)
x = st('8m') + .1; put(M, boom(.8, 3), x); bars(x, en('8m'), [(41, (60, 65, 69)), (43, (62, 67, 71))], [(81, 84), (83, 79)], .2, .02, 6, .27); warm('8n', '8o', .14, .24, 0); pizz(st('8p') + .05, en('8p'), SUN, [(84, 0, 83, 79)], .05, .42)
bars(st('8q'), en('8r'), [(43, (59, 62, 67)), (48, (60, 64, 67)), (50, (57, 62, 66)), (43, (59, 62, 67))], [(83, 86), (84, 88), (86, 81), (83, 91)], .19, .012, 6, .27); warm('8s', '8t', .09, .2, 2); warm('8u', '8u', .15, .25, 6); put(M, bell(88, .06), st('8u') + 2.6)
# ---- 9 the feast, and one name too many ----
pizz(st('9a') + .1, en('9a'), WP[:4], [(79, 0, 76, 0), (83, 0, 79, 0), (81, 0, 76, 0), (77, 0, 72, 0)], .04, .5); ising('9b', '9b', (76, 79, 74, 71, 72, 76), .06); pad('9b', '9b', (36, 48, 55, 64), .055, 1700, 1.5); note('9c', 67, .2, .16)
x = cue('9d', 419.75); bars(x, en('9e'), [(48, (64, 67, 72)), (41, (60, 65, 69)), (43, (62, 67, 71))], [(84, 88), (81, 84), (83, 86)], .22, .01, 6, .27)
for n in (60, 64, 67): put(M, choir(n, en('9e') - x, .045), x)
note('9f', 71, 1.2, .16); hum('9f', '9g', 25, .08); note('9g', 67, .4, .14); put(M, boom(1.1, 4), cue('9h', 432.5)); hum('9h', '9k', 25, .14); put(M, strings(82, en('9k') - st('9h'), .03, 6, .3, 3200, 9), st('9h')); himig(st('9i') + .5, D('9i') - .8, (67, 69, 67, 64), .03, 12, 1.8)
heart(st('9j') + .1, cue('9k', 445.4), .34, 72); put(M, boom(1.2, 4), st('9k') + 4.5); put(M, braam(25, .3, 3), st('9k') + 4.5); note('9l', 56, .1, .2); hum('9m', '9m', 26, .11); note('9m', 64, .6, .15); note('9m', 63, 3.0, .15)
himig(st('9n') + .7, D('9n') + D('9o') - 1.2, ULAN, .05, 12, 1.6); himig(st('9p') + .2, 2.6, (67, 69, 67), .04, 12, 1.4); put(M, strings(37, D('9p') - 1, .07, 1.5, 2, 600), st('9p') + 1); put(M, strings(73, 4.5, .022, 3, .6, 2600, 7), st('9p') + 2.5); put(M, boom(1.1, 5), en('9p') - 2.9)
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32

def hold(t0, t1, fl=.0, r=16):   # the music stops
    a, b_ = int(t0 * SR), int(t1 * SR); M[a:b_] *= np.maximum(fl, np.exp(-np.arange(b_ - a) / SR * r))[:, None]
hold(en('1c') - .1, st('1e') + .02, .12, 6); hold(cue('4h', 169.0), en('4h'), .1, 4); hold(en('7d') - .05, st('7e') + .3, 0, 20); hold(en('7f') - .35, cue('7g', 304.9) + .08, 0, 10); hold(cue('9f', 425.3), st('9g') + .2, .1, 8); hold(st('9l') - .15, st('9l') + .08, 0, 20); hold(st('9p') + .1, cue('9p', 459.1), .25, 5)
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
for k in ('1g', '2c', '2f', '2o', '3a', '4c', '4e', '4g', '5f', '6c', '8e', '8j', '9a'): put(X, whoosh(), max(0, st(k) - .25))
for q in np.arange(st('1a') + .4, en('1c'), 2.2): chirp(q)
hangin(st('1a'), en('1f'), .06); hangin(st('2a'), en('2b'), .05); steps('1b', .6, .1)
rain(st('2c'), en('2d'), .05); jeepS(st('2c'), en('2c'), .1); put(X, thunder(.4), st('2c') + 1.8); put(X, paper(.6, .14), st('2e') + .1); crickets(st('2f'), en('2f')); put(X, pop(.1), cue('2g', 45.4)); chirp(st('2g') + .3); chirp(st('2h') + 2.0); crickets(st('2i'), en('2j')); put(X, step(.22), st('2n') + .15)
chirp(st('2o') + .3); put(X, murmur(D('2o'), .02), st('2o')); put(X, whoosh(.3, .4), st('2p') - .1); put(X, whoosh(.3, .4), st('2q') - .1)
rain(st('3a'), en('3e'), .055); rain(st('3f'), en('3g'), .1); put(X, thunder(.6), st('3a') + .4); put(X, thunder(.5), st('3c') + .4); put(X, thunder(.8), st('3e') + .9); put(X, kalabog(1.1), en('3e') - .55); put(X, thunder(.8), st('3f') + 1.4); steps('3f', .27, .16); put(X, thunder(.4), st('3g') + 2.6)
for i in range(7): put(X, tisaS(.1), st('3b') + 4.35 + i * .4)
put(X, paper(1.1, .3), cue('3d', 104.35) + .05)
rain(st('4c'), en('4c'), .06); put(X, clang(700, .05), st('4c') + 3.2); rain(st('4d'), en('4d'), .05); put(X, engine(D('4e') + D('4f'), .05, 40), st('4e')); put(X, murmur(D('4e'), .035), st('4e')); crickets(st('4g'), en('4h')); steps('4h', .52, .1); rain(st('4k'), en('4k'), .04); put(X, ting(.1), cue('4k', 182.0) - .1); chirp(st('4m') + 1)
put(X, paper(.5, .12), st('5a') + 1.4); put(X, paper(.4, .1), st('5c') + 1.8); rain(st('5f'), en('5f'), .06); put(X, thunder(.35), st('5f') + 2.2)
for a, b in ((.4, 1.8), (2.35, 3.1), (3.7, 5.1), (5.5, 6.7)): pencil(st('5e') + a, int((b - a) / .13), .03)
steps('5h', .7, .08); chirp(st('5k') + 1.0); chirp(st('5k') + 3.4)
rain(st('6c'), en('6c'), .075); agos(st('6c'), en('6c'), .13); lusong('6c', .6, .12); put(X, thunder(.7), st('6c') + 1.2); put(X, thunder(.5), st('6c') + 5.2)
steps('7a', .62, .12); steps('7d', .34, .2); put(X, step(.24), st('7g') + .35); pencil(st('7j') + 3.35, 8, .06); chirp(st('7i') + .4); chirp(st('7i') + 3)
for q in np.arange(st('8a') + .3, en('8d'), 2.6): chirp(q)
for d in (.5, .72, .98): put(X, clang(3100, .05), st('8a') + d)
put(X, langitngit(.5, .05), st('8b') + .2); steps('8c', .24, .1); put(X, paper(.6, .16), st('8e') + .6); pencil(st('8f') + .9, 3, .08); pencil(st('8f') + 1.75, 4, .08); hangin(st('8g'), en('8i'), .05); chirp(st('8g') + 1.2); crickets(st('8h'), en('8i'))
put(X, saboy(.25), st('8j') + 1.0); jeepS(cue('8j', 359.7), en('8j'), .16); put(X, engine(D('8k') + D('8l') + .6, .09, 48), st('8k')); t = tt(.6); put(X, fade(bp(R.normal(0, 1, len(t)), 900, 3600), .02, .25) * .1, st('8m') + .02); put(X, engine(D('8n') + D('8o'), .035, 40), st('8n'))
for d in (.35, .5, .62): put(X, clang(3600, .05), st('8p') + d)
steps('8q', .22, .14); put(X, clap(D('8r') - 1.4, .09), cue('8r', 386.3)); put(X, palak(.35), cue('8r', 386.2)); put(X, palak(.35), cue('8r', 386.2) + .35)
for d in (.1, .32, 1.5, 1.72, 2.9, 3.12): put(X, ting(.05), st('8s') + d)
crickets(st('8u'), en('8u')); put(X, pop(.12), st('8u') + 1.9); put(X, murmur(en('9a') - st('9a'), .06), st('9a')); crickets(st('9b'), en('9b')); put(X, murmur(D('9b'), .018), st('9b')); put(X, murmur(D('9c') * .6, .04), st('9c'))
for d in (0, .3): put(X, palak(.45), st('9c') + .05 + d)
put(X, clap(D('9e') - .3, .07), st('9e')); pencil(st('9e') + 1.0, 2, .08); put(X, murmur(D('9f'), .03), st('9f')); crickets(st('9g'), en('9p') - 1.5); put(X, paper(.7, .18), st('9j') + .6); put(X, paper(.4, .12), st('9k') + .1); put(X, whoosh(.3, .4), st('9l') - .1); put(X, murmur(D('9m'), .022), st('9m'))
def out(n, B, pk): B = B[:N].copy(); f = int(.8 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
