# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = {'1a': 0, '1b': 4.75, '1c': 7.95, '1d': 10.75, '1e': 12.05, '1f': 15.4, '2a': 19.9, '2b': q(23.6, 24.3), '2c': 27.4, '2d': q(31.3, 31.95), '2e': 36.15, '2f': 40.4, '2g': 43.55, '2h': 48.4, '2i': q(52.7, 53.35), '2j': q(55.4, 55.95),
     '3a': 61.25, '3b': 63.65, '3c': q(65.8, 66.45), '3d': q(70.3, 70.8), '3e': q(73.6, 74.6), '3f': 77.0, '3g': q(80.6, 81.3), '3h': q(83.4, 84.1), '4a': 87.35, '4b': q(91.2, 91.7), '4c': q(93.7, 94.5), '4d': 96.7, '4e': 98.2, '4f': q(98.8, 99.35), '4g': 102.5, '4h': 106.1, '4i': 110.3, '4j': q(111.15, 111.55),
     '5a': 115.4, '5b': 117.3, '5c': 119.35, '5d': 123.05, '5e': 128.05, '5f': q(131.2, 131.8), '5g': q(133.7, 134.3), '5h': 137.15, '5i': 140.0, '6a': 144.6, '6b': 146.2, '6c': q(151.5, 152.05), '6d': 153.5, '6e': q(158.1, 158.6), '6f': 163.95,
     '7a': q(164.7, 165.3), '7b': q(167.4, 168.0), '7c': 170.65, '7d': q(174.4, 174.95), '7e': q(178.3, 179.0), '7f': 183.1, '7g': 188.8, '7h': 193.85, '7i': 194.9}
CUT = {}
assert list(A) == ids, (len(A), len(ids)); end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR])); end.update(CUT)
OFF = {'1a': 1.0, '1b': .4, '1c': .4, '1d': .7, '1e': .5, '1f': .7, '2a': .6, '2b': .4, '2c': .7, '2g': .5, '2h': .5, '2i': .5, '2j': .7, '3a': .8, '3b': .4, '3d': .5, '3e': .4, '3f': .6, '3g': .35, '4a': .7, '4b': .25, '4c': .7, '4d': .5, '4e': .3, '4f': .6, '4g': .7, '4h': .8, '4i': .5, '4j': .6,
       '5a': .8, '5b': 1.0, '5c': .5, '5d': .9, '5e': .4, '5f': .2, '5g': .9, '5h': .7, '5i': .7, '6a': .8, '6b': .5, '6c': .5, '6d': .6, '6e': .9, '6f': 1.6, '7a': .4, '7b': .9, '7c': .5, '7d': .4, '7e': .9, '7f': .6, '7g': .8, '7h': .5, '7i': .7}
TAIL = {'1a': .6, '1b': .5, '1c': .6, '1d': .9, '1e': .7, '1f': 1.1, '2c': .7, '2f': .7, '2g': 1.0, '2h': .5, '2i': .8, '2j': 1.1, '3a': .7, '3b': .6, '3e': .7, '3f': .9, '3g': .5, '3h': .8, '4a': .5, '4b': .7, '4c': .8, '4d': .5, '4e': .6, '4f': .9, '4g': .8, '4h': 1.0, '4i': .9, '4j': 1.0,
        '5a': .6, '5b': .9, '5c': .8, '5d': .8, '5e': .4, '5f': .7, '5g': 1.4, '5h': .9, '5i': 1.6, '6a': .5, '6b': .8, '6c': .7, '6d': 1.0, '6e': .7, '6f': 1.4, '7a': .5, '7b': 1.2, '7c': .3, '7d': .9, '7e': .7, '7f': 1.1, '7g': .9, '7h': 1.2, '7i': 1.5}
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
open('../images_pagasa_ep5/2d/voice.js', 'w').write('// made by video_pagasa_ep5/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
