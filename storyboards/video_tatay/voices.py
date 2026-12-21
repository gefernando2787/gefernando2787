# Hindi Kita Tatay: gives Mang Ramon, Mama and Bea their own voices: the ElevenLabs take is one male voice (Paolo, the narrator), so their lines are
# re-synthesised with the WORLD vocoder. Papa: lower and heavier (1996) or lower, older with a slight tremor (now).
# Gab (5): much higher pitch, short vocal tract. Ana: female. Writes vo/raw_voices.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
# pitch ratio, formant ratio, pitch cap (Hz, median), pitch floor, tremor depth
VOICE = {'RAMON': (.74, .87, 999, 70, .035), 'MAMA': (1.50, 1.11, 200, 0, .015), 'BEA': (1.85, 1.15, 255, 0, 0)}
LINES = [(37.76, 39.96, 'RAMON'), (54.90, 56.32, 'RAMON'), (62.32, 65.63, 'RAMON'), (105.24, 107.52, 'BEA'),
         (118.86, 120.46, 'MAMA'), (133.16, 138.45, 'MAMA'), (138.73, 142.74, 'MAMA'),
         (153.68, 155.92, 'RAMON'), (159.12, 165.66, 'RAMON'), (166.30, 171.02, 'RAMON')]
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
