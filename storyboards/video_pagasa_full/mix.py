# Voices and sound effects of the ten episodes + the new theme score; cuts out episode titles, "Itutuloy" cards and end screens. Writes parts.json, chapters.json and full.wav
import json, os, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
SR = 48000; OUT = sys.argv[1]; GAP_IN, GAP_EP, TITLE = .5, 1.0, 6.5; rd = lambda f: wf.read(f)[1].astype(np.float32) / 32768
fr = lambda t: round(t * 60) / 60; FULL, parts, chap, T = [], [], [], 0.0; rep = []
def add(y, kind, **k):
    global T
    parts.append(dict(kind=kind, t=round(T, 4), d=round(len(y) / SR, 4), **k)); FULL.append(y); T += len(y) / SR
def fade(y, a, b):
    y = y.copy(); n = int(a * SR); m = int(b * SR); y[:n] *= np.linspace(0, 1, n)[:, None]; y[-m:] *= np.linspace(1, 0, m)[:, None]; return y
sil = lambda d: np.zeros((round(d * SR), 2), np.float32)
for e in range(1, 11):
    P = f'../video_pagasa_ep{e}/'; tl = json.load(open(P + 'timeline.json')); N = int(tl['total'] * SR); x = rd(P + 'sfx.wav')[:N]; m = np.load(f'{OUT}/m{e}.npy')[:N]; v = np.zeros(N, np.float32); meta = json.load(open(P + 'voice.json'))['meta']; act = []
    for s in tl['shots']:
        f = f"{P}audio/{s['id']}.wav"
        if os.path.exists(f): y = rd(f); i = int(s['start'] * SR); y = y[:N - i]; v[i:i + len(y)] += y
        if s['id'] in meta: q = meta[s['id']]; i = int((s['start'] + q['off']) * SR); act.append((i, min(N, i + int(q['len'] * SR))))
    lev = np.sqrt(np.mean(np.concatenate([v[i:j] for i, j in act]) ** 2)); g = 10 ** (-19 / 20) / lev; v *= g   # same average voice level in every episode (volume only)
    w = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(w // 2 + 1), np.abs(v), np.zeros(w)])); env = (c[w:w + N] - c[:N]) / w; duck = (1 - .60 * np.clip(env * 5, 0, 1))[:, None]
    bed = np.tanh((m * 1.0 * duck + x * .42 * (1 - .5 * (1 - duck))) * 1.05); G = np.ones(N)
    for i, j in act:
        need = np.sqrt((v[i:j] ** 2).mean()) * 10 ** (-12 / 20); have = np.sqrt((bed[i:j] ** 2).mean()) + 1e-9; G[max(0, i - 4800):min(N, j + 4800)] = min(1, need / have)
    w2 = int(.35 * SR); c = np.cumsum(np.concatenate([np.ones(w2 // 2 + 1), G, np.ones(w2)])); bed *= ((c[w2:w2 + N] - c[:N]) / w2)[:, None]; mix = (bed + v[:, None]).astype(np.float32)
    sn = [np.sqrt((v[i:j] ** 2).mean()) / (np.sqrt((bed[i:j] ** 2).mean()) + 1e-9) for i, j in act]; rep.append((e, round(20 * np.log10(g), 1), round(20 * np.log10(min(sn)), 1), round(20 * np.log10(np.median(sn)), 1)))
    k = next(n for n, s in enumerate(tl['shots']) if (s.get('act') or '').startswith('TITLE')); a = fr(tl['shots'][k]['start']); b = fr(tl['shots'][k + 1]['start']); z = fr(tl['shots'][-1]['start'] if e < 10 else tl['total'])
    cut = lambda p, q: mix[round(p * SR):round(q * SR)]
    chap.append((e, T)); add(fade(cut(0, a), .05, .25), 'clip', ep=e, a=0, b=a)
    if e == 1: add(fade(rd(OUT + '/title.wav')[:round(TITLE * SR)], .01, .4), 'title')
    else: add(sil(GAP_IN), 'black')
    add(fade(cut(b, z), .15, .4), 'clip', ep=e, a=b, b=z)
    if e < 10: add(sil(GAP_EP), 'black')
Y = np.concatenate(FULL); Y *= .95 / max(.95, np.abs(Y).max()) if np.abs(Y).max() < 1.2 else 1
pk = np.abs(Y).max(1); over = pk > .9; Y[over] = np.sign(Y[over]) * (.9 + .08 * np.tanh((np.abs(Y[over]) - .9) / .08)); wf.write(OUT + '/full.wav', SR, (Y * 32767).astype(np.int16))
json.dump(parts, open('parts.json', 'w'), indent=0); json.dump(chap, open('chapters.json', 'w')); print('voice gain, worst and median voice-over-bed dB:', rep); print('total %.1f s  samples limited: %d' % (T, over.sum())); print([(e, '%d:%02d' % divmod(int(t), 60)) for e, t in chap])
