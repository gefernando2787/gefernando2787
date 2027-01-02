# -*- coding: utf-8 -*-
"""THE LAST TO KNOW documents. python3 build_docs.py <16:9 frames dir> (made by 2d/film.cjs): storyboard, ElevenLabs parts, page layouts."""
import json, re, os, sys
A = sys.argv[1]; Y = json.load(open(A + '/timeline.json')); H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'GISING NA SIYA', 2: 'ANG TEAM', 3: 'ANG ERASER', 4: 'SINO ANG MAY ALAM?', 5: 'ANG PLANO', 6: 'ANG PAGTAKAS', 7: 'ANG HULING PINTO', 8: '6:06', 9: 'GISING NA SIYA (ULIT)', 10: 'TUMINGIN LANG AKO'}
V = {'ELIAS': ('ELIAS (LALAKI, 34)', 'man, 34, warm and tired'), 'MIRA': ('MIRA (BABAE, 24)', 'young woman, 24, quiet and dry'), 'DODONG': ('DODONG (LALAKI, 45)', 'big gentle man, 45, deep voice'), 'CHAYONG': ('LOLA CHAYONG (BABAE, 70)', 'elderly woman, 70'), 'TIN': ('TIN (BINATA, 19)', 'teenage boy, 19'), 'PAZ': ('PAZ (BABAE, 38)', 'kind nurse, woman, 38'), 'REYES': ('DR. REYES (LALAKI, 52)', 'calm older man, 52'), 'CALOY': ('MANG CALOY (LALAKI, 55)', 'older man, 55, sleepy guard'), 'OBET': ('OBET (LALAKI, 40)', 'cheerful man, 40'), 'ANA': ('ANA (BABAE, 32)', 'happy woman, 32'), 'LUNA': ('LUNA (BATANG BABAE, 7)', 'little girl, 7'), 'BATA': ('BATA (BATANG LALAKI, 8)', 'little boy, 8')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); N = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
def parts(fmt):
    P, cur, prev = [], [], None
    for s in Y['shots']:
        if not s['ln']: continue
        t = fmt(s, prev)
        if sum(len(x) + 2 for x in cur) + len(t) > 4490: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in os.listdir(O):
    if re.match(r'the-last-to-know_(dialogue|narration)_part\d+\.txt$', f): os.remove(O + f)
