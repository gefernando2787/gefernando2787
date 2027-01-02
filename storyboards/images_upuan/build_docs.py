# -*- coding: utf-8 -*-
"""MAY NAKAUPO BA RITO? documents. python3 build_docs.py <16:9 frames dir> (made by 2d/film.cjs): storyboard, ElevenLabs parts, page layouts."""
import json, re, os, sys
A = sys.argv[1]; Y = json.load(open(A + '/timeline.json')); H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../'
SEQ = {1: 'ANG MAY KAARAWAN', 2: 'ISA KA BA?', 3: 'ROOM 37', 4: 'ANG PUSO NG SENTRO', 5: 'BAWAL TUMINGIN SA DAGAT', 6: "ANIMNAPU'T ISA", 7: 'SI MANG BERTING', 8: 'PISTA', 9: 'SILID 12', 10: 'NAKATAYO LANG', 11: 'KUMPLETO NA TAYO', 12: 'MAY NAKAUPO BA RITO?'}
V = {'NESTOR': ('NESTOR (LALAKI, 37)', 'man, 37, quiet and deadpan'), 'LIGAYA': ('LIGAYA (BABAE, 34)', 'woman, 34, warm and dry'), 'PERLA': ('MADAM PERLA (BABAE, 58)', 'polite cheerful woman, 58'), 'DINDO': ('DINDO (LALAKI, 44)', 'game show host, man, 44'), 'GARDO': ('GARDO (LALAKI, 40)', 'very loud friendly man, 40'), 'CHERRY': ('CHERRY (BABAE, 39)', 'very loud happy woman, 39'), 'BERTING': ('MANG BERTING (LALAKI, 62)', 'gentle elderly man, 62'), 'ROWENA': ('ROWENA (BABAE, 38)', 'flat businesslike woman, 38'), 'NANAY': ('NANAY LUZ (BABAE, 68)', 'elderly mother, 68'), 'GLO': ('TITA GLO (BABAE, 60)', 'cheerful nosy aunt, 60'), 'ROMY': ('MANG ROMY (LALAKI, 60)', 'tired older clerk, man, 60'), 'ANDOY': ('ANDOY (LALAKI, 45)', 'soft-spoken man, 45')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); N = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
def parts(fmt):
    P, cur, prev = [], [], None
    for s in Y['shots']:
        if not s['ln']: continue
        t = fmt(s, prev)
        if sum(len(x) + 2 for x in cur) + len(t) > 4800: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for f in os.listdir(O):
    if re.match(r'may-nakaupo-ba-rito_(dialogue|narration)_part\d+\.txt$', f): os.remove(O + f)
