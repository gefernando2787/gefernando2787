# Logo + house captions, and the two ElevenLabs scripts. Before a recording exists, words are timed by length inside each line's slot (at, len); with voice.json they follow the voice.
import json, re, sys, os, bisect
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line
tl = json.load(open('timeline.json')); T = tl['total']; ev = []; VO = json.load(open('voice.json'))['meta'] if os.path.exists('voice.json') else {}
for s in tl['shots']:
    if not s['ln']: continue
    line = re.sub(r'\[[^\]]*\]\s*', '', s['ln'])
    if s['id'] in VO:
        m = VO[s['id']]; t0 = s['start'] + m['off']; at = lambda p: t0 + bisect.bisect_left(m['act'], p - 1e-6) / 100
        g = chunk_line(0, 1, line); ev += [(at(p) if p else t0, min(at(q) + .08, at(g[i + 1][0]) if i + 1 < len(g) else 1e9), t) for i, (p, q, t) in enumerate(g)]
    else: a = s['start'] + s['at']; ev += chunk_line(a, a + s['len'], line)
for ar in ('916', '169'): open(f'captions_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(logo(T, ar) + [cap(a, b, re.sub(r'^…', '', t).strip(), ar) for a, b, t in ev]) + '\n')
print(len(ev), 'chunks', T)
V = {'VERA': ('MS. VERA (BABAE, 35)', 'adult woman, polished friendly TV-ad voice'), 'ALMA': ('ALMA (BABAE, 32)', 'adult woman, soft tired voice'), 'REY': ('REY (LALAKI, 34)', 'adult man, warm voice'),
     'JIA': ('JIA (DALAGA, 19)', 'young woman, light voice'), 'LORNA': ('LORNA (BABAE, 45)', 'middle-aged woman, tired gentle voice'), 'GRACE': ('GRACE (BABAE, 36)', 'adult woman, homesick voice'),
     'LIA': ('LIA (BATANG BABAE, 5)', 'little girl, cheerful voice'), 'MILA': ('MILA (BABAE, 29)', 'young adult woman, warm voice'), 'NENA': ('NENA (BABAE, 38)', 'adult woman, trembling voice'),
     'ARVIN': ('ARVIN (LALAKI, 28)', 'young man, crying voice'), 'CION': ('ALING CION (MATANDANG BABAE, 68)', 'elderly woman, cold dry voice')}
nar, dia, prev = [], [], None
for s in tl['shots']:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
open('../terms-and-conditions-trailer_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n'); open('../terms-and-conditions-trailer_narration.txt', 'w').write('\n\n'.join(nar) + '\n')
