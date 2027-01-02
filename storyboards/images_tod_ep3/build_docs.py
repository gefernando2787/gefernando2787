# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW Episode 3 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tep3.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ANG HULING TAWAG NI RITA', 2: 'TAKBO', 3: 'ANG VAN NG TINAPAY', 4: 'ANG PANADERYA', 5: 'HAPUNAN NG MGA PATAY', 6: 'PAANO MAWALA', 7: 'MAY NAKARINIG', 8: 'WALANG BANGKAY', 9: 'ANG MANGKOK NI RITA', 10: 'ANG KUMAKATOK'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']; V['PULISV'] = V['PULIS']; V['LOLA'] = '72-year-old woman, sweet soft old voice'; V['BIYUDA'] = '78-year-old woman, warm slow old voice'; V['RITA'] = '42-year-old woman, bright playful voice'; V['MARA'] = '29-year-old woman, gentle shy voice'; V['NESTOR'] = '67-year-old man, dry warm old voice'
NM = {'BIYUDA': 'GNG. VILLAREAL', 'BOSES': 'BOSES (telepono)', 'INESV': 'INES (isip)', 'PULISV': 'PULIS (telepono)'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {}; clean = lambda b: re.sub(r',?\s*(old woman|through the phone|through the door|into the phone|elderly)(?=,|$)', '', ' ' + b).strip(' ,')
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); return f"[{V[s['sp']]}, {clean(b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-ep3_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-ep3_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-ep3.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · Episode 3 · NAGTATAGO ANG MGA PATAY

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**May SPOILER ang file na ito.** Isang recording para sa dalawang bersyon: `time-of-death-tomorrow-ep3_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tep3.js` (shots), `tep3_sets.js` (bagong set: loob ng van, panaderya, silid sa likod ng pugon, kuwarto ni Rita), `tep3_cards.js` (inserts). `AR=169|916 node tep3.cjs <dir>`, tapos `python3 images_tod_ep3/build_docs.py <a> <b>` at `node images_tod_ep3/pages.cjs <a> <b>`.
Plot ng buong season: `time-of-death-tomorrow.md`.

## Buod
Mula 9:16 ng gabi hanggang 9:14 ng kasunod na gabi. Iniligtas si Ines ng isang van ng tinapay. Sa likod ng pugon ng isang panaderya, naghahapunan ang mga taong matagal nang patay sa papel. Isa na lang ang hinihintay: si Rita. Habang kausap nila ito sa telepono, may kumatok. Kinaumagahan, natagpuan siyang patay, at walang puwedeng humawak ng kaso. Nalaman ni Ines na galing sa opisina niya ang papel na nagturo sa kinaroroonan ni Rita.

## Hook, build-up, climax, twist
1. **Hook (0:00):** si Rita, nagbibiro na dalawang taon na siyang patay. Tatlong katok. *"May tinapay raw."* Putol.
2. **Build-up:** takbuhan sa sementeryo, piring sa mata, panaderya, buhay si Celia, at ang mesa ng mga patay. Nakilala ni Mara ang plato ng nanay niya.
3. **Twist 1:** *"Binasa mo… nang malakas? Lahat ng pangalan?"* Naabutan ng kuwento ang hook: ang parehong katok, pero alam na natin ang ibig sabihin.
4. **Climax:** patay na si Rita, at pareho ang nakasulat sa papel ng dalawang taon na at sa report ngayong umaga. *"May pumapatay… sa mga patay."*
5. **Twist 2:** ang papel sa supot ay may selyo ng Civil Registry. Galing sa opisina ni Ines.
6. **Suspense:** may kumatok sa panaderya habang madilim at walang humihinga.
7. **Cliffhanger:** nasa pinto ni Ines si Dizon, nakangiti. Sa likod niya, ang lalaking naka-stripes. Gumagalaw ang kandado.

## Mga itinanim (HUWAG ituro ng camera, caption o comment)
| Saan | Ang nakikita | Ang totoo |
|---|---|---|
| 3 | *"Sa kinakausap mo… wala."* | Matagal nang may hinala si Lola sa opisina. |
| 5 | Mga bagong pangalan sa dingding: Anna, Marco, Nena, Cora | "Cora" ang pangalang nakita sa supot sa bahagi 8. |
| 6 | *"Mula pa no'ng maliit ka."* | Si Teo ang gumagawa ng mga papel (Ep 4). |
| 8 | *"May harina ka sa balikat."* | Nalaman ni Dizon na galing si Ines sa panaderya. Kinahapunan, may kumatok doon. |
| 8 | *"Paano mo nalaman?"* Hindi nagulat si Dizon | Alam na niyang peke ang mga papel (Ep 4). |
| 10 | Tatlong bakanteng pahina sa album | Hindi siya ang orihinal na Ines Robles (Ep 5). |
| 10 | *"Tungkol kay Celia"* | Hindi sinabi ni Ines kahit kanino na hinahanap pa niya si Celia. |

## Logic
- **Sino ang kumuha ng mga litrato sa Ep 2:** ang grupo. Ang lalaking naka-stripes ay hindi sa kanila.
- **Saan napunta ang mga bangkay:** may sariling libingan ang mga walang pangalan. Kaya bakante ang mga kabaong sa Hanay F.
- **Bakit binuksan ni Rita ang pinto:** tinapay ang senyas ng grupo. Alam iyon ng kumatok.
- **Bakit hindi si Nestor ang nauna:** nasa unang linya siya ng listahan at kinatok siya ng alas-onse, pero nasa hapunan siya dahil dumating si Ines.
- **Bakit walang kaso:** hindi tinatanggap ng system ang biktimang patay na sa record.
- **Bakit hindi pa itinuturo ni Ines si Dizon:** limang tao ang nasa opisina, at siya ang pinakamahirap paghinalaan.
- **Nakaligtas si Ka Isko:** umabot siya sa kapilya at ikinandado ang gate.

## Tunog
- **Walang musika:** sa bawat tatlong katok, sa pagbasa ng pangalan ni Rita, at habang nasa labas ng panaderya ang mga paa.
- **Tema ng hapunan:** ang apat na nota, mainit at mabagal, unang beses na hindi nakakatakot.
- **Mga boses:** malinis, walang echo. Manipis na filter lang para sa telepono at pinto.

## Pag-iingat
Walang bangkay, pagkahulog, sugat o pananakit na ipapakita: bakanteng kuwarto at gumagalaw na kurtina lang. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."* May banggit ng pananakit sa asawa (bahagi 6): maglagay ng hotline, at **tiyakin muna ang numero** bago i-post.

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Episode 3 · Nagtatago ang mga Patay</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
