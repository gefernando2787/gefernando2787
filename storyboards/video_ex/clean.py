# The ElevenLabs take (vo/raw.mp3) repeats and loops lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3'), 'F': load('vo/fix.mp3')}   # fix.mp3 = the lines ElevenLabs skipped or garbled in raw.mp3
def rms(y): return np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))
SRC['F'] *= rms(SRC['R']) / rms(SRC['F'])                    # match loudness
def F(a, b): return ('F', a, b)
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds, ('F', start, end) in fix.mp3, or a number = silent shot length
 '1a': [(0.24, 1.38)], '1b': [(44.74, 47.22)],
 '2a': [(6.12, 7.5), (7.94, 9.36), (9.84, 11.7), (12.22, 14.62)], '2b': [(15.0, 15.64), (48.72, 51.34)],
 '2c': [(51.74, 53.0), (53.5, 54.56)], '2d': [(54.98, 57.06)],
 '2e': [F(0.08, 1.64), F(2.24, 4.58)],
 '2f': [F(5.12, 8.04), F(8.62, 11.22), F(11.82, 12.76)],
 '3a': [F(13.24, 17.3), (57.56, 62.5)],
 '3b': [(36.64, 37.82), F(17.72, 19.42), F(19.9, 20.7), F(21.24, 21.9), F(22.36, 23.78)],
 '3c': [F(24.32, 26.36), F(26.76, 28.04), F(28.4, 29.86), F(30.28, 31.1)],
 '3d': [F(31.6, 33.88), F(34.26, 35.38), F(35.8, 36.42), F(36.84, 38.18)],
 '3e': [(141.46, 145.8)], '3f': [(157.56, 158.2), (158.66, 159.14)],
 '4a': [(149.84, 151.66), F(38.58, 39.0), F(39.28, 40.18), F(40.5, 41.18)],
 '4b': [F(41.52, 43.14), F(43.38, 44.08), F(44.3, 44.66), F(44.86, 46.36), F(46.62, 49.06)],
 '4c': [F(49.3, 50.78), F(51.02, 52.68), F(53.0, 54.46), (202.7, 207.22)],
 '4d': [(208.18, 210.3), F(54.84, 55.84), F(56.18, 56.88)], '4e': [(214.5, 215.38), (216.2, 217.02)],
 '4f': [F(57.2, 58.64), F(58.98, 60.04), F(60.36, 62.68), F(63.02, 64.8)],
 '5a': [(227.44, 229.48)], '5b': [(230.12, 231.76)], '5c': [(232.38, 233.66), (234.18, 235.34)],
 '6a': [(235.94, 239.26), (239.64, 241.54), (241.92, 242.74), (243.24, 245.6)], '6b': [(246.0, 246.84), (247.32, 249.46), (250.2, 251.06)],
 '6c': [(251.66, 252.7), (253.32, 254.3), (254.74, 255.38), (255.94, 258.02), (258.42, 259.66)],
 '7a': [(260.24, 262.54), (263.08, 263.78), (264.26, 265.78)], '7b': [(266.36, 267.94)],
 '7c': [F(65.32, 66.9), F(67.24, 67.86), F(68.08, 69.04), F(69.38, 70.12), F(70.46, 71.56), (275.6, 277.22), (277.68, 278.46), (278.96, 280.18)],
}
LEAD, GAP_MAX, TAIL_PAD = .12, .4, .25           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .5, '1b': .4, '3b': .5, '3f': .5, '4c': .4, '4e': .6, '4f': .4, '6b': .5, '6c': .6, '7b': .4}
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
    if sid == '7c': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3 + vo/fix.mp3 (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
