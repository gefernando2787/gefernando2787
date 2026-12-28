# "Babalikan Kita": theme song of Barangay Pag-asa, 30 s instrumental demo. Original melody, no third-party audio.
# 88 bpm, C major. Bars 1-2: the lullaby (same tune as Ep 8-10) as a music box in the rain. Bars 3-10: the chorus, one lead note per sung syllable.
import numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; E = 60 / 88 / 2; BAR = 8 * E; T = 30.4; N = int((T + 6) * SR); R = np.random.default_rng(5)
D = np.zeros((N, 2)); V = np.zeros((N, 2))   # dry, send to reverb
def put(y, t, a=1.0, pan=0.0, rev=.35):
    i = max(0, int(t * SR)); y = y[:N - i]
    for c, g in ((0, np.sqrt((1 - pan) / 2)), (1, np.sqrt((1 + pan) / 2))): D[i:i + len(y), c] += y * a * g * 1.414; V[i:i + len(y), c] += y * a * g * rev
hz = lambda n: 440 * 2 ** ((n - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
def flt(y, f, k='low', o=2): return ss.lfilter(*ss.butter(o, np.array(f) / (SR / 2), k), y)
def piano(n, d, v):
    t = tt(d + 1.6); f = hz(n); y = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * t) / k ** 1.6 * np.exp(-t * (.8 + .5 * k)) for k in range(1, 8)); return y * np.minimum(1, t / .005) * np.exp(-np.maximum(0, t - d) * 5) * v
def guitar(n, v, d=2.6):   # plucked nylon string
    P = SR / hz(n); k = int(P); fr = P - k; t = tt(d); x = np.zeros(len(t)); b = flt(R.uniform(-1, 1, k * 3), 2600)[-k:]; x[:k] = b - b.mean()
    a = np.zeros(k + 2); a[0] = 1; a[k] = -.9965 * (1 - fr); a[k + 1] = -.9965 * fr; y = flt(ss.lfilter([1], a, x), 3800); return y / np.abs(y).max() * np.exp(-t * 1.1) * np.clip((d - t) / .2, 0, 1) * v
def bow(n, d, v, att=.12, rel=.3, br=1700, vib=.006):   # cello / strings
    t = tt(d + rel); y = 0; vb = vib * np.minimum(1, t / .5) * np.sin(2 * np.pi * 5.2 * t)
    for c in (-.07, 0, .06): y = y + ss.sawtooth(2 * np.pi * np.cumsum(hz(n + c) * (1 + vb)) / SR + R.uniform(0, 6))
    return flt(y, br) * np.minimum(1, t / att) * np.clip((d + rel - t) / rel, 0, 1) * v / 3
def flute(n, d, v):
    t = tt(d + .18); p = 2 * np.pi * np.cumsum(hz(n) * (1 + .005 * np.minimum(1, t / .45) * np.sin(2 * np.pi * 5 * t))) / SR
    y = np.sin(p) + .28 * np.sin(2 * p) + .09 * np.sin(3 * p) + flt(R.normal(0, 1, len(t)), [900, 4200], 'band') * .05; return y * np.minimum(1, t / .06) * np.clip((d + .18 - t) / .18, 0, 1) * v
def box(n, v): t = tt(3); return sum(np.sin(2 * np.pi * hz(n) * r * t) * a * np.exp(-t * q) for r, a, q in ((1, 1, 1.6), (2, .4, 2.4), (3.01, .2, 4), (5.4, .06, 9))) * np.minimum(1, t / .002) * v
def brush(v): t = tt(.22); return flt(R.normal(0, 1, len(t)), [1800, 7000], 'band') * np.exp(-t * 20) * np.minimum(1, t / .012) * v
def soft(v): t = tt(.6); return np.sin(2 * np.pi * (52 * t + 3 * (1 - np.exp(-18 * t)))) * np.exp(-t * 8) * v

