# -*- coding: utf-8 -*-
"""Episode 4 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by 2d/ep4.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../../'
SEQ = {1: 'SINO PO SIYA?', 2: 'BAHAY NG MGA PAALALA', 3: 'ANG NAKITA NIYA', 4: 'OVERTIME', 5: 'WALANG TAO SA LOOB', 6: 'SUSUNOD NA KASO', 7: 'OBJECTION', 8: 'ANG HULING TAWAG', 9: 'PANALO', 10: 'BAHAY NG IBA', 11: 'TSISMIS'}
# ElevenLabs lines carry no names: only age, kind of voice and emotion in the bracket
V = {'NENA': '33-year-old woman, cheerful bright voice', 'DARIO': '36-year-old man, warm deep playful voice', 'VERA': '35-year-old woman, polished voice', 'ATTY': '50-year-old man, smooth voice', 'HUKOM': '60-year-old woman, stern voice', 'CION': '65-year-old woman, frail but firm voice', 'MILA': '42-year-old woman, soft gentle voice', 'GRACE': '36-year-old woman, warm tired voice', 'LIA': '8-year-old girl, sweet small voice', 'INO': '11-year-old boy, quiet serious voice'}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion: stage directions stay in the storyboard
ACT = re.compile(r"over the phone|from the|to herself|to himself|to the|to no one|to a stranger|chewing|scrubbing|while washing|washing|working it out|hearing it|holding|repeating|reciting|reading|by the book|handing|fussing|leaning|choosing|closing|looking|searching|standing|banging|tapping|across the|as the light|on the phone|calling out|calling|remembering|listening|wiping|chin on|only air|giving (in|it)|the (laugh|rhythm)|enjoying|against the rules|one last|from inside|thinking of it|so she|she doesn|as if|no longer|not thinking|not daring|laying it out|careful wording|bound by|before mid|then slowly|wrong and|asking like|her words|her own|late for|then stopping|her face|begging the|the boy|said too many|small nod|without thinking|to the screen|under her breath|in the light|laughing at herself")
EMO = {'2g1': 'fussing, loving', '2e': 'laughing, embarrassed', '2i': 'excited, proud', '2j': 'muttering, dreading it', '3m': 'firm', '3o': 'crying softly, determined', '5b': 'whispering, in shock', '5g': 'startled, then smooth', '5n': 'worried, slow', '6g': 'suddenly quiet, stunned', '6j': 'whispering, disbelieving', '6o': 'warm, determined', '6p': 'soft, hopeful', '7i': 'resigned, quiet', '7m': 'polite, cheerful', '7q': 'confident, pleasant', '7u': 'confused, soft', '7z3': 'whispering, crying, desperate', '7z6': 'shouting, stern', '8j': 'crying, gentle, lost', '8n': 'kind, calm', '8o': 'begging, crying', '8p': 'crying, gentle, giving up', '8q': 'shouting, desperate, crying', '9b': 'cheerful, polite', '9c': 'formal', '9o': 'pleading, quiet', '9q': 'soft, motherly, sad', '9r': 'calling out, formal', '9s': 'whispering, heartbroken', '10g2': 'slowly, shocked', '10m': 'soft, thoughtful', '10o': 'smiling, determined', '11h': 'careful, soft', '11k': 'tearful, smiling', '11p': 'frightened, whispering', '11r': 'reading slowly, voice breaking, crying', '11t': 'tearful, curious, childlike', '11x': 'whispering, laughing and crying', '4l': 'light, hiding fear', '4j': 'soft, small cough', '8b2': 'quiet, concerned', '8k1': 'low, angry', '8l': 'quiet, reluctant', '7y5': 'quiet, moved, formal', '7y6': 'fast, impatient'}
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
        if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in glob.glob(O + 'delete-for-everyone_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(parts(lambda s, _: voice(s)), 1): open(f'{O}delete-for-everyone_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'delete-for-everyone.md', 'w').write(f"""# TERMS & CONDITIONS · Episode 4: DELETE FOR EVERYONE

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Script: `delete-for-everyone_dialogue_part*.txt` (edad, klase ng boses at emosyon ang nasa bracket).
**Engine:** `images_terms/2d/ep4.js` (shots), `ep4_cards.js` (inserts), `ep4_cine.js` (camera), bagong set `tirahan`, `pasilyo`, `hukom`, `bodega` sa `ep4_sets.js`. `AR=169|916 node ep4.cjs <dir>`, tapos `python3 images_terms/ep4/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Namatay sa sunog ang asawa ni Nena, pero ayon sa kompanya, siya ang nagsunog at tumakas. Ang huling tawag nila ang tanging patunay na hindi. Isinuko ni Nena ang sariling alaala para luminis ang pangalan ni Dario. Kinuha ng Terms & Co. ang mismong alaala, pati ang lahat ng "konteksto" na hiningi ng kabila. Nanalo siya sa kaso, at nakalimutan niya kung sino ang ipinaglaban niya.

**Ang ibig sabihin:** kapag nawala ang alaala mo, ang mga taong nagmahal sa inyo ang magdadala nito.

## Hook, build-up, climax, twist
1. **Hook:** sa lamay ng sariling asawa: *"Sino ba 'yung namatay?"*
2. **Build-up:** ang bahay na puno ng paalala, ang nakita ni Dario sa ulan, ang tawag, ang I AGREE, ang pangako kay Aling Cion.
3. **Turn:** *"Objection."* Bawat patunay, isang alaala ang kapalit, hanggang *"Ano po ulit ang pangalan niya?"*
4. **Twist 1:** ang kabilang dulo ng tawag. Naka-kandado si Dario. Alam niya, at hindi niya sinabi.
5. **Climax:** *"Unahin mo ang asawa mo, hija."* Isinigaw ni Nena ang bilin bago ito mawala.
6. **Twist 2:** malinis na ang pangalan ni Dario sa lahat, pero *"Sino po ang nanalo?"* Walang asawang naghahabol, kaya walang babayaran. Ang kalaban ang **sponsor**.
7. **Ending:** ang sipol, ang pangalawang plato, ang papel sa ilalim nito, at *"Siya kaya ang bumangga! … Bakit ko alam 'yon?"*

## Mga itinanim at binalikan
- **"Ikaw ang bumangga"**: lambingan (2) → huling tanong ni Dario (4) → si Nena pala talaga (7) → *"Ako raw"* (8) → huling linya (11).
- **Papel sa ilalim ng plato** (2) → nakita (11).
- **Dalawang nota ng sipol at pangalawang plato** (2) → walang sipol (3) → si Lia (2, "hangin lang") → si Lia (11).
- **"Ako na ang makakalimutan mo"** (2) → buong episode.
- **SUSI: nasa bulsa mo** (2) → singsing sa kasal (7) → parehong papel, ibang babae (10).
- **"Huwag mo munang ibaba"** (4) → ang bodega (8) → huling larawan: naghuhugas siya at bukas ang cellphone (11).
- **"Oo. Bukas, ako"** (4): hindi na dumating ang bukas.
- **"Naka-kandado"**, nadulas ang abogado (5) → pintong may kandado (8).
- **"May sponsor po"** (5) → *"Kayo po ang sponsor"* (9).
- **"Pangako"** kay Dario (3) at kay Aling Cion (6) → *"Baka ibang tao po"* (9).
- **Adobong maalat** (2) → bagong papel ni Nena (11).

## Ano ang naitulong ng bawat alaala sa kaso
| Alaala | Objection | Napatunayan |
|---|---|---|
| Unang pagkikita (taho) | Paano natin alam na asawa niya ang tumawag? | Kilala niya ang boses |
| Kasal | Nasaan ang patunay na kasal sila? | May karapatan siyang maghabol |
| Unang araw sa trabaho | Baka may susi siya at nakalabas | Wala siyang susi |
| Adobo | Baka may dahilan siyang tumakas | Masaya sila |
| Lagnat | Paano natin alam na hindi niya kayang iwan ang asawa niya? | Hindi siya mang-iiwan |
| Gabing umuulan | Baka may iba siyang tinatakasan | Saksi siya, hindi kriminal |
| Huling tawag | (ang mismong ebidensiya) | Nasa loob siya at naka-kandado |

## Bakit nangyari (logic)
- **Bakit pumayag si Nena:** *"Mas gusto ko nang ako ang makalimot… kaysa maalala siya ng lahat na masamang tao."*
- **Ano ang sanhi ng sunog:** lumang kable, dalawang beses nang binalaan ang kompanya. Kapabayaan ito, hindi pagpatay. Walang kinalaman ang aksidenteng nakita ni Dario.
- **Bakit naka-kandado:** patakaran gabi-gabi laban sa magnanakaw. Walang nagbilang kung may tao pa.
- **Bakit orihinal ang kinukuha:** puwedeng pekein ang kopya. Ito ang paliwanag ni Ms. Vera, at mukha itong makatwiran.
- **Bakit nadagdagan ang kinuha:** nasa pahina 61 ang "any context the court requires." Bawat objection ay humihingi ng konteksto.
- **Bakit hindi niya itinigil:** sa bawat pagkakataon, isa na lang ang hinihingi. Kapag umatras siya, sayang ang lahat ng naibigay na.
- **Bakit bawal isulat o ikopya:** nasa pahina 61 din. Kaya **tsismis** ang ginamit ng mga kapitbahay: sarili nilang alaala iyon, hindi sa kompanya.
- **Bakit walang nabayaran:** ang asawa lang ang puwedeng maghabol, at sa rekord, wala siyang asawa.
- **Humingi ba siya ng saklolo:** oo, labing-apat na tawag sa guard, may-ari at bumbero. Hindi sumagot ang may susi. Saka niya tinawagan si Nena.

## Koneksyon sa series
- **Mila, Grace, Lia at Ino** (Episode 3): sila ang mga kapitbahay. Ang aral nila noon ang nagligtas kay Nena ngayon.
- **Ilaw na orange sa tainga** (3, 8, 10): nasa ref pa ang papel. Hindi ito ituturo ng camera. **Para sa Episode 5.**
- **Aling Cion:** bida ng Episode 5, SORRY ON REPEAT. Binitawan niya ang tanging saksi sa pagkamatay ng anak niya.

## Tunog
- **Sipol:** dalawang nota, sa 2, 11 lang. Wala sa gabing umuulan at sa gabi ng sunog.
- **Tubig sa lababo:** tuloy-tuloy sa tawag (4), maririnig ulit sa bodega (8) at sa huling larawan (11).
- **Walang musika sa:** *"Wala naman akong asawa"*, *"Ako raw ang bumangga"*, *"Sino po ang nanalo?"*, at *"Bakit ko alam 'yon?"*

## Pag-iingat
Hindi ipapakita ang pagkamatay: ilaw at usok lang sa bodega, at didilim ang screen. Hindi rin ipapakita ang aksidente, ang ilaw lang. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TERMS & CONDITIONS · Episode 4: DELETE FOR EVERYONE</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
