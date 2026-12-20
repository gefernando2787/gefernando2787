# Original piano score (no third-party audio), shared with "Si Mama at ang TikTok": synthesized piano + soft pad.
# Writes score.wav: part L (light office, C major, bars 0-7), part D (dark alter, A minor, sparse, bars 8-15), part W (warm rooftop, C major with melody + pad, bars 16-23).
import numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; BPM = 72; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(7)
def hz(n): return 440 * 2 ** ((n - 69) / 12)
def piano(n, dur, vel=.5):
    f = hz(n); L = int((dur + 2.5) * SR); t = np.arange(L) / SR; y = np.zeros(L)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + .0004 * k * k)
        if fk > 16000: break
        y += np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) * (1 / k ** 1.4) * np.exp(-t * (1.1 + .55 * k) * (f / 440) ** .3)
    y *= np.minimum(1, t / .004); rel = np.ones(L); r0 = int(dur * SR); rel[r0:] = np.exp(-(t[r0:] - dur) * 4); y *= rel
    ham = rng.normal(0, 1, int(.01 * SR)) * np.exp(-np.arange(int(.01 * SR)) / SR * 600) * .05; y[:len(ham)] += ham
    return y * vel * (.6 + .4 * (vel ** .5))
def pad(notes, dur, vel=.08):
    L = int((dur + 1.5) * SR); t = np.arange(L) / SR; y = np.zeros(L)
    for n in notes:
        for d in (-.12, 0, .12):
            ph = rng.uniform(0, 6); fr = hz(n) * 2 ** (d / 12 / 4); y += sum(np.sin(2 * np.pi * fr * k * t + ph * k) / k ** 2 for k in range(1, 5))
    env = np.minimum(1, t / 1.2) * np.minimum(1, np.maximum(0, (dur + 1.5 - t) / 1.5)); y = ss.lfilter(*ss.butter(2, 2500 / (SR / 2)), y)
    return y * env * vel / len(notes)
# three separately-timed parts laid end to end: P playful (Mama's dance, 104 BPM), D sad (66 BPM), W warm/tender (72 BPM)
PARTS = {}; buf = np.zeros(int(200 * SR))
def put(y, t):
    i = int(t * SR); buf[i:i + len(y)] += y[:len(buf) - i]
def snap(a=.05):
    n = int(.05 * SR); w = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 120); return ss.lfilter(*ss.butter(2, [1500 / (SR / 2), 7000 / (SR / 2)], 'band'), w) * a
t = 1.0
# P: bouncy oom-pah piano, C Am F G, staccato chords, a playful melody and finger snaps
B = 60 / 104; BR = 4 * B; PROG = [(48, [64, 67, 72]), (45, [64, 69, 72]), (41, [65, 69, 72]), (43, [62, 67, 71])]
PM = [[(0, 76, .5), (.5, 79, .5), (1, 76, .5), (1.5, 72, .5), (2, 74, 1), (3, 72, 1)], [(0, 72, .5), (.5, 74, .5), (1, 76, 1), (2, 69, 2)],
      [(0, 77, .5), (.5, 76, .5), (1, 74, .5), (1.5, 72, .5), (2, 69, 1), (3, 72, 1)], [(0, 74, 1.5), (1.5, 71, .5), (2, 67, 1), (3, 79, 1)]]
P0 = t
for bar in range(16):
    t0 = t + bar * BR; root, ch = PROG[bar % 4]
    put(piano(root, B * .45, .34), t0); put(piano(root + 7, B * .45, .26), t0 + 2 * B)
    for o in (1, 3): [put(piano(n, B * .25, .13), t0 + o * B) for n in ch]; put(snap(), t0 + o * B)
    if bar >= 4: [put(piano(n, d * B * .8, .27), t0 + o * B) for o, n, d in PM[bar % 4]]
    if bar >= 8 and bar % 2: put(piano(ch[2] + 12, B * .3, .1), t0 + 3.5 * B)
t += 16 * BR; PARTS['P'] = (P0, t); t += 1.0
# D: slow A minor piano, lots of air
B = 60 / 66; BR = 4 * B; PROG = [(45, [57, 60, 64]), (41, [57, 60, 65]), (38, [57, 62, 65]), (40, [56, 59, 64])]
D0 = t
for bar in range(16):
    t0 = t + bar * BR; root, ch = PROG[bar % 4]; sw = rng.uniform(-.012, .012)
    put(piano(root - 12, BR * .95, .3), t0)
    for i, n in enumerate([ch[0], ch[2], ch[1]]): put(piano(n, B * 1.8, .16), t0 + (i + 1) * B + sw)
    if bar >= 8 and bar % 2 == 0: put(piano([76, 74, 72, 71][(bar // 2) % 4], B * 2, .17), t0 + 2.5 * B)
    if bar % 2: put(pad([ch[0], ch[2]], BR, .03), t0)
t += 16 * BR; PARTS['D'] = (D0, t); t += 1.0
# W: warm F C G Am, arpeggio + melody + pad
B = 60 / 72; BR = 4 * B
WARM = [(41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62]), (45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62]), (48, [55, 60, 64])]
MEL = [[(0, 72, 2), (2, 74, 1), (3, 76, 1)], [(0, 76, 3), (3, 79, 1)], [(0, 74, 2), (2, 71, 2)], [(0, 72, 3), (3, 69, 1)],
       [(0, 72, 2), (2, 74, 1), (3, 76, 1)], [(0, 79, 2), (2, 76, 2)], [(0, 74, 2), (2, 76, 1), (3, 74, 1)], [(0, 72, 4)]]
W0 = t
for bar in range(16):
    t0 = t + bar * BR; root, ch = WARM[bar % 8]
    put(piano(root - 12, BR * .95, .34), t0); put(piano(root, BR * .9, .18), t0 + 2 * B)
    for i, n in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]): put(piano(n, B, .14), t0 + i * B * 2 / 3 + rng.uniform(-.01, .01))
    if bar >= 2: [put(piano(n, d * B, .3), t0 + o * B + .01) for o, n, d in MEL[bar % 8]]
    put(pad([ch[0] - 12, ch[1], ch[2]], BR, .05), t0)
t += 16 * BR; PARTS['W'] = (W0, t); TOTAL = t + 2
# room reverb
L = int(2.2 * SR); ir = rng.normal(0, 1, L) * np.exp(-np.arange(L) / SR * 3.2); ir = ss.lfilter(*ss.butter(1, 4000 / (SR / 2)), ir); ir /= np.sqrt((ir ** 2).sum())
wet = ss.fftconvolve(buf, ir)[:len(buf)]; out = buf + wet * .35
out = out[:int(TOTAL * SR)]; out /= np.abs(out).max(); out *= .9

wf.write('score.wav', SR, (np.stack([out, out], 1) * 32767).astype(np.int16)); print('score', round(len(out) / SR, 1), {k: (round(a, 2), round(b, 2)) for k, (a, b) in PARTS.items()})