# rain: strong at the start, a whisper under the song
r = flt(R.normal(0, 1, N), [700, 7500], 'band'); r2 = flt(R.normal(0, 1, N), [700, 7500], 'band'); tx = np.arange(N) / SR; env = np.interp(tx, [0, .8, 4.5, 8, 26, 29.5, 30.4], [0, .034, .03, .009, .009, .02, .0]); D[:, 0] += r * env; D[:, 1] += r2 * env

# intro: "Ulan, ulan, pantay kawayan"
for i, n in enumerate((67, 69, 67, 64, 62, 64, 60, 62)): put(box(n + 12, .16), .5 + i * 2 * E * .92, 1, .1, .8)
t0 = .5 + 2 * BAR - 2 * E * .4
put(bow(48, BAR, .05, 1.6, .8, 700), t0 - BAR * .9, 1, -.1, .5)

CH = [(48, (55, 60, 64)), (47, (55, 59, 62)), (45, (57, 60, 64)), (41, (57, 60, 65)), (41, (57, 60, 65)), (40, (55, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64))]
for b, (root, c) in enumerate(CH):
    x = t0 + b * BAR; big = b >= 4; g = .10 + .008 * b
    for k, m in enumerate((root, c[0], c[1], c[2], c[1], c[2], c[1], c[0])):
        if b == 6 and k >= 4: m = (43, 55, 59, 62)[k - 4]   # F then G
        if b == 7 and k > 4: continue
        put(guitar(m, g * (1.25 if k == 0 else .8)), x + k * E + R.uniform(-.006, .006), 1, -.32, .3)
    parts = [(root, c, 0, BAR)] if b != 6 else [(41, c, 0, BAR / 2), (43, (55, 59, 62), BAR / 2, BAR / 2)]
    for rt, cc, o, d in parts:
        if b == 7: d = BAR * 1.25
        put(piano(rt - (12 if rt > 43 else 0), d, .09 + .012 * b), x + o, 1, 0, .3); put(bow(rt - (12 if rt > 43 else 0), d, .035 + .008 * b, .2, .4, 420, 0), x + o, 1, 0, .1)
        for m in cc: put(piano(m, d, .05), x + o, 1, .12, .4)
        if b >= 2:
            for j, m in enumerate(cc): put(bow(m + (12 if big and j else 0), d, .045 + .018 * big, .5, .7, 1500 + 700 * big), x + o, 1, (-.5, .1, .5)[j], .7)
    if 2 <= b < 7:
        for k in (0, 4): put(soft(.2 + .08 * big), x + k * E, 1, 0, .1)
        for k in (2, 6): put(brush(.10 + .05 * big), x + k * E, 1, .15, .4)

# the chorus melody: (eighth, note, syllable), 16 eighths per line
L = [[(0, 67, 'Di'), (1, 69, 'to '), (2, 67, 'ka '), (3, 72, 'lang, '), (6, 72, 'ba'), (7, 74, 'ba'), (8, 74, 'li'), (9, 71, 'kan '), (10, 69, 'ki'), (11, 67, 'ta')],
     [(0, 69, 'U'), (1, 71, 'mu'), (2, 72, 'lan '), (3, 76, 'man, '), (5, 76, 'bu'), (6, 74, 'mag'), (7, 72, 'yo, '), (8, 72, 'ha'), (9, 72, 'ha'), (10, 69, 'na'), (11, 72, 'pin '), (12, 74, 'ki'), (13, 72, 'ta')],
     [(0, 72, 'Ka'), (1, 74, 'hit '), (2, 76, 'i'), (3, 77, 'lang '), (4, 79, 'ta'), (5, 77, 'on, '), (8, 76, 'ka'), (9, 76, 'hit '), (10, 74, 'ma'), (11, 72, 'tan'), (12, 74, 'da '), (13, 76, 'na')],
     [(0, 77, 'Di'), (1, 76, 'to '), (2, 74, 'lang '), (3, 72, 'a'), (4, 74, 'ko, '), (6, 74, 'ba'), (7, 76, 'ba'), (8, 76, 'li'), (9, 74, 'kan '), (10, 74, 'ki'), (11, 72, 'ta')]]
