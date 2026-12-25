# music + sound design (+ narration when vo/<shot>.wav exist: music ducks under every voice) -> mix.wav, plus an EBU-style level check
import json, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; tl = json.load(open('timeline.json')); N = int(tl['total'] * SR); rd = lambda f: wf.read(f)[1].astype(np.float64) / 32768
m, x = rd('music.wav')[:N], rd('sfx.wav')[:N]; v = np.zeros(N)
for s in tl['shots']:
    f = f"audio/{s['id']}.wav"
    if os.path.exists(f): y = rd(f); i = int(s['start'] * SR); y = y[:N - i]; v[i:i + len(y)] += y
w = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(w // 2 + 1), np.abs(v), np.zeros(w)])); env = (c[w:w + N] - c[:N]) / w; duck = (1 - .78 * np.clip(env * 5, 0, 1))[:, None]
bed = np.tanh((m * .62 * duck + x * .42 * (1 - .62 * (1 - duck))) * 1.05)   # only the bed is saturated; the owner's voice stays untouched
# hold the bed at least 12 dB under every spoken line (whispered lines need a quieter bed), with soft ramps
meta = json.load(open('voice.json'))['meta']; G = np.ones(N)
for s in tl['shots']:
    if s['id'] not in meta: continue
    q = meta[s['id']]; i = int((s['start'] + q['off']) * SR); j = min(N, i + int(q['len'] * SR)); need = np.sqrt((v[i:j] ** 2).mean()) * 10 ** (-12 / 20); have = np.sqrt((bed[i:j] ** 2).mean()) + 1e-9; G[max(0, i - int(.1 * SR)):min(N, j + int(.1 * SR))] = min(1, need / have)
w2 = int(.25 * SR); c = np.cumsum(np.concatenate([np.ones(w2 // 2 + 1), G, np.ones(w2)])); bed *= ((c[w2:w2 + N] - c[:N]) / w2)[:, None]
mix = bed + v[:, None]; mix *= (.95 if meta else .6) / np.abs(mix).max()   # no voice yet: a comfortable music level
wf.write('mix.wav', SR, (mix * 32767).astype(np.int16))
for a, b in (('1a', '1b'), ('1d', '1c'), ('2a', '5j'), ('5k', '5m'), ('5c', '5g'), ('4l', '3d'), ('3i', '3m'), ('3l', '3l'), ('4f', '4k'), ('6a', '6e'), ('6h', '6j'), ('7a', '7d')):
    S = {s['id']: s for s in tl['shots']}; i, j = int(S[a]['start'] * SR), int((S[b]['start'] + S[b]['dur']) * SR); print(a, b, round(20 * np.log10(np.sqrt((mix[i:j] ** 2).mean()) + 1e-9), 1), 'dB')
