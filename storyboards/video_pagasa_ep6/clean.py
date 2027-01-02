# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = {'1a': 0, '1b': q(3.4, 4.0), '1c': q(5.5, 6.3), '1d': 10.3, '1e': q(11.9, 12.4), '1f': 14.5, '2a': 20.0, '2b': 24.07, '2c': 25.2, '2d': q(26.8, 27.25), '2e': 27.85, '2f': 32.7, '2g': 35.4,
     '3a': 39.15, '3b': q(42.0, 42.5), '3c': q(45.6, 46.05), '3d': 49.2, '3e': 52.75, '3f': q(54.9, 55.35), '3g': 58.87, '3h': q(62.8, 63.15), '4a': q(66.1, 66.5), '4b': 71.25, '4c': 72.14, '4d': 73.5, '4e': q(76.6, 77.05), '4f': q(80.0, 80.5), '4g': 83.65, '4h': 86.3,
     '5a': 91.15, '5b': 94.18, '5c': 97.55, '5d': 101.35, '5e': q(105.35, 105.85), '5f': q(106.75, 107.15), '5g': q(108.7, 109.25), '5h': q(111.8, 112.3), '5i': q(112.7, 113.4), '5j': 116.97, '5k': 120.0, '5l': 123.6,
     '6a': 127.6, '6b': 129.48, '6c': q(130.7, 131.1), '6d': q(133.7, 134.1), '6e': q(136.3, 136.85), '6f': q(137.95, 138.65), '6g': q(143.3, 143.85), '6h': q(148.6, 149.2), '6i': q(152.1, 152.65), '7a': q(154.85, 155.45), '7b': 159.3, '7c': 161.75, '7d': 164.0, '7e': q(166.9, 167.65), '7f': 171.6, '7g': 175.0, '7h': 178.2}
CUT = {}
assert list(A) == ids, (len(A), len(ids)); end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR])); end.update(CUT)
OFF = {'1a': .9, '1b': .25, '1c': .4, '1d': .3, '1f': .6, '2a': .8, '2b': .5, '2c': .6, '2d': .4, '2e': .6, '2f': .5, '2g': .5, '3a': .7, '3c': .4, '3d': .5, '3e': .6, '3f': .6, '3g': .6, '3h': .5, '4a': .7, '4b': .8, '4c': .5, '4d': .5, '4e': .6, '4f': .6, '4g': .7, '4h': .6,
       '5a': .8, '5b': .7, '5c': .5, '5d': .3, '5e': .25, '5f': .2, '5g': .4, '5h': .25, '5i': .8, '5j': .4, '5k': .9, '5l': 1.1, '6a': .7, '6b': .7, '6c': .5, '6d': .3, '6e': .3, '6f': .6, '6g': .6, '6h': .6, '6i': .7, '7a': .7, '7b': .6, '7c': .9, '7d': .4, '7e': .6, '7f': .8, '7g': .6, '7h': .8}
TAIL = {'1a': .4, '1b': .5, '1f': .9, '2b': .6, '2c': .7, '2d': .9, '2e': .7, '2g': 1.0, '3c': .8, '3e': .7, '3f': 1.0, '3g': .8, '3h': .8, '4a': .6, '4b': .8, '4c': .8, '4d': .8, '4e': .7, '4f': 1.1, '4g': .8, '4h': 1.0, '5a': .6, '5b': .8, '5c': 1.5, '5e': .4, '5h': .7, '5i': .9, '5j': .8, '5k': 2.9, '5l': 1.3,
        '6a': .7, '6b': 1.0, '6d': .6, '6e': .7, '6f': 1.0, '6g': .8, '6h': 1.0, '6i': 1.3, '7a': .7, '7b': .8, '7c': 1.0, '7d': .9, '7e': .9, '7f': .8, '7g': .8, '7h': 1.6}
os.makedirs('audio', exist_ok=True); dur, meta, mouth = {}, {}, {}
for k in ids:
    i, j = int(A[k] * 100), int(end[k] * 100); on = np.where(E[i:j] > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 10)
    y = x[i * h:j * h].copy(); e = E[i:j]; act = e > .006; lv = 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
    y *= 10 ** (np.clip(.8 * (-19 - lv), -6, 10) / 20); y *= min(1, .9 / np.abs(y).max()); n = int(.02 * SR); y[:n] *= np.linspace(0, 1, n); y[-n * 2:] *= np.linspace(1, 0, n * 2)
    off = OFF.get(k, .2); L = len(y) / SR; wf.write(f'audio/{k}.wav', SR, (np.concatenate([np.zeros(int(off * SR)), y]) * 32767).astype(np.int16))
    dur[k] = np.ceil((off + L + TAIL.get(k, .45)) * 30) / 30
    c = np.cumsum(act) / act.sum(); meta[k] = {'off': off, 'len': round(L, 3), 'act': [round(float(v), 3) for v in c]}
    lvl = np.clip(np.interp(np.arange(0, dur[k], 1 / 30), off + np.arange(len(e)) / 100, e / np.percentile(e, 95), 0, 0), 0, 1); mouth[k] = [round(float(v), 2) for v in lvl]
    print(k, f'{i/100:.2f}-{j/100:.2f} len {L:.2f} rms {lv:.0f} -> {dur[k]:.2f}', end=' | ')
json.dump({'meta': meta}, open('voice.json', 'w'))
open('../images_pagasa_ep6/2d/voice.js', 'w').write('// made by video_pagasa_ep6/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
