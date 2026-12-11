# Audio mix for "Kaibigan": narration (audio/<shot>.wav) + sad piano bed (music/bgm.mp3, 44 s, quiet 0-20.5 s, fuller 21-43.7 s,
# looped with crossfades) + soft SFX -> mix.wav. No music from Tita's call to "Hindi ko na kaya"-adjacent beats where noted.
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
song = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'music/bgm.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
SOFT, FULL = (0.0, 20.5), (21.0, 43.6)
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
bed(0, st('3a') + .3, SOFT, fin=.5, fout=2.0, gain=1.0)              # hook, memories of Rica, the tired nights
bed(st('3a'), en('4c'), SOFT, start=8, fin=2.0, fout=1.0, gain=.45)   # that night, the morning, the calls: thin and tense
#   4d-5a: no music (Tita's call, the shock)
bed(st('5b'), en('5e'), SOFT, start=2, fin=2.5, fout=2.0, gain=.7)    # the memory in the hallway, missed calls, the last message, crying
bed(st('6a'), T, FULL, fin=2.5, fout=4.0, gain=.9)                     # after: flowers, 2 AM again, the lesson, helpline card
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
music *= .5 / (np.abs(song).max() + 1e-9) * (1 - .55 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def pop(a=.1): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def buzz(d=.7, a=.08): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * 170 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0) * np.sin(np.pi * tt / d) * a
def ring(a=.06): tt = np.arange(int(1.6 * SR)) / SR; return (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * (tt < 1.2) * a
for k in ('1a', '3a'):
    x = st(k)
    while x < en(k) - .2: put(sfx, noise(.03, 2000, 8000, .08, decay=300, seed=int(x * 7)), x); x += 1.0   # clock ticking
put(sfx, pop(), st('1a') + .4); put(sfx, pop(), st('2e') + .3); put(sfx, pop(), st('3a') + .3); put(sfx, pop(.08), st('3a') + 3.5)
for j in range(18): put(sfx, noise(.04, 1500, 6000, .07, decay=120, seed=60 + j), st('3b') + .4 + j * .17 + (j % 4) * .03)   # angry typing
put(sfx, pop(.08), st('3c') + .3); put(sfx, pop(), st('3d') + .3); put(sfx, pop(.08), st('3d') + 1.4)
for j in range(3): put(sfx, buzz(), en('3e') - 3.0 + j * 1.0)                     # the phone buzzing while she sleeps (plant)
for j in range(2): put(sfx, ring(), st('4b') + .8 + j * 2.0)                       # ringing
put(sfx, ring(.05), st('4c') + .2)
tt = np.arange(int(4 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 3900 * tt) * np.minimum(1, tt / .5) * np.minimum(1, (4 - tt) / 1.5) * .012, st('5a'))  # shock ring
put(sfx, noise(.2, 80, 600, .35, decay=20, seed=9), st('5a') + .9)                 # phone drops
for j in range(2): put(sfx, buzz(.5, .06), st('5c') + .3 + j * .8)                 # payoff: the missed calls
put(sfx, pop(.08), st('5d') + .4); put(sfx, pop(.08), st('6c') + .3); put(sfx, pop(.07), st('6c') + 2.2)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
