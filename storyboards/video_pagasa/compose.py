# Original film-trailer score + sound design for "Barangay Pag-asa" (no third-party audio). Every hit is placed from timeline.json,
# so re-timing the shots (e.g. to a recorded narration) re-times the score. Writes music.wav and sfx.wav.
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
# ---- 1 hook ----
drone(0, en('a7'), 26, .16); heart(st('a2'), st('a7'), .4, 84)
put(M, strings(74, st('a7') - st('a3'), .05, 3, .1, 3000, 11), st('a3')); put(M, strings(75, st('a7') - st('a4'), .045, 2, .1, 3000, 11), st('a4')); put(M, riser(st('a7') - st('a5'), .5), st('a5'))
put(M, boom(.8), .05); put(M, boom(.7), st('a4')); put(M, braam(26, .55), st('a7')); put(M, boom(1), st('a7'))
for n in (50, 57, 62, 65): put(M, strings(n, S['a7']['dur'], .1, .5, .2), st('a7'))
put(M, choir(62, S['a7']['dur'] - .6, .3), st('a7')); put(M, boom(.9), st('a8'))
for i, n in enumerate((62, 65, 69, 74, 72)): put(M, piano(n, 1.5, .26), st('a9') + .1 + i * .78, 1, (-1) ** i * .2)
put(M, strings(50, 3.6, .08), st('a9')); put(M, boom(.9), st('b1')); put(M, bell(74, .16), st('b1') + .1); put(M, choir(62, 2.6, .22), st('b1')); put(M, strings(38, 2.8, .14, .3), st('b1'))
# ---- 2 the barangay: a light, sunny waltz-like theme (G major) ----
t0, t1 = st('c1'), en('c6'); B = .5; prog = [(43, (59, 62, 67)), (40, (59, 64, 67)), (48, (60, 64, 67)), (50, (57, 62, 66))]; mel = [(71, 1), (74, 1), (79, 2), (78, 1), (76, 1), (71, 2), (72, 1), (76, 1), (79, 2), (78, 1.5), (76, .5), (74, 2)]
x, i = t0, 0
while x < t1 - .2:
    r, ch = prog[i % 4]; put(M, piano(r, 1.8, .3), x); put(M, strings(r, 2, .05, .2, .5), x); put(M, strings(ch[2] - 12, 2, .04, .3, .5), x)
    for k, n in enumerate((ch[0], ch[1], ch[2], ch[1])): put(M, stab(n, .055), x + (k + .5) * B * 1.0, 1, .3 * (-1) ** k)
    x += 4 * B; i += 1
x = t0
while x < t1 - .4:
    for n, d in mel:
        if x >= t1 - .4: break
        put(M, piano(n, d * B, .27), x); put(M, bell(n + 12, .025), x); x += d * B
# ---- 3 judgement: clock ticks + a hit per face ----
for j, k in enumerate(('d1', 'd2', 'd3', 'd4', 'd5')): put(M, boom(.62 + .06 * j), st(k)); put(M, braam(26 + (j % 2), .2 + .05 * j, 1.8), st(k))
drone(st('d1'), en('d6'), 25, .15); put(M, strings(73, st('d6') - st('d1'), .05, 6, .1, 3200, 9), st('d1')); put(M, riser(st('d6') - st('d3'), .5), st('d3'))
put(M, braam(25, .6), st('d6')); put(M, boom(1.05), st('d6')); put(M, piano(66, 3, .34), st('d7') + .4); put(M, piano(59, 3, .3), st('d7') + 1.5)
# ---- 4 the truth: slow piano + strings in B minor ----
t0, t1 = st('e1'), en('e12'); bar = (t1 - t0) / 10; P = [(47, (62, 66, 71)), (43, (62, 67, 71)), (50, (62, 66, 69)), (45, (61, 64, 69)), (47, (62, 66, 71)), (43, (62, 67, 71)), (40, (59, 64, 67)), (42, (61, 66, 70)), (43, (62, 67, 71)), (42, (61, 66, 70))]
L = [(78, 76, 74), (74, 76, 78), (81, 78, 76), (76, 73, 76), (78, 83, 81), (79, 78, 74), (76, 74, 71), (73, 76, 78), (79, 78, 76), (78, 73, 70)]
for i, (r, ch) in enumerate(P):
    x = t0 + i * bar; put(M, piano(r, bar, .32), x); put(M, piano(r - 12, bar, .2), x)
    for k in range(6): put(M, piano(ch[(0, 1, 2, 1, 2, 1)[k]], bar / 5, .11), x + k * bar / 6 + R.uniform(-.01, .01), 1, -.25)
    for k, n in enumerate(L[i]): put(M, piano(n, bar / 3, .27), x + (0, .42, .72)[k] * bar, 1, .15)
    v = .025 + .010 * i
    for n in (r, ch[0], ch[2]): put(M, strings(n, bar, v, .9, .9, 1500 + 150 * i), x)
    if i >= 4: put(M, strings(L[i][0], bar, v * .8, 1.0, .9, 2600), x, 1, .3)
