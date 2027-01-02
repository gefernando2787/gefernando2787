# Split the ElevenLabs narration ("Seen Zone") (vo/narration.mp3) into shots using Whisper word timestamps (vo/words.json):
# find each shot's first words, cut in the silence just before them -> audio/<shot>.wav + timeline.json.
# Shots in SILENT get no narration (pure pause); EXTRA adds held silence after a line.
import json, re, difflib, subprocess, os, numpy as np, scipy.io.wavfile as wf
ANCHORS = [('1a', 'pitong taon silang'), ('1b', 'natapos ang lahat'), ('1c', 'pero bago natin'), ('2a', 'dalawang libut labing'),
 ('2b', 'isang payong isang'), ('2c', 'graduation unang trabaho'), ('2d', 'tinanggap siya ng'), ('2e', 'hanggang kinaylang ang'),
 ('2f', 'araw araw tayo'), ('3a', 'long distance manila'), ('3b', 'tatlung taon nilang'), ('3c', 'plano ni mark'),
 ('3d', 'pero isang araw'), ('3e', 'hindi na siya sumasagot'), ('3f', 'pre baka may'), ('3g', 'hanggang scene na'),
 ('4a', 'dumating ang ikapitong'), ('4b', 'happy ikapitong anniversary'), ('4c', 'may lumabas na'), ('4d', 'sa kabilang dulo'),
 ('4e', 'napunoo si mark'), ('5a', 'kung ayaw mo'), ('5b', 'scene walang sagot'), ('5c', 'binuran niya ang'),
 ('5d', 'move on na'), ('5e', 'pero gabi gabi'), ('6a', 'makalipas ang isang'), ('6b', 'kuyang mark si'),
 ('6c', 'may cancer po'), ('6d', 'parang tumigil ang'), ('6e', 'ang bawat scene'), ('6f', 'kapag nalaman niya'),
 ('7a', 'sa parehong araw'), ('7b', 'pero pagdating niya'), ('7c', 'wala na sigela'), ('7d', 'kuya gusto niya'),
 ('7e', 'daanda ang mensahi'), ('7f', 'sorry kung hindi'), ('8a', 'pitong taon na tapos'), ('8b', 'ngayon si mark'),
 ('8c', 'bago ka maghalit')]
SILENT = {}
EXTRA = {'1b': .6, '1c': .3, '2f': .8, '3g': .5, '4b': 1.0, '4e': .3, '5b': .5, '5e': .8, '6c': .6, '6d': .8, '7b': .6, '7c': 1.0, '7f': 1.5, '8b': .8}
TAIL = 3.5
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
