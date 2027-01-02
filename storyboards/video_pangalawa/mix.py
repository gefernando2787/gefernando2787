# Audio mix for "Ang Pangalawang Pamilya": narration (audio/<shot>.wav) + synthesized piano/cello score + simple SFX -> mix.wav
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
lay(sad, 0, st('2a'), .7)
lay(sad, st('2a'), st('4a'), 1.0, mel=mel_sad)
lay(warm, st('4a'), st('5a'), 1.0, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
lay(sad, st('5b'), st('9a'), .8)                       # silence for 9a–9b
lay(sad, st('10b'), st('15b'), .7)
lay(sad, st('15b'), st('17a'), 1.1, mel=mel_sad)
lay(warm, st('17a'), st('20a'), .9)
lay(warm, st('20a'), T + 1, 1.15, mel=[[C3 * 2, E3 * 2, G2 * 4], [D3 * 2, G2 * 4, D3 * 4], [C3 * 2, E3 * 2, A2 * 4], [A2 * 2, C3 * 2, F2 * 4]])
music = ss.lfilter(*ss.butter(2, 2400 / (SR / 2)), music)
env = np.convolve(np.abs(voice), np.ones(int(.25 * SR)) / int(.25 * SR), 'same'); env /= env.max() + 1e-9
music *= 1 - .55 * np.clip(env * 4, 0, 1)
# --- SFX
def noise(d, lo, hi, a, decay=0.0, seed=0):
    n = int(d * SR); w = np.random.default_rng(seed).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), w)
    tt = np.arange(n) / SR; return w * a * (np.exp(-tt * decay) if decay else np.sin(np.pi * tt / d) ** 2)
def clang(f=420, a=.25): tt = np.arange(int(1.5 * SR)) / SR; return sum(np.sin(2 * np.pi * f * r * tt) for r in [1, 2.76, 5.4]) * np.exp(-tt * 3) * a / 3
def ring(d=1.6, a=.12): tt = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * 880 * tt) + np.sin(2 * np.pi * 1320 * tt)) * (np.sin(2 * np.pi * 4 * tt) > 0) * a
def pop(a=.15): tt = np.arange(int(.15 * SR)) / SR; return np.sin(2 * np.pi * (900 + 600 * tt / .15) * tt) * np.exp(-tt * 30) * a
def chirp(a=.035): tt = np.arange(int(.18 * SR)) / SR; return np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 60 * tt) > 0) * np.sin(np.pi * tt / .18) * a
# crickets on night exterior shots
for k in ['1a', '1b', '2a', '2b', '7a', '7b', '8a', '9a', '9b', '11a', '11b', '12a']:
    x = st(k)
    while x < en(k): put(sfx, chirp(.05 if k in ('9a', '9b') else .03), x); x += .55 + rng.random() * .3
put(sfx, clang(380, .3), st('1b') + 1.0); put(sfx, clang(380, .2), st('7b') + .3)            # gate
put(sfx, noise(.5, 1500, 7000, .35, decay=9, seed=3), st('1c') + 1.0)                         # cup breaks
put(sfx, note(65.4, 2.5, .25, .02, 2), st('1c') + 1.0)                                       # low sting
for j in range(3): put(sfx, ring(), st('5a') + .8 + j * 2.0)                                  # phone ringing
put(sfx, noise(1.4, 200, 900, .25, seed=4), st('3a'))                                       # truck rumble
put(sfx, noise(.6, 300, 3000, .2, seed=5), st('6a') + 1.0)                                  # plastic bag
for j in range(6): put(sfx, clang(1800 + 300 * (j % 2), .12 / (1 + j * .4)), st('9a') + .9 + j * .09)  # rosary beads on floor
put(sfx, noise(.25, 100, 800, .4, decay=14, seed=6), st('10a') + .2)                         # chair falls
for j in range(3): put(sfx, pop(), st('13b') + .6 + j * 1.6)                                # chat pops
put(sfx, clang(2600, .1), st('15a') + 1.5)                                                   # unlock click
put(sfx, note(98, 3, .12, .5, 2), st('15b'))                                                # heavy chord
mix = voice + music * .85 + sfx * .8
fo = int(2.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
