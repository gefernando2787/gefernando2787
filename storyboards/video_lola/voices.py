# Lihim na Sulat ni Lola: gives Lola, Mama, Tita Lorna and Tito Ben their own voices: the ElevenLabs take is one male voice (Paolo, the narrator), so their lines are
# re-synthesised with the WORLD vocoder. Papa: lower and heavier (1996) or lower, older with a slight tremor (now).
# Gab (5): much higher pitch, short vocal tract. Ana: female. Writes vo/raw_voices.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
# pitch ratio, formant ratio, pitch cap (Hz, median), pitch floor, tremor depth
VOICE = {'LOLA': (1.30, 1.04, 172, 0, .06), 'MAMA': (1.50, 1.11, 215, 0, .01), 'LORNA': (1.75, 1.16, 270, 0, 0), 'BEN': (.74, .87, 150, 72, .015)}
LINES = [(0.04, 3.14, 'BEN'), (3.44, 6.36, 'LORNA'), (25.9, 29.16, 'MAMA'), (39.16, 42.6, 'LOLA'), (62.84, 66.16, 'LOLA'), (84.92, 87.4, 'LOLA'), (94.3, 97.32, 'LOLA'), (99.8, 103.84, 'LOLA'), (126.8, 129.04, 'BEN'), (129.28, 132.9, 'LORNA'), (133.1, 135.54, 'MAMA'), (153.56, 158.06, 'LOLA'), (158.06, 165.94, 'LOLA'), (165.94, 172.4, 'LOLA'), (172.4, 181.22, 'LOLA'), (181.58, 187.82, 'LOLA'), (187.88, 192.62, 'LOLA'), (197.58, 199.24, 'BEN'), (199.54, 201.44, 'LORNA'), (206.44, 208.44, 'MAMA')]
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
