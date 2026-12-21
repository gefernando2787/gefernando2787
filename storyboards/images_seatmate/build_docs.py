# -*- coding: utf-8 -*-
"""Builds seatmate-part1.md and images_seatmate/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: PITONG ORAS", 2: "BAGO ANG BIYAHE", 3: "ANG SEATMATE", 4: "ANG KANTA", 5: "STOPOVER", 6: "TULOG", 7: "ANG PAGBABA", 8: "ANG POLAROID"}

ACT = [
 ('1a', 'Aerial: bus sa bundok, gabi', 'Highway sa bundok (gabi)'),
 ('1b', 'Tulog si Migs sa balikat ni Jao; gising si Jao', 'Loob ng bus (gabi)'),
 ('1c', 'INSERT: polaroid sa lumang wallet', 'Insert · wallet'),
 ('1d', 'Dutch: kinukunan ni Jao ng litrato ang tulog na Migs', 'Loob ng bus (gabi)'),
 ('2a', 'Si Migs sa opisina, gabi, pagod, pawisan', 'Opisina sa Maynila'),
 ('2b', 'Inabot ni Migs ang resignation; gulat ang boss', 'Opisina sa Maynila'),
 ('2c', 'Mag-isa si Migs sa condo, nakaupo, phone', 'Condo (gabi)'),
 ('2d', 'Nag-iimpake si Migs', 'Condo (gabi)'),
 ('2e', 'Si Mama sa kusina, masaya sa tawag', 'Kusina sa Bukidnon'),
 ('2f', 'Terminal sa CDO, ulan, dala ang bag', 'Bus terminal (gabi, ulan)'),
 ('3a', 'Si Migs sa 14A, pikit, akala tahimik', 'Loob ng bus (gabi)'),
 ('3b', 'Dumating si Jao, basa, tawa nang tawa, may bag', 'Loob ng bus (gabi)'),
 ('3c', 'CRASH: tinamaan ng bag si Migs, galit', 'Loob ng bus (gabi)'),
 ('3d', 'Agawan sa armrest', 'Loob ng bus (gabi)'),
 ('3e', 'CU Jao, nakangisi, "Pa-share ha"', 'Loob ng bus (gabi)'),
 ('3f', 'Binuksan ni Jao ang kurtina; inis si Migs', 'Loob ng bus (gabi)'),
 ('3g', 'Kinunan ni Jao ang buwan, may flash', 'Loob ng bus (gabi)'),
 ('3h', 'CU Migs, malamig ang tingin', 'Loob ng bus (gabi)'),
 ('3i', 'CU Jao, nang-aasar', 'Loob ng bus (gabi)'),
 ('4a', 'INSERT: phone ni Migs, 1% battery', 'Insert · phone'),
 ('4b', 'Wide: tahimik silang dalawa', 'Loob ng bus (gabi)'),
 ('4c', 'Inabot ni Jao ang earphone; gulat si Migs', 'Loob ng bus (gabi)'),
 ('4d', 'Iisang earphone, iisang kanta (♪)', 'Loob ng bus (gabi)'),
 ('4e', 'CU Migs, pikit, payapa', 'Loob ng bus (gabi)'),
 ('4f', 'OTS: si Jao nakatingin sa buwan', 'Loob ng bus (gabi)'),
 ('4g', 'CU Migs, napangiti', 'Loob ng bus (gabi)'),
 ('4h', 'Bus sa madilim na highway, buwan', 'Highway sa bundok (gabi)'),
 ('5a', 'Wide: stopover, bumaba sila', 'Stopover (2 AM)'),
 ('5b', 'Inabutan ni Jao ng kape si Migs', 'Stopover (2 AM)'),
 ('5c', 'CU Migs, natawa', 'Stopover (2 AM)'),
 ('5d', 'Sa bangko: "Bakit ka pala umuwi?"', 'Stopover · bangko'),
 ('5e', 'CU Migs, malungkot', 'Stopover · bangko'),
 ('5f', 'CU Jao, hawak ang litrato', 'Stopover · bangko'),
 ('5g', 'INSERT: lumang litrato ng Papa ni Jao, may camera', 'Insert · litrato'),
 ('5h', 'CU Jao, umiiyak', 'Stopover · bangko'),
 ('5i', 'Tinapik ni Migs si Jao', 'Stopover · bangko'),
 ('5j', 'CU Jao, tawa at iyak', 'Stopover · bangko'),
 ('5k', 'Wide: tahimik silang dalawa sa bangko', 'Stopover · bangko'),
 ('5l', 'Tumakbo pabalik sa bus, tawanan', 'Stopover (2 AM)'),
 ('6a', 'Dim na bus: inaantok si Migs', 'Loob ng bus (madilim)'),
 ('6b', 'Nakatulog si Migs, pakiling', 'Loob ng bus (madilim)'),
 ('6c', 'Sa balikat ni Jao; gulat si Jao', 'Loob ng bus (madilim)'),
 ('6d', 'Hindi gumalaw si Jao, nakangiti', 'Loob ng bus (madilim)'),
 ('6e', 'Kinunan ni Jao ng polaroid si Migs (flash)', 'Loob ng bus (madilim)'),
 ('6f', 'Aerial: bus sa bukid sa pagsikat ng araw', 'Highway sa Bukidnon (madaling-araw)'),
 ('6g', 'Gintong liwanag: tulog pa si Migs, nakatingin si Jao', 'Loob ng bus (madaling-araw)'),
 ('6h', 'CRASH: nagising si Migs, hiyang-hiya', 'Loob ng bus (madaling-araw)'),
 ('6i', 'CU Jao, tawa', 'Loob ng bus (madaling-araw)'),
 ('7a', 'Bumaba sila sa terminal, umaga', 'Terminal sa Malaybalay (umaga)'),
 ('7b', '"Jao nga pala." Inabot ang kamay', 'Terminal (umaga)'),
 ('7c', 'CU Migs, nahihiya: "Migs."', 'Terminal (umaga)'),
 ('7d', 'OTS: hawak ni Migs ang phone, nag-aalangan', 'Terminal (umaga)'),
 ('7e', 'CU Jao: "Kung pinagtagpo tayo…"', 'Terminal (umaga)'),
 ('7f', 'Wide: naglakad palayo si Jao, kumakaway', 'Terminal (umaga)'),
 ('7g', 'CU Migs, malungkot, phone sa kamay', 'Terminal (umaga)'),
 ('8a', 'Niyakap ni Mama si Migs', 'Bakuran sa Bukidnon'),
 ('8b', 'Si Mama may sandok: "Kain na!"', 'Kusina sa Bukidnon'),
 ('8c', 'Binuksan ni Migs ang bag; gulat', 'Kwarto ni Migs'),
 ('8d', 'INSERT: polaroid, si Migs tulog sa bintana ng bus', 'Insert · polaroid'),
 ('8e', 'INSERT: likod ng polaroid, "Salamat sa pitong oras. — J"', 'Insert · polaroid'),
 ('8f', 'CU Migs, tawa at luha, hawak ang polaroid', 'Kwarto ni Migs'),
 ('8g', 'Si Migs sa bintana, determinado · ITUTULOY…', 'Kwarto ni Migs'),
]
SEPIA = set()
CRASH = {'3c','6h'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'seatmate-part1_narration.txt')).read().split('\n') if l.strip()]
    assert len(vo) == len(ACT), (len(vo), len(ACT))
    shots = open(os.path.join(HERE, '2d', 'shots.js')).read()
    w = [len(v.split()) + 3 for v in vo]
    k = 300 / sum(w); t = 0; S = []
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
    S[-1]['t1'] = 300.0
    for a, b in zip(S, S[1:]): a['t1'] = b['t0']
    return S

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = build()

HEADER = """# Seatmate · Part 1: Pinagtagpo 🚌 (Storyboard, ≈5:00 · 62 shots)

