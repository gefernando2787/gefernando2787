# Mystery-suspense score for the full-series film (no theme song). The episodes' own shot-timed music stays where it already carries dread or grief;
# light, warm and in-between scenes get new minor-key mystery cues; every cliffhanger gets a riser and a hit. usage: suspense.py <ep> <out>
import sys
src0 = open('score.py').read(); exec(src0[:src0.index('VERSE = (')])
import scipy.io.wavfile as wf
def braam(v): t = tt(3.2); y = sum(ss.sawtooth(2 * np.pi * hz(n + c) * t) for n in (26, 33, 38) for c in (-.08, .08)); return np.tanh(flt(y, 620) * .5) * np.minimum(1, t / .05) * np.exp(-t * 1.0) * v
def riser(d, v): t = tt(d); p = t / d; return (flt(R.normal(0, 1, len(t)), 900, 'high') * p ** 3 * .3 + np.sin(2 * np.pi * np.cumsum(110 * 2 ** (p * 2.4)) / SR) * p ** 2 * .25 + ss.sawtooth(2 * np.pi * np.cumsum(55 * 2 ** (p * 1.2)) / SR) * p ** 2 * .08) * np.minimum(1, (d - t) / .03) * v
def tick(v): t = tt(.05); return (np.sin(2 * np.pi * 2300 * t) + .5 * np.sin(2 * np.pi * 3900 * t)) * np.exp(-t * 130) * v
def beat(v): t = tt(.5); return np.sin(2 * np.pi * (46 * t + 2.5 * (1 - np.exp(-20 * t)))) * np.exp(-t * 9) * v
def drum_(n, d, v): return drum(v)
P = lambda y, t, a, pan=0, rev=.5: put(y, t, a, pan, rev)
PROG = [(33, (57, 60, 64)), (33, (57, 60, 65)), (38, (57, 62, 65)), (40, (56, 59, 64)), (33, (57, 60, 64)), (29, (57, 60, 65)), (35, (56, 59, 65)), (40, (56, 59, 62))]
MOT = [[(0, 81), (2, 84), (3, 83)], [], [(0, 81), (2, 86), (3, 84)], [(0, 83), (3, 80)], [(1, 76), (2, 77), (3, 76)], [], [(0, 83), (2, 81), (3, 77)], [(0, 76)]]
def cue(style, t0, t1, sec=0):
    d = t1 - t0
    if d < 1: return
    bar = 240 / dict(myst=88, stalk=60, sorrow=58)[style]; nb = max(1, round(d / bar)); bar = d / nb; e = bar / 8
    for q in range(nb):
        x = t0 + q * bar; rt, cc = PROG[(q + sec) % 8]; p = q / max(1, nb - 1)
        P(note(bow, rt, bar, .8, 1.0, 340, .0), x, .13, 0, .2)
        if style == 'myst':
            for k, m in enumerate((rt + 12, cc[0], cc[1], cc[0], cc[2], cc[0], cc[1], cc[0])): P(note(pizz, m, 1), x + k * e, .10 if k == 0 else .055, -.3 + .1 * k, .4)
            for k, m in MOT[(q + sec) % 8]: P(note(box, m, 1), x + 2 * k * e, .05, .25, 1.0)
            for k in range(0, 8, 2): P(tick(.02), x + k * e, 1, .4, .3)
            if q % 4 == 3: P(note(bow, 80, bar, 1.6, .3, 2800), x, .035, .3, .9)
            if q % 2 == 0: P(note(bow, cc[1], bar * 2, 1.4, 1.0, 1000), x, .04, -.3, .8)
        elif style == 'stalk':
            for k in (0, 1.1, 4, 5.1): P(note(lambda_beat, 1, 1), x + k * e, (.22 if k in (0, 4) else .14) * (.7 + .5 * p), 0, .05)
            for m, a in ((76, .022), (77, .016)): P(note(bow, m + (12 if p > .66 else 0), bar, 1.4, .8, 2600), x, a * (.6 + p), .35 if m == 76 else -.35, .9)
            if q % 2 == 1: [P(note(piano, m, 2.5), x + k * e, .09, -.1, 1.1) for k, m in ((0, 45), (3, 48), (4, 47))]
            if q % 4 == 2: P(note(bow, 44, bar, 1.2, .8, 700), x, .07, .1, .6)
        elif style == 'sorrow':
            for k, m in enumerate((rt + 12, cc[0], cc[1], cc[2])): P(note(piano, m, bar / 2), x + 2 * k * e, .10 if k == 0 else .05, -.15, .7)
            ln = ((0, 64, 3), (3, 65, 1), (4, 64, 4)) if q % 4 == 0 else ((0, 60, 4), (4, 59, 4)) if q % 4 == 1 else ((0, 62, 3), (3, 60, 1), (4, 57, 4)) if q % 4 == 2 else ((0, 56, 7),)
            [P(note(bow, m, l * e, .15, .35, 1900), x + k * e, .10, .1, .8) for k, m, l in ln]
            P(note(bow, cc[1] + 12, bar, 1.2, .9, 1500), x, .03, -.4, .9)