for kind, fmt in (('dialogue', lambda s, p: f"{V[s['sp']][0]}: {s['ln']}"), ('narration', lambda s, p: s['ln'] if s['sp'] == p else f"[{V[s['sp']][1]}] {s['ln']}")):
    for i, p in enumerate(parts(fmt), 1): open(f'{O}may-nakaupo-ba-rito_{kind}_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(kind, i, sum(len(x) + 2 for x in p), 'chars')
out, cur = [], None
for s in Y['shots']:
    if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
    out.append(f"| **{N[s['id']]}** | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']}" + (f"<br>🔎 *{s['clue']}*" if s['clue'] else '') + ' | ' + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
clues = '\n'.join(f"- **{N[s['id']]}** ({tc(s['start'])}): {s['clue']}" for s in Y['shots'] if s['clue'])
open(O + 'may-nakaupo-ba-rito.md', 'w').write(f"""# MAY NAKAUPO BA RITO?

**Haba:** {tc(Y['total'] + 8)} kasama ang 8 s end screen · **{len(Y['shots'])} shots** · 16:9 at 9:16 · Taglish
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**
Boses: `may-nakaupo-ba-rito_dialogue_part*.txt` (iba-ibang boses) o `may-nakaupo-ba-rito_narration_part*.txt` (iisang boses).
Engine: `images_upuan/2d/film.js` (shots at script), `locations.js`, `cards.js`, `cast.js`. `AR=169|916 WORKERS=4 node film.cjs <dir> [ids]`, tapos `python3 images_upuan/build_docs.py <dir>`.

## Ang ideya
Sa mundong ito, kapag trenta'y siyete ka na at single, dadalhin ka sa Sentro ng Pagtatambal. May 21 araw ka para umabot ng 90 sa videoke kasama ang isang pares. Kung hindi, magiging monobloc ka. Orihinal na kuwento ito: deadpan at absurdo ang tono gaya ng *The Lobster*, pero sariling mundo, patakaran, tauhan at wakas.

## Ang mga twist
1. **Walang pusong sinusukat ang machine.** Lakas lang ({N['6_16']}). Kaya pasado ang mga nagsisigawan at bagsak ang mga nakikinig sa isa't isa.
2. **Walang nagiging upuan** ({N['9_06']}). May pinto sa likod. Bagong monobloc lang ang sinusulatan ng pangalan.
3. **Umuwi sila** ({N['9_10']}). Sumilip sa bintana at nakita nilang may nakaupo na sa puwesto nila: isang upuang hindi sumasagot.
4. **Ang sulat sa ilalim** ({N['9_20']}, sagot sa {N['12_03']}). Itinaob na nila noon ang upuan ni Mang Berting ({N['7_13']}), kaya may tsansang itaob din ni Ligaya ang kay Nestor.
5. **Live ang boses** (simula {N['12_18']}). Recorded na si Ligaya ({N['5_06']}). Pero humihinga ang nasa speaker.

## Ang tema
"May nakaupo ba rito?" ang unang tanong na walang kasamang "kailan". Iyon ang buong pelikula: magtanong muna, tapos pakinggan ang sagot.

## Direksiyon
- **Arte:** halos walang galaw. Tuwid ang mukha kahit gaano kakakaiba ang sinasabi. Bawal ang kumindat sa manonood.
- **Kamera:** nasa gitna, patag, napakabagal na paglapit. Lalapit lang nang husto kapag may nagsasabi ng totoo.
- **Kulay:** kupas na pastel sa Sentro; dilaw at mainit sa karinderya; asul sa huling gabi.
- **Tunog:** bentilador sa halos lahat ng eksena. Isang mahinang humuni lang ang musika, ang himig nina Nestor at Ligaya ({N['5_14']}). Walang musika sa Silid 12.
- **Kanta:** orihinal ang "Dito ka lang, sa tabi ko". Huwag palitan ng sikat na kanta.
- **Katahimikan:** sinadya ang mahahabang hinto pagkatapos ng mga linyang masakit. Hindi ito dead air, pero puwedeng paikliin sa edit.

## Mga tanim at ani
{clues}

## Pag-iingat
Hindi pinagtatawanan ang mga single, biyudo o may-asawa. Ang patakaran ang katawa-tawa. Ang "maging upuan" ay hindi kamatayan at hindi ipinapakitang masakit.
Sa description: *"Ang kuwentong ito ay kathang-isip lamang."*

---
{chr(10).join(out)}
""")
css = "body{margin:0;background:#e9e3d3;font-family:Arial,sans-serif;color:#2a2a2a}.s{width:2300px;padding:28px 32px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#7a3a4a}p{margin:4px 0 20px;color:#6a6258;font-size:20px}.g{display:grid;gap:18px;grid-template-columns:repeat(5,1fr)}.c{background:#fffdf6;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:10px 13px 13px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:19px;color:#7a3a4a}.q{color:#7f8aa0;font-size:13px}.a{font-size:16.5px;line-height:1.3;margin:6px 0;color:#4a4a4a}.v{font-size:18px;line-height:1.3;color:#1f2c4a}.v b{color:#c0502f;font-size:14px;margin-right:6px}.k{font-size:15px;color:#2f6a5c;margin-top:6px}"
S = Y['shots']; n = 25; tot = -(-len(S) // n)
for p in range(tot):
    cards = ''.join(f"<div class=c><img src='file://{os.path.abspath(A)}/{s['id']}.jpg'><div class=b><div class=t><span>{N[s['id']]} <span class=q>{SEQ[s['seq']]}</span></span><span>{tc(s['start'])} · {s['dur']:.1f}s</span></div><div class=a>{s['act']}</div>" + (f"<div class=v><b>{s['sp']}</b>“{plain(s['ln'])}”</div>" if s['ln'] else '') + (f"<div class=k>Clue: {s['clue']}</div>" if s['clue'] else '') + '</div></div>' for s in S[p * n:(p + 1) * n])
    open(f'{A}/may-nakaupo-ba-rito_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}</style><div class=s><h1>MAY NAKAUPO BA RITO?</h1><p>Storyboard · Page {p + 1} / {tot} · {tc(Y['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print(tc(Y['total'] + 8), len(S), 'shots', sum(len(plain(s['ln']).split()) for s in S), 'words', [f"{k} {tc(next(s['start'] for s in S if s['seq'] == k))}" for k in SEQ])
