# -*- coding: utf-8 -*-
"""Builds ang-huling-bus-pauwi.md and images_bus/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: ISANG UPUAN NA LANG", 2: "SI BEN", 3: "ANG LOLA", 4: "ANG DESISYON", 5: "NOCHE BUENA SA TERMINAL", 6: "BUMALIK ANG BUS", 7: "PAG-UWI", 8: "ANG ARAL"}

ACT = [
 ('1a', 'DRONE: terminal sa gabi, tumatakbo si Ben at si Lola', 'Terminal (gabi)'),
 ('1b', 'Sumisigaw ang konduktor sa tabi ng bus', 'Terminal (gabi)'),
 ('1c', 'INSERT: departure board "1 SEAT LEFT"', 'Insert'),
 ('1d', 'Sabay inabot nina Ben at Lola ang bintana ng tiket', 'Terminal · ticket booth'),
 ('1e', 'Close-up: si Ben, hawak ang pera', 'Terminal · ticket booth'),
 ('2a', 'Si Ben, pagod, sa barracks malapit sa site', 'Paupahan'),
 ('2b', 'Mag-isa sa kwarto, hawak ang litrato ng pamilya', 'Kwarto (gabi)'),
 ('2c', 'INSERT: sobreng "PAUWI" na may ipon', 'Insert'),
 ('2d', 'INSERT: video call ni Mika', 'Insert · phone'),
 ('2e', 'Ben, nakangiti sa phone: "Promise"', 'Kwarto (gabi)'),
 ('2f', 'Bumili ng laruang trak sa tindahan', 'Sari-sari store'),
 ('2g', 'Alas-nuwebe na nang iabot ang sweldo', 'Opisina ng site (gabi)'),
 ('2h', 'Tumatakbo papuntang terminal', 'Kalsada (gabi)'),
 ('3a', 'Hingal na dumating sa terminal', 'Terminal (gabi)'),
 ('3b', 'Sabay sa bintana: si Ben at si Lola', 'Terminal · ticket booth'),
 ('3c', 'INSERT: kamay ni Lola, nagbibilang ng barya', 'Insert'),
 ('3d', 'Lola: "Iha, kulang ba?"', 'Terminal · ticket booth'),
 ('3e', 'INSERT: kahon ng bibingka "Para kay Baby Ella"', 'Insert'),
 ('3f', 'Lola, naluluha: "Unang Pasko ng apo ko"', 'Terminal · ticket booth'),
 ('3g', 'INSERT: ang huling tiket, SEAT 44', 'Insert'),
 ('3h', 'Ben, nag-iisip, hawak ang mga regalo', 'Terminal · ticket booth'),
 ('3i', 'Over-the-shoulder: si Lola, pagod', 'Terminal · ticket booth'),
 ('4a', 'Iniabot ni Ben ang tiket kay Lola', 'Terminal · ticket booth'),
 ('4b', 'Lola: "E ikaw, iho?"', 'Terminal · ticket booth'),
 ('4c', 'Ben, nakangiti: "May susunod pa po"', 'Terminal · ticket booth'),
 ('4d', 'INSERT: board "DEPARTED · wala nang susunod"', 'Insert'),
 ('4e', 'Umaalis ang bus sa gabi', 'Highway (gabi)'),
 ('4f', 'Wide: tahimik na terminal, si Ben mag-isa sa bangko', 'Terminal (gabi)'),
 ('4g', 'Tinawagan si Mika', 'Terminal · bangko'),
 ('4h', 'Ben, umiiyak sa phone', 'Terminal · bangko'),
 ('4i', 'INSERT: video call, umiiyak si Mika', 'Insert · phone'),
 ('4j', 'Close-up: humihikbi si Ben', 'Terminal · bangko'),
 ('5a', 'DRONE: hatinggabi, paputok sa malayo', 'Terminal (gabi)'),
 ('5b', 'Pandesal at kape sa bangko', 'Terminal · bangko'),
 ('5c', 'Tumabi si Mang Kanor, may kape', 'Terminal · bangko'),
 ('5d', 'Kanor: "Merry Christmas, iho"', 'Terminal · bangko'),
 ('5e', 'Ben, hawak ang laruang trak', 'Terminal · bangko'),
 ('6a', 'May ilaw na papalapit', 'Terminal (gabi)'),
 ('6b', 'Bumalik ang bus', 'Highway (gabi)'),
 ('6c', 'Drayber: "Sakay na!" crash zoom', 'Terminal (gabi)'),
 ('6d', 'Ben, tawa at iyak', 'Terminal (gabi)'),
 ('6e', 'Sa loob ng bus: ibinigay ng konduktor ang upuan', 'Loob ng bus'),
 ('6f', 'Konduktor: "Sanay akong tumayo, pre"', 'Loob ng bus'),
 ('6g', 'Si Lola, nakangiti, hawak ang bibingka', 'Loob ng bus'),
 ('6h', 'Lola: "Hindi ako papayag na ako lang ang uuwi"', 'Loob ng bus'),
 ('6i', 'Palakpakan: "Merry Christmas!"', 'Loob ng bus'),
 ('7a', 'Bus sa bundok, alas-dos ng madaling-araw', 'Highway (gabi)'),
 ('7b', 'Sinalubong si Lola ng anak at ni Baby Ella', 'Terminal sa Bukidnon'),
 ('7c', 'Lola: "Apo ko… sa wakas"', 'Terminal sa Bukidnon'),
 ('7d', 'Kumaway si Lola: "Salamat, iho"', 'Terminal sa Bukidnon'),
 ('7e', 'Sakay ng habal-habal pauwi', 'Kalsada (gabi)'),
 ('7f', 'Parol sa bahay, gising pa si Mika', 'Bakuran (madaling-araw)'),
 ('7g', 'Mika: "PAPA!"', 'Bakuran (madaling-araw)'),
 ('7h', 'Yakapan ng buong pamilya', 'Bakuran (madaling-araw)'),
 ('7i', 'Noche Buena nang alas-tres ng umaga', 'Kusina'),
 ('8a', 'Bus sa bundok sa ilalim ng mga bituin', 'Highway (gabi)'),
 ('8b', 'Ang bakanteng bangko sa terminal', 'Terminal (umaga)'),
 ('8c', 'Alaala: si Ben at si Lola sa bus', 'Loob ng bus'),
 ('8d', 'Si Ben, tinutulungan ang isang Lolo sa terminal', 'Terminal (umaga)'),
 ('8e', 'END: bus sa bukang-liwayway, pull-back', 'Highway (madaling-araw)'),
]
SEPIA = set()
CRASH = {'1b','6c'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'ang-huling-bus-pauwi_narration.txt')).read().split('\n') if l.strip()]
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

HEADER = """# Ang Huling Bus Pauwi 🚌🎄 (Storyboard, ≈4:00 · 60 shots)