cues = []
for q, ln in enumerate(L):
    s = t0 + q * 2 * BAR; row = []
    for i, (k, n, w) in enumerate(ln):
        end = ln[i + 1][0] if i + 1 < len(ln) else (15.2 if q < 3 else 20); d = (end - k) * E; d = min(d, 4.2 * E if q < 3 else 9 * E); x = s + k * E; row.append((x, w)); a = .8 + .17 * q
        put(piano(n, d, .20 * a), x, 1, .08, .45)
        if q < 2: put(flute(n, d * .97, .05 * (1 if q else .75)), x, 1, .05, .6)
        else: put(bow(n - 12, d, .17, .07, .2, 2300), x, 1, -.05, .5); put(flute(n, d * .97, .038), x, 1, .1, .6)
    cues.append((row, s + 2 * BAR))
for i, n in enumerate((67, 69, 67, 64)): put(box(n + 12, .075), t0 + 7 * BAR + (6 + i * 1.5) * E, 1, .15, .9)   # the lullaby answers

ir = R.normal(0, 1, (int(2.4 * SR), 2)); ti = np.arange(len(ir)) / SR; ir = np.stack([flt(ir[:, c], 4200) * np.exp(-ti * 2.6) * np.minimum(1, ti / .02) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0))
W = np.stack([ss.fftconvolve(V[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
y = (D + W * .8)[:int(T * SR)]; y = np.stack([flt(y[:, c], 32, 'high') for c in (0, 1)], 1); f = int(2 * SR); y[-f:] *= (np.linspace(1, 0, f) ** 1.3)[:, None]
y = y / np.abs(y).max() * 1.0; y = np.tanh(y); y *= .89 / np.abs(y).max(); wf.write('theme.wav', SR, (y * 32767).astype(np.int16))

# lyric guide (syllables light up with the melody)
hh = lambda t: '%d:%02d:%05.2f' % (t // 3600, t // 60 % 60, t % 60)
A = "[Script Info]\nPlayResX: 1080\nPlayResY: 1080\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\nStyle: K,Montserrat,58,&H006ACFFF,&H00FFFFFF,&H00100A08,&H80000000,1,1,4,2,2,60,60,120\n\n[Events]\nFormat: Layer, Start, End, Style, Text\n"
A += f"Dialogue: 0,{hh(.3)},{hh(t0 - .15)},K,{{\\fad(400,300)\\1c&HFFFFFF&}}♪ Ulan, ulan, pantay kawayan ♪\n"
for i, (row, e) in enumerate(cues):
    s = row[0][0] - .12; tx = '{\\k12}'
    for j, (x, w) in enumerate(row): tx += '{\\k%d}%s' % (round(((row[j + 1][0] if j + 1 < len(row) else x + .7) - x) * 100), w)
    A += f"Dialogue: 0,{hh(s)},{hh(min(e - .14, T))},K,{tx}\n"
open('lyrics.ass', 'w').write(A)
print('t0 %.2f  end %.2f' % (t0, t0 + 8 * BAR)); m = y.mean(1); print('rms dB/2s', [round(20 * np.log10(np.sqrt((m[i:i + 2 * SR] ** 2).mean()) + 1e-6), 1) for i in range(0, len(m) - SR, 2 * SR)], 'peak', np.abs(y).max())

def pk(n, x, d=.5):   # tuning check: strongest partial near a note, in cents
    g = guitar(n, 1); F = np.abs(np.fft.rfft(g[:SR] * np.hanning(SR), SR * 8)); f = np.arange(len(F)) / 8; w = (f > hz(n) * .96) & (f < hz(n) * 1.04); return round(1200 * np.log2(f[w][F[w].argmax()] / hz(n)), 1)
print('guitar cents', [pk(n, 0) for n in (40, 48, 55, 60, 65)])
F = np.abs(np.fft.rfft(y.mean(1))) ** 2; f = np.fft.rfftfreq(len(y), 1 / SR); print('bands %', {k: round(100 * F[(f >= a) & (f < b)].sum() / F.sum()) for k, a, b in (('<120', 0, 120), ('120-400', 120, 400), ('400-1500', 400, 1500), ('1.5k-6k', 1500, 6000), ('>6k', 6000, 24000))})
