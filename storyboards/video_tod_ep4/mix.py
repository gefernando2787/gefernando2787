# Episode 4: voices + scene sounds + music.wav -> mix.wav (one mix, both sizes have the same timing). The music leans back smoothly while people talk. usage: mix.py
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
rain(0, at('1n'), .035); clock(at('1d'), at('1n'), .05, .09); room(0, at('1n'), .012)
rain(at('2a'), at('4e'), .035); rain(at('4f'), at('5a'), .035); room(at('2a'), at('4e'), .016); room(at('4f'), at('5a'), .016); drip(at('2a'), at('5a'), .03)
rain(at('5a'), at('5b'), .08); hall_(at('5b'), at('6a'), .016); lamps(at('5b'), at('6a'), .008); rain(at('5b'), at('6i'), .018); rain(at('6j'), at('8a'), .018); clock(at('6a'), at('6i'), .06); clock(at('6j'), at('7z5', 3), .05); lamps(at('7b', .5), at('8a'), .006)
van(at('8a'), at('9a'), .075); rain(at('8a'), at('9a'), .03); fire(at('9a'), at('10a0'), .02); rain(at('9a'), at('10a0'), .014); van(at('10a0'), at('10a'), .03); rain(at('10a0'), at('10b'), .07); river(at('10a'), at('10b'), .05)
river(at('10b'), at('10r'), .025); rain(at('10b'), at('10r'), .03); drip(at('10b'), at('10i'), .025); clock(at('10f'), at('10i'), .05, .08)
# --- events
lock(at('1a', .4), .35); lock(at('1a', 1.3), .4); steps(at('1c', .2), end('1c'), .5, .09); switch(at('1c', 2.9), .2); creak(at('1d', .05), 1.1, .2); steps(at('1d', .5), at('1e', 1.5), .62, .12, -.3); heart(at('1f', .1), end('1f') - .2, .26)
creak(at('1g', .1), .5, .12); cup(at('1h', 4.5), .12); steps(at('1i', .2), end('1i') - .2, .6, .15, .2); buzz(at('1j', .12), .1, 1); heart(at('1j', .2), at('1l') - .2, .34); cup(at('1l', 3.5), .05); steps(at('1m', .1), at('1m', 1.2), .5, .06, .6); thud(at('1m', 1.5), .35, .8); [thud(at('1n', o), .45) for o in (.35, 1.15, 1.95)]
creak(at('2a', .2), 1.2, .16, .4); thud(at('2a', 1.6), .35, 1.); steps(at('2b', .05), at('2b', .9), .28, .12); paper(at('2l', 2.4), .09); [paper(at('3a', .2 + k * .55), .08) for k in range(6)]; paper(at('3b', .3), .05); [add(at('3g', .4 + k * .42), hit(.1, 1800, 6500, 34), .09, (-.5, 0, .5)[k % 3]) for k in range(12)]; paper(at('3m', 1.3), .09)
room(at('4e'), at('4f'), .02); paper(at('4e', .4), .09); paper(at('4f', .2), .08); thud(at('4f', 2.2), .4, .8); steps(at('4h', .1), at('4h', .9), .4, .08); creak(at('4k', .2), .5, .1); switch(at('4n', 1.6), .16); creak(at('4p', 4.0), .9, .18, .4)
steps(at('5a', .2), end('5a'), .55, .1); steps(at('5b', .1), end('5b'), .55, .12, -.2); steps(at('5b', .35), end('5b'), .83, .05, .7); add(at('5c', .05), hit(.25, 900, 5000, 14), .12); add(at('5g', 4.5), hit(.25, 2600, 8000, 16), .07, .2); add(at('5h', .1), hit(.2, 2600, 8000, 18), .05)
lock(at('6a', .1), .2); creak(at('6a', .4), .8, .12, .3); thud(at('6b', .7), .12, .3); add(at('6b2', 3.9), hit(.3, 2600, 8500, 14), .09); lock(at('6c', .05), .3); add(at('6c', .25), bed(.5, 200, 2200, .1), .14); [paper(at('6c', .6 + k * .3), .05) for k in range(5)]; [paper(at('6d', .3 + k * 1.9), .09) for k in range(3)]; [paper(at('6e', o), .09) for o in (.2, 2.6)]; paper(at('6f', .2), .08)
nib(at('6i', .3), end('6i') - .5, .04); add(at('6j', .5), hit(.06, 1500, 6000, 60), .1); nib(at('6k', .9), at('6k', 2.6), .07); paper(at('6l', .3), .09); paper(at('6l', 3.2), .08); paper(at('6m', .15), .09); paper(at('6n', .1), .09); [switch(at('6o', .3 + k * .7), .24) or thud(at('6o', .3 + k * .7), .2, .4) for k in range(3)]; switch(at('6p', .2), .28); steps(at('6p', .2), at('7a', .7), .66, .15)
switch(at('7b', .05), .28); creak(at('7b', 1.2), .5, .1); add(at('7d', 4.9), hit(.05, 1200, 5000, 60), .07); thud(at('7g', .25), .7, .9); add(at('7g', .25), hit(.25, 200, 3000, 16), .35); paper(at('7j', .2), .07); paper(at('7k', 4.6), .06); paper(at('7q', .1), .09); nib(at('7r', 2.6), at('7r', 3.1), .07); paper(at('7s1', 4.7), .09); heart(at('7u', 1.8), at('7x'), .32); creak(at('7x', .02), .8, .18, .5); steps(at('7x', .6), at('7x', 2), .5, .09, .5)
steps(at('7z4', 2.4), at('7z4', 3), .5, .1, .4); steps(at('7z5', .1), at('7z5', 3.2), .34, .1, .4); thud(at('7z5', 3.9), .5, 1.2); [add(at('8e', o), hit(.3, 200, 1800, 14), .12, .5) for o in (1.5, 3.9)]; paper(at('8g', .3), .09); nib(at('8h', .6), end('8h') - .6, .055); paper(at('8i', .1), .07); add(at('8k', 2.5), F(R.standard_normal(int(.7 * sr)), [1200, 4200]) * np.hanning(int(.7 * sr)), .07, .3)
spoon(at('9a', 1.5), .05); knock(at('9b', .15), .55); steps(at('9c', .05), at('9c', .5), .25, .1); heart(at('9b', .3), at('9e'), .24); spoon(at('9e', .5), .16); add(at('9e', .5), hit(.2, 400, 4000, 20), .16); spoon(at('9e', .85), .09)
for k in range(5):
    lock(at('9f', .2 + k * .44), .34)
    if k % 2 == 0: add(at('9f', .2 + k * .44 + .55), hit(.16, 200, 2400, 24), .22, .2); spoon(at('9f', .2 + k * .44 + .55), .07)
    else: add(at('9f', .2 + k * .44 + .05), hit(.16, 500, 3800, 22), .2, .2)
