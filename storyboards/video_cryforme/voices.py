# Cut the owner's three takes (vo/raw1-4.mp3, cuts.json) into lines -> vo/lines/<id>.wav (48 kHz).
# Lines stay as recorded except the ones the owner asked to fix: women's lines that dropped into a man's voice (FEM) and men's lines that rose into a woman's voice (MAL).
# WORLD vocoder: pitch moved to that character's own level, vocal tract length to match. Values: list of (from this fraction of the line, target median Hz, tract).
import json, subprocess, sys, warnings, os, numpy as np, scipy.io.wavfile as wf; warnings.filterwarnings('ignore'); import pyworld as pw
from concurrent.futures import ProcessPoolExecutor
SR = 48000; h = SR // 100; rms = lambda y: np.sqrt((y ** 2).mean()); env = lambda x: np.array([rms(x[i * h:(i + 1) * h]) for i in range(len(x) // h)])
CUT = json.load(open('cuts.json'))
FEM = {'2e': (205, 1.1), '5l': (204, 1.08), '1e': (204, 1.13), '1h': (196, 1.14), '2q': (200, 1.13), '3c': (205, 1.14), '3e': (206, 1.13), '3g': (200, 1.14), '3k2': (204, 1.12), '3m7': (206, 1.12), '3m9': (206, 1.13), '3m11': (214, 1.1), '4m': (196, 1.13), '4o': (190, 1.15), '4q': (196, 1.14), '4r': (200, 1.15), '4v': (194, 1.15), '9i': (198, 1.13), '10f1': (196, 1.14)}   # Lorna
MAL = {'3b': (185, .9), '3f': (158, .92), '3k1': (165, .9), '3n13': (175, .88), '7c': (178, .9), '7c2': (165, .9), '7d3': (150, .92), '9o2': (175, .88), '3n11': (180, .9), '9j': (130, .93)}   # Boyet, Lolo Ben's loud line, Rey's cry
SAME = {}
def fix(a):
    k, y, tg, fr = a; f0, t = pw.harvest(y, SR, f0_floor=70, f0_ceil=480); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR); v = f0 > 0; m = np.median(f0[v])
    r = np.where(v, f0 / m, 1); r = np.where(r < 1, r ** .5, r ** .8) if fr > 1 else r ** .8; g = np.where(v, tg * r / np.maximum(f0, 1), 1)
    i = np.where(v)[0]; g = np.interp(np.arange(len(g)), i, g[i]); w = np.hanning(9); g = np.convolve(np.pad(g, 4, 'edge'), w / w.sum(), 'valid'); q = np.arange(sp.shape[1]); src = np.clip(q / fr, 0, len(q) - 1)
    z = pw.synthesize(np.where(v, f0 * g, 0), np.array([np.interp(src, q, s) for s in sp]), np.array([np.interp(src, q, s) for s in ap]), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return k, z * rms(y) / rms(z), m, np.median((f0 * g)[v])
if __name__ == '__main__':
    os.makedirs('vo/lines', exist_ok=True); X = {k: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'vo/raw{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float) for k in (1, 2, 3, 4)}; Y = {}; ONLY = sys.argv[1:]   # ids to remake; none = all
    for k, (n, a, b, sp, tx) in CUT.items():
        if ONLY and k not in ONLY: continue
        x = X[n]; i, j = int(a * 100), min(int(b * 100), len(x) // h); E = env(x[i * h:j * h]); on = np.where(E > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 9); Y[k] = x[i * h:j * h].copy()
    for k, s in SAME.items():
        if not ONLY: Y[k] = Y[s].copy()
    with ProcessPoolExecutor(4) as ex:
        for k, z, a, b in ex.map(fix, [(k, Y[k], *P[k]) for P in (FEM, MAL) for k in P if k in Y]): Y[k] = z; print(k, f'{a:.0f}>{b:.0f}', end='  ')
    for k, y in Y.items(): wf.write(f'vo/lines/{k}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    print('\n', len(Y), 'lines', round(sum(map(len, Y.values())) / SR, 1), 's of speech')
