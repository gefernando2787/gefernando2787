# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voices stay as recorded (only cuts, short fades and volume), except the three lines in male.py: the husband came out as a woman there and the owner asked to fix it.
import os, scipy.io.wavfile as wf
from cuts import *; from male import male, LINES
OFF = {'1a': .6, '1b': .3, '1c': .45, '1d': .5, '2a': .55, '2b': .5, '2c': .5, '2d': 1.1, '2e': .5, '2f': .6, '2g': 1.0, '2h': .6, '2i': .4, '2j': .5, '3a': 1.0, '3b': .9, '3c': .35, '3d': .6, '3e': .5, '3f': .4, '3g': .6, '3h': .5, '3i': .5, '3j': .6, '3k': .6,
       '4a': .4, '4b': .6, '4c': 1.1, '4d': .6, '4e': .8, '4f': .8, '4g': .6, '4h': .6, '5a': 1.0, '5b': .4, '5c': .8, '5d': .5, '5e': .6, '5f': .6, '5g': .7, '5h': .5, '5i': .5, '5j': .6, '5k': .6, '6a': .6, '6b': .9, '6c': .5, '6d': .6, '6e': .7, '6f': .7, '6g': .8, '6h': 1.0}
TAIL = {'1a': .45, '1b': .7, '1c': .25, '1d': 1.0, '2a': .5, '2b': .6, '2c': .6, '2d': .9, '2e': .7, '2f': .8, '2g': 1.0, '2h': .9, '2i': .9, '2j': .8, '3a': .8, '3b': .9, '3c': .6, '3d': .5, '3e': .7, '3f': .7, '3g': .8, '3h': .5, '3i': .9, '3j': 1.2, '3k': .8,
        '4a': .5, '4b': 1.0, '4c': 1.1, '4d': .9, '4e': 1.5, '4f': .7, '4g': 1.1, '4h': .8, '5a': .8, '5b': .7, '5c': .8, '5d': .9, '5e': 1.2, '5f': 1.0, '5g': .5, '5h': .6, '5i': .7, '5j': .8, '5k': 1.0, '6a': .8, '6b': 1.1, '6c': .6, '6d': .7, '6e': 1.0, '6f': 1.0, '6g': 1.6, '6h': 1.6}
os.makedirs('audio', exist_ok=True); dur, meta, mouth = {}, {}, {}
for k in ids:
    i, j = span(k); y = x[i * h:j * h].copy()
    if k in LINES: y, m = male(y, *LINES[k]); print('MALE', k, round(m), '->', LINES[k][0], end=' ')
    e = E[i:j]; act = e > .006; lv = 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
    y *= 10 ** (np.clip(.8 * (-19 - lv), -6, 10) / 20); y *= min(1, .9 / np.abs(y).max()); n = int(.02 * SR); y[:n] *= np.linspace(0, 1, n); y[-n * 2:] *= np.linspace(1, 0, n * 2)
    off = OFF[k]; L = len(y) / SR; wf.write(f'audio/{k}.wav', SR, (np.concatenate([np.zeros(int(off * SR)), y]) * 32767).astype(np.int16))
    dur[k] = np.ceil((off + L + TAIL[k]) * 30) / 30
    c = np.cumsum(act) / act.sum(); meta[k] = {'off': off, 'len': round(L, 3), 't0': i / 100, 'act': [round(float(v), 3) for v in c]}
    lvl = np.clip(np.interp(np.arange(0, dur[k], 1 / 30), off + np.arange(len(e)) / 100, e / np.percentile(e, 95), 0, 0), 0, 1); mouth[k] = [round(float(v), 2) for v in lvl]
    print(k, f'{i/100:.2f}-{j/100:.2f}>{dur[k]:.2f}', end=' | ')
json.dump({'meta': meta}, open('voice.json', 'w'))
open('../images_pagasa_ep8/2d/voice.js', 'w').write('// made by video_pagasa_ep8/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
