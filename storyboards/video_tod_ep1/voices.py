# vo/*.mp3 -> vo/lines/*.wav (48 kHz, silence trimmed, even loudness); then mouth.py makes the mouth and caption data
import re, subprocess, glob, os, json, numpy as np, scipy.io.wavfile as wf
os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('vo/lines', exist_ok=True); L = {}
SOFT = {s['id'] for s in json.load(open('timeline_raw.json'))['shots'] if s.get('ln') and 'whisper' in (re.match(r'\[([^\]]*)', s['ln']) or [''])[0]}   # whispers stay under the spoken lines
for f in sorted(glob.glob('vo/*.mp3')):
    k = os.path.basename(f)[:-4]; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
    n = 480; e = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)); th = max(.004, .05 * np.percentile(e, 95)); on = np.where(e > th)[0]; a, b = max(0, on[0] - 6) * n, min(len(e), on[-1] + 14) * n; x = x[a:b]
    e = e[a // n:b // n]; act = e[e > th]; r = np.sqrt((act ** 2).mean()); g = (.075 if k in SOFT else .115) / r; y = np.tanh(x * g * 1.1) / 1.1; m = 240; y[:m] *= np.linspace(0, 1, m); y[-960:] *= np.linspace(1, 0, 960)
    wf.write(f'vo/lines/{k}.wav', 48000, (y * 32767).astype(np.int16)); L[k] = round(len(y) / 48000, 2)
json.dump(L, open('cuts.json', 'w')); print(len(L), 'lines', round(sum(L.values()), 1), 's')
