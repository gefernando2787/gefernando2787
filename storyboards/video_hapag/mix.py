# Audio mix for "Ang Away sa Hapag": narration (audio/<shot>.wav, Papa, Gab and Ana voiced by voices.py) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on every shout and on "JR?".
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
#   1a: no music under the shout
bed(st('1b'), en('1d'), D, start=68.0, fin=1.0, fout=.5, gain=.38)          # "Boses 'yan ng tatay ko... Ako... anak ko"
bed(st('2a'), en('2c'), D, start=39.0, fin=.8, fout=.6, gain=.42)           # 1996: the quiet house, Papa, the silent table
#   2d-2f: silence on the spilled milk and Papa's shout
bed(st('2g'), en('2j'), D, start=68.0, fin=.6, fout=.6, gain=.45)           # never hugged; 89; the empty seat
#   2k-2l: silence, "Hindi ako katulad mo!"
bed(st('2m'), en('2m'), D, start=39.0, fin=.5, fout=.4, gain=.4)            # leaving home
bed(st('3a'), en('3c'), W, fin=.5, fout=.6, gain=.6)                       # Manila, Ana, Gab is born, the promise
bed(st('3d'), en('4c'), D, start=68.0, fin=.6, fout=.4, gain=.36)           # ignored calls; closure; bills; dinner
#   4d-4g: silence: the milk, the shout, Gab hiding, the mirror
bed(st('4h'), en('4i'), D, start=39.0, fin=.8, fout=.6, gain=.38)           # Ana; JR on the floor
bed(st('5a'), en('5c'), D, start=68.0, fin=.6, fout=.5, gain=.4)            # going home; Papa on the porch
#   5d-5g: silence: "JR?" and the question
bed(st('5h'), en('5i'), D, start=39.0, fin=.8, fout=.6, gain=.38)           # Papa's father; '98
#   5j: silence, "Takot din ako"
bed(st('5k'), en('5m'), W, start=104.8, fin=.6, fout=.6, gain=.5)           # the box; behind the fence
bed(st('6a'), en('6b'), W, fin=.5, fout=.5, gain=.62)                      # the hug
bed(st('7a'), en('7d'), W, start=104.8, fin=.5, fout=.5, gain=.55)          # kneeling before Gab
bed(st('7e'), en('7g'), P, start=10.2, fin=.4, fout=.6, gain=.42)           # spilled milk again, laughing; Sundays
bed(st('7h'), T, W, start=104.8, fin=.6, fout=3.5, gain=.75)               # the lesson
w_ = int(.3 * SR); c_ = np.cumsum(np.concatenate([np.zeros(w_ // 2 + 1), np.abs(voice), np.zeros(w_)])); env = (c_[w_:w_ + N] - c_[:N]) / w_   # 0.3 s moving average; env /= env.max() + 1e-9
music *= .22 / (np.abs(song).max() + 1e-9) * (1 - .7 * np.clip(env * 4, 0, 1))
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
put(sfx, thump(.32), st('1a') + .05); spill(st('1b') + .1, .045)                         # the shout; the spilled milk
for j in range(5): put(sfx, tick(.03), st('2c') + .4 + j * 1.1)                           # spoons in a silent dinner
spill(st('2d') + 1.2, .05); put(sfx, thump(.3), st('2e') + .05)                           # 1996: the milk, Papa's shout
dribble(st('2j') + .2, 6); put(sfx, noise(S['2j']['dur'], 300, 2500, .01, seed=8), st('2j'))  # the game, the crowd
put(sfx, thump(.3), st('2l') + .05); put(sfx, thump(.35), en('2m') - .5)                 # "Hindi ako katulad mo!"; the gate
put(sfx, bell(.06), st('3a') + .1); clap(st('3a') + .6, 2.5)                              # the wedding
put(sfx, ring(.05), st('3d') + .2); put(sfx, ring(.05), st('3d') + 1.9)                   # Papa calling, unanswered
put(sfx, noise(.6, 1200, 6000, .03, seed=12), st('4a') + .2); put(sfx, noise(.6, 1200, 6000, .03, seed=13), st('4b') + .2)   # papers
for j in range(3): put(sfx, tick(.03), st('4c') + .3 + j * .9)
spill(en('4d') - .15, .06); put(sfx, thump(.36), st('4e') + .05)                          # the milk; the shout
put(sfx, whoosh(.04), st('4g') + .1)                                                      # the mirror
crickets(st('5a'), en('5c'))
put(sfx, noise(S['5b']['dur'] * .8, 2000, 6000, .008, seed=22), st('5b') + .3)            # the old radio's static
crickets(st('5e'), en('5h'))
put(sfx, noise(.9, 800, 5000, .035, seed=31), st('5k') + 1.2)                             # the box under the bed
put(sfx, noise(.5, 1200, 6000, .025, seed=32), st('5l') + .3)                             # report cards
spill(st('7e') + .6, .04); spill(st('7g') + .4, .04)                                      # the milk again, now laughing
for j in range(4): put(sfx, tick(.025), st('7i') + .3 + j * .8)                           # Sunday lunch
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
