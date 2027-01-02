# Audio mix for "Dalawang Mukha": narration (audio/<shot>.wav) + original piano score (score.wav from compose.py: light / dark / warm parts,
# looped with crossfades) + soft SFX -> mix.wav. Music drops out in 2e, 3d and 4b.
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
bed(0, en('1b'), D, fin=.5, fout=1.0, gain=.6)                         # hook: two faces
bed(st('2a'), en('2d') + .4, L, fin=.6, fout=1.2, gain=.9)               # Carlo at the office
#   2e: music stops (Paolo annoyed, dip to black)
bed(st('3a'), en('3c'), D, fin=1.5, fout=.6, gain=.6)                    # the alter account
#   3d: silence on "Si Carlo"
bed(st('3e'), en('4a'), D, start=41, fin=1.5, fout=1.0, gain=.7)         # his reasons, the memories, the screenshot
#   4b: silence while he decides
bed(st('4c'), en('4d'), W, fin=1.5, fout=1.0, gain=.5)                   # he messages Carlo instead
bed(st('5a'), T, W, fin=1.5, fout=4.0, gain=.85)                         # coffee, rooftop, the last post, the lesson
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
put(sfx, pop(), st('1a') + .5); put(sfx, pop(.08), st('1a') + 2.8)                       # notification pings
for j in range(10): put(sfx, noise(.03, 1500, 6000, .04, decay=120, seed=20 + j), st('1b') + .3 + j * .22)   # office keyboard
clap(st('2c') + .3)
put(sfx, pop(.07), st('2d') + .6)                                                         # like
for j in range(3): put(sfx, noise(.12, 1000, 5000, .05, seed=40 + j), st('3a') + .8 + j * .9)   # scroll swipes
for k, d in (('3c', .4), ('3c', 1.1), ('3d', .1), ('3d', .8)): put(sfx, thump(), st(k) + d)   # heartbeat
for j in range(14): put(sfx, noise(.04, 1500, 6000, .06, decay=120, seed=60 + j), st('4a') + 1.2 + j * .16 + (j % 3) * .03)   # typing
for j in range(10): put(sfx, noise(.03, 1200, 4000, .05, decay=160, seed=90 + j), st('4b') + 8.3 + j * .09)   # backspace
for j in range(3): put(sfx, pop(.08), st('4c') + .4 + j * 1.0)                            # message sent
for k in ('5b', '5c', '6a'): put(sfx, noise(S[k]['dur'], 200, 1200, .035, seed=hash(k) % 100), st(k))   # rooftop wind
put(sfx, pop(.08), st('5d') + .5)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
