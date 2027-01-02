# -*- coding: utf-8 -*-
"""Builds lihim-na-sulat-ni-lola.md and images_lola/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: ANG AWAY SA LAMAY", 2: "SI LOLA PACING", 3: "NEXT YEAR NA LANG", 4: "ANG OSPITAL", 5: "ANG LAMAY", 6: "ANG SULAT", 7: "ANG PATAWAD", 8: "ANG ARAL"}

ACT = [
 ('1a', 'Sigaw ni Tito Ben sa lamay, dutch + alog', 'Lamay (gabi)'),
 ('1b', 'Sumagot si Tita Lorna, crash zoom', 'Lamay (gabi)'),
 ('1c', 'Wide: ang lamay, tarp ni Lola Pacing', 'Lamay (gabi)'),
 ('1d', 'Hawak ni Gab ang lata ng biskwit', 'Lamay (gabi)'),
 ('1e', 'INSERT: lata + sulat "Buksan lang kapag nag-aaway na kayo"', 'Insert'),
 ('2a', 'Batang Gab kasama si Lola sa sala', 'Sala (alaala)'),
 ('2b', 'Airport: aalis si Mama papuntang Dubai', 'Airport (alaala)'),
 ('2c', 'Umiiyak si Mama, yakap si Gab', 'Airport (alaala)'),
 ('2d', 'Hatid ni Lola si Gab sa eskwela, hawak-kamay', 'Bakuran (alaala)'),
 ('2e', 'Sinigang tuwing umuulan', 'Kusina (alaala)'),
 ('2f', 'Lola: "Ang asim, apo, pampagising"', 'Kusina (alaala)'),
 ('2g', 'INSERT: lata na may karayom, sinulid, barya', 'Insert'),
 ('2h', 'Hinuhulog ni Lola ang sukli sa lata, sari-sari store', 'Tindahan (alaala)'),
 ('2i', 'Batang Gab, nagtataka', 'Sala (alaala)'),
 ('3a', 'Si Gab sa Maynila, nagtatrabaho', 'Opisina'),
 ('3b', 'Mag-isa si Gab sa condo', 'Condo (gabi)'),
 ('3c', 'INSERT: tawag ni Lola, 12 missed calls', 'Insert · phone'),
 ('3d', '"Next year na lang po" — si Gab sa opisina', 'Opisina'),
 ('3e', 'Si Lola mag-isa sa kusina, nakatingin sa phone', 'Kusina'),
 ('3f', 'Split: Tito Ben at Tita Lorna, hindi nag-uusap', 'Split'),
 ('3g', 'Si Mama sa Dubai, pagod', 'Kwarto sa abroad'),
 ('3h', 'Si Gab, nakikinig sa tawag', 'Condo (gabi)'),
 ('3i', 'Lola: "Kumain ka na ba?"', 'Kusina'),
 ('4a', 'Tawag ng kapitbahay sa opisina', 'Opisina'),
 ('4b', 'Bus pauwi ng probinsya', 'Highway'),
 ('4c', 'Si Lola sa kama, nakangiti kay Gab', 'Ospital'),
 ('4d', 'Umiiyak si Gab: "Sorry po, La"', 'Ospital'),
 ('4e', 'Close-up: ang pangako ni Lola', 'Ospital'),
 ('4f', 'Tumango si Gab, hawak ang kamay ni Lola', 'Ospital'),
 ('4g', 'Mapayapang paalam: liwanag, rosaryo', 'Ospital'),
 ('5a', 'Dumating sina Ben, Lorna at Mama sa lamay', 'Lamay (gabi)'),
 ('5b', 'Kumpleto sa wakas, sa harap ng kabaong', 'Lamay (gabi)'),
 ('5c', 'Nagsimula ang usapan sa titulo', 'Lamay (gabi)'),
 ('5d', 'Ben: "Ako ang panganay!" crash zoom', 'Lamay (gabi)'),
 ('5e', 'Lorna: "Naibenta ang palayan!" crash zoom', 'Lamay (gabi)'),
 ('5f', 'Mama, umiiyak: "Tama na!"', 'Lamay (gabi)'),
 ('5g', 'Naalala ni Gab ang lata', 'Lamay (gabi)'),
 ('6a', 'Binuksan ni Gab ang lata sa harap nilang lahat', 'Lamay (gabi)'),
 ('6b', 'INSERT: tatlong sobre + passbook', 'Insert'),
 ('6c', 'Binasa ni Gab ang sulat', 'Lamay (gabi)'),
 ('6d', 'INSERT: sulat ni Lola, pahina 1', 'Insert · sulat'),
 ('6e', 'Tito Ben, natigilan', 'Lamay (gabi)'),
 ('6f', 'Tita Lorna, napaiyak', 'Lamay (gabi)'),
 ('6g', 'Mama, hawak ang passbook', 'Lamay (gabi)'),
 ('6h', 'INSERT: sulat ni Lola, huling pahina', 'Insert · sulat'),
 ('6i', 'Si Gab, tawa at iyak sa "sampalok"', 'Lamay (gabi)'),
 ('7a', 'Katahimikan sa lamay, wide', 'Lamay (gabi)'),
 ('7b', 'Lumapit si Ben kay Lorna', 'Lamay (gabi)'),
 ('7c', 'Ben: "Sorry, Lorna"', 'Lamay (gabi)'),
 ('7d', 'Lorna: "Kuya, miss na kita"', 'Lamay (gabi)'),
 ('7e', 'Niyakap ni Mama si Gab', 'Lamay (gabi)'),
 ('7f', 'Mama: "Uuwi na ako, for good"', 'Lamay (gabi)'),
 ('7g', 'Nagluluto si Gab ng sinigang', 'Kusina'),
 ('7h', 'Magkakatabing kumain ang pamilya', 'Sala'),
 ('7i', 'Mangkok sa bakanteng upuan para kay Lola', 'Sala'),
 ('8a', 'Ang bahay ni Lola, tahimik', 'Sala ng bahay'),
 ('8b', 'Ang buong pamilya sa sofa', 'Sala ng bahay'),
 ('8c', 'Si Gab, nakangiti', 'Sala ng bahay'),
 ('8d', 'Si Gab, luha at ngiti', 'Sala ng bahay'),
 ('8e', 'END: phone "Lola ❤ Tumatawag…" — tawagan mo siya', 'Insert · phone'),
]
SEPIA = {'2a','2b','2c','2d','2e','2f','2g','2h','2i'}
CRASH = {'1a','1b','5d','5e'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'lihim-na-sulat-ni-lola_narration.txt')).read().split('\n') if l.strip()]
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

HEADER = """# Ang Lihim na Sulat ni Lola ✉️ (Storyboard, ≈5:00 · 60 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · KWENTONGPAGONG + captions sa final
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Simbang Gabi* at *Seatmate*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/lihim-na-sulat-ni-lola_narration.txt` (iisang boses, emotion tags lang, i-paste agad sa ElevenLabs v3) · `lihim-na-sulat-ni-lola_dialogue.txt` (may label na NARRATOR, BEN, LORNA, MAMA, LOLA, GAB)
**Images:** `storyboards/images_lola/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_lola/2d/out/<shot>.png`

## 🎭 Cast
| Karakter | Itsura | Boses |
|---|---|---|
| **GAB** (27, narrator, apo) | Striped na shirt; itim sa lamay; polo sa opisina | Si Pio (narrator) |
| **LOLA PACING** (85) | Uban na bun, salamin, floral na blusa | Pio → matandang babae, malambing |
| **TITO BEN** (panganay) | Itim na polo, bigote | Pio, mas mababa at magaspang |
| **TITA LORNA** | Itim na blusa, hikaw | Pio → babae, matapang |
| **MAMA / ROSA** (OFW sa Dubai) | Bun, itim sa lamay | Pio → babae, malambot |

## 🌍 Mga set
- **Lamay:** tarp na "PACITA 'PACING' REYES · 1941–2026", kabaong na may larawan, kandila, flower stand na "MAHAL KA NAMIN, LA", monobloc, ilaw sa labas, buwan
- **Bahay ni Lola (alaala, sepia):** sala na may Sto. Niño at family photo, kusinang may kaldero ng sinigang, bakuran, sari-sari store
- **Ospital:** kama, IV pole, monitor, malambot na liwanag sa huling gabi
- **Maynila:** opisina at condo ni Gab; kwarto ni Mama sa abroad
- **Mga insert:** lata ng biskwit (karayom, sinulid, barya → tatlong sobre at passbook), sulat ni Lola, phone na "Lola ❤ Tumatawag…"

## 🎥 Pacing
- Isang shot bawat linya ng narration, mga 4–5 segundo bawat shot; laging gumagalaw ang camera.
- Crash zoom + alog sa **1a, 1b** (sigawan sa hook) at **5d, 5e** (away sa titulo).
- Sepia ang buong Sequence 2 (alaala kay Lola).
- Hindi ipinapakita ang mismong pagkamatay: liwanag at rosaryo lang sa 4g.
- Ang mga oras sa ibaba ay tantiya; itutugma sa mismong boses kapag na-upload na ang mp3.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** sariling malungkot na piano (walang copyright), mas mahina kaysa sa boses. Walang musika sa sigawan (1a–1b, 5d–5f); mainit at buo mula sa sulat (6d) hanggang dulo.
- **SFX:** kuliglig at bulungan sa lamay, ulan sa bubong (alaala), kalansing ng barya sa lata, ring ng phone, monitor sa ospital, kaluskos ng papel.

## 📣 Para sa pag-post
- **Title:** "Nag-away sila sa lamay ni Lola… hanggang binuksan ko ang lata niya | Ang Lihim na Sulat ni Lola"
- **Caption:** "Kung may Lola ka pa… umuwi ka. 🤍 Kumain ka na ba? Tawagan mo siya ngayon. #LihimNaSulatNiLola #KwentongPagong #KwentongPinoy #Lola"
- **Comment bait:** "Ano ang pinaka-hindi mo makakalimutang luto ng Lola mo? 👇"

## ✅ Crew check
- [x] Hook sa unang 15 s (sigawan → lata → "Buksan lang kapag nag-aaway na kayo")
- [x] Mapayapang paalam; walang graphic na eksena
- [x] Walang brand logo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_lola/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Lola Pacing · Next year na lang", "Ang ospital · Ang lamay · Ang sulat", "Ang sulat · Ang patawad · Ang aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Lihim na Sulat ni Lola ✉️</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈5:00 · 60 shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 300) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "lihim-na-sulat-ni-lola.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
