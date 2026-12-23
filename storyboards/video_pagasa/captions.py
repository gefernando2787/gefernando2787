# Logo + house captions (storyboards/captions_lib.py). Until a narration is recorded the words are timed by length inside each shot;
# title cards get no caption because their text is already on screen.
import json, re, sys
sys.path.insert(0, '..'); from captions_lib import HDR, film, logo, cap, chunk_line
tl = json.load(open('timeline.json')); T = tl['total']; ev = []
for s in tl['shots']:
    if not s['ln'] or s['quiet']: continue
    line = re.sub(r'\[[^\]]*\]\s*', '', s['ln']); ev += chunk_line(s['start'] + .15, s['start'] + s['dur'] - .12, line)
for ar in ('916', '169'): open(f'captions_{ar}.ass', 'w').write((film(HDR[ar]) if ar == '169' else HDR[ar]) + '\n'.join(logo(T, ar) + [cap(a, b, re.sub(r'^…', '', t).strip(), ar) for a, b, t in ev]) + '\n')
print(len(ev), 'chunks')
# scripts for ElevenLabs: narration = emotion tags only (one voice), dialogue = NAME: labels
L = [s for s in tl['shots'] if s['ln']]; fix = lambda t: re.sub(r'\[narrator, ', '[', t)
open('../barangay-pag-asa-trailer_narration.txt', 'w').write('\n\n'.join(fix(s['ln']) for s in L) + '\n')
open('../barangay-pag-asa-trailer_dialogue.txt', 'w').write('\n'.join(f"{s['sp']}: {fix(s['ln'])}" for s in L) + '\n')
