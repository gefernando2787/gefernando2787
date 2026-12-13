# Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3')}
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds, or a number = silent shot length
 '1a': [(0.06, 2.68), (3.38, 4.16), (4.54, 7.06)], '1b': [(7.74, 8.92), (9.40, 10.98)],
 '2a': [(11.38, 13.48), (13.80, 17.94)], '2b': [(18.38, 21.94)], '2c': [(22.24, 25.86)], '2d': [(26.16, 30.70)],
 '2e': [(31.04, 31.86), (32.20, 33.44), (33.78, 34.98)],
 '3a': [(35.62, 36.28), (36.60, 37.84)],
 '3b': [(38.24, 39.66), (40.02, 40.60), (40.98, 42.12), (42.48, 43.32), (43.64, 44.64), (44.94, 45.84), (46.26, 47.60), (47.98, 48.64), (49.06, 49.68)],
 '3c': [(50.16, 51.36), (51.88, 53.02)], '3d': [(54.76, 55.58)],
 '3e': [(56.08, 57.74), (58.12, 59.00), (59.40, 60.16), (60.48, 63.10), (63.48, 64.58)],
 '3f': [(65.06, 66.12), (66.44, 69.82)], '3g': [(70.12, 73.40), (73.86, 75.34)],
 '4a': [(75.74, 79.06), (79.38, 80.48)],
 '4b': [(80.96, 81.90), (82.30, 84.56), (84.86, 85.96), (86.32, 88.46), (88.86, 89.44)],
 '4c': [(89.80, 91.92), (92.26, 94.42)], '4d': 4.0, '5a': 3.5,
 '5b': [(94.84, 96.68), (97.06, 97.46), (97.86, 98.88), (99.22, 100.36), (100.70, 101.94)],
 '5c': [(102.40, 103.62), (104.04, 105.34), (105.70, 106.86), (107.20, 109.10)],
 '5d': [(109.54, 111.86), (112.10, 113.90), (114.26, 117.16), (117.56, 119.64), (120.00, 121.08)],
 '6a': [(121.52, 123.84), (124.24, 125.14), (125.46, 126.30), (126.60, 127.32), (127.68, 128.70)],
 '6b': [(128.94, 131.58), (131.82, 132.64), (132.98, 133.78)],
}
LEAD, GAP_MAX, TAIL_PAD = .12, .4, .25           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .6, '1b': .5, '2c': .5, '2e': .8, '3a': .3, '3b': .3, '3c': .8, '3d': 1.0, '3e': .5, '3g': .6, '4a': .5, '4b': .6, '4c': .5, '5b': .6, '5c': 1.0, '5d': .8, '6a': .4}
TAIL = 3.5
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
    if sid == '6b': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3 (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
