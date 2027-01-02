# Gives Papa and Gab (and Ana) their own voices: the ElevenLabs take is one male voice (JR, the narrator), so their lines are
# re-synthesised with the WORLD vocoder. Papa: lower and heavier (1996) or lower, older with a slight tremor (now).
# Gab (5): much higher pitch, short vocal tract. Ana: female. Writes vo/raw_voices.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
# pitch ratio, formant ratio, pitch cap (Hz, median), pitch floor, tremor depth
VOICE = {'PAPA96': (.68, .86, 999, 70, 0), 'PAPA': (.74, .87, 999, 70, .04), 'GAB': (2.45, 1.30, 330, 0, 0), 'ANA': (1.62, 1.14, 370, 0, 0)}
LINES = [(39.64, 42.90, 'PAPA96'), (55.80, 57.24, 'PAPA96'), (116.48, 118.98, 'ANA'),
         (141.16, 141.68, 'PAPA'), (152.88, 159.72, 'PAPA'), (160.40, 168.34, 'PAPA'), (168.64, 173.06, 'PAPA'),
         (185.20, 191.24, 'PAPA'), (196.40, 200.32, 'PAPA'), (214.30, 217.58, 'GAB')]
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
