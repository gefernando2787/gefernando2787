# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW Episode 5 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tep5.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'DEATH CERTIFICATE PO', 2: 'SA ILALIM', 3: 'ANG BANGKANG KINAMATAYAN KO', 4: 'ILANG BESES BA DAPAT MAMATAY', 5: 'ANG SARILI KONG PAPEL', 6: 'PA-PIRMA PO', 7: 'ANG HABA NG PILA', 8: 'NINE FOURTEEN', 9: 'ANG IKALABINTATLO', 10: 'LATE REGISTRATION', 11: 'MAY NAGHAHANAP NA', 12: 'KASUNOD NA PAHINA', 13: 'NEXT'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']; V['PULISV'] = V['PULIS']; V['LOLA'] = '72-year-old woman, sweet soft old voice'; V['BIYUDA'] = '78-year-old woman, warm slow old voice'; V['RITA'] = '42-year-old woman, bright playful voice'; V['MARA'] = '29-year-old woman, gentle shy voice'; V['NESTOR'] = '67-year-old man, dry warm old voice'; V['PILA2'] = '35-year-old man, hoarse quiet voice'; V['DIZONV'] = V['DIZON']; V['RITAV'] = V['RITA']; V['INAY'] = '57-year-old woman, rough tired motherly voice'; V['TATAY'] = V['PRESO'] = '61-year-old man, warm tired voice'
NM = {'PILA2': 'DANILO', 'PRESO': 'TATAY', 'DIZONV': 'DIZON (boses)', 'RITAV': 'RITA (alaala)', 'BIYUDA': 'GNG. VILLAREAL', 'BOSES': 'BOSES (telepono)', 'INESV': 'INES (isip)', 'PULISV': 'PULIS (telepono)'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {}; clean = lambda b: re.sub(r',?\s*(old woman|through the phone|through the door|into the phone|elderly)(?=,|$)', '', ' ' + b).strip(' ,')
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); v = V[s['sp']]; return f"[{v}, {clean(b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-ep5_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-ep5_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-ep5.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · Episode 5 · LATE REGISTRATION

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**May SPOILER ang file na ito.** Isang recording para sa dalawang bersyon: `time-of-death-tomorrow-ep5_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tep5.js` (shots), `tep5_sets.js` (bagong set: ilog, lumang sinehan, silid-dalawan), `tep5_cards.js` (inserts). `AR=169|916 node tep5.cjs <dir>`, tapos `python3 images_tod_ep5/build_docs.py <a> <b>` at `node images_tod_ep5/pages.cjs <a> <b>`.
Plot ng buong season: `time-of-death-tomorrow.md`.

## Buod
Huling episode. Nakatakas sina Ines at Teo sa bangkang "kinamatayan" ni Teo. Walang kaso ang mga patay, kaya gagawin ni Ines ang kabaligtaran ng lahat ng nangyari sa serye: **bubuhayin niya sila sa papel**, at si Dizon mismo ang papipirmahin niya. Gagawa rin siya ng sarili niyang death certificate bilang pain. Gumana ang plano. Pero sa dulo, may isa pang pekeng papel na hindi niya nakita: ang sa kanya.

## Hook, build-up, climax, twist
1. **Hook (0:00):** si Ines ang humihingi ng death certificate sa Window 3. *"Pangalan po ng namatay?" "Ines Robles." "Bukas."*
2. **Build-up:** takas sa ilalim ng imprenta, ang plano sa bangka, at ang tanong ni Nestor: *"Ilang beses ba dapat mamatay ang isang tao?" "Isang beses lang. Pero kailangan munang mabuhay."*
3. **Unang balik (6a):** umaarte lang pala si Jonas. Labindalawang papel ng pagbuhay ang napirmahan ni Dizon. *"Routine lang."*
4. **Climax (8):** hindi matiis ni Dizon ang isang maling numero, kaya itinama niya ito sa sarili niyang sulat. Umilaw ang projector. Nakaupo sa likod niya ang mga patay. *"Nestor Abad. Buhay."*
5. **Twist 1 (9):** ang lalaking naka-stripes ang ikalabintatlo. Patay rin siya sa papel. Isang tanong lang ang nagpabagsak kay Dizon: *"Ano'ng pangalan mo?"*
6. **Twist 2 (9k-10):** namatay sa edad na apat ang totoong Ines Robles. *"Ang una kong peke… ikaw."* Batang iniwan siya sa Window 3.
7. **Twist 3 (12):** nasa ilalim ng sarili niyang birth certificate ang sulat ng tunay niyang ina, at ang pangalan niya.
8. **Wakas (13):** ang unang linya ng serye, binaligtad. *"Ma'am… ayon sa papel, patay na po kayo." "Alam ko. … Late registration po."* Hindi ipapakita ang pangalan.

