# -*- coding: utf-8 -*-
"""Episode 9 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: SUSUNOD AKO', 2: 'ANG PAGLIKAS', 3: 'ANG LUMALAYO', 4: 'KULANG NG ISA', 5: 'SA DILIM', 6: 'ANG KAMAY', 7: 'UMAGA (CLIFFHANGER)'}
SET = {'hall': 'Barangay hall (naging silid-aralan)', 'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card', 'tess': "Bahay ni Ma'am Tess", 'biyahe': 'Biyahe sa tricycle', 'terminal': 'Bus terminal', 'busIn': 'Loob ng bus'}
V = {'POPOY': ('POPOY (BATANG LALAKI, 6)', 'little boy, small innocent voice'), 'RADYO': ('TAGAPAGBALITA SA RADYO (LALAKI, 40)', 'male radio newscaster, urgent voice'), 'PULIS': ('BABAENG PULIS (BABAE, 35)', 'adult woman, calm professional kind voice'), 'BABAE': ('BABAENG TUMULONG (BABAE, 35)', 'adult woman, warm brave voice'), 'TESSB': ("MA'AM TESS NOONG 1996 (BABAE, 35)", 'adult woman, strong caring teacher voice'), 'LIGAYA': ('LIGAYA (BATANG BABAE, 5)', 'little girl, tiny scared voice'), 'KLASE': ('BUONG KLASE (MGA LALAKI AT BABAE)', 'group of adults speaking together'), 'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, controlling voice, chilling when soft'), 'BONG': ('BONG (LALAKI, 35)', 'adult man, low weary ashamed voice'), 'JOY': ('JOY (BABAE, 27)', 'young woman, crying voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep9'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 9: Ang Bagyo (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep9_narration.txt` (iisang boses) · `barangay-pag-asa-ep9_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep9/page1.jpg` hanggang `page4.jpg` · **Engine:** `images_pagasa_ep9/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **1e at 1f:** "Susunod ako." Ito rin ang sinabi ni Ma'am Tess sa bata noong 1996 (Ep 7) at ng babaeng tumulong kay Lira (Ep 8)
- **2g at 2h:** "Papunta na po ako." Halos pareho ng mensahe ng asawa sa dulo ng Ep 4. Ngayon, pag-asa ang dala nito
- **3c:** ang drowing na SALAMAT PO, MANONG. Hindi lumapit si Mang Tonyo para tingnan ang drowing noong Ep 8, kaya iniwan ito ni Popoy sa tricycle
- **5b:** ang batang nakapula, ang bata noong 1996
- **5f:** "Ulan, ulan, pantay kawayan," mula sa Ep 7 at Ep 8
- **7d:** "May utang ako sa 'yo." Naputol ulit ang pag-amin → Ep 10
- **7f hanggang 7h:** ang babaeng tumulong kay Lira at ang babaeng tumawag ng "'Tay" ay iisa. Dalawa ang lumingon

## Dapat ingatan
- **Hindi ipinapakita ang mukha ng babae.** Likod lang sa 7e at 7g. Sa Ep 10 ang mukha niya.
- "Ligaya" ang pangalang ginagamit dito. Huwag banggitin ang tawag ni Mang Tonyo sa anak niya.
- Ito ang **unang salita ni Popoy** (5h, 5i). Huwag itong ilagay sa teaser, thumbnail o title.
- Hindi kasalanan ni Popoy ang nangyari. Tama ang napansin niya, at siya ang nagligtas kay Lolo.
- Walang namatay at walang nasaktan nang malubha.

## Musika at tunog
- **Seq 1:** ulan, tambol, mababang strings; maiiwan ang isang piano sa 1f. **Seq 2:** mabilis na tambol; TING sa 2g; isang malamig na nota sa 2h.
- **Seq 3:** nag-iisang gitara, makina, kaluskos ng radyo; preno sa 3e. **Seq 4:** pabilis nang pabilis na tibok; PUTOK ng poste sa 4g.
- **Seq 5:** ulan at paghinga lang hanggang 5h; **buong katahimikan ng kalahating segundo** bago ang sigaw sa 5i. **Seq 6:** buong orkestra mula 6a; rurok sa 6h at 6i.
- **Seq 7:** ibon, gitara, walis; busina sa 7e; walang musika sa 7g; isang malakas na nota sa 7h hanggang sa itim.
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
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 9: Ang Bagyo</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
