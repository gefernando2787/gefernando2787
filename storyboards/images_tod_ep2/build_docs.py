# -*- coding: utf-8 -*-
"""TIME OF DEATH: TOMORROW Episode 2 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by images_terms/2d/tep2.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ANG TUMUTUNOG', 2: 'LABINDALAWANG PAPEL', 3: 'ANG DOKTOR', 4: 'LIMANG KANDADO', 5: 'HANAY F', 6: 'HINDI KO SINABI SA KANIYA', 7: 'DALAWANG YABAG', 8: 'LABING-ISA', 9: 'ANG TAWAG'}
V = {'INES': '34-year-old woman, low steady voice', 'CELIA': '28-year-old woman, soft friendly voice', 'DIZON': '58-year-old man, kind deep voice', 'ISKO': '64-year-old man, rough old voice', 'PULIS': '40-year-old man, plain tired voice', 'TATAY': '38-year-old man, warm gentle voice', 'BOSES': '28-year-old woman, whispering voice', 'KLERK': '24-year-old man, light flat voice'}; V['INESV'] = V['INES']; V['PULISV'] = V['PULIS']; V['LOLA'] = '72-year-old woman, sweet soft old voice'; V['BIYUDA'] = '78-year-old woman, warm slow old voice'; V['INAY'] = '60-year-old woman, tired hoarse voice'
NM = {'BIYUDA': 'GNG. VILLAREAL', 'BOSES': 'BOSES (telepono)', 'INESV': 'INES (isip)', 'PULISV': 'PULIS (telepono)'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:02d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion
EMO = {}; clean = lambda b: re.sub(r'^(old woman|woman|man on the phone),\s*', '', b)
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); return f"[{V[s['sp']]}, {clean(b)}] {t}"
P, cur = [], []
for s in Y['shots']:
    if not s['ln']: continue
    t = voice(s)
    if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []
    cur.append(t)
P.append(cur)
for f in glob.glob(O + 'time-of-death-tomorrow-ep2_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(P, 1): open(f'{O}time-of-death-tomorrow-ep2_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, c = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != c: c = s['seq']; out.append(f"\n### {c} · {SEQ[c]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**<br>({num[s['id']]})" if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'time-of-death-tomorrow-ep2.md', 'w').write(f"""# TIME OF DEATH: TOMORROW · Episode 2 · LABING-ISANG KABAONG

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**May SPOILER ang file na ito.** Isang recording para sa dalawang bersyon: `time-of-death-tomorrow-ep2_dialogue_part*.txt`. Tantiya pa ang mga oras; susunod ito sa totoong boses.
**Engine:** `images_terms/2d/tep2.js` (shots), `tep2_sets.js` (bagong set: bahay ng doktor, kusina ni Inay), `tod_sets.js` (sementeryo, may takipsilim na), `tep2_cards.js` (inserts), `tep1_cine.js` (camera). `AR=169|916 node tep2.cjs <dir>`, tapos `python3 images_tod_ep2/build_docs.py <a> <b>` at `node images_tod_ep2/pages.cjs <a> <b>`.
Plot ng buong season: `time-of-death-tomorrow.md`.

## Buod
Iisang araw, 8:31 ng umaga hanggang 9:16 ng gabi. Walang ID si Ines at siya ang testigo sa labindalawang pagkamatay. Hinanap niya ang doktor na pumirma: labinlimang taon na itong patay. Pinuntahan niya ang isang ina na hindi umiiyak. Nalaman niya sa sepulturero na magaan ang labing-isang kabaong, at lilinisin na ang hanay bukas. Kaya ngayong gabi, binuksan nila ang mga ito.

## Hook, build-up, climax, twist
1. **Hook (0:00):** may tumutunog na cellphone sa loob ng nakapakong kabaong. Putol bago ito bumukas.
2. **Build-up:** ang petsa ng unang papel ay ang unang araw ni Ines sa trabaho. Patay na ang doktor. Si Dizon ang tumanggap ng tatak nito. Limang kandado sa pinto ng isang ina.
3. **Twist 1:** si Dizon, sa pinto: *"Huwag ka nang babalik sa sementeryo."* Hindi sinabi ni Ines na galing siya roon.
4. **Climax:** sampung kabaong, puro bakante. Sa ilalim ng bawat unan, isang papel: *"Salamat."* Sampung magkakaibang sulat-kamay.
5. **Twist 2:** si Celia ang nasa telepono. Buhay siya.
6. **Cliffhanger:** apat na litrato ni Ines buong araw, at iisang lalaki sa likod niya sa bawat isa. Ang ikalima: NGAYON.

