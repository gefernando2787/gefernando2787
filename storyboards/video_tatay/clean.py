# Hindi Kita Tatay. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with Ramon's, Mama's and Bea's lines given their own voices (voices.py)
CLIPS = {  # shot: list of (start, end) in raw seconds — one shot per narration line
 '1a': [(0.08, 3.6)],
 '1b': [(4.72, 6.86)],
 '1c': [(7.78, 12.68)],
 '1d': [(13.6, 16.64)],
 '2a': [(17.56, 24.02)],
 '2b': [(24.94, 27.68)],
 '2c': [(28.42, 37.1)],
 '2d': [(37.76, 39.96)],
 '2e': [(40.66, 45.56)],
 '2f': [(46.22, 49.4)],
 '2g': [(50.0, 54.26)],
 '2h': [(54.9, 56.32)],
 '2i': [(56.84, 57.68)],
 '3a': [(58.34, 61.76)],
 '3b': [(62.32, 65.63)],
 '3c': [(65.86, 69.44)],
 '3d': [(70.16, 75.54)],
 '3e': [(76.12, 81.8)],
 '4a': [(82.36, 87.5)],
 '4b': [(88.06, 94.22)],
 '4c': [(94.8, 96.34)],
 '4d': [(96.96, 99.86)],
 '5a': [(100.46, 104.68)],
 '5b': [(105.24, 107.52)],
 '5c': [(107.98, 111.68)],
 '5d': [(112.22, 116.46)],
 '5e': [(116.98, 118.26)],
 '5f': [(118.86, 120.46)],
 '5g': [(121.0, 127.58)],
 '5h': [(128.2, 132.86)],
 '5i': [(133.16, 138.45)],
 '5j': [(138.73, 142.74)],
 '5k': [(143.12, 145.97)],
 '6a': [(146.54, 152.74)],
 '6b': [(153.68, 155.92)],
 '6c': [(156.52, 158.48)],
 '6d': [(159.12, 165.66)],
 '6e': [(166.3, 171.02)],
 '6f': [(171.38, 177.1)],
 '7a': [(177.58, 180.38)],
 '7b': [(180.8, 186.04)],
 '7c': [(186.48, 189.94)],
 '7d': [(190.72, 195.06)],
 '7e': [(195.5, 197.86)],
 '7f': [(198.28, 203.08)],
 '7g': [(203.33, 204.95)],
 '7h': [(205.42, 210.4)],
 '7i': [(210.86, 217.96)],
 '7j': [(218.36, 220.62)],
 '7k': [(221.12, 226.12)],
 '7l': [(226.52, 231.88)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .5, '1d': .5, '2a': .3, '3c': .6, '3e': .3, '4c': .4, '4d': .5, '5e': .4, '5h': .4, '5k': .6, '6b': .3, '6e': .4, '6f': .6, '7c': .4, '7d': .4, '7g': .6, '7h': .3, '7i': .3, '7k': .3}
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
    if sid == '7l': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
