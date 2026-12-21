# Simbang Gabi. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with Lolo's lines given their own voices (voices.py)
CLIPS = {  # shot: list of (start, end) in raw seconds — one shot per narration line
 '1a': [(0.06, 3.16)],
 '1b': [(3.92, 6.86)],
 '1c': [(7.66, 10.18)],
 '1d': [(10.94, 17.98)],
 '2a': [(18.72, 23.9)],
 '2b': [(24.46, 28.24)],
 '2c': [(28.78, 34.5)],
 '2d': [(35.04, 38.64)],
 '2e': [(39.2, 44.24)],
 '2f': [(44.72, 49.8)],
 '3a': [(50.36, 55.18)],
 '3b': [(55.74, 61.26)],
 '3c': [(61.78, 63.98)],
 '3d': [(64.6, 67.36)],
 '3e': [(67.9, 70.58)],
 '3f': [(71.04, 75.16)],
 '3g': [(75.64, 79.34)],
 '3h': [(79.8, 84.76)],
 '3i': [(85.22, 89.24)],
 '3j': [(89.8, 93.42)],
 '3k': [(93.9, 97.5)],
 '4a': [(97.94, 103.6)],
 '4b': [(104.1, 109.06)],
 '4c': [(109.44, 112.84)],
 '4d': [(113.16, 116.88)],
 '4e': [(117.28, 120.72)],
 '4f': [(121.22, 124.98)],
 '4g': [(125.36, 127.42)],
 '4h': [(127.84, 133.04)],
 '4i': [(133.54, 136.78)],
 '5a': [(137.26, 141.46)],
 '5b': [(141.96, 145.06)],
 '5c': [(145.86, 151.62)],
 '5d': [(151.98, 155.28)],
 '5e': [(156.46, 157.32)],
 '5f': [(158.22, 163.46)],
 '5g': [(163.8, 169.32)],
 '6a': [(170.08, 174.36)],
 '6b': [(175.08, 180.16)],
 '6c': [(180.72, 183.2)],
 '6d': [(183.92, 192.5)],
 '6e': [(193.1, 202.22)],
 '6f': [(203.08, 209.78)],
 '7a': [(210.48, 214.92)],
 '7b': [(215.42, 223.0)],
 '7c': [(223.58, 227.74)],
 '7d': [(228.36, 230.12)],
 '7e': [(230.8, 234.1)],
 '7f': [(234.72, 239.84)],
 '7g': [(240.34, 243.94)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .5, '1c': .6, '1d': .4, '2f': .3, '3h': .3, '3j': .4, '4i': .5, '5b': .3, '5d': .5, '5e': .7, '5g': .5, '6d': .5, '6e': .4, '6f': .4, '7d': .5, '7f': .3}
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
    if sid == '7g': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
