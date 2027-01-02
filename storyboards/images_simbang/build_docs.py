# -*- coding: utf-8 -*-
"""Builds simbang-gabi.md and images_simbang/storyboard.html from one shot list.
Usage: python3 build_docs.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SB = os.path.dirname(HERE)
FPS = 30

def tc(s):
    m, r = divmod(s, 60)
    return f"{int(m)}:{r:04.1f}"

def fr(s):
    return int(round(s * FPS)) + 1

SEQ = {1: "HOOK: ANG HULING PAGGISING", 2: "SI LOLO ISLAW", 3: "ANG UNANG MGA GABI", 4: "ANG MGA GABI", 5: "ANG IKASIYAM NA GABI", 6: "ANG PAPEL", 7: "GISING NA"}

ACT = [
 ('1a', 'Si Lolo, may hawak na flashlight, bumubulong sa natutulog na Andrei', 'Kwarto ni Andrei (madaling-araw)'),
 ('1b', 'Sina Lolo at Andrei naglalakad papuntang simbahan, may mga parol', 'Labas ng simbahan (madaling-araw)'),
 ('1c', 'CRASH ZOOM · Si Lolo sa sofa, nakapikit, bihis na; gulat si Andrei', 'Sala ni Lolo'),
 ('1d', 'ECU: papel na nakaipit sa lumang misal sa upuan', 'Loob ng simbahan'),
 ('2a', 'Batang Andrei kasama si Lolo Islaw sa bakuran', 'Bakuran (alaala)'),
 ('2b', 'Gumagawa si Lolo ng parol na kawayan; nanonood ang bata', 'Bakuran (alaala)'),
 ('2c', 'Buhat ni Lolo sa balikat ang bata papuntang simbahan', 'Labas ng simbahan (alaala)'),
 ('2d', 'Sa misa: si Lolo bumubulong tungkol sa hiling', 'Loob ng simbahan (alaala)'),
 ('2e', 'Puto bumbong: ibinibigay ni Lolo ang mas malaking hati', 'Labas ng simbahan · puto bumbong stall (alaala)'),
 ('2f', 'Siyam na gabi, taon-taon: sabay silang naglalakad sa liwanag', 'Labas ng simbahan (alaala)'),
 ('3a', 'Andrei, 25, call center agent, naka-headset, pagod', 'Office (gabi)'),
 ('3b', 'Pag-uwi sa probinsya, dala ang bag, nakatutok sa phone', 'Bakuran'),
 ('3c', 'Orasan 3:30; tulog si Andrei', 'Kwarto ni Andrei (madaling-araw)'),
 ('3d', 'Si Lolo sa pinto, may flashlight: "Gising na."', 'Kwarto ni Andrei (madaling-araw)'),
 ('3e', 'Bumangon si Andrei, inaantok: "Sige na nga."', 'Kwarto ni Andrei (madaling-araw)'),
 ('3f', 'Nakatulog si Andrei sa balikat ni Lolo sa misa', 'Loob ng simbahan'),
 ('3g', 'Puto bumbong; mas malaking hati pa rin kay Andrei', 'Labas ng simbahan · stall'),
 ('3h', 'Ikatlong gabi: tumanggi si Andrei ("Kayo na lang")', 'Kwarto ni Andrei (madaling-araw)'),
 ('3i', 'Naglakad si Lolo nang mag-isa, may lumang flashlight', 'Labas ng simbahan (madilim)'),
 ('3j', 'Puto bumbong sa mesa, para kay Andrei', 'Sala ni Lolo'),
 ('3k', 'Ikaapat na umaga: si Andrei ang naunang gumising, nakangiti si Lolo', 'Kwarto ni Andrei (madaling-araw)'),
 ('4a', 'Malamig na gabi: isinuot ni Lolo ang jacket kay Andrei', 'Labas ng simbahan'),
 ('4b', 'Ikinukuwento ni Lolo si Lola', 'Loob ng simbahan'),
 ('4c', 'Tawa ni Lolo: "Siyam na gabi ko siyang tinabihan!"', 'Loob ng simbahan'),
 ('4d', 'Mabagal nang maglakad si Lolo, hinihingal', 'Labas ng simbahan'),
 ('4e', 'Si Andrei na ang may hawak ng flashlight at ng braso ni Lolo', 'Labas ng simbahan'),
 ('4f', '"\'Lo, ano\'ng hiling n\'yo?"', 'Loob ng simbahan'),
 ('4g', '"Sikreto. Baka hindi matupad."', 'Loob ng simbahan'),
 ('4h', 'Sabay nilang isinabit ang parol sa bintana', 'Sala ni Lolo'),
 ('4i', '"Bukas, ikasiyam na. Kumpleto na tayo, apo."', 'Sala ni Lolo'),
 ('5a', 'Orasan 3:30. Walang gumising', 'Kwarto ni Andrei (madaling-araw)'),
 ('5b', 'Nagising si Andrei; may ilaw sa sala', 'Kwarto ni Andrei (madaling-araw)'),
 ('5c', 'Si Lolo sa sofa: bihis, sapatos, hawak ang flashlight', 'Sala ni Lolo'),
 ('5d', 'CRASH ZOOM · "\'Lo, gising na!" Niyuyugyog ni Andrei si Lolo', 'Sala ni Lolo'),
 ('5e', 'Hindi na sumagot si Lolo', 'Sala ni Lolo'),
 ('5f', 'Doktor: "Mapayapa."', 'Ospital'),
 ('5g', 'Umiiyak si Andrei: "Ako dapat ang gumising sa kanya."', 'Ospital'),
 ('6a', 'Bisperas ng Pasko: mag-isang naglalakad si Andrei', 'Labas ng simbahan'),
 ('6b', 'Nakita ni Andrei ang papel sa misal, sa may haligi', 'Loob ng simbahan'),
 ('6c', 'INSERT: nakatiklop na papel, sulat-kamay ni Lolo', 'Insert'),
 ('6d', 'INSERT: ang hiling ni Lolo', 'Insert'),
 ('6e', 'Umiiyak si Andrei sa upuan: "Ako na ang tatapos."', 'Loob ng simbahan'),
 ('6f', 'Iniwan ang mas malaking hati ng puto bumbong sa upuan ni Lolo', 'Loob ng simbahan'),
 ('7a', 'Si Andrei na ang gumagawa ng parol na kawayan', 'Bakuran'),
 ('7b', 'Siyam na gabi; may bakanteng puwesto sa tabi niya, gising siya', 'Loob ng simbahan'),
 ('7c', '3:30: ginigising ni Andrei ang batang pinsan', 'Kwarto ni Andrei (madaling-araw)'),
 ('7d', '"Gising na. Simbang Gabi."', 'Kwarto ni Andrei (madaling-araw)'),
 ('7e', 'Naglalakad sila papuntang simbahan, may flashlight', 'Labas ng simbahan (madaling-araw)'),
 ('7f', 'Hinati ang puto bumbong; mas malaki sa pinsan', 'Labas ng simbahan · stall'),
 ('7g', 'Pull-back: simbahan sa madaling-araw, mga parol', 'Labas ng simbahan'),
]
SEPIA = {'2a','2b','2c','2d','2e','2f'}
CRASH = {'1c','5d'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'simbang-gabi_narration.txt')).read().split('\n') if l.strip()]
    assert len(vo) == len(ACT), (len(vo), len(ACT))
    shots = open(os.path.join(HERE, '2d', 'shots.js')).read()
    w = [len(v.split()) + 3 for v in vo]
    k = 240 / sum(w); t = 0; S = []
    for (sid, act, setn), v, n in zip(ACT, vo, w):
        line = re.search(r"^  '%s': (.*)$" % sid, shots, re.M).group(1)
        z = re.search(r"z: ([\d.]+)", line); z = float(z.group(1)) if z else 1
        if 'overlay' in line or 'PH(' in line: cam = 'Insert, dahan-dahang push-in'
        else:
            cam = 'Extreme close-up' if z >= 2.6 else 'Close-up' if z >= 1.8 else 'Medium' if z >= 1.25 else 'Wide'
            if 'fore: BH' in line: cam = 'Over-the-shoulder · ' + cam
            if re.search(r"r: -?\.\d", line): cam += ' · dutch angle'
        if sid in CRASH: cam += ' · **crash zoom + alog**'
        d = n * k
        S.append(D(sid, int(sid[0]), round(t, 1), round(t + d, 1), act, cam=cam, light='Sepia' if sid in SEPIA else '—', act=act, props=setn, fx='—', vo='"' + v + '"', music='—', trans='**Cut**', frames=[(round(t, 1), 'Simula')], fb=sid in SEPIA))
        t += d
    S[-1]['t1'] = 240.0
    for a, b in zip(S, S[1:]): a['t1'] = b['t0']
    return S

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = build()

HEADER = """# Simbang Gabi kasama si Lolo 🏮 (Storyboard, ≈4:00 · 50 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · KWENTONGPAGONG logo + captions (may bersyon ding walang captions)
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Hindi Kita Tatay*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/simbang-gabi_narration.txt` (iisang boses, emotion tags lang) · `simbang-gabi_dialogue.txt` (may label na ANDREI at LOLO) · ≈ 4:00
**Images:** `storyboards/images_simbang/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_simbang/2d/out/<shot>.png`
**Hook (0–15 s):** Bulong ni Lolo: "Andrei… gising na. Simbang Gabi." → "Siyam na gabi akong ginising ni Lolo…" → "Sa ikasiyam… **siya ang hindi nagising.**" → "…may iniwan siyang papel…"
**Curiosity:** Ano ang nakasulat sa papel? Ano ang hiling ni Lolo? Sinasagot sa 6c–6d.
**Twist:** Ang hiling ni Lolo ay para kay Andrei: "para may gumising pa rin sa kanya kapag wala na ako."
**Aral:** Ang mga taong gumigising sa atin, hindi laging nandiyan. Kapag ginising ka… bumangon ka. Sumama ka.

Legend: 🎥 camera · 🎬 aksyon · 🧰 set · 🎙️ VO
**Color script:** madaling-araw = madilim na asul + ilaw ng flashlight · pagkabata = sepia · mga gabi = mainit na parol · ikasiyam na gabi = malamig at tahimik · papel = gintong kandila · dulo = bukang-liwayway

---

## 🎭 Cast
| Karakter | Itsura |
|---|---|
| **ANDREI** (25, narrator) | Call center agent · gray na shirt, stubble; brown na jacket ni Lolo mula ika-4 na gabi; bata (7) sa alaala |
| **LOLO ISLAW** | Brown na knit, puting buhok, bigote, salamin · laging may lumang flashlight |
| **Batang pinsan** | Bunso, sa huling eksena |
| **Doktor** | Sa ospital |

## 🌍 Mga set (detalyado, kita kahit sa close-up)
| Set | Detalye |
|---|---|
| **Kwarto ni Andrei** | Altar shelf na may Sto. Niño, kandila, rosaryo, Vicks, radyo; orasan 3:30; kama na may kumot |
| **Labas ng simbahan** | Harapan ng simbahan sa gabi, string lights, apat na parol, puto bumbong stall, mga bahay na may ilaw |
| **Loob ng simbahan** | Altar, mga upuan, haligi sa kaliwa, lumang misal |
| **Sala ni Lolo** | Lumang sofa, rocking chair, Christmas tree, parol sa bintana |
| **Bakuran, office, ospital** | Parol na kawayan, call center, kwarto ng ospital |

## 🎥 Camera at pacing
- **50 shots, mga 4–5 segundo bawat isa**: isang shot bawat linya ng narration.
- **Crash zoom + alog** sa reveal na hindi na nagising si Lolo (1c) at sa "'Lo, gising na!" (5d). Bahagyang alog at dutch angle sa pagtanggi ni Andrei (3h).
- **Parallel:** 1a at 7c–7d: si Lolo ang gumigising sa simula, si Andrei sa dulo.
- **ECU** sa papel, sa orasan at sa puto bumbong; **pull-back** sa huling eksena.
- Tantiya lang ang mga oras; itutugma sa mismong narration kapag nasa amin na ang mp3.

## ⚠️ Sensitibong tema
- Mapayapang namatay si Lolo sa sofa, nakabihis para sa misa. Walang ipinakitang sakit o eksenang nakakatakot.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na pang-Paskong score (piano, music box, mahinang kampana), mas mahina kaysa sa boses at humihina pa tuwing may nagsasalita. Walang music sa 5c–5e.
- **SFX:** tik-tak ng orasan, kuliglig, kampana ng simbahan, click ng flashlight, kaluskos ng papel, hangin sa madaling-araw.
- **Boses ni Lolo:** mula sa parehong take ni Pio, pinababa at pinatanda, may konting panginginig.

## 📣 Para sa pag-post
- **Title:** "Siyam na gabi akong ginising ni Lolo para sa Simbang Gabi. Sa ikasiyam, siya ang hindi nagising."
- **Caption:** "Kapag may gumising sa'yo ngayong Pasko… bumangon ka. Sumama ka. 🏮 #SimbangGabi #KwentongPagong #KwentongPinoy #Pasko"
- **Comment bait:** "Sino ang laging gumigising sa'yo para sa Simbang Gabi? 👇"

## ✅ Crew check
- [x] Hook sa unang 15 s (bulong → "siya ang hindi nagising" → ang papel)
- [x] Relatable sa lalaking 25–34: lolo, Pasko, panggabing trabaho
- [x] KWENTONGPAGONG + captions sa final; walang brand logo
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_simbang/2d/out/{s['id']}.png)\n")
        for k, e in [('shot', '- **Shot:**'), ('cam', '- 🎥'), ('light', '- 💡'), ('act', '- 🎬'), ('props', '- 🧰'), ('fx', '- ✨'), ('vo', '- 🎙️'), ('sfx', '- 🔊'), ('trans', '- ➡️')]:
            out.append(f"{e} {s[k]}")
        out.append("\n| Frame | Oras | Larawan / Aksyon |\n|---|---|---|")
        for t, a in s["frames"]:
            out.append(f"| F{fr(t)} | {tc(t)} | {a} |")
        out.append("")
    out.append(FOOTER)
    return "\n".join(out)

def html():
    strip = lambda x: x.replace("**", "")
    meta = [dict(id=s["id"], time=f"{tc(s['t0'])}–{tc(s['t1'])}", title=strip(s["shot"]), cam=strip(s["cam"]), vo=strip(s["vo"]), fb=bool(s.get("fb"))) for s in S]
    pages = ["Hook · Si Lolo Islaw · Ang unang mga gabi", "Ang mga gabi · Ang ikasiyam na gabi", "Ang papel · Gising na"]
    return """<!doctype html>
<html><head><meta charset="utf-8">
<style>
  body{margin:0;background:#e9e4da;font-family:Georgia,serif;color:#222}
  .sheet{width:2200px;padding:28px 34px 34px;box-sizing:border-box;background:#f6f2ea}
  .sheet h1{margin:0 0 4px;font-size:30px}
  .sheet .sub{margin:0 0 20px;color:#666;font-size:16px;font-family:Arial,sans-serif}
  .grid{display:grid;grid-template-columns:repeat(6,1fr);gap:22px}
  .cell{background:#fff;border:1px solid #cfc7b8;padding:10px;box-shadow:0 2px 6px rgba(0,0,0,.08)}
  .cell img{width:100%;display:block;border:2px solid #222;border-radius:6px}
  .tag{display:flex;justify-content:space-between;font-family:Arial,sans-serif;font-weight:bold;font-size:15px;margin:8px 0 4px}
  .tag .t{color:#a33}
  .fbmark{font-size:11px;background:#b8860b;color:#fff;padding:1px 6px;border-radius:8px;margin-left:6px;font-weight:normal}
  .d{font-family:Arial,sans-serif;font-size:13px;line-height:1.35;margin:0}
  .vo{font-style:italic;color:#335;font-size:13px;margin:5px 0 0;line-height:1.35}
</style></head>
<body><div id="root"></div>
<script>
const META=""" + json.dumps(meta, ensure_ascii=False) + """;
const pages=""" + json.dumps(pages, ensure_ascii=False) + """;
const page=+(new URLSearchParams(location.search).get('p')||1), per=24, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Simbang Gabi kasama si Lolo 🏮</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · 50 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "simbang-gabi.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
