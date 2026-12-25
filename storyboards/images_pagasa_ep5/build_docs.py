# -*- coding: utf-8 -*-
"""Episode 5 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: KILALA MO BA SIYA?', 2: 'ISANG ORAS BAGO NITO', 3: 'ANG SAGOT', 4: 'ANG TRAPAL', 5: 'SI JOY', 6: 'ANG TERMINAL', 7: 'ANG KALAHATI (CLIFFHANGER)'}
SET = {'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card', 'biyahe': 'Biyahe sa tricycle', 'terminal': 'Bus terminal', 'busIn': 'Loob ng bus'}
V = {'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, calm polite chilling voice'), 'BONG': ('BONG (LALAKI, 35)', 'adult man, low weary ashamed voice'), 'JOY': ('JOY (BABAE, 27)', 'young woman, crying voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep5'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 5: Ang Pasahero (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep5_narration.txt` (iisang boses) · `barangay-pag-asa-ep5_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep5/page1.jpg` hanggang `page4.jpg` · **Engine:** `images_pagasa_ep5/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **2h hanggang 2j:** hindi sinisingil at hindi matingnan ni Tonyo si Lolo Ising → Ep 7 at 10
- **3d at 3e:** umiwas si Tonyo sa tanong tungkol sa "PAG-ASA 08" → Ep 7
- **4h:** kilala ni Popoy ang yabag ng lalaki → Ep 8 at 9
- **5d at 5e:** "Sino sila, 'Tay? Bakit mo binura ang mukha niya?" → 7f, Ep 8 at 10
- **6e at 6f:** napulot ng lalaki ang drowing ni Popoy, kaya alam niyang nagsinungaling si Tonyo → babalik siya sa Ep 8
- **7f at 7g:** ang kabilang kalahati ng litrato. Si Popoy lang ang nakakita → Ep 6 at 8

## Dapat ingatan
- Huwag ipakita ang mukha ni Joy bago ang dulo ng Ep 9, at huwag ikabit ang pangalan niya sa anak ni Lolo Ising.
- Laging natatakpan ng sombrero ang mata ng asawa. Walang ipinapakitang pananakit. Ilagay ang hotline (911 at VAW Desk ng barangay) sa description.

## Musika at tunog
- **Seq 1:** ugong ng makina, mababang strings, putol sa 1e. **Seq 2:** kuliglig, kaba, saka malungkot na gitara sa 2h hanggang 2j.
- **Seq 3 at 4:** tibok na bilis ng makina; katahimikan sa 4g at 4h, nakakatawang nota kay Bagal sa 4i.
- **Seq 5:** ulan at kulog sa alaala, walang musika sa sigaw ng 5f, piano sa 5h at 5i. **Seq 6:** ingay ng terminal, malamig na nota sa 6f.
- **Seq 7:** mainit na gitara sa 7b at 7c, isang mahabang nota sa 7f, TOK TOK TOK sa 7h.
- Laging mas malinaw ang boses kaysa sa musika.
"""]
cur = None
for s in S:
    q = int(s['id'][0])
    if q != cur: cur = q; md.append(f"\n## SEQUENCE {q} · {SEQ[q]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Nagsasalita | Linya |\n|---|---|---|---|---|")
    md.append(f"| **{s['id']}** | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | {s['sp'] or '—'} | {plain(s['ln']) or '*(walang boses)*'} |")
open(B + '_storyboard.md', 'w').write('\n'.join(md) + '\n')
meta = json.dumps([dict(id=s['id'], t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=s['sp'] or '', v=plain(s['ln']), q=SEQ[int(s['id'][0])]) for s in S], ensure_ascii=False)
open('storyboard.html', 'w').write("""<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#15131a;font-family:Arial,sans-serif;color:#eee}.s{width:2240px;padding:30px 34px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#ffd98a}p{margin:4px 0 20px;color:#b9b3c4;font-size:19px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}.c{background:#221f2a;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:11px 14px 14px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:18px;color:#ffb35a}.q{color:#8f88a0;font-size:14px}.a{font-size:17px;line-height:1.32;margin:6px 0;color:#d8d3e0}.v{font-size:18px;line-height:1.32;color:#fff}.v b{color:#ff8f6b;font-size:14px;margin-right:6px}</style><div id="r"></div><script>
const M=""" + meta + """,p=+(new URLSearchParams(location.search).get('p')||1),n=16,T=Math.ceil(M.length/n),L=M.slice((p-1)*n,p*n);
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 5: Ang Pasahero</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
