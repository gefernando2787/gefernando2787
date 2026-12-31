# Voices + the sounds of the scenes + music.wav (music.py). One mix serves both sizes. The music leans back smoothly while people talk and never jumps. usage: mix.py -> mix.wav
import json, os, numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.ndimage import minimum_filter1d, maximum_filter1d, uniform_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))); J = json.load(open('edit.json')); sr = 48000; N = int(J['total'] * sr); R = np.random.default_rng(3); fx = np.zeros((N, 2)); M = {}; [M.setdefault(e['mark'], []).append(e['t']) for e in J['clips']]; m = lambda k, i=0: M[k][i]; T = lambda d: np.arange(int(d * sr)) / sr; F = lambda x, c, k='band', o=2: sosfilt(butter(o, c, k, fs=sr, output='sos'), x, axis=0); f = lambda q: 440 * 2 ** ((q - 69) / 12)
def add(t, x, g, p=0): i = max(0, int(t * sr)); n = min(len(x), N - i); fx[i:i + n] += (x[:n] * g)[:, None] * np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]) * 1.41
noise = lambda d, lo, hi: F(R.standard_normal(int(d * sr)), [lo, hi]); bed = lambda d, lo, hi, a=.4: noise(d, lo, hi) * np.minimum(1, np.minimum(T(d), T(d)[::-1]) / a); hit = lambda d, lo, hi, k: noise(d, lo, hi) * np.exp(-T(d) * k) * np.minimum(1, T(d) / .003)
def tick(t, g=.3, p=.2): add(t, hit(.06, 1500, 5200, 70), g, p); add(t, np.sin(2 * np.pi * 190 * T(.12)) * np.exp(-T(.12) * 32), g * .3, p)
def thud(t, g, d=1.4): x = T(d); add(t, np.sin(2 * np.pi * (46 * x + 4 * (1 - np.exp(-x * 12)))) * np.exp(-x * 3.4) * np.minimum(1, x / .004), g); add(t, hit(.3, 90, 900, 16), g * .5)
def ring(t, g): [add(t + i * .15, (np.sin(2 * np.pi * f(q) * T(.5)) + .3 * np.sin(4 * np.pi * f(q) * T(.5))) * np.exp(-T(.5) * 7) * np.minimum(1, T(.5) / .003), g, .15) for i, q in enumerate((88, 91, 95, 91, 88, 91, 95, 100))]
bu, he, s3, ti, of, en, li, la, si, ck, out = m('bukas'), m('heart'), m('stop', 1), m('title'), m('office'), m('end'), m('lids'), m('lamps'), m('silence'), m('clock'), m('out')
# the clock is on the music's beat: it runs through the office, stops for "Bukas", comes back alone
[tick(t, .10 + .10 * t / bu) for t in np.arange(0, bu - .1, .5)]; [tick(m('tick') + k * .5, .5) for k in (0, 1)]; [tick(t, .12) for t in np.arange(m('rain'), ck, .5)]; [tick(ck + k * .25, .2 + .03 * k) for k in range(7)]; [tick(t, .10 + .05 * (t - of) / (he - of)) for t in np.arange(of + .5, he, .5)]; [tick(en + .5 + k * .5, .22) for k in range(6)]
add(0, bed(bu, 60, 320), .035); add(of, bed(he - of, 60, 320), .035); add(m('rain'), bed(out - m('rain'), 900, 7000), .035); add(m('slam', 1) - 5, bed(li - m('slam', 1) + 7, 900, 7000, .8), .03); add(m('cold'), bed(14, 300, 2000, 1.5), .012)
[thud(li + .25 + k * .5, .5) for k in range(5)]; [thud(ti + o, .4) for o in (0, .5)]; ring(m('ring') + .05, .11); add(m('phone'), bed(m('low') + 1.6 - m('phone'), 500, 2800, .1), .012); [add(m('knock') + .02 + k * .25, hit(.14, 110, 800, 30), .6) for k in range(4)]; [thud(la + k * .25, .22 + .02 * k, .7) for k in range(8)]; [add(t, hit(.06, 900, 6000, 55), .16) for t in M['flash']]
[(thud(he + o, .55, .5), thud(he + o + .26, .38, .5)) for o in (.1, 1., 1.9)]; ring(en + 2.4, .09)
# one room for the scene sounds
L = int(1.6 * sr); x = np.arange(L) / sr; ir = np.stack([F(R.standard_normal(L), [200, 4000]) * np.exp(-x * 5) for _ in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); fx += .35 * np.stack([fftconvolve(fx[:, i], ir[:, i])[:N] for i in (0, 1)], 1)
# voices: every line at the same loudness, soft edges, a breath of the room so they sit in the picture
REC = {'4i': (320, 3200), '4k': (320, 3200), '7c': (120, 2600)}; SOFT = {'1m', '3o', '4i', '4k', '6c', '7h', '8e', '8f'}; vo = np.zeros(N); on = np.zeros(N)
for v in J['voices']:
    y = w.read(f"../vo/lines/{v['line']}.wav")[1] / 32768.; e = np.sqrt(np.maximum(0, uniform_filter1d(y ** 2, 2400))); y = F(y, REC[v['line']]) if v['line'] in REC else y; y = F(y, 75, 'high')
    y = y * min(6, (.118 if v['line'] in SOFT else .145) / np.sqrt((y[e > .25 * e.max()] ** 2).mean())); y = y[int(v['a'] * sr):int(v['b'] * sr)].copy(); n = int(.018 * sr); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); q = int(v['t'] * sr); vo[q:q + len(y)] += np.tanh(y * 1.05)[:N - q] / 1.05; on[q:q + len(y)] = 1
