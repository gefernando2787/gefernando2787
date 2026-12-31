# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW Episode 1 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tod.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ISANG MINUTO', 2: 'ANG BABAE SA WINDOW 3', 3: 'HINDI NAGSISINUNGALING ANG KAMAY', 4: 'NGAYON NA ANG BUKAS', 5: 'DALAWANG TASA', 6: 'TATLONG KATOK', 7: '9:14', 8: 'MAINIT PA ANG KAPE', 9: 'NAMATAY KAGABI', 10: 'WALANG NAKAKITA', 11: 'TESTIGO'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']; V['PULISV'] = V['PULIS']; V['LOLA'] = '72-year-old woman, sweet soft old voice'
NM = {'INESV': 'INES (isip)', 'PULISV': 'PULIS (telepono)'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {}; clean = lambda b: re.sub(r'^(old woman|man on the phone),\s*', '', b)
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); return f"[{V[s['sp']]}, {clean(b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-ep1_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-ep1_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-ep1.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · Episode 1 · ANG BABAE SA WINDOW 3

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**May SPOILER ang file na ito.** Isang recording para sa dalawang bersyon: `time-of-death-tomorrow-ep1_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tep1.js` (shots), `tod_sets.js` at `tep1_sets.js` (mga set; bago ang kalye), `tod_cards.js` at `tep1_cards.js` (inserts), `tep1_cine.js` (camera). `AR=169|916 node tep1.cjs <dir>`, tapos `python3 images_tod_ep1/build_docs.py <a> <b>` at `node images_tod_ep1/pages.cjs <a> <b>`.
Plot ng buong season: `time-of-death-tomorrow.md`.

## Hook, build-up, climax, twist
1. **Hook (0:00):** *"Isang minuto na lang… patay na siya."* Dalawang babae, isang orasan. 9:14, namatay ang ilaw, pamagat. Hindi sinasagot kung ano ang nangyari hanggang sa bahagi 7.
2. **Build-up:** *"Bukas."* Tatak ng sariling bintana ni Ines. Yabag sa ulan. Tatlong katok. Mga bakas na papalapit pero walang paalis.
3. **Climax:** 9:14, dilim, at *"Buhay pa 'ko."* Tapos: *"Bukas pa rin… ang nakasulat."*
4. **Twist 1:** mainit pa ang kape niya nang tumawag ang pulis. Namatay raw siya kagabi, 9:14.
5. **Twist 2:** nawala ang lahat ng patunay. *"…may Celia ba talaga?"*
6. **Twist 3 (cliffhanger):** pirma ni Ines ang nasa WITNESS. Hindi lang sa isa. Sa labindalawa.

## Mga itinanim (HUWAG ituro ng camera, caption o comment)
| Saan | Ang nakikita | Ang totoo |
|---|---|---|
| 2 at 10 | Matandang araw-araw sa pila, *"Bukas na lang"* | Kasama siya ng grupo. Siya ang nagbabantay at ang gumamit ng tatak noong 12:14. Siya rin ang nagtanggal ng form. |
| 3 | *"Peke po."* May isinulat si Dizon sa notebook. | Bawat papel na sinabi ni Ines na peke ay isang taong buhay pa. Ibinebenta ni Dizon ang pangalan (Ep 4). |
| 3 at 10 | *"Saan ba siya nakatira?"* at *"Sabihin mo sa 'kin kung nasaan."* | Hinahanap ni Dizon si Celia. |
| 3 | "Kaliwete, nagmamadali." | Kaliwang kamay ang ginamit ni Teo para hindi siya makilala ng anak. |
| 5 | Tatlong tanong ni Celia tungkol kay Tatay, *"Papel lang ang dumating."* | Alam ni Celia na buhay si Teo. |
| 5 | Birthday card: may guhit ang 7 | Ang palatandaan ng Episode 4. |
| 5 | *"Nasunog daw"* ang mga baby picture | Hindi siya ang totoong Ines Robles (Ep 5). |
| 5 at 8 | Dalawang susi, tapos isa | Kinuha ni Celia ang EXTRA at ini-lock ang pinto mula sa labas. |
| 5 | Aninong dumaan sa labas ng bintana, sa hagdang pang-sunog | Kasamahan ni Teo, tinitingnan kung ligtas silang dalawa. |
| 5 at 8 | Isang ring sa telepono ni Celia, 8:49. Kinaumagahan, wala na ang telepono sa mesa. | Senyas ng grupo na malapit na sila. Dinala niya ang telepono. |
| 6 | Tatlong katok; sa orasan tumingin si Celia | Senyas ng grupo na handa na ang lahat. |
| 7 | Pagbalik ng ilaw, wala na ang singsing sa daliri | Hinubad niya ito sa dilim at itinago. Iniabot niya sa grupo nang hatinggabi. |
| 7 | *"Tama po kayo. Mabait siya."* | Kausap niya si Teo sa isip, sa harap ng litrato. |

## Logic
- **Kaninong bangkay:** unclaimed na bangkay mula sa punerarya. Inilagay ang singsing pagkatapos ng 9:14, at sinadyang itigil sa 9:14 ang relo ng kotse.
- **Bakit may bakas papalapit pero walang paalis:** naglakad paatras sa sariling bakas ang kumatok.
- **Ang litrato:** binura ni Celia habang tulog si Ines. Kinuha rin niya ang papel.
- **Ang pirma:** idinagdag ni Teo pagkatapos. Siya ang nagturo kay Ines na sumulat, kaya kaya niyang gayahin ito.
- **Bakit hindi sila tumawag ng pulis:** sinubukan nila. Walang signal dahil sa bagyo.

## Tunog
- **Relo:** iisang tik mula umpisa. Tumitigil ito tuwing may nagsasabi ng *"Bukas."*
- **Walang musika:** sa *"Bukas,"* sa dilim ng 9:14, at sa *"Sino, hija? Ikaw lang ang nakita ko."*
- **Tema:** ang apat na nota ng trailer. Mainit na piano sa bahagi 5, putol sa bahagi 7, buong strings sa bahagi 11.

## Pag-iingat
Walang bangkay o sugat na ipapakita. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Episode 1 · Ang Babae sa Window 3</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
