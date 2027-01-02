# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = {'1a': 0, '1b': 5.2, '1c': 8.7, '1d': 12.45, '1e': 14.55, '1f': 16.1, '2a': 20.72, '2b': q(23.75, 24.12), '2c': q(27.3, 28.0), '2d': q(29.6, 30.5), '2e': 35.85, '2f': 38.75, '2g': 41.1, '2h': 46.13, '2i': 50.45, '2j': 55.7, '2k': 61.25,
     '3a': 63.55, '3b': 69.0, '3c': 72.35, '3d': 76.15, '3e': 79.55, '3f': 83.2, '3g': 88.62, '3h': 91.75, '3i': 94.6, '3j': 99.05, '4a': 102.9, '4b': 106.65, '4c': 110.1, '4d': 114.45, '4e': 119.03, '4f': 123.4, '4g': 127.55, '4h': 130.55, '4i': 132.82, '4j': 135.35,
     '5a': 136.95, '5b': 141.1, '5c': 145.95, '5d': 151.8, '5e': 156.9, '5f': 162.95, '5g': 165.5, '5h': 167.72, '5i': 172.55, '5j': 174.35, '5k': 178.98, '5l': 186.1, '5m': 189.3, '5n': 193.65, '6a': 198.95, '6b': 202.85, '6c': 206.0, '6d': 210.3, '6e': q(213.6, 214.4), '6f': 216.68, '6g': 219.35, '6h': 221.75, '6i': 224.25, '6j': 229.1}
CUT = {'5h': 172.0}   # a stray click after the line
assert list(A) == ids, (len(A), len(ids)); end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR])); end.update(CUT)
OFF = {'1a': .9, '1d': .5, '1e': .55, '1f': 1.5, '2a': .8, '2d': .5, '2g': .5, '2i': .7, '2j': .6, '2k': .6, '3a': .7, '3c': .5, '3d': .6, '3e': .4, '3f': .8, '3g': .8, '3h': .5, '3i': .7, '3j': .6, '4a': .6, '4b': .4, '4c': .7, '4e': .6, '4g': .6, '4h': .3, '4j': .5,
       '5a': 1.0, '5b': .5, '5c': .8, '5d': .6, '5e': .5, '5f': .7, '5g': .3, '5h': .6, '5i': .7, '5k': .7, '5l': .7, '5m': .7, '5n': .7, '6a': .9, '6b': 1.0, '6c': .7, '6d': .6, '6e': .3, '6f': .5, '6g': .5, '6h': .25, '6j': .8}
TAIL = {'1a': .5, '1c': .7, '1d': 1.0, '1e': .5, '1f': 1.0, '2a': .5, '2d': .8, '2f': .6, '2g': .7, '2h': .7, '2i': .6, '2j': .8, '2k': 1.2, '3a': .8, '3b': .6, '3c': 1.0, '3d': .9, '3e': .8, '3f': 1.2, '3g': 1.2, '3h': .6, '3i': .7, '3j': 1.0, '4a': .6, '4b': .9, '4c': .9, '4d': .8, '4e': .6, '4g': 1.0, '4h': .35, '4i': .15, '4j': 1.2,
        '5a': .8, '5b': .9, '5c': .9, '5d': 1.0, '5e': .8, '5f': .8, '5g': .7, '5h': .9, '5i': .9, '5j': .8, '5k': 1.3, '5l': 1.2, '5m': .8, '5n': 1.0, '6a': .9, '6b': .6, '6c': .7, '6d': .9, '6e': .5, '6f': .7, '6g': 1.3, '6h': .3, '6i': .6, '6j': 1.6}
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
open('../images_pagasa_ep4/2d/voice.js', 'w').write('// made by video_pagasa_ep4/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
