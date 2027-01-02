# -*- coding: utf-8 -*-
"""Episode 8 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: NASAAN ANG ANAK KO?', 2: 'SA LIKOD NG PINTO', 3: 'ANG MGA ILAW', 4: 'ANG SAGOT NI LIRA', 5: 'ALAS-KUWATRO', 6: 'ANG LITRATO (CLIFFHANGER)'}
SET = {'hall': 'Barangay hall (naging silid-aralan)', 'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card', 'tess': "Bahay ni Ma'am Tess", 'biyahe': 'Biyahe sa tricycle', 'terminal': 'Bus terminal', 'busIn': 'Loob ng bus'}
V = {'PULIS': ('BABAENG PULIS (BABAE, 35)', 'adult woman, calm professional kind voice'), 'BABAE': ('BABAENG TUMULONG (BABAE, 35)', 'adult woman, warm brave voice'), 'TESSB': ("MA'AM TESS NOONG 1996 (BABAE, 35)", 'adult woman, strong caring teacher voice'), 'LIGAYA': ('LIGAYA (BATANG BABAE, 5)', 'little girl, tiny scared voice'), 'KLASE': ('BUONG KLASE (MGA LALAKI AT BABAE)', 'group of adults speaking together'), 'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, controlling voice, chilling when soft'), 'BONG': ('BONG (LALAKI, 35)', 'adult man, low weary ashamed voice'), 'JOY': ('JOY (BABAE, 27)', 'young woman, crying voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep8'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 8: Ang Kalabog (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep8_narration.txt` (iisang boses) · `barangay-pag-asa-ep8_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep8/page1.jpg` hanggang `page4.jpg` · **Engine:** `images_pagasa_ep8/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **1c:** "Ising… ang anak mo… ako ang—" Naputol ang pag-amin ni Mang Tonyo → 6a, 6g, at Ep 10
- **2g:** ang drowing na naiwan ni Popoy sa tricycle (Ep 5) ang dahilan kung bakit nakabalik ang asawa
- **2f:** "Ulan, ulan, pantay kawayan," ang kantang itinuro ng babaeng tumulong → Ep 9
- **5e at 5f:** kasama si MANONG sa drowing, pero siya lang ang hindi lumapit para tingnan
- **5h at 5i:** nakatalikod lang ang babaeng tumulong. "Susunod ako," sabi niya → dulo ng Ep 9
- **6h:** tumataas na ang tubig → Ep 9

## Dapat ingatan
- **Walang ipinapakitang pananakit.** Katok, anino, boses at reaksiyon lang. Laging tago ang mga mata ng asawa.
- Ilagay sa description ang tulong: 911 at VAW Desk ng barangay.
- "Anak ko" lang ang sinasabi ni Lolo Ising dito. Huwag banggitin ang pangalan ng anak ni Mang Tonyo.
- **Hindi pa nagsasalita si Popoy.** Drowing lang ang gamit niya; sa Ep 9 ang unang salita niya.
- Hindi si Popoy ang may kasalanan. Huwag siyang sisihin sa caption o comments.

## Musika at tunog
- **Seq 1:** ulan, mababang strings; biglang tahimik bago ang BLAG sa 1d. **Seq 2:** halos walang musika: kalabog, ulan, paghinga, himig ng kanta sa 2f, metal na napuputol sa 2i.
- **Seq 3:** isang nota sa bawat ilaw sa 3b, tapos lumalaking tambol hanggang 3j. **Seq 4:** katahimikan sa 4c; buong orkestra sa 4e; sirena sa 4f.
- **Seq 5:** mainit na gitara, tasa, kuliglig. **Seq 6:** piano, isang malakas na nota sa 6e, kulog at tubig hanggang sa itim.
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
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 8: Ang Kalabog</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