for kind, fmt in (('dialogue', lambda s, p: f"{V[s['sp']][0]}: {s['ln']}"), ('narration', lambda s, p: s['ln'] if s['sp'] == p else f"[{V[s['sp']][1]}] {s['ln']}")):
    for i, p in enumerate(parts(fmt), 1): open(f'{O}the-last-to-know_{kind}_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(kind, i, sum(len(x) + 2 for x in p), 'chars')
out, cur = [], None
for s in Y['shots']:
    if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
    out.append(f"| **{N[s['id']]}** | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']}" + (f"<br>🔎 *{s['clue']}*" if s['clue'] else '') + ' | ' + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
clues = '\n'.join(f"- **{N[s['id']]}** ({tc(s['start'])}): {s['clue']}" for s in Y['shots'] if s['clue'] and s['seq'] < 7)
open(O + 'the-last-to-know.md', 'w').write(f"""# THE LAST TO KNOW

**Haba:** {tc(Y['total'] + 8)} kasama ang 8 s end screen · **{len(Y['shots'])} shots** · 16:9 at 9:16 · Taglish
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**
Boses: `the-last-to-know_dialogue_part*.txt` (iba-ibang boses) o `the-last-to-know_narration_part*.txt` (iisang boses).
Engine: `images_lastknow/2d/film.js` (shots), `locations.js`, `cards.js`, `action.js` (ang laban), `cast.js`. `AR=169|916 WORKERS=3 node film.cjs <dir> [ids]`, tapos `python3 images_lastknow/build_docs.py <dir>`.

## Ang ideya
Naniniwala si Elias na nakikita niya ang mangyayari, at na may kapangyarihan din ang apat niyang kasama. Nasa recovery center pala sila. Siya na lang ang hindi nakakaalam. Ang vision niya ay hindi hinaharap kundi alaala, at ang mga "powers" ng iba ay laro na sinakyan nila para kumain siya.

## Bakit sila nagpanggap
1. **Sinabi na nila, tatlong beses** ({N['8l2']}–{N['8l4']}). Kinabukasan, limot na niya at hinahanap na naman niya si Luna. Bawat pagsasabi, unang araw ulit ng pagkawala. Sa pangatlo, siyam na araw siyang hindi kumain.
2. **Hindi sila ang nag-imbento ng powers** ({N['8j2']}, {N['8L1']}). Isip ni Elias ang gumawa: ang power niyang makakita bago mangyari ang mismong kulang niya noong gabing iyon. Nang umagang tinawag niya silang team, humingi siya ng kanin. Kaya walang kumontra.
3. **Kailangan din nila ang kuwento** ({N['8B2']}, {N['8B3']}). Sakit ang nakikita ng iba sa kanila; lakas ang nakita ni Elias. Nagtago rin sila roon.
4. **May kapalit** ({N['8B4']}). Bawat gumaling at umuwi, "nabura" sa paningin niya.
5. **Bakit ngayon** ({N['8B6']}, {N['8B7']}). Tatlong araw na siyang walang gamot at gusto na niyang lumabas. Binuksan nila ang pinto, at siya ang naglakad. Ang bilin ng doktor: hintaying siya mismo ang magtanong ({N['4c']}). *"Nasaan ako?"* ({N['7o']}) ang tanong na iyon.

## Ang laban ({N['4X1']}–{N['4X25']}) at ang totoo ({N['9X1']}–{N['9X13']})
Parehong kuha at parehong puwesto ang bawat pares sa `action.js`: `(0)` ang nakita ni Elias, `(1)` ang totoo.

| Ang nakita ni Elias | Ang totoo |
|---|---|
| Napunit ang kisame, lumipat sila sa KABILA ({N['4X3']}) | Bagyo at brownout |
| Mga Burador ({N['4X5']}) | Mga kumot mula sa labada, nilipad ng hangin ({N['9X3']}) |
| Dalawang mata ng WALANG MUKHA ({N['4X10']}) | Emergency light. Umilaw nang mawala ang kuryente ({N['9X4']}) |
| Magkakapit silang lumaban ({N['4X18']}) | Niyakap nila si Elias hanggang tumigil ang ulan ({N['9X5']}) |
| Hinugot ni Mira ang puso ng halimaw ({N['4X20']}) | Binunot niya ang saksakan ({N['9X6']}) |
| Ang batang nailigtas ({N['4X24']}) | Unan na nakabalot sa kapa ni Luna ({N['9X8']}) |
| "Tin! Kaliwa!" ({N['4X12']}, {N['4X13']}) | TOTOO. Bumabagsak ang shelf at si Elias lang ang nakakita ({N['9X11']}) |

Dalawang ilaw, bibig na parang makina at 6:06: ang halimaw ay ang gabing hindi niya kayang tingnan. Kaya siya natigilan sa harap nito ({N['4X17']}). Ang "Marunong ka lang tumingin" ({N['9X13']}) ang naghahanda sa huling linya ng pelikula.

## Ang cast
| Tauhan | Ang akala ni Elias | Ang totoo |
|---|---|---|
| **Mira**, 24 | Invisible | Tahimik lang. Si Elias ang unang nakapansin sa kaniya |
| **Dodong**, 45 | Hindi nasasaktan | Laging "okay lang ako" |
| **Lola Chayong**, 70 | Nakakausap ang patay | Nami-miss ang asawa niyang si Ambo |
| **Tin**, 19 | Nababasa ang isip | Kabisado ang sinasabi ni Elias tuwing umaga |
| **Dr. Reyes**, 52 | Ang Eraser | Doktor. Ang mga "nabura" ay gumaling at nakauwi |
| **Paz**, 38 | Handler | Nurse |

## Direksiyon
- **Unang kalahati:** ang nakikita ni Elias. Malamig na asul, mababang ilaw, radar at Mission Board.
- **Pagkatapos ng huling pinto:** ang PAREHONG mga kuwarto, may araw na. `VAR.real` ang switch sa `locations.js`.
- **Ugong:** mahina sa buong unang kalahati. Mawawala sa pagbukas ng pinto (shot {N['7d']}). Babalik lang sa masamang gabi ({N['9R1']}) at sa kalsada ({N['10c']}).
- **Ang laban:** ang tanging bahaging lila at may musikang pang-aksyon. Putol ang lahat ng tunog sa PUTI ({N['4X21']}), tapos ambon na lang.
- **Walang musika:** "Kumakain ka" ({N['7z']}), "Nangyari na" ({N['8h']}), at "'Yung baso" ({N['9c']}).
- **Damit:** pare-parehong pantalon, tsinelas at wristband ang lima mula sa simula. Sariling damit na ang mga nakauwi. Nawawala ang hood ni Mira ({N['7r']}) at ang headphones ni Tin ({N['7v']}).

## Mga nakatagong clue (bago ang reveal)
{clues}

## Pag-iingat
Hindi nakakatakot o katawa-tawa ang mga pasyente, at hindi kontrabida ang doktor. Walang ipinapakitang aksidente: puting ilaw lang. Lumalala si Elias nang itigil niya ang gamot, at gumaling siya sa tulong ng iba.
Sa description: *"Kung mabigat ang pinagdaraanan mo, tumawag sa NCMH Crisis Hotline: 1553, 0919-057-1553, o 0917-899-8727. Libre ang 1553 at bukas 24/7."* at *"Ang kuwentong ito ay kathang-isip lamang."* I-check muli ang mga numero bago i-post.

---
{chr(10).join(out)}
""")
css = "body{margin:0;background:#12141a;font-family:Arial,sans-serif;color:#eee}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#8fd8ff}p{margin:4px 0 20px;color:#aab2c0;font-size:20px}.g{display:grid;gap:18px;grid-template-columns:repeat(5,1fr)}.c{background:#1e222c;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#8fd8ff}.q{color:#7f8aa0;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#c9d0dc}.v{font-size:18px;line-height:1.3;color:#fff}.v b{color:#ffb35c;font-size:14px;margin-right:6px}.k{font-size:15px;color:#ffd97a;margin-top:6px}"
S = Y['shots']; n = 25; tot = -(-len(S) // n)
for p in range(tot):
    cards = ''.join(f"<div class=c><img src='file://{os.path.abspath(A)}/{s['id']}.jpg'><div class=b><div class=t><span>{N[s['id']]} <span class=q>{SEQ[s['seq']]}</span></span><span>{tc(s['start'])} · {s['dur']:.1f}s</span></div><div class=a>{s['act']}</div>" + (f"<div class=v><b>{s['sp']}</b>“{plain(s['ln'])}”</div>" if s['ln'] else '') + (f"<div class=k>Clue: {s['clue']}</div>" if s['clue'] else '') + '</div></div>' for s in S[p * n:(p + 1) * n])
    open(f'{A}/the-last-to-know_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}</style><div class=s><h1>THE LAST TO KNOW</h1><p>Storyboard · Page {p + 1} / {tot} · {tc(Y['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print(tc(Y['total'] + 8), len(S), 'shots', sum(len(plain(s['ln']).split()) for s in S), 'words', [f"{k} {tc(next(s['start'] for s in S if s['seq'] == k))}" for k in SEQ])
