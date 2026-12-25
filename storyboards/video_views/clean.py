# Cut the owner's take into one wav per shot, retime the shots to it, write the mouth data.
# KP's lines stay as recorded (cuts, short fades, volume only). Two changes the owner asked for:
#   - Trina's lines are made female (higher pitch, shorter vocal tract, WORLD vocoder)
#   - "2027" was read in Tagalog; "twenty twenty-seven" is spliced in from the owner's own takes (Kumpleto + Barangay Pag-asa Ep 1), joined inside the "s"
import json, subprocess, os, warnings, numpy as np, scipy.io.wavfile as wf; warnings.filterwarnings('ignore'); import pyworld as pw
from concurrent.futures import ProcessPoolExecutor
SR = 48000
def load(f, a=None, b=None): c = ['ffmpeg', '-loglevel', 'error'] + (['-ss', str(a), '-to', str(b)] if b else []) + ['-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']; return np.frombuffer(subprocess.run(c, capture_output=True).stdout, np.float32).astype(float)
rms = lambda y: np.sqrt((y ** 2).mean()); h = SR // 100
env = lambda x: np.array([rms(x[i * h:(i + 1) * h]) for i in range(len(x) // h)])
def join(a, b, d=.02): n = int(d * SR); w = np.linspace(0, 1, n); return np.concatenate([a[:-n], a[-n:] * np.sqrt(1 - w) + b[:n] * np.sqrt(w), b[n:]])
def female(y, target=212, fr=1.15):
    f0, t = pw.harvest(y, SR, f0_floor=65, f0_ceil=420); f0 = pw.stonemask(y, f0, t, SR); sp = pw.cheaptrick(y, f0, t, SR); ap = pw.d4c(y, f0, t, SR)
    m = np.median(f0[f0 > 0]); pr = float(np.clip((target / m) ** .85, .75, 1.72)); k = np.arange(sp.shape[1]); src = np.clip(k / fr, 0, len(k) - 1)
    z = pw.synthesize(f0 * pr, np.array([np.interp(src, k, r) for r in sp]), np.array([np.interp(src, k, r) for r in ap]), SR)[:len(y)]; z = np.pad(z, (0, len(y) - len(z))); return z * rms(y) / rms(z), m, m * pr
def job(a): return a[0], female(a[1], fr={'5l': 1.06}.get(a[0], 1.14))
if __name__ == '__main__':
    x = load('vo/raw.mp3'); E = env(x); q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100
    tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]; SP = {s['id']: s['sp'] for s in tl}
    A = [0, 3.94, 7.6, 15.14, 16.7, 21.86, 25.07, q(29.9, 30.6), 32.5, 35.25, 39.2, 42.2, 45.24, 48.16, 53.3, 58.4, 62.25, 66.3, 69.6, 73.23, 75.4, 79.05, 87.2, 91.3, 96.53, 100.7, 105.5, 109.7, 112.35, 115.8, 119.15, 128.2,
         133.3, 135.9, 137.9, 144.85, q(146.8, 147.6), 151.17, 153.12, 156.07, 157.38, 158.88, 162.17, 164.15, 172.17, 174.38, 177.43, q(178.7, 179.2), 181.93, 185.2, 188.57, 193.3, q(196.7, 197.1), 201.07, q(205, 205.9), q(206.9, 207.6), 210.13, 215.85]
    assert len(A) == len(ids) == 58, len(ids); A = dict(zip(ids, A)); end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR])); Y = {}; T0 = {}
    for k in ids:
        i, j = int(A[k] * 100), int(end[k] * 100); on = np.where(E[i:j] > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 10); Y[k] = x[i * h:j * h].copy(); T0[k] = i / 100
    c0 = q(20.15, 20.5); j = int(c0 * 100); i = int(T0['2c'] * 100); on = np.where(E[i:j] > .0045)[0]; Y['2c'] = x[i * h:min(j, i + on[-1] + 8) * h].copy(); print('2c cut', c0)   # story cut: "Okay naman po! Medyo puyat, pero masaya."

    # ---- twenty twenty-seven ----
    i0 = int(T0['6e'] * SR); head = x[i0:int(199.07 * SR)]; a = load('../video_kumpleto/vo/raw1.mp3', 6.285, 7.01); b = load('../video_pagasa_ep1/vo/raw.mp3', 193.255, 193.82)
    ref = rms(x[int(198.4 * SR):int(199.0 * SR)]); a *= ref / rms(a) * .95; b *= ref / rms(b) * .8; n = int(.03 * SR)
    s1, s2 = rms(a[-n:]), rms(b[:n]); b[:int(.075 * SR)] *= np.linspace(np.clip(s1 / s2, .4, 2.2), 1, int(.075 * SR)); b[-int(.06 * SR):] *= np.linspace(1, 0, int(.06 * SR))
    Y['6e'] = np.concatenate([join(join(head, a, .008), b, .025), np.zeros(int(.05 * SR))])
    with ProcessPoolExecutor(3) as ex:
        for k, (z, m0, m1) in ex.map(job, [(k, Y[k]) for k in ids if SP[k] == 'TRINA']): Y[k] = z; print(k, f'{m0:.0f}->{m1:.0f}Hz', end=' ')
    print()
    OFF = {'1a': .7, '1b': .35, '2a': .8, '2d': .35, '2e': .3, '2g': .35, '3c': .45, '3d': .4, '3e': .45, '3f': .4, '3g': .45, '3i': .5, '3j': .35, '3k': .3, '3l': .3, '4a': .4, '4b': .5, '4c': .4, '4i': .35, '4j': .45, '4m': .4, '5a': .4, '5b': .4, '5f': .35, '5k': .4, '5l': .3, '5m': .3, '6b': .5, '6c': .7, '6d': .4, '6e': .4, '6f': .4, '6i': .45, '6j': .3}
    TAIL = {'1a': .4, '1b': .7, '2a': .5, '2e': 1.0, '2g': .5, '2h': .5, '3d': .5, '3f': .7, '3h': .5, '3i': .6, '3j': .6, '3l': .9, '4d': .5, '4e': .5, '4i': .9, '4j': 1.1, '4k': .8, '4m': .6, '5b': .6, '5d': .5, '5f': .7, '5g': .6, '5i': .7, '5k': .5, '5l': .6, '5m': .9, '6b': .5, '6c': 1.1, '6d': .5, '6e': 1.1, '6g': .6, '6i': .9, '6j': 2.0}
    TAIL = {k: v if k in ('1b', '4j', '6c', '6e', '6i', '6j') else .25 + (v - .25) * .55 for k, v in TAIL.items()}   # story cut: tighter breaths
    # words that bring in list rows (time in the take)
    SAY = {'4i': [120.7, 123.7, 126.2], '5i': [166.55, 167.6, 168.6, 170.1]}
    os.makedirs('audio', exist_ok=True); dur, meta, mouth, tips = {}, {}, {}, {}
    for k in ids:
        y = Y[k]; e = env(y); act = e > .006; lv = 20 * np.log10(rms(y) + 1e-9); y = y * 10 ** (np.clip(.8 * (-19 - lv), -6, 10) / 20); y *= min(1, .9 / np.abs(y).max()); n = int(.02 * SR); y[:n] *= np.linspace(0, 1, n); y[-n * 2:] *= np.linspace(1, 0, n * 2)
        off = OFF.get(k, .22); L = len(y) / SR; wf.write(f'audio/{k}.wav', SR, (np.concatenate([np.zeros(int(off * SR)), y]) * 32767).astype(np.int16)); dur[k] = np.ceil((off + L + TAIL.get(k, .24)) * 30) / 30
        c = np.cumsum(act) / act.sum(); meta[k] = {'off': off, 'len': round(L, 3), 'act': [round(float(v), 3) for v in c]}
        mouth[k] = [round(float(v), 2) for v in np.clip(np.interp(np.arange(0, dur[k], 1 / 30), off + np.arange(len(e)) / 100, e / np.percentile(e, 95), 0, 0), 0, 1)]
        if k in SAY: tips[k] = [round(off + t - T0[k], 2) for t in SAY[k]]
        print(k, f'{L:.2f}>{dur[k]:.2f}', end=' | ')
    json.dump({'meta': meta}, open('voice.json', 'w'))
    open('../images_views/2d/voice.js', 'w').write('// made by video_views/clean.py: shot lengths from the recorded voice, mouth opening per frame (30 fps), list rows on their words\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const TIPS = ' + json.dumps(tips) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
