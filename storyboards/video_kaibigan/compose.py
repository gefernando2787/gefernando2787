# Original sad piano score for "Kaibigan" (no third-party audio): synthesized piano + soft string pad, A minor, 66 BPM.
# Writes score.wav: part A (sparse, 0-29.1 s) then part B (fuller with melody, 29.1-58.2 s).
import numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; BPM = 66; BEAT = 60 / BPM; BAR = 4 * BEAT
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
TOTAL = 16 * BAR + 4; buf = np.zeros(int(TOTAL * SR) + 5 * SR)
def put(y, t):
    i = int(t * SR); buf[i:i + len(y)] += y[:len(buf) - i]
# A minor: Am - F - C - G | Am - F - Dm - E(sus)
PROG = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62]),
        (45, [57, 60, 64]), (41, [57, 60, 65]), (38, [57, 62, 65]), (40, [56, 59, 64])]
MEL = [  # part B melody (beat offset in bar, midi, beats)
    [(0, 76, 2), (2, 74, 1), (3, 72, 1)], [(0, 72, 3), (3, 69, 1)], [(0, 67, 2), (2, 72, 2)], [(0, 71, 3), (3, 74, 1)],
    [(0, 76, 2), (2, 77, 1), (3, 76, 1)], [(0, 72, 3), (3, 69, 1)], [(0, 74, 2), (2, 72, 1), (3, 71, 1)], [(0, 68, 2), (2, 71, 2)]]
for b in range(16):
    t0 = 1.0 + b * BAR; root, ch = PROG[b % 8]; full = b >= 8; sw = lambda i: rng.uniform(-.012, .012)
    put(piano(root - 12 if full else root, BAR * .95, .38 if full else .3), t0)
    if full: put(piano(root, BAR * .9, .22), t0 + 2 * BEAT)
    arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]] if full else [ch[0], ch[1], ch[2], ch[1]]
    step = BAR / len(arp) if not full else BEAT * 2 / 3
    for i, n in enumerate(arp if not full else arp + arp[:0]):
        put(piano(n, step * 1.6, .2 if not full else .17), t0 + i * step + sw(i))
    if full:
        for o, n, d in MEL[b % 8]: put(piano(n, d * BEAT, .34), t0 + o * BEAT + .01)
        put(pad([ch[0] - 12, ch[1], ch[2]], BAR, .05), t0)
    elif b >= 4: put(pad([ch[0], ch[2]], BAR, .03), t0)
# room reverb
L = int(2.2 * SR); ir = rng.normal(0, 1, L) * np.exp(-np.arange(L) / SR * 3.2); ir = ss.lfilter(*ss.butter(1, 4000 / (SR / 2)), ir); ir /= np.sqrt((ir ** 2).sum())
wet = ss.fftconvolve(buf, ir)[:len(buf)]; out = buf + wet * .35
out = out[:int(TOTAL * SR)]; out /= np.abs(out).max(); out *= .9
f = int(2 * SR); out[-f:] *= np.linspace(1, 0, f)

wf.write('score.wav', SR, (np.stack([out, out], 1) * 32767).astype(np.int16)); print('score', round(len(out) / SR, 1), 's · A ends', round(1 + 8 * BAR, 2))
