# Cuts the ElevenLabs take (vo/raw.mp3) into lines, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3')}
def F(a, b): return ('F', a, b)
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds, or a number = silent shot length
 '1a': [(0.2, 1.7), (2.1, 3.9)], '1b': [(4.8, 5.7), (6.2, 7.6)],
 '2a': [(8.2, 13.5)], '2b': [(13.8, 17.9)], '2c': [(18.3, 19.75), (20.1, 21.6)],
 '2d': [(22.3, 24.05), (24.4, 25.25), (25.7, 26.6), (27.0, 28.0)],
 '2e': [(28.4, 30.8), (31.2, 34.0), (34.3, 36.1)], '2f': [(36.7, 38.3), (38.8, 40.0), (40.6, 41.8)],
 '3a': [(42.2, 45.85), (46.4, 50.45)], '3b': [(50.8, 55.4), (55.7, 57.2), (57.4, 58.5)],
 '3c': [(58.9, 61.0), (61.5, 65.0)], '3d': [(65.4, 66.35), (66.8, 67.8)], '3e': [(68.3, 69.8)],
 '4a': [(70.4, 72.55), (72.95, 75.3)], '4b': [(75.6, 76.55), (76.75, 77.9)], '4c': [(78.3, 79.4)],
 '4d': [(79.85, 81.65), (81.95, 85.8)], '4e': [(86.4, 87.4), (87.8, 88.1), (88.3, 89.7)],
 '5a': [(90.2, 91.7)], '5b': [(92.2, 94.3), (94.6, 95.25), (95.8, 98.0)],
 '5c': [(98.5, 100.1), (100.45, 105.3)], '5d': [(105.6, 107.5), (108.15, 109.4), (110.35, 111.1)], '5e': 5.0,
 '6a': [(112.05, 113.1), (113.6, 117.8), (118.1, 120.2)], '6b': [(120.75, 123.7)],
 '6c': [(124.1, 127.95), (128.35, 129.9)], '7a': [(130.3, 132.8), (133.25, 136.8)], '7b': [(137.1, 140.85), (141.15, 144.0)],
}
LEAD, GAP_MAX, TAIL_PAD = .12, .4, .25           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .6, '1b': .8, '2c': .4, '2f': .4, '3a': .4, '3b': .5, '3c': .4, '3d': .5, '3e': 1.6, '4c': .4, '4d': .3, '4e': 1.2, '5a': .6, '5b': .4, '5c': .3, '5d': 1.5, '6a': .4, '6c': .5, '7a': .4}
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
    if sid == '7b': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
