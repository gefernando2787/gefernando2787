# Makes the mother's and daughter's lines sound female: the ElevenLabs take is one male voice, so their lines are
# re-synthesised with the WORLD vocoder at a higher pitch and with a shorter vocal tract (formants up). Writes vo/raw_fem.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
VOICE = {'RICA': (1.72, 1.16, 400), 'MAMA': (1.52, 1.11, 360)}   # pitch ratio, formant ratio, highest median pitch (shouted lines are already high)
LINES = [(0.14, 2.34, 'RICA'), (2.54, 5.44, 'MAMA'), (34.02, 36.16, 'MAMA'), (40.80, 41.94, 'MAMA'), (82.20, 83.86, 'MAMA'),
         (84.18, 87.10, 'RICA'), (87.40, 90.60, 'MAMA'), (90.80, 94.02, 'RICA'), (94.24, 95.78, 'MAMA'),
         (181.48, 194.18, 'MAMA'), (220.64, 225.46, 'MAMA')]
def convert(y, pr, fr, cap):
    f0, sp, ap = pw.wav2world(y, SR)
    v = f0[f0 > 0]; pr = min(pr, cap / np.median(v)) if len(v) else pr
    n = sp.shape[1]; k = np.arange(n); src = np.clip(k / fr, 0, n - 1)
    sp2 = np.array([np.interp(src, k, row) for row in sp]); ap2 = np.array([np.interp(src, k, row) for row in ap])
    return pw.synthesize(f0 * pr, sp2, ap2, SR)
out = x.copy(); P = int(.08 * SR)
for a, b, who in LINES:
    i, j = max(0, int(a * SR) - P), min(len(x), int(b * SR) + P)
    y = convert(x[i:j], *VOICE[who])[:j - i]; y = np.pad(y, (0, j - i - len(y)))
    y *= np.sqrt(np.mean(x[i:j] ** 2) / (np.mean(y ** 2) + 1e-12))
    w = np.ones(j - i); f = int(.03 * SR); w[:f] = np.linspace(0, 1, f); w[-f:] = np.linspace(1, 0, f)
    out[i:j] = out[i:j] * (1 - w) + y * w
    print(who, a, b)
wf.write('vo/raw_fem.wav', SR, (np.clip(out, -1, 1) * 32767).astype(np.int16))
