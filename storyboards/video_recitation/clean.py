# Ang Recitation. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with Lolo's lines given their own voices (voices.py)
CLIPS = {  # shot: list of (start, end) in raw seconds, one shot per narration line
 '1a': [(0.08, 2.80)],
 '1b': [(3.76, 7.04)],
 '1c': [(8.06, 14.48)],
 '1d': [(15.10, 16.72)],
 '1e': [(17.52, 20.44)],
 '1f': [(21.28, 28.68)],
 '2a': [(29.56, 32.90)],
 '2b': [(33.64, 38.54)],
 '2c': [(38.88, 41.12)],
 '2d': [(41.66, 44.88)],
 '2e': [(45.68, 50.90)],
 '2f': [(51.68, 56.34)],
 '2g': [(56.94, 60.74)],
 '2h': [(61.38, 63.46)],
 '3a': [(64.18, 67.66)],
 '3b': [(68.02, 71.40)],
 '3c': [(71.94, 74.30)],
 '3d': [(74.78, 77.40)],
 '3e': [(77.90, 81.54)],
 '3f': [(81.70, 83.58)],
 '3g': [(84.06, 89.92)],
 '3h': [(90.22, 93.46)],
 '4a': [(93.90, 97.42)],
 '4b': [(97.98, 102.70)],
 '4c': [(103.32, 104.42)],
 '4d': [(105.00, 107.14)],
 '4e': [(107.82, 111.54)],
 '4f': [(112.16, 115.46)],
 '4g': [(116.08, 119.58)],
 '4h': [(120.04, 126.96)],
 '4i': [(127.46, 135.60)],
 '4j': [(136.16, 141.50)],
 '5a': [(142.16, 145.48)],
 '5b': [(145.92, 148.80)],
 '5c': [(149.18, 152.54)],
 '5d': [(153.20, 158.10)],
 '5e': [(158.82, 164.70)],
 '5f': [(165.34, 168.10)],
 '5g': [(168.44, 170.24)],
 '5h': [(170.94, 174.78)],
 '5i': [(175.40, 182.62)],
 '5j': [(183.26, 185.26)],
 '5k': [(185.84, 188.74)],
 '5l': [(189.30, 192.26)],
 '5m': [(192.84, 197.58)],
 '5n': [(198.08, 202.56)],
 '6a': [(203.20, 207.22)],
 '6b': [(207.88, 212.36)],
 '6c': [(213.20, 218.56)],
 '6d': [(219.32, 225.60)],
 '6e': [(226.26, 231.72)],
 '6f': [(232.34, 236.92)],
 '6g': [(237.44, 243.00)],
 '7a': [(243.60, 249.16)],
 '7b': [(249.68, 253.96)],
 '7c': [(254.54, 260.92)],
 '7d': [(261.30, 263.42)],
 '7e': [(263.94, 268.00)],
 '7f': [(268.58, 274.38)],
 '7g': [(275.04, 276.88)],
 '7h': [(277.44, 281.76)],
 '7i': [(282.10, 287.04)],
 '7j': [(287.70, 291.88)],
 '7k': [(292.52, 296.64)],
 '7l': [(297.04, 306.70)],
 '8a': [(307.66, 311.32)],
 '8b': [(312.16, 316.18)],
 '8c': [(317.12, 324.58)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1c': .3, '1f': .3, '2h': .3, '3f': .3, '3h': .4, '4f': .4, '4j': .3, '5g': .3, '5k': .4, '5n': .5, '6c': .4, '7d': .3, '7g': .4, '7l': .4}
TAIL = 2.5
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
    if sid == '8c': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
