# Cut the owner's ElevenLabs take into one wav per shot, retime the shots to it, and write the mouth data.
# The owner asked for the voice to stay as recorded: NO pitch, formant, speed or EQ change. Only cuts, short fades and volume.
import json, re, subprocess, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 4):i + 5].mean()) / 100   # quietest spot in a window
B = {'a3': (0, 2.2), 'a4': (2.2, 4.35), 'a6': (4.45, q(6.6, 7.05)), 'a7': (q(6.6, 7.05), 11.13), 'a9': (11.13, 13.5), 'c1': (13.6, 17.3), 'c2': (17.4, 20.8), 'c3': (20.8, 22.75), 'c4': (22.75, 23.9),
     'c5': (24, 26.08), 'c6': (26.08, 27.7), 'd1': (27.75, 29.88), 'd2': (29.95, 31.55), 'd3': (31.55, 33.3), 'd4': (33.3, 35), 'd5': (35, 36.5), 'e1': (36.5, q(37.3, 38.15)), 'e2': (q(37.3, 38.15), 39.45),
     'e3': (39.45, 42.95), 'e4': (42.95, q(46.4, 46.7)), 'e5': (q(46.4, 46.7), q(47.6, 48.4)), 'e6': (q(47.6, 48.4), q(50.4, 50.85)), 'e7': (q(50.4, 50.85), q(53.5, 53.95)), 'e8': (q(53.5, 53.95), q(56.25, 56.7)),
     'e9': (q(56.25, 56.7), q(57.2, 57.75)), 'e10': (q(57.2, 57.75), q(59.4, 60.0)), 'e11': (q(59.4, 60.0), q(61.2, 61.9)), 'e12': (q(61.2, 61.9), q(62.8, 63.5)), 'f3': (q(62.8, 63.5), 64.66), 'f5': (64.66, 66.42),
     'f8': (66.42, 68.75), 'f9': (68.75, 70.35), 'f11': (70.4, 72.3), 'f12': (72.3, 74.8), 'f13': (74.8, q(76.6, 77.3)), 'f14': (q(76.6, 77.3), 78.6), 'g2': (78.6, 83.75), 'h3': (83.75, 85.05)}
OFF = {'a4': .12, 'a7': .4, 'a9': .5, 'c1': 1.0, 'e12': .5, 'f3': .12, 'f5': .15, 'f8': .1, 'f9': .1, 'g2': 1.1, 'h3': .5, 'f14': .35}; KEEP = {'c1', 'g2', 'a7'}; TAIL = {'e12': 1.4, 'h3': 1.3, 'a9': 1.2, 'f14': .9, 'e7': 1.0, 'f9': .8}
os.makedirs('audio', exist_ok=True); dur, meta, mouth = {}, {}, {}; old = {s['id']: s['dur'] for s in json.load(open('timeline_silent.json'))['shots']}
for k, (a, b) in B.items():
    i, j = int(a * 100), int(b * 100); on = np.where(E[i:j] > .0045)[0]; i, j = max(i, i + on[0] - 4), min(j, i + on[-1] + 10)
    y = x[i * h:j * h].copy(); e = E[i:j]; act = e > .006; lv = 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
    y *= 10 ** (np.clip(.6 * (-19 - lv), -6, 7) / 20); y *= min(1, .9 / np.abs(y).max()); n = int(.02 * SR); y[:n] *= np.linspace(0, 1, n); y[-n * 2:] *= np.linspace(1, 0, n * 2)
    off = OFF.get(k, .2); L = len(y) / SR; wf.write(f'audio/{k}.wav', SR, (np.concatenate([np.zeros(int(off * SR)), y]) * 32767).astype(np.int16))
    d = old[k] if k in KEEP else np.clip(old[k], off + L + .3, off + L + TAIL.get(k, .7)); dur[k] = np.ceil(d * 30) / 30
    c = np.cumsum(act) / act.sum(); meta[k] = {'off': off, 'len': round(L, 3), 'act': [round(float(v), 3) for v in c]}
    lvl = np.clip(np.interp(np.arange(0, dur[k], 1 / 30), off + np.arange(len(e)) / 100, e / np.percentile(e, 95), 0, 0), 0, 1); mouth[k] = [round(float(v), 2) for v in lvl]
    print(k, f'{i/100:.2f}-{j/100:.2f} len {L:.2f} rms {lv:.0f} shot {old[k]} -> {dur[k]:.2f}')
json.dump({'dur': {k: round(float(v), 4) for k, v in dur.items()}, 'meta': meta}, open('voice.json', 'w'))
open('../images_pagasa/2d/voice.js', 'w').write('// made by video_pagasa/clean.py: shot lengths from the recorded voice, and mouth opening per frame (30 fps)\nexport const DUR = ' + json.dumps({k: round(float(v), 4) for k, v in dur.items()}) + ';\nexport const VOICE = ' + json.dumps(mouth) + ';\n')
