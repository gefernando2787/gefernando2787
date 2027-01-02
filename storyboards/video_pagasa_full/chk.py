# music audible between lines? loudest-silent check: any gap > 2.5 s with near silence
import sys, json, numpy as np, scipy.io.wavfile as wf
y = wf.read(sys.argv[1] + '/full.wav')[1].astype(float).mean(1) / 32768; h = 4800; r = 20 * np.log10(np.sqrt((y[:len(y) // h * h].reshape(-1, h) ** 2).mean(1)) + 1e-6); q = r < -52; i = 0; out = []
while i < len(q):
    j = i
    while j < len(q) and q[j]: j += 1
    if j - i >= 16: out.append(('%d:%04.1f' % divmod(i / 10, 60), round((j - i) / 10, 1)))
    i = max(j, i + 1)
print('quiet stretches', out)
