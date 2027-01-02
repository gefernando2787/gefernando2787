# -*- coding: utf-8 -*-
"""Builds kumpleto.md and images_litrato/storyboard.html from one shot list.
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

SEQ = {
    1: "HOOK · ANIM AT TATLO (0:00–0:15)",
    2: "PASKO 1996 (0:15–0:45)",
    3: "TAON-TAON (0:45–1:39)",
    4: "PASKO 2026 (1:39–2:41)",
    5: "ANG ARAL (2:41–3:00)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 7, 'Insert · Dalawang litrato: 1996 at 2026',
   cam='**Slow tilt down** mula 1996 papuntang 2026', light='Mainit na ilaw ng lampara sa mesa',
   act='Sa itaas, ang litrato ng **1996**: anim sila sa pulang sofa (Tatay, Lola, Nanay, at tatlong batang magkakapatid). Sa ibaba, ang **2026**: tatlong magkakapatid na lang, may tatlong maliit na frame sa likod nila. May malalaking numerong **6** at **3** sa gilid', props='Dalawang litrato, mesang kahoy',
   fx='—', vo='PIA: "Disyembre 24, 1996. Anim kami sa litrato. Disyembre 24, 2026… tatlo na lang."',
   music='Music box, isang nota bawat segundo', trans='**Cut**',
   frames=[(0, "Simula"), (3.5, "Gitna")]),
 D('1b', 1, 7, 15, 'WS · Ang bakanteng sofa, 2026',
   cam='**Slow push-in** sa sofa', light='Madilim at maalikabok na sala',
   act='Nakatayo si **Pia** (adult, pink na knit), hawak ang isang lumang frame, nakatingin sa bakanteng sofa. Sa gilid, ang **tripod at lumang film camera** ni Tatay. Nakasabit sa pader ang dose-dosenang litrato', props='Sala 2026, kalendaryong "2026", parol',
   fx='—', vo='PIA: "Tatlumpung taon. Iisang sofa. Iisang litrato tuwing Noche Buena. At ngayong Pasko lang namin nalaman… kung bakit hindi ito pinapalampas ni Tatay." (**curiosity**)',
   music='Music box', trans='**Flash** pabalik sa 1996',
   frames=[(7, "Simula"), (11.0, "Gitna")]),
 D('2a', 2, 15, 23, 'WS · Noche Buena 1996',
   cam='**Truck right** sa buong sala', light='Mainit, Christmas lights, parol',
   act='Maingay na sala: si **Lola Ising** sa sofa, si **Nanay** may dalang bilao ng pansit, nagtatakbuhan ang batang **Joy, Ben at Pia**. Si **Tatay** (striped na polo, bigote) nakaturo sa camera', props='Christmas tree, parol sa capiz na bintana, CRT TV, kalendaryong "1996"',
   fx='Lights twinkle', vo='PIA: "Noong nineties, ang ingay ng bahay namin… At si Tatay… laging may hawak na camera."',
   music='Masiglang piano, music box', trans='**Cut**',
   frames=[(15, "Simula"), (19.0, "Gitna")]),
 D('2b', 2, 23, 28, 'MS · Si Tatay sa tripod',
   cam='**Push-in**', light='Mainit',
   act='Nakangiti si Tatay sa tabi ng tripod, kumakaway sa lahat', props='Tripod at film camera',
   fx='—', vo='TATAY: "Picture muna bago kain! Dali, dali, pwesto na!"',
   music='Piano', trans='**Cut**',
   frames=[(23, "Simula"), (25.5, "Gitna")]),
 D('2c', 2, 28, 34, 'WS · Ang timer gag',
   cam='**Whip pan** kasabay ni Tatay', light='Kumikislap na pulang ilaw ng timer',
   act='Tumatakbo si Tatay pabalik, halos madapa (nakatagilid). Humahalakhak ang buong pamilya', props='Sofa, tripod',
   fx='Pulang ilaw ng timer', vo='PIA: "Pipindutin niya ang timer… tapos tatakbo pabalik. Taon-taon, muntik nang madapa."',
   music='Beep ng timer (**plant**)', trans='**Flash** puti',
   frames=[(28, "Simula"), (31.0, "Gitna")]),
 D('2d', 2, 34, 38, 'Insert · Litrato 1996',
   cam='**Static**, flash fade', light='Flash ng camera',
   act="Lumabas ang litrato ng **1996**, may orange na date stamp na '96 12 24", props='Litrato',
   fx='Flash', vo='(Walang salita)',
   music='Shutter click', trans='**Cut**',
   frames=[(34, "Simula"), (36.0, "Gitna")]),
 D('2e', 2, 38, 45, 'Insert · Likod ng litrato',
   cam='**Slow push**', light='Lampara',
   act='Sa likod ng litrato, sulat-kamay ni Tatay: "Pasko 1996 · Anim kami. Kumpleto ❤ – Tatay"', props='Litrato',
   fx='—', vo='PIA: "Sa likod ng bawat litrato, isinusulat niya ang taon… at kung ilan kami. \'Pasko 1996. Anim kami. Kumpleto.\'"',
   music='Music box', trans='**Match cut** sa susunod na litrato',
   frames=[(38, "Simula"), (41.5, "Gitna")]),
 D('3a', 3, 45, 49, 'Insert · Litrato 1999',
   cam='**Litrato bumabagsak sa ibabaw ng 1996**', light='Lampara',
   act='Kumpleto pa rin. Mas malaki na ang mga bata', props='Litrato',
   fx='—', vo='PIA: "1999. Kumpleto."',
   music='Shutter click', trans='**Cut**',
   frames=[(45, "Simula"), (47.0, "Gitna")]),
 D('3b', 3, 49, 55, 'Insert · Litrato 2003',
   cam='**Litrato bumabagsak**', light='Lampara',
   act='Teenagers na sila. Si **Ben**, nakasimangot', props='Litrato',
   fx='—', vo='PIA: "2003. Kumpleto pa rin… kahit nagrereklamo na kami." BEN: "\'Tay naman, isa lang ha!"',
   music='Shutter click', trans='**Cut**',
   frames=[(49, "Simula"), (52.0, "Gitna")]),
 D('3c', 3, 55, 63, 'WS · Ang upuan ni Lola, 2008',
   cam='**Slow push** sa rocking chair', light='Mas kupas na ilaw',
   act='Wala na si Lola. Sa rocking chair niya, nakapatong ang **litrato niya**. Malungkot ang pamilya; si Tatay pa rin ang nag-aayos ng camera', props='Rocking chair, litrato ni Lola, kalendaryong "2008"',
   fx='—', vo='PIA: "2008. Unang nabakante ang upuan ni Lola. Pero isinama pa rin siya ni Tatay…"',
   music='Music box, mabagal', trans='**Cut**',
   frames=[(55, "Simula"), (59.0, "Gitna")]),
 D('3d', 3, 63, 67, 'Insert · Litrato 2008',
   cam='**Litrato bumabagsak**', light='Lampara',
   act='Lima na lang, may **maliit na frame ni Lola** sa gitna ng sofa', props='Litrato',
   fx='—', vo='PIA: "…sa isang maliit na frame sa gitna namin."',
   music='Shutter click', trans='**Cut**',
   frames=[(63, "Simula"), (65.0, "Gitna")]),
 D('3e', 3, 67, 75, 'Insert · Litrato 2014',
   cam='**Litrato bumabagsak**', light='Lampara',
   act='Adults na ang magkakapatid. Mas maputi na ang buhok nina Tatay at Nanay', props='Litrato',
   fx='—', vo='PIA: "Lumaki kami. Nagtrabaho… Pero tuwing Pasko, umuuwi kami. Para sa litrato ni Tatay."',
   music='Piano', trans='**Cut**',
   frames=[(67, "Simula"), (71.0, "Gitna")]),
 D('3f', 3, 75, 81, 'Insert · Litrato 2019',
   cam='**Very slow push**', light='Mas malamig',
   act='Wala na si Nanay. **Dalawang frame** na sa sofa. Mag-isang nakaupo si Tatay sa gitna', props='Litrato',
   fx='—', vo='PIA: "2019. Si Nanay naman. Dalawang frame na ang nasa sofa."',
   music='Tahimik na piano', trans='**Cut**',
   frames=[(75, "Simula"), (78.0, "Gitna")]),
 D('3g', 3, 81, 88, 'Insert · Video call 2021',
   cam='**Slow push** sa laptop', light='Ilaw ng screen',
   act='Laptop na may apat na tile: Tatay sa sala (may parol), Joy, Ben, Pia. "📸 Pasko 2021"', props='Laptop',
   fx='—', vo='PIA: "2021, hindi kami makauwi. Video call ang litrato. Pero hindi pumayag si Tatay na lumaktaw."',
   music='Video call chime, shutter', trans='**Cut**',
   frames=[(81, "Simula"), (84.5, "Gitna")]),
 D('3h', 3, 88, 94, 'MS · Sa ospital',
   cam='**Push-in** kay Tatay', light='Gabi sa ospital',
   act='Nakaupo si Tatay sa kama, mahina pero nakangiti, inaabot ang kamay ni Pia. Umiiyak si Pia', props='Ward, monitor',
   fx='—', vo='PIA: "Nitong nakaraang taon, sa ospital…" TATAY: "Sa Pasko… picture tayo, ha?"',
   music='Monitor beep, piano', trans='**Fade** sa itim',
   frames=[(88, "Simula"), (91.0, "Gitna")]),
 D('3i', 3, 94, 99, 'WS · Ang bakanteng sala, 2025',
   cam='**Static**', light='Madilim',
   act='Walang tao. Bakanteng sofa, tripod, at camera. Walang Christmas tree', props='Sala, kalendaryong "2025"',
   fx='—', vo='PIA: "Hindi na niya inabot ang Pasko."',
   music='Walang musika', trans='**Fade**',
   frames=[(94, "Simula"), (96.5, "Gitna")]),
 D('4a', 4, 99, 106, 'WS · Umuwi ang tatlo',
   cam='**Slow pull-out**', light='Malamig na liwanag ng gabi',
   act='Nakatayo sina **Joy, Ben at Pia** sa harap ng sofa. Walang gustong umupo. Galit at malungkot si Ben', props='Sala 2026',
   fx='—', vo='PIA: "Ngayong taon, umuwi kaming tatlo. Walang gustong umupo." BEN: "Huwag na tayong mag-picture. Para saan pa?"',
   music='Katahimikan', trans='**Cut**',
   frames=[(99, "Simula"), (102.5, "Gitna")]),
 D('4b', 4, 106, 112, 'MS · Ang sobre',
   cam='**Push-in** sa sobre', light='Ilaw ng parol',
   act='Nakita ni Pia ang kahon sa tabi ng tripod, may sobre: "Buksan sa Paskong wala na ako. – Tatay"', props='Kahon, sobre, tripod',
   fx='—', vo='PIA: "Pero sa tabi ng tripod ni Tatay, may sobre…"',
   music='Isang nota ng music box', trans='**Cut**',
   frames=[(106, "Simula"), (109.0, "Gitna")]),
 D('4c', 4, 112, 138, 'Insert · Sulat ni Tatay (**sagot sa curiosity**)',
   cam='**Very slow scroll** pababa', light='Mainit na lampara',
   act='Ang buong sulat, sulat-kamay ni Tatay', props='Sulat',
   fx='—', vo='TATAY: "Mga anak… noong bata ako, isang litrato lang ang meron ako ng buong pamilya ko… Huwag kayong titigil. Hangga\'t magkakasama kayong tatlo… kumpleto pa rin tayo."',
   music='Piano, dahan-dahang umaangat', trans='**Cut**',
   frames=[(112, "Simula"), (125.0, "Gitna")]),
 D('4d', 4, 138, 143, 'MS · Yakap',
   cam='**Slow push**', light='Mainit',
   act='Nagyakapan ang tatlo. Umiiyak si Ben, tinatapik si Pia', props='Sala',
   fx='Luha', vo='(Walang salita)',
   music='Piano', trans='**Cut**',
   frames=[(138, "Simula"), (140.5, "Gitna")]),
 D('4e', 4, 143, 148, 'WS · Ang tatlong frame',
   cam='**Truck left**', light='Mainit',
   act='Inilagay sa sofa ang litrato nina **Lola, Nanay at Tatay**', props='Tatlong frame sa sofa',
   fx='—', vo='PIA: "Inilagay namin sa sofa ang litrato nina Lola, Nanay at Tatay."',
   music='Piano', trans='**Cut**',
   frames=[(143, "Simula"), (145.5, "Gitna")]),
 D('4f', 4, 148, 155, 'WS · Si Pia naman ang tumakbo',
   cam='**Whip pan** kasabay ni Pia', light='Pulang ilaw ng timer',
   act='Tumatakbo si Pia pabalik sa sofa, muntik madapa, **gaya ni Tatay**. Natatawang umiiyak sina Joy at Ben (**payoff ng 2c**)', props='Sofa, tripod, tatlong frame',
   fx='Pulang ilaw', vo='PIA: "Ako na ang pumindot ng timer. At gaya ni Tatay… muntik akong madapa."',
   music='Beep ng timer (**payoff**)', trans='**Flash** puti',
   frames=[(148, "Simula"), (151.5, "Gitna")]),
 D('4g', 4, 155, 161, 'Insert · Litrato 2026',
   cam='**Static**, flash fade', light='Flash',
   act="Tatlong magkakapatid sa sofa, at tatlong frame sa likod nila. Date stamp '26 12 24", props='Litrato',
   fx='Flash', vo='PIA: "Pasko 2026. Tatlo kami… at sina Lola, Nanay at Tatay. Kumpleto."',
   music='Shutter click', trans='**Cut**',
   frames=[(155, "Simula"), (158.0, "Gitna")]),
 D('5a', 5, 161, 170, 'Insert · Pader ng mga litrato',
   cam='**Slow pull-out**', light='Mainit na liwanag',
   act='Lahat ng litrato mula 1996 hanggang 2026 sa pader, isa-isang nababawasan ang tao', props='Pader ng litrato',
   fx='—', vo='PIA: "Hindi namin alam noon, binibilang na pala ng mga litratong \'yon ang mga Paskong natitira."',
   music='Piano + music box', trans='**Dissolve**',
   frames=[(161, "Simula"), (165.5, "Gitna")]),
 D('5b', 5, 170, 180, 'Insert · 1996 at 2026',
   cam='**Slow push**', light='Mainit na glow',
   act='Magkapatong ang litrato ng 1996 at 2026', props='Dalawang litrato',
   fx='Glow', vo='PIA: "Kaya ngayong Pasko, umuwi ka. Mag-picture kayo, kahit ayaw ng iba. Darating ang araw… iyon na lang ang kumpleto."',
   music='Huling nota ng music box', trans='**Fade out**',
   frames=[(170, "Simula"), (175.0, "Gitna")]),
]

HEADER = """# Kumpleto 📸 (Storyboard, ≈3:00)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/kumpleto_narration.txt` (PIA bilang narrator, first person / TATAY / BEN) · mga 360 na salita ≈ 3:00
**Images:** `storyboards/images_litrato/page1.jpg` – `page2.jpg`; isa-isang frame sa `images_litrato/2d/out/<shot>.png`
**Hook:** "Disyembre 24, 1996. Anim kami sa litrato. Disyembre 24, 2026… tatlo na lang."
**Curiosity:** "At ngayong Pasko lang namin nalaman… kung bakit hindi ito pinapalampas ni Tatay." Sinasagot sa sulat ni Tatay (4c).
**Twist:** Isang litrato lang ng buong pamilya ang meron si Tatay noong bata siya, at kupas na ito. Kaya taon-taon niyang pinipilit ang litrato.
**Aral:** Binibilang na pala ng mga litrato ang mga Paskong natitira. Umuwi ka, at mag-picture kayo habang kumpleto pa.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** 1996 = mainit at maliwanag, may kaunting dilaw sa litrato · TAON-TAON = unti-unting kumukupas ang pader at buhok · OSPITAL = malamig na berde · 2025 = madilim at walang tree · 2026 = malamig na sala → mainit sa huling litrato

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Pagtanda |
|---|---|---|
| **PIA** (bunso, narrator) | **Mahabang buhok**, dilaw na clip, pink na knit | Bata (lavender na bestida, ponytail) → teen → adult |
| **ATE JOY** (panganay) | **Bob na buhok**, hikaw, teal na blusa | Bata (dilaw na gingham, ponytail) → adult |
| **KUYA BEN** | Maikling buhok, **asul na polo**, stubble | Bata (pulang stripes) → teen na nakasimangot → adult |
| **TATAY** | **Asul na striped na polo, bigote** | Itim na buhok (1996) → abuhin, may salamin (2008) → puti (2019) → pasyente sa ospital (2025) |
| **NANAY** | **Pink na floral**, kulot na buhok | Itim → abuhin, may salamin |
| **LOLA ISING** | Maroon na floral, kulot na puting buhok, salamin | Hanggang 2003 |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Sala ng pamilya** | Mahabang **pulang sofa**, capiz na bintana na may **parol**, Christmas tree, kalendaryo na may taon, TV (CRT noong 90s, flat noong 2026), rocking chair ni Lola, pader ng mga litrato na dumarami bawat taon |
| **Mesa (inserts)** | Mga litrato na may orange na date stamp, sulat ni Tatay, laptop |
| **Ospital** | Ward sa gabi (3h) |