## Mga itinanim (HUWAG ituro ng camera, caption o comment)
| Saan | Ang nakikita | Ang totoo |
|---|---|---|
| 2, 3, 4 at 5 | Lalaking naka-stripe na puti at asul: sa pila, sa bintana ng biyuda, sa bintana ng kusina, sa pagitan ng mga krus | Siya ang sumusunod kay Ines. Nasa mga litrato siya sa bahagi 9. |
| 2 | Binasa ni Ines kay Dizon ang labing-isang pangalan | Ito ang mismong listahang kailangan ni Dizon (Ep 4). |
| 2 | *"Villareal? … Hindi ko maalala."* Sumagot siya nang huli nang isang segundo | Siya ang tumanggap ng tatak ng doktor (bahagi 3). |
| 2 | *"Kay Celia lang siya nagmadali."* | Kinailangang iligtas agad si Celia. |
| 2 at 5 | Matandang may pandesal | Siya ang nagtitirik ng labing-isang kandila. Kasama siya ng grupo. |
| 3 | *"Marunong magturo ang kamay na 'to."* | Ang kamay ni Teo, na nagturo kay Ines na sumulat. |
| 3 | Lalaking nakatalikod sa gate, kasama ni Celia | Si Teo. |
| 4 | Dalawang plato. *"Ayaw niya ng maanghang."* Petsang may bilog sa kalendaryo | Buhay si Mara at palihim na dumadalaw. |
| 4 | *"Ikaw si Ines Robles?"* | Kilala ng mga pamilya ang pangalang iyon bilang tumulong sa kanila. |
| 5 | Dumating ang utos kaninang tanghali | Ipinadala ito ni Dizon pagkatapos niyang isulat ang mga pangalan. |
| 9 | *"Ikaw lang ang pinagkatiwalaan niya."* | Si Teo ang "niya" (Ep 4). |

## Logic
- **Bakit nakalabas na ang mga kabaong:** ipinahukay na ang Hanay F noong hapon para hakutin kinabukasan.
- **Bakit may cellphone:** inilagay ito ng grupo matapos ang paghukay, kaya bago ang mga pako. Alam nilang pupunta si Ines dahil kay Inay.
- **Bakit may signal at baterya:** ilang oras pa lang ito roon, at hindi na nakabaon.
- **Kanino galing ang mga litrato:** kinunan ng kasamahan ng grupo na nagbabantay sa lalaking sumusunod.
- **Bakit hindi nagsumbong si Ka Isko:** nagsumbong siya noon. Si Dizon ang sumagot.
- **Bakit hindi pinuntahan ni Ines ang pulis:** siya ang testigo sa lahat ng papel, at wala pa siyang patunay.
- **Ang pulis sa kalsada:** tapat siya. Hindi siya ang sumusunod.

## Tunog
- **Ringtone:** ang apat na nota ng tema, sa manipis na tunog ng lumang cellphone. Ito ang unang tunog ng episode at ang huling maririnig bago dumilim.
- **Walang musika:** sa *"Nandito siya,"* sa *"Hindi ko sinabi sa kaniya,"* habang dumadaan ang guwardiya, at sa *"May kasama ba kayo?"*
- **Yabag:** isang pares ng sapatos, tapos dalawa. Hihinto ang isa nang huli nang kalahating segundo.
- **Mga boses:** malinis, walang echo. Manipis na filter lang para sa telepono.

## Pag-iingat
Walang bangkay, sugat o pananakit na ipapakita. Kathang-isip ang opisina, mga tao at mga papel. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."* May banggit ng pananakit sa asawa (bahagi 4): maglagay ng hotline sa description, at **tiyakin muna ang numero** bago i-post.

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TIME OF DEATH: TOMORROW · Episode 2 · Labing-isang Kabaong</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
sp = sum(s['len'] for s in Y['shots']); print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| speech', round(100 * sp / Y['total']), '% /', round(100 * sum(s['len'] for s in R['shots']) / R['total']), '%')