# ---- 5 storm: ostinato, taikos, braams, choir ----
put(M, boom(1.1), st('f1')); drone(st('f1'), st('f13'), 26, .14); put(M, riser(S['f1']['dur'], .55), st('f1'))
t0, t1 = st('f2'), en('f12'); b = 60 / 132; pr = [(38, (62, 65, 69)), (34, (58, 62, 65)), (41, (60, 65, 69)), (36, (60, 64, 67))]; nb = int(round((t1 - t0) / (4 * b))); b = (t1 - t0) / nb / 4
for i in range(nb):
    x = t0 + i * 4 * b; r, ch = pr[i % 4]; g = .55 + .45 * i / nb
    for k in range(16): put(M, stab((ch[0], ch[2], ch[1], ch[2])[k % 4] - 12, .16 * g * (1.25 if k % 4 == 0 else .85)), x + k * b / 4, 1, .25 * (-1) ** k)
    for k, v in ((0, .7), (1.5, .4), (2, .55), (3, .45), (3.5, .5)) + (((2.75, .35), (3.25, .35), (3.75, .4)) if i % 2 else ()): put(M, taiko(v * g * 1.15), x + k * b)
    for n in (r, r + 12, ch[1]): put(M, strings(n, 4 * b, .085 * g, .15, .3, 2400), x)
    if i >= nb // 3:
        for n in ch: put(M, choir(n, 4 * b, .13 * g), x)
    if i >= nb // 2: put(M, strings((81, 77, 84, 79)[i % 4], 4 * b, .075 * g, .2, .4, 4500), x, 1, .3)
for k in ('f2', 'f3', 'f5', 'f7', 'f9', 'f11'): put(M, braam(26, .32), st(k)); put(M, boom(.6), st(k))
put(M, strings(81, en('f14') - st('f13'), .045, 1.2, .05, 3500), st('f13')); put(M, strings(69, en('f14') - st('f13'), .04, 1.2, .05, 2500), st('f13')); heart(st('f13') + .3, en('f14') - .5, .42, 58); put(M, riser(S['f14']['dur'], .4), st('f14'))
# g1 = silence
x = st('g2'); put(M, boom(1.25, 4), x); put(M, braam(31, .5, 3.4), x)
for i, (r, ch) in enumerate([(43, (62, 67, 71)), (48, (64, 67, 72)), (50, (66, 69, 74)), (43, (67, 71, 79))]):
    y = x + i * 1.85
    for n in (r, r + 12) + ch: put(M, strings(n, 1.9, .085, .15, .8 if i < 3 else 1.6, 3000), y)
    for n in ch: put(M, choir(n, 1.9, .15), y)
    put(M, taiko(.6), y); put(M, bell(ch[2] + 12, .08), y); put(M, piano(ch[2], 1.8, .3), y)
