# -*- coding: utf-8 -*-
"""Builds ang-away-sa-hapag.md and images_hapag/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: ANG SIGAW", 2: "ANG TATAY KO (1996)", 3: "ANG PANGAKO", 4: "ANG GABING IYON", 5: "ANG PAG-UWI", 6: "ANG YAKAP", 7: "ANG HULI"}

ACT = [
 ('1a', 'Gabi sa kusina: may lalaking sumisigaw, nakaturo pababa (hindi pa kita kung sino)', 'Kusina'),
 ('1b', 'Insert: natapong gatas sa mesa, tumutulo sa gilid', 'Insert'),
 ('1c', 'OTS · Si JR, galit na galit ang mukha', 'Kusina'),
 ('1d', 'Si Gab (5), nanginginig at umiiyak sa harap ng natapong gatas', 'Kusina'),
 ('2a', 'ALAALA 1996: tahimik na kusina, batang JR sa bangko', 'Kusina (1996)'),
 ('2b', 'Si Papa, naka-work shirt, galing construction, matigas ang mukha', 'Kusina (1996)'),
 ('2c', 'Hapunan: tatlo sa mesa, walang nagsasalita', 'Kusina (1996)'),
 ('2d', 'Batang JR, natapon ang gatas', 'Kusina (1996)'),
 ('2e', 'Sumigaw si Papa, nakaturo', 'Kusina (1996)'),
 ('2f', 'Batang JR, nakaupo sa sulok, nakatakip ang bibig', 'Kusina (1996)'),
 ('2g', 'Batang JR, inaabot si Papa; tumalikod si Papa', 'Kusina (1996)'),
 ('2h', 'Batang JR, proud na itinataas ang report card (89)', 'Kusina (1996)'),
 ('2i', 'OTS · Si Papa, hawak ang report card, malamig ang tingin', 'Kusina (1996)'),
 ('2j', 'Teen JR sa court, may hawak na bola, bakanteng upuan', 'Covered court'),
 ('2k', 'Gabi: magkaharap sina teen JR at Papa, nakakuyom ang kamao', 'Kusina (gabi)'),
 ('2l', 'Sumigaw si teen JR, umiiyak, nakaturo', 'Kusina (gabi)'),
 ('2m', 'Umalis si JR na may bag; si Mama sa gate', 'Bakuran at gate'),
 ('3a', 'Kasal nina JR at Ana sa simbahan, may confetti', 'Simbahan'),
 ('3b', 'Ospital: buhat ni JR ang sanggol na si Gab, tawa at iyak', 'Ospital'),
 ('3c', 'CU · Si JR, bumubulong ng pangako sa sanggol', 'Ospital'),
 ('3d', 'Phone: missed calls mula kay "Papa"', 'Phone'),
 ('4a', 'Insert: memo ng pagsasara ng kumpanya (CLOSURE)', 'Insert'),
 ('4b', 'Insert: patong-patong na bayarin', 'Insert'),
 ('4c', 'Hapunan: JR, Ana at Gab sa mesa, tahimik', 'Kusina'),
 ('4d', 'CU · Si JR, nakakunot ang noo, pagod', 'Kusina'),
 ('4e', 'CRASH ZOOM · Sumigaw si JR, nakaturo', 'Kusina'),
 ('4f', 'Tumakbo si Gab kay Ana, nagtago sa likod niya', 'Kusina'),
 ('4g', 'Si JR sa salamin; anino ni Papa ang nakatingin pabalik', 'Kusina'),
 ('4h', 'OTS · Si Ana, yakap si Gab, nasasaktan', 'Kusina'),
 ('4i', 'Si JR, nakaupo sa sahig sa tabi ng natapong gatas, umiiyak', 'Kusina'),
 ('5a', 'Pag-uwi sa probinsya: naglalakad si JR na may bag', 'Bakuran'),
 ('5b', 'Si Papa sa beranda: payat, puti ang buhok, nag-aayos ng radyo', 'Bakuran'),
 ('5c', 'OTS · Si Papa, nakita si JR', 'Bakuran'),
 ('5d', 'CRASH ZOOM · Gulat si Papa: "JR?"', 'Bakuran'),
 ('5e', 'Magkatabi sa bangko, tahimik', 'Bakuran'),
 ('5f', 'OTS · Si JR, nagtatanong, nanginginig ang boses', 'Bakuran'),
 ('5g', 'CU · Si Papa, matagal na tahimik', 'Bakuran'),
 ('5h', 'OTS · Si Papa, nagkukuwento tungkol sa sariling tatay', 'Bakuran'),
 ('5i', 'ALAALA 1998: si Papa, mag-isa sa mesa nang alas-dos, umiiyak', 'Kusina (1998)'),
 ('5j', 'ECU · Si Papa, umiiyak: "Takot din ako"', 'Bakuran'),
 ('5k', 'Kwarto: inilabas ni Papa ang lumang kahon', 'Kwarto ni Papa'),
 ('5l', 'Insert: mga report card at litrato ng laro, kuha sa labas ng bakod', 'Insert'),
 ('5m', 'ALAALA: si Papa sa likod ng bakod, nanonood ng laro', 'Covered court'),
 ('6a', 'Nagyakap sina JR at Papa', 'Kwarto ni Papa'),
 ('6b', 'OTS · Si Papa, umiiyak: "Ako na ang huli, ha?"', 'Kwarto ni Papa'),
 ('7a', 'Pag-uwi: lumuhod si JR sa harap ni Gab', 'Kusina'),
 ('7b', 'CU · Si JR, umiiyak, humihingi ng tawad', 'Kusina'),
 ('7c', 'Niyakap ni Gab si JR', 'Kusina'),
 ('7d', 'CU · Si Gab: "Ako rin, natatapon minsan."', 'Kusina'),
 ('7e', 'Natapon ulit ang gatas; natawa si JR at sabay nilang pinunasan', 'Kusina'),
 ('7f', 'Linggo: tatlong henerasyon sa hapag', 'Kusina'),
 ('7g', 'Si Papa ang nakatapon ng gatas; tawanan', 'Kusina'),
 ('7h', 'CU · Si JR, nakangiti at tahimik', 'Kusina'),
 ('7i', 'Kumakain at nagtatawanan ang pamilya', 'Kusina'),
 ('7j', 'Pull-back: ang buong hapag, mainit na ilaw', 'Kusina'),
]
SEPIA = {'2a','2b','2c','2d','2e','2f','2g','2h','2i','2j','2k','2l','2m','5i','5m'}
CRASH = {'1a','2e','2l','4e','5d'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'ang-away-sa-hapag_narration.txt')).read().split('\n') if l.strip()]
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

HEADER = """# Ang Away sa Hapag 🥛 (Storyboard, ≈4:00 · 55 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Utang na Loob* at *Si Mama at ang TikTok*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/ang-away-sa-hapag_narration.txt` (iisang boses, si JR ang nagkukuwento, emotion tags lang) · `ang-away-sa-hapag_dialogue.txt` (may label na JR, PAPA, ANA, GAB para sa ElevenLabs Text to Dialogue) · ≈ 4:00
**Images:** `storyboards/images_hapag/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_hapag/2d/out/<shot>.png`
**Hook (0–10 s):** Sigaw sa dilim: "ANO BA?! Wala kang ingat!" Akala ng manonood, ang tatay ang sumisigaw. "Kilala ko ang boses na 'yan. Boses 'yan ng tatay ko… Pero hindi siya ang sumigaw. **Ako.** At ang batang nanginginig sa harap ko… **anak ko.**"
**Curiosity:** Paano naging katulad ni JR ang tatay na kinamuhian niya? At ano ang isasagot ni Papa? Sinasagot sa 5f–5m.
**Twist:** Takot din pala si Papa. Nawalan siya ng trabaho noong '98, at mas malala pa ang tatay niya. At nandoon pala siya sa bawat laro ni JR, sa likod ng bakod.
**Aral:** Hindi mo kailangang ulitin ang sugat na minana mo. Intindihin kung saan ito nanggaling, para ikaw na ang huli.

