# -*- coding: utf-8 -*-
"""Episode 3 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by 2d/ep3.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys, glob
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../../'
SEQ = {1: '8:02 PM', 2: 'UNANG GABI', 3: 'ISANG LIBONG GABI', 4: 'WALA NANG MAGSASABI', 5: 'SINO PO SILA?', 6: 'MALI PO', 7: 'TAPOS NA ANG DUTY', 8: 'PATAY NA ILAW', 9: 'ZERO DELIVERED', 10: 'SABI NI MAMA', 11: 'SABI NINO?'}
# ElevenLabs lines carry no names: only age, kind of voice and emotion in the bracket
V = {'GRACE': '36-year-old woman, warm tired voice', 'MILA': '42-year-old woman, soft gentle voice', 'LIA': '7-year-old girl, sweet small voice', 'INO': '10-year-old boy, quiet serious voice', 'VERA': '35-year-old woman, polished voice', 'NOAH': '5-year-old American boy, small voice', 'NENA': '33-year-old woman, cheerful bright voice'}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# the bracket keeps only age, voice and emotion: stage directions stay in the storyboard
ACT = re.compile(r"arms crossed|wiping|touching|holding (out|it)|hiding|glancing|looking|kneeling|putting|picking up|same smile|same words|killer|squirming|skipping|running$|making room|measuring|judging|checking|noticing (something)|handing|calling after|without turning|into the|to a stranger|to the child|for the first time|the old game|teaching|testing|writing$|eyes closed|nodding|old recording|starting|little American|a child again|over the phone|on the phone|from the doorway|lisping|a beat too late|proud verdict|back to the recording")
def voice(s):
    b, t = re.match(r'\[([^\]]*)\]\s*(.*)', s['ln']).groups(); k = [x.strip() for x in b.split(',') if not ACT.search(x.strip())] or ['natural']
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
for f in glob.glob(O + 'mom-on-duty_dialogue_part*.txt'): os.remove(f)
for i, p in enumerate(parts(lambda s, _: voice(s)), 1): open(f'{O}mom-on-duty_dialogue_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(i, sum(len(x) + 2 for x in p), 'chars', len(p), 'lines')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'mom-on-duty.md', 'w').write(f"""# TERMS & CONDITIONS · Episode 3: MOM ON DUTY

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Script: `mom-on-duty_dialogue_part*.txt` (edad, klase ng boses at emosyon ang nasa bracket).
**Engine:** `images_terms/2d/ep3.js` (shots), `ep3_cards.js` (inserts), `ep3_cine.js` (camera), bagong set `tahanan`, `silid`, `bintana`, `nursery` sa `ep3_sets.js`. `AR=169|916 node ep3.cjs <dir>`, tapos `python3 images_terms/ep3/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Si Grace, isang OFW, ay kumuha ng proxy mom para maging boses niya sa mga anak. Pag-uwi niya, may naririnig ang mga bata gabi-gabi na hindi niya sinabi. Tatlong taon na palang walang signal. Bawat "mahal kayo ni Mama" ay galing kay Mila, na ni minsan ay hindi sinabing galing sa kaniya.

**Ang ibig sabihin:** ang pagmamahal ay hindi ang boses. Ito ang taong nanatili noong wala nang nag-uutos.

## Hook, build-up, climax, twist
1. **Hook:** sa ulan, narinig ni Grace ang "sabi ni Mama." Pero wala siyang ipinadala ngayong gabi.
2. **Build-up:** ang unang gabing gumana ang lahat, tapos tatlong taong masaya ang mga bata, at maraming maliit na bagay na hindi tugma.
3. **Turn:** *"Sino po sila?"*, ang damit na pang-manika, at *"Mali po."*
4. **Twist 1 (Ino):** patay na ang ilaw mula ika-apat na gabi. Alam niya. *"Wala nang magsasabi kay Lia na mahal n'yo siya. Tsaka sa 'kin."*
5. **Twist 2 (Ms. Vera):** zero delivered, zero suweldo, at multa para sa *unauthorized affection*.
6. **Climax:** ang ika-apat na gabi, at *"Kapag sinabi ko pong ako, sino na lang po ang hihintayin nila?"*
7. **Ending:** *"Sabi nino?" "Sabi… ni Mila."*

## Mga itinanim at binalikan
- **"Sabi nino?"**: laro (1) → pinagmulan (2) → maling sagot ni Grace (5) → huling linya (11).
- **Rosas na ilaw ng earpiece:** buhay sa unang gabi (2). Patay na sa lahat ng sumunod na eksena, pati sa hook. Hindi ito ituturo ng camera hanggang (8).
- **"est."** sa ilalim ng NAIPARATING (2, 3) → *"Maliit lang po."* (9).
- **Kulubot na kamay ni Mila** (3) → walang suweldo, labada (9) → ang batya (10).
- **Hotdog / sinigang** (2) → *"Hindi na po"* (5) → *"Totoo na po ngayon"* (10).
- **₱546,000 na ipon** (3) → eksaktong halaga ng multa, 1,092 × ₱500 (9) → *"Magsisimula tayo sa labada"* (11).
- **"Ang nanay ko po ay boses"** (3) → *"Boses lang po kayo"* (7).
- **Bisikleta** (3) → logbook at tape (8). **Kahong PARA KAY MAMA** (7) → mga tape (8).
- **Paa ni Lia kapag kumukulog** (7) → Grace (8) → unang tanong ni Mila (10).
- **Noah:** nagsinungaling si Grace para mahalin ang anak ng iba (3) → doon niya naintindihan si Mila (10).
- **Guhit sa dingding,** walang nanay (3) → MAMA (10).
- **"Marinig ko si Mama, 'yung totoong boses"** (3) → ang mensahe ng Gabi 4 (11).

## Bakit walang nakaalam (logic)
- Bawal ang direktang tawag, at sumunod si Grace dahil tatlong araw umiiyak ang mga bata.
- Kusang nagre-renew ang serbisyo kapag masaya ang bata. Five stars gabi-gabi, kaya walang nag-ayos.
- "Estimated" lang ang NAIPARATING.
- Tumatawag si Mila sa Terms & Co. taon-taon. *"Three to five business days."*
- 3 taon = 1,095 gabi. Tatlo ang narinig, 1,092 ang hindi.

## Koneksyon sa series
- **Grace** (Episode 2): ang babaeng may tablet sa lamay ni Alma.
- **Nena at Dario** (Episode 4): masayang mag-asawa (3). Sa dulo, may kandila sa pinto, at *"wala naman daw siyang asawa."* Inalok din ni Ms. Vera kay Grace ang Delete for Everyone (9), at tumanggi siya.

## Tunog
- May mahinang *ding* ang earpiece kapag may ilaw (2). **Wala nang ding** mula sa ikatlong bahagi.
- Walang musika sa: *"Kayo po."*, *"Tsaka sa 'kin."*, *"Boses lang po kayo."*, at *"Sabi… ni Mila."*
- Ang himig ng oyayi ni Mila ay unang narinig sa hook, at babalik nang buo sa huling bintana.
- Lumang recording ang tunog ng 8p1 (tape) at 11c (app).

## Pag-iingat
Walang masamang nanay sa kuwento. Hindi sinisisi ang OFW: pareho silang nagmahal sa paraang kaya nila. Ilagay sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TERMS & CONDITIONS · Episode 3: MOM ON DUTY</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
