# music + sound design (+ narration when vo/<shot>.wav exist: music ducks under every voice) -> mix.wav, plus an EBU-style level check
import json, os, numpy as np, scipy.io.wavfile as wf
SR = 48000; tl = json.load(open('timeline.json')); N = int(tl['total'] * SR); rd = lambda f: wf.read(f)[1].astype(np.float64) / 32768
m, x = rd('music.wav')[:N], rd('sfx.wav')[:N]; v = np.zeros(N)
for s in tl['shots']:
    f = f"audio/{s['id']}.wav"
    if os.path.exists(f): y = rd(f); i = int(s['start'] * SR); y = y[:N - i]; v[i:i + len(y)] += y
w = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(w // 2 + 1), np.abs(v), np.zeros(w)])); env = (c[w:w + N] - c[:N]) / w; duck = (1 - .78 * np.clip(env * 5, 0, 1))[:, None]
bed = np.tanh((m * .62 * duck + x * .42 * (1 - .62 * (1 - duck))) * 1.05)   # only the bed is saturated; the owner's voice stays untouched
mix = bed + v[:, None]; mix *= .95 / np.abs(mix).max(); wf.write('mix.wav', SR, (mix * 32767).astype(np.int16))
for a, b in (('a1', 'a7'), ('c1', 'c6'), ('d1', 'd6'), ('e1', 'e12'), ('f2', 'f12'), ('g1', 'g1'), ('g2', 'g2'), ('h1', 'h3')):
    S = {s['id']: s for s in tl['shots']}; i, j = int(S[a]['start'] * SR), int((S[b]['start'] + S[b]['dur']) * SR); print(a, b, round(20 * np.log10(np.sqrt((mix[i:j] ** 2).mean()) + 1e-9), 1), 'dB')