## 🎞️ 2D animation notes
- **Iisang komposisyon sa bawat litrato:** parehong sofa, parol at anggulo, para kitang-kita kung sino ang nawawala.
- **Plant at payoff:** timer gag ni Tatay (2c) → si Pia na ang tumakbo (4f); "Kumpleto" sa likod ng litrato (2e) → "Kumpleto" sa 2026 (4g); tanong sa 1b → sagot sa sulat (4c).
- **Pagtanda:** mas maputi ang buhok ni Tatay at Nanay sa bawat taon; mas kupas ang pader ng sala.
- **Mga frame ng nawala:** maliliit na litrato sa sofa (Lola 2008, Nanay 2019, Tatay 2026).
- **Walang captions**: ang tanging text ay ang kalendaryo, date stamp, sulat-kamay at sulat ni Tatay.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na piano na may **music box** (para sa nostalgia ng 90s). Masigla sa 1996, unti-unting bumabagal sa bawat taon, tumitigil sa 3i (Tatay), bumabalik sa sulat (4c), at mainit sa dulo.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX:** beep ng timer (2c, 4f), shutter click at flash (2d, 3a–3f, 4g), video call chime (3g), monitor beep (3h).

## 📣 Para sa pag-post
- **Title:** "Kumpleto" o "Iisang Litrato, Tatlumpung Pasko"
- **Caption:** "Taon-taon, pinipilit kami ni Tatay mag-picture tuwing Noche Buena. Ngayong taon lang namin nalaman kung bakit. 📸🎄 Umuwi ka ngayong Pasko. #Kumpleto #PaskoNgPamilya #KwentongPinoy"
- **Comment bait:** "Ilan kayo sa huling family picture n'yo? 👇"

## ✅ Crew check
- [x] Hook sa unang 7 s: 6 vs 3
- [x] Curiosity sa 1b, sagot sa 4c
- [x] Relatable sa Gen Z at millennials: 90s na Noche Buena, film camera, video call noong 2021
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral + call to action sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_litrato/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · 1996 · Taon-taon", "Taon-taon · 2026 · Ang aral"]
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
const page=+(new URLSearchParams(location.search).get('p')||1), per=13, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Kumpleto 📸</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:00 · original na piano at music box</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 180
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "kumpleto.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
