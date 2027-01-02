# -*- coding: utf-8 -*-
"""Builds ang-recitation.md and images_recitation/storyboard.html from one shot list.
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

SEQ = {1: "HOOK: ANG ENTABLADO", 2: "SI BEN", 3: "ANG RECITATION", 4: "SA DULO NG HALLWAY", 5: "ANG DECLAMATION", 6: "ANG PAALAM AT ANG PAGLAKI", 7: "ANG ENTABLADO", 8: "ANG ARAL"}

ACT = [
 ('1a', 'Wide mula sa stage: 2,000 na manonood, si Ma\'am Lorna sa harap na upuan', 'Bulwagan (gabi)'),
 ('1b', 'Close-up: si Ben, nanginginig ang kamay sa mikropono', 'Entablado'),
 ('1c', 'Wide: si Ben mag-isa sa entablado, LED screen sa likod', 'Entablado'),
 ('1d', 'FLASHBACK: batang Ben, nauutal sa recitation, crash zoom', 'Classroom (alaala)'),
 ('1e', 'Tawanan ng buong klase, crash zoom + alog', 'Classroom (alaala)'),
 ('1f', 'Close-up: matandang Ma\'am Lorna sa harap na upuan, hawak ang lapis', 'Bulwagan (gabi)'),
 ('2a', 'Batang Ben sa bahay, hawak ang notebook', 'Bahay (alaala)'),
 ('2b', 'Close-up: alam niya ang sagot pero hindi lumalabas', 'Classroom (alaala)'),
 ('2c', 'Tinutukso ni Jun: "B-b-b-Ben!"', 'Hallway (alaala)'),
 ('2d', 'Close-up: umiiyak si Ben', 'Hallway (alaala)'),
 ('2e', 'Nagtataas ng kamay ang lahat, si Ben sa pinakalikod', 'Classroom (alaala)'),
 ('2f', 'Si Mama, labandera, pagod pag-uwi', 'Bakuran (alaala)'),
 ('2g', 'Mama: "Mabagal lang ang dila mo, hindi ang utak mo"', 'Bahay, gabi (alaala)'),
 ('2h', 'Si Ben, malungkot sa upuan', 'Classroom (alaala)'),
 ('3a', 'Dumating si Ma\'am Lorna, bagong guro', 'Classroom (alaala)'),
 ('3b', 'Close-up: "Magandang umaga, mga anak!"', 'Classroom (alaala)'),
 ('3c', 'Tinawag si Ben, gulat sa likod', 'Classroom (alaala)'),
 ('3d', 'Ma\'am: "Ano ang kabisera ng Pilipinas?"', 'Classroom (alaala)'),
 ('3e', 'Tumayo si Ben, pawis', 'Classroom (alaala)'),
 ('3f', 'Extreme close-up: "M-M-M-Ma…" crash zoom', 'Classroom (alaala)'),
 ('3g', 'Tawanan, ginaya ni Jun, crash zoom + alog', 'Classroom (alaala)'),
 ('3h', 'Tumakbo si Ben palabas, umiiyak', 'Hallway (alaala)'),
 ('4a', 'Si Ben sa sahig sa dulo ng hallway', 'Hallway (alaala)'),
 ('4b', 'Umupo si Ma\'am Lorna sa tabi niya', 'Hallway (alaala)'),
 ('4c', 'Over-the-shoulder: "Alam mo ang sagot, \'di ba?"', 'Hallway (alaala)'),
 ('4d', 'Close-up: tumango si Ben', 'Hallway (alaala)'),
 ('4e', '"Huminga ka. Hihintayin kita."', 'Hallway (alaala)'),
 ('4f', 'Extreme close-up: unang beses may naghintay sa kanya', 'Hallway (alaala)'),
 ('4g', 'Recess: sila lang dalawa sa classroom', 'Classroom (alaala)'),
 ('4h', 'Kumakanta ng mga salita', 'Classroom (alaala)'),
 ('4i', 'INSERT: lapis na tumatapik sa mesa, "TAK! TAK! TAK!"', 'Insert'),
 ('4j', 'INSERT: notebook na "Mga salitang kaya ko na"', 'Insert'),
 ('5a', 'Pebrero: inanunsyo ni Ma\'am ang contest', 'Classroom (alaala)'),
 ('5b', 'INSERT: pisara ng declamation contest, pangalan ni Ben', 'Insert'),
 ('5c', 'Galit at umiiyak si Ben: "Bakit n\'yo ako isinali?"', 'Hallway (alaala)'),
 ('5d', 'Over-the-shoulder: "Ipinapakita ko lang ang nakikita ko sa\'yo"', 'Hallway (alaala)'),
 ('5e', 'Wide: covered court, si Mama at si Ma\'am sa upuan', 'Covered court (alaala)'),
 ('5f', 'Si Ben sa stage', 'Covered court (alaala)'),
 ('5g', 'Extreme close-up: "A-a-ang…" crash zoom', 'Covered court (alaala)'),
 ('5h', 'May tumawa sa audience', 'Covered court (alaala)'),
 ('5i', 'Close-up: si Ma\'am, tak, tak, tak', 'Covered court (alaala)'),
 ('5j', 'Pumikit si Ben, huminga', 'Covered court (alaala)'),
 ('5k', '"Ang kabataan… ang pag-asa ng bayan."', 'Covered court (alaala)'),
 ('5l', 'Wide: tahimik ang buong court', 'Covered court (alaala)'),
 ('5m', 'Tumayo si Jun at unang pumalakpak', 'Covered court (alaala)'),
 ('5n', 'Close-up: tawa at iyak si Ben', 'Covered court (alaala)'),
 ('6a', 'Paalam kay Ma\'am Lorna, pisara: "PAALAM"', 'Classroom (alaala)'),
 ('6b', 'Iniabot ni Ma\'am ang lapis', 'Hallway (alaala)'),
 ('6c', 'INSERT: papel na "Hihintayin kita"', 'Insert'),
 ('6d', 'High school: debate', 'Classroom (2012)'),
 ('6e', 'INSERT: limang "NOT HIRED"', 'Insert'),
 ('6f', 'Si Ben sa condo, binubuksan ang lumang notebook', 'Condo (gabi)'),
 ('6g', 'Wide: si Ben bilang speaker sa school tour', 'Entablado'),
 ('7a', 'Natagpuan ni Ben si Ma\'am sa Bukidnon', 'Bakuran'),
 ('7b', 'INSERT: VIP ticket "Para kay Ma\'am Lorna"', 'Insert'),
 ('7c', 'Bumalik sa entablado: kinakabahan si Ben', 'Entablado'),
 ('7d', 'Extreme close-up: "M-m-magandang…" crash zoom', 'Entablado'),
 ('7e', 'Wide: tahimik ang 2,000, naghihintay', 'Bulwagan'),
 ('7f', 'Close-up: si Ma\'am, tak, tak, tak', 'Bulwagan'),
 ('7g', '"Ma\'am… hinintay n\'yo ako."', 'Entablado'),
 ('7h', 'Ikinuwento ni Ben ang lahat, LED: "GRADE 5 · 2006"', 'Entablado'),
 ('7i', '"Ma\'am, puwede po ba kayong umakyat?"', 'Entablado'),
 ('7j', 'Standing ovation, umakyat si Ma\'am', 'Bulwagan'),
 ('7k', 'Ma\'am: "Tinuruan lang kitang huwag matakot."', 'Entablado'),
 ('7l', 'Yakap sa harap ng 2,000, LED: "SALAMAT PO, MA\'AM LORNA"', 'Entablado'),
 ('8a', 'Alaala: si Ma\'am at batang Ben sa classroom', 'Classroom (alaala)'),
 ('8b', 'Magkatabi sa entablado, LED: "HIHINTAYIN KITA"', 'Entablado'),
 ('8c', 'End card: "Sino ang Ma\'am o Sir na hindi mo makakalimutan?"', 'End card'),
]
SEPIA = {i for i, _, s in ACT if 'alaala' in s or i in ('4i', '4j', '5b', '6c')}
CRASH = {'1d', '1e', '3f', '3g', '5g', '7d'}

def build():
    import re
    vo = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(os.path.join(SB, 'ang-recitation_narration.txt')).read().split('\n') if l.strip()]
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

HEADER = """# Ang Recitation ✏️ (Storyboard, ≈5:00 · 68 shots)

