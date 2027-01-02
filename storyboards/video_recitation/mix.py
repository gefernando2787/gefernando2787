# Audio mix for "Ang Recitation": narration (audio/<shot>.wav, Lola, Mama, Lorna and Ben voiced by voices.py) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the shouts at the wake.
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); WORDS = json.load(open('words_rec.json')); T = tl['total']; N = int(T * SR) + SR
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
bed(st('1a'), en('1c'), D, start=68.0, fin=1.2, fout=.5, gain=.38)            # the stage, 2,000 people
#   1d-1e: no music under the stutter and the laughter
bed(st('1f'), en('1f'), W, start=98.1, fin=.4, fout=.6, gain=.38)            # she is in the front row
bed(st('2a'), en('2h'), D, start=39.0, fin=.8, fout=.6, gain=.38)            # the boy who stutters
bed(st('3a'), en('3e'), P, start=1.0, fin=.6, fout=.4, gain=.32)             # new teacher, bright morning
#   3f-3g: no music under the stutter and the laughter
bed(st('3h'), en('4f'), D, start=68.0, fin=.6, fout=.6, gain=.4)             # the hallway, "hihintayin kita"
bed(st('4g'), en('5b'), W, start=98.1, fin=.6, fout=.6, gain=.4)             # recess lessons, the notebook
bed(st('5c'), en('5f'), D, start=39.0, fin=.6, fout=.4, gain=.36)            # the contest
#   5g-5h: silence under the stutter
bed(st('5i'), en('5j'), D, start=68.0, fin=.4, fout=.4, gain=.3)             # tak tak tak
bed(st('5k'), en('5n'), W, start=104.8, fin=.3, fout=.8, gain=.5)            # he finishes, Jun claps
bed(st('6a'), en('6c'), D, start=68.0, fin=.6, fout=.6, gain=.4)             # the goodbye, the pencil
bed(st('6d'), en('7b'), W, start=98.1, fin=.6, fout=.6, gain=.42)            # growing up, finding her
bed(st('7c'), en('7c'), D, start=39.0, fin=.4, fout=.3, gain=.3)
#   7d: silence under the stutter
bed(st('7e'), en('7f'), D, start=68.0, fin=.5, fout=.4, gain=.3)
bed(st('7g'), T, W, start=98.1, fin=.6, fout=3.5, gain=.6)                    # "hinintay n'yo ako" to the end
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
def laugh(x, d=3.0, n=10, a=.05):   # a class laughing: many short voiced "ha" bursts
    rng = np.random.default_rng(int(x * 10))
    for j in range(int(d * n)):
        f0 = rng.uniform(260, 420); dd = rng.uniform(.09, .16); tt = np.arange(int(dd * SR)) / SR
        h = sum(np.sin(2 * np.pi * f0 * k * tt) / k for k in (1, 2, 3)) * np.sin(np.pi * tt / dd) ** 2 * a * rng.uniform(.4, 1)
        put(sfx, h, x + j / n + rng.uniform(0, .05))
def tak(x, a=.18): tt = np.arange(int(.08 * SR)) / SR; put(sfx, (np.sin(2 * np.pi * 900 * tt) + .5 * np.sin(2 * np.pi * 2300 * tt)) * np.exp(-tt * 70) * a, x)
def crowd(t0, t1, a=.006): put(sfx, noise(t1 - t0, 200, 1500, a, seed=int(t0)), t0)
for k in ['1a', '1b', '1c', '1f', '7c', '7e', '7f']: crowd(st(k), en(k))              # the hall murmurs
put(sfx, thump(.3), st('1d') + .05); laugh(st('1e') + .1, S['1e']['dur'] - .2)          # crash zoom, laughter
put(sfx, bell(.05), st('3a') + .1)                                                       # school bell
put(sfx, thump(.3), st('3f') + .05); laugh(st('3g') + .05, S['3g']['dur'] - .2, a=.06)
put(sfx, bell(.04), st('3h') + .8)
for k in ['4i', '5i', '7f', '7l']:
    for w in S[k]['lines'][:1]:
        pass
def taks(k, a=.18):   # the pencil, timed to the spoken "tak" words
    ws = [w for w in WORDS if st(k) <= w[0] < en(k) and 'tak' in w[2].lower()]
    for w in ws[-3:]: tak(w[0], a)
taks('4i'); taks('5i'); taks('7f'); taks('7l', .14)
put(sfx, thump(.3), st('5g') + .05); laugh(st('5h') + .2, 1.2, n=4, a=.05)               # someone laughs
clap(st('5m') + .9, S['5m']['dur'] + S['5n']['dur'] - 1.2)                               # Jun claps, everyone follows
put(sfx, bell(.04), st('6a') + .2)
put(sfx, noise(.5, 1200, 6000, .03, seed=13), st('6b') + .8)                            # the note
put(sfx, buzz(.5, .06), st('7c') + .3)                                                   # mic feedback-ish hum
put(sfx, thump(.3), st('7d') + .05)
clap(st('7j'), S['7j']['dur'] + S['7k']['dur'] * .3, )                                    # standing ovation
clap(st('7l') + .5, 3.0)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
