# Original piano score for "Dalawang Mukha" (no third-party audio): synthesized piano + soft pad, 72 BPM.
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
TOTAL = 24 * BAR + 4; buf = np.zeros(int(TOTAL * SR) + 5 * SR)
def put(y, t):
    i = int(t * SR); buf[i:i + len(y)] += y[:len(buf) - i]
LIGHT = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])] * 2        # C G Am F
DARK = [(45, [57, 60, 64]), (41, [57, 60, 65]), (38, [57, 62, 65]), (40, [56, 59, 64])] * 2         # Am F Dm E
WARM = [(41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62]), (45, [57, 60, 64]),
        (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62]), (48, [55, 60, 64])]              # F C G Am F C G C
MEL = [[(0, 72, 2), (2, 74, 1), (3, 76, 1)], [(0, 76, 3), (3, 79, 1)], [(0, 74, 2), (2, 71, 2)], [(0, 72, 3), (3, 69, 1)],
       [(0, 72, 2), (2, 74, 1), (3, 76, 1)], [(0, 79, 2), (2, 76, 2)], [(0, 74, 2), (2, 76, 1), (3, 74, 1)], [(0, 72, 4)]]
for b in range(24):
    t0 = 1.0 + b * BAR; part = b // 8; root, ch = (LIGHT, DARK, WARM)[part][b % 8]; sw = lambda: rng.uniform(-.012, .012)
    if part == 0:   # light: walking arpeggio in eighths
        put(piano(root, BAR * .9, .3), t0)
        for i, n in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]]): put(piano(n, BEAT * .9, .15), t0 + i * BEAT / 2 + sw())
    elif part == 1:  # dark: low root + three slow notes, lots of air
        put(piano(root - 12, BAR * .95, .3), t0)
        for i, n in enumerate([ch[0], ch[2], ch[1]]): put(piano(n, BEAT * 1.8, .16), t0 + (i + 1) * BEAT + sw())
        if b % 2: put(pad([ch[0], ch[2]], BAR, .03), t0)
    else:            # warm: fuller arpeggio, melody, pad
        put(piano(root - 12, BAR * .95, .36), t0); put(piano(root, BAR * .9, .2), t0 + 2 * BEAT)
        arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]
        for i, n in enumerate(arp): put(piano(n, BEAT, .15), t0 + i * BEAT * 2 / 3 + sw())
        for o, n, d in MEL[b % 8]: put(piano(n, d * BEAT, .32), t0 + o * BEAT + .01)
        put(pad([ch[0] - 12, ch[1], ch[2]], BAR, .05), t0)
# room reverb
L = int(2.2 * SR); ir = rng.normal(0, 1, L) * np.exp(-np.arange(L) / SR * 3.2); ir = ss.lfilter(*ss.butter(1, 4000 / (SR / 2)), ir); ir /= np.sqrt((ir ** 2).sum())
wet = ss.fftconvolve(buf, ir)[:len(buf)]; out = buf + wet * .35
out = out[:int(TOTAL * SR)]; out /= np.abs(out).max(); out *= .9
f = int(2 * SR); out[-f:] *= np.linspace(1, 0, f)

wf.write('score.wav', SR, (np.stack([out, out], 1) * 32767).astype(np.int16)); print('score', round(len(out) / SR, 1), 's · parts start', [round(1 + k * 8 * BAR, 2) for k in range(3)])
