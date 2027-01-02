# -*- coding: utf-8 -*-
"""Episode 2 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by 2d/ep2.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../../'
SEQ = {1: 'MOURNER NO. 7', 2: 'TATLONG MINUTO', 3: 'BAWAL ANG CELLPHONE', 4: 'SINO SI PAOLO?', 5: 'PANG-APATNAPU', 6: '12 MISSED CALLS', 7: 'ALIN DITO ANG AKIN', 8: 'WALA AKONG MARAMDAMAN', 9: 'PAGBABALIK', 10: 'NOT FOR SALE'}
# ElevenLabs lines carry no names: only age, kind of voice and emotion in the bracket
V = {'LORNA': '45-year-old woman, gentle voice', 'JIA': '19-year-old girl, bright young voice', 'VERA': '35-year-old woman, polished voice', 'REY': '34-year-old man, warm voice', 'LEDESMA': '60-year-old rich woman, elegant voice', 'BOYET': '40-year-old man, loud funny voice', 'DOKTOR': '55-year-old man, calm deep voice', 'LOLO': '75-year-old man, raspy grandfather voice'}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# one recording feeds both versions; parts stay under 4,500 characters and never cut a sequence unless it is too long
def parts(fmt):
    P, cur = [], []; prev = None
    for s in Y['shots']:
        if not s['ln']: continue
        t = fmt(s, prev); 
        if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in glob.glob(O + 'cry-for-me_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(parts(lambda s, _: f"[{V[s['sp']]}, {s['ln'][1:]}"), 1): open(f'{O}cry-for-me_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'cry-for-me.md', 'w').write(f"""# TERMS & CONDITIONS · Episode 2: CRY FOR ME

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Lahat ng linya sa Reels ay galing sa YouTube version. Script: `cry-for-me_dialogue_part*.txt` (edad, klase ng boses at emosyon ang nasa bracket).
**Engine:** `images_terms/2d/ep2.js` (shots), `ep2_cards.js` (inserts), bagong set `bahay` at `locker` sa `ep2_sets.js`. `AR=169|916 node ep2.cjs <dir>`, tapos `python3 images_terms/ep2/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Trabaho ni Lorna ang umiyak para sa mayayaman. Inililipat sa kaniya ang lungkot nila, tatlong minuto bawat isa, pang-tuition ng anak niyang si Jia. Nang si Jia na ang mawala, hindi niya mahanap ang sarili niyang luha sa ilalim ng apatnapung lungkot na hindi kaniya.

**Ang ibig sabihin:** ang lungkot ang patunay na nagmahal ka. Kapag ipinasa mo ito, sasama ang pagmamahal.

## Hook, build-up, climax, twist
1. **Hook:** humahagulgol si Lorna para sa "anak" niya. Tumigil siya na parang gripo. *"Pirma na lang po rito, ma'am."*
2. **Build-up:** ang biro ni Boyet, ang hapunan, *"Ma... sino si Paolo?"*, at ang pangako: isa na lang.
3. **Turn:** habang umiiyak siya para kay Alma, labindalawang beses tumawag si Jia.
4. **Twist 1:** sa sarili niyang anak, walang lumabas na luha.
5. **Twist 2:** bumalik si Rey. Kasama ng lungkot, kinuha rin ang pagmamahal niya kay Alma. Kaya walang kumukuha ng mga litrato.
6. **Climax:** isa-isa niyang isinauli ang tatlumpu't siyam. Ang natira, kay Jia. Unang luhang sarili niya.
7. **Ending:** *"Hindi po ito for sale."*

## Mga itinanim at binalikan
- **Litrato ni Paolo:** iniwan ng nanay (2) → isinauli (9).
- **Panyo ni Jia,** "para lang sa sarili mong luha" (4) → unang nabasa (9).
- **"Dapat 'yung pangit, 'yung may sipon"** (4) → tinupad niya (9).
- **"Caramelized 'yan, Ma!"** (4) → huling hapunan mag-isa (10). **Sibuyas:** inalis sa plato ni Jia (4) → nasa plato na sa dulo (10).
- **Eye drops** ni Boyet: biro (3) → hindi na biro (7). **Ang aso:** biro (3) → isinauli rin (9).
- **"Wala pa pong umaabot sa forty"** (2) → si Lorna ang una (5).
- **Paano nagsimula si Lorna** (3): janitress ang inaplayan niya; nahawa siya sa iyak ng hindi niya kilala. Patakaran: *"Huwag n'yong aalamin ang pangalan... para hindi n'yo sila maiuwi."* Iyon ang nilabag niya sa bawat eksena.
- **Lolo Ben** (3): nagkunwaring naibigay ang lungkot niya kay Coring. *"Akin 'to, e."* Bumalik ang linya sa twist (8), at siya ang nagpalakas ng loob ni Lorna (9). **Dalawang kape** (3, 9).
- **"Magkano ba ang isang araw mo?"** (4) → sobreng ISANG ARAW NI MAMA (7) → *"Bayad na 'tong araw na 'to, 'nak."* (10).
- **Pekeng iyak:** *"Masyadong maganda"* (4) → ang totoo, pangit at may sipon (9).
- **"Masakit ang ulo ko"** ni Jia (4, 5): dalawang beses, laging pabiro.

## Koneksyon sa series
- **Rey at Alma** (Episode 1): siya ang ika-apatnapu. Sinasagot nito kung pumindot siya sa dulo ng Episode 1. Naibalik ang lungkot niya, kaya makakakatok siya kay Aling Cion sa huling episode.
- **Grace** (Episode 3): ang babaeng may tablet sa likod ng lamay ni Alma. Huwag siyang ituro ng camera hanggang sa dulo.

## Tunog
- May mahinang tiktak ng metro tuwing umiiyak si Lorna sa trabaho. **Wala nang metro** sa totoong iyak niya.
- Walang musika sa: *"Bakit walang lumalabas?"*, *"Alam ko."*, at *"Masakit. Pero akin."*
- Maliit na himig na gitara ang mag-ina sa hapunan. Babalik ito sa umaga ng graduation.

## Pag-iingat
Mukha at salita lang ang nagdadala ng pagkawala ni Jia. Walang medikal na detalye, at litrato lang ang nasa lamay sa bahay. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."* at *"Kung mabigat ang pinagdadaanan mo, may makikinig: NCMH Crisis Hotline 1553."*

---

## A. YOUTUBE VERSION (16:9)
{table(Y, 0)}

---

## B. FB REELS VERSION (9:16)
Ang numero sa loob ng ( ) ay ang katumbas na shot sa YouTube version.
{table(R, 1)}
""")
css = "body{margin:0;background:#12141a;font-family:Arial,sans-serif;color:#eee}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#ffb066}p{margin:4px 0 20px;color:#aab2c0;font-size:20px}.g{display:grid;gap:18px}.c{background:#1e222c;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#ffb066}.q{color:#7f8aa0;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#c9d0dc}.v{font-size:18px;line-height:1.3;color:#fff}.v b{color:#7fb4ff;font-size:14px;margin-right:6px}"
for name, T, D, cols, n, ttl in (('youtube', Y, A, 5, 25, 'YouTube version · 16:9'), ('reels', R, B, 8, 24, 'FB Reels version · 9:16')):
    M = [dict(img=os.path.abspath(f"{D}/{s['id']}.jpg"), n=(f'R{i:02d}' if name == 'reels' else num[s['id']]), t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=s['sp'] or '', v=plain(s['ln']), q=SEQ[s['seq']]) for i, s in enumerate(T['shots'], 1)]; tot = -(-len(M) // n)
    for p in range(tot):
        cards = ''.join(f"<div class=c><img src='file://{m['img']}'><div class=b><div class=t><span>{m['n']} <span class=q>{m['q']}</span></span><span>{m['t']} · {m['d']}s</span></div><div class=a>{m['a']}</div>" + (f"<div class=v><b>{m['sp']}</b>“{m['v']}”</div>" if m['v'] else '') + '</div></div>' for m in M[p * n:(p + 1) * n])
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TERMS & CONDITIONS · Episode 2: CRY FOR ME</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
