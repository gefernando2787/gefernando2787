# -*- coding: utf-8 -*-
"""Episode 4 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: ISANG PINDOT', 2: 'SIKAT NA SI CORA', 3: 'ANG BIRTHDAY', 4: 'ANG SOPAS', 5: 'ANG TOTOO', 6: 'ANG USAPAN (CLIFFHANGER)'}
SET = {'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card'}
V = {'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, calm polite chilling voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep4'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 4: Ang Tsismosa (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep4_narration.txt` (iisang boses) · `barangay-pag-asa-ep4_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep4/page1.jpg` hanggang `page5.jpg` · **Engine:** `images_pagasa_ep4/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **2d:** "Saan po 'yan? Kilala ko po siya." at "sinagot niya ang ilan" → 6c hanggang 6g, Ep 5 at 8
- **2i hanggang 2k:** muntik nang masabi ni Cora kay Lolo Ising ang tungkol sa sulat → Ep 6
- **5d:** kung bakit hindi nagsasalita si Popoy → Ep 9 ("LOLO! DITO!")
- **5e:** "May isang babaeng tumulong sa amin." → Ep 8 at 9. Huwag ipakita ang mukha o banggitin ang pangalan.
- **5m:** nangako si Cora na si Jepoy ang magsasabi. Nasa kay Jepoy pa rin ang sulat → Ep 6

## Dapat ingatan
- Hindi ipinapakita ang pananakit: anino sa bintana at takot lang. Ilagay ang hotline (911 at VAW Desk ng barangay) sa description.

## Musika at tunog
- **Seq 1:** kuliglig, mababang strings, TING at mabilis na bilang sa 1f. **Seq 2:** masayang banda na nauubusan ng tugtog sa 2g; malungkot na gitara sa 2i hanggang 2k.
- **Seq 3:** music box ng "birthday" na sariling gawa, tiktak ng orasan sa 3e, katahimikan bago ang TOK TOK TOK. **Seq 4:** mainit na gitara, putol sa BASAG ng 4h.
- **Seq 5:** halos walang musika hanggang 5h, piano sa 5k at 5l. **Seq 6:** TING, tibok ng puso, isang mahabang nota sa 6g, takbo sa 6h.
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
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 4: Ang Tsismosa</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
