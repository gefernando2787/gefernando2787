# Audio mix for "Ang Lihim na Sulat ni Lola": narration (audio/<shot>.wav, Lola, Mama, Lorna and Ben voiced by voices.py) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the shouts at the wake.
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
# keep the shouted lines at most 5 dB louder than the rest of the narration
rms = {k: np.sqrt(np.mean(voice[int(v['start'] * SR):int((v['start'] + v['dur']) * SR)] ** 2)) for k, v in S.items()}
med = np.median([r for r in rms.values() if r > 1e-4])
for k, v in S.items():
    if rms[k] > med * 10 ** (5 / 20): voice[int(v['start'] * SR):int((v['start'] + v['dur']) * SR)] *= med * 10 ** (5 / 20) / rms[k]
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
sr, song = wf.read('score.wav'); song = song.mean(1).astype(np.float64) / 32768   # original score from compose.py
P, D, W = (1.0, 37.9), (38.95, 97.1), (98.1, 151.4)   # playful dance / sad / warm (from compose.py)
def tile(part, n, start=0.0, xf=1.0):
    a, b = int(part[0] * SR), int(part[1] * SR); chunk = song[a:b]; f = int(xf * SR); out = np.zeros(n + len(chunk)); pos = -int((start - part[0]) * SR) if start > part[0] else 0
    ramp = np.linspace(0, 1, f)
    while pos < n:
        c = chunk.copy(); c[:f] *= ramp; c[-f:] *= ramp[::-1]
        lo = max(0, pos); out[lo:pos + len(c)] += c[lo - pos:]; pos += len(c) - f
    return out[:n]
music = np.zeros(N); sfx = np.zeros(N)
def put(buf, y, x):
    i = int(x * SR)
    if i >= N: return
    e = min(N, i + len(y)); buf[i:e] += y[:e - i]
def bed(t0, t1, part, start=None, fin=1.0, fout=1.5, gain=1.0):
    n = int((t1 - t0) * SR); y = tile(part, n, part[0] if start is None else start); tt = np.arange(n) / SR
    y *= np.minimum(1, tt / fin) * np.minimum(1, (n / SR - tt) / fout).clip(0) * gain; put(music, y, t0)
#   1a-1b: no music under the shouts
bed(st('1c'), en('1e'), D, start=68.0, fin=1.0, fout=.8, gain=.42)            # the wake, the biscuit tin, the note
bed(st('2a'), en('2i'), W, start=98.1, fin=.8, fout=.8, gain=.45)            # childhood with Lola (sepia)
bed(st('3a'), en('3i'), D, start=39.0, fin=.6, fout=.6, gain=.42)            # Manila, "next year na lang", the calls
bed(st('4a'), en('4g'), D, start=68.0, fin=.6, fout=2.0, gain=.45)           # the hospital, the promise, the goodbye
bed(st('5a'), en('5c'), D, start=39.0, fin=.8, fout=.6, gain=.36)            # the wake, everyone home
#   5d-5f: no music under the fight
bed(st('5g'), en('6c'), D, start=68.0, fin=.8, fout=.6, gain=.38)            # the tin, the envelopes
bed(st('6d'), en('6i'), W, start=98.1, fin=1.0, fout=.8, gain=.5)            # Lola's letter
bed(st('7a'), en('7i'), W, start=104.8, fin=.6, fout=.6, gain=.55)           # forgiveness, the sinigang, the empty chair
bed(st('8a'), T, W, start=98.1, fin=.6, fout=3.5, gain=.65)                  # the lesson
w_ = int(.3 * SR); c_ = np.cumsum(np.concatenate([np.zeros(w_ // 2 + 1), np.abs(voice), np.zeros(w_)])); env = (c_[w_:w_ + N] - c_[:N]) / w_
music *= .19 / (np.abs(song).max() + 1e-9) * (1 - .7 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def pop(a=.1): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def buzz(d=.7, a=.08): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * 170 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0) * np.sin(np.pi * tt / d) * a
def ring(a=.06): tt = np.arange(int(1.6 * SR)) / SR; return (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * (tt < 1.2) * a
def clap(x, d=3.0):
    for j in range(int(d * 14)): put(sfx, noise(.03, 800, 5000, .05 + .03 * np.random.default_rng(j).random(), decay=180, seed=300 + j), x + j / 14 + np.random.default_rng(j + 9).uniform(0, .05))
def thump(a=.25): tt = np.arange(int(.25 * SR)) / SR; return np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 18) * a
def whoosh(a=.06): return noise(.35, 600, 4000, a, seed=77)
def bell(a=.07):
    tt = np.arange(int(3 * SR)) / SR; return sum(np.sin(2 * np.pi * 520 * r * tt) / (i + 1) for i, r in enumerate((1, 2.4, 3.0, 4.2))) * np.exp(-tt * 1.6) * a
def chime(a=.06):
    tt = np.arange(int(.9 * SR)) / SR; return (np.sin(2 * np.pi * 784 * tt) * (tt < .3) + np.sin(2 * np.pi * 1047 * tt) * (tt >= .3)) * np.exp(-(tt % .3) * 6) * a
def tick(a=.04): tt = np.arange(int(.03 * SR)) / SR; return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 200) * a
def crash(a=.2):   # a plate breaking: a bright noise burst + shards
    y = noise(.6, 1500, 9000, a, decay=9, seed=41)
    for j in range(7): y[int((.05 + j * .06) * SR):][:int(.04 * SR)] += noise(.04, 3000, 9000, a * .5, decay=120, seed=50 + j)
    return y
def cough(x):
    for j, dx in enumerate((0, .35, .62)): put(sfx, noise(.22, 200, 1800, .07, decay=14, seed=60 + j), x + dx)
def spill(x, a=.05):   # a glass tipping and milk splashing
    tt = np.arange(int(.06 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 1900 * tt) * np.exp(-tt * 60) * a * 1.4, x)
    put(sfx, noise(.7, 300, 3000, a, decay=5, seed=91), x + .08)
def dribble(x, n=5):
    for j in range(n): put(sfx, thump(.16), x + j * .42)
def crickets(t0, t1):
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR
    put(sfx, np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 14 * tt) > .6) * (np.sin(2 * np.pi * .7 * tt) > -.2) * .006, t0)
def engine(d, a=.035, seed=3):   # an idling jeepney: low rumble with a chug
    n = int(d * SR); tt = np.arange(n) / SR; r = noise(d, 40, 180, a, seed=seed)[:n]
    return r * (1 + .5 * np.sin(2 * np.pi * 9 * tt)) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .4).clip(0)
