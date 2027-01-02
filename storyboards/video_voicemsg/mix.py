# Audio mix for "Ang Huling Voice Message": narration (audio/<shot>.wav) + synthesized piano/cello score + simple SFX -> mix.wav
import json, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
for k in ['7b', '11a', '11b']:
    if k in S:
        i0, i1 = int(S[k]['start'] * SR), int((S[k]['start'] + S[k]['dur']) * SR)
        voice[i0:i1] = ss.lfilter(*ss.butter(2, [300 / (SR / 2), 3400 / (SR / 2)], 'band'), voice[i0:i1]) * 1.6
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
lay(sad, 0, st('2a'), .6)
lay(warm, st('2a'), st('3a'), 1.0, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
lay(sad, st('3a'), st('4a'), .8)
lay(sad, st('4c'), st('6a'), .9, mel=mel_sad)                      # 4a–4b: storm then silence
lay(sad, st('6a'), st('7b'), .75)
lay(warm, st('7b'), st('8a'), 1.0, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
lay(sad, st('8a'), st('9b'), .7)
lay(sad, st('9b'), st('11a'), .95, mel=mel_sad)
lay(warm, st('11a'), T + 1, 1.2, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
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
for k in range(int((st('1b') - .2) / .5)): put(sfx, tick(.3 if k % 2 else .2), k * .5)
put(sfx, ding(), st('1b') + .3); put(sfx, buzz(), st('1b') + .35)
put(sfx, horn(), st('2a') + .4); waves(st('2a'), st('3a'), .06); waves(st('3a'), st('4a'), .1)
put(sfx, noise(st('4b') - st('4a'), 80, 3000, .25, seed=11), st('4a'))                     # storm + rain
for x in [st('4a') + .8, st('4a') + 2.6]: put(sfx, noise(2.0, 30, 400, .9, decay=1.6, seed=12), x)  # thunder
for j in range(2): put(sfx, ring(), st('4b') + .3 + j * 2.0)
put(sfx, ding(), st('7a') + .4)
for j in range(3): put(sfx, ding(1318.5 + j * 200, .15), st('8a') + .5 + j * 1.6)
put(sfx, noise(.25, 1500, 6000, .15, seed=3), st('8b') + S['8b']['dur'] - .8)              # send whoosh
for j in range(3): put(sfx, pop(), st('8c') + .5 + j * 1.4)
for j in range(3): put(sfx, knock(), st('9a') + .3 + j * .28)
waves(st('11a'), T, .1)
mix = voice + music * .85 + sfx * .8
fo = int(2.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
