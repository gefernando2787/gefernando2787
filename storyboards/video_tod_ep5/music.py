# Score of Time of Death: Tomorrow, Episode 5. The trailer's four-note theme (A C B G#, never resolved) on sampled orchestra (FluidR3_GM.sf2, Frank Wen, MIT licence) + own synthesis.
# Every scene has a mood; moods cross-fade slowly and ring on in one hall, so nothing starts or stops with a click. usage: music.py -> music.wav (timing from timeline_169.json)
import json, os, subprocess, mido, numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt, fftconvolve, oaconvolve
from scipy.ndimage import uniform_filter1d, maximum_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))); J = json.load(open('timeline_169.json')); SH = J['shots']; S = {s['id']: s for s in SH}; sr = 48000; N = int((J['total'] + .5) * sr); R = np.random.default_rng(7); IDS = [s['id'] for s in SH]
MAP = """1a-1e uneasy|1f dread|1g none|1h title
2a-2b none|2c-2e sad|2f-2g build|2h-2i dread|2j dread
3a-3c warm|3d-3f sad|3g-3h low|3i-3j case|3k-3l none|3m-3n sad|3o-3q uneasy
4a-4b warm|4c-4f uneasy|4g none|4h-4i build|4j-4m memory|4n-4p case
5a-5c low|5d-5e memory|5f-5h uneasy
6a-6c clock|6d-6e uneasy|6f-6h case|6i-6j case|6k-6l uneasy
7a-7b low|7c-7e case|7f sad|7g-7j memory|7k-7l clock|7m dread|7n none
8a-8c dread|8d-8e low|8f-8h clock|8i-8k clock|8l-8m rise|8n none|8o-8r triumph|8s-8u build|8v none|8w-8y build
9a none|9b-9c low|9d-9e sad|9f-9g low|9h build|9i-9j dread|9k none
10a-10b none|10c-10f sad|10g-10h memory|10i-10j none|10k-10l sad|10m-10p memory|10q triumph|10r-10s warm
11a-11b memory|11c-11e warm|11f memory
12a-12b warm|12c-12e uneasy|12f none|12g-12h memory|12i none
13a-13d warm|13e low|13f-13g memory|13h-13k triumph"""
CUES = []
for p in MAP.replace('\n', '|').split('|'):
    r, m = p.split(); a, b = (r.split('-') + [r])[:2]; CUES.append((m, S[a]['start'], S[b]['start'] + S[b]['dur'], IDS.index(a), IDS.index(b)))
assert all(x[4] + 1 == y[3] for x, y in zip(CUES, CUES[1:])) and CUES[0][3] == 0 and CUES[-1][4] == len(IDS) - 1, [(x, y) for x, y in zip(CUES, CUES[1:]) if x[4] + 1 != y[3]]
AM, FA, DM, E, CM = ((57, 60, 64), 33), ((57, 60, 65), 29), ((57, 62, 65), 26), ((56, 59, 64), 28), ((55, 60, 64), 36); TH = (69, 72, 71, 68); f = lambda q: 440 * 2 ** ((q - 69) / 12)
NT = dict(pad=[], ost=[], pno=[], brs=[], prc=[], box=[]); floor = []; subs = []; risers = []; gates = []
def chords(a, b, L, bar, v):
    k = 0; out = []
    while a + k * bar < b - .4:
        c, r = L[k % len(L)]; t = a + k * bar; d = min(bar, b - t); k += 1; out.append((t, d, c, r)); NT['pad'] += [(t - .1, d + .7, q, v, i) for q in c for i in (0, 1)] + [(t - .1, d + .6, r + 12, v, 2)]; floor.append((t, d, r if r > 30 else r + 12))
    return out
