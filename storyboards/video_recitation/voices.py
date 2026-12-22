# Ang Recitation: the ElevenLabs take is one male voice (Ben, the narrator). Batang Ben and Jun (kids), Mama, Ma'am Lorna (young)
# and Ma'am Lorna (retired, older, slight tremor) are re-synthesised with the WORLD vocoder. Writes vo/raw_voices.wav.
import numpy as np, subprocess, pyworld as pw, scipy.io.wavfile as wf
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
# pitch ratio, formant ratio, pitch cap (Hz, median), pitch floor, tremor depth
VOICE = {'KID': (2.0, 1.25, 300, 0, 0), 'JUN': (1.9, 1.22, 285, 0, 0), 'MAMA': (1.5, 1.11, 215, 0, .01), 'MAAM': (1.65, 1.14, 240, 0, 0), 'MAAMOLD': (1.38, 1.06, 190, 0, .05)}
LINES = [(15.1, 16.72, 'KID'), (38.88, 41.12, 'JUN'), (56.94, 60.74, 'MAMA'), (68.02, 71.4, 'MAAM'), (74.78, 77.4, 'MAAM'), (81.7, 83.58, 'KID'), (103.32, 104.42, 'MAAM'), (107.82, 111.54, 'MAAM'), (149.18, 152.54, 'KID'), (153.2, 158.1, 'MAAM'), (168.44, 170.24, 'KID'), (185.84, 188.74, 'KID'), (213.2, 218.56, 'MAAM'), (292.52, 296.64, 'MAAMOLD')]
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
