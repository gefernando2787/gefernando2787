# Episode 3: voices + scene sounds + music.wav -> mix.wav (one mix, both sizes have the same timing). The music leans back smoothly while people talk. usage: mix.py
import json, os, re, numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt, fftconvolve, oaconvolve
from scipy.ndimage import minimum_filter1d, maximum_filter1d, uniform_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))); J = json.load(open('timeline_169.json')); SH = J['shots']; S = {s['id']: s for s in SH}; IDS = [s['id'] for s in SH]; sr = 48000; N = int(J['total'] * sr); R = np.random.default_rng(3); fx = np.zeros((N, 2), np.float32); T = lambda d: np.arange(int(d * sr)) / sr
F = lambda x, c, k='band', o=2: sosfilt(butter(o, c, k, fs=sr, output='sos'), x, axis=0); f = lambda q: 440 * 2 ** ((q - 69) / 12); at = lambda i, o=0: S[i]['start'] + o; end = lambda i: S[i]['start'] + S[i]['dur']; A = lambda i: S[i]['start'] + S[i]['at']
def add(t, x, g, p=0): i = max(0, int(t * sr)); n = min(len(x), N - i); fx[i:i + n] += ((x[:n] * g)[:, None] * np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]) * 1.41).astype(np.float32)
noise = lambda d, lo, hi: F(R.standard_normal(int(d * sr)), [lo, hi]); bed = lambda d, lo, hi, a=.5: noise(d, lo, hi) * np.minimum(1, np.minimum(T(d), T(d)[::-1]) / a); hit = lambda d, lo, hi, k: noise(d, lo, hi) * np.exp(-T(d) * k) * np.minimum(1, T(d) / .003)
def tick(t, g=.3, p=.25): add(t, hit(.06, 1500, 5200, 70), g, p); add(t, np.sin(2 * np.pi * 190 * T(.12)) * np.exp(-T(.12) * 32), g * .3, p)
def thud(t, g, d=1.4): x = T(d); add(t, np.sin(2 * np.pi * (46 * x + 4 * (1 - np.exp(-x * 12)))) * np.exp(-x * 3.4) * np.minimum(1, x / .004), g); add(t, hit(.3, 90, 900, 16), g * .5)
def buzz(t, g, n=1): [add(t + k * 1.5 + q * .13, np.sin(2 * np.pi * 165 * T(.1)) * np.hanning(int(.1 * sr)), g) for k in range(n) for q in range(4)]; [add(t + k * 1.5 + i * .15, (np.sin(2 * np.pi * f(q) * T(.5)) + .3 * np.sin(4 * np.pi * f(q) * T(.5))) * np.exp(-T(.5) * 7) * np.minimum(1, T(.5) / .003), g * .8, .15) for k in range(n) for i, q in enumerate((88, 91, 95, 91, 88))]
def steps(a, b, d=.55, g=.16, p=0): [add(t, hit(.09, 150, 1400, 42), g, p + (-.15, .15)[i % 2]) for i, t in enumerate(np.arange(a, b, d))]
def knock(t, g=.55, n=3): [add(t + k * .42, hit(.14, 110, 800, 30), g) or add(t + k * .42, np.sin(2 * np.pi * 95 * T(.18)) * np.exp(-T(.18) * 24), g * .6) for k in range(n)]
def paper(t, g=.10): add(t, hit(.22, 1500, 7000, 14), g, .2); add(t + .12, hit(.15, 1200, 6000, 20), g * .7, .2)
def thunder(t, g): x = T(4); add(t, F(R.standard_normal(len(x)), [28, 220]) * np.exp(-x * 1.1) * (.6 + .4 * np.sin(2 * np.pi * 3.1 * x)) * np.minimum(1, x / .02), g)
def heart(a, b, g=.3): [thud(t, g, .5) or thud(t + .27, g * .7, .5) for t in np.arange(a, b, 1.)]
def clock(a, b, g0, g1=None): [tick(t, g0 + ((g1 or g0) - g0) * (t - a) / max(.1, b - a)) for t in np.arange(np.ceil(a), b, 1.)]
def rain(a, b, g): add(a, bed(b - a, 900, 7000, 1.), g); add(a, bed(b - a, 120, 500, 1.), g * .5, -.2)
def hall_(a, b, g=.018): x = bed(b - a, 250, 900, 1.); t = T(b - a)[:len(x)]; add(a, x * (.6 + .4 * np.sin(2 * np.pi * 3.1 * t) * np.sin(2 * np.pi * .7 * t + 1)), g, -.3); add(a, bed(b - a, 60, 320, 1.), g * 1.5)
# --- a ringtone; lo: heard through the coffin lid. Rings follow the light in the card: 1.1 a second
def ring(a, b, g, lo=0):
    for t in np.arange(a, b - .1, 1 / 1.1):
        for i, q in enumerate((88, 91, 95, 91)): x = T(.32); y = (np.sin(2 * np.pi * f(q) * x) + .35 * np.sin(4 * np.pi * f(q) * x)) * np.exp(-x * 9) * np.minimum(1, x / .003); add(t + i * .14, F(y, 900, 'low') * 2.2 if lo else y, g, .1)
        x = T(.5); add(t, np.sin(2 * np.pi * 165 * x) * np.hanning(len(x)) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 24 * x))), g * (.9 if lo else .5), .1)
