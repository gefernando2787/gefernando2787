# Cut the owner's five takes (vo/raw1-5.mp3, cuts.json) into lines -> vo/lines/<id>.wav (48 kHz).
# Lines stay as recorded except the ones the owner asked to fix: women's lines that dropped into a man's voice (FEM) and men's lines that rose into a woman's (MAL).
# WORLD vocoder: pitch moved to that character's own level, vocal tract length to match. Values: (target median Hz, tract[, how much of the melody to keep: lower for lines that switch voice halfway]).
import json, subprocess, sys, warnings, os, numpy as np, scipy.io.wavfile as wf; warnings.filterwarnings('ignore'); import pyworld as pw
from concurrent.futures import ProcessPoolExecutor
SR = 48000; h = SR // 100; rms = lambda y: np.sqrt((y ** 2).mean()); env = lambda x: np.array([rms(x[i * h:(i + 1) * h]) for i in range(len(x) // h)])
CUT = json.load(open('cuts.json'))
# 'L' = only the part of the line that dropped is moved (level measured over ~1 s), the good part stays as recorded.
FEM = {'4g3': (192, 1.08, 'L'), '4g4': (188, 1.15), '4l': (195, 1.1, 'L'), '4n2': (185, 1.15), '4q': (186, 1.1, 'L'), '5a': (186, 1.14), '5c': (188, 1.1), '5f': (200, 1.12)}   # Aling Cion
MAL = {'1b': (124, .87), '1d': (124, .87),   # Arvin
       '2j': (165, .88), '7r': (165, .88), '7s1': (145, .87), '7s3': (205, .86), '7t': (128, .87), '8i': (185, .87),   # Tonton
       '7n': (245, .85), '10x': (235, .86),   # Dario, screaming
       '6b': (122, .9)}   # Rey
SAME = {'7m': '7f'}   # the same moment heard twice: one take, first through the device, then as it was
def fix(a):
    k, y, tg, fr, *ex = a; ex = ex[0] if ex else None; f0, t = pw.harvest(y, SR, f0_floor=70, f0_ceil=480); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR); v = f0 > 0; m = np.median(f0[v]); i = np.where(v)[0]; n = len(f0)
    if ex == 'L':
        lm = np.array([np.median(f0[max(0, c - 90):c + 90][v[max(0, c - 90):c + 90]]) if v[max(0, c - 90):c + 90].any() else np.nan for c in range(n)]); ok = ~np.isnan(lm); lm = np.interp(np.arange(n), np.where(ok)[0], lm[ok]); wt = np.clip((190 - lm) / 30, 0, 1); ex = None
    else: lm = np.full(n, m); wt = np.ones(n)
    r = np.where(v, f0 / lm, 1); r = r ** ex if ex else np.where(r < 1, r ** .5, r ** .8) if fr > 1 else r ** .8; g = np.where(v, (tg * r / np.maximum(f0, 1)) ** wt, 1)
    g = np.interp(np.arange(n), i, g[i]); w = np.hanning(9); g = np.convolve(np.pad(g, 4, 'edge'), w / w.sum(), 'valid'); q = np.arange(sp.shape[1]); W = np.hanning(21); wt = np.convolve(np.pad(wt, 10, 'edge'), W / W.sum(), 'valid'); src = [np.clip(q / fr ** x, 0, len(q) - 1) for x in wt]
    z = pw.synthesize(np.where(v, f0 * g, 0), np.array([np.interp(c, q, s) for c, s in zip(src, sp)]), np.array([np.interp(c, q, s) for c, s in zip(src, ap)]), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return k, z * rms(y) / rms(z), m, np.median((f0 * g)[v])
if __name__ == '__main__':
    os.makedirs('vo/lines', exist_ok=True); X = {k: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'vo/raw{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float) for k in (1, 2, 3, 4, 5)}; Y = {}; ONLY = sys.argv[1:]   # ids to remake; none = all
    for k, (n, a, b, sp, tx) in CUT.items():
        if ONLY and k not in ONLY: continue
        x = X[n]; i, j = int(a * 100), min(int(b * 100), len(x) // h); E = env(x[i * h:j * h]); on = np.where(E > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 9); Y[k] = x[i * h:j * h].copy()
    for k, s in SAME.items():
        if not ONLY: Y[k] = Y[s].copy()
    with ProcessPoolExecutor(4) as ex:
        for k, z, a, b in ex.map(fix, [(k, Y[k], *P[k]) for P in (FEM, MAL) for k in P if k in Y]): Y[k] = z; print(k, f'{a:.0f}>{b:.0f}', end='  ')
    for k, y in Y.items(): wf.write(f'vo/lines/{k}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    print('\n', len(Y), 'lines', round(sum(map(len, Y.values())) / SR, 1), 's of speech')
