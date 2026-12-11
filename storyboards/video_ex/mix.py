# Audio mix for "Ang Ex na Ikakasal": narration (audio/<shot>.wav) + "Panaginip" instrumental (music/panaginip.wav,
# cut into beds that follow the story; quiet during the fights, chorus on the nod at the wedding) + soft SFX -> mix.wav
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
bed(0, st('3a') + .6, 0, fin=.3, fout=2.0)                          # intro, verse at college, chorus 1 on the graduation, the notebook
bed(st('3a') + .4, en('3f'), 36, fin=2.5, fout=1.5, gain=.45)      # the fights: quiet piano only, dips out before "Dalawang taon"
bed(st('4a'), st('5b') + .3, 40, fin=2.0, fout=.8, gain=.6)        # two years, the invitation, the church
bed(st('5b'), en('5f'), 70, fin=.6, fout=1.5)                       # doors open: build into chorus 2 on Trish's smile and nod (5d)
bed(st('6a'), st('7a') + .5, 44, fin=1.5, fout=1.0, gain=.6)       # the thank-you chat, the memory box
bed(st('7a'), T, SL - (T - st('7a')), fin=1.0, fout=3.0)           # last chorus at the sea to the end
env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); env /= env.max() + 1e-9
music *= .55 * (1 - .6 * np.clip(env * 4, 0, 1))
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def pop(a=.12): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def tick(a=.12, seed=1): tt = np.arange(int(.03 * SR)) / SR; return np.random.default_rng(seed).normal(0, 1, len(tt)) * np.exp(-tt * 300) * a
def paper(seed): return noise(.35, 1500, 7000, .08, seed=seed)
put(sfx, paper(1), st('1a') + .2); put(sfx, paper(2), st('4c') + .6); put(sfx, paper(3), st('4d') + .2)          # envelope / invitation
put(sfx, pop(), st('2e') + .3); put(sfx, pop(), st('6a') + .3); put(sfx, pop(.1), st('6a') + 5.5)               # Messenger pops
put(sfx, noise(.25, 60, 400, .5, decay=18, seed=5), en('3e') - .4)                                            # door shuts
tt = np.arange(int(3.5 * SR)) / SR; bell = sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(392, 1), (784, .4), (1175, .2)]) * np.exp(-tt * 1.2) * .06
put(sfx, bell, st('5a') + .2)                                                                                 # church bell
put(sfx, noise(1.6, 40, 300, .18, seed=7), st('5b'))                                                          # big doors open
for j in range(10): put(sfx, noise(.05, 800, 5000, .12, decay=80, seed=40 + j), st('5f') + 1.2 + j * .32)     # soft clapping
x = st('7a')
while x < en('7a') - 1: put(sfx, noise(3.2, 150, 1800, .05, seed=int(x * 10)), x); x += 2.6                    # waves
mix = voice + music + sfx * .8
fo = int(2.5 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
