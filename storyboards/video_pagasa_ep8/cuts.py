# Start of every spoken shot in the take, in order (the next start is the end). q = quietest spot in a window.
import json, subprocess, numpy as np
SR = 48000; x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100
A = {'1a': 0, '1b': 1.95, '1c': 7.1, '1d': 10.68, '2a': q(13.0, 13.55), '2b': q(14.75, 15.35), '2c': 16.48, '2d': 18.9, '2e': 22.5, '2f': 25.98, '2g': 29.75, '2h': 32.4, '2i': 37.17, '2j': q(41.0, 41.6),
     '3a': 43.68, '3b': 46.9, '3c': 50.92, '3d': q(52.4, 52.95), '3e': q(55.0, 55.75), '3f': q(59.0, 59.7), '3g': q(62.7, 63.3), '3h': 67.74, '3i': 70.95, '3j': 74.3, '3k': 78.05, '4a': q(82.1, 82.8), '4b': 85.25, '4c': 90.48, '4d': 91.4, '4e': 95.42, '4f': 98.8, '4g': 100.85, '4h': 105.32}
for k, a, b in (('5a', 109.6, 110.3), ('5b', 114.3, 115.2), ('5c', 117.0, 117.6), ('5d', 120.9, 121.8), ('5e', 124.7, 125.5), ('5f', 129.0, 129.6)): A[k] = q(a, b)
A['5g'] = 133.68
for k, a, b in (('5h', 136.8, 137.5), ('5i', 141.7, 142.4), ('5j', 145.8, 146.6)): A[k] = q(a, b)
A['5k'] = 149.28; A['6a'] = 153.28
for k, a, b in (('6b', 156.0, 156.75), ('6c', 159.5, 160.15), ('6d', 162.3, 162.95), ('6e', 166.6, 167.5)): A[k] = q(a, b)
A.update({'6f': 170.6, '6g': 174.6, '6h': 178.45})
ids = [s['id'] for s in json.load(open('timeline_silent.json'))['shots'] if s['ln']]
assert list(A) == ids, [k for k in ids if k not in A]
end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
def span(k):
    i, j = int(A[k] * 100), int(end[k] * 100); on = np.where(E[i:j] > .0045)[0]; return max(i, i + on[0] - 4), min(j, i + on[-1] + 10)