vr = np.stack([fftconvolve(vo, ir[:, i])[:N] for i in (0, 1)], 1) * .10
def smooth(g, a): k = int(a * sr); return fftconvolve(np.pad(g, k, 'edge'), np.hanning(k) / np.hanning(k).sum(), 'same')[k:-k]
gap = int(.8 * sr); talk = smooth(maximum_filter1d(minimum_filter1d(maximum_filter1d(on, gap), gap), int(.3 * sr)), .55)      # pauses under 0.8 s count as talking: no pumping between words
mu = w.read('music.wav')[1][:N] / 32768.; mid = F(mu, [900, 3800], o=1); mu = (mu - .55 * talk[:, None] * mid) * (1 - .58 * talk)[:, None]; fx *= (1 - .5 * talk)[:, None]; bg = mu * .80 + fx * .62
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); need = np.ones(N); LOW = {'3f', '4e', '8d', '7h', '4i'}
for v in J['voices']: p, r = int(v['t'] * sr), int((v['t'] + v['b'] - v['a']) * sr); need[p:r] = np.minimum(need[p:r], min(1, 10 ** ((db(vo[p:r]) - db(bg[p:r]) - (12 if v['line'] in LOW else 9.5)) / 20)))
need = smooth(minimum_filter1d(need, int(1.1 * sr)), 1.1); bg *= need[:, None]
o = bg + vo[:, None] + vr; pk = maximum_filter1d(np.abs(o * 1.5).max(1), int(.01 * sr)); lim = uniform_filter1d(minimum_filter1d(np.minimum(1, .88 / (pk + 1e-9)), int(.01 * sr)), int(.01 * sr)); o = np.clip(o * 1.5 * lim[:, None], -.95, .95); fo = int(.4 * sr); o[-fo:] *= np.linspace(1, 0, fo)[:, None]; w.write('mix.wav', sr, (o * 32767).astype(np.int16))
G = sorted((round(float(db(vo[int(v['t'] * sr):int((v['t'] + v['b'] - v['a']) * sr)]) - db(bg[int(v['t'] * sr):int((v['t'] + v['b'] - v['a']) * sr)])), 1), v['line'], v['text'][:18]) for v in J['voices']); print('voice above the rest, lowest', G[:6], 'median', G[len(G) // 2][0])
g = 20 * np.log10(need * (1 - .58 * talk) + 1e-6); d = np.abs(g[int(.1 * sr):] - g[:-int(.1 * sr)]); i = int(d.argmax()); print('fastest music level change in 0.1 s: %.1f dB at %.1f s' % (d.max(), i / sr), '| need lowest %.1f dB' % (20 * np.log10(need.min())), '| limiter max %.1f dB' % (-20 * np.log10(lim.min())))
print('loudness per 5 s', [round(db(o[int(t * sr):int((t + 5) * sr)])) for t in range(0, int(J['total']), 5)])
