# These lines came out as a woman in the take: eleven of Lolo Ising's, one of Mang Tonyo's (3h), two of Jepoy's (8q, 8u). Only they are brought back to the character's own voice (WORLD vocoder: a little lower pitch,
# slightly longer vocal tract), with the smallest change that reads as a man again. Every other line stays exactly as recorded.
import warnings, numpy as np; warnings.filterwarnings('ignore'); import pyworld as pw
LINES = {'1f': (138, .94), '2l': (130, .94), '2q': (185, .92), '4i': (158, .93), '5c': (143, .94), '6c': (135, .94), '6d': (122, .8), '6e': (163, .92), '6g': (130, .94), '7g': (128, .94), '8p': (172, .92), '3h': (138, .94), '8q': (205, .92), '8u': (142, .94)}   # target pitch in Hz, formant ratio
rms = lambda y: np.sqrt((y ** 2).mean())
def male(y, target, fr, SR=48000):
    f0, t = pw.harvest(y, SR, f0_floor=70, f0_ceil=520); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR); v = f0 > 0; m = np.median(f0[v])
    g = np.where(v, target * (np.maximum(f0, 1) / m) ** .85, 0); k = np.arange(sp.shape[1]); src = np.clip(k / fr, 0, len(k) - 1)
    z = pw.synthesize(g, np.array([np.interp(src, k, r) for r in sp]).copy(order='C'), np.array([np.interp(src, k, r) for r in ap]).copy(order='C'), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return z * rms(y) / rms(z), m