def theme(t, q, v, o=0, k='pno', ch=0): [NT[k].append((t + i * q, q * (2.4 if i == 3 else 1.3), p + o, v + 2 * i, ch)) for i, p in enumerate(TH)]
def hitb(t, v): NT['brs'] += [(t, 1.2, p, v, c) for p, c in ((33, 2), (45, 1), (52, 0))]; NT['prc'] += [(t, .8, 36, v, 0), (t, .9, 33, v - 10, 1)]; subs.append((t, v / 120))
lev = dict(clock=.75, rise=.72, title=1, office=.42, uneasy=.55, dread=.78, sad=.62, case=.66, memory=.6, low=.6, warm=.55, chase=1, triumph=.95, build=.85, none=0)
for m, a, b, i0, i1 in CUES:
    d = b - a; gates.append((a, b, lev[m]))
    if m == 'office': chords(a, b, [AM, CM, FA, E], 5, 48); [NT['pno'].append((t, .5, (57, 64, 60, 64, 57, 65, 60, 64)[i % 8] + 12, 50 + 8 * (i % 4 == 0), 0)) for i, t in enumerate(np.arange(a + .3, b - .6, .6))]
    elif m == 'uneasy': chords(a, b, [AM, E], 6.5, 52); [theme(t, 1.1, 50, 12) for t in np.arange(a + .8, b - 4, 9)]
    elif m == 'dread': chords(a, b, [AM, E, DM, E], 5, 62); [theme(t, 1., 62, 0) for t in np.arange(a + .6, b - 3.6, 7)]; [NT['prc'].append((t, .8, 33, 58, 1)) for t in np.arange(a + .3, b - .5, 2.5)]
    elif m == 'sad': chords(a, b, [AM, FA, CM, E], 4.4, 60); [NT['pno'].append((t, 1.9, (69, 72, 76, 74, 72, 71, 69, 68)[i % 8], 60, 0)) for i, t in enumerate(np.arange(a + .4, b - .8, 1.1))]
    elif m == 'warm': chords(a, b, [FA, CM, DM, AM], 4.6, 54); [NT['pno'].append((t, 2., (65, 72, 69, 76, 74, 72, 69, 67)[i % 8], 56, 0)) for i, t in enumerate(np.arange(a + .3, b - .8, 1.15))]
    elif m == 'memory': chords(a, b, [FA, CM], 5, 50); [NT['box'].append((t, 1.4, (72, 76, 79, 77, 76, 72, 74, 71)[i % 8] + 12, 62, 0)) for i, t in enumerate(np.arange(a + .3, b - .6, .9))]
    elif m == 'triumph': chords(a, b, [FA, CM, ((55, 59, 62), 31), ((57, 61, 64), 33)], min(4.2, d / 4), 74); [NT['pno'].append((a + .1 + k * 4.4 + i * 1.05, 2.2, p, 72, 0)) for k in range(max(1, int(d // 4.4))) for i, p in enumerate((69, 72, 71, 73) if (k + 1) * 4.4 + 4.4 > d else (69, 72, 71, 67)) if k * 4.4 + i * 1.05 < d - .3]
    elif m == 'low': chords(a, b, [AM, E], 7, 54); [NT['prc'].append((t, .8, 33, 46, 1)) for t in np.arange(a + .8, b - .5, 3.5)]
    elif m in ('case', 'build', 'clock', 'chase', 'rise'):
        C = chords(a, b, [AM, FA, DM, E] if m != 'clock' else [AM, E], {'chase': 2, 'rise': 9}.get(m, 4), {'case': 54, 'clock': 50, 'build': 66, 'chase': 80, 'rise': 80}[m]); q = {'case': .3, 'build': .25, 'clock': .5, 'chase': .167, 'rise': .167}[m]
        for i, t in enumerate(np.arange(a + .02, b - .1, q)):
            k = (t - a) / d; c, r = next((c, r) for x, y, c, r in reversed(C) if x <= t + 1e-6); u = 45 if r == 33 else r + 12 if r + 12 >= 38 else r + 24; ac = i % 8 in (0, 3, 6); v0 = {'case': 52, 'build': 62, 'clock': 46, 'chase': 84, 'rise': 70}[m]
            NT['ost'].append((t, q * .7, (u, u, c[2] - 12, u, u, c[1] - 12, u, c[2] - 12)[i % 8], v0 + 20 * ac + 16 * k, 0))
            if m in ('chase', 'build', 'rise') and i % 2 == 0: NT['ost'].append((t, q * .7, c[(i // 2) % 3] + 12, v0 - 14 + 24 * k, 1))
            if m in ('chase', 'build', 'rise') and ac: NT['prc'].append((t, .5, 36 if i % 8 == 0 else 43, (60 if m == 'build' else 84) + 24 * k, 0))
        if m == 'case': [theme(t, 1.2, 64) for t in np.arange(a + 1.2, b - 4, 9.6)]
        if m in ('build', 'rise', 'chase'): risers.append((max(a, b - 7), b, 1 if m == 'rise' else .6))
    elif m == 'title': chords(a, b, [AM, E], d / 2, 84); [hitb(a + o, v) for o, v in ((.35, 100), (1.15, 106), (1.95, 118))]; theme(a + 2.1, .5, 92, -12, 'brs', 0); theme(a + 2.1, .5, 88, 0)
for t, v in ((S['1d']['start'] + 0.2, 76), (S['1f']['start'] + 0.9, 92), (S['2g']['start'] + 0.5, 70), (S['2j']['start'] + 0.5, 84), (S['3l']['start'] + 0.6, 50), (S['4i']['start'] + 0.3, 66), (S['5h']['start'] + 1.6, 80), (S['6f']['start'] + 1.0, 74), (S['6g']['start'] + 0.4, 76), (S['6k']['start'] + 0.3, 64), (S['7d']['start'] + 2.4, 80), (S['7m']['start'] + 5.0, 92), (S['8a']['start'] + 0.3, 84), (S['8i']['start'] + 3.6, 92), (S['8l']['start'] + 2.2, 104), (S['8n']['start'] + 0.35, 118), (S['8q']['start'] + 0.3, 92), (S['8u']['start'] + 0.4, 96), (S['8w']['start'] + 0.5, 84), (S['9h']['start'] + 0.3, 88), (S['9j']['start'] + 0.5, 90), (S['12f']['start'] + 0.8, 60)): hitb(t, v)
TMP = os.environ.get('TMPDIR', '/tmp') + '/tod_ep5_music'; os.makedirs(TMP, exist_ok=True)
def play(name, inst, notes):      # notes: (time, length, pitch, velocity, player)
    mid = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=1000000)); ev = []
    for i, (p, pan) in enumerate(inst): tr += [mido.Message('program_change', channel=i, program=p), mido.Message('control_change', channel=i, control=7, value=110), mido.Message('control_change', channel=i, control=10, value=pan)]
    for t, d, p, v, c in notes: j = max(0, t + R.normal(0, .004)); ev += [(j, 1, mido.Message('note_on', channel=c, note=int(p), velocity=int(np.clip(v * R.uniform(.9, 1.06), 1, 127)))), (j + d, 0, mido.Message('note_off', channel=c, note=int(p)))]
    now = 0
    for t, _, x in sorted(ev, key=lambda e: e[:2]): k = round(t * 960); tr.append(x.copy(time=max(0, k - now))); now = max(now, k)
    mid.save(f'{TMP}/{name}.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-r', '48000', '-g', '.3', '-R', '0', '-C', '0', '-o', 'synth.polyphony=512', '-F', f'{TMP}/{name}.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', f'{TMP}/{name}.mid'], check=True)
    y = w.read(f'{TMP}/{name}.wav')[1][:N].astype(np.float32) / 32768; y = np.pad(y, ((0, max(0, N - len(y))), (0, 0))); e = np.abs(y).max(1) > .02 * np.abs(y).max(); return y / (np.sqrt((y[e] ** 2).mean()) + 1e-9)
flt = lambda x, c, k='low', o=2: sosfilt(butter(o, c, k, fs=sr, output='sos'), x, axis=0).astype(np.float32)
INST = dict(pad=[(49, 50), (48, 78), (43, 64)], ost=[(48, 44), (48, 88)], pno=[(0, 64)], brs=[(60, 56), (58, 70), (48, 60)], prc=[(116, 60), (47, 66)], box=[(10, 76)]); LP = dict(pad=5000, ost=4600, pno=5200, brs=2800, prc=3600, box=6000); GN = dict(pad=.34, ost=.42, pno=.40, brs=.52, prc=.55, box=.16)
mix = np.zeros((N, 2), np.float32)
for k in NT: mix += flt(play(k, INST[k], NT[k]), LP[k]) * GN[k]
bass = np.full(N, f(33), np.float32)
for t, d, r in sorted(floor): bass[int(max(0, t) * sr):] = f(r)
bass = uniform_filter1d(bass, int(.08 * sr)); ph = np.cumsum(bass.astype(float)) / sr; fl = flt(sum(2 * ((ph * z) % 1) - 1 for z in (1, 1.003, .997)), 140) + .6 * np.sin(2 * np.pi * ph).astype(np.float32); mix += (fl * .24)[:, None]
for a, b, g in risers:      # Shepard climb: always rising, never arriving
    x = np.arange(int((b - a) * sr)) / sr; y = np.zeros(len(x))
    for q in range(7): p = (q + x / 6) % 7; y += np.sin(2 * np.pi * np.cumsum(55 * 2 ** p) / sr) * np.exp(-((p - 3.1) / 1.25) ** 2)
    i = int(a * sr); mix[i:i + len(y)] += (y * (x / (b - a)) ** 1.5 * np.minimum(1, (b - a - x) / .04) * .22 * g).astype(np.float32)[:len(mix) - i, None]
for t, g in subs: x = np.arange(int(2.4 * sr)) / sr; i = int(t * sr); y = g * .7 * np.sin(2 * np.pi * (34 * x + 5.5 * (1 - np.exp(-x * 9)))) * np.exp(-x * 1.7) * np.minimum(1, x / .004); mix[i:i + len(y)] += y.astype(np.float32)[:N - i, None]
g = np.zeros(N, np.float32)
for a, b, l in gates: g[int(a * sr):int(b * sr)] = l
k = int(1.1 * sr); g = np.clip(fftconvolve(np.pad(g, k, 'edge'), np.hanning(k) / np.hanning(k).sum(), 'same')[k:-k], 0, 1)
for m, a, b, *_ in CUES:      # silences fall quickly and really are silent
    if m == 'none': i, j = int(a * sr), int(b * sr); z = int(.3 * sr); g[max(0, i - z // 3):i - z // 3 + z] *= np.linspace(1, 0, z)[:len(g[max(0, i - z // 3):i - z // 3 + z])]; g[i - z // 3 + z:max(i, j - z)] = 0; g[max(i - z // 3 + z, j - z):j + z] *= np.linspace(0, 1, len(g[max(i - z // 3 + z, j - z):j + z]))
mix *= g[:, None].astype(np.float32)
L = int(3 * sr); x = np.arange(L) / sr; ir = np.stack([flt(flt(R.standard_normal(L), 160, 'high'), 4200) * np.exp(-x * 2.4) for _ in (0, 1)], 1); ir[:int(.018 * sr)] = 0; ir /= np.sqrt((ir ** 2).sum(0)); mix += .6 * np.stack([oaconvolve(mix[:, i], ir[:, i].astype(np.float32))[:N] for i in (0, 1)], 1).astype(np.float32)
mix /= np.percentile(np.abs(mix[::7]), 99.7) / .55; pk = maximum_filter1d(np.abs(mix).max(1), int(.012 * sr)); mix *= uniform_filter1d(np.minimum(1, .8 / (pk + 1e-9)), int(.01 * sr))[:, None]; w.write('music.wav', sr, (np.clip(mix, -1, 1) * 32767).astype(np.int16))
db = lambda y: round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-6)); print(' '.join(f"{IDS[c[3]]}:{c[0]}{db(mix[int(c[1] * sr):int(c[2] * sr)])}" for c in CUES)); print('largest sample jump', np.abs(np.diff(mix.mean(1))).max().round(3))
