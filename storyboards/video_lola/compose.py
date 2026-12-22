# Original "malungkot na Pasko" score for "Kumpleto" (no third-party audio): synthesized music box + piano + soft bells + string pad, 72 BPM.
# Three parts in score.wav:  A = warm nostalgic (D major, music box + piano)   B = sad (B minor, sparse)   C = hopeful, fuller (melody + pad + bells)
import numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; BPM = 72; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(11)
def hz(n): return 440 * 2 ** ((n - 69) / 12)
def piano(n, dur, vel=.5):
    f = hz(n); L = int((dur + 2.5) * SR); t = np.arange(L) / SR; y = np.zeros(L)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + .0004 * k * k)
        if fk > 16000: break
        y += np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) * (1 / k ** 1.4) * np.exp(-t * (1.1 + .55 * k) * (f / 440) ** .3)
    y *= np.minimum(1, t / .004); r0 = int(dur * SR); y[r0:] *= np.exp(-(t[r0:] - dur) * 4)
    return y * vel
def mbox(n, vel=.3):   # music box tine: bright, inharmonic partials, quick decay
    f = hz(n); L = int(2.2 * SR); t = np.arange(L) / SR
    y = sum(np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * d) for r, a, d in [(1, 1, 2.2), (2.76, .35, 5), (5.4, .15, 9), (8.9, .06, 14)])
    return y * np.minimum(1, t / .002) * vel
def bell(n, vel=.06):
    f = hz(n); L = int(4 * SR); t = np.arange(L) / SR
    return sum(np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * d) for r, a, d in [(1, 1, 1.0), (2.0, .5, 1.6), (3.01, .25, 2.4), (4.2, .12, 3)]) * vel
def pad(notes, dur, vel=.06):
    L = int((dur + 1.5) * SR); t = np.arange(L) / SR; y = np.zeros(L)
    for n in notes:
        for d in (-.1, 0, .1):
            ph = rng.uniform(0, 6); fr = hz(n) * 2 ** (d / 48); y += sum(np.sin(2 * np.pi * fr * k * t + ph * k) / k ** 2 for k in range(1, 5))
    env = np.minimum(1, t / 1.2) * np.clip((dur + 1.5 - t) / 1.5, 0, 1); y = ss.lfilter(*ss.butter(2, 2500 / (SR / 2)), y)
    return y * env * vel / len(notes)
BARS = 24; TOTAL = 1.0 + BARS * BAR + 4; buf = np.zeros(int(TOTAL * SR) + 5 * SR)
def put(y, t):
    i = int(t * SR); buf[i:i + len(y)] += y[:len(buf) - i]
# chords: (bass, [triad])
A = [(50, [62, 66, 69]), (47, [62, 66, 71]), (43, [62, 67, 71]), (45, [61, 64, 69])] * 2                 # D  Bm  G  A
B = [(47, [62, 66, 71]), (43, [62, 67, 71]), (50, [62, 66, 69]), (45, [61, 64, 69]),
     (47, [62, 66, 71]), (42, [61, 66, 69]), (43, [62, 67, 71]), (45, [61, 64, 69])]                       # Bm G D A | Bm F#m G A
C = [(43, [62, 67, 71]), (45, [61, 64, 69]), (42, [61, 66, 69]), (47, [62, 66, 71]),
     (43, [62, 67, 71]), (45, [61, 64, 69]), (50, [62, 66, 69]), (50, [62, 66, 69])]                       # G A F#m Bm G A D D
MEL_A = [[(0, 78, 1), (1, 76, 1), (2, 74, 2)], [(0, 74, 1), (1, 76, 1), (2, 78, 2)], [(0, 79, 2), (2, 78, 1), (3, 76, 1)], [(0, 76, 4)]] * 2
MEL_C = [[(0, 83, 2), (2, 81, 1), (3, 79, 1)], [(0, 81, 3), (3, 76, 1)], [(0, 78, 2), (2, 81, 2)], [(0, 83, 3), (3, 78, 1)],
         [(0, 79, 2), (2, 81, 1), (3, 83, 1)], [(0, 85, 2), (2, 83, 1), (3, 81, 1)], [(0, 78, 4)], [(0, 74, 4)]]
for b in range(BARS):
    t0 = 1.0 + b * BAR; part = 'A' if b < 8 else 'B' if b < 16 else 'C'; i = b % 8
    root, ch = (A if part == 'A' else B if part == 'B' else C)[i]
    if part == 'A':
        put(piano(root, BAR * .95, .28), t0)
        for k, n in enumerate([ch[0], ch[1], ch[2], ch[1]]): put(piano(n, BEAT * 1.5, .15), t0 + k * BEAT + rng.uniform(-.01, .01))
        for o, n, d in MEL_A[i]: put(mbox(n, .28), t0 + o * BEAT)
        if i % 4 == 0: put(bell(86, .05), t0)
    elif part == 'B':
        put(piano(root, BAR * .95, .3), t0)
        for k, n in enumerate([ch[0], ch[2]]): put(piano(n, BEAT * 2.5, .13), t0 + (k * 2 + 1) * BEAT)
        if i % 2 == 0: put(mbox(ch[2] + 12, .16), t0 + 3.5 * BEAT)
        if i >= 4: put(pad([ch[0], ch[2]], BAR, .035), t0)
    else:
        put(piano(root - 12, BAR * .95, .34), t0); put(piano(root, BAR * .9, .2), t0 + 2 * BEAT)
        for k, n in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]): put(piano(n, BEAT, .13), t0 + k * BEAT * 2 / 3)
        for o, n, d in MEL_C[i]: put(piano(n, d * BEAT, .3), t0 + o * BEAT); put(mbox(n + 12, .12), t0 + o * BEAT)
        put(pad([ch[0] - 12, ch[1], ch[2]], BAR, .05), t0)
        if i % 2 == 0: put(bell(86, .05), t0); put(bell(93, .03), t0 + 2 * BEAT)
    # soft sleigh-bell shimmer on the first beat of every other bar in A and C
    if part != 'B' and i % 2 == 1:
        n = int(.5 * SR); w = rng.normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [6000 / (SR / 2), 12000 / (SR / 2)], 'band'), w) * np.exp(-np.arange(n) / SR * 10) * .015; put(w, t0)
L = int(2.4 * SR); ir = rng.normal(0, 1, L) * np.exp(-np.arange(L) / SR * 2.8); ir = ss.lfilter(*ss.butter(1, 4500 / (SR / 2)), ir); ir /= np.sqrt((ir ** 2).sum())
out = buf + ss.fftconvolve(buf, ir)[:len(buf)] * .4; out = out[:int(TOTAL * SR)]; out /= np.abs(out).max(); out *= .9
f = int(2 * SR); out[-f:] *= np.linspace(1, 0, f)
wf.write('score.wav', SR, (np.stack([out, out], 1) * 32767).astype(np.int16))
print('score', round(len(out) / SR, 1), 's · A 1.0-%.1f · B %.1f-%.1f · C %.1f-%.1f' % (1 + 8 * BAR, 1 + 8 * BAR, 1 + 16 * BAR, 1 + 16 * BAR, 1 + 24 * BAR))