creak(at('9f', 2.5), .9, .2, .3); steps(at('9k', .1), at('9k', .9), .5, .06, -.5); steps(at('9l', .05), at('9l', .7), .4, .08, -.5); add(at('9m', .2), hit(.35, 300, 3200, 12), .1, .3); spoon(at('9m', .5), .07)
creak(at('10a0', .1), .5, .14); add(at('10a1', 5.3), hit(.3, 120, 1400, 14), .25); steps(at('10a', .1), at('10a', 1), .5, .1); thunder(at('10a', .3), .16); creak(at('10b', .05), 1.3, .2, .3); steps(at('10c', .2), at('10c', 1.6), .7, .08); [paper(at('10d', .5 + k * 1.7), .04) for k in range(4)]; cup(at('10f', .3), .05)
creak(at('10i', .3), 1., .22, .6); creak(at('10i', 1.5), .7, .14, .6); heart(at('10i', .2), at('10k'), .3); steps(at('10k', .1), at('10k', 1.9), .75, .1, .5); add(at('10m', .1), hit(.3, 900, 4200, 14), .06); heart(at('10n', 2.6), at('10p'), .28); thunder(at('10p', .1), .3); heart(at('10p', .6), at('10q'), .34)
knock(at('10q', .35), .62); switch(at('10q', 1.9), .25); thud(at('10q', 2.0), .9, 2.)
L = int(1.6 * sr); x = np.arange(L) / sr; ir = np.stack([F(R.standard_normal(L), [200, 4000]) * np.exp(-x * 5) for _ in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); ir = ir.astype(np.float32); fx += .35 * np.stack([oaconvolve(fx[:, i], ir[:, i])[:N] for i in (0, 1)], 1)
# --- voices: same loudness for every line, whispers a little under, soft edges, no room effect
PHONE = {'9d'}; REC = {s['id']: (320, 3200) for s in SH if s['sp'] == 'BOSES' or s['id'] in PHONE}; SOFT = {s['id'] for s in SH if s['ln'] and 'whisper' in (re.match(r'\[([^\]]*)', s['ln']) or [''])[0]}; vo = np.zeros(N, np.float32); on = np.zeros(N, np.float32)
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
