# Audio mix for "Isang Daang Araw": narration (audio/<shot>.wav) + "Panaginip" instrumental (music/panaginip.wav,
# cut into three beds that follow the story) + a few soft SFX -> mix.wav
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
bed(0, st('3a') + .8, 0, fin=.3)                                  # intro, verse, first chorus over the meet-cute and wedding; out at the hospital
bed(st('3c') - .5, st('4e') + 1.0, 36, fin=2.0, fout=2.0, gain=.9)   # quiet piano under the notebook and montage
bed(st('4e'), st('5c') + 1.0, 38, fin=2.0, fout=2.5, gain=.8)      # same quiet section again through Day 87
bed(st('6a'), T, SL - (T - st('6a')), fin=2.5, fout=3.0)          # Day 101 to the end: last chorus lands on Carla's video (6d)
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
music *= .55 * (1 - .6 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
put(sfx, noise(.5, 300, 3000, .25, decay=6, seed=2), st('2a') + 2.5)              # coffee splash
put(sfx, noise(en('2c') - st('2c'), 80, 3000, .08, seed=11), st('2c'))            # first-date rain
put(sfx, noise(3.0, 2000, 8000, .05, seed=5), st('4a') + .5)                       # sizzle
put(sfx, noise(en('5d') - st('5c'), 80, 3000, .12, seed=12), st('5c'))            # Day 100 rain
tt = np.arange(int(.12 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 1000 * tt) * .05, st('4f') + 2.0)   # REC beep
tt = np.arange(int(.08 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 1600 * tt) * np.exp(-tt * 40) * .15, en('6c') - .8)  # tap
mix = voice + music + sfx * .8
fo = int(2.5 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