def horn(a=.05, d=.45): tt = np.arange(int(d * SR)) / SR; return (np.sign(np.sin(2 * np.pi * 330 * tt)) + np.sign(np.sin(2 * np.pi * 415 * tt))) * .5 * np.minimum(1, (d - tt) / .05) * a
for k in ['1a', '1b', '1c', '1d', '5a', '5b', '5c', '5d', '5e', '5f', '5g', '6a', '6b', '6c', '6e', '6f', '6g', '6i', '7a', '7b', '7c', '7d', '7e', '7f']: crickets(st(k), en(k))   # the wake at night
put(sfx, thump(.3), st('1b') + .05)                                                       # crash zoom
put(sfx, noise(.6, 1200, 6000, .03, seed=12), st('1e') + .3)                              # the note on the tin
put(sfx, noise(S['2e']['dur'], 1500, 7000, .012, seed=5), st('2e'))                       # rain on the roof
for j in range(5): put(sfx, tick(.05), st('2g') + .5 + j * .12)                           # coins in the tin
for j in range(3): put(sfx, tick(.06), st('2h') + .6 + j * .15)
put(sfx, noise(S['3a']['dur'], 300, 2500, .006, seed=4), st('3a'))                        # office hum
put(sfx, ring(.05), st('3c') + .2)                                                         # Lola calling
put(sfx, buzz(), st('3h') + .3)
put(sfx, ring(.05), st('4a') + .1)                                                         # the neighbour's call
put(sfx, engine(S['4b']['dur'], .03), st('4b'))                                            # the bus home
for k in ['4c', '4d', '4e', '4f']:
    for j in range(int(S[k]['dur'] / .9)): put(sfx, tick(.025), st(k) + .3 + j * .9)       # hospital monitor
put(sfx, bell(.04), st('4g') + .6)
put(sfx, thump(.3), st('5d') + .05); put(sfx, thump(.3), st('5e') + .05)                  # crash zooms
put(sfx, noise(.5, 600, 3000, .03, seed=17), st('6a') + .3)                               # the lid
for j in range(4): put(sfx, tick(.05), st('6a') + .5 + j * .1)
put(sfx, noise(.6, 1200, 6000, .03, seed=13), st('6b') + .4); put(sfx, noise(.8, 1200, 6000, .035, seed=14), st('6c') + .1)   # envelopes, the letter
put(sfx, noise(.6, 1200, 6000, .03, seed=15), st('6h') + .1)
put(sfx, noise(S['7g']['dur'], 2000, 8000, .006, seed=8), st('7g'))                       # sinigang simmering
put(sfx, ring(.05), st('8e') + .2)                                                         # "Tawagan mo siya ngayon"
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
