# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voice stays as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100   # quietest spot in a window
tl = json.load(open('timeline_silent.json'))['shots']; ids = [s['id'] for s in tl if s['ln']]
# start of every spoken shot in the take, in order (the next start is the end)
A = dict(zip(ids, [0, 4.2, 7.3, 8.4, 11.3, 15.54, 18.7, 22.25, 26.1, 29.75, 33.08, 35.4, 38.12, 41.05, 45.0, 50.8, 55.02, 56.7, 59.08, 62.25, 64.55, 66.55, 70.55,
     74.97, 79.0, 81.65, 85.52, 88.72, 93.4, 97.67, 102.08, 106.08, 108.75, 113.02, 114.85, 119.65, 123.3, 127.64, 133.08, 136.2, 140.23, 143.5, 148.6, 152.3,
     157.0, 160.65, 165.5, 166.88, 170.42, 174.65, 176.1, 179.38, 185.65, 189.0, 193.37, 194.4, 197.65, 201.2, 204.4, 208.1, 211.6, 216.82, 219.45]))
assert len(A) == len(ids) == 63; end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
OFF = {'1a': 1.3, '1b': .3, '1d': .5, '1e': .9, '1f': .6, '1g': .6, '1h': .4, '2a': 1.0, '2c': .35, '2f': .4, '2g': .5, '2h': .7, '2j': .6, '2m': .8, '2n': .3, '2o': .8, '3a': .7, '3b': .9, '3c': .8, '3d': .5, '3e': .7, '3f': .5, '3g': .7, '3h': .4, '3i': .8, '3j': 1.0,
       '4a': .5, '4b': .5, '4c': .5, '4e': .8, '4f': .5, '4g': .6, '4h': .7, '4i': .6, '4j': .4, '4k': .6, '5a': .7, '5b': .6, '5d': .4, '5e': .5, '5f': .5, '5g': .4, '5h': .8, '5i': .6, '5j': .5, '5k': .55, '5l': .5, '6a': .9, '6b': .6, '6c': .5, '6d': .5, '6e': .5, '6f': .7, '6g': .6}
TAIL = {'1a': .5, '1d': .7, '1e': .6, '1f': .9, '1g': .9, '1h': 1.3, '2a': .7, '2c': .6, '2e': .7, '2f': .7, '2g': .8, '2i': .8, '2j': 1.1, '2k': .9, '2l': .7, '2m': 1.0, '2o': 1.1, '3a': .9, '3b': .7, '3c': .9, '3d': .9, '3e': 1.0, '3f': .8, '3g': 1.2, '3h': .9, '3i': 1.2, '3j': 1.4,
        '4b': 1.1, '4c': .9, '4d': .8, '4e': .9, '4f': 1.1, '4h': .9, '4i': .9, '4j': 1.1, '4k': 1.4, '5b': .7, '5c': .6, '5e': 1.0, '5f': .7, '5g': 1.0, '5h': 1.1, '5i': .9, '5j': .12, '5k': .6, '5l': .8, '6a': .8, '6b': .9, '6c': .8, '6d': 1.0, '6e': 1.0, '6f': 1.0, '6g': 1.4}
OFF = {k: round(v * .9, 2) for k, v in OFF.items()}; TAIL = {k: round(v * .88, 2) if k != '5j' else v for k, v in TAIL.items()}   # no dead air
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
open('../images_pagasa_ep2/2d/voice.js', 'w').write('// made by video_pagasa_ep2/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
