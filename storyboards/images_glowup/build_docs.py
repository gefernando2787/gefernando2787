# -*- coding: utf-8 -*-
"""GLOW UP documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/glow.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'SIYAM', 2: 'SAME FACE', 3: 'ANG KANTO', 4: 'ANG DYIP', 5: 'KAPE MUNA', 6: 'ANG TULAY', 7: 'ANG KANTO, ULIT', 8: 'SHORTCUT', 9: 'SA LIWANAG', 10: 'ANG IKASAMPU', 11: 'WAKAS'}
# ElevenLabs lines carry no names: only age, kind of voice and emotion in the bracket
V = {'MIA': '24-year-old woman, light bright voice', 'JEM': '25-year-old woman, loud playful voice', 'MAMA': '54-year-old woman, warm motherly voice', 'SINTAS': '28-year-old man, soft voice', 'TINDERO': '35-year-old man, rough voice', 'TSUPER': '58-year-old man, gruff deep voice', 'PASAHERO': '40-year-old man, low gentle voice', 'BARISTA': '23-year-old man, friendly casual voice', 'CAP': '22-year-old man, quiet sincere voice', 'ANAK': '6-year-old boy, small clear voice', 'TATAY': '37-year-old man, low heavy voice', 'KOTSE': '45-year-old man, tense deep voice', 'RIDER': '30-year-old man, shaky voice', 'LOLO': '75-year-old man, frail kind voice'}
V['MIAV'] = V['MIA']; V['MAMAV'] = V['MAMAT'] = V['MAMA']
NM = {'MIAV': 'MIA (V.O.)', 'MAMAV': 'MAMA (voice message)', 'MAMAT': 'MAMA (sa cellphone)', 'SINTAS': 'LALAKI #1', 'TINDERO': 'LALAKI #2', 'PASAHERO': 'LALAKI #4', 'CAP': 'ELI (#5)', 'TATAY': 'AMA (#6)', 'KOTSE': 'LALAKI #7'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion: stage directions stay in the storyboard
ACT = re.compile(r"over the phone|to her |to herself|to the |to no one|at once|looking|half listening|replaying|remembering|reading|storytelling|counting|listing|testing|breaking up|over his|calling|voice message|as she used|a little sad\\b(?!)|not taking|not answering|after a long|needing to|starting the|defending|standing tall|wiping|letting out|everything falling|no breath left|swallowing a sob|confiding|working it out|noticing|on the phone|rushing in|bursting in|playing|bargaining|checking")
EMO = {'2a': 'bright, chatty', '4n': 'puzzled', '5q': 'loud, fond', '5w': 'decisive, playful', '6k': 'nervous, calling out', '7a3': 'nervous, loud whisper', '7g1': 'uneasy, thinking', '8l': 'grave, gentle', '9b': 'relieved, breathy', '9g': 'terrified whisper', '9h': 'numb, realizing', '9l1': 'numb, hushed', '9o': 'shaking, tearful', '10b1': 'soft, a little shy', '4r': 'cheerful, loud', '6l6': 'worried, choppy', '8k1': 'soft, nostalgic', '8m1': 'crying, begging', '7n2': 'crying'}
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); k = [x.strip() for x in b.split(',') if not ACT.search(x.strip())] or ['natural']
    if s['id'] in EMO: k = [EMO[s['id']]]
    return f"[{V[s['sp']]}, {', '.join(k)}] {t}"
# one recording feeds both versions; parts stay under 4,500 characters and never cut a sequence unless it is too long
def parts(fmt):
    P, cur = [], []; prev = None
    for s in Y['shots']:
        if not s['ln']: continue
        t = fmt(s, prev); 
        if sum(len(x) + 2 for x in cur) + len(t) > 3950: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in glob.glob(O + 'glow-up_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(parts(lambda s, _: voice(s)), 1): open(f'{O}glow-up_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'glow-up.md', 'w').write(f"""# GLOW UP (short film)

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Script: `glow-up_dialogue_part*.txt` (edad, klase ng boses at emosyon lang ang nasa bracket).
**Engine:** `images_terms/2d/glow.js` (shots), `glow_sets.js` (mga set at tauhan), `glow_cards.js` (inserts), `glow_cine.js` (camera). `AR=169|916 node glow.cjs <dir>`, tapos `python3 images_glowup/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Sanay si Mia na walang pumapansin sa kaniya. Isang Biyernes, siyam na lalaki ang tumitig. Akala niya, gumanda na siya. Hindi siya ang tinitingnan nila. Si Kamatayan, na buong araw nang naglalakad dalawang hakbang sa likod niya.

**Ang ibig sabihin:** hinanap ni Mia ang tingin ng mga estranghero. May isang tao na hindi tumigil sa pagtingin sa kaniya mula nang ipinanganak siya, at pitong beses na itong tumatawag.

## Tatlong yugto
1. **BAKA NAG-GLOW UP AKO** (1 hanggang 5): mainit, magaan, nakakatawa. Malawak ang kuha, may lo-fi na gitara. Walang palatandaan ni Kamatayan maliban sa kilos ng mga tao.
2. **BAKIT GANUN SILA TUMITIG?** (6 at 7): naputol ang musika sa gitna ng nota. Asul-abo ang kulay. Malalabong anino lang sa gilid.
3. **HINDI AKO ANG TINITINGNAN NILA** (8 hanggang 10): masikip ang kuha, isang ilaw, yabag at hininga lang.

## Hook, build-up, climax, twist
- **Hook:** *"Siyam na lalaki ang tumitig sa 'kin ngayong araw. … Akala ko, maganda na 'ko."*
- **Build-up:** ang bilang ng titig, at ang mga birong unti-unting hindi na nakakatawa.
- **Unang bitak:** *"Papa, sino po 'yung kasama ni Ate?"*
- **Climax:** paglingon ni Mia. Uulitin ang buong araw, at makikita na natin kung sino ang kasama niya sa bawat eksena.
- **Twist 1:** hindi sila humahanga. Nagpapaalam sila.
- **Twist 2:** ang ikasampung nakatitig ay si Mama.
- **Ending:** isang kalmadong hakbang, isang tibok, itim.

## Ang siyam, at kung bakit nila nakikita
Nakikita lang siya ng mga nadaanan na niya. May palatandaan ang bawat isa. **Huwag itong ituro ng camera.**

| # | Sino | Palatandaan |
|---|---|---|
| 1 | Lalaking nagsisintas | itim na pin ng nagluluksa |
| 2 | Lalaki sa 24/7 Mart | wristband ng ospital |
| 3 | Tsuper | litrato ng yumaong asawa, 1971 – 2024 |
| 4 | Lalaki sa jeep | saklay at benda |
| 5 | Eli, naka-cap | walang buhok sa ilalim ng cap, maitim ang ilalim ng mata |
| 6 | Ama (at anak) sa tulay | parehong may itim na pin |
| 7 | Lalaki sa kotse | peklat; tatlong minuto siyang patay noon |
| 8 | Delivery rider | benda sa braso |
| 9 | Lolo | namatayan ng asawa |

Kaya hindi siya nakikita ni Jem, at kaya karamihan ng tao sa tulay ay dumadaan lang.

## Mga itinanim at binalikan
- **"Isa lang? 'Yung kasama mo?"** (4) → ang bakanteng espasyo sa jeep (9).
- **Dalawang basong tubig** (5) → (9).
- **Dalawang ding-dong ng pinto** (3) → ang huling ding-dong (7) → siya ang pumapasok (9).
- **"Kinikilig ba 'ko?"** (4) → *"Hindi na 'to kilig"* (7) → ang ECG (9).
- **Missed calls ng clinic** (2, 5) → *"Huwag po muna kayong mag-isa"* → *"Hindi ako mag-isa"* (9).
- **Voice message ni Mama, 0:41** (2, 5) → pinakinggan niya sa wakas (10).
- **"Same face pa rin po"** (2) → *"Ikaw pa rin ang tinititigan ko"* (10).
- **Ang relo** sa kuwento ng lalaki sa kotse (7) → sa kamay ni Kamatayan (9) → ang tik-tak (10).
- **"Hindi ka man lang natatakot"** ni Eli (5) → *"Hindi ka man lang nag-hi"* ni Mia (10).
- **"Mamamatay sila sa ganda mo"** ni Jem (5).

## Tunog
- **1:** yabag at ugong ng ilaw lang. **2 hanggang 5:** lo-fi na gitara at ukulele, mga tunog ng kalsada.
- **6:** putol ang musika sa unang ulap. Mula rito, bawas nang bawas ang ingay ng siyudad.
- **8:** yabag ni Mia, at ang yabag na nahuhuli. Hininga. Kuliglig na biglang tumatahimik.
- **9e, ang paglingon:** halos walang tunog. Walang malakas na tunog na panggulat.
- **10:** isang mahinang piano sa ilalim ng boses ni Mama lang. Nawawala ito kapag si Mia ang nasa screen.
- **10r hanggang 10t:** tik-tak, malayong sirena, isang tibok, katahimikan.

## Pag-iingat
- Walang dugo, walang panggulat, walang eksena ng pagkamatay. Itim lang at isang tibok.
- Tahimik si Kamatayan at hindi siya masama. Hindi siya nagbabanta.
- Hindi bastos ang mga titig: walang sumisipol, walang humahabol.
- Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang. Kung mabilis o hindi regular ang tibok ng puso mo, magpatingin sa doktor at huwag ipagpaliban ang resulta."*

---

## A. YOUTUBE VERSION (16:9)
{table(Y, 0)}

---

## B. FB REELS VERSION (9:16)
Ang numero sa loob ng ( ) ay ang katumbas na shot sa YouTube version. Nagtatapos ito sa paglingon ni Mia.
{table(R, 1)}
""")
css = "body{margin:0;background:#12141a;font-family:Arial,sans-serif;color:#eee}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#ffb066}p{margin:4px 0 20px;color:#aab2c0;font-size:20px}.g{display:grid;gap:18px}.c{background:#1e222c;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#ffb066}.q{color:#7f8aa0;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#c9d0dc}.v{font-size:18px;line-height:1.3;color:#fff}.v b{color:#7fb4ff;font-size:14px;margin-right:6px}"
for name, T, D, cols, n, ttl in (('youtube', Y, A, 5, 25, 'YouTube version · 16:9'), ('reels', R, B, 8, 24, 'FB Reels version · 9:16')):
    M = [dict(img=os.path.abspath(f"{D}/{s['id']}.jpg"), n=(f'R{i:02d}' if name == 'reels' else num[s['id']]), t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=NM.get(s['sp'], s['sp'] or ''), v=plain(s['ln']), q=SEQ[s['seq']]) for i, s in enumerate(T['shots'], 1)]; tot = -(-len(M) // n)
    for p in range(tot):
        cards = ''.join(f"<div class=c><img src='file://{m['img']}'><div class=b><div class=t><span>{m['n']} <span class=q>{m['q']}</span></span><span>{m['t']} · {m['d']}s</span></div><div class=a>{m['a']}</div>" + (f"<div class=v><b>{m['sp']}</b>“{m['v']}”</div>" if m['v'] else '') + '</div></div>' for m in M[p * n:(p + 1) * n])
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>GLOW UP · short film</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