## Mga itinanim noon na magbabayad ngayon
| Galing | Ang nakita noon | Ang bayad |
|---|---|---|
| Ep 1 | *"Ma'am… ayon sa papel, patay na po kayo."* | Huling eksena (13f). |
| Ep 1 | *"Kung bukas ang nakasulat sa papel mo, sino'ng una mong tatawagan?"* | Ang haba ng pila (7h-7j). |
| Ep 1 | Kamay ni Tatay na umaalalay sa kamay ng bata | Baligtad na (5d). |
| Ep 1, 4 | *"Tingnan mo sa ilalim."* | Ang pintong kahoy (2f), ang sulat ng ina (12g). |
| Ep 3 | Tanong ni Nestor kung ilang beses dapat mamatay | Sinagot niya mismo (4h-4i). |
| Ep 3 | *"Ang ganda ko pa rin."* ni Rita | Ang lapida niya (11b). |
| Ep 4 | Pumipirma si Ines nang hindi alam kung para saan | Si Dizon naman ang napapirma (6f, 6j). |
| Ep 4 | Listahan ng presyo na sulat-kamay | Ang maling numero (8i). |
| Ep 4 | Litratong "Ines, 4" na hindi niya maalala | Hindi siya iyon (9k). |
| Ep 4 | *"Late registration"* sa bawat peke | Ganoon din ang sa kanya (7m). |

## Mga itinanim sa loob ng episode (HUWAG ituro ng camera, caption o comment)
| Shot | Ang nakikita | Ang totoo |
|---|---|---|
| 2j | *"Ah. Kaya pala."* | Nabasa na ni Dizon ang likod ng litrato. |
| 3o | *"May isa pa akong kailangang sabihin."* | Ang tungkol sa pinanggalingan niya. |
| 5e | *"Hindi ko 'to kinayang isulat noon."* | Hindi niya naisulat ang death certificate ng totoong Ines. |
| 6k | Nawala ang ngiti ni Jonas sa pag-abot ng sobre | Nabasa na niya ang "Late registration". |
| 10i | Papel na walang bata, batang walang papel | Sa kasunod na pahina rin ng mga porma siya isinulat ni Teo. |

## Logic
- **Bakit may kaso na ngayon:** tinatanggihan ng system ang biktimang patay na. Nang burahin ang maling "deceased" ni Rita, buhay siya noong gabing pinatay siya, kaya puwede nang isampa.
- **Bakit pumirma si Dizon:** nakapako ang mata niya sa papel ni Ines. Ang papel lang na iyon ang tiningnan niya. Labing-isang taon din niyang ginawa iyon kay Ines.
- **Bakit siya pumunta kahit alam niyang pain:** naroon sina Ines at Teo nang sabay, at naniniwala siyang walang makikinig sa mga patay.
- **Bakit niya itinama ang numero:** maayos siya sa lahat (tasa, kurbata, drawer). Ang sulat niya ang nagdugtong sa kanya sa listahan ng presyo.
- **Bakit sumunod si Danilo:** hawak ni Dizon ang pangalan niya. Hindi siya pinatawad ng kuwento: umamin siya sa nangyari kay Rita at sumuko.
- **Ano'ng nangyari kay Teo:** nagpakulong siya. May ginawa siyang mali kahit mabuti ang dahilan.
- **Bakit hindi mahanap si Pia:** hindi lahat ay nalulutas. Ang nagbago: may naghahanap na.
- **Bakit hindi nahalata ni Ines:** walang litrato niya bago mag-apat na taon. Nasunog daw.

## Tunog
- **Walang musika:** tatlong katok (7n), pag-upo ni Dizon, at mula sa *"Nine fourteen na, hija"* hanggang sa KLAK ng projector.
- **Tema ng hapunan:** babalik nang buo kapag isa-isa silang tumayo, at isang piano na lang sa bahagi 10.
- **Huling eksena:** bentilador at selyo ng munisipyo, gaya ng Episode 1.
- **Mga boses:** malinis, walang echo. Manipis na filter lang sa boses sa likod ng pinto (2b).

## Pag-iingat
Walang pananakit, sugat o bangkay na ipapakita. Anino lang ang ina sa alaala. Ang sunog at ang nangyari kay Rita ay sinasabi lang. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

---

## A. YOUTUBE VERSION (16:9)
{table(Y, 0)}

---

## B. FB REELS VERSION (9:16)
Parehong shots, parehong linya, parehong oras. Iba lang ang framing: tingnan ang `reels_page*.jpg`.
""")
css = "body{margin:0;background:#101416;font-family:Arial,sans-serif;color:#eee}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#e85a4a}p{margin:4px 0 20px;color:#a8b4b2;font-size:20px}.g{display:grid;gap:18px}.c{background:#1b2224;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#e85a4a}.q{color:#7f928f;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#c4d0ce}.v{font-size:18px;line-height:1.3;color:#fff}.v b{color:#8fd8c8;font-size:14px;margin-right:6px}"
for name, T, D, cols, n, ttl in (('youtube', Y, A, 5, 20, 'YouTube version · 16:9'), ('reels', R, B, 9, 27, 'FB Reels version · 9:16')):
    M = [dict(img=os.path.abspath(f"{D}/{s['id']}.jpg"), n=num[s['id']], t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=NM.get(s['sp'], s['sp'] or ''), v=plain(s['ln']), q=SEQ[s['seq']]) for i, s in enumerate(T['shots'], 1)]; tot = -(-len(M) // n)
    for p in range(tot):
        cards = ''.join(f"<div class=c><img src='file://{m['img']}'><div class=b><div class=t><span>{m['n']} <span class=q>{m['q']}</span></span><span>{m['t']} · {m['d']}s</span></div><div class=a>{m['a']}</div>" + (f"<div class=v><b>{m['sp']}</b>“{m['v']}”</div>" if m['v'] else '') + '</div></div>' for m in M[p * n:(p + 1) * n])
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Episode 5 · Late Registration</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