# ---- 6 stinger ----
for i, n in enumerate((71, 74, 79, 78, 76, 71, 72)): put(M, piano(n, 1.4, .25), st('h1') + .2 + i * .95)
put(M, strings(55, en('h2') - st('h1'), .06, 1.5), st('h1')); put(M, strings(62, en('h3') - st('h1'), .05, 2), st('h1')); put(M, strings(78, S['h3']['dur'] - .2, .045, .8, .1, 3000), st('h3'))
put(M, boom(1.0), st('h4')); put(M, strings(79, S['h4']['dur'], .05, .1, .1, 3500, 10), st('h4')); put(M, riser(S['h4']['dur'], .5), st('h4')); put(M, boom(1.1), st('h5')); put(M, braam(26, .5), st('h5')); put(M, boom(1.2, 4), st('h6')); put(M, braam(31, .55, 3.5), st('h6'))
for n in (43, 55, 62, 67, 71): put(M, strings(n, 3.4, .08, .1, 1.6), st('h6')); put(M, choir(n, 3.2, .1), st('h6'))
# hall reverb
ir = R.normal(0, 1, (int(2.8 * SR), 2)) * np.exp(-tt(2.8) * 2.3)[:, None]; ir = np.stack([lp(ir[:, c], 4200, 1) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); M = M + np.stack([ss.fftconvolve(M[:, c], ir[:, c])[:len(M)] for c in (0, 1)], 1) * .32
# hard silences: a8 tail is allowed, but g1 (the held breath) must be black AND silent
a, b_ = int((st('g1') - .02) * SR), int((st('g2') - .01) * SR); M[a:b_] *= np.exp(-np.arange(b_ - a) / SR * 16)[:, None]
# ---- sound design ----
nz = lambda d, lo, hi: bp(R.normal(0, 1, int(d * SR)), lo, hi)
def fade(y, i=.25, o=.3): t = np.arange(len(y)) / SR; return y * np.minimum(1, t / i) * np.clip((len(y) / SR - t) / o, 0, 1)
for a, b_, v in (('a1', 'a7', .055), ('e10', 'e10', .05), ('f1', 'f4', .06), ('f8', 'f12', .055)): put(X, fade(nz(en(b_) - st(a), 700, 7000), .5, .25), st(a), v, -.2); put(X, fade(nz(en(b_) - st(a), 500, 5000), .5, .25), st(a), v, .2)
def thunder(v=.5): t = tt(3.2); return lp(R.normal(0, 1, len(t)), 170) * np.exp(-t * 1.2) * (1 + .7 * np.sin(2 * np.pi * 3.1 * t + 1)) * v * 2.2 + hp(R.normal(0, 1, len(t)), 1500) * np.exp(-t * 14) * v * .25
for x in (.3, st('a2') + .5, st('a3') + 1.7, st('a6') + 1.6, st('a7') + 2.6, st('f1') + 1.4, st('f2') + .2, st('f2') + 1.8, st('f8') + .9, st('f10') + 1.4, st('f11') + 2.2): put(X, thunder(.42), x)
def knock(v=.8): t = tt(.35); return (np.sin(2 * np.pi * 95 * t) * np.exp(-t * 20) + bp(R.normal(0, 1, len(t)), 200, 1400) * np.exp(-t * 45) * 1.4) * v
for x in (1.0, 1.25, 1.5, 2.3, 2.55, 2.8): put(X, knock(.45), st('a2') + x)
for x in (.5, .75, 1.0, 2.0, 2.2, 2.4): put(X, knock(.3), st('a3') + x)
for x in (.02, .26, .5, .74, 1.1, 1.34, 1.58, 1.9, 2.1): put(X, knock(.85), st('a4') + x)
for x in (.2, .45, 1.2, 1.45): put(X, knock(.4), st('a5') + x)
def click(v=.3): t = tt(.05); return hp(R.normal(0, 1, len(t)), 2500) * np.exp(-t * 150) * v
put(X, click(), st('a6') + .15); put(X, click(), st('a6') + .22)
for x in (.5, .8, 1.05): put(X, click(.22), st('a7') + x)
def whoosh(v=.22, d=.5): t = tt(d); return bp(R.normal(0, 1, len(t)), 400, 5000) * np.sin(np.pi * t / d) ** 3 * v
for k in ('a4', 'c1', 'c3', 'd1', 'd2', 'd3', 'd4', 'd5', 'e9', 'e10', 'e11', 'f2', 'f4', 'f6', 'f9', 'h4'): put(X, whoosh(), max(0, st(k) - .25))
def tik(v=.12): t = tt(.06); return (np.sin(2 * np.pi * 2100 * t) + np.sin(2 * np.pi * 3400 * t)) * np.exp(-t * 110) * v
x = st('d1')
while x < st('d6'): put(X, tik(), x, 1, .3 if int(x * 2) % 2 else -.3); x += .5
def engine(d, v=.09): t = tt(d); return fade(lp(ss.square(2 * np.pi * 46 * t) + R.normal(0, .8, len(t)), 420) * (1 + .5 * np.sin(2 * np.pi * 23 * t)), .3, .5) * v
for k in ('c3', 'f4', 'h2'): put(X, engine(S[k]['dur']), st(k))
def chirp(x): 
    for j in range(3): t = tt(.09); put(X, np.sin(2 * np.pi * (3200 + 900 * np.sin(2 * np.pi * 11 * t)) * t) * np.sin(np.pi * t / .09) * .04, x + j * .13, 1, .5)
for x in np.arange(st('c1') + .3, en('c6'), 1.7): chirp(x)
for x in np.arange(st('h1') + .4, en('h2'), 1.4): chirp(x)
def crickets(a, b): t = tt(b - a); put(X, np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 14 * t) > .6) * (np.sin(2 * np.pi * .7 * t) > -.2) * .010, a)
crickets(st('e1'), en('e3')); crickets(st('e8'), en('e8')); crickets(st('e11'), en('e12'))
for j in range(5): put(X, knock(.35), st('e2') + .38 + j * .38)          # BAYAD NA stamps
def fire(d): t = tt(d); y = lp(R.normal(0, 1, len(t)), 500) * .14; p = (R.random(len(t)) > .9994) * R.normal(0, 1, len(t)); return fade(y + ss.lfilter([1], [1, -.985], p) * .25, .1, .3)
put(X, fire(en('f7') - st('f5')), st('f5'), .8)
put(X, fade(nz(en('f12') - st('f8'), 150, 700), .5, .4), st('f8'), .10); put(X, fade(nz(en('f4') - st('f2'), 150, 700), .5, .4), st('f2'), .10)   # rushing water
put(X, whoosh(.3, .9), st('g2') - .1)
def out(n, B, pk): B = B[:N].copy(); f = int(1.6 * SR); B[-f:] *= np.linspace(1, 0, f)[:, None]; B = np.tanh(B / np.percentile(np.abs(B), 99.95) * .9); B *= pk / np.abs(B).max(); wf.write(n, SR, (B * 32767).astype(np.int16))
out('music.wav', M, .9); out('sfx.wav', X, .9); print('ok', T)
