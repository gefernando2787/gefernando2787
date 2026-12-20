# Audio mix for "Utang na Loob": narration (audio/<shot>.wav, mother and daughter made female by fem.py) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the shout (3d-3e), the empty kitchen (5a) and 6p.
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
#   1a-1b: no music under the shouting
bed(st('1c'), en('1c'), D, start=68.0, fin=1.0, fout=.6, gain=.4)           # "...bago ko nalaman ang totoo"
bed(st('2a'), en('2e'), W, fin=.5, fout=.8, gain=.6)                       # the eldest; board exam; first salary
bed(st('2f'), en('2l'), D, fin=.6, fout=.8, gain=.5)                       # "Anak, padala"; the coins
bed(st('3a'), en('3d'), W, start=104.8, fin=.5, fout=.8, gain=.7)           # Miguel, the proposal
bed(st('3e'), en('4c'), D, start=39.0, fin=.6, fout=.4, gain=.38)           # telling Mama; the dinner turns cold
#   4d-4g: silence on the fight
bed(st('4h'), en('4k'), D, start=68.0, fin=1.0, fout=.8, gain=.5)           # the door; the dorm; one week
bed(st('5a'), en('5d'), D, start=39.0, fin=.5, fout=.5, gain=.35)           # the collectors
bed(st('5e'), en('5g'), D, start=68.0, fin=.6, fout=.6, gain=.45)           # the notebook
bed(st('5h'), en('5i'), W, start=104.8, fin=.5, fout=.6, gain=.4)           # 2019 flashback
#   5j: silence, Rica sobs
bed(st('5k'), en('5m'), D, start=39.0, fin=.6, fout=.6, gain=.45)           # Papa tells the truth
bed(st('6a'), en('6d'), D, start=68.0, fin=.6, fout=.6, gain=.48)           # Mama breaks down
bed(st('6e'), en('6f'), W, fin=.8, fout=.6, gain=.55)                      # the hug
bed(st('7a'), en('7b'), W, start=104.8, fin=.5, fout=.4, gain=.6)           # counting the debt, the co-op
bed(st('7c'), en('7d'), P, start=10.2, fin=.3, fout=.6, gain=.5)            # kakanin online
bed(st('7e'), en('7k'), W, fin=.6, fout=.8, gain=.65)                      # Mama sleeps; the wedding
bed(st('7l'), T, W, start=104.8, fin=.8, fout=3.5, gain=.8)                # the lesson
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
put(sfx, thump(.3), st('1a') + .1); put(sfx, thump(.25), st('1b') + .1)                  # the shouting
clap(st('2c') + .4, 2.5)                                                                    # pinning ceremony
put(sfx, pop(.07), st('2g') + .2); put(sfx, pop(.07), st('2g') + .9)                       # "Anak, padala" messages
put(sfx, ring(.05), st('2h') + .1)                                                          # Mama calls
for j in range(6): put(sfx, noise(.03, 3000, 8000, .03, decay=150, seed=70 + j), st('2l') + .4 + j * .45)   # counting coins
put(sfx, noise(en('3d') - st('3a'), 300, 2500, .012, seed=5), st('3a'))                     # cafe murmur
for j in range(4): put(sfx, noise(.02, 2500, 7000, .02, decay=200, seed=80 + j), st('4a') + .3 + j * .7)  # spoons on plates
put(sfx, thump(.3), st('4d') + .05); put(sfx, thump(.32), st('4e') + .05); put(sfx, thump(.28), st('4f') + .05)
put(sfx, crash(.22), st('4g') + .1); put(sfx, thump(.4), st('4g') + S['4g']['dur'] * .55)  # the plate; the door
cough(st('4h') + .6); cough(st('4h') + 2.6)                                                 # Papa coughing
put(sfx, pop(.06), st('4j') + .2)
for j in range(3): put(sfx, thump(.12), st('5a') + 1.0 + j * .3)                           # knocking at the gate
put(sfx, noise(.8, 1000, 5000, .03, seed=12), st('5c') + .2)                                # the envelope
put(sfx, noise(.7, 1200, 6000, .03, seed=13), st('5e') + .6)                                # pulling out the notebook
put(sfx, noise(.5, 1200, 6000, .025, seed=14), st('5g') + .1)                               # page turn
cough(st('5k') + .2)
put(sfx, noise(2.0, 2000, 7000, .015, seed=15), st('7c') + .2)                              # kakanin steaming
put(sfx, pop(.07), st('7d') + .2)
put(sfx, bell(.06), st('7f') + .2)                                                          # church bell
clap(st('7j') + .3, 3.0)                                                                    # the wedding applause
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