**Format:** **16:9 · 1920×1080** · 30 fps · may narration · KWENTONGPAGONG + captions sa final
**Style:** flat **2D cartoon**, parehong set at character texture ng ibang kuwento, landscape na ang framing. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/ang-recitation_narration.txt` (iisang boses, emotion tags lang, i-paste agad sa ElevenLabs v3) · `ang-recitation_dialogue.txt` (may label na NARRATOR, BATANG BEN, JUN, MAMA, MA'AM LORNA, MA'AM LORNA (MATANDA), BEN)
**Images:** `storyboards/images_recitation/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_recitation/2d/out/<shot>.png`

## 🎭 Cast
| Karakter | Itsura | Boses |
|---|---|---|
| **BEN** (30, narrator) | Navy na blazer sa entablado; asul na polo sa bahay | Si Pio (narrator) |
| **BATANG BEN** (Grade 5) | Puting uniporme, may tuft na buhok, nauutal | Pio → bata, nauutal |
| **MA'AM LORNA** (bata pa) | Rosas na blusa, bun, hikaw | Pio → babae, malambing pero matatag |
| **MA'AM LORNA** (retirado) | Uban na kulot, salamin, floral | Pio → matandang babae |
| **MAMA** (labandera) | Asul na damit, bun | Pio → babae, pagod pero malambing |
| **JUN** (kaklase) | Uniporme, spiky na buhok | Pio → bata, mapang-asar |

## 🌍 Mga set
- **Bulwagan (ngayon):** entablado na may pulang kurtina, LED screen ("ANG BOSES NA HINDI SUMUKO"), podium, spotlight; view mula sa stage: 2,000 manonood, EXIT signs, harap na upuan ni Ma'am
- **Eskwela (alaala, sepia):** classroom na may pisara ("ARALING PANLIPUNAN"), armchair, orasan; hallway na may lockers; covered court na may banner na "DECLAMATION CONTEST 2006"
- **Bahay:** sala ni Mama, bakuran na may sampayan; condo ni Ben; bakuran ni Ma'am sa Bukidnon
- **Mga insert:** lapis na tumatapik ("TAK!"), notebook na "Mga salitang kaya ko na", papel na "Hihintayin kita", limang "NOT HIRED", VIP ticket

## 🎥 Pacing
- Isang shot bawat linya ng narration, mga 4–5 segundo bawat shot; laging gumagalaw ang camera.
- **Motif:** ang lapis at "tak, tak, tak": 1f → 4i → 5i → 6c → 7f. Ito ang nagbubuklod sa simula at dulo.
- Crash zoom + alog sa mga pagkautal at tawanan: **1d, 1e, 3f, 3g, 5g, 7d**.
- Sepia ang lahat ng alaala sa eskwela (Grade 5).
- Ang mga oras sa ibaba ay tantiya; itutugma sa mismong boses kapag na-upload na ang mp3.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** sariling malambing na piano (walang copyright), mas mahina kaysa sa boses. Walang musika sa mga pagkautal (1d, 3f, 5g, 7d); mainit at buo mula 5k (natapos ang piyesa) at mula 7g hanggang dulo.
- **SFX:** tawanan ng bata, bell ng eskwela, tak-tak ng lapis, palakpakan sa court, bulungan at standing ovation sa bulwagan, feedback ng mikropono sa 7c.

## 📣 Para sa pag-post
- **Title:** "Pinagtawanan ako ng buong klase. Si Ma'am lang ang hindi tumawa. | Ang Recitation"
- **Caption:** "Isang guro lang ang kailangan para maniwala ka sa sarili mo. ✏️ Sino ang Ma'am o Sir na hindi mo makakalimutan? I-tag mo siya. #AngRecitation #KwentongPagong #KwentongPinoy #Teacher"
- **Comment bait:** "I-tag ang Ma'am o Sir na naniwala sa'yo noon. 👇"

## ✅ Crew check
- [x] Hook sa unang 20 s (2,000 tao → flashback ng tawanan → "nasa harap na upuan siya")
- [x] Walang namamatay; masaya at mainit ang dulo
- [x] Walang brand logo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_recitation/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Ben · Ang recitation", "Sa dulo ng hallway · Ang declamation", "Ang paalam · Ang entablado · Ang aral"]
    return """<!doctype html>
<html><head><meta charset="utf-8">
<style>
  body{margin:0;background:#e9e4da;font-family:Georgia,serif;color:#222}
  .sheet{width:2200px;padding:28px 34px 34px;box-sizing:border-box;background:#f6f2ea}
  .sheet h1{margin:0 0 4px;font-size:30px}
  .sheet .sub{margin:0 0 20px;color:#666;font-size:16px;font-family:Arial,sans-serif}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Recitation ✏️</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 16:9 · ≈5:00 · 68 shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 300) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "ang-recitation.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
