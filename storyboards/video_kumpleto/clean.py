# The ElevenLabs take (vo/raw.mp3) repeats and loops lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw1.mp3'), 'F': load('vo/raw2.mp3')}   # raw2.mp3 = the last line, generated separately
def rms(y): return np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))
SRC['F'] *= rms(SRC['R']) / rms(SRC['F'])                    # match loudness
def F(a, b): return ('F', a, b)
CLIPS = {  # shot: list of (start, end) in raw1.mp3 seconds (F(...) = raw2.mp3), or a number = silent shot length
 '1a': [(0.16, 2.66), (3.26, 4.48), (5.2, 7.5), (8.08, 8.78)],
 '1b': [(9.28, 10.3), (10.8, 11.58), (12.12, 13.96), (14.4, 16.26), (16.56, 18.66)],
 '2a': [(19.04, 21.76), (22.01, 23.9), (24.17, 25.64), (25.94, 28.98), (29.28, 31.67)],
 '2b': [(31.93, 34.46)], '2c': [(34.8, 38.46), (38.76, 40.72)], '2d': 3.0,
 '2e': [(41.04, 45.12), (45.48, 48.1), (48.44, 49.06)],
 '3a': [(49.4, 50.52), (50.82, 51.5)], '3b': [(51.62, 53.08), (53.34, 55.75), (56.06, 58.2)],
 '3c': [(58.82, 59.76), (60.2, 61.94)], '3d': [(62.28, 66.11)],
 '3e': [(66.45, 67.14), (67.54, 70.06), (70.36, 72.38), (72.68, 73.98)],
 '3f': [(74.6, 75.58), (76.04, 76.94), (77.24, 78.97)], '3g': [(79.27, 81.44), (81.78, 83.02), (83.32, 85.34)],
 '3h': [(85.76, 87.88), (88.3, 89.04), (89.4, 90.26)], '3i': [(91.94, 93.58)],
 '4a': [(94.46, 96.48), (96.82, 97.78), (98.2, 100.54)], '4b': [(100.84, 103.44), (103.76, 105.66)],
 '4c': [(106.04, 106.7), (107.0, 110.64), (110.94, 111.54), (111.84, 122.6), (122.9, 125.88), (126.18, 127.36)], '4d': 4.0,
 '4e': [(127.76, 130.76)], '4f': [(130.88, 134.39), (134.61, 137.06)],
 '4g': [(137.5, 139.42), (139.84, 140.48), (140.88, 143.0), (143.38, 143.92)],
 '5a': [(144.78, 146.04), (146.36, 149.64)], '5b': [(150.16, 151.13), (151.41, 152.06), (152.35, 154.5), F(0.22, 1.3), F(1.94, 3.3)],
}
LEAD, GAP_MAX, TAIL_PAD = .12, .4, .25           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .6, '1b': .6, '2c': .3, '2e': .4, '3b': .3, '3c': .4, '3f': .6, '3h': 1.2, '3i': 1.5, '4a': .4, '4b': .5, '4c': .8, '4f': .3, '4g': .6, '5a': .5}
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
    if sid == '5b': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw1.mp3 + vo/raw2.mp3 (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
