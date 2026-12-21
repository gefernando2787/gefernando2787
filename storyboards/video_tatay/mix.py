# Audio mix for "Hindi Kita Tatay": narration (audio/<shot>.wav, Ramon, Mama and Bea voiced by voices.py) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the shouts and at "Paolo?".
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
# keep the shouted lines at most 5 dB louder than the rest of the narration
rms = {k: np.sqrt(np.mean(voice[int(v['start'] * SR):int((v['start'] + v['dur']) * SR)] ** 2)) for k, v in S.items()}
med = np.median([r for r in rms.values() if r > 1e-4])
for k, v in S.items():
    if rms[k] > med * 10 ** (5 / 20): voice[int(v['start'] * SR):int((v['start'] + v['dur']) * SR)] *= med * 10 ** (5 / 20) / rms[k]
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
sr, song = wf.read('score.wav'); song = song.mean(1).astype(np.float64) / 32768   # original score from compose.py
P, D, W = (1.0, 37.9), (38.95, 97.1), (98.1, 151.4)   # playful dance / sad / warm (from compose.py)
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
#   1a: no music under the shout
bed(st('1b'), en('1d'), D, start=68.0, fin=1.0, fout=.6, gain=.42)          # "Labinlimang taon..." "isang linggo bago ang kasal ko"
bed(st('2a'), en('2i'), D, start=39.0, fin=.8, fout=.6, gain=.45)           # childhood: the father leaves, Mama, Ramon, the jeep, the baon
#   3a-3c: silence: 2 AM at the gate, the shout
bed(st('3d'), en('3e'), D, start=68.0, fin=.6, fout=.5, gain=.4)            # he still drove the next morning
bed(st('4a'), en('4d'), D, start=39.0, fin=.6, fout=.8, gain=.45)           # Manila, graduation, the bus
bed(st('5a'), en('5c'), W, start=98.1, fin=.6, fout=.5, gain=.42)           # Bea, the entourage list
bed(st('5d'), en('5e'), D, start=68.0, fin=.6, fout=.4, gain=.36)           # going home; the empty garage
#   5f: silence, "Matagal na niyang ibinenta 'yan, anak."
bed(st('5g'), en('5k'), D, start=39.0, fin=.8, fout=.6, gain=.42)           # the receipts, Mama's story
bed(st('6a'), en('6a'), D, start=68.0, fin=.5, fout=.4, gain=.36)           # the terminal
#   6b-6c: silence, "Paolo?" "Bakit hindi mo sinabi?"
bed(st('6d'), en('6f'), W, start=104.8, fin=.8, fout=.6, gain=.55)          # "Kailangan ko lang gawin." the hug
bed(st('7a'), en('7h'), W, fin=.6, fout=.6, gain=.55)                       # the list, the church doors, the toast
bed(st('7i'), T, W, start=104.8, fin=.6, fout=3.5, gain=.7)                # PAPA RAMON, the lesson
w_ = int(.3 * SR); c_ = np.cumsum(np.concatenate([np.zeros(w_ // 2 + 1), np.abs(voice), np.zeros(w_)])); env = (c_[w_:w_ + N] - c_[:N]) / w_   # 0.3 s moving average; env /= env.max() + 1e-9
music *= .21 / (np.abs(song).max() + 1e-9) * (1 - .7 * np.clip(env * 4, 0, 1))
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
def tick(a=.04): tt = np.arange(int(.03 * SR)) / SR; return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 200) * a
def crash(a=.2):   # a plate breaking: a bright noise burst + shards
    y = noise(.6, 1500, 9000, a, decay=9, seed=41)
    for j in range(7): y[int((.05 + j * .06) * SR):][:int(.04 * SR)] += noise(.04, 3000, 9000, a * .5, decay=120, seed=50 + j)
    return y
def cough(x):
    for j, dx in enumerate((0, .35, .62)): put(sfx, noise(.22, 200, 1800, .07, decay=14, seed=60 + j), x + dx)
def spill(x, a=.05):   # a glass tipping and milk splashing
    tt = np.arange(int(.06 * SR)) / SR; put(sfx, np.sin(2 * np.pi * 1900 * tt) * np.exp(-tt * 60) * a * 1.4, x)
    put(sfx, noise(.7, 300, 3000, a, decay=5, seed=91), x + .08)
def dribble(x, n=5):
    for j in range(n): put(sfx, thump(.16), x + j * .42)
def crickets(t0, t1):
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR
    put(sfx, np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 14 * tt) > .6) * (np.sin(2 * np.pi * .7 * tt) > -.2) * .006, t0)
def engine(d, a=.035, seed=3):   # an idling jeepney: low rumble with a chug
    n = int(d * SR); tt = np.arange(n) / SR; r = noise(d, 40, 180, a, seed=seed)[:n]
    return r * (1 + .5 * np.sin(2 * np.pi * 9 * tt)) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .4).clip(0)
