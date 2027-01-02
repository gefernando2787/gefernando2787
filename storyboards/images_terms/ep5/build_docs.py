# -*- coding: utf-8 -*-
"""Episode 5 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by 2d/ep5.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../../'
SEQ = {1: 'ULIT', 2: 'PAUWI NA', 3: 'LIBRE PO', 4: 'GABI-GABI', 5: 'MAY KUMATOK', 6: 'KANINO ITO?', 7: 'ANG ITINAGO NITO', 8: 'ANG MAS MAGANDANG ALOK', 9: 'ANG PANGALAN NIYA', 10: 'MAY SAKSI PO BA?', 11: 'PAHINA ISA'}
# ElevenLabs lines carry no names: only age, kind of voice and emotion in the bracket
V = {'CION': '65-year-old woman, frail but firm voice', 'ARVIN': '29-year-old man, low hoarse voice', 'TONTON': '22-year-old man, bright young voice', 'NINI': '6-year-old girl, small sweet voice', 'CLI': '27-year-old woman, soft shaky voice', 'NENA': '33-year-old woman, cheerful bright voice', 'DARIO': '36-year-old man, warm deep playful voice', 'VERA': '35-year-old woman, polished voice', 'ATTY': '50-year-old man, smooth voice', 'HUKOM': '60-year-old woman, stern voice', 'MILA': '42-year-old woman, soft gentle voice', 'GRACE': '36-year-old woman, warm tired voice', 'REY': '34-year-old man, warm voice', 'LORNA': '45-year-old woman, gentle voice'}
V['CIONY'] = V['CION']
NM = {'CIONY': 'CION', 'CLI': 'KLIYENTE'}; tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion: stage directions stay in the storyboard
ACT = re.compile(r"over the phone|from the|to herself|to himself|to the|to no one|to a stranger|chewing|scrubbing|while washing|washing|working it out|hearing it|holding|repeating|reciting|reading|by the book|handing|fussing|leaning|choosing|closing|looking|searching|standing|banging|tapping|across the|as the light|on the phone|calling out|calling|remembering|listening|wiping|chin on|only air|giving (in|it)|the (laugh|rhythm)|enjoying|against the rules|one last|from inside|thinking of it|so she|she doesn|as if|no longer|not thinking|not daring|laying it out|careful wording|bound by|before mid|then slowly|wrong and|asking like|her words|her own|late for|then stopping|her face|begging the|the boy|said too many|small nod|without thinking|to the screen|under her breath|in the light|laughing at herself")
EMO = {'1d': 'sobbing, hoarse', '1f': 'sobbing, then suddenly whispering gently', '3c': 'gentle, reasonable', '3i': 'confiding, amused', '3o': 'soft, careful', '3u': 'quiet, amazed', '4e': 'grumbling, chatty', '4g1': 'fond, chuckling', '4g2': 'crying softly', '4j': 'horrified, then furious shouting', '4j3': 'confused, whispering', '4j4': 'pleasant, distant', '5k': 'careful, gentle', '5p': 'singing softly, then confused', '6f': 'fond, then slowing down, uneasy', '6n': 'gentle, tearful', '7f': 'shouting into the rain, worried', '7m': 'shouting into the rain, worried', '7s1': 'weak, starting to laugh', '7s4': 'gasping, laughing and crying', '7t': 'weak, smiling, peaceful', '7u': 'crying', '7w': 'crying, tender', '7x1': 'tearful, urgent', '8a': 'pleasant, slightly out of breath', '8c': 'bright, professional', '8f': 'slow, sickened', '8n': 'tender, tearful', '8v': 'firm', '9b': 'sad', '9d': 'ashamed, hoarse', '9e': 'gruff, kind', '9m': 'slow, crying, sincere', '9p': 'crying, hesitant', '9r': 'soft, motherly', '10b': 'warm, careful', '10f': 'warm, tender', '10j1': 'grateful, crying', '10l': 'calling out, formal', '10m': 'proud, clear', '10n': 'firm, steady', '10y': 'plain, sad', '11c': 'casual, kind', '11g': 'dry, amused', '11h': 'slow, amazed', '11j': 'soft, concerned', '11l': 'quiet, content', '7x4': 'stunned, whispering', '4b': 'suspicious', '10a': 'soft'}
TV = {'7d': 'soothing, robotic', '7e': 'soothing, robotic', '7g': 'bright, too perfect, robotic'}; EMO.update(TV)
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
        if sum(len(x) + 2 for x in cur) + len(t) > 4560: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in glob.glob(O + 'sorry-on-repeat_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(parts(lambda s, _: voice(s)), 1): open(f'{O}sorry-on-repeat_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{NM.get(s['sp'], s['sp'])}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'sorry-on-repeat.md', 'w').write(f"""# TERMS & CONDITIONS · Episode 5: SORRY ON REPEAT (huling episode)

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Script: `sorry-on-repeat_dialogue_part*.txt` (edad, klase ng boses at emosyon ang nasa bracket).
**Engine:** `images_terms/2d/ep5.js` (shots), `ep5_cards.js` (inserts), `ep5_cine.js` (camera), bagong set `pinto`, `gabi`, `van`, `paupahan` sa `ep5_sets.js`. `AR=169|916 node ep5.cjs <dir>`, tapos `python3 images_terms/ep5/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Namatay ang anak ni Aling Cion. Binigyan siya ng Terms & Co. ng hologram ng driver na humihingi ng tawad, at puwede niya itong ulitin hangga't gusto niya. Libre. Makalipas ang 214 gabi, nalaman niyang hindi iyon recording. Totoong tao ang lumuluhod tuwing pumipindot siya, at may anak itong nanonood.

**Ang ibig sabihin:** hindi gumagaling ang sugat sa pag-uulit ng sorry. Gumagaling ito kapag narinig ang totoo, kahit masakit.

## Hook, build-up, climax, twist
1. **Hook:** *"Patawad po, Nanay."* *"Ulit."* Tapos lumingon ang recording: *"Nini, anak. Sa labas ka muna."*
2. **Build-up:** ang huling tawag ni Tonton, ang libreng alok, at ang mga gabing unti-unting nagiging kausap ni Aling Cion ang hologram.
3. **Twist 1:** hindi ito recording. Kaarawan ni Nini noong pinindot niya ito nang apatnapung beses.
4. **Twist 2:** huminto ang driver at nagtanong. Pinalitan ng Soft Mode ang sigaw: *"Okay lang po kami!"*
5. **Climax:** ang tunay na recording, ang tawa ni Tonton, at *"Love din, 'nak."*
6. **Twist 3:** driver siya ng Terms & Co. Bawat pindot ay pirma na wala silang kasalanan. Kaya libre.
7. **Tukso:** si Tonton sa pinto. *"Busog na busog po ako."* *"Ang anak ko, laging hindi pa kumakain."*
8. **Ending:** ang unang totoong sorry, ang plato ni Tonton, ang mga saksi, at ang pahina isa: *"You may say no."*
9. **Huling twist:** pumirma rin si Ms. Vera, at hindi pa niya nababasa ang sa kaniya.

## Mga itinanim at binalikan
- **"Kumain ka na?" "Hindi pa, Nay. Lagi naman, e."** (2) → nabuking ang pekeng Tonton (8) → *"Hindi pa po,"* sagot ni Arvin (9) → *"Kumain na 'ko, 'nak"* (11).
- **"Kaldero?"** (2) → pinagtawanan nina Tonton at Dario sa ulan (7).
- **"Paano nga ulit tumawa si Tonton?"** (4) → *"'Yon ang tawa niya"* (7).
- **"Love din"** na sinabi lang nang tapos na ang tawag (2) → sinabi nang malakas (7).
- **Okra sa ilalim ng kanin** (4) → alam ni Arvin (9) → ginawa ni Nini, *"Nakita ko 'yon"* (9).
- **Earpiece** sa supot at sa mesa (2, 6). Nandoon na ito mula pa sa dulo ng Episode 4. Hindi ito ituturo ng camera bago ang bahagi 6.
- **Benda, apron, basang damit, party hat** (4) → ang parehong mga gabi mula sa panig ni Arvin (5).
- **"Libre po. Basta pinipindot n'yo"** (3) → pahina 88 (8) → *"'Yung totoong libre"* (10).
- **"Wala pa pong nakakagamit no'ng pangalawa"** (3) → TANGGAPIN (8).
- **"Wala po 'yon sa script"** (3) → *"Ano po ang pangalan niya?"* (9).
- **"May saksi po ba?"** (Episode 4) → *"Mayroon po"* (10).
- **I AGREE** sa bawat episode → *"Binasa mo na ba, hija?"* (11).

## Bakit nangyari (logic)
- **Bakit hindi tumulong si Arvin:** huminto siya at nagtanong. Masayang boses ang narinig niya. Kasalanan pa rin niya na hindi siya bumaba, at inaamin niya iyon.
- **Bakit siya pumirma:** gusto talaga niyang humingi ng tawad. *"Kahit isang beses lang po."* Nakalagay sa terms na hanggang tanggapin ito.
- **Bakit totoo ang luha niya gabi-gabi:** ibinabalik ng pulseras sa tainga niya ang orihinal na sigaw.
- **Bakit hindi siya makasagot:** pulseras ang nagsasalita ng script; bawal ang iba pang salita habang umaandar ito. Kaya si Nini ang nakapagsabi kay Rey.
- **Bakit nasa gamit ni Tonton ang earpiece:** nahulog ito sa kalsada pagsara ng van. Akala ng pulis, kay Tonton.
- **Bakit nandoon pa ang tunog:** itinatago lang ng device ang masakit; hindi ito binubura. Natuklasan ito ni Rey sa Episode 1.
- **Bakit libre ang ULIT:** bawat ulit ay panibagong settlement na pabor sa kompanya.
- **Bakit gusto ni Ms. Vera ang earpiece:** iyon ang tanging ebidensiya. Kaya inialok niya si Tonton kapalit nito.
- **May pananagutan ba si Aling Cion:** oo. *"Nakita ko 'yung benda. Nakita ko 'yung ulan. Ayoko lang magtanong."*
- **Napatawad ba si Arvin:** hindi pa. Pero pinakain siya. Iyon ang simula.

## Koneksyon sa series
- **Rey** (1), **Lorna** (2), **Grace at Mila** (3), **Nena** (4): ang mga dating extra sa kuwento ng isa't isa ay sama-samang saksi.
- **Dario** (4): ang boses na hindi na maalala ni Nena, narinig niya ulit.
- **Ang abogado at ang hukom** (4): nagbalik, at nasa kabilang panig na ang abogado.
- **Ms. Vera:** nasa lahat ng episode. Ang dulo ng series ay ang tanong kung ano ang pinirmahan niya.

## Tunog
- **Tema:** dalawang nota ng *"Nay?"*, sa piano at gitara. Lumalabas lang ang buong melody sa bahagi 9.
- **Ulan** ang nag-uugnay sa mga gabi: malambot sa van, buong lakas sa ANG TOTOO.
- **Relo sa alas-nuwebe:** isang kalansing, sa 1, 2, 5, 9. Wala na ito sa 11.
- **Walang musika sa:** *"Sino si Nini?"*, sa buong ANG TOTOO hanggang *"'Yon ang tawa niya"*, sa *"Ano po ang pangalan niya?"*, at sa *"Hindi ko pa po nababasa 'yung akin."*

## Pag-iingat
Hindi ipapakita ang aksidente, si Tonton sa kalsada, o anumang sugat. Bakanteng daan, ulan, ilaw, dalawang magkahawak na kamay at ang earpiece lang ang makikita. Hindi rin ipapakita na sinasaktan si Arvin ng pulseras: luhod at luha lang. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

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
    M = [dict(img=os.path.abspath(f"{D}/{s['id']}.jpg"), n=(f'R{i:02d}' if name == 'reels' else num[s['id']]), t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=NM.get(s['sp'], s['sp'] or ''), v=plain(s['ln']), q=SEQ[s['seq']]) for i, s in enumerate(T['shots'], 1)]; tot = -(-len(M) // n)
    for p in range(tot):
        cards = ''.join(f"<div class=c><img src='file://{m['img']}'><div class=b><div class=t><span>{m['n']} <span class=q>{m['q']}</span></span><span>{m['t']} · {m['d']}s</span></div><div class=a>{m['a']}</div>" + (f"<div class=v><b>{m['sp']}</b>“{m['v']}”</div>" if m['v'] else '') + '</div></div>' for m in M[p * n:(p + 1) * n])
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TERMS & CONDITIONS · Episode 5: SORRY ON REPEAT</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
