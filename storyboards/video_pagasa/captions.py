# Logo + house captions (storyboards/captions_lib.py). Until a narration is recorded the words are timed by length inside each shot;
# title cards get no caption because their text is already on screen.
import json, re, sys
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line
tl = json.load(open('timeline.json')); T = tl['total']; ev = []
VO = json.load(open('voice.json'))['meta']
import bisect
for s in tl['shots']:
    if not s['ln'] or s['id'] not in VO: continue
    line = re.sub(r'\[[^\]]*\]\s*', '', s['ln']); m = VO[s['id']]; t0 = s['start'] + m['off']; act = m['act']
    at = lambda p: t0 + bisect.bisect_left(act, p - 1e-6) / 100   # position inside the spoken (non-silent) time, so captions wait through pauses
    if s['quiet']: continue
    g = chunk_line(0, 1, line); ev += [(at(p) if p else t0, min(at(q) + .08, at(g[i + 1][0]) if i + 1 < len(g) else 1e9), t) for i, (p, q, t) in enumerate(g)]
for ar in ('916', '169'): open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(logo(T, ar) + [cap(a, b, re.sub(r'^…', '', t).strip(), ar) for a, b, t in ev]) + '\n')
print(len(ev), 'chunks')
# scripts for ElevenLabs. Every speaker carries gender + age: (label in the dialogue file, v3 voice tag)
V = {'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'),
     'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'LALAKI': ('ASAWA NI LIRA (LALAKI, 35)', 'adult man, rough threatening voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'),
     'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'),
     'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, frail gentle voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'),
     'BABAE': ('MISTERYOSANG BABAE (BABAE, 30s)', 'adult woman, tearful voice')}
L = [s for s in tl['shots'] if s['ln']]; fix = lambda t: re.sub(r'\[(narrator, |old, )', '[', t)
nar, dia, prev = [], [], None
for s in L:
    lab, tag = V[s['sp']]; t = fix(s['ln']); dia.append(f'{lab}: {t}')
    nar.append(t if s['sp'] == prev else f'[{tag}] {t}'); prev = s['sp']   # one-voice script: the voice tag comes back at every change of speaker
open('../barangay-pag-asa-trailer_narration.txt', 'w').write('\n\n'.join(nar) + '\n')
open('../barangay-pag-asa-trailer_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
