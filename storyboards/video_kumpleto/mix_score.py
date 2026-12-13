# Audio mix for "Kumpleto": narration (audio/<shot>.wav) + original Christmas score (score.wav from compose.py: A warm music box,
# B sad, C hopeful; looped with crossfades, ducked under the voice) + SFX (timer beeps, shutter, chime, monitor, paper) -> mix.wav
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
sr, song = wf.read('score.wav'); song = song.mean(1).astype(np.float64) / 32768   # original score from compose.py
A, B, C = (1.0, 27.6), (27.7, 54.2), (54.3, 81.0)
music = np.zeros(N); sfx = np.zeros(N)
def tile(part, n, start=None, xf=1.0):
    a, b = int(part[0] * SR), int(part[1] * SR); chunk = song[a:b]; f = int(xf * SR); out = np.zeros(n + len(chunk)); ramp = np.linspace(0, 1, f)
    off = int(((start if start is not None else part[0]) - part[0]) * SR); pos = -off
    while pos < n:
        c = chunk.copy(); c[:f] *= ramp; c[-f:] *= ramp[::-1]; lo = max(0, pos); out[lo:pos + len(c)] += c[lo - pos:]; pos += len(c) - f
    return out[:n]
def put(buf, y, x):
    i = int(x * SR)
    if i >= N: return
    e = min(N, i + len(y)); buf[i:e] += y[:e - i]
def bed(t0, t1, part, start=None, fin=1.0, fout=1.5, gain=1.0):
    n = int((t1 - t0) * SR); y = tile(part, n, start); tt = np.arange(n) / SR
    y *= np.minimum(1, tt / fin) * np.clip((n / SR - tt) / fout, 0, 1) * gain; put(music, y, t0)
bed(0, st('2a') + .5, B, start=27.7, fin=.8, fout=1.5, gain=.7)        # hook: 6 vs 3, the empty sofa: sad
bed(st('2a'), en('3b'), A, fin=1.5, fout=1.5, gain=1.0)               # Pasko 1996 to 2003: warm music box nostalgia
bed(st('3c'), en('3h'), B, fin=2.0, fout=2.0, gain=.8)                # Lola's chair, the years, Nanay, video call, hospital
#   3i (empty sala), 4a (no one wants to sit): no music
bed(st('4b'), en('4c'), B, start=41.0, fin=2.5, fout=1.0, gain=.55)   # the envelope, Tatay's letter
bed(st('4c') + (en('4c') - st('4c')) * .6, T, C, fin=4.0, fout=4.0, gain=1.0)  # rises at the end of the letter, hug, photo 2026, the lesson
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
music *= .22 / (np.abs(song).max() + 1e-9) * (1 - .7 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def beep(f=2000, d=.07, a=.05): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.minimum(1, (d - tt) / .01) * a
def shutter(a=.25): return noise(.05, 1500, 9000, a, decay=90, seed=3)[:int(.05 * SR)] + np.concatenate([np.zeros(int(.07 * SR)), noise(.06, 800, 6000, a * .8, decay=70, seed=4)])[:int(.05 * SR)]
def click(a=.25): y = np.zeros(int(.2 * SR)); c = noise(.04, 1500, 9000, a, decay=120, seed=3); y[:len(c)] += c; d = noise(.05, 700, 5000, a * .8, decay=90, seed=4); y[int(.08 * SR):int(.08 * SR) + len(d)] += d; return y
def timer(t0, dur):
    x, gap = t0, .5
    while x < t0 + dur: put(sfx, beep(), x); x += gap; gap = max(.12, gap * .82)
timer(st('2c') + .6, 3.6); put(sfx, click(), en('2c') - .15)
for k in ('3a', '3b', '3d', '3e', '3f'): put(sfx, click(.18), st(k) + .1)
put(sfx, click(), st('2d') + .05)
tt = np.arange(int(.6 * SR)) / SR; chime = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 6) * a for f, a in [(880, .05), (1320, .04)]); put(sfx, chime, st('3g') + .2); put(sfx, click(.15), en('3g') - .6)
x = st('3h') + .3
while x < en('3h') - .3: put(sfx, beep(1000, .09, .025), x); x += 1.0                                  # hospital monitor
put(sfx, noise(.6, 1500, 7000, .05, seed=21), st('4b') + .8); put(sfx, noise(.7, 1500, 7000, .05, seed=22), st('4c') + .2)   # envelope, letter
timer(st('4f') + .5, 3.6); put(sfx, click(), st('4g') + .05)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
