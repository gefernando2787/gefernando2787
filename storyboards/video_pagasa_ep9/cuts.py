# Start of every spoken shot in the take, in order (the next start is the end). q = quietest spot in a window.
import json, subprocess, numpy as np
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100
A = {'1a': 0, '1b': 3.6}
for k, a, b in (('1c', 6.6, 7.1), ('1d', 9.3, 9.95), ('1e', 13.82, 14.0), ('1f', 16.7, 16.95), ('2a', 22.2, 22.45), ('2b', 26.1, 26.8), ('2c', 28.6, 29.3), ('2d', 31.1, 31.95), ('2e', 37.7, 38.4), ('2f', 42.3, 42.95), ('2g', 48.62, 48.85), ('2h', 50.85, 51.05),
                ('3a', 56.6, 56.85), ('3b', 59.8, 60.8), ('3c', 64.2, 65.4), ('3d', 69.98, 70.23), ('3e', 73.58, 73.8), ('4a', 75.8, 76.4), ('4b', 79.2, 79.5), ('4c', 81.4, 82.05), ('4d', 83.2, 84.0), ('4e', 87.3, 88.0), ('4f', 91.02, 91.25), ('4g', 93.3, 93.98),
                ('5a', 96.38, 96.65), ('5b', 100.58, 100.8), ('5c', 104.46, 104.67), ('5d', 107.7, 108.4), ('5e', 110.4, 111.1), ('5f', 112.8, 113.08), ('5g', 117.18, 117.38), ('5h', 122.7, 123.4), ('5i', 124.6, 125.3), ('5j', 128.22, 128.44),
                ('6a', 130.6, 131.3), ('6b', 134.0, 134.55), ('6c', 136.0, 136.8), ('6d', 143.0, 143.7), ('6e', 145.4, 146.05), ('6f', 147.5, 148.1), ('6g', 148.7, 149.3), ('6h', 152.2, 152.85), ('6i', 156.1, 157.0),
                ('7a', 161.0, 161.6), ('7b', 166.95, 167.5), ('7c', 169.4, 170.1), ('7d', 173.1, 173.7), ('7e', 176.6, 177.7), ('7f', 179.76, 180.0), ('7g', 183.12, 183.33), ('7h', 183.94, 184.22)): A[k] = q(a, b)
ids = [s['id'] for s in json.load(open('timeline_silent.json'))['shots'] if s['ln']]
assert list(A) == ids, [k for k in ids if k not in A]
end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
def span(k):
    i, j = int(A[k] * 100), int(end[k] * 100); on = np.where(E[i:j] > .0045)[0]; return max(i, i + on[0] - 4), min(j, i + on[-1] + 10)
