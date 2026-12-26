# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The voices stay as recorded (only cuts, short fades and volume), except the six lines in male.py: Lolo Ising came out as a woman there and the owner asked to fix it.
import os, scipy.io.wavfile as wf
from cuts import *; from male import male, LINES
OFF = {'1a': 0.7, '1b': 0.35, '1c': 0.45, '1d': 0.45, '1e': 0.5, '1f': 0.6, '2a': 0.6, '2b': 0.45, '2c': 0.5, '2d': 0.6, '2e': 0.5, '2f': 0.7, '2g': 0.7, '2h': 0.6, '3a': 0.9, '3b': 0.8, '3c': 0.6, '3d': 0.6, '3e': 0.9, '4a': 0.8, '4b': 0.7, '4c': 0.35, '4d': 0.7, '4e': 0.6, '4f': 0.7, '4g': 0.7, '5a': 0.6, '5b': 0.7, '5c': 0.5, '5d': 0.4, '5e': 0.6, '5f': 0.7, '5g': 0.6, '5h': 0.7, '5i': 0.75, '5j': 0.7, '6a': 0.8, '6b': 0.45, '6c': 0.6, '6d': 0.6, '6e': 0.35, '6f': 0.3, '6g': 0.6, '6h': 0.4, '6i': 0.7, '7a': 1.0, '7b': 0.5, '7c': 0.9, '7d': 0.7, '7e': 0.9, '7f': 0.6, '7g': 1.2, '7h': 0.7}
TAIL = {'1a': 0.7, '1b': 0.5, '1c': 0.5, '1d': 0.8, '1e': 0.8, '1f': 1.2, '2a': 0.7, '2b': 0.6, '2c': 0.6, '2d': 0.8, '2e': 0.7, '2f': 0.9, '2g': 1.0, '2h': 1.1, '3a': 0.9, '3b': 0.7, '3c': 0.9, '3d': 0.9, '3e': 1.0, '4a': 0.5, '4b': 0.9, '4c': 0.8, '4d': 0.8, '4e': 0.8, '4f': 0.6, '4g': 1.0, '5a': 0.9, '5b': 0.9, '5c': 0.5, '5d': 0.6, '5e': 0.9, '5f': 0.8, '5g': 0.7, '5h': 0.5, '5i': 1.0, '5j': 1.2, '6a': 0.9, '6b': 0.5, '6c': 0.9, '6d': 0.7, '6e': 0.6, '6f': 0.8, '6g': 1.0, '6h': 1.1, '6i': 1.3, '7a': 0.9, '7b': 0.9, '7c': 0.8, '7d': 0.5, '7e': 1.0, '7f': 0.8, '7g': 1.0, '7h': 1.6}
GAP = {'2g': (49.78, 1.5)}   # a beat of silence inside a line, so the message can appear on screen: (second in the take, length)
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
open('../images_pagasa_ep9/2d/voice.js', 'w').write('// made by video_pagasa_ep9/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
