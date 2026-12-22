# Ang Lihim na Sulat ni Lola. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with Lolo's lines given their own voices (voices.py)
CLIPS = {  # shot: list of (start, end) in raw seconds, one shot per narration line
 '1a': [(0.04, 3.14)],
 '1b': [(3.44, 6.36)],
 '1c': [(6.88, 10.36)],
 '1d': [(10.84, 14.76)],
 '1e': [(15.16, 19.7)],
 '2a': [(20.22, 22.62)],
 '2b': [(22.98, 25.5)],
 '2c': [(25.9, 29.16)],
 '2d': [(29.56, 34.54)],
 '2e': [(34.84, 38.82)],
 '2f': [(39.16, 42.6)],
 '2g': [(43.0, 48.72)],
 '2h': [(49.02, 53.24)],
 '2i': [(53.6, 56.16)],
 '3a': [(56.54, 60.1)],
 '3b': [(60.18, 62.5)],
 '3c': [(62.84, 66.16)],
 '3d': [(66.36, 68.72)],
 '3e': [(69.06, 71.58)],
 '3f': [(71.88, 77.32)],
 '3g': [(77.58, 81.62)],
 '3h': [(81.88, 84.62)],
 '3i': [(84.92, 87.4)],
 '4a': [(87.4, 91.1)],
 '4b': [(91.38, 93.4)],
 '4c': [(94.3, 97.32)],
 '4d': [(97.68, 99.52)],
 '4e': [(99.8, 103.84)],
 '4f': [(104.1, 108.2)],
 '4g': [(108.26, 112.06)],
 '5a': [(112.42, 117.68)],
 '5b': [(117.98, 121.04)],
 '5c': [(121.22, 126.56)],
 '5d': [(126.8, 129.04)],
 '5e': [(129.28, 132.9)],
 '5f': [(133.1, 135.54)],
 '5g': [(135.74, 138.64)],
 '6a': [(139.76, 141.84)],
 '6b': [(142.52, 149.06)],
 '6c': [(149.64, 153.02)],
 '6d': [(153.56, 158.06)],
 '6e': [(158.06, 165.94)],
 '6f': [(165.94, 172.4)],
 '6g': [(172.4, 181.22)],
 '6h': [(181.58, 187.82)],
 '6i': [(187.88, 192.62)],
 '7a': [(192.94, 193.72)],
 '7b': [(194.16, 197.26)],
 '7c': [(197.58, 199.24)],
 '7d': [(199.54, 201.44)],
 '7e': [(201.74, 205.68)],
 '7f': [(206.44, 208.44)],
 '7g': [(208.84, 213.3)],
 '7h': [(213.68, 218.24)],
 '7i': [(218.56, 222.84)],
 '8a': [(223.18, 226.18)],
 '8b': [(226.48, 229.68)],
 '8c': [(230.06, 232.42)],
 '8d': [(232.72, 235.48)],
 '8e': [(235.78, 237.78)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1b': .3, '1e': .5, '2i': .3, '3e': .3, '4f': .4, '4g': .8, '5b': .3, '5f': .3, '6b': .3, '6i': .5, '7a': .3, '7i': .4, '8d': .3}
_OLD = {'1a': .5, '1d': .5, '2e': .3, '2l': .4, '2m': .3, '3d': .3, '4e': .5, '4g': .3, '4i': .5, '5c': .2, '5d': .4, '5g': .3, '5j': .5, '5m': .3, '6b': .4, '7d': .3, '7h': .3}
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
    if sid == '8e': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
