# Audio mix for "Seen Zone": narration (audio/<shot>.wav) + synthesized piano/cello score + simple SFX -> mix.wav
import json, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
rng = np.random.default_rng(7)
def note(f, dur, a=.2, att=.8, rel=1.2):
    n = int(dur * SR); tt = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * f * 2 * tt + .3) + .15 * np.sin(2 * np.pi * f * 3 * tt + 1) + .2 * np.sin(2 * np.pi * f * 1.003 * tt)
    return w * np.minimum(1, tt / att) * np.minimum(1, (dur - tt) / rel).clip(0) * a
def pluck(f, a=.06): tt = np.arange(int(1.8 * SR)) / SR; return (np.sin(2 * np.pi * f * tt) + .3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 2.2) * np.minimum(1, tt / .005) * a
music = np.zeros(N); sfx = np.zeros(N)
def put(buf, y, x):
    i = int(x * SR)
    if i >= N: return
    e = min(N, i + len(y)); buf[i:e] += y[:e - i]
A2, C3, D3, E3, F2, G2 = 110, 130.8, 146.8, 164.8, 87.3, 98
sad = [[A2, E3, A2 * 2, C3 * 2], [F2, C3, F2 * 2, A2 * 2], [C3, G2 * 2, C3 * 2, E3 * 2], [G2, D3, G2 * 2, D3 * 2]]
warm = [[C3, G2 * 2, C3 * 2, E3 * 2], [G2, D3, G2 * 2, D3 * 2], [A2, E3, A2 * 2, C3 * 2], [F2, C3, F2 * 2, A2 * 2]]
def lay(prog, t0, t1, gain=1.0, bar=3.6, mel=None):
    k = 0; x = t0
    while x < t1 - .5:
        for f in prog[k % 4]: put(music, note(f, bar + 1.4, .06 * gain), x)
        if mel: [put(music, pluck(m * 2, .05 * gain), x + j * bar / len(mel[k % 4])) for j, m in enumerate(mel[k % 4])]
        x += bar; k += 1
mel_sad = [[E3, C3 * 2, A2 * 2, 0], [F2 * 4, E3 * 2, C3 * 2, 0], [G2 * 4, E3 * 2, C3 * 2, 0], [D3 * 2, G2 * 2, D3 * 2, 0]]
mel_sad = [[m for m in b if m] for b in mel_sad]
mel_sad = [[E3, C3 * 2, A2 * 2, 0], [F2 * 4, E3 * 2, C3 * 2, 0], [G2 * 4, E3 * 2, C3 * 2, 0], [D3 * 2, G2 * 2, D3 * 2, 0]]
mel_sad = [[m for m in b if m] for b in mel_sad]
lay(sad, 0, st('2a'), .6)
lay(warm, st('2a'), st('3a'), 1.0, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])       # flashback: kilig years
lay(sad, st('3a'), st('4a'), .7)
lay(sad, st('4a'), st('6a'), .8)
lay(sad, st('6a'), st('7a'), .9, mel=mel_sad)
lay(sad, st('7a'), st('8c'), 1.0, mel=mel_sad)
lay(warm, st('8c'), T + 1, 1.2, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
music = ss.lfilter(*ss.butter(2, 2400 / (SR / 2)), music)
env = np.convolve(np.abs(voice), np.ones(int(.25 * SR)) / int(.25 * SR), 'same'); env /= env.max() + 1e-9
music *= 1 - .55 * np.clip(env * 4, 0, 1)
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def ding(f=1318.5, a=.2): tt = np.arange(int(.5 * SR)) / SR; return (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.exp(-tt * 9) * a
def buzz(d=.4, a=.15): tt = np.arange(int(d * SR)) / SR; return np.sign(np.sin(2 * np.pi * 160 * tt)) * (np.sin(2 * np.pi * 18 * tt) > 0) * a * np.minimum(1, (d - tt) * 20)
def tick(a=.25): tt = np.arange(int(.03 * SR)) / SR; return np.random.default_rng(1).normal(0, 1, len(tt)) * np.exp(-tt * 300) * a
def horn(d=2.2, a=.3): tt = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * 98 * tt) + .6 * np.sin(2 * np.pi * 196 * tt) + .3 * np.sin(2 * np.pi * 147 * tt)) * np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .4) * a / 1.9
def ring(d=1.6, a=.1): tt = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * 880 * tt) + np.sin(2 * np.pi * 1320 * tt)) * (np.sin(2 * np.pi * 4 * tt) > 0) * a
def knock(a=.5): tt = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * 140 * tt) * np.exp(-tt * 45) * a
def pop(a=.15): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def waves(t0, t1, a=.12):
    x = t0
    while x < t1: put(sfx, noise(3.2, 150, 1800, a, seed=int(x * 10)), x); x += 2.6
for k in range(4): put(sfx, tick(.25), st('1b') + .2 + k * .5)
put(sfx, ding(), st('1a') + .5); put(sfx, ding(1046.5, .15), st('3b') + .6)
put(sfx, noise(.25, 1500, 6000, .15, seed=3), st('1c') + 4.6)            # send whoosh
put(sfx, noise(en('2b') - st('2b'), 80, 3000, .12, seed=11), st('2b'))   # rain
waves(st('2c'), en('2c'), .06)
put(sfx, noise(en('2e') - st('2e'), 60, 500, .05, seed=21), st('2e'))    # airport hum
put(sfx, ding(), st('4b') + .4)
for j in range(4): put(sfx, pop(.1), st('4c') + 1.0 + j * 1.3)
put(sfx, noise(.25, 1500, 6000, .15, seed=4), st('5a') + 1.0)
put(sfx, knock(.3), st('5c') + 1.2)                                       # block tap
for j in range(2): put(sfx, ring(), st('6a') + .5 + j * 2.0)
tt = np.arange(int(2.6 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 3100 * tt) * np.minimum(1, (2.6 - tt)) * .025, st('6d'))  # ear ring
for j in range(int((en('6e') - st('6e')) / 1.1)): put(sfx, ding(988, .08), st('6e') + .3 + j * 1.1)  # monitor
put(sfx, noise(en('7a') - st('7a'), 60, 500, .06, seed=22), st('7a'))
waves(st('8c'), T, .08)
mix = voice + music * .85 + sfx * .8
fo = int(2.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
