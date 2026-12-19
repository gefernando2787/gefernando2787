# Audio mix for "Si Mama at ang TikTok": narration (audio/<shot>.wav) + original piano score (score.wav from compose.py: playful / sad / warm
# parts, looped with crossfades) + soft SFX -> mix.wav. Music drops out on the shout (3d-3e), the empty kitchen (5a) and 6p.
import json, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000
tl = json.load(open('timeline.json')); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); S = {}
for s in tl['shots']:
    sr, y = wf.read(f"audio/{s['id']}.wav"); y = y.astype(np.float64) / 32768; i = int(s['start'] * SR); voice[i:i + len(y)] += y; S[s['id']] = s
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
bed(0, en('1b'), W, start=104.8, fin=.5, fout=.6, gain=.55)              # hook
bed(st('2a'), en('2i'), P, fin=.3, fout=.8, gain=.85)                      # Mama's dances
bed(st('2j'), en('3c'), P, start=10.2, fin=.6, fout=.5, gain=.42)           # college: the dance gets quieter
#   3d-3e: silence on the shout
bed(st('3f'), en('4j'), D, fin=1.0, fout=1.0, gain=.6)                     # she stops; Papa; Saudi; airport
bed(st('4k'), en('4k'), W, fin=.6, fout=1.2, gain=.6)                      # the plane
#   5a: silence, the empty kitchen
bed(st('5b'), en('5j'), D, start=68.0, fin=.8, fout=1.0, gain=.55)          # without Mama
bed(st('6a'), en('6d'), D, start=39.0, fin=.8, fout=.6, gain=.45)           # the drafts folder
bed(st('6e'), en('6i'), W, fin=.8, fout=.8, gain=.55)                      # Papa's story
bed(st('6j'), en('6l'), P, start=10.2, fin=.4, fout=.6, gain=.4)            # the drafts: Mama still dancing
bed(st('6m'), en('6m'), D, start=68.0, fin=.6, fout=.8, gain=.5)            # the night I shouted
bed(st('6n'), en('6o'), W, start=104.8, fin=.6, fout=1.0, gain=.65)         # the airport draft
#   6p: silence
bed(st('7a'), en('7e'), P, start=10.2, fin=.2, fout=.8, gain=.85)           # the dance
bed(st('7f'), en('7h'), W, start=104.8, fin=.6, fout=.8, gain=.6)           # 3 AM in Saudi
bed(st('7i'), en('7k'), P, start=10.2, fin=.4, fout=.8, gain=.85)           # dancing at arrivals
bed(st('7l'), T, W, start=104.8, fin=.8, fout=4.0, gain=.8)                # the lesson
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
def bell(a=.07):
    tt = np.arange(int(3 * SR)) / SR; return sum(np.sin(2 * np.pi * 520 * r * tt) / (i + 1) for i, r in enumerate((1, 2.4, 3.0, 4.2))) * np.exp(-tt * 1.6) * a
def chime(a=.06):
    tt = np.arange(int(.9 * SR)) / SR; return (np.sin(2 * np.pi * 784 * tt) * (tt < .3) + np.sin(2 * np.pi * 1047 * tt) * (tt >= .3)) * np.exp(-(tt % .3) * 6) * a
def tick(a=.04): tt = np.arange(int(.03 * SR)) / SR; return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 200) * a
for k in ('2b', '2f', '3b', '6b', '6c', '7e'): put(sfx, pop(.07), st(k) + .25)             # app taps
put(sfx, whoosh(), st('2e') + .3)                                                           # hashtags pop up
clap(st('2h') + 1.0, 4.0)                                                                   # Family Day applause
put(sfx, noise(en('3c') - st('3a'), 300, 2500, .014, seed=5), st('3a'))                      # corridor chatter
put(sfx, thump(.3), st('3d') + .05)                                                          # the shout
put(sfx, noise(.8, 1500, 6000, .03, seed=11), st('4a') + .2)                                 # beaded curtain
put(sfx, noise(.5, 1000, 5000, .03, seed=12), st('4d') + .1)                                 # envelope
put(sfx, noise(en('4j') - st('4h'), 200, 2000, .016, seed=13), st('4h'))                     # airport hall
put(sfx, noise(S['4k']['dur'], 40, 400, .09, seed=14), st('4k'))                             # plane take-off
put(sfx, noise(2.5, 3000, 9000, .02, seed=15), st('5b') + .2)                                # sizzling, burnt adobo
for k in ('5d', '5j'): put(sfx, chime(), st(k) + .1)                                        # video calls
put(sfx, noise(1.4, 200, 900, .05, seed=16), st('5h') + .4)                                  # muffled shouting
put(sfx, pop(.06), st('5i') + .2)                                                            # camera off
for j in range(int(S['6a']['dur'])): put(sfx, tick(), st('6a') + .3 + j)                    # clock, 2 AM
put(sfx, noise(en('6h') - st('6g'), 800, 6000, .025, seed=17), st('6g'))                     # rain, evacuation center
put(sfx, thump(.22), st('7d') + S['7d']['dur'] * .7)                                         # Papa nearly falls
for j in range(3): put(sfx, buzz(), st('7f') + .2 + j * 1.0)                                 # phone vibrating in Saudi
put(sfx, noise(en('7k') - st('7i'), 200, 2000, .016, seed=18), st('7i'))                     # arrivals hall
clap(st('7k') + .2, 2.0)
mix = voice + music + sfx * .8
fo = int(3.0 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
wf.write('mix.wav', SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
