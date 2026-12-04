# Audio mix for "Ang Panganay": narration (audio/<shot>.wav) + synthesized ambient score + simple SFX -> mix.wav (48 kHz stereo).
import json, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
# usage: python mix.py [timeline.json] [audio_dir] [out.wav]
TL, AUD, OUT = (sys.argv[1:] + ['timeline.json', 'audio', 'mix.wav'][len(sys.argv) - 1:])[:3]
SR = 48000
tl = json.load(open(TL)); T = tl['total']; N = int(T * SR) + SR
voice = np.zeros(N); start = {}
for s in tl['shots']:
    sr, y = wf.read(f"{AUD}/{s['id']}.wav"); y = y.astype(np.float64) / 32768; y = ss.resample_poly(y, SR, sr) if sr != SR else y; i = int(s['start'] * SR); voice[i:i + len(y)] += y; start[s['id']] = s
t = np.arange(N) / SR
def note(f, dur, a=.2, att=.8, rel=1.2):
    n = int(dur * SR); tt = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * f * 2 * tt + .3) + .15 * np.sin(2 * np.pi * f * 3 * tt + 1) + .2 * np.sin(2 * np.pi * f * 1.003 * tt)
    env = np.minimum(1, tt / att) * np.minimum(1, (dur - tt) / rel).clip(0); return w * env * a
def chord(freqs, dur): return sum(note(f, dur, .07) for f in freqs)
A3, C4, D4, E4, F3, G3, A4, B3, C3, E3, G4, F4 = 220, 261.6, 293.7, 329.6, 174.6, 196, 440, 246.9, 130.8, 164.8, 392, 349.2
sad = [[A3 / 2, A3, C4, E4], [F3 / 2, F3, A3, C4], [C3, G3, C4, E4], [G3 / 2, G3, B3, D4]]
hope = [[C3, G3, C4, E4], [G3 / 2, G3, B3, D4], [A3 / 2, A3, C4, E4], [F3 / 2, F3, A3, C4]]
music = np.zeros(N); bar = 3.2
def lay(prog, t0, t1, gain=1.0):
    k = 0; x = t0
    while x < t1:
        c = chord(prog[k % 4], bar + 1.2) * gain; i = int(x * SR); e = min(N, i + len(c)); music[i:e] += c[:e - i]; x += bar; k += 1
s9a, s9b, s10a, s11b, s12a, s13a = (start[k]['start'] for k in ['9a', '9b', '10a', '11b', '12a', '13a'])
lay(sad, 0, s9a - .5)                     # main story
lay(sad, s10a, s11b, .8)                  # after the call: heavier, quieter
lay([[F3, A3, C4, F4], [C3, G3, C4, E4], [F3, A3, C4, F4], [G3, B3, D4, G4]], s11b, s12a, .9)  # flashback warmth
lay(sad, s12a, s13a, .8)
lay(hope, s13a, T + 1, 1.1)               # decision + question
# gentle high piano-like plinks in the hook and the ending
for x, f in [(0.2, A4), (1.0, E4 * 2), (1.8, C4 * 2), (s13a + .5, G4), (s13a + 1.3, E4 * 2), (s13a + 2.1, C4 * 2), (T - 4, C4 * 2), (T - 3.2, G4), (T - 2.4, E4 * 2)]:
    n = note(f, 1.6, .06, .005, 1.5); i = int(x * SR); music[i:i + len(n)] += n[:max(0, min(len(n), N - i))]
music = ss.lfilter(*ss.butter(2, 2200 / (SR / 2)), music)
# duck under the voice
env = np.convolve(np.abs(voice), np.ones(int(.25 * SR)) / int(.25 * SR), 'same'); env = env / (env.max() + 1e-9)
music *= (1 - .55 * np.clip(env * 4, 0, 1))
sfx = np.zeros(N)
def put(y, x): i = int(x * SR); e = min(N, i + len(y)); sfx[i:e] += y[:e - i]
def ding(f=1318.5, a=.25): tt = np.arange(int(.5 * SR)) / SR; return (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.exp(-tt * 9) * a
def buzz(d=.45, a=.22): tt = np.arange(int(d * SR)) / SR; return np.sign(np.sin(2 * np.pi * 160 * tt)) * (np.sin(2 * np.pi * 18 * tt) > 0) * a * .5 * np.minimum(1, (d - tt) * 20)
def tick(a=.3): tt = np.arange(int(.03 * SR)) / SR; return np.random.default_rng(1).normal(0, 1, len(tt)) * np.exp(-tt * 300) * a
def whoosh(d=.5, a=.25): n = int(d * SR); w = np.random.default_rng(2).normal(0, 1, n); w = ss.lfilter(*ss.butter(2, [800 / (SR / 2), 4000 / (SR / 2)], 'band'), w); return w * np.sin(np.pi * np.arange(n) / n) ** 2 * a
put(ding(), start['1b']['start'] + .25)
for k in range(int(start['9a']['dur'] / .5) + 12): put(tick(.35 if k % 2 else .25), s9a + k * .5)   # clock through the silence and into 9b
d10 = start['10a']['dur']
for k in [.08, .3, .52, .74]: put(buzz(), s10a + k * d10); put(ding(1567.98, .18), s10a + k * d10 + .05)
for k in [.15, .45, .7]: put(ding(1174.7, .12), start['10b']['start'] + k * start['10b']['dur'])
put(whoosh(), start['13b']['start'] + start['13b']['dur'] - 1.0); put(ding(1760, .2), start['13b']['start'] + start['13b']['dur'] - .6)
mix = voice * 1.0 + music * .9 + sfx * .8
# fade out at the end
fo = int(1.5 * SR); end = int(T * SR); mix[end - fo:end] *= np.linspace(1, 0, fo); mix = mix[:end]
mix = mix / np.abs(mix).max() * .9
st = np.stack([mix, mix], 1)
wf.write(OUT, 48000, (st * 32767).astype(np.int16)); print('mix', round(len(mix) / SR, 2), 's')
