# Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3')}
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds — one shot per narration beat
 '1a': [(0.10, 2.80)], '1b': [(3.55, 6.60)],
 '2a': [(7.60, 9.95)], '2b': [(10.10, 12.75)], '2c': [(13.00, 16.55)], '2d': [(16.75, 18.75)], '2e': [(18.85, 21.05)],
 '2f': [(21.20, 23.66), (24.00, 25.45)], '2g': [(25.70, 29.45)], '2h': [(29.90, 30.95), (31.20, 32.20), (32.50, 37.70)],
 '2i': [(38.20, 40.95)], '2j': [(41.80, 46.30)],
 '3a': [(46.60, 50.40)], '3b': [(50.55, 53.55)], '3c': [(53.80, 57.35)], '3d': [(57.50, 61.60)], '3e': [(62.30, 67.10)], '3f': [(67.35, 71.80)],
 '4a': [(72.50, 78.65)], '4b': [(78.75, 83.65)], '4c': [(84.00, 88.00)], '4d': [(88.20, 88.80)], '4e': [(89.00, 92.45)],
 '4f': [(92.75, 94.05)], '4g': [(94.25, 96.70)], '4h': [(96.95, 99.20), (99.35, 100.80)], '4i': [(101.00, 102.95)],
 '4j': [(103.40, 106.60)], '4k': [(108.30, 110.80)],
 '5a': [(111.25, 116.95)], '5b': [(117.60, 120.45)], '5c': [(120.50, 124.25)], '5d': [(124.50, 128.95)], '5e': [(129.40, 132.30), (132.40, 134.70)],
 '5f': [(134.80, 136.50)], '5g': [(137.10, 140.50)], '5h': [(140.95, 145.30)], '5i': [(145.70, 147.25)], '5j': [(147.60, 152.00)],
 '6a': [(152.40, 156.55)], '6b': [(156.80, 161.25)], '6c': [(161.60, 164.95)], '6d': [(165.25, 167.95)], '6e': [(168.20, 172.95)],
 '6f': [(173.20, 175.25)], '6g': [(175.50, 179.30)], '6h': [(179.50, 182.60)], '6i': [(183.00, 186.55)], '6j': [(186.80, 192.75)],
 '6k': [(192.90, 198.00)], '6l': [(198.60, 200.90), (201.20, 204.00), (204.30, 206.90)], '6m0': [(207.20, 209.30), (209.50, 214.00)], '6m': [(214.20, 219.20)],
 '6n': [(220.90, 224.10)], '6o': [(224.30, 229.00)], '6p': [(231.20, 232.68)],
 '7a': [(232.75, 234.20)], '7b': [(234.40, 235.90)], '7c': [(235.95, 239.10)], '7d': [(239.20, 244.40)], '7e': [(244.42, 248.30)],
 '7f': [(249.60, 253.20)], '7g': [(253.30, 257.95)], '7h': [(258.00, 262.05)], '7i': [(263.10, 266.15)], '7j': [(266.30, 273.45)],
 '7k': [(273.70, 275.25)], '7l': [(276.10, 281.00)], '7m': [(281.05, 286.55)], '7n': [(286.80, 293.10)], '7o': [(293.30, 296.95)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1b': .3, '2g': .2, '3d': .3, '4f': .3, '4k': .4, '5a': .3, '5f': .3, '6d': .4, '6m0': .2, '6o': .6, '6p': .3, '7k': .3}
TAIL = 2.0
fr = int(.02 * SR); E = {k: np.sqrt(np.convolve(v ** 2, np.ones(fr) / fr, 'same')) for k, v in SRC.items()}
def snap(t, e):
    a, b = max(0, int((t - .15) * SR)), min(len(e), int((t + .15) * SR)); return (a + int(np.argmin(e[a:b]))) / SR
def piece(c):
    k, a, b = c if len(c) == 3 else ('R', *c); x, e = SRC[k], E[k]
    a, b = snap(a - .05, e), snap(b + .05, e); y = x[int(a * SR):int(b * SR)].copy(); f = int(.01 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); return squeeze(y), a, b
def squeeze(y, keep=.26, longest=.4):   # shorten pauses inside a take (dead air) to `keep` seconds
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
    if sid == '7o': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3 (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
