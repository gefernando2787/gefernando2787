# -*- coding: utf-8 -*-
"""Builds hindi-kita-tatay.md and images_tatay/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: HINDI KITA TATAY", 2: "SI MANG RAMON", 3: "ANG SIGAW", 4: "ANG GRADUATION", 5: "ANG MGA RESIBO", 6: "SA TERMINAL", 7: "PARA SA PAPA KO"}

ACT = [
 ('1a', 'CRASH ZOOM · Teen Paolo sumisigaw sa gate, gabi', 'Bakuran (gabi)'),
 ('1b', 'OTS: Si Mang Ramon, tahimik na tinatanggap ang sigaw', 'Bakuran (gabi)'),
 ('1c', 'Si Ramon sa tabi ng jeep niya, gabi, pagod', 'Kalye (gabi)'),
 ('1d', 'Paolo ngayon, tulala, hawak ang lumang resibo', 'Kwarto ni Paolo'),
 ('2a', 'Umalis ang tunay na tatay na may bag; umiiyak ang batang Paolo', 'Bakuran (alaala)'),
 ('2b', 'Si Mama naglalabada sa batya', 'Bakuran (alaala)'),
 ('2c', 'Dumating si Mang Ramon sakay ng jeep', 'Bakuran (alaala)'),
 ('2d', 'OTS: "Ikaw si Paolo? Ang laki mo na, ha."', 'Bakuran (alaala)'),
 ('2e', 'Kasal nina Mama at Ramon; hindi ngumingiti si Paolo', 'Simbahan (alaala)'),
 ('2f', 'Hatid sa school, si Paolo sa loob ng jeep', 'Kalsada (alaala)'),
 ('2g', 'Bumaba si Paolo isang kanto bago ang gate', 'Kalsada at school (alaala)'),
 ('2h', 'Ramon iniaabot ang baon', 'Kalsada (alaala)'),
 ('2i', 'OTS: "Hindi ko kailangan." Tumalikod si Paolo', 'Kalsada (alaala)'),
 ('3a', '2 AM, naghihintay si Ramon sa gate, may orasan', 'Bakuran (gabi)'),
 ('3b', 'OTS: "Saan ka galing?"', 'Bakuran (gabi)'),
 ('3c', 'CRASH ZOOM · "HINDI KITA TATAY!" (dutch)', 'Bakuran (gabi)'),
 ('3d', 'Kinabukasan, maaga pa ring namamasada si Ramon', 'Kalsada (umaga)'),
 ('3e', 'Tahimik na hapag; walang tumatawag na "Papa"', 'Kusina'),
 ('4a', 'Engineering sa Maynila, hawak ang "scholarship" letter', 'Campus'),
 ('4b', 'Graduation: si Ramon sa likod, polong hiram, bulaklak sa diyaryo', 'Campus'),
 ('4c', 'Litrato nina Paolo at Mama; si Ramon nasa gilid, labas sa frame', 'Campus'),
 ('4d', 'Ramon naglalakad mag-isa papunta sa bus', 'Kalsada (hapon)'),
 ('5a', 'Engineer na si Paolo; si Bea sa kapihan', 'Kapihan'),
 ('5b', 'OTS: "Love, sino ang maghahatid sa\'yo sa altar?"', 'Kapihan'),
 ('5c', 'Insert: listahan ng entourage, "Mama" lang', 'Insert'),
 ('5d', 'Pag-uwi sa probinsya, may dalang bag', 'Bakuran'),
 ('5e', 'Bakanteng garahe, wala na ang jeep', 'Bakuran'),
 ('5f', 'OTS: Mama: "Matagal na niyang ibinenta \'yan, anak."', 'Bakuran'),
 ('5g', 'Lumang sobre sa aparador ni Mama', 'Kwarto'),
 ('5h', 'Insert: mga resibo, "Bayad ni: RAMON DIZON"', 'Insert'),
 ('5i', 'Mama umiiyak: ibinenta ang jeep noong first year', 'Kwarto'),
 ('5j', 'ECU Mama: "Baka raw hindi mo tanggapin."', 'Kwarto'),
 ('5k', 'Paolo humahagulgol; multo ng sigaw niya sa likod (sepia)', 'Kwarto'),
 ('6a', 'Terminal, 5 PM: Ramon sa bangketa, kumakain ng pandesal', 'Terminal'),
 ('6b', 'CRASH ZOOM · Gulat si Ramon: "Paolo?"', 'Terminal'),
 ('6c', 'OTS: "Bakit hindi mo sinabi?"', 'Terminal'),
 ('6d', 'OTS: "Kailangan ko lang gawin."', 'Terminal'),
 ('6e', 'ECU Ramon: "Basta nakatapos ka."', 'Terminal'),
 ('6f', 'Yakap sa gitna ng usok at busina', 'Terminal'),
 ('7a', 'Insert: binagong listahan, "at Papa ❤"', 'Insert'),
 ('7b', 'Pintuan ng simbahan: Mama at Ramon, naka-barong', 'Simbahan'),
 ('7c', 'OTS: "Ma… Pa… ihatid n\'yo ako."', 'Simbahan'),
 ('7d', 'ECU Ramon: nanginginig, unang beses umiyak', 'Simbahan'),
 ('7e', 'Reception: tumayo si Paolo para sa toast', 'Reception'),
 ('7f', '"Para sa lalaking hindi ko pinili…"', 'Reception'),
 ('7g', '"Para sa Papa ko."', 'Reception'),
 ('7h', 'Palakpakan; si Ramon nakatakip ang mukha', 'Reception'),
 ('7i', 'Bagong jeep sa garahe: "PAPA RAMON"', 'Bakuran'),
 ('7j', 'Paolo, mainit na ilaw', 'Bakuran'),
 ('7k', 'Ramon nakangiti sa tabi ng jeep', 'Bakuran'),
 ('7l', 'Pull-back: ang buong pamilya at ang jeep', 'Bakuran'),
]
SEPIA = {'2a','2b','2c','2d','2e','2f','2g','2h','2i'}
CRASH = {'1a','3c','6b'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'hindi-kita-tatay_narration.txt')).read().split('\n') if l.strip()]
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

HEADER = """# Hindi Kita Tatay 🚐 (Storyboard, ≈4:00 · 51 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Ang Away sa Hapag* at *Utang na Loob*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/hindi-kita-tatay_narration.txt` (iisang boses, si Paolo ang nagkukuwento, emotion tags lang) · `hindi-kita-tatay_dialogue.txt` (may label na PAOLO, RAMON, BEA, MAMA para sa ElevenLabs Text to Dialogue) · ≈ 4:00
**Images:** `storyboards/images_tatay/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_tatay/2d/out/<shot>.png`
**Hook (0–12 s):** Sigaw sa gate: "HINDI KITA TATAY!" → "Labinlimang taon kong isinigaw 'yan sa kanya." → "…sa bawat sigaw ko, **may binabayaran pala siya para sa akin.**" → "Nalaman ko lang… **isang linggo bago ang kasal ko.**"
**Curiosity:** Ano ang binabayaran ni Mang Ramon? Bakit sa kasal pa nalaman? Sinasagot sa 5e–5k (ang mga resibo).
**Twist:** Hindi scholarship ang nagpaaral kay Paolo. Ibinenta ni Ramon ang jeep niya, at nagmaneho ng jeep ng iba, para sa tuition.
**Aral:** Hindi dugo ang sukatan ng pagiging tatay. Tawagin mo na siyang Papa, habang naririnig pa niya.