def lambda_beat(n, d, v): return beat(v)
if __name__ == '__main__':
    from cues_suspense import NEW, HITS
    s_ = lambda k: next(s for s in SH if s['id'] == k); m0 = wf.read(f'../video_pagasa_ep{EP}/music.wav')[1][:int(tl['total'] * SR)].astype(np.float32) / 32768; n0 = len(m0); B = np.zeros((N, 2)); keep = np.ones(n0)
    act = m0[np.abs(m0).max(1) > .003]; m0 *= .075 / np.sqrt((act ** 2).mean())
    ir = R.normal(0, 1, (int(2.6 * SR), 2)); ti = np.arange(len(ir)) / SR; IR = np.stack([flt(ir[:, c], 3600) * np.exp(-ti * 2.3) * np.minimum(1, ti / .02) for c in (0, 1)], 1); IR /= np.sqrt((IR ** 2).sum(0))
    for n, (k0, k1, style) in enumerate(NEW[EP]):
        if k1 == '+': k1 = [i for i in IDS if i[0] == k0[0] and not (s_(i).get('act') or '').startswith(('BLACK. Itu', 'TITLE'))][-1]
        t0, t1 = s_(k0)['start'], s_(k1)['start'] + s_(k1)['dur']; D[:] = 0; V[:] = 0; cue(style, t0 + .1, t1, n * 3 + EP)
        i0, i1 = int(t0 * SR), min(N, int((t1 + 1.2) * SR)); w = i1 - i0; seg = D[i0:i1] + .8 * np.stack([ss.fftconvolve(V[i0:i1, c], IR[:, c])[:w] for c in (0, 1)], 1); f = int(1.3 * SR); seg[-f:] *= np.linspace(1, 0, f)[:, None]
        seg *= dict(myst=.065, stalk=.085, sorrow=.07)[style] / (np.sqrt((seg ** 2).mean()) + 1e-9); B[i0:i1] += seg; keep[i0:int(t1 * SR)] = 0
    k = int(.5 * SR); c = np.cumsum(np.concatenate([np.full(k // 2 + 1, keep[0]), keep, np.full(k, keep[-1])])); keep = (c[k:k + n0] - c[:n0]) / k; B[:n0] += m0 * keep[:, None]
    for sh, at in HITS[EP]:   # riser into a hit: (shot, seconds after its start)
        x = s_(sh)['start'] + at; d = min(2.6, x); D[:] = 0; put(riser(d, .22), x - d, 1, 0, 0); put(boom(.42), x, 1, 0, 0); put(braam(.22), x, 1, 0, 0); B += D
    m = np.stack([flt(B[:, c], 28, 'high') for c in (0, 1)], 1)[:n0]; m = np.tanh(m * 1.2) / 1.2; np.save(f'{OUT}/m{EP}.npy', m.astype(np.float32)); print(EP, 'ok', round(float(np.abs(m).max()), 2), 'new %d%%' % round(100 * (1 - keep.mean())))
