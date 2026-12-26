# -*- coding: utf-8 -*-
"""Episode 6 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: NASUSUNOG ANG NUMBER 15', 2: 'ISANG GABI BAGO NITO', 3: 'ANG HATOL NG BARANGAY', 4: 'ANG KAPATID', 5: 'ANG SUNOG', 6: 'ANG UMAMIN', 7: 'ANG SULAT (CLIFFHANGER)'}
SET = {'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card', 'tess': "Bahay ni Ma'am Tess", 'biyahe': 'Biyahe sa tricycle', 'terminal': 'Bus terminal', 'busIn': 'Loob ng bus'}
V = {'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, calm polite chilling voice'), 'BONG': ('BONG (LALAKI, 35)', 'adult man, low weary ashamed voice'), 'JOY': ('JOY (BABAE, 27)', 'young woman, crying voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep6'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 6: Ang Dating Preso (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep6_narration.txt` (iisang boses) · `barangay-pag-asa-ep6_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep6/page1.jpg` hanggang `page4.jpg` · **Engine:** `images_pagasa_ep6/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **2c hanggang 2e:** "Nagnakaw… daw po." Unang pahiwatig na hindi si Bong ang kumuha → 6f
- **5i:** "Sumakay ka na, iho. Aalis na ang jeep." Nakikita ni Ma'am Tess ang gabi ng 1996 → Ep 7, at ang isa pang batang isinakay niya (Ep 10 at Season 2)
- **5a at 5b:** nakakalimot na si Ma'am Tess; may paalalang "KALAN!" sa dingding → Ep 7
- **7e:** umatras si Mang Tonyo nang marinig ang pangalang Ligaya → Ep 7 at 8
- **7f hanggang 7h:** "'yung batang nakapula" at "Ako ang nagsakay sa kanya" → simula ng Ep 7

## Dapat ingatan
- "Ligaya" lang ang pangalang ginagamit dito, kay Lolo Ising at Ma'am Tess. Huwag banggitin ang pangalan ng anak ni Mang Tonyo.
- Huwag ipaliwanag kung bakit tinawag na "iho" ni Ma'am Tess si Bong. Akala lang ng lahat ay tuliro siya.
- Walang nasaktan nang malubha sa sunog. Paalala sa description: huwag iwanan ang nakasinding kalan; tumawag sa 911 kapag may sunog.

## Musika at tunog
- **Seq 1:** lagablab ng apoy, kampana, tibok; putol sa 1f. **Seq 2:** kuliglig, mababang gitara; alingawngaw ng rehas sa 2e.
- **Seq 3:** magaan na umaga, nawawala ang tugtog sa 3e, piano sa 3f at 3g. **Seq 4:** gitara at piano; tahimik pagsara ng pinto sa 4f.
- **Seq 5:** pabilis na strings, walang musika sa 5i at 5j, malakas na bagsak sa 5k, mabagal na pag-angat sa 5l.
- **Seq 6:** katahimikan sa 6d at 6f, piano sa 6g hanggang 6i. **Seq 7:** isang mahabang nota sa 7e, tibok ng puso sa 7h, putol sa itim.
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
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 6: Ang Dating Preso</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
