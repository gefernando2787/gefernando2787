# Split the ElevenLabs narration (vo/narration.mp3) into shots using Whisper word timestamps (vo/words.json):
# find each shot's first words, cut in the silence just before them -> audio/<shot>.wav + timeline.json.
# Shots in SILENT get no narration (pure pause); EXTRA adds held silence after a line.
import json, re, difflib, subprocess, os, numpy as np, scipy.io.wavfile as wf
ANCHORS = [('1a', 'ikatlong gabi ng burol'), ('1b', 'alas onse na'), ('1c', 'kasama ang isang batang'), ('2a', 'si mara trenta'),
 ('2b', 'si paolo bente'), ('3a', 'si tatay ramon truck'), ('3b', 'biyaheng maynila bicol'), ('4a', 'pag uwi niya'), ('4b', 'ikawang panganay ko'),
 ('5a', 'isang martes ng'), ('5b', 'atake sa puso'), ('6a', 'ang naiwan niya'), ('7a', 'ikatlong gabi puno'), ('7b', 'hanggang bumukas ang'),
 ('8a', 'tahimik silang naglakad'), ('8b', 'papa'), ('9b', 'walang nagsalita'), ('10a', 'sino kayo'), ('10b', 'bago pa lumala'),
 ('11a', 'ako si lorna'), ('11b', 'na taon shyam na'), ('12a', 'umalis na kayo'), ('13a', 'kabit pala'), ('13b', 'sa group chat'),
 ('14a', 'at gaya ng dati'), ('15a', 'nang gabing iyon'), ('15b', 'ang huling tawag'), ('16a', 'at may isang mensahe'), ('16b', 'anak patawarin mo'),
 ('17a', 'kinabukasan pumunta si'), ('17b', 'sa dingding puro'), ('18a', 'birthday ko po'), ('18b', 'ikaw po si ate'), ('19a', 'alam ko matagal'),
 ('19b', 'pinili kong manahimik'), ('20a', 'salibing nasa gate'), ('20b', 'pero lumakad si'), ('21a', 'hindi sila tiningnan'), ('22a', 'ang kasalanan ng')]
SILENT = {'9a': ('8b', 3.6)}          # shot inserted after another, seconds
EXTRA = {'8b': 1.6, '9b': .8, '7b': .5, '1c': .4, '4b': .5, '6a': .6, '12a': .5, '16b': .8, '19b': .6, '21a': .4}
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
