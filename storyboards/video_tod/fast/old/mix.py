# Sound of the fast trailer: the instruments come from ../mix.py, the arrangement is new and follows the marks in edit.json. One mix serves both sizes.
import os, sys, json; os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..'); sys.argv = ['mix', '169']; exec(open('mix.py').read().split('MOODS="""')[0])
J = json.load(open('fast/edit.json')); E = J['clips']; N = int(J['total'] * sr); mus = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32); M = {}
for e in E: M.setdefault(e['mark'], []).append(e['t'])
m = lambda k, i=0: M[k][i]; END = J['total']
def tick(t, g=.3, p=.25): add(fx, t, hit(.05, 1900, 7000, 75), g, p); add(fx, t, boom(.12, 190), g * .35, p)
def slam(t, g=.4): add(fx, t, boom(2.2, 50), g); add(fx, t, hit(.35, 150, 1800, 12), g * .7)
def braam(t, g=.3, d=2.6, n=33):      # the big low brass of a trailer card
    x = T(d); y = sum(np.sign(np.sin(2 * np.pi * f(q) * c * x)) for q in (n, n + 7, n + 12) for c in (1, 1.006)); y = sosfilt(butter(2, 900, 'low', fs=sr, output='sos'), y) * np.minimum(1, x / .03) * np.exp(-x * 1.3); add(fx, t, y / 4, g); slam(t, g)
def whoosh(t, g=.12, d=.5): x = noise(d, 400, 5000); add(fx, t - d * .8, x * np.hanning(len(x)) ** 2, g)
def suck(t, d=1.2, g=.16): add(mus, t - d, rise(d), g)      # reversed swell that lands exactly on a cut
def drums(a, b, q, g=.2, fills=True):
    for i, t in enumerate(np.arange(a, b - .05, q)):
        k = (t - a) / (b - a); add(mus, t, plk((45, 45, 57, 45, 46, 45, 57, 48)[i % 8], .3), .10 + .06 * k, (-.35, .35)[i % 2])
        if i % 4 == 0: add(mus, t, boom(.45, 56), g + .12 * k)
        if i % 8 == 6: add(mus, t, boom(.35, 74), g * .8)
        if fills and i % 8 == 4: add(mus, t, hit(.2, 250, 4200, 15), .12 + .06 * k)
def low(a, b, ch, g=.1): [add(mus, a, pad(q, b - a + .4, .15), g, (q % 5 - 2) * .2) for q in ch]
def ring(t, g=.14):
    for i, q in enumerate((88, 91, 95, 91, 88, 91, 95, 100)): add(fx, t + i * .15, box(q, .5), g, .15)
TH = (69, 68, 69, 64)      # nine-one-four
# 1 hook
h, bu, ca, st = m('hook'), m('bukas'), m('card'), m('setup'); low(h, bu, (33, 45, 51), .12); [tick(t, .2) for t in np.arange(.1, bu, .5)]; [slam(t, .3) for t in M['hit'] if t < bu]; suck(bu, 1.6, .2); [tick(m('tick') + o, .5) for o in (.1, .5)]; braam(ca, .42); [add(mus, ca + .5 + i * .42, pno(TH[i], 2.5), .16, .15) for i in range(4)]
# 2 setup: a pulse that stops with the clock, one warm breath, then the drop
ck, out, calm, stop = m('clock'), m('out'), m('calm'), m('stop'); low(st, ck, (33, 45, 52), .09); drums(st, ck, .25, .14, False); [add(mus, t, pno(TH[i % 4] + 12, 2), .07, .2) for i, t in enumerate(np.arange(st, ck - .5, 1.))]; suck(out, 1.7, .22); [tick(ck + .02 + k * .43, .3 + .05 * k) for k in range(4)]; slam(out, .5); add(fx, out + .2, hit(1.2, 40, 220, 2), .4)
[add(mus, calm + i * .45, pno(q, 3), .14, .1) for i, q in enumerate((64, 69, 72, 76))]; low(calm, stop, (45, 52, 60), .08)
co, ri, dr = m('cold'), m('rise'), m('drive'); low(co, dr, (32, 44, 51), .11); [heart(t, .22) for t in np.arange(co + .1, ri, 1.)]; [slam(t, .3) for t in M['hit'] if co < t < dr]; tick(m('tock') + 1.2, .5); suck(ri + 1.45, 1.45, .2)
# 3 eleven more: drums, coffin lids, then nothing but a phone
li, hu, q4 = m('lids'), m('hush'), m('card', 1); low(dr, hu, (29, 41, 48), .1); drums(dr, li + 3, .22, .2); [braam(t, .32, 1.6, 31) for t in (M['slam'][0], M['slam'][2])]; slam(M['slam'][1], .4); [slam(li + .15 + k * .55, .34) for k in range(5)]
ring(m('ring') + .1); add(fx, m('phone'), bed(m('low') - m('phone'), 500, 2800, .1), .015); low(m('phone'), q4, (28, 40), .12); slam(m('low') + .7, .4); suck(q4, .9, .18); braam(q4, .44)
# 4 it closes in: full drums, riser, rapid cuts, a room full of lamps
cs, ro, la, ls_, si, ti = m('chase'), m('roll'), m('lamps'), m('last'), m('silence'), m('title'); drums(cs, ro, .19, .24); low(cs, ro, (33, 45, 52, 56), .09); low(ro, la, (34, 46, 53, 57), .12); drums(ro, la, .1, .26); suck(la, la - ro, .3); [slam(t, .3) for t in M['hit'] if cs < t < ro]
[add(fx, m('knock') + .02 + k * .2, hit(.12, 120, 900, 35), .5) for k in range(4)]; [add(fx, t, hit(.07, 900, 7000, 50), .3) for t in M['flash']]; [slam(la + .15 + k * .3, .26 + .02 * k) for k in range(7)]; low(la, si, (33, 40, 45, 51), .12); suck(si, 1.9, .28); slam(si, .6)
[(tick(ti + o, .5), slam(ti + o, .5)) for o in (.1, .95)]; braam(ti + .95, .4, 2.3)
# 5 Window 3
of, he, s2, en = m('office'), m('heart'), m('stop', 1), m('end'); add(fx, of, bed(he - of, 60, 320, .3), .05); [tick(t, .2) for t in np.arange(of + .3, he, .5)]; low(of, he, (33, 45), .07); [heart(he + .1 + k * .8, .3) for k in (0, 1)]; slam(s2, .5); [add(mus, en + .3 + i * .5, pno(TH[i], 3), .16, .1) for i in range(4)]; [tick(en + .3 + i * .5, .3) for i in range(6)]; ring(en + 2.35, .12)
for e in E:
    if e.get('fl') and e['mark'] not in ('flash', 'roll'): whoosh(e['t'], .16)
# silence is part of the score: nothing at all under both "Bukas" and in the black
gate = np.ones(N, np.float32)
for a, b in ((bu - .02, m('tick')), (stop, co), (hu, m('ring')), (si + .25, ti)): gate[int(a * sr):int(b * sr)] = 0
gate[int((he + 1.) * sr):int((s2) * sr)] = 0; k = int(.03 * sr); gate = np.convolve(gate, np.ones(k) / k, 'same').astype(np.float32); i = np.arange(N)
def room(o, wt):
    r = np.zeros_like(o)
    for d, g in ((.031, .3), (.047, .27), (.071, .23), (.113, .18), (.173, .14), (.257, .10), (.371, .06)): k = int(d * sr); r[k:] += o[:-k, ::-1] * g
    return o + wt * r
og = w.read('fast/score.wav')[1].astype(np.float32) / 32768; og = np.pad(og, ((0, max(0, N - len(og))), (0, 0)))[:N]; og /= np.abs(og).max(); syn = room(mus, .8); syn /= np.abs(syn).max()
def level0(z, ref, pw, mx):
    k = int(3 * sr); c = np.cumsum(np.r_[0, (z.astype(float) ** 2).mean(1)]); a = np.maximum(0, i - k // 2); b = np.minimum(N, i + k // 2); r = np.sqrt(np.maximum(0, c[b] - c[a]) / (b - a)) + 1e-4; return z * np.minimum(mx, (ref / r) ** pw).astype(np.float32)[:, None]
mus = (level0(og, .16, .55, 5) + .16 * syn) * gate[:, None]; fx = room(fx, .4); mus /= np.abs(mus).max()      # the orchestra leads; the old synth pulse is only a floor under it; fx /= np.abs(fx).max()
def level(z, ref, pw, mx):
    k = int(2 * sr); c = np.cumsum(np.r_[0, (z.astype(float) ** 2).mean(1)]); a = np.maximum(0, i - k // 2); b = np.minimum(N, i + k // 2); r = np.sqrt(np.maximum(0, c[b] - c[a]) / (b - a)) + 1e-4; return z * np.minimum(mx, (ref / r) ** pw).astype(np.float32)[:, None]
mid = sosfilt(butter(1, [900, 3800], 'band', fs=sr, output='sos'), mus, axis=0).astype(np.float32)      # the band speech lives in, taken down only while someone talks
REC = {'4i': (320, 3200), '4k': (320, 3200), '7c': (120, 2600)}; SOFT = {'1m', '3o', '4i', '4k', '6c', '7h', '8e', '8f'}; vo = np.zeros(N, np.float32); duck = np.ones(N, np.float32)
for v in J['voices']:
    y = w.read(f"vo/lines/{v['line']}.wav")[1].astype(np.float32) / 32768; e = np.sqrt(np.convolve(y ** 2, np.ones(2400) / 2400, 'same')); y = sosfilt(butter(2, REC[v['line']], 'band', fs=sr, output='sos'), y).astype(np.float32) if v['line'] in REC else y
    y = y * min(6, (.115 if v['line'] in SOFT else .145) / np.sqrt((y[e > .25 * e.max()] ** 2).mean())); y = y[int(v['a'] * sr):int(v['b'] * sr)].copy(); n = int(.012 * sr); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); y = np.tanh(y * 1.05) / 1.05; q = int(v['t'] * sr); vo[q:q + len(y)] += y[:N - q]; duck[max(0, q - int(.08 * sr)):q + len(y) + int(.04 * sr)] = .26
k = int(.12 * sr); c = np.cumsum(np.r_[0, duck.astype(float)]); duck = ((c[np.minimum(N, i + k // 2)] - c[np.maximum(0, i - k // 2)]) / k).astype(np.float32)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x.astype(float) ** 2)) + 1e-9); dk = (duck - .26) / .74; bg = (mus - .6 * mid * (1 - dk)[:, None]) * 1.05 * (.46 + .54 * dk)[:, None] + fx * .42 * (.05 + .95 * duck)[:, None]; ex = np.ones(N, np.float32)
for v in J['voices']:      # no line may sit less than 9 dB above what is under it
    p, r = int(v['t'] * sr), int((v['t'] + v['b'] - v['a']) * sr); ex[max(0, p - int(.05 * sr)):r] = min(1, 10 ** ((db(vo[p:r]) - db(bg[p:r]) - (13 if v['line'] in ('3f', '4e', '8d', '7h', '4i') else 9)) / 20))
k = int(.08 * sr); c = np.cumsum(np.r_[0, ex.astype(float)]); bg = bg * ((c[np.minimum(N, i + k // 2)] - c[np.maximum(0, i - k // 2)]) / k).astype(np.float32)[:, None]; o = np.tanh((bg + vo[:, None]) * 1.55) * .88; fo = int(.5 * sr); o[-fo:] *= np.linspace(1, 0, fo)[:, None]; w.write('fast/mix.wav', sr, (o * 32767).astype(np.int16))
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x.astype(float) ** 2)) + 1e-9); G = sorted((round(db(vo[int(v['t'] * sr):int((v['t'] + v['b'] - v['a']) * sr)]) - db(bg[int(v['t'] * sr):int((v['t'] + v['b'] - v['a']) * sr)]), 1), v['line'], v['text'][:18]) for v in J['voices']); print('voice above background dB, lowest:', G[:7], 'median', G[len(G) // 2][0], 'peak', np.abs(o).max().round(2))
print('loudness per 5 s', [round(db(o[int(t * sr):int((t + 5) * sr)])) for t in range(0, int(END), 5)])
