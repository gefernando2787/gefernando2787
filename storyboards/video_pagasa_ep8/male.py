# The husband (ASAWA) came out as a woman in three lines of the take. Only those lines are made male again: lower pitch and longer vocal tract
# (WORLD vocoder), aimed at his own male line 3d. Every other voice stays exactly as recorded.
import warnings, numpy as np; warnings.filterwarnings('ignore'); import pyworld as pw
LINES = {'2d': (120, .80), '2g': (118, .80), '4a': (158, .86)}   # target pitch in Hz, formant ratio
rms = lambda y: np.sqrt((y ** 2).mean())
def male(y, target, fr, SR=48000):
    f0, t = pw.harvest(y, SR, f0_floor=70, f0_ceil=520); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR); v = f0 > 0; m = np.median(f0[v])
    g = np.where(v, target * (np.maximum(f0, 1) / m) ** .85, 0); k = np.arange(sp.shape[1]); src = np.clip(k / fr, 0, len(k) - 1)
    z = pw.synthesize(g, np.array([np.interp(src, k, r) for r in sp]).copy(order='C'), np.array([np.interp(src, k, r) for r in ap]).copy(order='C'), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return z * rms(y) / rms(z), m