Legend: 🎥 camera · 🎬 aksyon · 🧰 set · 🎙️ VO
**Color script:** hook = madilim na gabi · pagkabata = sepia · Maynila = maliwanag · resibo = malamig · terminal = gintong hapon · kasal at bagong jeep = mainit na ilaw

---

## 🎭 Cast
| Karakter | Itsura |
|---|---|
| **PAOLO** (31, narrator) | Engineer · blue polo; bata (8–10), teen (16, dark hoodie), college, toga, barong sa kasal |
| **MANG RAMON** | Jeepney driver · sando, driver cap, bigote, towel sa balikat · ngayon uban na, orange na shirt · barong sa kasal |
| **MAMA** | Labandera noon · ngayon may edad na |
| **BEA** | Fiancée ni Paolo |
| **Tunay na tatay** | Nasa alaala lang, paalis na may bag |

## 🌍 Mga set (detalyado, kita kahit sa close-up)
| Set | Detalye |
|---|---|
| **Bakuran / gate / garahe** | Gate, sampayan, halaman, garahe na may "GARAHE" sign at gulong |
| **Kalsada sa probinsya** | Sari-sari, vulcanizing, carinderia, botika, load/GCash, poste at kawad, school gate na "MABABANG PAARALAN" |
| **Jeepney terminal** | Pulang bubong, "JEEPNEY TERMINAL" sign, bangketa, usok |
| **Jeep ni Ramon** | Side-view na jeepney, may "BYAHENG RAMON" at kalaunan "PAPA RAMON" |
| **Campus, kapihan, kwarto, simbahan, reception** | Graduation, proposal, resibo sa aparador, kasal |

## 🎥 Camera at pacing
- **51 shots, mga 4–5 segundo bawat isa**: isang shot bawat linya ng narration.
- **Crash zoom + alog** sa dalawang "HINDI KITA TATAY!" (1a, 3c) at sa gulat ni Ramon sa terminal (6b). **Dutch angle** sa sigaw.
- **Over-the-shoulder** sa mga usapan; **ECU** sa luha nina Mama at Ramon; **pull-back** sa huling eksena.
- **Parallel:** ang 1a at 3c ay iisang sigaw, para bumalik ang manonood sa hook.
- Tantiya lang ang mga oras; itutugma sa mismong narration kapag nasa amin na ang mp3.

## ⚠️ Sensitibong tema
- Sigaw lang, walang pananakit. Walang namamatay.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na score: walang music sa mga sigaw, mabagal na piano sa pagkabata, malamig sa mga resibo, mainit at buo mula sa yakap sa terminal hanggang dulo.
- **SFX:** makina at busina ng jeep, sigaw na may echo, kuliglig, palakpakan sa graduation, kaluskos ng sobre at resibo, ingay ng terminal, kampana ng simbahan, palakpak sa toast.

## 📣 Para sa pag-post
- **Title:** "Labinlimang taon kong sinigawan ang stepfather ko: 'Hindi kita tatay!'"
- **Caption:** "Hindi dugo ang sukatan ng pagiging tatay. Tawagin mo na siyang Papa, habang naririnig pa niya. 🤍 #HindiKitaTatay #KwentongPagong #KwentongPinoy"
- **Comment bait:** "May 'Mang Ramon' ka rin ba sa buhay mo? I-tag mo siya. 👇"

## ✅ Crew check
- [x] Hook sa unang 12 s (sigaw → "may binabayaran pala siya" → "isang linggo bago ang kasal")
- [x] Relatable sa lalaking 25–34: stepfather, kasal, utang na loob
- [x] Walang captions; walang brand logo
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_tatay/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Mang Ramon · Ang sigaw", "Ang graduation · Ang mga resibo · Sa terminal", "Sa terminal · Para sa Papa ko"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Hindi Kita Tatay 🚐</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · 51 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "hindi-kita-tatay.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