**Format:** 9:16 at 16:9 · 30 fps · may narration · KWENTONGPAGONG + captions + end screen sa final
**Style:** flat **2D cartoon**, detalyadong set at ilaw, wide na kuha (buong katawan) bilang default. Sinusunod ang `reference/STYLE_BIBLE.md` at ang skill.
**Narration:** `storyboards/ang-huling-bus-pauwi_narration.txt` (iisang boses, emotion tags lang, i-paste agad sa ElevenLabs v3) · `ang-huling-bus-pauwi_dialogue.txt` (may label: NARRATOR, BEN, LOLA, MIKA, KONDUKTOR, DRAYBER, KANOR)
**Images:** `storyboards/images_bus/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_bus/2d/out/<shot>.png`

## 🎭 Cast
| Karakter | Itsura | Boses |
|---|---|---|
| **BEN** (34, narrator) | Construction worker, kahel na shirt, bimpo sa leeg | Si Pio (narrator) |
| **LOLA** (78) | Uban na bun, salamin, floral na blusa, may kahon ng bibingka | Pio → matandang babae, nanginginig |
| **MIKA** (7) | Anak ni Ben | Pio → batang babae |
| **KONDUKTOR** | Asul na polo, ID lanyard | Pio, mas mataas at masigla |
| **DRAYBER** | Dilaw na shirt, bimpo | Pio, magaspang |
| **MANG KANOR** (60s) | Guwardiya, navy na uniporme, bigote | Pio → matandang lalaki, malambing |
| **Pamilya ni Ben** | Asawa, si Jun-jun (5) | (walang linya) |
| **Anak ni Lola + Baby Ella** | Pink na blusa, karga ang sanggol | (walang linya) |

## 🌍 Mga set
- **Terminal (gabi):** bubong na may ilaw, departure board, mga bus na "BUKIDNON", ticket booth na "BUKIDNON · ₱450", bangko
- **Barracks, kwarto at sari-sari store** ni Ben sa CDO; opisina ng site
- **Loob ng bus:** upuan, kurtina, rack ng bag, reading light; **highway** sa bundok na may pine trees at bituin
- **Bahay ni Ben sa Bukidnon:** bakuran na may parol, kusina na may spaghetti
- **Mga insert:** departure board, sobreng "PAUWI", video call ni Mika, barya ni Lola, kahon ng bibingka, tiket "SEAT 44"

## 🎥 Pacing at camera
- Isang shot bawat linya, mga 4 na segundo bawat isa; laging gumagalaw ang camera.
- **Hook:** drone pababa sa terminal (1a), crash zoom sa konduktor (1b), close-up kay Ben (1e).
- **Wide na kuha** bilang default; close-up lang sa hook at sa pinakamabigat na linya (4j).
- **Crash zoom:** 1b at 6c (bumalik ang bus). **Whip pan** papunta sa Bukidnon (7a). **Pull-back** sa dulo (8e).
- Ang mga oras sa ibaba ay tantiya; itutugma sa mismong boses kapag na-upload na ang mp3.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** sariling malambing na piano na may Paskong himig (walang copyright), mas mahina kaysa sa boses. Malungkot mula 4d hanggang 5e; masaya at buo mula 6b hanggang dulo.
- **SFX:** ingay ng terminal, makina ng bus, busina, barya, ring ng video call, paputok sa malayo, palakpakan sa bus, kuliglig sa Bukidnon.

## 📣 Para sa pag-post
- **Title:** "Isang upuan na lang sa huling bus pauwi. Ibinigay ko kay Lola… | Ang Huling Bus Pauwi"
- **Caption:** "Ibinigay ko ang upuan. Akala ko, mawawalan ako ng Pasko… 🚌🎄 #AngHulingBusPauwi #KwentongPagong #PaskongPinoy #KwentongPinoy"
- **Comment bait:** "Ano ang pinakamahirap mong biyahe pauwi tuwing Pasko? 👇"

## ✅ Crew check
- [x] Hook sa unang 15 s (huling bus → isang upuan → dalawang gustong umuwi)
- [x] Walang namamatay; masaya ang dulo
- [x] Walang brand logo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_bus/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Ben · Ang Lola", "Ang desisyon · Noche Buena sa terminal · Bumalik ang bus", "Bumalik ang bus · Pag-uwi · Ang aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Huling Bus Pauwi 🚌🎄</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · 60 shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "ang-huling-bus-pauwi.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
