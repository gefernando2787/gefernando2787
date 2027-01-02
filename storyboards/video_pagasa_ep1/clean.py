# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
iha, bigyan = q(138.3, 139.1), q(154.3, 156.4); print('split', iha, bigyan)
# start of every spoken shot in the take, in order (the next start is the end)
A = dict(zip(ids, [0, 5.2, 9.7, 12.9, 15.5, 17.9, 19.8, 24.4, 28.45, 31.48, 35.47, 38.05, 41.15, 46.55, 50.4, 53.1, 54.78, 58.2, 62.1,
     66.3, 70.42, 73.95, 77.45, 80.6, 82.5, 85.26, 88.2, 92.2, 95.55, 97.85, 101.4, 104.75,
     107.9, 110.95, 115.36, 118.94, 121.42, 125.27, 130.63, 133.8, 135.43, iha, 141.66,
     144.7, 147.6, 152.37, bigyan, 157.41, 160.7, 164.6, 168.4, 170.27, 172.82, 176.68, 179.35, 182.2, 185.86,
     190.25, 194.0, 198.85, 201.73, 203.6, 206.88, 211.33, 213.8, 215.34, 218.85, 221.15, 222.85]))
assert len(A) == len(ids) == 69; end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
OFF = {'1a': 1.3, '1b': .5, '1e': .35, '1g': .4, '2a': .9, '2f': .4, '2l': .5, '3a': .6, '3c': .5, '3d': .5, '3i': .5, '3l': .4, '3m': .7, '4a': 1.1, '4c': .4, '4f': .6, '4g': .7, '4h': .3, '4k': .5, '5a': .6, '5b': .4, '5f': .8, '5h': .5, '5j': .35, '5k': .6, '5m': .7, '5n': .5,
       '6a': 1.1, '6b': .4, '6c': .4, '6d': .35, '6e': .7, '6f': .4, '6g': .35, '6h': .6, '6i': .3, '6j': .8, '6k': .5, '6l': .4}
TAIL = {'1a': .7, '1d': .7, '1e': .8, '1f': .8, '1g': 1.1, '2e': .8, '2f': .7, '2i': .9, '2k': .9, '2l': 1.0, '3b': .7, '3c': .9, '3d': 1.0, '3e': .8, '3l': .8, '3m': 1.6, '4a': .7, '4d': 1.0, '4e': 1.0, '4f': .9, '4g': 1.3, '4j': .8, '4k': 1.3,
        '5b': .8, '5d': .8, '5e': .8, '5h': .9, '5j': 1.0, '5k': 1.2, '5l': .9, '5m': .9, '5n': 1.4, '6a': .8, '6b': .9, '6d': .9, '6e': .7, '6g': 1.1, '6h': .7, '6j': 1.1, '6k': 1.0, '6l': 1.5}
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
open('../images_pagasa_ep1/2d/voice.js', 'w').write('// made by video_pagasa_ep1/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
