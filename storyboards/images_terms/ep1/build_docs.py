# -*- coding: utf-8 -*-
"""Episode 1 documents. Usage: python3 build_docs.py <frames 16:9 dir> <frames 9:16 dir> (made by 2d/ep1.cjs). Writes the storyboard, the ElevenLabs scripts in parts, and the two page layouts."""
import json, re, os, sys
A, B = sys.argv[1:3]; Y, R = [json.load(open(d + '/timeline.json')) for d in (A, B)]; H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../../'
SEQ = {1: 'ANG NARINIG NIYA', 2: 'DALAWANG TAON BAGO NITO', 3: 'ISANG PINDOT', 4: 'PERFECT MARRIAGE', 5: '2:14 AM', 6: 'BAKIT NGAYON LANG?', 7: 'KAYO PO ANG NAGBIGAY', 8: '213 RECORDINGS', 9: 'MAKINIG', 10: 'RECORDING 214'}
V = {'ALMA': ('ALMA (BABAE, 32)', 'young woman, 32'), 'REY': ('REY (LALAKI, 34)', 'man, 34'), 'VERA': ('MS. VERA (BABAE, 35)', 'polished woman, 35, customer service voice'), 'LORNA': ('LORNA (BABAE, 45)', 'middle-aged woman, gentle'), 'DOKTOR': ('DOKTOR (LALAKI, 55)', 'older man, calm doctor')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '').replace(' … ', ' '); num = {s['id']: f'{i + 1:03d}' for i, s in enumerate(Y['shots'])}
# one recording feeds both versions; parts stay under 4,500 characters and never cut a sequence unless it is too long
def parts(fmt):
    P, cur = [], []; prev = None
    for s in Y['shots']:
        if not s['ln']: continue
        t = fmt(s, prev); 
        if sum(len(x) + 2 for x in cur) + len(t) > 4400: P.append(cur); cur = []; t = fmt(s, None)
        cur.append(t); prev = s['sp']
    return P + [cur]
for kind, fmt in (('dialogue', lambda s, p: f"{V[s['sp']][0]}: {s['ln']}"), ('narration', lambda s, p: s['ln'] if s['sp'] == p else f"[{V[s['sp']][1]}] {s['ln']}")):
    for i, p in enumerate(parts(fmt), 1): open(f'{O}soft-mode_{kind}_part{i}.txt', 'w').write('\n\n'.join(p) + '\n'); print(kind, i, sum(len(x) + 2 for x in p), 'chars')
def table(T, reels):
    out, cur = [], None
    for i, s in enumerate(T['shots'], 1):
        if s['seq'] != cur: cur = s['seq']; out.append(f"\n### {cur} · {SEQ[cur]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Linya |\n|---|---|---|---|")
        n = f"**R{i:02d}**" + (f"<br>({num[s['id']]})" if s['id'] in num else '') if reels else f"**{num[s['id']]}**"
        out.append(f"| {n} | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | " + (f"**{s['sp']}:** {plain(s['ln'])}" if s['ln'] else '*(walang boses)*') + ' |')
    return '\n'.join(out)
open(O + 'soft-mode.md', 'w').write(f"""# TERMS & CONDITIONS · Episode 1: SOFT MODE

| Bersyon | Laki | Haba (kasama ang 8 s end screen) | Shots |
|---|---|---|---|
| **YouTube** | 16:9 | **{tc(Y['total'] + 8)}** | {len(Y['shots'])} |
| **FB Reels** | 9:16 | **{tc(R['total'] + 8)}** | {len(R['shots'])} |

**Isang recording lang ang kailangan.** Lahat ng linya sa Reels ay galing sa YouTube version. Script: `soft-mode_dialogue_part*.txt` (iba-ibang boses) o `soft-mode_narration_part*.txt` (iisang boses).
**Engine:** `images_terms/2d/ep1.js` (shots), `ep1_cards.js` (inserts), bagong set `kwarto` at `ospital` sa `locations.js`. `AR=169|916 node ep1.cjs <dir>`, tapos `python3 images_terms/ep1/build_docs.py`.
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**

## Ang ideya
Bumili si Rey ng earpiece na nagpapalambing sa masasakit na salita ng asawa niya. Dalawang taon silang walang away. Dalawang taon din niyang hindi naririnig na may sakit si Alma.

**Ang ayos:** sa unang kalahati, ang naririnig ni Rey lang ang naririnig natin. Sa ikalawa, bumabalik ang parehong mga eksena, kasama na ang totoong tunog.

## Mga pihit
1. **2:14 AM:** nasira ang filter. *"Bakit hindi mo sinabi?" "Sinabi ko. Araw-araw."*
2. **Ang kurtina:** walang kurtina kahit kailan. Iyon ang gabing sinabi ni Alma na may nakapa siya.
3. **Recording 213:** alam na ni Alma ang tungkol sa earpiece. Siya mismo ang nagbalik nito sa tainga ni Rey, dahil nakangiti ito habang natutulog.
4. **Recording 214:** ang huling bilin niya. *"Huwag mong ipapa-filter 'to. Kung masakit, pakinggan mo."*
5. **Ang huling alok:** CRY FOR ME. *"May iiyak para sa 'yo."* Hindi ipinapakita kung pumindot siya.

## Mga bumabalik
2:14 (oras, 0214 sa clinic, page 214, recording 214, 02·14 na anniversary) · ang pangakong *"araw-araw akong makikinig"* · ang medyas · ang kurtina · *"Hindi ako okay"* na si Rey na ang nagsasabi sa dulo.

## Cameo
**Lorna** (bida ng Episode 2) sa clinic, nag-aabot ng tissue. Huwag siyang ituro ng camera.

## Tunog
- **Ang narinig ni Rey:** mainit, malinis, may bahagyang kinang ang boses ni Alma. **Ang totoo:** tuyo, malapit, may ingay ng kuwarto.
- Walang musika sa: *"Sinabi ko. Araw-araw."*, pagtanggal ng earpiece, bakanteng kama, at *"Hindi ako okay."*
- Kantang masaya sa unang taon; parehong himig, isang piano na lang, sa mga recording.

## Pag-iingat
Mukha at salita lang ang nagdadala ng sakit at pagkawala; walang ipinapakitang medikal na detalye, at ang pagkamatay ay isang nakaayos na kama. Ilagay sa description: *"Kung may nakapa o nararamdamang kakaiba, magpatingin agad sa doktor."* at *"Ang kuwentong ito ay kathang-isip lamang."*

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
        open(f'{D}/{name}_page{p + 1}.html', 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}.g{{grid-template-columns:repeat({cols},1fr)}}</style><div class=s><h1>TERMS & CONDITIONS · Episode 1: SOFT MODE</h1><p>{ttl} · Page {p + 1} / {tot} · {tc(T['total'] + 8)} kasama ang end screen</p><div class=g>{cards}</div></div>")
print('YouTube', tc(Y['total'] + 8), len(Y['shots']), '| Reels', tc(R['total'] + 8), len(R['shots']), '| words', sum(len(plain(s['ln']).split()) for s in Y['shots']))
