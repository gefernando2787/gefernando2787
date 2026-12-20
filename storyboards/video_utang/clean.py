# Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_fem.wav')}   # raw.mp3 with the mother's and daughter's lines made female (fem.py)
CLIPS = {  # shot: list of (start, end) in raw seconds — one shot per narration beat
 '1a': [(0.14, 2.34)], '1b': [(2.54, 5.44)], '1c': [(7.38, 11.06)],
 '2a': [(11.86, 14.16)], '2b': [(14.70, 21.86)], '2c': [(22.30, 27.60)], '2d': [(28.06, 33.62)], '2e': [(34.02, 36.16)],
 '2f': [(37.16, 40.38)], '2g': [(40.80, 41.94)], '2h': [(42.34, 45.94)], '2i': [(46.36, 47.92)], '2j': [(48.24, 52.00)],
 '2k': [(52.40, 55.32)], '2l': [(55.74, 62.54)],
 '3a': [(63.04, 65.58)], '3b': [(65.92, 67.94)], '3c': [(68.26, 70.08)], '3d': [(70.44, 71.90)], '3e': [(72.24, 79.76)],
 '4a': [(80.24, 81.80)], '4b': [(82.20, 83.86)], '4c': [(84.18, 87.10)], '4d': [(87.40, 90.60)], '4e': [(90.80, 94.02)],
 '4f': [(94.24, 95.78)], '4g': [(97.44, 101.14)], '4h': [(101.50, 106.66)], '4i': [(107.08, 110.70)], '4j': [(111.00, 114.28)],
 '4k': [(114.68, 118.14)],
 '5a': [(118.54, 124.82)], '5b': [(125.16, 129.20)], '5c': [(129.52, 131.94)], '5d': [(132.38, 133.36)], '5e': [(133.72, 137.15)],
 '5f': [(137.30, 148.00)], '5g': [(148.50, 153.82)], '5h': [(155.66, 159.22)], '5i': [(159.68, 160.76)], '5j': 1.4,
 '5k': [(161.16, 164.84)], '5l': [(165.26, 169.48)], '5m': [(169.88, 172.60)],
 '6a': [(173.02, 176.08)], '6b': [(176.46, 180.92)], '6c': [(181.48, 186.40)], '6d': [(186.78, 194.18)], '6e': [(195.20, 199.02)], '6f': 1.4,
 '7a': [(199.34, 201.98)], '7b': [(202.28, 207.00)], '7c': [(207.10, 209.80)], '7d': [(209.85, 211.26)], '7e': [(211.56, 216.70)],
 '7f': [(217.44, 220.24)], '7g': [(220.64, 222.54)], '7h': [(222.84, 225.46)], '7i': [(225.80, 226.60)], '7j': [(227.06, 230.12)],
 '7k': [(230.44, 232.82)], '7l': [(233.14, 238.42)], '7m': [(238.90, 242.12)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1b': .5, '1c': .3, '2b': .2, '3d': .3, '4f': .5, '4g': .3, '4k': .3, '5d': .2, '5i': .3, '5m': .3, '6d': .4, '7h': .4, '7j': .2}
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
    if sid == '7m': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_fem.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
