# Audio mix for "Magkaibigan": narration (audio/<shot>.wav) + original piano score (score.wav from compose.py: light / dark / warm parts,
# looped with crossfades) + soft SFX -> mix.wav. Music drops out in 3b (the last message).
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
sr, song = wf.read('score.wav'); song = song.mean(1).astype(np.float64) / 32768   # original score from compose.py
L, D, W = (1.0, 27.6), (27.7, 54.3), (54.4, 81.0)   # light office / dark alter / warm rooftop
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
bed(0, en('1b'), W, fin=.8, fout=1.2, gain=.6)                          # hook: the wedding, the empty best-man spot
bed(st('2a'), en('2e'), L, fin=1.0, fout=1.5, gain=.85)                  # Iligan childhood, puasa, Pasko, Hari Raya, college
bed(st('2f'), en('2f'), D, fin=1.0, fout=1.0, gain=.55)                  # Papa's wake
bed(st('3a'), en('3a'), D, start=36, fin=1.0, fout=.8, gain=.55)         # Mayo 2017
#   3b: silence on "Iyon na ang huli"
bed(st('3c'), en('3f'), D, start=41, fin=1.5, fout=1.5, gain=.6)          # the bench, the calls, the years, Ramadan at work
bed(st('4a'), en('4d'), L, start=14, fin=1.5, fout=1.0, gain=.55)         # the search
bed(st('4e'), en('4e'), W, fin=1.0, fout=1.0, gain=.7)                    # video call
bed(st('5a'), T, W, start=60, fin=1.2, fout=4.0, gain=.85)               # the wedding to the end
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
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
for j in range(3): put(sfx, bell(), st('1a') + .4 + j * 1.3)                               # church bells
put(sfx, noise(en('2a') - st('2a'), 300, 2500, .018, seed=5), st('2a'))                     # schoolyard chatter
put(sfx, noise(S['2f']['dur'], 2500, 6000, .012, seed=6), st('2f'))                          # crickets at the wake
put(sfx, pop(), st('3a') + .5)                                                              # "Lilikas daw kami"
for j in range(2): put(sfx, ring(), st('3d') + .3 + j * 1.7)                                # calls that never connect
put(sfx, pop(.08), st('4c') + .6)                                                           # the group post
for k, d in (('4c', 2.5), ('4c', 3.1)): put(sfx, thump(.2), st(k) + d)                      # heartbeat
put(sfx, pop(.08), st('4d') + .4); put(sfx, pop(.08), st('4d') + 3.6)                       # message, reply
put(sfx, chime(), st('4e') + .2)                                                            # video call
put(sfx, noise(.9, 200, 1500, .05, seed=8), st('5a') + .2)                                  # church door
clap(st('5b') + .8, 2.0); clap(st('5f') + S['5f']['dur'] - 3.2, 2.5)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
