# Audio mix for "Almost Tayo": narration (audio/<shot>.wav) + "Panaginip" instrumental (music/panaginip.wav,
# cut into three beds that follow the story; it stops on the two gut-punch lines) + a few soft SFX -> mix.wav
import json, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
sr, song = wf.read('music/panaginip.wav'); assert sr == SR; song = song.mean(1).astype(np.float64) / 32768; SL = len(song) / SR
music = np.zeros(N); sfx = np.zeros(N)
def put(buf, y, x):
    i = int(x * SR)
    if i >= N: return
    e = min(N, i + len(y)); buf[i:e] += y[:e - i]
def bed(t0, t1, src0, fin=1.0, fout=1.5, gain=1.0):
    n = int((t1 - t0) * SR); a = int(src0 * SR); y = song[a:a + n].copy(); n = len(y); tt = np.arange(n) / SR
    y *= np.minimum(1, tt / fin) * np.minimum(1, (n / SR - tt) / fout).clip(0) * gain; put(music, y, t0)
bed(0, st('4c') + 6.1, 0, fin=.3, fout=.25)                         # intro, chorus at the playlist, hopeful build; stops on "Sinagot ko na si Paulo"
bed(st('4d'), st('6b') + .4, 36, fin=2.5, fout=.3, gain=.8)        # back in softly after the silence beat; louder section lands on the party
bed(st('6c'), st('7a') + .5, 40, fin=1.5, fout=1.0, gain=.7)       # after "Ang tagal mo": quiet piano under the breakdown
i0, i1 = int(st('7a') * SR), int(en('7a') * SR)
bed(st('7a'), T, SL - (T - st('7a')), fin=1.0, fout=3.0)           # last chorus from his earphones (7a), then full to the end
music[i0:i1] = ss.lfilter(*ss.butter(2, 1800 / (SR / 2)), music[i0:i1]) * 1.2
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
music *= .55 * (1 - .6 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def pop(a=.12): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def tick(a=.12, seed=1): tt = np.arange(int(.03 * SR)) / SR; return np.random.default_rng(seed).normal(0, 1, len(tt)) * np.exp(-tt * 300) * a
for k in ['1b', '2d', '5c', '7c']: put(sfx, noise(en(k) - st(k), 60, 500, .05, seed=hash(k) % 99), st(k))   # city hum
for j in range(14): put(sfx, tick(.1, j), st('3c') + 2.9 + j * .14)                                        # typing
for j in range(14): put(sfx, tick(.08, j + 20), st('3c') + 6.4 + j * .1)                                  # backspace
x = st('3a')
while x < en('3f') - 1: put(sfx, noise(3.2, 150, 1800, .06, seed=int(x * 10)), x); x += 2.6               # waves
put(sfx, pop(), st('4a') + .3); put(sfx, pop(.16), st('4c') + 6.0)
put(sfx, noise(.06, 500, 4000, .3, decay=60, seed=3), st('4f') + 3.0)                                     # light switch
tt = np.arange(int(.08 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 1600 * tt) * np.exp(-tt * 40) * .15, st('7b') + 1.4)   # DELETE tap
mix = voice + music + sfx * .8
fo = int(2.5 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
