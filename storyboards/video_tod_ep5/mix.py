# Episode 5: voices + scene sounds + music.wav -> mix.wav (one mix, both sizes have the same timing). The music leans back smoothly while people talk. usage: mix.py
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
def drip(a, b, g): [add(t, np.sin(2 * np.pi * (900 + 500 * np.exp(-T(.12) * 60)) * T(.12)) * np.exp(-T(.12) * 38), g, R.uniform(-.6, .6)) for t in np.cumsum(R.exponential(2.2, 60)) + a if t < b]
def cup(t, g): x = T(.3); add(t, (np.sin(2 * np.pi * 1480 * x) + .5 * np.sin(2 * np.pi * 2610 * x)) * np.exp(-x * 24) * np.minimum(1, x / .002), g); add(t, hit(.08, 300, 2400, 40), g)
def switch(t, g=.2): add(t, hit(.04, 1600, 7000, 90), g, .2); add(t + .05, hit(.05, 700, 3000, 70), g * .7, .2)
def lamps(a, b, g): x = T(b - a); add(a, (np.sin(2 * np.pi * 120 * x) + .4 * np.sin(2 * np.pi * 360 * x)) * np.minimum(1, np.minimum(x, x[::-1]) / .3), g)
def river(a, b, g): x = T(b - a); add(a, F(R.standard_normal(len(x)), [180, 1400]) * (.55 + .45 * np.sin(2 * np.pi * .31 * x)) * np.minimum(1, np.minimum(x, x[::-1]) / .8), g, -.4)
fan(0, at('1h'), .03); clock(0, at('1g'), .04, .09); room(0, at('1h'), .014); paper(at('1d', .1), .09); paper(at('1f', .4), .09); thud(at('1f', 2.1), .3, .9); [thud(at('1h', o), .45) for o in (.35, .95, 1.6)]
rain(at('2a'), at('2g'), .03); river(at('2a'), at('2g'), .02); knock(at('2a', .1), .6); drip(at('2a'), at('3a'), .025); heart(at('2a', .9), at('2c') - .2, .26); heart(at('2d'), end('2d') - .3, .2); creak(at('2g', .3), 1.1, .26); river(at('2g'), at('2h'), .07); rain(at('2h'), at('3a'), .03); river(at('2h'), at('3a'), .02)
creak(at('2h', .05), .8, .16, -.4); steps(at('2h', .1), at('2h', 1.2), .5, .1, -.3); cup(at('2h', 1.2), .08); thud(at('2i', .1), .12, .4); paper(at('2i', 1.5), .07)
river(at('3a'), at('4a'), .05); crickets(at('3a'), at('4a'), .012); [creak(at(k, o), .7, .05, p) for k, o, p in (('3b', 2, .4), ('3e', 1, -.4), ('3g', 3, .3), ('3i', .2, -.3), ('3n', 1, .4), ('3p', .8, -.2))]; [add(at(k, o), bed(.9, 300, 2200, .35), .07, .4) for k, o in (('3a', .5), ('3c', 1.2), ('3e', 3), ('3h', 4), ('3n', 2.6))]
fire(at('4a'), at('6a'), .008); room(at('4a'), at('6a'), .014); add(at('4b', .2), hit(.12, 300, 2200, 24), .08, .4); creak(at('4f', .1), 1.1, .14, -.5); rain(at('4f', .5), at('4g', 2.4), .03); steps(at('4h', .05), at('4h', .5), .35, .09, .4); add(at('4i', 3.9), bed(.3, 500, 3000, .1), .05, .4); paper(at('4n', .2), .08)
paper(at('5a', .2), .08); add(at('5b', 1.7), hit(.06, 900, 5000, 60), .1); nib(at('5d', .5), at('5d', 4.2), .05); nib(at('5h', .5), at('5h', 3), .055); drip(at('5a'), at('6a'), .012)
fan(at('6a'), at('6i'), .025); clock(at('6a'), at('6i'), .05); paper(at('6a', .2), .07); [paper(at('6c', o), .07) for o in (1, 2.6)]; thud(at('6c', 3.6), .12, .4); creak(at('6d', .02), .6, .12, -.5); steps(at('6d', .1), at('6d', .8), .3, .08, -.4); paper(at('6e', 1.9), .09); [nib(at('6f', .5 + k * .36), at('6f', .5 + k * .36 + .22), .07) for k in range(12)]; paper(at('6g', .1), .07); add(at('6i', 0), bed(at('7a') - at('6i'), 900, 7000, 1.), .035); steps(at('6i', .02), at('6i', .5), .22, .11, -.4); paper(at('6k', 3.6), .07); paper(at('6l', .9), .07)
def projector(a, b, g): [add(t, hit(.03, 900, 4200, 110), g, -.1) for t in np.arange(a, b, 1 / 9)]; lamps(a, b, g * .25)
room(at('7a'), at('11a'), .014); projector(at('7a'), at('7k', 2.9), .02); thud(at('7k', 2.9), .35, .8); switch(at('7k', 2.9), .3); steps(at('7b', .02), at('7b', .5), .4, .09, .5); paper(at('7c', .6), .08); paper(at('7d', .1), .08); add(at('7d', 2.0), hit(.18, 120, 1500, 22), .35); [spoon(at('7f', .5 + k * 1.05), .025, (-.5, 0, .4, .1)[k]) for k in range(4)]; paper(at('7l', .3), .08); paper(at('7m', .2), .1); heart(at('7m', 3.4), at('7n', .2), .28); knock(at('7n', .5), .62); heart(at('7n', 1.9), end('7n'), .3)
creak(at('8a', .02), 1., .2, .5); steps(at('8a', .2), at('8a', 5.2), .7, .1, .4); paper(at('8b', .1), .06); creak(at('8c', .1), .5, .1, .4); cup(at('8c', 1.9), .09); cup(at('8e', 6.5), .09); paper(at('8f', .4), .08); nib(at('8i', .5), at('8i', .85), .09); nib(at('8i', 1.1), at('8i', 3.5), .08); nib(at('8i', 3.7), at('8i', 4.1), .09); paper(at('8j', .1), .09); clock(at('8f'), at('8l'), .04, .07); clock(at('8l'), at('8l', 2.3), .2, .32); heart(at('8k', .4), at('8n') - .2, .22)
switch(at('8n', .12), .45); thud(at('8n', .15), .75, 1.6); projector(at('8n', .2), at('10r'), .018)
for k, o in (('8o', .02), ('8p', .02), ('8q', .02), ('8r', .8), ('8r', 2.1), ('8r', 3.5), ('8r', 5), ('8r', 6.4)): add(at(k, o), hit(.2, 160, 1400, 18), .22, R.uniform(-.5, .5)); creak(at(k, o), .3, .06, .2)
thud(at('8t', 3.9), .35, .6); paper(at('8t', 4), .1); [add(at('8u', .6 + k * .11), hit(.1, 150, 1700, 30), .16, (k % 4 - 1.5) * .3) for k in range(12)]; heart(at('8v', .1), end('8v'), .3); steps(at('8w', .02), at('8w', .7), .33, .12, -.5); lock(at('8y', .1), .35); lock(at('8y', 3.5), .2)
steps(at('9a', .05), at('9a', .7), .5, .08, -.3); add(at('9b', .2), hit(.2, 130, 1500, 18), .25, .3); heart(at('9d', .1), at('9d', 1.1), .24); steps(at('9h', .02), at('9h', .5), .3, .1, -.3); lock(at('9h', 4.9), .22); paper(at('9i', 5.1), .06); thud(at('9k', .1), .12, .4)
rain(at('10g'), at('10i'), .1); thunder(at('10g', .1), .16); steps(at('10g', .1), at('10g', .7), .2, .12, .3); fan(at('10g'), at('10i'), .02); steps(at('10h', 3), at('10h', 5.8), .32, .06, .5); steps(at('10r', .02), at('10r', .3), .3, .08, -.5)
crickets(at('11a'), at('11f'), .01); add(at('11a'), bed(at('11f') - at('11a'), 300, 1500, 1.5), .012); [spoon(t, .03, .4) for t in (at('11f', .4), at('11f', 1.5), at('11f', 3.1), at('11f', 4.3))]; fire(at('11f'), at('12a'), .012); paper(at('11e', 4.3), .07)
room(at('12a'), at('13a'), .02); clock(at('12c'), at('12h'), .03); iron_ = add(at('12a', .05), hit(.3, 300, 3200, 14), .14, .5); paper(at('12c', .2), .07); add(at('12h', .5), bed(5., 2200, 7500, .2) * (.5 + .5 * np.sin(2 * np.pi * 3.2 * T(5.))), .05)
fan(at('13a'), at('13k'), .03); add(at('13a'), bed(at('13k') - at('13a'), 200, 1400, .8), .016); add(at('13a', .2), hit(.14, 120, 1700, 24), .3, .3); add(at('13d', 1.6), hit(.14, 120, 1700, 24), .2, .3); [tick(at('13e', .1 + k * .07), .05) for k in range(14)]; buzz(at('13e', 2.0), .05, 0); paper(at('13i', 1.2), .09); nib(at('13j', 1.9), at('13j', 2.5), .09)
L = int(1.6 * sr); x = np.arange(L) / sr; ir = np.stack([F(R.standard_normal(L), [200, 4000]) * np.exp(-x * 5) for _ in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); ir = ir.astype(np.float32); fx += .35 * np.stack([oaconvolve(fx[:, i], ir[:, i])[:N] for i in (0, 1)], 1)
# --- voices: same loudness for every line, whispers a little under, soft edges, no room effect
PHONE = {'2b'}; REC = {s['id']: (250, 2600) for s in SH if s['sp'] == 'BOSES' or s['id'] in PHONE}; SOFT = {s['id'] for s in SH if s['ln'] and 'whisper' in (re.match(r'\[([^\]]*)', s['ln']) or [''])[0]}; vo = np.zeros(N, np.float32); on = np.zeros(N, np.float32)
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
print('loudness per scene', {q: round(float(db(o[int(min(s['start'] for s in SH if s['seq'] == q) * sr):int(max(s['start'] + s['dur'] for s in SH if s['seq'] == q) * sr)]))) for q in range(1, 14)})
