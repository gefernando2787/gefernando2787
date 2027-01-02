# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW Episode 4 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tep4.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ANG KANDADO', 2: 'ANG KAPILYA', 3: 'IISANG KAMAY', 4: 'ROUTINE LANG', 5: 'MUNISIPYO SA GABI', 6: 'ANG DRAWER', 7: 'PARA SA \'YO RIN \'TO', 8: 'TINGNAN MO SA ILALIM', 9: 'LIMANG KANDADO', 10: 'NUMERO LABIMPITO'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']; V['PULISV'] = V['PULIS']; V['LOLA'] = '72-year-old woman, sweet soft old voice'; V['BIYUDA'] = '78-year-old woman, warm slow old voice'; V['RITA'] = '42-year-old woman, bright playful voice'; V['MARA'] = '29-year-old woman, gentle shy voice'; V['NESTOR'] = '67-year-old man, dry warm old voice'; V['INAY'] = '57-year-old woman, rough tired motherly voice'
NM = {'BIYUDA': 'GNG. VILLAREAL', 'BOSES': 'BOSES (telepono)', 'INESV': 'INES (isip)', 'PULISV': 'PULIS (telepono)'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {}; clean = lambda b: re.sub(r',?\s*(old woman|through the phone|through the door|into the phone|elderly)(?=,|$)', '', ' ' + b).strip(' ,')
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); v = '61-year-old man, warm tired voice' if s['sp'] == 'TATAY' and s['seq'] == 10 else V[s['sp']]; return f"[{v}, {clean(b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-ep4_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-ep4_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-ep4.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · Episode 4 · ANG 7 NA MAY GUHIT

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**May SPOILER ang file na ito.** Isang recording para sa dalawang bersyon: `time-of-death-tomorrow-ep4_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tep4.js` (shots), `tep4_sets.js` (bagong set: kapilya, opisina ni Dizon, imprenta), `tep4_cards.js` (inserts). `AR=169|916 node tep4.cjs <dir>`, tapos `python3 images_tod_ep4/build_docs.py <a> <b>` at `node images_tod_ep4/pages.cjs <a> <b>`.
Plot ng buong season: `time-of-death-tomorrow.md`.

## Buod
Mula 9:14 ng gabi hanggang 2:45 ng madaling-araw. Nakatago si Ines sa aparador habang iniinom ni Dizon ang kape niya. Sa kapilya, natuklasan niyang iisang tao ang sumulat ng lahat ng pekeng papel, at kilala niya ang kamay. Sa opisina ni Dizon, natuklasan niya ang mas masakit: sa bawat papel na tinatakan niya ng PEKE, may isang taong natagpuan. May iniwang address ang ama niya. Pagdating niya roon, basa pa ang tinta.

## Hook, build-up, climax, twist
1. **Hook (0:00):** nasa loob ng bahay si Dizon, at isang pinto lang ng aparador ang pagitan nila. *"Kailangan pa natin ang mata niya."*
2. **Build-up:** labindalawang papel, iisang kamay, at ang 7 na may guhit. Kilala niya ang sumulat, pero sinabi lang niyang patay na ito.
3. **Twist 1:** si Ines mismo ang nagtuturo sa mga nagtatago. *"Ako ang nagsabing peke siya."*
4. **Suspense:** pagpasok sa opisina, ang susi sa likod ng kurbata, ang limang folder, at ang una niyang kasinungalingan sa papel.
5. **Climax:** ang harapan nila ni Dizon. Ang kasinungalingan niya ang nagpatunay kung nasaan si Mara. *"Patay na ang tatay ko." "'Yan din ang nakasulat sa papel."*
6. **Hinga:** binuksan ni Inay ang limang kandado. *"Kumain ka na ba?"*
7. **Twist 2:** buhay si Teo. Labindalawang minuto pa lang ang tinta.
8. **Cliffhanger:** sinundan siya. *"Isang papel lang… ang hinayaan niyang makuha ko."* Tatlong katok. Itim.

## Mga itinanim (HUWAG ituro ng camera, caption o comment)
| Saan | Ang nakikita | Ang totoo |
|---|---|---|
| 1 | *"Kailangan pa natin ang mata niya."* | Siya ang ginagamit ni Dizon para mahanap ang mga peke (bahagi 7). |
| 3 | Hindi kay Ines tumingin si Lola kundi sa kandila | Alam niyang buhay si Teo. |
| 4, 6 | *"Late registration"* sa bawat birth certificate | Ganito rin ang papel ni Ines (Ep 5). |
| 7 | Nakita ni Dizon ang papel sa manggas at hindi niya kinuha | Gusto niyang sundan ito papunta kay Teo. |
| 7 | Umatras ng isang hakbang ang pulis | Simula ito ng pagkampi niya (Ep 5). |
| 10 | Litratong "Ines, 4" na hindi niya maalala | Hindi siya ang batang nasa litrato (Ep 5). |
| 10 | *"Ikaw lang ang umiyak nang totoo."* | Nasa libing si Teo. |

## Logic
- **Bakit hindi binuksan ni Dizon ang aparador:** alam niyang naroon siya. Mas kailangan niya si Ines na malaya at naghahanap.
- **Bakit walang kaso:** hindi tinatanggap ng system ang biktimang patay na sa record.
- **Paano nalaman ni Dizon ang mga bagong pangalan:** kailangan ng bagong papel ng mga nagtatago. Kapag sinabi ni Ines na peke, alam na niyang kay Teo galing.
- **Bakit mali ang TUNAY:** hindi pa siya nagkakamali kahit minsan. Kaya nang magkamali siya, halatang may pinoprotektahan siya.
- **Bakit nadulas si Dizon:** "Cora" ang sinabi niya, pero "Rita" ang nasa report ng pulis. Bagong pangalan iyon na dapat ay hindi niya alam.
- **Bakit mali ang petsa sa papel ni Celia (Ep 1):** sinadya iyon ni Teo para mapansin ni Ines at tingnan niya ang ilalim.
- **Bakit inuna si Inay:** binanggit ni Dizon ang limang kandado niya.

## Tunog
- **Walang musika:** sa loob ng aparador, sa bawat tatlong katok, at mula sa *"Sino'ng kasama mo?"*
- **Tema ng hapunan:** babalik nang mahina kapag nagkita sina Inay at Mara.
- **Mga boses:** malinis, walang echo. Manipis na filter lang para sa telepono at pinto.

## Pag-iingat
Walang pananakit, sugat o bangkay na ipapakita. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Episode 4 · Ang 7 na may Guhit</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
