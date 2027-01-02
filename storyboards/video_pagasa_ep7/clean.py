# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = {'1a': 0, '1b': 6.4, '1c': q(8.6, 9.1), '1d': q(12.3, 12.85), '1e': 14.78, '1f': 17.87, '1g': 22.68, '1h': q(25.4, 26.15), '2a': 28.51, '2b': q(34.4, 34.9), '2c': 38.73, '2d': q(41.7, 42.2), '2e': q(43.9, 44.5), '2f': 48.18,
     '3a': 53.22, '3b': q(57.2, 57.7), '3c': q(59.4, 59.85), '3d': q(61.0, 61.5), '3e': q(65.9, 66.2), '4a': q(67.6, 68.05), '4b': q(71.0, 71.3), '4c': q(72.2, 72.8), '4d': q(74.4, 75.15), '4e': q(80.4, 80.75), '4f': q(82.25, 82.6), '4g': q(83.7, 84.1), '4h': 87.22, '4i': 88.68, '4j': q(91.0, 91.65), '4k': 94.43,
     '5a': 97.7, '5b': 101.81, '5c': 103.72, '5d': 110.14, '5e': q(114.9, 115.4), '5f': q(121.0, 121.4), '5g': q(125.8, 126.35), '5h': q(132.1, 132.85), '5i': q(134.7, 135.4), '6a': q(138.1, 138.8), '6b': q(142.4, 143.0), '6c': q(147.6, 148.0), '6d': q(151.5, 152.2), '6e': q(154.7, 155.2), '6f': q(158.1, 159.2), '6g': q(162.0, 162.65),
     '7a': 166.06, '7b': q(168.7, 169.05), '7c': q(171.7, 172.3), '7d': 175.7, '7e': 179.6, '7f': 183.25, '7g': q(185.5, 186.3), '7h': 191.13, '7i': 194.09, '7j': 195.15}
CUT = {}
assert list(A) == ids, [k for k in ids if k not in A]; end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR])); end.update(CUT)
OFF = {'1a': 1.0, '1b': .25, '1c': .5, '1d': .4, '1e': .7, '1f': .7, '1g': .25, '1h': .8, '2a': .6, '2b': .4, '2c': 1.0, '2d': .5, '2e': .7, '2f': .7, '3a': .8, '3b': .25, '3c': .5, '3d': .5, '3e': .4, '4a': .9, '4b': .4, '4c': .35, '4d': .4, '4e': .3, '4f': .35, '4g': .5, '4h': .9, '4i': .6, '4j': .7, '4k': .5,
       '5a': .8, '5b': .9, '5c': .6, '5d': .6, '5e': .6, '5f': .6, '5g': .8, '5h': .6, '5i': .9, '6a': .7, '6b': .5, '6c': 1.3, '6d': .6, '6e': .6, '6f': .3, '6g': .7, '7a': .7, '7b': .5, '7c': .4, '7d': .7, '7e': .5, '7f': .9, '7g': .8, '7h': .8, '7i': .6, '7j': .8}
TAIL = {'1a': .5, '1c': .6, '1d': .7, '1e': 1.1, '1f': .5, '1h': 1.2, '2b': .7, '2d': .9, '2e': .8, '2f': .8, '3c': .9, '3d': .7, '3e': .7, '4a': .7, '4b': .5, '4c': .7, '4d': .6, '4f': .7, '4g': 1.2, '4h': .8, '4i': .8, '4j': 1.0, '4k': 1.1, '5a': .6, '5c': 1.3, '5d': .7, '5e': .8, '5f': .9, '5g': 1.0, '5h': 1.0, '5i': .9, '6a': .6, '6b': .8, '6c': .6, '6d': .7, '6e': .4, '6f': .8, '6g': 1.0,
        '7a': .8, '7b': .7, '7c': .8, '7d': .7, '7e': .6, '7f': 1.6, '7g': .7, '7h': .9, '7i': 1.1, '7j': 1.7}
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
open('../images_pagasa_ep7/2d/voice.js', 'w').write('// made by video_pagasa_ep7/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
