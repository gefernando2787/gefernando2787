# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voices stay as recorded (only cuts, short fades and volume), except the lines in male.py: men who came out as a woman there, and the owner asked to match every voice to its character.
import os, scipy.io.wavfile as wf
from cuts import *; from male import male, LINES
# seconds of air before and after each line; everything not listed uses the defaults (no dead air, but the heavy lines may breathe)
D0, D1 = .5, .75
OFF = {'1a': .8, '1b': .4, '1d': .4, '1e': .35, '1f': .7, '2a': .7, '2b': .9, '2h': .4, '2k': .6, '2l': .7, '2m': .7, '2q': .3, '2r': .8, '2s': .7, '3a': .8, '3e': .3, '3h': .8, '4i': .6, '4l': .3, '5a': .7, '5d': .7, '5g': .8, '5j': .6, '5k': .9, '6a': .8, '6b': .7, '6c': .7, '6d': .7, '6f': .7, '6g': .5, '7a': .8, '7b': .4, '7d': .6, '7f': .9, '7g': 1.3, '7h': .7, '8a': .7, '8l': .45, '8o': .7, '8p': .25, '8q': .3, '9b': .9, '9d': .9, '9f': .7, '9h': .8, '9l': .5, '9m': .7, '9n': .8, '9o': .7, '9p': 1.5}
TAIL = {'1a': .9, '1b': .6, '1c': 1.0, '1d': .6, '1e': .8, '1f': 1.1, '2b': 1.1, '2h': 1.1, '2k': 1.1, '2l': 1.1, '2m': .6, '2o': .5, '2p': .9, '2q': .6, '2s': 1.1, '3e': .8, '3g': 1.0, '3h': 1.2, '4h': 1.3, '4i': 1.1, '4m': 1.0, '5b': 1.0, '5c': .6, '5e': .9, '5f': 1.0, '5g': 1.1, '5i': 1.0, '5j': .9, '5k': 1.8, '6b': .9, '6c': 1.0, '6d': 1.2, '6e': 1.0, '6f': .9, '6g': 1.4, '7b': .6, '7c': .9, '7d': 1.0, '7f': .5, '7g': 1.8, '7h': 1.2, '7i': 1.5, '7j': 1.0, '8f': 1.3, '8h': .9, '8i': 1.3, '8k': .9, '8l': .5, '8m': .9, '8o': .9, '8r': 1.0, '8t': 1.0, '8u': 1.3, '9a': 1.0, '9b': 1.4, '9c': .9, '9d': 1.0, '9e': 1.1, '9h': 1.1, '9k': .9, '9l': .8, '9m': .8, '9n': .5, '9o': .9, '9p': 3.3}
OFF = {k: OFF.get(k, D0) for k in ids}; TAIL = {k: TAIL.get(k, D1) for k in ids}
GAP = {}
os.makedirs('audio', exist_ok=True); dur, meta, mouth = {}, {}, {}
for k in ids:
    i, j = span(k); y = x[i * h:j * h].copy()
    if k in LINES: y, m = male(y, *LINES[k]); print('MALE', k, round(m), '->', LINES[k][0], end=' ')
    e = E[i:j]
    if k in GAP: p, n = GAP[k]; p = int(p * 100) - i; n = int(n * 100); y = np.concatenate([y[:p * h], np.zeros(n * h), y[p * h:]]); e = np.concatenate([e[:p], np.zeros(n), e[p:]])
    act = e > .006; lv = 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
    y *= 10 ** (np.clip(.8 * (-19 - lv), -6, 10) / 20); y *= min(1, .9 / np.abs(y).max()); n = int(.02 * SR); y[:n] *= np.linspace(0, 1, n); y[-n * 2:] *= np.linspace(1, 0, n * 2)
    off = OFF[k]; L = len(y) / SR; wf.write(f'audio/{k}.wav', SR, (np.concatenate([np.zeros(int(off * SR)), y]) * 32767).astype(np.int16))
    dur[k] = np.ceil((off + L + TAIL[k]) * 30) / 30
    c = np.cumsum(act) / act.sum(); meta[k] = {'off': off, 'len': round(L, 3), 't0': i / 100, 'act': [round(float(v), 3) for v in c]}
    lvl = np.clip(np.interp(np.arange(0, dur[k], 1 / 30), off + np.arange(len(e)) / 100, e / np.percentile(e, 95), 0, 0), 0, 1); mouth[k] = [round(float(v), 2) for v in lvl]
    print(k, f'{i/100:.2f}-{j/100:.2f}>{dur[k]:.2f}', end=' | ')
json.dump({'meta': meta}, open('voice.json', 'w'))
open('../images_pagasa_ep10/2d/voice.js', 'w').write('// made by video_pagasa_ep10/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
