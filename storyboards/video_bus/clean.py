# Ang Huling Bus Pauwi. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with the other characters' lines given their own voices (voices.py)
CLIPS = {  # shot: (start, end) in raw seconds, one shot per narration line
 '1a': [(0.0, 2.6)],
 '1b': [(2.85, 6.4)],
 '1c': [(6.75, 8.1)],
 '1d': [(8.7, 10.3)],
 '1e': [(10.75, 15.8)],
 '2a': [(16.15, 18.95)],
 '2b': [(19.25, 21.95)],
 '2c': [(22.3, 26.7)],
 '2d': [(26.9, 28.7)],
 '2e': [(28.95, 32.9)],
 '2f': [(33.05, 36.9)],
 '2g': [(37.05, 40.75)],
 '2h': [(40.95, 43.6)],
 '3a': [(43.8, 46.9)],
 '3b': [(47.05, 50.7)],
 '3c': [(50.9, 53.4)],
 '3d': [(53.6, 57.0)],
 '3e': [(57.2, 61.8)],
 '3f': [(61.95, 65.4)],
 '3g': [(65.55, 69.5)],
 '3h': [(69.7, 71.4)],
 '3i': [(71.55, 74.95)],
 '4a': [(74.97, 77.5)],
 '4b': [(77.6, 79.7)],
 '4c': [(79.75, 81.95)],
 '4d': [(82.1, 84.6)],
 '4e': [(84.75, 88.9)],
 '4f': [(89.05, 91.5)],
 '4g': [(91.65, 93.2)],
 '4h': [(93.35, 97.1)],
 '4i': [(97.2, 99.6)],
 '4j': [(99.75, 102.7)],
 '5a': [(102.8, 105.5)],
 '5b': [(105.6, 108.9)],
 '5c': [(109.1, 111.3)],
 '5d': [(111.35, 114.6)],
 '5e': [(114.7, 118.4)],
 '6a': [(118.55, 120.6)],
 '6b': [(120.75, 122.7)],
 '6c': [(122.8, 126.9)],
 '6d': [(127.1, 128.9)],
 '6e': [(129.05, 133.3)],
 '6f': [(133.45, 137.7)],
 '6g': [(137.8, 141.3)],
 '6h': [(141.5, 146.3)],
 '6i': [(146.45, 149.8)],
 '7a': [(149.95, 153.2)],
 '7b': [(153.4, 157.9)],
 '7c': [(158.0, 159.9)],
 '7d': [(160.1, 162.7)],
 '7e': [(162.8, 164.8)],
 '7f': [(164.9, 169.8)],
 '7g': [(169.9, 171.0)],
 '7h': [(171.15, 172.9)],
 '7i': [(172.95, 178.8)],
 '8a': [(178.9, 181.6)],
 '8b': [(181.7, 185.6)],
 '8c': [(185.75, 190.5)],
 '8d': [(190.6, 194.95)],
 '8e': [(195.0, 198.15)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1e': .4, '2h': .2, '3i': .3, '4d': .3, '4e': .5, '4j': .6, '5e': .3, '6b': .2, '6i': .5, '7a': .3, '7i': .4, '8d': .3}
_OLD = {'1a': .5, '1d': .5, '2e': .3, '2l': .4, '2m': .3, '3d': .3, '4e': .5, '4g': .3, '4i': .5, '5c': .2, '5d': .4, '5g': .3, '5j': .5, '5m': .3, '6b': .4, '7d': .3, '7h': .3}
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
    if sid == '8e': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
