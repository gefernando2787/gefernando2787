# Cuts the ElevenLabs take (vo/raw.mp3) into lines, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3')}
def F(a, b): return ('F', a, b)
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds, or a number = silent shot length
 '1a': [(0.2, 1.7), (2.72, 5.38)], '1b': [(6.5, 8.14)],
 '2a': [(8.88, 10.74), (11.02, 12.44), (12.7, 14.42), (14.74, 16.58)], '2b': [(16.88, 18.02), (18.5, 21.1)],
 '2c': [(21.64, 22.44), (23.08, 24.46)], '2d': [(24.64, 25.68), (25.96, 27.58), (27.94, 31.9)],
 '2e': [(32.28, 33.9), (34.36, 34.94)], '2f': [(35.62, 38.06), (38.46, 39.46)],
 '3a': [(39.96, 41.3), (41.72, 43.1), (43.74, 45.46), (45.92, 48.26)], '3b': [(48.6, 51.16)],
 '3c': [(51.46, 52.36), (53.24, 55.3)], '3d': [(55.9, 56.98), (57.62, 58.8), (59.36, 60.46)],
 '3e': [(61.14, 61.76), (62.08, 62.84), (63.24, 64.5), (65.14, 66.66)],
 '3f': [(67.12, 68.28), (68.76, 70.46), (71.12, 71.96), (73.52, 74.18)],
 '4a': [(75.9, 76.72), (77.22, 78.78), (79.26, 80.48)], '4b': [(80.98, 82.64), (83.04, 83.86)],
 '4c': [(84.34, 86.48), (87.12, 87.74)], '4d': [(88.28, 89.48), (89.94, 90.58), (91.22, 92.32), (92.82, 93.78)],
 '5a': [(94.42, 95.08), (95.66, 96.68), (97.28, 99.6), (100.1, 101.36)], '5b': [(101.86, 102.74), (103.18, 103.96), (104.36, 105.1)],
 '5c': [(105.54, 106.12), (106.56, 107.86)], '5d': [(108.28, 110.98), (111.5, 112.3), (113.12, 113.66)],
 '5e': [(114.78, 116.24), (117.08, 118.2), (118.78, 119.68), (120.16, 122.82)], '5f': 4.5,
 '6a': [(123.48, 124.22), (124.54, 125.3), (125.88, 127.74), (128.32, 129.66), (130.14, 131.22), (131.84, 133.04)],
 '6b': [(133.84, 136.3), (136.94, 138.5), (139.08, 140.44)],
 '7a': [(141.42, 144.26), (144.88, 147.68), (148.26, 149.24), (149.8, 150.78)], '7b': [(151.34, 154.16), (154.64, 155.78)],
}
LEAD, GAP_MAX, TAIL_PAD = .12, .4, .25           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .4, '1b': .6, '2f': .4, '3b': .4, '3e': .3, '3f': .8, '4c': .4, '4d': .6, '5c': .4, '5d': .7, '5e': .5, '6a': .3, '6b': .5, '7a': .3}
TAIL = 3.0
fr = int(.02 * SR); E = {k: np.sqrt(np.convolve(v ** 2, np.ones(fr) / fr, 'same')) for k, v in SRC.items()}
def snap(t, e):
    a, b = max(0, int((t - .15) * SR)), min(len(e), int((t + .15) * SR)); return (a + int(np.argmin(e[a:b]))) / SR
def piece(c):
    k, a, b = c if len(c) == 3 else ('R', *c); x, e = SRC[k], E[k]
    a, b = snap(a - .05, e), snap(b + .05, e); y = x[int(a * SR):int(b * SR)].copy(); f = int(.01 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); return squeeze(y), a, b
def squeeze(y, keep=.32, longest=.5):   # shorten pauses inside a take (dead air) to `keep` seconds
    ee = np.sqrt(np.convolve(y ** 2, np.ones(fr) / fr, 'same')); quiet = ee < 10 ** (-42 / 20); out = []; i = 0; n = len(y)
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if (j - i) / SR > longest and i > 0 and j < n: out.append(y[i:i + int(keep / 2 * SR)]); out.append(y[j - int(keep / 2 * SR):j])
            else: out.append(y[i:j])
            i = j
        else:
            j = i
            while j < n and not quiet[j]: j += 1
            out.append(y[i:j]); i = j
    return np.concatenate(out)
os.makedirs('audio', exist_ok=True); shots = []; t = 0.0; full = []
for sid, c in CLIPS.items():
    lines = []
    if isinstance(c, (int, float)): seg = np.zeros(int(c * SR))
    else:
        parts = [np.zeros(int(LEAD * SR))]; prev = None; lines = []
        for cl in c:
            y, a2, b2 = piece(cl)
            if prev is not None: parts.append(np.zeros(int((min(GAP_MAX, max(.25, a2 - prev[1])) if prev[0] == len(cl) else .3) * SR)))
            lines.append(round(sum(map(len, parts)) / SR, 2)); parts.append(y); prev = (len(cl), b2)
        parts.append(np.zeros(int((TAIL_PAD + EXTRA.get(sid, 0)) * SR))); seg = np.concatenate(parts)
    if sid == '7b': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