def creak(t, d, g, p=0): x = T(d); z = 70 + 60 * x / d + 14 * np.sin(2 * np.pi * 1.7 * x); add(t, F(np.sign(np.sin(2 * np.pi * np.cumsum(z) / sr)) * (.5 + .5 * np.sin(2 * np.pi * 9 * x)) * np.hanning(len(x)), [240, 1500]), g, p)
def lock(t, g=.3): add(t, hit(.05, 1400, 6000, 70), g, .2); add(t + .07, hit(.07, 700, 3600, 50), g * .8, .2); x = T(.3); add(t, np.sin(2 * np.pi * 1850 * x) * np.exp(-x * 20), g * .12, .2)
def nib(a, b, g=.05): [add(t, hit(.09, 2200, 7500, 24) * (.6 + .4 * R.random()), g, .15) for t in np.arange(a, b, .17)]
def crickets(a, b, g=.012): [add(t + q * .09, np.sin(2 * np.pi * (4100 + 260 * (k % 3)) * T(.06)) * np.hanning(int(.06 * sr)), g, (-.6, .5, .1)[k % 3]) for k, t in enumerate(np.arange(a, b, 1.15)) for q in range(4)]
# --- places
def van(a, b, g): x = T(b - a); add(a, F(R.standard_normal(len(x)), [35, 180]) * (.8 + .2 * np.sin(2 * np.pi * 7 * x)) * np.minimum(1, np.minimum(x, x[::-1]) / .5), g); [add(t, hit(.25, 60, 420, 14), g * 1.6, R.uniform(-.5, .5)) for t in np.arange(a + 1.4, b - .5, 3.7)]; [add(t, hit(.12, 1800, 5200, 30), g * .35, .3) for t in np.arange(a + 1.5, b - .5, 3.7)]
def fire(a, b, g): add(a, bed(b - a, 80, 420, 1.), g); [add(t, hit(.03, 1500, 7000, 130), g * 2.2 * R.uniform(.4, 1), R.uniform(-.4, .4)) for t in np.cumsum(R.exponential(.5, int((b - a) * 2))) + a if t < b]
def room(a, b, g): add(a, bed(b - a, 120, 700, .6), g)
def spoon(t, g=.05, p=0): x = T(.35); add(t, (np.sin(2 * np.pi * 2350 * x) + .6 * np.sin(2 * np.pi * 3720 * x)) * np.exp(-x * 17) * np.minimum(1, x / .002), g, p)
def spoons(a, b): [spoon(t, .05 * R.uniform(.4, 1), R.uniform(-.7, .7)) for t in np.arange(a, b, .9) + R.uniform(0, .5, len(np.arange(a, b, .9)))]
def fan(a, b, g): x = T(b - a); add(a, F(R.standard_normal(len(x)), [120, 650]) * (.75 + .25 * np.sin(2 * np.pi * 2.2 * x)) * np.minimum(1, np.minimum(x, x[::-1]) / .3), g, -.5)
def iron(t, g=.5): [add(t + k * .42, hit(.5, 180, 2600, 9), g) or add(t + k * .42, (np.sin(2 * np.pi * 118 * T(.6)) + .5 * np.sin(2 * np.pi * 207 * T(.6))) * np.exp(-T(.6) * 7), g * .5) for k in range(3)]
fan(0, at('1g'), .03); fan(at('7b'), at('7c'), .03); fan(at('7d'), at('7e'), .03); fan(at('7m'), at('7n'), .03); fan(at('7q'), at('8a'), .05); fan(at('8u'), at('9a'), .03)
crickets(at('2a'), at('2e2'), .010); room(at('2a'), at('2e2'), .02); rain(at('2e2'), at('3a'), .07); rain(at('3a') - .4, at('4a') - .2, .03); van(at('2g'), end('2i'), .05); van(at('3a'), at('4a'), .085)
fire(at('4a'), at('5a'), .035); fire(at('9m'), at('9n'), .02); fire(at('9n1'), at('9n3'), .02); fire(at('9n4'), at('10a'), .025); room(at('5a'), at('7p'), .012); room(at('9a'), at('9l'), .012); hall_(at('8a'), at('8e'), .028); room(at('8e'), at('8s'), .02); clock(at('8e'), at('8l', 4.6), .05)
spoons(at('5b'), at('5h')); spoons(at('5h1'), at('5i')); spoons(at('7a', .3), at('7b')); spoons(at('7c'), at('7d')); spoons(at('7e'), at('7g', 2)); clock(at('10a'), at('10b4'), .07); clock(at('10d'), at('10h'), .05, .09)
# --- events
knock(at('1c', .25), .5); knock(at('1d', .02) - .4, 0, 1); creak(at('1f', .1), 1.1, .2); thud(at('1f', 1.5), .8, 2.); [thud(at('1g', o), .45) for o in (.35, 1.15, 1.95)]
steps(at('1e', .3), at('1e', 1.5), .6, .08); steps(at('2e', .1), end('2e'), .3, .16); steps(at('2e', .4), end('2e'), .42, .07, .6); [add(at('2e1', .1 + k * .5), hit(.4, 700, 4200, 11), .2, .3) for k in range(2)]
steps(at('2e2', .1), at('2g', .9), .29, .15); steps(at('2f', .2), at('2g', 1), .25, .08, -.6); creak(at('2g', .5), .5, .2, .3); steps(at('2i', .1), end('2i'), .27, .09, -.6); thud(at('3a') - .05, .8, 1.); add(at('3a') - .05, hit(.3, 200, 2600, 14), .3)
paper(at('3b', .2), .1); thud(at('3i', .2), .4, .9); steps(at('4a', .1), at('4a', 1.4), .6, .1); creak(at('4k', .1), 1.2, .18, .4)
add(at('5g', 5.6), hit(.25, 1200, 5200, 12), .08); add(at('5h', .2), hit(.3, 1500, 6000, 12), .07); spoon(at('5h2', 1.), .06); [add(at('6f', .2 + k * .32), hit(.3, 900, 4200, 14), .035) for k in range(6)]; paper(at('6c', .2), .08); paper(at('6c', 2.3), .08)
buzz(end('6p') - 1.15, .12, 1); [add(at('7h', .1 + k * .17), hit(.09, 1200, 5200, 40), .08, (-.5, .2, .5)[k % 3]) for k in range(3)]; add(at('7i', .1), hit(.18, 250, 3200, 20), .14)
knock(at('7l', 1.75), .3); heart(at('7n', .1), at('7p'), .28); add(at('7p', .8), np.sin(2 * np.pi * 1200 * T(.06)) * np.hanning(int(.06 * sr)), .12); [add(at('7p', 1.2 + k * .5), np.sin(2 * np.pi * 480 * T(.22)) * np.hanning(int(.22 * sr)), .07) for k in range(3)]; add(at('7q'), bed(S['7q']['dur'], 180, 900, .5), .05, .3)
steps(at('8a', .05), at('8a', 1.3), .5, .09, .5); steps(at('8j') - .5, at('8j', .5), .5, .12, .4); paper(at('8l', .2), .09); heart(at('8m', .1), end('8m') - .2, .3); paper(at('8o', .2), .1); paper(at('8q', 5.5), .09); [thud(at('8s', o), .4, 1.) for o in (.3, 1.6, 3.)]
add(at('8v'), bed(at('8x') - at('8v'), 300, 1500, .6), .02, .4); paper(at('8z2', .8), .09); paper(at('8z3', .3), .09); paper(at('8z6', .5), .09); thud(at('8z7', .4), .5, 1.6); paper(at('8z8', .3), .07)
add(at('9b', .5), hit(.35, 1400, 6000, 11), .12, .3); nib(at('9i', .2), at('9i', 1.2)); paper(at('9j3', .5), .09); lock(at('9l', .02), .3); thud(at('9l', .02), .35, 1.)
x = T(S['9n']['dur']); add(at('9n'), F(R.standard_normal(len(x)), [60, 500]) * np.hanning(len(x)) ** 2, .16); heart(at('9n', 1.5), at('9n2') - .1, .3)
iron(at('9n2', .3), .42); heart(at('9n3', .1), end('9n3'), .28); heart(at('9n5', .1), at('9n6', 1), .3); steps(at('9n6', .7), end('9n6'), .62, .05, .5); thud(at('9n7', .2), .2, .6)
nib(at('10a', .6), at('10b', 2.2)); paper(at('10b2', .3), .08); paper(at('10b3', .3), .08); paper(at('10b3', 2.6), .08); knock(at('10c', .3), .6); steps(at('10d', .6), at('10e', .5), .7, .06); heart(at('10g', .2), at('10h') - .2, .3)
ring(at('10h'), end('10h'), .17); buzz(at('10h', .05), .1, 1); add(at('10i', .1), np.sin(2 * np.pi * 1200 * T(.06)) * np.hanning(int(.06 * sr)), .09); heart(at('10j', .1), at('10k', 1), .34)
creak(at('10k', .5), .9, .18); lock(at('10k', 1.1), .42); lock(at('10k', 1.9), .5); thud(at('10k', 2.4), .9, 2.); [thud(at('10l', o), .45) for o in (.1, 1.2, 2.4)]
L = int(1.6 * sr); x = np.arange(L) / sr; ir = np.stack([F(R.standard_normal(L), [200, 4000]) * np.exp(-x * 5) for _ in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); ir = ir.astype(np.float32); fx += .35 * np.stack([oaconvolve(fx[:, i], ir[:, i])[:N] for i in (0, 1)], 1)
# --- voices: same loudness for every line, whispers a little under, soft edges, no room effect
PHONE = {'2b', '10i'}; REC = {s['id']: (320, 3200) for s in SH if s['sp'] == 'BOSES' or s['id'] in PHONE}; SOFT = {s['id'] for s in SH if s['ln'] and 'whisper' in (re.match(r'\[([^\]]*)', s['ln']) or [''])[0]}; vo = np.zeros(N, np.float32); on = np.zeros(N, np.float32)
for s in SH:
    if not s['ln']: continue
    k = s['id']; y = w.read(f'vo/lines/{k}.wav')[1] / 32768.; y = F(y, REC[k]) if k in REC else F(y, 75, 'high'); e = np.sqrt(np.maximum(0, uniform_filter1d(y ** 2, 2400))); y = y * min(7, (.118 if k in SOFT else .145) / np.sqrt((y[e > .25 * e.max()] ** 2).mean())); n = int(.018 * sr); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    q = int(A(k) * sr); y = (np.tanh(y * 1.05) / 1.05)[:N - q].astype(np.float32); vo[q:q + len(y)] += y; on[q:q + len(y)] = 1
# the voices stay completely dry: the owner found any room effect on them too echoey
def smooth(g, a): k = int(a * sr); return fftconvolve(np.pad(g, k, 'edge'), (np.hanning(k) / np.hanning(k).sum()).astype(np.float32), 'same')[k:-k]
gap = int(.8 * sr); talk = smooth(maximum_filter1d(minimum_filter1d(maximum_filter1d(on, gap), gap), int(.3 * sr)), .55); mu = w.read('music.wav')[1][:N].astype(np.float32) / 32768; mid = F(mu, [900, 3800], o=1); mu = (mu - .55 * talk[:, None] * mid) * (1 - .58 * talk)[:, None]; fx *= (1 - .5 * talk)[:, None]; bg = (mu * .74 + fx * .62).astype(np.float32)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); need = np.ones(N, np.float32); V = [(int(A(s['id']) * sr), int((A(s['id']) + s['len']) * sr), s['id']) for s in SH if s['ln']]
for p, r, k in V: need[p:r] = np.minimum(need[p:r], min(1, 10 ** ((db(vo[p:r]) - db(bg[p:r]) - 11.5) / 20)))
need = smooth(minimum_filter1d(need, int(1.1 * sr)), 1.1); bg *= need[:, None]
o = bg + vo[:, None]; pk = maximum_filter1d(np.abs(o * 1.5).max(1), int(.01 * sr)); lim = uniform_filter1d(minimum_filter1d(np.minimum(1, .88 / (pk + 1e-9)), int(.01 * sr)), int(.01 * sr)); o = np.clip(o * 1.5 * lim[:, None], -.95, .95); fo = int(.8 * sr); o[-fo:] *= np.linspace(1, 0, fo)[:, None]; w.write('mix.wav', sr, (o * 32767).astype(np.int16))
G = sorted((round(float(db(vo[p:r]) - db(bg[p:r])), 1), k) for p, r, k in V); print('voice above the rest, lowest', G[:6], 'median', G[len(G) // 2][0]); g = 20 * np.log10(need * (1 - .58 * talk) + 1e-6); d = np.abs(g[int(.1 * sr):] - g[:-int(.1 * sr)]); print('fastest music change in 0.1 s: %.1f dB' % d.max(), '| limiter max %.1f dB' % (-20 * np.log10(lim.min())))
print('loudness per scene', {q: round(float(db(o[int(min(s['start'] for s in SH if s['seq'] == q) * sr):int(max(s['start'] + s['dur'] for s in SH if s['seq'] == q) * sr)]))) for q in range(1, 11)})
