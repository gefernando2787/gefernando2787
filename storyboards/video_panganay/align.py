# Split the single ElevenLabs narration into shots: find each shot's first words in the Whisper word timestamps (vo/words.json),
# cut in the silence just before them, write audio_el/<shot>.wav and timeline_el.json.
import json, re, difflib, subprocess, numpy as np, scipy.io.wavfile as wf
ANCHORS = [('1a', 'sampung taon niyang'), ('1b', 'ngayon sinabi niyang'), ('2a', 'si carla panganay'), ('2b', 'bente kwatro siya'), ('3a', 'siya ang nagpaaral'),
 ('3b', 'pero ang graduation'), ('4a', 'siya ang nagpagawa'), ('4b', 'pero kahit isang'), ('5a', 'siya rin ang'), ('5b', 'tatlong daang libo'),
 ('6a', 'sa dubai kasya'), ('6b', 'noodles sa hapunan'), ('7a', 'hanggang isang gabi'), ('7b', '34 na siya'), ('8a', 'kaya tumawag siya'),
 ('8b', 'ma simula next'), ('9a', 'tumahimik ang linya'), ('9b', 'madamot ka na'), ('10a', 'kinagabihan sunod sunod'), ('10b', 'nagbago ka na'),
 ('11a', 'hindi siya nakatulog'), ('11b', 'siyam na taon'), ('12a', 'sa province siya gising'), ('12b', 'hindi siya galit'), ('13a', 'sa wakas nag'),
 ('13b', 'ma mahal ko'), ('14', 'ikaw tama ba')]
words = json.load(open('vo/words.json'))
norm = lambda s: re.sub(r'[^a-z0-9 ]', ' ', s.lower()).split()
W = []  # (token, start, end)
for w in words:
    for tok in norm(w['text']): W.append((tok, w['timestamp'][0], w['timestamp'][1] or w['timestamp'][0]))
SR = 48000
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'vo/narration_elevenlabs.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float64) / 32768
total_audio = len(pcm) / SR
pos, starts = 0, []
for sid, a in ANCHORS:
    target = ' '.join(norm(a)); k = len(target.split()); best = (-1, pos)
    for i in range(pos, min(len(W), pos + 60)):
        cand = ' '.join(t for t, _, _ in W[i:i + k]); r = difflib.SequenceMatcher(None, cand, target).ratio()
        if r > best[0] + .02: best = (r, i)
    r, i = best; starts.append((sid, i, r)); pos = i + 1
# loudness envelope to find the quiet gap right before each anchor word
env = np.convolve(np.abs(pcm), np.ones(int(.02 * SR)) / int(.02 * SR), 'same'); quiet = env < (np.percentile(env, 95) * .05)
cuts = []
for n, (sid, i, r) in enumerate(starts):
    if n == 0: cuts.append(0.0); continue
    ws = W[i][1]; pe = W[i - 1][2]; lo = int(max(pe - .05, ws - 1.2) * SR); hi = int((ws + .1) * SR)
    q = np.where(quiet[lo:hi])[0]
    if len(q): # last quiet run before the word: cut .12 s before the voice resumes
        c = (lo + q[-1]) / SR - .12
        c = max(c, (lo + q[0]) / SR)
    else: c = (pe + ws) / 2
    cuts.append(round(c, 2))
TAIL = 1.4
EXTRA = {'8a': .5, '9a': 1.0}  # dramatic pauses added after these lines
ends = cuts[1:] + [round(total_audio + TAIL, 2)]
import os; os.makedirs('audio_el', exist_ok=True); shots = []; t = 0.0
for (sid, i, r), a, b in zip(starts, cuts, ends):
    d = round(b - a + EXTRA.get(sid, 0), 2); seg = np.zeros(int(d * SR)); src = pcm[int(a * SR): int(b * SR)]; seg[:min(len(src), len(seg))] = src[:len(seg)]
    wf.write(f'audio_el/{sid}.wav', SR, (seg * 32767).astype(np.int16)); shots.append(dict(id=sid, start=round(t, 2), src=a, dur=d)); t += d
    print(f'{sid:4} {t - d:7.2f} {d:5.2f}  match={r:.2f}  "{" ".join(t for t, _, _ in W[i:i + 4])}"')
json.dump(dict(total=round(t, 2), source='vo/narration_elevenlabs.mp3', shots=shots), open('timeline_el.json', 'w'), indent=1)
print('TOTAL', round(t, 2))
