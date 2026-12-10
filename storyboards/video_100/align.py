# Split the ElevenLabs narration ("Isang Daang Araw") (vo/narration.mp3) into shots using Whisper word timestamps (vo/words.json):
# find each shot's first words, cut in the silence just before them -> audio/<shot>.wav + timeline.json.
# Shots in SILENT get no narration (pure pause); EXTRA adds held silence after a line.
import json, re, difflib, subprocess, os, numpy as np, scipy.io.wavfile as wf
ANCHORS = [('1a', 'sabi ni paolo'), ('1b', 'hindi niya alam'), ('2a', 'nagdakilala sila sa'), ('2b', 'hehehe okay lang'), ('2c', 'mulanoon hindi na'), ('2d', 'sa ayawan sa'), ('2e', 'kasal sa isang'), ('2f', 'simple lang ang'), ('3a', 'pero isang umaga'), ('3b', 'hindi siya umiak'), ('3c', 'sa unang pahina'), ('3d', 'hindi ito listahan'), ('4a', 'day 1 magluto'), ('4b', 'day 12 magbayad'), ('4c', 'day 30 magdilig'), ('4d', 'diy apat naputlima'), ('4e', 'diy anim na'), ('4f', 'na mas madalas'), ('5a', 'dahil walong putpito'), ('5b', 'kasi gusto ko'), ('5c', 'dai isangdaan hawak'), ('5d', 'umuulan sa labas'), ('6a', 'kina bukasan nagsingsi'), ('6b', 'nagdilig siya nang'), ('6c', 'tapos may nakita'), ('6d', 'good morning mahal'), ('6e', 'kumain ako mahal'), ('7a', 'gabi gabi pinapanuod'), ('7b', 'nagsasayo pa rin'), ('7c', 'ang ilang tao')]
SILENT = {}
EXTRA = {'1b': .8, '2f': .6, '3a': .4, '3b': .6, '3d': .5, '4f': .8, '5b': 1.0, '5c': .8, '5d': 1.2, '6d': .6, '6e': .8}
TAIL = 4.0
words = json.load(open('vo/words.json'))
norm = lambda s: re.sub(r'[^a-z0-9 ]', ' ', s.lower().replace('ñ', 'n')).split()
W = []
for w in words:
    for tok in norm(w['text']): W.append((tok, w['timestamp'][0], w['timestamp'][1] or w['timestamp'][0]))
SR = 48000
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/narration.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float64) / 32768
total_audio = len(pcm) / SR
pos, starts = 0, []
for sid, a in ANCHORS:
    target = ' '.join(norm(a)); k = len(target.split()); best = (-1, pos)
    for i in range(pos, min(len(W), pos + 80)):
        cand = ' '.join(t for t, _, _ in W[i:i + k]); r = difflib.SequenceMatcher(None, cand, target).ratio()
        if r > best[0] + .02: best = (r, i)
    r, i = best; starts.append((sid, i, r)); pos = i + 1
env = np.convolve(np.abs(pcm), np.ones(int(.02 * SR)) / int(.02 * SR), 'same'); quiet = env < (np.percentile(env, 95) * .05)
cuts = []
for n, (sid, i, r) in enumerate(starts):
    if n == 0: cuts.append(0.0); continue
    ws = W[i][1]; pe = W[i - 1][2]; lo = int(max(pe - .05, ws - 1.2) * SR); hi = int((ws + .1) * SR)
    q = np.where(quiet[lo:hi])[0]
    c = max((lo + q[-1]) / SR - .12, (lo + q[0]) / SR) if len(q) else (pe + ws) / 2
    cuts.append(round(c, 2))
ends = cuts[1:] + [round(total_audio, 2)]
os.makedirs('audio', exist_ok=True); shots = []; t = 0.0
def add(sid, a, b, d):
    global t
    seg = np.zeros(int(d * SR)); src = pcm[int(a * SR): int(b * SR)]; seg[:min(len(src), len(seg))] = src[:len(seg)]
    wf.write(f'audio/{sid}.wav', SR, (seg * 32767).astype(np.int16)); shots.append(dict(id=sid, start=round(t, 2), src=a, dur=round(d, 2))); t += round(d, 2)
for (sid, i, r), a, b in zip(starts, cuts, ends):
    d = b - a + EXTRA.get(sid, 0) + (TAIL if sid == ANCHORS[-1][0] else 0)
    print(f'{sid:4} {t:7.2f} {d:5.2f}  match={r:.2f}  "{" ".join(x for x, _, _ in W[i:i + 4])}"')
    add(sid, a, b, d)
    for s2, (after, dur) in SILENT.items():
        if after == sid: print(f'{s2:4} {t:7.2f} {dur:5.2f}  (silent)'); add(s2, 0, 0, dur)
json.dump(dict(total=round(t, 2), source='vo/narration.mp3', shots=shots), open('timeline.json', 'w'), indent=1)
print('TOTAL', round(t, 2))
