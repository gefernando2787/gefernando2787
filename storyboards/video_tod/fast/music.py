# Second score of the fast trailer: ONE pulse (120 a minute) from the first frame to the last, layers that fade in and out over it, one long hall that carries every ending into the next scene.
# Sampled strings, piano, low brass and taiko from FluidR3_GM.sf2 (Frank Wen, MIT licence) + own synthesis. usage: music.py -> music.wav (cues from edit.json; edit.py keeps the cuts on the beat)
import json, os, subprocess, mido, numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt, fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__))); J = json.load(open('edit.json')); sr = 48000; N = int((J['total'] + .5) * sr); X = np.arange(N) / sr; R = np.random.default_rng(7); M = {}; [M.setdefault(e['mark'], []).append(e['t']) for e in J['clips']]; m = lambda k, i=0: M[k][i]
B = .5; f = lambda n: 440 * 2 ** ((n - 69) / 12); lp = lambda x, c, o=2: sosfilt(butter(o, c, 'low', fs=sr, output='sos'), x, axis=0); hp = lambda x, c, o=2: sosfilt(butter(o, c, 'high', fs=sr, output='sos'), x, axis=0)
bu, tk, c1, s2, ck, out, ca, st, co, ri, dr, li, hu, rg, ph, lo, c4, ch, kn, ro, la, si, ti, of, he, s3, en, END = m('bukas'), m('tick'), m('card'), m('setup'), m('clock'), m('out'), m('calm'), m('stop'), m('cold'), m('rise'), m('drive'), m('lids'), m('hush'), m('ring'), m('phone'), m('low'), m('card', 1), m('chase'), m('knock'), m('roll'), m('lamps'), m('silence'), m('title'), m('office'), m('heart'), m('stop', 1), m('end'), J['total']
def curve(*p):      # smooth automation: (time, level) points
    t, v = zip(*p); y = np.interp(X, t, v); k = int(.12 * sr); return fftconvolve(np.pad(y, k, 'edge'), np.hanning(k) / np.hanning(k).sum(), 'same')[k:-k]
# ---- harmony: upper voices move by one step at a time, the bass hardly moves. (time, chord, bass)
AM, FA, DM, E, BF = (57, 60, 64), (57, 60, 65), (57, 62, 65), (56, 59, 64), (58, 61, 65); H = []
def prog(a, b, L, bar=2.):
    k = 0
    while a + k * bar < b - .3: c, r = L[k % len(L)]; H.append((a + k * bar, min(bar, b - a - k * bar), c, r)); k += 1
P0 = [(AM, 33), (FA, 33), (DM, 33), (E, 32)]; UP = [(tuple(q + 1 for q in c), r + 1) for c, r in P0]
prog(0, bu, P0); prog(c1, s2, [(AM, 33), (E, 28)], 1.5); prog(s2, ck, P0); prog(ck, out, [(E, 28)]); prog(ca, st, [((57, 60, 65), 29), ((55, 60, 64), 36)], 1.25); prog(co, dr, P0, 2.4); prog(dr, li, P0); prog(li, hu, [(FA, 29), (E, 28)]); prog(ph, c4, [(E, 28), ((58, 62, 64), 28)], 2.4); prog(c4, ch, [(AM, 33), (E, 28)], 1.5); prog(ch, kn, P0); prog(kn, ro, UP); prog(ro, la, [(tuple(q + 1 for q in E), 29)], 3); prog(la, si, [(AM, 33), (FA, 29), (DM, 26), (E, 28)], (si - la) / 4); prog(ti, of, [(AM, 33)], 3.5); prog(of, he, [(AM, 33), (FA, 33), (DM, 33), (E, 32)], (he - of) / 4); prog(en, END, [(AM, 33)], 4)
def at(t): return next(((c, r) for a, d, c, r in reversed(H) if a <= t + 1e-6 and t < a + d + .8), (AM, 33))
# ---- sampled players, dry, one file per group so each gets its own room and automation
def play(name, inst, notes):      # notes: (time, length, pitch, velocity, player)
    mid = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=1000000)); ev = []
    for i, (p, pan) in enumerate(inst): tr += [mido.Message('program_change', channel=i, program=p), mido.Message('control_change', channel=i, control=7, value=110), mido.Message('control_change', channel=i, control=10, value=pan)]
    for t, d, p, v, c in notes: j = max(0, t + R.normal(0, .004)); v = int(np.clip(v * R.uniform(.9, 1.06), 1, 127)); ev += [(j, 1, mido.Message('note_on', channel=c, note=int(p), velocity=v)), (j + d, 0, mido.Message('note_off', channel=c, note=int(p)))]
    now = 0
    for t, _, x in sorted(ev, key=lambda e: e[:2]): k = round(t * 960); tr.append(x.copy(time=max(0, k - now))); now = max(now, k)
    mid.save(f'{TMP}/{name}.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-r', '48000', '-g', '.3', '-R', '0', '-C', '0', '-o', 'synth.polyphony=512', '-F', f'{TMP}/{name}.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', f'{TMP}/{name}.mid'], check=True); y = w.read(f'{TMP}/{name}.wav')[1].astype(np.float32) / 32768; y = np.pad(y, ((0, max(0, N - len(y))), (0, 0)))[:N]; return y / (np.abs(y).max() + 1e-9)
