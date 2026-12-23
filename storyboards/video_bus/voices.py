# Ang Huling Bus Pauwi: gives Lola, Mika, the konduktor, the drayber and Mang Kanor their own voices: the ElevenLabs take is one male voice (Paolo, the narrator), so their lines are
# re-synthesised with the WORLD vocoder. Papa: lower and heavier (1996) or lower, older with a slight tremor (now).
# Gab (5): much higher pitch, short vocal tract. Ana: female. Writes vo/raw_voices.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
# pitch ratio, formant ratio, pitch cap (Hz, median), pitch floor, tremor depth
VOICE = {'LOLA': (1.30, 1.04, 172, 0, .06), 'MIKA': (1.95, 1.22, 330, 0, 0), 'KOND': (1.12, 1.05, 165, 0, 0), 'DRAY': (.82, .9, 150, 70, 0), 'KANOR': (.8, .9, 140, 65, .02)}
LINES = [(2.85, 6.4, 'KOND'), (26.9, 28.7, 'MIKA'), (53.6, 57.0, 'LOLA'), (61.95, 65.4, 'LOLA'), (77.6, 79.7, 'LOLA'), (97.2, 99.6, 'MIKA'), (111.35, 114.6, 'KANOR'),
         (122.8, 126.9, 'DRAY'), (133.45, 137.7, 'KOND'), (141.5, 146.3, 'LOLA'), (158.0, 159.9, 'LOLA'), (169.9, 171.0, 'MIKA')]
def convert(y, pr, fr, cap, floor, trem):
    f0, sp, ap = pw.wav2world(y, SR)
    v = f0[f0 > 0]
    if len(v):
        m = np.median(v); pr = min(pr, cap / m); pr = max(pr, floor / m) if floor else pr
    f0 = f0 * pr
    if trem: f0 *= 1 + trem * np.sin(2 * np.pi * 5.5 * np.arange(len(f0)) * .005)   # old man's tremor
    n = sp.shape[1]; k = np.arange(n); src = np.clip(k / fr, 0, n - 1)
    sp2 = np.array([np.interp(src, k, row) for row in sp]); ap2 = np.array([np.interp(src, k, row) for row in ap])
    if trem: ap2 = np.clip(ap2 * 1.15 + .04, 0, 1)   # a little breathier
    return pw.synthesize(f0, sp2, ap2, SR)
out = x.copy(); P = int(.08 * SR)
for a, b, who in LINES:
    i, j = max(0, int(a * SR) - P), min(len(x), int(b * SR) + P)
    y = convert(x[i:j], *VOICE[who])[:j - i]; y = np.pad(y, (0, j - i - len(y)))
    y *= np.sqrt(np.mean(x[i:j] ** 2) / (np.mean(y ** 2) + 1e-12))
    w = np.ones(j - i); f = int(.03 * SR); w[:f] = np.linspace(0, 1, f); w[-f:] = np.linspace(1, 0, f)
    out[i:j] = out[i:j] * (1 - w) + y * w
    print(who, a, b)
wf.write('vo/raw_voices.wav', SR, (np.clip(out, -1, 1) * 32767).astype(np.int16))