**Series:** *Seatmate* (BL, 3 part, tig-5 minuto) · Part 1 "Pinagtagpo" → Part 2 "Hinanap Kita" → Part 3 "Ikaw at Ako"
**Format:** 9:16 · 1080×1920 · 30 fps · may narration · KWENTONGPAGONG + captions sa final
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Simbang Gabi*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/seatmate-part1_narration.txt` (iisang boses, emotion tags lang, i-paste agad sa ElevenLabs v3) · `seatmate-part1_dialogue.txt` (may label na NARRATOR, MIGS, JAO, MAMA)
**Images:** `storyboards/images_seatmate/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_seatmate/2d/out/<shot>.png`

## 🎭 Cast
| Karakter | Itsura | Boses |
|---|---|---|
| **MIGS** (24, narrator) | Sage green na knit hoodie; sa opisina, polo + ID lace; sa bahay, puting rib shirt | Si Pio (narrator) |
| **JAO** (26, photographer) | Denim na jacket, kulot na buhok, stubble, laging may camera | Pio, bahagyang mas mababa at mas maaliwalas |
| **MAMA** (Bukidnon) | Floral na daster, bun | Babae, may edad |
| **PAPA NI JAO** (litrato lang) | Kulot, bigote, may lumang camera | — |

## 🌍 Mga bagong set
- **Loob ng bus:** malaking bintana na may tanaw ng bundok at pine trees (gabi o madaling-araw), nakataling kurtina, overhead rack na may mga bag, reading light, upuang may puting headrest cloth, armrest
- **Highway sa bundok:** bus na "CDO ➜ BUKIDNON", pine trees, guardrail, karatulang BUKIDNON
- **Stopover (2 AM):** karinderyang "STOPOVER · KAPE · LUGAW · BALOT", mga kaldero at thermos, fairy lights, bangko, monobloc, aso, CR ₱5
- **Bus terminal:** bubong na bakal, fluorescent, mga bus sa bay, departure board, bangko, nagtitinda ng puto at suman; gabi na may ulan (CDO) o umaga (Malaybalay)

## 🎥 Pacing
- Isang shot bawat linya ng narration, mga 4–5 segundo bawat shot; laging gumagalaw ang camera.
- Crash zoom + alog sa **3c** (tinamaan ng bag) at **6h** (nagising sa balikat ni Jao).
- Ang mga oras sa ibaba ay tantiya; itutugma sa mismong boses kapag na-upload na ang mp3.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** malambot na acoustic/piano na kilig at may konting lungkot, mas mahina kaysa sa boses. Kung gagamitin ang *"Ikaw at Ako"*, mas ligtas itong idagdag sa music library ng Facebook o YouTube pag-upload (may copyright ang kanta).
- **SFX:** ugong ng bus, ulan sa terminal, busina, flash ng camera, kaluskos ng polaroid, kuliglig sa stopover.

## 📣 Para sa pag-post
- **Title:** "Pitong oras na biyahe. Isang upuan. Isang estrangherong tinulugan ko sa balikat. | Seatmate Part 1"
- **Caption:** "Kung pinagtagpo tayo… magkikita ulit tayo. 🚌🤍 Abangan ang Part 2: Hinanap Kita. #Seatmate #KwentongPagong #BLStory #KwentongPinoy"
- **Comment bait:** "Naniniwala ka ba sa 'pinagtagpo'? May seatmate ka bang hindi mo makalimutan? 👇"

## ✅ Crew check
- [x] Hook sa unang 15 s (tulog sa balikat → polaroid → "hindi ako ang kumuha nito")
- [x] Cliffhanger sa dulo (polaroid + "— J") para sa Part 2
- [x] Walang maselang eksena; kilig at emosyon lang
- [x] Walang brand logo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_seatmate/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Bago ang biyahe · Ang seatmate", "Ang kanta · Stopover", "Tulog · Ang pagbaba · Ang polaroid"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Seatmate · Part 1: Pinagtagpo 🚌</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈5:00 · 62 shots · BL series</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 300) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "seatmate-part1.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