TMP = os.environ.get('TMPDIR', '/tmp') + '/tod_music'; os.makedirs(TMP, exist_ok=True)
pads = [(a - .12, d + .55, q + o, v, i) for a, d, c, r in H for q in c for o, v, i in ((0, 84, 0), (12, 62, 1))] + [(a - .1, d + .45, r + o, 88, 2) for a, d, c, r in H for o in (0, 12)]; strings = play('pads', [(49, 50), (48, 78), (43, 64)], pads)
os_ = []
for a, b, hi in ((s2 + 4, ck, 0), (co + 4.5, ri, 0), (dr, hu, 1), (ch, la, 1), (la, si, 1)):
    for i in range(int(round((b - a) / (B / 4)))):      # running sixteenths; accents wander 3+3+2 so the ear leans forward
        t = a + i * B / 4; c, r = at(t); k = (t - a) / (b - a); ac = i % 8 in (0, 3, 6); up = r % 12; root = 45 if r == 33 else r + 12
        os_.append((t, .10, (root, root, c[2] - 12, root, root, c[1] - 12, root, c[2] - 12)[i % 8], (96 if ac else 62) + 18 * k, 0)); hi and i % 2 == 0 and os_.append((t, .10, c[(i // 2) % 3] + 12, (80 if ac else 54) + 22 * k, 1))
ostin = play('ost', [(48, 44), (48, 88), (45, 60)], os_ + [(t, .1, p, v * .8, 2) for t, d, p, v, c in os_ if c == 0])
TH = (69, 72, 71, 68); key = []; big = []
def theme(L, t, q, v, o, inst, last=2.2):
    for k, p in enumerate(TH): [L.append((t + k * q, q * (last if k == 3 else 1.25), p + z, v + 2 * k, inst)) for z in o]
for t, q, v, o in ((1., 1., 70, (12,)), (5., .75, 78, (12,)), (c1 + .5, .5, 104, (0, 12)), (s2 + 2, 1., 80, (0,)), (s2 + 7, 1., 88, (0, 12)), (co + 1.5, 1.5, 82, (0,)), (rg + .5, .75, 74, (12,)), (c4 + .5, .5, 110, (-12, 0, 12)), (of + .5, 1., 84, (0,)), (of + 4.5, .75, 92, (0, 12)), (en + .5, .75, 84, (0, 12))): theme(key, t, q, v, o, 0)
[key.append((ca + k * .25, 1.6, p, 72, 0)) for k, p in enumerate((65, 69, 72, 76, 77, 76, 72, 79))]; piano = play('piano', [(0, 64)], key)
theme(big, c1 + .5, .5, 96, (-12, 0), 0, 1.6); theme(big, dr + 2, 1., 92, (-12,), 0); theme(big, dr + 6, 1., 100, (-12, 0), 0); theme(big, c4 + .5, .5, 104, (-12, 0), 0, 1.6); theme(big, ch + 1, 1., 100, (-12,), 0); theme(big, kn, 1., 106, (-11, 1), 0, 1.); theme(big, la, (si - la) / 4, 116, (-12, 0), 0, .95); theme(big, la, (si - la) / 4, 112, (0, 12), 2, .95); theme(big, ti + 1., .5, 108, (-12, 0), 0, 1.6)
[big.append((t, .9, p, v, 1)) for t, v in ((c1, 118), (out, 104), (m('slam'), 110), (m('slam', 2), 112), (c4, 124), (la, 118), (ti, 104), (ti + .5, 124), (s3, 122)) for p in (at(t)[1], at(t)[1] + 12, at(t)[1] + 19)]; brass = play('brass', [(60, 56), (58, 70), (48, 60)], big)
dr_ = []
def drums(a, b, pat, v0, v1):
    for i in range(int(round((b - a) / (B / 2)))):
        t = a + i * B / 2; k = (t - a) / (b - a)
        if i % 8 in pat: dr_.append((t, .5, 36 if i % 8 == 0 else 41 if i % 8 == 4 else 45, (v0 + (v1 - v0) * k) * (1.1 if i % 8 == 0 else .84), 0)); i % 8 == 0 and dr_.append((t, .6, 33, 60 + 40 * k, 1))
drums(s2 + 4, ck, (0,), 70, 86); drums(co + 5, ri, (0, 1), 60, 84); drums(dr, li, (0, 3, 6), 80, 104); drums(li, hu, (0, 2, 3, 6), 92, 112); drums(ch, kn, (0, 3, 6), 88, 104); drums(kn, ro, (0, 2, 3, 6, 7), 96, 114)
for i in range(int(round((la - ro) / (B / 4)))): dr_.append((ro + i * B / 4, .2, 43, 58 + 60 * i * B / 4 / (la - ro), 0))
drums(la, si, (0, 2, 3, 4, 6, 7), 108, 122); perc = play('perc', [(116, 60), (47, 66)], dr_)
# ---- synthesis: the floor, the pulse, the endless climb
def saw(fr): ph_ = np.cumsum(fr) / sr; return 2 * (ph_ % 1) - 1
bass = np.zeros(N); [bass.__setitem__(slice(int(a * sr), N), f(r)) for a, d, c, r in sorted(H)]; bass[bass == 0] = f(33); k = int(.05 * sr); bass = np.convolve(np.pad(bass, k, 'edge'), np.ones(k) / k, 'same')[k:-k]
floor = lp(sum(saw(bass * z) for z in (1, 1.003, .997, 2.004)), 150) + .7 * np.sin(2 * np.pi * np.cumsum(bass) / sr); floor *= .82 + .18 * np.sin(2 * np.pi * X / 8)
ten = curve((0, .15), (bu, .55), (c1, .3), (s2, .2), (ck, .6), (out, .75), (co, .15), (ri, .55), (dr, .5), (hu, .85), (rg, .1), (c4, .6), (ch, .55), (ro, .95), (la, 1), (si, 1), (of, .15), (he, .5), (END, .1))
src = saw(bass * 2) + saw(bass * 2.006) + .6 * saw(bass * 4.0); u = X % (B / 2); acc = np.where(np.floor(X / (B / 2)) % 4 == 0, 1., .72); env = np.minimum(1, u / .004) * np.exp(-u * 13) * acc; pulse = (lp(src, 260, 4) * (1 - ten) + lp(src, 1100, 4) * ten) * env
def climb(a, b, oct_s=7.):      # Shepard riser: always rising, never arriving
    x = X[int(a * sr):int(b * sr)] - a; y = np.zeros(len(x))
    for q in range(7): p = (q + x / oct_s) % 7; y += np.sin(2 * np.pi * np.cumsum(55 * 2 ** p) / sr) * np.exp(-((p - 3.1) / 1.25) ** 2)
    o = np.zeros(N); o[int(a * sr):int(a * sr) + len(y)] = y * (x / (b - a)) ** .7 * np.minimum(1, (b - a - x) / .03); return o
rise = climb(ch, la, 6) + .6 * climb(ck, out, 2.5) + .6 * climb(ri, ri + 1.5, 2.5) + .5 * climb(la, si, 4) + .45 * climb(of + 3, he, 6)
def air(t, d, g):      # breath of noise and reversed strings that lands exactly on the cut
    n = int(d * sr); x = np.linspace(0, 1, n); y = R.standard_normal(n); y = (hp(lp(y, 900), 200) * (1 - x) + hp(lp(y, 5200), 700) * x) * x ** 3; i = int(t * sr) - n; swells[max(0, i):i + n] += g * y[max(0, -i):]
swells = np.zeros(N); [air(t, d, g) for t, d, g in ((bu, 2.5, .8), (c1, 1.1, .7), (s2, .8, .3), (out, 1.7, .9), (co, .6, .5), (m('hit', 2), .5, .3), (ri + 1.5, 1.4, .8), (dr, 1.2, .5), (m('slam'), .7, .5), (li, 1., .4), (m('slam', 2), 1., .6), (c4, 2., .9), (ch, 1., .5), (kn, 1., .6), (la, 2.6, 1.), (si, 2., .9), (he, 2., .5))]
subs = np.zeros(N)
def sub(t, g, d=2.4): n = min(int(d * sr), N - int(t * sr)); x = np.arange(n) / sr; subs[int(t * sr):int(t * sr) + n] += g * np.sin(2 * np.pi * (34 * x + 5.5 * (1 - np.exp(-x * 9)))) * np.exp(-x * 1.7) * np.minimum(1, x / .004)
[sub(t, g) for t, g in ((c1, 1), (out, .9), (st, .6), (m('hit', 2), .5), (ri + 1.5, .8), (dr, .7), (m('slam'), .9), (m('slam', 1), .8), (li, .6), (m('slam', 2), 1), (lo + .5, .7), (c4, 1), (ch, .7), (kn, .8), (m('hit', 4) if len(M['hit']) > 4 else m('hit', 3), .7), (la, 1), (ti, .7), (ti + .5, 1.1), (s3, 1))]
# ---- automation: nothing starts or stops with a click, tails ring in the hall
Z = 1e-4; cut = lambda t, v=0: ((t - .06, v), (t + .06, Z))
A = dict(
 floor=curve((0, .5), (bu - .06, .9), (bu + .1, Z), (tk, Z), (c1 - .02, .2), (c1 + .05, .9), (s2, .6), (ck, .8), (out - .02, .9), (out + .25, .15), (ca, .25), (st - .05, .3), (st + .1, Z), (co, .5), (ri, .8), (dr, .75), (hu - .06, .95), (hu + .12, Z), (ph, .15), (ph + 1, .7), (c4, .95), (ch, .75), (la, 1), (si - .05, 1), (si + .1, Z), (ti - .05, Z), (ti + .05, .9), (of, .4), (he, .7), (he + .4, .5), (he + .9, Z), (s3 - .1, Z), (s3 + .02, .8), (en, .4), (END, .05)),
 pulse=curve((0, .34), (bu - .05, .85), (bu + .05, Z), (c1 - .05, Z), (c1 + .5, .4), (s2, .55), (ck, .8), (out - .04, .95), (out + .05, Z), (co - .05, Z), (co + 1, .3), (ri, .7), (dr, .75), (hu - .05, 1), (hu + .05, Z), (lo, .1), (c4 - .05, .7), (c4 + .4, .45), (ch, .7), (la, 1), (si - .05, 1), (si + .05, Z), (of, .1), (he - .05, .6), (he + .05, Z), (END, Z)),
 strings=curve((0, .3), (bu - .1, .95), (bu + .1, Z), (c1 - .05, Z), (c1, .7), (s2, .4), (ck, .7), (out - .05, 1), (out + .2, .1), (ca, .6), (st - .06, .8), (st + .08, Z), (co - .1, Z), (co + 1, .5), (ri + 1.4, 1), (dr, .55), (hu - .05, .95), (hu + .1, Z), (ph, .15), (c4 - .03, .95), (ch, .55), (ro, .8), (la, 1), (si - .05, 1.1), (si + .1, Z), (ti - .05, Z), (ti + .05, .9), (of - .2, .3), (of + 1, .25), (he, .9), (he + .5, Z), (en - .05, Z), (en + 1, .5), (END, .2)))
# ---- the hall: 3 s of filtered noise decay, different left and right
L = int(3.2 * sr); x = np.arange(L) / sr; ir = np.stack([lp(hp(R.standard_normal(L), 160), 4200) * np.exp(-x * 2.3) for _ in (0, 1)], 1); ir[:int(.018 * sr)] = 0; ir /= np.sqrt((ir ** 2).sum(0)); st2 = lambda y: np.stack([y, y], 1) if y.ndim == 1 else y
def hall(y, wet): y = st2(y); return y + wet * np.stack([fftconvolve(y[:, i], ir[:, i])[:N] for i in (0, 1)], 1)
nz = lambda y: y / (np.sqrt((y[np.abs(st2(y)).max(1) > .02 * np.abs(y).max()] ** 2).mean()) + 1e-9)
G = dict(strings=(hp(lp(strings, 5200), 90) * A['strings'][:, None], .34, .9), floor=(floor * A['floor'], .50, .1), pulse=(pulse * A['pulse'], 1.05, .22), ost=(hp(lp(ostin, 5000), 110) * (.45 + .55 * ten)[:, None], .74, .5), piano=(lp(piano, 5600), .50, .8), brass=(lp(brass, 3000), .62, .75), perc=(lp(perc, 3800), .85, .55), rise=(rise, .50, .5), swells=(swells, .50, .4), subs=(subs, .52, .15))
mix = np.zeros((N, 2)); lv = {}
for k, (y, g, wet) in G.items(): z = hall(nz(y) * g, wet); mix += z; lv[k] = z
bukas = curve((0, 1), (bu + .05, 1), (bu + .45, .02), (tk, .02), (tk + .1, 1), (he + .3, 1), (he + .9, .02), (s3 - .1, .02), (s3 - .02, 1), (END - 1.8, 1), (END, .0)); mix *= bukas[:, None]
# slow glue instead of a pumping leveller, then a look-ahead limiter
from scipy.ndimage import maximum_filter1d, uniform_filter1d
e = np.sqrt(np.maximum(0, uniform_filter1d((mix ** 2).mean(1), int(1.5 * sr)))) + 1e-5; ref = np.percentile(e, 85); mix *= np.minimum(2.2, (ref / e) ** .14)[:, None]; mix /= np.percentile(np.abs(mix), 99.7) / .55; pk = maximum_filter1d(np.abs(mix).max(1), int(.012 * sr)); g = np.minimum(1, .8 / (pk + 1e-9)); mix *= uniform_filter1d(maximum_filter1d(-g, int(.01 * sr)) * -1, int(.01 * sr))[:, None]
w.write('music.wav', sr, (np.clip(mix, -1, 1) * 32767).astype(np.int16)); db = lambda y: round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-6))
pts = [('hook', 0), ('bukas', bu + .5), ('card', c1), ('setup', s2), ('clock', ck), ('calm', ca), ('cold', co), ('rise', ri), ('drive', dr), ('lids', li), ('ring', rg), ('low', lo), ('card2', c4), ('chase', ch), ('knock', kn), ('roll', ro), ('lamps', la), ('title', ti), ('office', of), ('end', en), ('fin', END)]
for (n0, a), (_, b) in zip(pts, pts[1:]): print(f'{n0:7s}{a:6.1f} total {db(mix[int(a * sr):int(b * sr)]):4d} |', ' '.join(f'{k} {db(v[int(a * sr):int(b * sr)])}' for k, v in lv.items()))
d = np.abs(np.diff(mix.mean(1))); print('largest sample jump', d.max().round(3))