Legend: 🎥 camera · 🎬 aksyon · 🧰 set · 🎙️ VO
**Color script:** hook = madilim at malamig · 1996 = sepia · bagong pamilya = maliwanag · ang sigaw = madilim ulit · probinsya = maputlang hapon · yakap at huling hapag = mainit at gintong ilaw

---

## 🎭 Cast
| Karakter | Itsura |
|---|---|
| **JR** (34, narrator) | Bagong tatay, nawalan ng trabaho · gray na polo; bata (7) at teen (18) sa alaala |
| **PAPA** | Dating foreman sa construction · orange na work shirt noong 1996 · ngayon payat, puti ang buhok, naka-salamin |
| **MAMA** | Tahimik, nasa alaala lang |
| **ANA** | Asawa ni JR |
| **GAB** (5) | Anak ni JR |

## 🌍 Mga set (detalyado, kita kahit sa close-up)
| Set | Detalye |
|---|---|
| **Kusina / hapag** | Tiles, kalan at LPG, ref na may magnet, Sto. Niño, orasan, mesang may plastic na floral, aparador na may salamin |
| **Bakuran at beranda** | Gate, sampayan, halaman, bangko, lumang radyo |
| **Kwarto ni Papa** | Banig, istante, litrato ng pamilya, lumang kahon sa ilalim ng kama |
| **Covered court** | Ring, bleachers, bakod na alambre |
| **Simbahan at ospital** | Kasal; pagsilang ni Gab |

