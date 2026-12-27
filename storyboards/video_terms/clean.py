# Cut the owner's take (vo/raw.mp3) into the trailer's lines, retime the shots to them, write voice.wav + mouth data.
# Lines stay as recorded (cuts, short fades, volume). Only the women's lines that dropped into a man's voice are repaired, as the owner asked:
# pitch back up to that woman's own level, deep dips lifted, vocal tract slightly shorter (WORLD vocoder). FEM = line: (median pitch Hz, tract).
import json, subprocess, warnings, numpy as np, scipy.io.wavfile as wf; warnings.filterwarnings('ignore'); import pyworld as pw
from concurrent.futures import ProcessPoolExecutor
SR = 48000; h = SR // 100; rms = lambda y: np.sqrt((y ** 2).mean()); env = lambda x: np.array([rms(x[i * h:(i + 1) * h]) for i in range(len(x) // h)])
CUT = dict(a1=(0, 2.4), a3=(2.45, 6.3), a4=(6.35, 8.35), b1=(8.35, 10.05), b2=(10.08, 13.2), b3=(13.22, 17.1), b4=(17.12, 20.08), b5=(20.12, 23.56), b6=(23.6, 27.28), b7=(27.32, 31.7), b8=(31.74, 33.55), b9=(33.62, 36.48), d1=(36.52, 39.0), d2=(39.05, 42.55), d2b=(42.6, 45.4), d5=(45.44, 48.69), d6=(48.72, 50.3), d6b=(50.34, 53.08), d8=(53.12, 57.14), d9=(57.18, 61.28),
           d11=(61.34, 63.85), d12=(63.9, 64.82), d13=(64.86, 66.08), d14=(66.14, 67.0), e1=(67.03, 68.6), e2=(68.64, 71.48), f1=(71.52, 73.9), f3=(73.95, 76.1))
FEM = dict(a3=(208, 1.14), b1=(238, 1.04), b3=(226, 1.05), b4=(226, 1.05), b5=(226, 1.05), b6=(230, 1.05), b7=(226, 1.05), b9=(228, 1.05), d2b=(236, 1.05), d5=(216, 1.09), d6b=(214, 1.05), d8=(222, 1.05), d12=(186, 1.1), d14=(190, 1.09))
AT = dict(a1=(1.3, .7), a3=(.4, .5), a4=(.5, .6), b1=(.9, .3), b2=(.3, .25), b3=(.25, .25), b4=(.3, .3), b5=(.25, .25), b6=(.25, .25), b7=(.25, .35), b8=(.3, .3), b9=(.5, .7), d1=(.5, .5), d2=(.4, .6), d2b=(.4, .7), d5=(.4, .6), d6=(.5, .9), d6b=(.4, .8), d8=(.35, .5), d9=(.5, .6), d11=(.3, .3), d12=(.6, .8), d13=(.15, .5), d14=(.8, 1.2), e1=(.3, .6), e2=(.6, .9), f1=(1.5, 1.9), f3=(1.7, 1.2))   # (silence before, after)
def female(a):
    k, y = a; tg, fr = FEM[k]; f0, t = pw.harvest(y, SR, f0_floor=70, f0_ceil=450); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR); v = f0 > 0; m = np.median(f0[v])
    r = np.where(v, f0 / m, 1); r = np.where(r < 1, r ** .5, r ** .8); g = np.where(v, tg * r / np.maximum(f0, 1), 1)      # lift per moment
    i = np.where(v)[0]; g = np.interp(np.arange(len(g)), i, g[i]); w = np.hanning(9); g = np.convolve(np.pad(g, 4, 'edge'), w / w.sum(), 'valid'); q = np.arange(sp.shape[1]); src = np.clip(q / fr, 0, len(q) - 1)
    z = pw.synthesize(np.where(v, f0 * g, 0), np.array([np.interp(src, q, s) for s in sp]), np.array([np.interp(src, q, s) for s in ap]), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return k, z * rms(y) / rms(z), m, np.median((f0 * g)[v])
if __name__ == '__main__':
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float); E = env(x); Y = {}
    for k, (a, b) in CUT.items(): i, j = int(a * 100), min(int(b * 100), len(E)); on = np.where(E[i:j] > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 9); Y[k] = x[i * h:j * h].copy()
    with ProcessPoolExecutor(4) as ex:
        for k, z, m0, m1 in ex.map(female, [(k, Y[k]) for k in FEM]): Y[k] = z; print(k, f'{m0:.0f}->{m1:.0f}Hz', end='  ')
    print(); tl = json.load(open('timeline.json'))['shots']; dur, meta, mouth, st, t = {}, {}, {}, {}, 0
    for s in tl:
        k = s['id']; st[k] = t
        if k in Y:
            y = Y[k]; e = env(y); y = y * 10 ** (np.clip((-24 if k in ('f1', 'd14') else -20) - 20 * np.log10(rms(y)), -8, 12) / 20); y *= min(1, .85 / np.abs(y).max()); n = int(.015 * SR); y[:n] *= np.linspace(0, 1, n); y[-3 * n:] *= np.linspace(1, 0, 3 * n); Y[k] = y; o, tail = AT[k]; L = len(y) / SR
            dur[k] = round(np.ceil((o + L + tail) * 30) / 30, 4); act = e > .006; meta[k] = {'off': o, 'len': round(L, 3), 'act': [round(float(v), 3) for v in np.cumsum(act) / act.sum()]}; mouth[k] = [round(float(v), 2) for v in np.clip(np.interp(np.arange(0, dur[k], .02), o + np.arange(len(e)) / 100, e / np.percentile(e, 92), 0, 0), 0, 1)]
        t += dur.get(k, s['dur'])
    vo = np.zeros(int(t * SR) + SR)
    for k, y in Y.items(): i = int((st[k] + AT[k][0]) * SR); vo[i:i + len(y)] += y
    wf.write('voice.wav', SR, (np.clip(vo, -1, 1) * 32767).astype(np.int16)); json.dump({'meta': meta}, open('voice.json', 'w'))
    open('../images_terms/2d/trailer_voice.js', 'w').write('// made by video_terms/clean.py: shot length, line start/length, and mouth opening (50 per second) from the recorded voice\nexport const DUR = ' + json.dumps(dur) + ';\nexport const AT = ' + json.dumps({k: [m['off'], m['len']] for k, m in meta.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n'); print('total', round(t, 2), dur)
