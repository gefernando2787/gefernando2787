# Split the ElevenLabs narration ("Ang Huling Voice Message") (vo/narration.mp3) into shots using Whisper word timestamps (vo/words.json):
# find each shot's first words, cut in the silence just before them -> audio/<shot>.wav + timeline.json.
# Shots in SILENT get no narration (pure pause); EXTRA adds held silence after a line.
import json, re, difflib, subprocess, os, numpy as np, scipy.io.wavfile as wf
ANCHORS = [('1a', 'alas 11 59'), ('1b', 'biglang tumunog ang'), ('1c', 'voice message galing'), ('2a', 'si paolo siman'),
 ('2b', 'pag uini papa'), ('3a', 'sagit na nang dagat'), ('3b', 'jess naririnig mo'), ('3c', 'isang gabi bago dumating'),
 ('4a', 'pero hindi na siya nakauwi'), ('4b', 'isang umaga tumawag'), ('4c', 'hindi pao'), ('5a', 'umuwi nga si paollo'),
 ('5b', 'ma digising pa'), ('6a', 'mag isang itinaguyod'), ('6b', 'gabi gabe kinakausap'), ('6c', 'sa unang birthday'),
 ('7a', 'hating gabi may dumating'), ('7b', 'happy birthday anak'), ('7c', 'hindi alam ni jessa'), ('8a', 'ikalimang birthday ikaanim'),
 ('8b', 'mayong taon sa wakas'), ('9a', 'kinabukasan dumating si'), ('9b', 'isang gabi bago ang bagyo nag'), ('9c', 'sabi niya pare'),
 ('10a', 'labin limang voice message'), ('10b', 'pinindot niya ang'), ('11a', 'jess kung narinig'), ('11b', 'hintahin ko kayo'),
 ('11c', 'ang tunay na pagmamahal')]
SILENT = {'8c': ('8b', 5.0)}          # chat reply read by the viewer, no narration
EXTRA = {'1c': .5, '3c': .4, '4a': 1.4, '4c': 1.0, '5a': .5, '5b': .6, '7c': .4, '9c': .5, '10b': .6, '11b': .4}
TAIL = 3.0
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
