# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = dict(zip(ids, [0, 4.3, 6.8, 7.68, 9.98, 13.1, 15.95, 18.55, 20.64, 23.72, q(28.35, 28.85), 32.08, 35.1, 38.57, 45.64, 48.4, 50.7,
     54.7, 59.58, 62.73, 65.4, 70.27, 72.9, 80.38, 84.63, 87.57, 91.78, 94.55, 97.37, 101.3, 105.8, 110.5, 116.75, 120.25, 124.3, 128.75, 131.1, 133.2, 137.5, 140.47, 143.7, 148.5,
     153.7, 155.3, 157.6, 159.55, 162.45, 165.2, 167.67, 173.05, 176.5, 179.8, 184.42, 189.07, 193.27, 196.08, 201.95, 204.55]))
assert len(A) == len(ids) == 58; end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
OFF = {'1a': 1.3, '1b': .35, '1c': .3, '1d': .5, '1e': .3, '1f': .6, '1g': .3, '1h': .9, '2a': 1.0, '2d': .7, '2e': .5, '2f': .7, '2g': .3, '2h': .7, '2i': .7, '3a': .8, '3b': .8, '3c': .5, '3d': 1.1, '3e': .5, '3f': .7, '3g': .6, '3h': .8, '3i': .8, '3j': .6, '3k': .8, '3l': .6, '3m': 1.0,
       '4a': .9, '4b': .9, '4c': .6, '4d': .5, '4e': .7, '4f': .5, '4g': .8, '4h': .8, '4i': .6, '4j': .7, '4k': .4, '4l': .9, '5a': .8, '5b': .5, '5c': 1.1, '5d': .9, '5e': .5, '5f': .7, '5g': .5, '5h': .7, '6a': .7, '6b': .7, '6c': .6, '6d': .5, '6e': .5, '6f': .7, '6g': .75, '6h': .6}
TAIL = {'1a': .5, '1c': .5, '1d': .6, '1f': 1.0, '1h': 1.3, '2a': .6, '2d': 1.0, '2f': 1.0, '2h': .9, '2i': 1.3, '3a': 1.0, '3b': .7, '3c': .8, '3d': 1.1, '3f': .9, '3g': .9, '3h': 1.0, '3i': .9, '3j': .9, '3k': 1.2, '3l': 1.0, '3m': 1.4,
        '4a': 1.0, '4b': 1.0, '4c': .8, '4d': 1.0, '4e': 1.3, '4f': .8, '4g': .9, '4h': .9, '4i': 1.1, '4j': .3, '4k': 1.2, '4l': 1.5, '5b': .7, '5c': 1.0, '5d': .7, '5e': .9, '5f': 1.2, '5g': 1.0, '5h': 1.4, '6a': .8, '6b': .9, '6c': 1.0, '6d': 1.5, '6e': .8, '6f': 1.2, '6g': .7, '6h': 1.5}
OFF = {k: round(v * 1.0, 2) for k, v in OFF.items()}; TAIL = {k: round(v * 1.0, 2) if k != '4j' else v for k, v in TAIL.items()}   # no dead air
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
open('../images_pagasa_ep3/2d/voice.js', 'w').write('// made by video_pagasa_ep3/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
