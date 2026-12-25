# -*- coding: utf-8 -*-
"""Dalawang Views (talk-show interview) documents from one shot list. Run: (cd 2d && node export.mjs ../timeline.json) && python3 build_docs.py
Writes the shot list, both ElevenLabs scripts, the small frames and storyboard.html."""
import json, re, os
from PIL import Image
tl = json.load(open('timeline.json')); S = tl['shots']
SEQ = {1: 'HOOK', 2: 'KUMUSTA, KP?', 3: 'ANG MGA COMMENT', 4: 'PAANO SIYA GUMAGAWA', 5: 'MGA UNANG VIDEO AT PLANO', 6: 'ANG BAGONG SERYE'}
V = {'TRINA': ('TRINA, HOST (BABAE, 30)', 'lively young woman, bright TV host voice'), 'KP': ('KP (LALAKI, 27)', 'young man, friendly playful voice'),
     'MAMA': ('MAMA (BABAE, 52)', 'middle-aged woman, loud motherly voice')}
tc = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'; plain = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t or '')
nar, dia, prev = [], [], None
for s in S:
    if not s['ln']: continue
    lab, tag = V[s['sp']]; dia.append(f"{lab}: {s['ln']}"); nar.append(s['ln'] if s['sp'] == prev else f"[{tag}] {s['ln']}"); prev = s['sp']
B = '../dalawang-views'
open(B + '_narration.txt', 'w').write('\n\n'.join(nar) + '\n'); open(B + '_dialogue.txt', 'w').write('\n\n'.join(dia) + '\n')
os.makedirs('frames', exist_ok=True)
for s in S:
    Image.open(f"2d/out/w_{s['id']}.png").convert('RGB').resize((960, 540)).save(f"frames/{s['id']}_16x9.jpg", quality=84)
    Image.open(f"2d/out/{s['id']}.png").convert('RGB').resize((405, 720)).save(f"frames/{s['id']}_9x16.jpg", quality=82)
md = [f"""# Dalawang Views: Isang Panayam kay KP (storyboard)

**Haba:** {tc(tl['total'])}, dagdag ang 8 s na end screen · **{len(S)} shots** · 16:9 at 9:16 · magaan at nakakatawa
**Script:** `dalawang-views_narration.txt` (iisang boses) · `dalawang-views_dialogue.txt` (may label)
**Engine:** `images_views/2d/` (`AR=169` o `AR=916 node render.cjs <shot>`), studio set: `studio.js`

Totoong screenshot ang mga comment; permanenteng tinakpan ang pangalan at larawan ng nag-comment.

## Musika at tunog
- Talk-show na tugtog: masayang bass, brass at palakpak ng audience. TING sa bawat comment, boink sa ARAY.
- **2e:** tawanan. **3k-3l:** humihina ang banda, malambot na piano. **4c-4d:** pop sa bawat topic, ding sa napili. **4i:** tatak ng ULITIN at OK NA. **5k-5m:** kutitap ng ilaw, nakakatakot na tugtog, tili, tapos tawanan. **6b-6e:** ulan, mababang ugong at tibok ng puso. **6j:** palakpakan at confetti. **6k:** ulan at boom.
- Laging mas malinaw ang boses kaysa sa musika.
"""]
cur = None
for s in S:
    q = int(s['id'][0])
    if q != cur: cur = q; md.append(f"\n## SEQUENCE {q} · {SEQ[q]} ({tc(s['start'])})\n\n| Shot | Oras | Eksena | Nagsasalita | Linya |\n|---|---|---|---|---|")
    md.append(f"| **{s['id']}** | {tc(s['start'])}<br>{s['dur']:.1f} s | {s['act']} | {s['sp'] or '—'} | {plain(s['ln']) or '*(walang boses)*'} |")
open(B + '_storyboard.md', 'w').write('\n'.join(md) + '\n')
meta = json.dumps([dict(id=s['id'], t=tc(s['start']), d=round(s['dur'], 1), a=s['act'], sp=s['sp'] or '', v=plain(s['ln']), q=SEQ[int(s['id'][0])]) for s in S], ensure_ascii=False)
open('storyboard.html', 'w').write("""<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#15131a;font-family:Arial,sans-serif;color:#eee}.s{width:2240px;padding:30px 34px;box-sizing:border-box}h1{margin:0;font-size:38px;color:#ffd98a}p{margin:4px 0 20px;color:#b9b3c4;font-size:19px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}.c{background:#221f2a;border-radius:10px;overflow:hidden}.c img{width:100%;display:block}.b{padding:11px 14px 14px}.t{display:flex;justify-content:space-between;font-weight:700;font-size:18px;color:#ffb35a}.q{color:#8f88a0;font-size:14px}.a{font-size:17px;line-height:1.32;margin:6px 0;color:#d8d3e0}.v{font-size:18px;line-height:1.32;color:#fff}.v b{color:#ff8f6b;font-size:14px;margin-right:6px}</style><div id="r"></div><script>
const M=""" + meta + """,p=+(new URLSearchParams(location.search).get('p')||1),n=16,T=Math.ceil(M.length/n),L=M.slice((p-1)*n,p*n);
r.innerHTML=`<div class="s"><h1>DALAWANG VIEWS · Isang Panayam kay KP</h1><p>Storyboard · Page ${p} / ${T}</p><div class="g">${L.map(s=>`<div class="c"><img src="frames/${s.id}_16x9.jpg"><div class="b"><div class="t"><span>${s.id} <span class="q">${s.q}</span></span><span>${s.t} · ${s.d}s</span></div><div class="a">${s.a}</div>${s.v?`<div class="v"><b>${s.sp}</b>“${s.v}”</div>`:''}</div></div>`).join('')}</div></div>`;
</script>""")
print(len(S), 'shots', tc(tl['total']), sum(len(plain(s['ln']).split()) for s in S), 'words')
