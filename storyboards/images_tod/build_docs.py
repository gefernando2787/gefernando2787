# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW trailer documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tod.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ANG BABAE SA WINDOW 3', 2: 'ANG KAMAY', 3: '9:14', 4: 'LABING-ISANG KABAONG', 5: 'DALAWANG BESES NAMATAY', 6: 'ANG 7 NA MAY GUHIT', 7: 'MAY SUMUSUNOD', 8: 'BUKAS'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']
NM = {'INESV': 'INES (isip)', 'BOSES': 'BOSES SA TELEPONO'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {'1a': 'calling out, tired', '1c': 'flat', '1j': 'slow, uneasy', '1k': 'small, nervous', '2h': 'casual', '3f': 'exhaling, laughing and crying', '3g': 'soft, uneasy', '3k': 'flat, official', '4f': 'disbelieving, faster', '4i': 'urgent', '4j': 'barely breathing', '4k': 'urgent, afraid', '5b': 'gentle', '5c': 'shaken, low', '5d': 'hesitant, disturbed', '7c': 'urgent, shouting in a whisper', '7h': 'gentle, slow, distant', '8d': 'slow, frightened', '8e': 'whispering, calm'}
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); return f"[{V[s['sp']]}, {EMO.get(s['id'], b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-trailer_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-trailer_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-trailer.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · series trailer

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

Isang recording para sa dalawa: `time-of-death-tomorrow-trailer_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tod.js` (shots), `tod_sets.js` (munisipyo, apartment, tabi, sementeryo, talaan, taguan), `tod_cards.js` (inserts), `tod_cine.js` (camera). `AR=169|916 node tod.cjs <dir>`, tapos `python3 images_tod/build_docs.py <a> <b>` at `node images_tod/pages.cjs <a> <b>`.
Plot ng buong season (may spoiler): `time-of-death-tomorrow.md`.

## Hook, build-up, climax, twist
1. **Hook:** *"Ayon po kasi sa papel… patay na po kayo."* *"Kailan daw po 'ko namatay?"* *"Bukas."*
2. **Build-up:** lumipas ang 9:14, buhay si Celia. Kinaumagahan, sabi ng pulis, namatay siya nang 9:14.
3. **Mas malalim:** labing-isang kabaong, lahat walang laman, at may tumunog na cellphone sa huli.
4. **Climax:** *"May pumapatay… sa mga patay."* Kilala ni Ines ang sulat-kamay.
5. **Twist sa dulo:** bumalik tayo sa Window 3. Si Ines na ang nasa labas ng bintana, at sa kaniya na ang papel: *"Bukas."*

## Hindi ibinubunyag sa trailer
Kung sino ang sumulat, kung sino ang may sala, kung nasaan si Celia, at kung sino talaga si Ines. Huwag banggitin sa caption, thumbnail o comment. **Huwag ding ituro ang mga clue** (ang folder na "routine," ang bilin ni Tatay, ang litrato sa dingding).

## Tunog
- **Relo:** isang tik sa bawat salita ng pamagat. Bumabalik ito sa bawat 9:14, at tumitigil sa *"Bukas."*
- **Walang musika:** mula *"Kailan daw po 'ko namatay?"* hanggang *"Bukas,"* at sa ringtone sa sementeryo.
- **Tema:** isang mababang cello at piano na may tatlong nota. Mainit na bersyon sa alaala ni Tatay, malamig sa huli.
- **Bahagi 7:** papabilis na tambol na sabay sa mga putol ng eksena, tapos biglang tahimik sa Window 3.

## Pag-iingat
Walang bangkay o sugat na ipapakita. Sunog na kotse, singsing at mga bakanteng kabaong lang. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

---

## A. YOUTUBE VERSION (16:9)
{table(Y, 0)}

---

## B. FB REELS VERSION (9:16)
Ang numero sa loob ng ( ) ay ang katumbas na shot sa YouTube version.
{table(R, 1)}
""")
css = "body{margin:0;background:#101416;font-family:Arial,sans-serif;color:#eee}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#e85a4a}p{margin:4px 0 20px;color:#a8b4b2;font-size:20px}.g{display:grid;gap:18px}.c{background:#1b2224;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#e85a4a}.q{color:#7f928f;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#c4d0ce}.v{font-size:18px;line-height:1.3;color:#fff}.v b{color:#8fd8c8;font-size:14px;margin-right:6px}"
for name, T, D, cols, n, ttl in (('youtube', Y, A, 5, 20, 'YouTube version · 16:9'), ('reels', R, B, 9, 27, 'FB Reels version · 9:16')):
    M = [dict(img=os.path.abspath(f"{D}/{s['id']}.jpg"), n=(f'R{i:02d}' if name == 'reels' else num[s['id']]), t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=NM.get(s['sp'], s['sp'] or ''), v=plain(s['ln']), q=SEQ[s['seq']]) for i, s in enumerate(T['shots'], 1)]; tot = -(-len(M) // n)
    for p in range(tot):
        cards = ''.join(f"<div class=c><img src='file://{m['img']}'><div class=b><div class=t><span>{m['n']} <span class=q>{m['q']}</span></span><span>{m['t']} · {m['d']}s</span></div><div class=a>{m['a']}</div>" + (f"<div class=v><b>{m['sp']}</b>“{m['v']}”</div>" if m['v'] else '') + '</div></div>' for m in M[p * n:(p + 1) * n])
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Trailer</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
