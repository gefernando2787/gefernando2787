# -*- coding: utf-8 -*-
"""Episode 10 documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK: KANINO?', 2: 'ANG PAG-AMIN', 3: 'ANG GABING IYON', 4: 'ANG WALONG TAON NI LIGAYA', 5: 'ANG LIHAM', 6: 'SI ROSA', 7: 'DALAWANG AMA', 8: 'PAG-ASA', 9: 'KULANG NG ISA'}
SET = {'cemetery': 'Sementeryo', 'hall': 'Barangay hall (naging silid-aralan)', 'brgy': 'Kalsada ng barangay', 'loob': 'Loob ng bahay', 'classroom': 'Silid-aralan', 'none': 'Insert / card', 'tess': "Bahay ni Ma'am Tess", 'biyahe': 'Biyahe sa tricycle', 'terminal': 'Bus terminal', 'busIn': 'Loob ng bus'}
V = {'POPOY': ('POPOY (BATANG LALAKI, 6)', 'little boy, small innocent voice'), 'RADYO': ('TAGAPAGBALITA SA RADYO (LALAKI, 40)', 'male radio newscaster, urgent voice'), 'PULIS': ('BABAENG PULIS (BABAE, 35)', 'adult woman, calm professional kind voice'), 'BABAE': ('BABAENG TUMULONG (BABAE, 35)', 'adult woman, warm brave voice'), 'TESSB': ("MA'AM TESS NOONG 1996 (BABAE, 35)", 'adult woman, strong caring teacher voice'), 'LIGAYA': ('LIGAYA (BABAE, 35)', 'adult woman, warm brave voice, often close to tears'), 'KLASE': ('BUONG KLASE (MGA LALAKI AT BABAE)', 'group of adults speaking together'), 'NARRATOR': ('NARRATOR (LALAKI, 30s)', 'adult male narrator, warm deep voice'), 'LIRA': ('LIRA (BABAE, 27)', 'young woman, soft voice'),
     'CORA': ('TITA CORA (BABAE, 52)', 'middle-aged woman, sharp nosy voice'), 'BABY': ('ALING BABY (BABAE, 58)', 'older woman, loud scolding voice'),
     'TONYO': ('MANG TONYO (MATANDANG LALAKI, 60)', 'older man, gruff raspy voice'), 'DANTE': ('KAP. DANTE (LALAKI, 50)', 'middle-aged man, commanding voice'),
     'ISING': ('LOLO ISING (MATANDANG LALAKI, 78)', 'very old man, weak trembling voice'), 'JEPOY': ('JEPOY (LALAKI, 19)', 'teenage boy, light shy voice'), 'TESS': ("MA'AM TESS (MATANDANG BABAE, 65)", 'elderly woman, strict but kind teacher voice'), 'NANAY': ('NANAY NI JEPOY (BABAE, 50)', 'middle-aged woman, weak tender voice'), 'ASAWA': ('ASAWA (LALAKI, 35)', 'adult man, controlling voice, chilling when soft'), 'BONG': ('BONG (LALAKI, 35)', 'adult man, low weary ashamed voice'), 'JOY': ('JOY (BABAE, 27)', 'young woman, crying voice'), 'KAPITBAHAY': ('KAPITBAHAY (LALAKI, 45)', 'middle-aged man, mocking voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../barangay-pag-asa-ep10'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
# the finale is long, so each script also comes in three parts (sequences 1-3, 4-6, 7-9) for ElevenLabs
for i, (a, b) in enumerate([(1, 3), (4, 6), (7, 9)], 1):
    n2, d2, pv = [], [], None
    for s in S:
        if not s['ln'] or not a <= int(s['id'][0]) <= b: continue
        lab, tag = V[s['sp']]; d2.append(f"{lab}: {s['ln']}"); n2.append(s['ln'] if s['sp'] == pv else f"[{tag}] {s['ln']}"); pv = s['sp']
    open(f'{B}_narration_part{i}.txt', 'w').write('\n\n'.join(n2) + '\n'); open(f'{B}_dialogue_part{i}.txt', 'w').write('\n\n'.join(d2) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Barangay Pag-asa · Episode 10: Ang Waiting Shed (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 (pang-pelikula) at 9:16
**Script:** `barangay-pag-asa-ep10_narration.txt` (iisang boses) · `barangay-pag-asa-ep10_dialogue.txt` (may label)
**Mga pahina:** `images_pagasa_ep10/page1.jpg` hanggang `page7.jpg` · **Engine:** `images_pagasa_ep10/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`)
**Plot ng buong season:** `barangay-pag-asa_season1-plot.md`

## Mga clue na nakatanim (huwag ipaliwanag sa caption o description)
- **2c:** ang kanta sa loob ng jeep. Dalawa ang batang nakarinig nito noong 1996
- **9i:** "Bumaba siya bago ang tulay." Hindi pa alam kung saan napunta ang batang lalaki
- **9n hanggang 9p:** kinakanta ni Bong ang kanta ng jeep. Hindi niya alam kung saan niya ito natutuhan. Ito lang ang pahiwatig ng susunod na season
- Kung si Bong ang batang nawala, sino ang nagpalaki sa kanya? At kapatid ba talaga niya si Jepoy?

## Mga pangakong natupad
- **"Dito ka lang. Babalikan kita"** (Ep 1, 9) → 5k. **"Susunod ako"** (Ep 7, 8, 9) → 8d
- **"Baka isang araw, siya ang pumara"** (Ep 5) → 8l at 8m. **Hindi sinisingil si Lolo Ising** (Ep 5) → 8p
- **"Absent na naman si Ligaya"** (Ep 7) → 9c hanggang 9e. **ISIDRO, PATAY** (Ep 7) → 8f
- **"Ako ang unang papalakpak"** (Ep 3) → 8q at 8r. **Parol ni Bong** (Ep 6) → 8u
- **Walang tumawag kay Tita Cora noong birthday niya** (Ep 4) → 8s at 8t. **Number 7** (Ep 2) → 8a

## Dapat ingatan
- **Walang card na "Season 2," "Wakas," o "Itutuloy."** Nagtatapos ito sa mukha ni Bong (9p), dahan-dahang didilim, tapos ang end screen.
- Unang beses makikita ang mukha ni Ligaya sa **1c**. Huwag itong ilagay sa thumbnail o teaser kung gusto mong may gulat.
- Hindi ipinapakita ang nangyari kay Rosa. Baha, kamay at litrato lang.
- Pinatawad ni Lolo Ising si Mang Tonyo, pero sinabi niyang galit pa siya (7e). Panatilihin ito para totoo ang dating.
- Nasunog ang Number 15 noong Ep 6, kaya hindi ito dapat makita nang buo sa mga eksena sa kasalukuyan.

## Musika at tunog
- **Seq 1:** hangin at ibon lang; isang nota ng piano sa 1c; biglang katahimikan sa 1e. **Seq 2:** cello; music box ng "Ulan, ulan" sa 2c hanggang 2j; malalim na tambol sa 2p.
- **Seq 3:** ulan, kulog, mabilis na strings. **Seq 4:** gitara, ugong ng bus; halos walang tunog sa 4g. **Seq 5:** piano; buong orkestra sa 5k.
- **Seq 6:** nag-iisang biyolin. **Seq 7:** tibok ng puso sa 7d; **kalahating segundong katahimikan** bago ang 7g. **Seq 8:** masayang gitara, busina, palakpakan.
- **Seq 9:** masayang tugtog na biglang hihina sa 9h; music box ulit sa 9n; isang mababang nota sa 9p hanggang sa itim.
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
r.innerHTML=`<div class="s"><h1>BARANGAY PAG-ASA · Episode 10: Ang Waiting Shed</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
