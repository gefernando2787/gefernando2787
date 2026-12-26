# Start of every spoken shot in the joined take (take.py), in order; the next start is the end. q = quietest spot in a window.
import json, numpy as np
from take import take
SR = 48000; x = take(SR).astype(float)
h = SR // 100; E = np.array([np.sqrt((x[i * h:(i + 1) * h] ** 2).mean()) for i in range(len(x) // h)])
q = lambda a, b: min(range(int(a * 100), int(b * 100)), key=lambda i: E[max(0, i - 3):i + 4].mean()) / 100
A = {'1a': 0}
W = '''1b 4.95|1c 6.41|1d 11.09|1e 12.9 13.5|1f 14.8 15.3|2a 19.01|2b 23.43|2c 25.3 26.05|2d 31.2 31.75|2e 35.99|2f 38.6 39.15|2g 41.9 42.45|2h 46.4 46.95|2i 48.4 49.0|2j 55.27|2k 59.7 60.35|2l 62.2 62.75|2m 64.63|2n 66.6 67.1|2o 70.6 71.2|2p 75.1 75.8|2q 79.5 80.15|2r 83.95 84.55|2s 86.9 87.5|3a 88.55 89.15|3b 94.17|3c 100.63|3d 104.35|3e 110.55|3f 113.57|3g 118.91|3h 124.35
4a 130.33|4b 135.63|4c 141.03|4d 145.67|4e 150.11|4f 155.75|4g 159.83|4h 165.29|4i 170.31|4j 174.71|4k 180.1 180.75|4l 186.71|4m 188.9 190.0|5a 193.01|5b 197.21|5c 201.33|5d 205.0 205.9|5e 207.79|5f 214.95|5g 220.97|5h 225.4 226.05|5i 228.95 229.65|5j 230.89|5k 236.15 236.85|6a 242.83|6b 246.43|6c 250.41|6d 257.57|6e 261.75|6f 268.75 269.4|6g 271.27
7a 277.25|7b 283.07|7c 285.57|7d 289.75|7e 293.85|7f 298.13|7g 303.99|7h 305.41|7i 310.85|7j 315.1 315.7|8a 319.6 320.4|8b 324.8 325.35|8c 329.35 330.4|8d 333.25 333.9|8e 336.1 336.75|8f 341.05 341.7|8g 343.25 344.0|8h 347.49|8i 352.53|8j 355.75 356.4|8k 360.7 361.1|8l 364.53|8m 364.95 365.6|8n 369.19|8o 372.25 373.0|8p 374.7 375.55|8q 379.2 379.95|8r 382.5 383.15|8s 388.61|8t 392.61|8u 396.33|9a 399.15 399.85|9b 408.41|9c 414.05 414.75|9d 418.0 418.7|9e 419.5 420.15|9f 424.55|9g 427.87|9h 431.13|9i 435.17|9j 437.9 438.65|9k 441.01|9l 445.75|9m 446.57|9n 451.73|9o 455.13|9p 458.25'''
for r in W.replace('\n', '|').split('|'):
    k, *t = r.split(); t = [float(v) for v in t]; A[k] = q(*t) if len(t) == 2 else q(t[0] - .25, t[0] + .03)
ids = [s['id'] for s in json.load(open('timeline_silent.json'))['shots'] if s['ln']]
assert list(A) == ids, [k for k in ids if k not in A]
end = dict(zip(ids, list(A.values())[1:] + [len(x) / SR]))
def span(k):
    i, j = int(A[k] * 100), int(end[k] * 100); on = np.where(E[i:j] > .0045)[0]; return max(i, i + on[0] - 4), min(j, i + on[-1] + 10)