## 🎥 Camera at pacing
- **55 shots, mga 4 na segundo bawat isa**: isang shot bawat linya ng narration.
- **Crash zoom + alog** sa bawat sigaw (1a, 2e, 2l, 4e) at sa gulat ni Papa (5d). **Dutch angle** sa away.
- **Over-the-shoulder** sa mga usapan nina JR at Papa; **ECU** sa luha; **pull-back** sa huling hapag.
- **Parallel shots:** pareho ang anggulo ng gatas noong 1996 (2d–2f) at ng gatas ni Gab (1b–1d, 4e–4f), para makita ng manonood na umuulit ang kasaysayan.
- Tantiya lang ang mga oras; itutugma sa mismong narration kapag nasa amin na ang mp3.

## ⚠️ Sensitibong tema
- Sigaw lang ang ipinapakita; walang pisikal na pananakit. Binabanggit lang na "nananakit" ang lolo ni JR, walang eksena.
- Walang namamatay.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na score: walang music sa mga sigaw, mabagal na piano sa 1996, tahimik sa probinsya, mainit at buo mula sa yakap hanggang dulo.
- **SFX:** baso at gatas na natatapon, kutsara at tinidor, sigaw na may echo, pinto, ringtone ng missed calls, kuliglig sa probinsya, kaluskos ng kahon, tawanan sa hapag.

## 📣 Para sa pag-post
- **Title:** "Sinigawan ko ang anak ko… at boses ng tatay ko ang lumabas"
- **Caption:** "Hindi mo kailangang ulitin ang sugat na minana mo. Para ikaw na ang huli. 🤍 #AngAwaySaHapag #Tatay #KwentongPinoy"
- **Comment bait:** "May nakuha ka rin bang ugali sa magulang mo na pinangako mong hindi mo gagayahin? 👇"

## ✅ Crew check
- [x] Hook sa unang 10 s (sigaw → "Ako." → "anak ko")
- [x] Relatable sa lalaking 25–34: bagong tatay, nawalan ng trabaho, minanang ugali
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
        out.append(f"![{s['id']}](images_hapag/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Ang tatay ko (1996)", "Ang pangako · Ang gabing iyon · Ang pag-uwi", "Ang pag-uwi · Ang yakap · Ang huli"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Away sa Hapag 🥛</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · 55 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "ang-away-sa-hapag.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
