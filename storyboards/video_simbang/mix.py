# Audio mix for "Simbang Gabi": narration (audio/<shot>.wav, Lolo voiced by voices.py) + original Christmas score (score.wav from compose.py: music box + piano + bells;
# A warm / B sad / C hopeful, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the ninth night (5a-5e).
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
song = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'music/bg.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)   # user's background track (music/bg.mp3, not in git), unaltered, looped
L = round(len(song) / SR - .05, 2); A = B = C = (0.0, L)   # one 25.6 s track: every bed loops the whole clip
def tile(part, n, start=0.0, xf=1.5):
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
bed(st('1a'), en('1d'), B, fin=1.5, fout=.8, gain=.4)                       # hook: the whisper, "hindi nagising", the paper
bed(st('2a'), en('2f'), A, fin=.8, fout=.8, gain=.5)                        # childhood with Lolo (sepia)
bed(st('3a'), en('3b'), B, fin=.6, fout=.5, gain=.35)                       # call center, coming home
bed(st('3c'), en('3g'), A, fin=.8, fout=.6, gain=.4)            # the first nights
#   3h: silence, "Kayo na lang."
bed(st('3i'), en('3j'), B, fin=.6, fout=.5, gain=.38)           # Lolo walks alone; puto on the table
bed(st('3k'), en('4g'), A, fin=.6, fout=.6, gain=.45)                       # the nights together
bed(st('4h'), en('4i'), C, fin=.6, fout=1.2, gain=.45)          # the parol: "Kumpleto na tayo"
#   5a-5e: silence, the ninth night
bed(st('5f'), en('6c'), B, fin=1.0, fout=.6, gain=.38)                      # the doctor, Bisperas, the paper
bed(st('6d'), T, C, fin=1.2, fout=3.5, gain=.55)                            # Lolo's wish, the promise, "Gising na"
w_ = int(.3 * SR); c_ = np.cumsum(np.concatenate([np.zeros(w_ // 2 + 1), np.abs(voice), np.zeros(w_)])); env = (c_[w_:w_ + N] - c_[:N]) / w_   # 0.3 s moving average; env /= env.max() + 1e-9
music *= .15 / (np.abs(song).max() + 1e-9) * (1 - .7 * np.clip(env * 4, 0, 1))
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
for k in ['1a', '3c', '3d', '3e', '3h', '5a', '5b', '7c', '7d']: crickets(st(k), en(k))      # 3:30 AM
for k in ['3c', '5a']:
    for j in range(int(S[k]['dur'])): put(sfx, tick(.03), st(k) + .2 + j)                   # the clock
for k, dx in [('1a', .1), ('3d', .1), ('7c', .2)]: put(sfx, tick(.05), st(k) + dx)        # flashlight click
put(sfx, bell(.05), st('1b') + .2)
put(sfx, thump(.3), st('1c') + .05); put(sfx, whoosh(.05), st('1c'))                      # crash: he did not wake up
put(sfx, noise(.6, 1200, 6000, .03, seed=12), st('1d') + .3)                              # the paper
for j in range(4): put(sfx, tick(.03), st('2b') + .4 + j * .5)                            # bamboo
put(sfx, bell(.045), st('2c') + .3)
put(sfx, noise(S['3a']['dur'], 300, 2500, .006, seed=4), st('3a'))                        # office hum
put(sfx, noise(.5, 600, 4000, .02, seed=33), st('3e') + .3)                               # blanket
put(sfx, bell(.04), st('3i') + .4)
put(sfx, noise(S['4a']['dur'], 200, 1500, .012, seed=21), st('4a'))                       # cold wind
put(sfx, bell(.045), st('4d') + .2)
put(sfx, whoosh(.03), st('5b') + .4)
put(sfx, thump(.3), st('5d') + .05)                                                      # "'Lo, gising na!"
put(sfx, bell(.05), st('6a') + .3)
put(sfx, noise(.6, 1200, 6000, .03, seed=13), st('6b') + .6); put(sfx, noise(.8, 1200, 6000, .035, seed=14), st('6c') + .1)
put(sfx, bell(.05), st('7e') + .2); put(sfx, bell(.04), st('7g') + .4)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
