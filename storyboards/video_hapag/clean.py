# Ang Away sa Hapag. Cuts the ElevenLabs take (vo/raw.mp3) into lines. This keeps one clean take of each line, in script order,
# assigns the takes to shots, and writes audio/<shot>.wav + timeline.json (same format as the other videos' align.py).
# Shots with no line get a fixed length (music only). Cut points snap to the quietest 20 ms within ±0.15 s.
import json, os, subprocess, numpy as np, scipy.io.wavfile as wf
SR = 48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SRC = {'R': load('vo/raw_voices.wav')}   # raw.mp3 with Papa's, Gab's and Ana's lines given their own voices (voices.py)
CLIPS = {  # shot: list of (start, end) in raw seconds — one shot per narration line
 '1a': [(0.04, 4.50)], '1b': [(6.08, 9.52)], '1c': [(10.32, 13.36)], '1d': [(14.24, 17.44)],
 '2a': [(18.42, 23.04)], '2b': [(23.76, 28.40)], '2c': [(29.10, 35.90)], '2d': [(36.66, 39.14)], '2e': [(39.62, 42.92)],
 '2f': [(43.72, 48.98)], '2g': [(49.68, 51.52)], '2h': [(52.20, 55.24)], '2i': [(55.78, 57.26)], '2j': [(57.88, 60.94)],
 '2k': [(61.66, 63.30)], '2l': [(63.60, 67.48)], '2m': [(68.22, 72.08)],
 '3a': [(72.78, 76.90)], '3b': [(77.50, 81.18)], '3c': [(81.78, 85.04)], '3d': [(85.76, 89.34)],
 '4a': [(90.04, 92.40)], '4b': [(92.90, 96.26)], '4c': [(96.86, 100.36)], '4d': [(100.70, 102.62)], '4e': [(102.84, 104.20)],
 '4f': [(104.80, 110.50)], '4g': [(111.06, 115.88)], '4h': [(116.46, 119.00)], '4i': [(119.56, 124.18)],
 '5a': [(124.82, 129.68)], '5b': [(130.24, 136.60)], '5c': [(137.24, 140.52)], '5d': [(141.12, 141.72)], '5e': [(142.32, 146.94)],
 '5f': [(147.64, 150.12)], '5g': [(150.44, 152.26)], '5h': [(152.86, 159.74)], '5i': [(160.38, 168.36)], '5j': [(168.62, 173.08)],
 '5k': [(173.66, 177.22)], '5l': [(177.72, 184.54)], '5m': [(185.18, 191.26)],
 '6a': [(191.84, 195.76)], '6b': [(196.38, 200.34)],
 '7a': [(200.90, 203.38)], '7b': [(203.98, 208.64)], '7c': [(209.20, 213.20)], '7d': [(214.28, 217.60)], '7e': [(218.18, 225.40)],
 '7f': [(225.88, 230.68)], '7g': [(230.98, 235.64)], '7h': [(236.32, 238.82)], '7i': [(239.32, 243.48)], '7j': [(243.98, 245.47)],
}
LEAD, GAP_MAX, TAIL_PAD = .06, .3, .14           # silence before a shot's first line, max pause kept between lines, after the last
EXTRA = {'1a': .5, '1d': .5, '2e': .3, '2l': .4, '2m': .3, '3d': .3, '4e': .5, '4g': .3, '4i': .5, '5c': .2, '5d': .4, '5g': .3, '5j': .5, '5m': .3, '6b': .4, '7d': .3, '7h': .3}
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
    if sid == '7j': seg = np.concatenate([seg, np.zeros(int(TAIL * SR))])
    d = round(len(seg) / SR, 2); seg = seg[:int(d * SR)]
    wf.write(f'audio/{sid}.wav', SR, (np.clip(seg, -1, 1) * 32767).astype(np.int16)); full.append(seg)
    shots.append(dict(id=sid, start=round(t, 2), dur=d, lines=lines)); print(f"{sid:4s} {t:7.2f} {d:6.2f}"); t += d
json.dump(dict(total=round(t, 2), source='vo/raw_voices.wav (cleaned)', shots=shots), open('timeline.json', 'w'), indent=1)
wf.write('vo/narration_clean.wav', SR, (np.clip(np.concatenate(full), -1, 1) * 32767).astype(np.int16)); print('TOTAL', round(t, 2))
