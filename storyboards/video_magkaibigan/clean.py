# Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw.mp3')}
CLIPS = {  # shot: list of (start, end) in raw.mp3 seconds — one shot per narration beat
 '1a': [(0.10, 2.70)], '1b': [(3.32, 6.10)], '1c': [(7.12, 11.04)], '1d': [(11.54, 15.74)],
 '2a': [(16.22, 18.88)], '2b': [(19.22, 21.62)], '2c': [(21.98, 23.24)], '2d': [(23.54, 26.44)], '2e': [(26.86, 31.68)],
 '2f': [(32.02, 35.90)], '2g': [(36.18, 39.64)], '2h': [(39.96, 42.84)], '2i': [(42.84, 45.68), (45.98, 49.02)],
 '2j': [(49.32, 51.86)], '2k': [(52.16, 56.44)], '2l': [(56.76, 58.46)], '2m': [(58.78, 63.06)],
 '2n': [(63.42, 67.42)], '2o': [(67.80, 72.56)],
 '3a': [(73.34, 80.30)], '3b': [(80.60, 82.30)], '3c': [(82.66, 87.66)], '3d': [(87.96, 90.90)],
 '3e': [(91.48, 95.54)], '3f': [(95.84, 100.10)], '3g': [(100.46, 105.14)],
 '4a': [(106.00, 111.14)], '4b': [(111.50, 113.34)], '4c': [(113.68, 117.94)], '4d': [(118.24, 120.92)],
 '4e': [(121.24, 122.98)], '4f': [(123.46, 128.24)], '4g': [(128.56, 133.90)], '4h': [(134.00, 137.60)], '4i': [(137.70, 141.44)],
 '5a': [(142.66, 146.06)], '5b': [(146.60, 149.18)], '5c': [(149.50, 152.26)], '5d': [(152.72, 155.52)], '5e': [(156.02, 159.78)],
 '5f': [(160.20, 162.84)], '5g': [(163.16, 164.90)], '5h': [(165.26, 166.92)],
 '5i': [(167.34, 172.72)], '5j': [(173.06, 176.60)], '5k': [(176.96, 180.20)], '5l': [(180.60, 183.04)], '5m': [(183.48, 188.26)],
 '6a': [(189.04, 192.58)], '6b': [(192.92, 196.98)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1b': .2, '1d': .3, '2o': .3, '3b': .3, '3d': .2, '4b': .2, '4e': .3, '5c': .3, '5h': .2, '5m': .3}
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
    if sid == '6b': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw.mp3 (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