def horn(a=.05, d=.45): tt = np.arange(int(d * SR)) / SR; return (np.sign(np.sin(2 * np.pi * 330 * tt)) + np.sign(np.sin(2 * np.pi * 415 * tt))) * .5 * np.minimum(1, (d - tt) / .05) * a
put(sfx, thump(.32), st('1a') + .05)                                                     # the shout
crickets(st('1b'), en('1c')); put(sfx, engine(S['1c']['dur'], .03), st('1c'))
put(sfx, thump(.3), en('2a') - .6)                                                       # the door: he never came back
for j in range(4): put(sfx, noise(.4, 300, 1500, .02, seed=40 + j), st('2b') + .3 + j * .8)   # washing clothes
put(sfx, engine(S['2c']['dur'], .035), st('2c')); put(sfx, horn(.04), st('2c') + .5)      # Ramon's jeep arrives
put(sfx, bell(.05), st('2e') + .1)
put(sfx, engine(S['2f']['dur'] + S['2g']['dur'], .03, 5), st('2f'))
put(sfx, noise(S['2g']['dur'], 400, 3000, .008, seed=9), st('2g'))                        # schoolyard
crickets(st('3a'), en('3b')); put(sfx, tick(.03), st('3a') + .3); put(sfx, tick(.03), st('3a') + 1.3)
put(sfx, thump(.34), st('3c') + .05)                                                     # "HINDI KITA TATAY!"
put(sfx, engine(S['3d']['dur'], .035, 6), st('3d')); put(sfx, horn(.035), st('3d') + .8)
for j in range(3): put(sfx, tick(.025), st('3e') + .4 + j * 1.0)                          # spoons at a quiet table
clap(st('4b') + .3, 2.5)                                                                 # graduation
put(sfx, engine(2.5, .03, 7), en('4d') - 2.6)                                            # the bus leaves
put(sfx, noise(.6, 1200, 6000, .03, seed=12), st('5c') + .2)                              # the list
crickets(st('5d'), en('5f'))
put(sfx, noise(.6, 1200, 6000, .03, seed=13), st('5g') + .4); put(sfx, noise(.9, 1200, 6000, .035, seed=14), st('5h') + .2)   # envelope, receipts
put(sfx, whoosh(.04), st('5k') + .1)
for k in ['6a', '6b', '6c', '6d', '6e', '6f']: put(sfx, engine(S[k]['dur'], .018, 20 + ord(k[1])), st(k))   # the terminal
put(sfx, noise(S['6a']['dur'], 300, 2500, .008, seed=50), st('6a'))
put(sfx, horn(.03), st('6a') + 1.2); put(sfx, horn(.025, .3), st('6f') + 1.5); put(sfx, horn(.02, .35), st('6f') + 3.0)
put(sfx, bell(.06), st('7b') + .1); put(sfx, bell(.05), st('7b') + 1.4)
for j in range(3): put(sfx, tick(.03), st('7e') + .3 + j * .25)                          # glass tapping for the toast
clap(st('7h') + .2, 3.5)
put(sfx, horn(.04), st('7i') + .6); put(sfx, engine(S['7i']['dur'], .025, 9), st('7i'))
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
