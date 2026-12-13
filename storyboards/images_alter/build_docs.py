# -*- coding: utf-8 -*-
"""Builds dalawang-mukha.md and images_alter/storyboard.html from one shot list.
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
    1: "HOOK · DALAWANG MUKHA (0:00–0:14)",
    2: "SI CARLO (0:14–0:50)",
    3: "ANG ALTER (0:50–1:41)",
    4: "ISANG PINDOT (1:41–2:09)",
    5: "KAPE SA ROOFTOP (2:09–2:44)",
    6: "ANG ARAL (2:44–3:00)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 7, 'Insert · Dalawang phone: work profile at X',
   cam='**Slow push-in** sa pagitan ng dalawang phone', light='Madilim na bokeh, liwanag lang ng screen',
   act='Kaliwa: work-profile post ni **Carlo**, "Employee of the Year ulit ngayong 2025! 🏆". Kanan: madilim na feed ng alter account na walang mukha, "Bagong upload mamaya 🔒 DM for rates." May naka-lock at malabong tile (walang ipinapakitang anumang maselang larawan).', props='Dalawang phone (walang brand logo)',
   fx='—', vo='PAOLO: "Sa work profile niya, Employee of the Year siya. Sa X… nagbebenta siya ng maseselang video ng sarili niya."',
   music='Mahinang piano, notification ping', trans='**Cut**',
   frames=[(0, 'Simula'), (3.5, 'Gitna')]),
 D('1b', 1, 7, 14, 'MS · Opisina, magkatapat ang cubicle',
   cam='**Slow pan** mula kay Paolo papunta kay Carlo', light='Maliwanag na opisina, 10:10 AM',
   act='Nakatingin sa phone si **Paolo** (berdeng polo, lanyard). Sa tapat, kumakaway si **Carlo** (asul na polo, salamin) na malaki ang ngiti.', props='Cubicles, monitor, halaman',
   fx='—', vo='PAOLO: "Ako lang ang nakakaalam. At muntik ko na ’yong ipagkalat."',
   music='Office ambience, keyboard', trans='**Cut**',
   frames=[(7, 'Simula'), (10.5, 'Gitna')]),
 D('2a', 2, 14, 21, 'WS · 7:02 AM, unang dumating',
   cam='**Dolly-in** kay Carlo', light='Malamig na umaga',
   act='Si Carlo ang unang nasa opisina, may hawak na kape. Kakarating lang ni Paolo, antok pa.', props='Orasan 7:02, mug',
   fx='—', vo='PAOLO: "Si Carlo. Magkatapat kami ng cubicle. Siya ang laging unang dumarating, alas siyete pa lang, may dalang kape."',
   music='Piano', trans='**Cut**',
   frames=[(14, 'Simula'), (17.5, 'Gitna')]),
 D('2b', 2, 21, 27, 'MS · Gabi, huling umuuwi',
   cam='**Static**, bahagyang push-in', light='Gabi, asul na tint',
   act='Tinuturuan ni Carlo ang isang kaopisina sa monitor. Nakangiti pa rin siya kahit gabi na.', props='Orasan 9:40 PM',
   fx='—', vo='PAOLO: "At siya rin ang huling umuuwi, kasi laging may tinutulungan."',
   music='Mahinang aircon hum', trans='**Cut**',
   frames=[(21, 'Simula'), (24.0, 'Gitna')]),
 D('2c', 2, 27, 35, 'WS · Awarding',
   cam='**Crane up** pagtaas ng trophy', light='Maliwanag, may glow sa trophy',
   act='Pumapalakpak ang **boss** at mga kaopisina. Itinaas ni Carlo ang trophy. Nasa gilid si Paolo, walang ekspresyon.', props='Trophy',
   fx='—', vo='PAOLO: "Ngayong taon, Employee of the Year ulit siya. Lahat pumapalakpak."',
   music='Palakpakan, upbeat na piano', trans='**Cut**',
   frames=[(27, 'Simula'), (31.0, 'Gitna')]),
 D('2d', 2, 35, 42, 'Insert · Motivational post ni Carlo',
   cam='**Slow zoom** sa caption', light='Bokeh na dilaw',
   act='"Rise and grind! ☀️ 5AM na naman. Walang pagod-pagod sa taong may goal. 💪 #GrindNeverStops"', props='Work-profile post',
   fx='—', vo='PAOLO: "Sa work profile niya: ‘Rise and grind! Walang pagod-pagod sa taong may goal.’"',
   music='Pop ng like', trans='**Cut**',
   frames=[(35, 'Simula'), (38.5, 'Gitna')]),
 D('2e', 2, 42, 50, 'CU · Si Paolo, naiinis',
   cam='**Push-in** sa mukha', light='Hapon, 4:20 PM',
   act='Nakataas ang kilay ni Paolo habang nakatingin sa phone, may halong inis at inggit.', props='Phone',
   fx='—', vo='PAOLO: "Aaminin ko… naiinis ako sa kanya. Parang ang perpekto. Parang hindi napapagod."',
   music='Tumitigil ang piano', trans='**Dip to black**',
   frames=[(42, 'Simula'), (46.0, 'Gitna')]),
 D('3a', 3, 50, 57, 'MS · Gabi, nag-i-scroll sa sofa',
   cam='**Slow push-in**', light='Madilim, asul na glow ng phone',
   act='Nakaupo si Paolo sa sofa (orange na shirt), nag-i-scroll sa X.', props='Sofa, phone',
   fx='—', vo='PAOLO: "Isang gabi, nag-i-scroll ako sa X."',
   music='Ticking ng orasan, scroll', trans='**Cut**',
   frames=[(50, 'Simula'), (53.5, 'Gitna')]),
 D('3b', 3, 57, 65, 'Insert · Post ng alter account',
   cam='**Slow scroll** pababa', light='Madilim na feed',
   act='"Late night ulit. 🌙 Bagong set mamaya, subscribers lang." Ang kasamang litrato: isang mesa at mug lang.', props='@latenight.m (alter, walang mukha)',
   fx='—', vo='PAOLO: "Isang gabi… may lumabas na alter account. Walang mukha. Naka-lock ang mga video. ‘Late night ulit. Bagong set mamaya, subscribers lang.’ Pero sa isang litrato, may mesa… at isang mug."',
   music='Mahinang drone', trans='**Cut**',
   frames=[(57, 'Simula'), (61.0, 'Gitna')]),
 D('3c', 3, 65, 71, 'ECU · Ang mug',
   cam='**Snap zoom** sa mug', light='Mainit na lampara sa litrato',
   act='Malaki sa screen ang puting mug na may "EMPLOYEE OF THE YEAR 🏆".', props='Mug',
   fx='—', vo='PAOLO: "Kilala ko ang mug na ’yon. ‘Employee of the Year.’"',
   music='Heartbeat thump', trans='**Cut**',
   frames=[(65, 'Simula'), (68.0, 'Gitna')]),
 D('3d', 3, 71, 76, 'CU · Gulat si Paolo',
   cam='**Fast push-in**', light='Asul na glow ng phone',
   act='Nanlaki ang mata ni Paolo, may shock lines.', props='Phone',
   fx='—', vo='PAOLO (pabulong): "Si Carlo."',
   music='Tahimik, isang piano note', trans='**Cut**',
   frames=[(71, 'Simula'), (73.5, 'Gitna')]),
 D('3e', 3, 76, 86, 'Insert · Iba pang post',
   cam='**Slow scroll** pababa sa tatlong post', light='Madilim na feed',
   act='"Hindi ko ’to gusto. Pero kailangan." / "Dialysis ni Mama, tatlong beses isang linggo. Hindi sapat ang sweldo." / "Walang nakakaalam. Sana walang makaalam."', props='Messenger',
   fx='—', vo='PAOLO: "Binasa ko ang iba pa niyang post. ‘Hindi ko ’to gusto. Pero kailangan.’ ‘Dialysis ni Mama… Hindi sapat ang sweldo.’"',
   music='Malungkot na piano', trans='**Dissolve** sa alaala',
   frames=[(76, 'Simula'), (81.0, 'Gitna')]),
 D('3f', 3, 86, 93, 'MS · Alaala: tawag tuwing lunch',
   cam='**Slow pan**', light='Sepia',
   act='Nakaupo si Carlo sa desk tuwing lunch, may kausap sa phone, nag-aalala ang mukha.', props='Lunch',
   fx='—', vo='PAOLO: "Bigla kong naalala… tuwing lunch, lagi siyang may kausap sa phone. Tungkol sa ospital."',
   music='Piano', trans='**Cut**',
   frames=[(86, 'Simula'), (89.5, 'Gitna')], fb=True),
 D('3g', 3, 93, 101, 'WS · Alaala: nakatitig sa bintana',
   cam='**Slow push-in**', light='Sepia, gabi',
   act='Nakatayo si Carlo sa harap ng bintana ng opisina, nakatitig sa siyudad bago umuwi.', props='Bintana, siyudad',
   fx='—', vo='PAOLO: "At tuwing gabi, matagal siyang nakatitig sa bintana bago umuwi. Akala ko, sipag lang."',
   music='Piano, malayong traffic', trans='**Dissolve** pabalik',
   frames=[(93, 'Simula'), (97.0, 'Gitna')], fb=True),
 D('4a', 4, 101, 109, 'Insert · Screenshot sa GC',
   cam='**Static**, kumikislap ang cursor', light='Liwanag ng screen',
   act='Nasa GC na "Tropa 12F 🍻" ang screenshot. Naka-type: "Uy, si Carlo ba ’to? 😂", hindi pa naipapadala.', props='Group chat',
   fx='—', vo='PAOLO: "Kinuhanan ko ng screenshot. Naka-type na sa GC ng tropa: ‘Uy, si Carlo ba ’to?’"',
   music='Typing', trans='**Cut**',
   frames=[(101, 'Simula'), (105.0, 'Gitna')]),
 D('4b', 4, 109, 115, 'CU · Hindi itinuloy',
   cam='**Slow push-in**', light='Asul na glow',
   act='Nag-aalinlangan si Paolo, tapos binura ang mensahe at ang screenshot.', props='Phone',
   fx='—', vo='PAOLO: "Pero naisip ko… isang pindot lang, sira ang trabaho niya. Sira ang pangalan niya. At ang Mama niya, sino na ang magbabayad? Binura ko."',
   music='Backspace, tahimik', trans='**Cut**',
   frames=[(109, 'Simula'), (112.0, 'Gitna')]),
 D('4c', 4, 115, 123, 'Insert · Message kay Carlo',
   cam='**Slow scroll** sa reply', light='Madilim na feed, mainit na highlight',
   act='Sa halip na sa GC, si Carlo mismo ang minessage ni Paolo: "Pare, gising ka pa?" / "Kape tayo bukas? Libre ko. ☕" / "May gusto lang akong sabihin. Walang masama, promise. 🤍"', props='Messenger',
   fx='—', vo='PAOLO: "Sa halip, si Carlo mismo ang minessage ko. ‘Pare, kape tayo bukas? Libre ko.’"',
   music='Send whoosh, bumabalik ang piano', trans='**Cut**',
   frames=[(115, 'Simula'), (119.0, 'Gitna')]),
 D('4d', 4, 123, 129, 'MS · Si Carlo sa condo',
   cam='**Slow push-in**', light='Hatinggabi, liwanag ng laptop at phone',
   act='Nakaupo si Carlo (gray na knit) sa harap ng laptop, binabasa ang message ni Paolo. Kinakabahan, may luha.', props='Condo, laptop',
   fx='—', vo='(walang VO, musika lang)',
   music='Piano melody', trans='**Dip to white**',
   frames=[(123, 'Simula'), (126.0, 'Gitna')]),
 D('5a', 5, 129, 136, 'MS · Kape, pare?',
   cam='**Static two-shot**', light='Maliwanag na umaga',
   act='Inabot ni Paolo ang kape kay Carlo, na nagulat.', props='Dalawang kape',
   fx='—', vo='PAOLO: "Kinabukasan, dinalhan ko siya ng kape. Kape, pare?"',
   music='Office ambience', trans='**Cut**',
   frames=[(129, 'Simula'), (132.5, 'Gitna')]),
 D('5b', 5, 136, 144, 'WS · Rooftop, golden hour',
   cam='**Slow dolly** papalapit', light='Golden hour, mainit',
   act='Magkatabi sa railing ng rooftop, may hawak na kape. Sinabi ni Paolo ang totoo, at natigilan si Carlo.', props='Rooftop, siyudad',
   fx='—', vo='PAOLO: "Sa rooftop, sinabi ko ang totoo. Pare… nakita ko ’yung account. Wala akong pinagsabihan. Wala akong pagsasabihan."',
   music='Hangin, malambot na piano', trans='**Cut**',
   frames=[(136, 'Simula'), (140.0, 'Gitna')]),
 D('5c', 5, 144, 156, 'MS · Nagbukas si Carlo',
   cam='**Slow push-in** sa dalawa', light='Golden hour',
   act='Umiiyak si Carlo. Tinapik siya ni Paolo sa balikat.', props='Rooftop',
   fx='—', vo='CARLO: "Hindi ko gusto ’yon, pare. Pero wala akong ibang paraan." / PAOLO: "Hindi kita huhusgahan. Pero hindi mo kailangang buhatin ’to mag-isa."',
   music='Piano + strings', trans='**Cut**',
   frames=[(144, 'Simula'), (150.0, 'Gitna')]),
 D('5d', 5, 156, 164, 'Insert · Huling post',
   cam='**Slow zoom**', light='Madilim na feed na may mainit na bokeh',
   act='"Huling post. Salamat sa taong hindi ako hinusgahan. 🤍 Paalam, alter."', props='Messenger',
   fx='—', vo='PAOLO: "Sinamahan ko siya sa HR para sa medical loan… Pagkalipas ng isang buwan, nag-post siya sa huling beses. ‘Salamat sa taong hindi ako hinusgahan. Paalam, alter.’"',
   music='Piano, mainit', trans='**Cut**',
   frames=[(156, 'Simula'), (160.0, 'Gitna')]),
 D('6a', 6, 164, 172, 'WS · Tropa sa rooftop',
   cam='**Slow crane up**', light='Golden hour',
   act='Nagtatawanan sina Paolo, Carlo at dalawang kaopisina, may kape.', props='Rooftop',
   fx='—', vo='PAOLO: "Bago ka mag-share ng screenshot ng ibang tao… isipin mo muna. May buhay ’yan. May pamilya. May pinagdadaanan."',
   music='Buong piano', trans='**Dissolve**',
   frames=[(164, 'Simula'), (168.0, 'Gitna')]),
 D('6b', 6, 172, 180, 'End card · Bago ka mag-share',
   cam='**Static**', light='Navy na may mainit na glow',
   act='"Bago ka mag-share, isipin mo muna." + "Ang pagpapakalat ng maseselang video ng iba nang walang pahintulot ay krimen." (RA 9995)', props='Card',
   fx='—', vo='PAOLO: "At ang pagpapakalat ng maseselang video ng iba, hindi biro. Krimen ’yan."',
   music='Piano fade out', trans='**Fade out**',
   frames=[(172, 'Simula'), (176.0, 'Gitna')]),
]

HEADER = """# Dalawang Mukha 📱 (Storyboard, ≈3:00)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/dalawang-mukha_narration.txt` (si PAOLO ang narrator, first person; may linya si CARLO) · mga 340 na salita + mga hinto ≈ 3:00
**Images:** `storyboards/images_alter/page1.jpg` – `page2.jpg`; isa-isang frame sa `images_alter/2d/out/<shot>.png`
**Hook:** "Sa work profile niya, Employee of the Year siya. Sa X… nagbebenta siya ng maseselang video ng sarili niya."
**Curiosity:** "Ako lang ang nakakaalam. At muntik ko na ’yong ipagkalat." Sinasagot sa 4a–4c.
**Twist:** Hindi ipinagkalat ni Paolo ang screenshot. Si Carlo mismo ang kinausap niya, at nalaman niyang ginagawa ito ni Carlo para sa dialysis ng nanay niya.
**Aral:** Bago ka mag-share ng screenshot ng ibang tao, isipin mo muna: may buhay, may pamilya, may pinagdadaanan. Ang pagpapakalat ng maseselang video ng iba ay krimen.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** OPISINA = maliwanag at malamig · GABI/X = madilim na asul · ALAALA = sepia · ROOFTOP = golden hour (init at pag-asa)

---

## 🎭 Cast (2D bean puppets, lahat lalaki)

| Karakter | Itsura (signature **naka-bold**) |
|---|---|
| **PAOLO** (narrator) | **Berdeng polo**, lanyard, tuft sa buhok · sa bahay: orange na shirt |
| **CARLO** (Employee of the Year) | **Asul na polo, salamin**, lanyard · sa bahay: gray na knit |
| **BOSS** | Itim na blazer, **abuhing buhok, bigote**, salamin |
| **Mga kaopisina** | Dalawang lalaking kaopisina (background) |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Opisina** | Tatlong cubicle, monitor, halaman, orasan sa pader, bintana ng siyudad |
| **Sala ni Paolo** | Sofa sa gabi, asul na glow ng phone |
| **Condo ni Carlo** | Mesa na may laptop, hatinggabi |
| **Rooftop** | Railing, siyudad, golden hour |
| **Phone inserts** | Generic na work profile at madilim na X-style feed (**walang brand logo**) |

## 🎞️ 2D animation notes
- **Plant at payoff:** mug na "Employee of the Year" (2a) → nasa litrato ng alter account (3c); kape (2a) → kape ni Paolo para kay Carlo (5a); screenshot sa GC (4a) → "Bago ka mag-share" (6b).
- **Sensitibong tema:** alter account na nagbebenta ng maselang content. **Walang anumang maselang larawan:** walang mukha ang account, at naka-lock at malabo ang lahat ng tile. Walang hubad o sekswal na eksena.
- **Hindi hinuhusgahan si Carlo:** ipinapakita ang dahilan (dialysis ni Mama) at ang tulong (HR medical loan, ibang raket).
- **Walang captions**: ang tanging text ay ang mga phone screen, orasan at end card.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** malambot na piano. Magaan sa opisina, tumitigil sa 2e, madilim at mabagal sa ALTER, tahimik sa 3d at 4b, bumabalik sa message (4c), at mainit sa rooftop hanggang sa dulo.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX:** notification ping (1a), palakpakan (2c), scroll at heartbeat (3b–3d), typing at backspace (4a–4b), Messenger send (4c), hangin sa rooftop (5b–6a).

## 📣 Para sa pag-post
- **Title:** "Nakita ko ang alter account ng officemate ko" o "Dalawang Mukha"
- **Caption:** "Employee of the Year sa opisina. Sa X, ibang mukha. 📱 Bago ka mag-share ng screenshot ng iba, isipin mo muna. May buhay, may pamilya, may pinagdadaanan. 🤍 #DalawangMukha #IsipinMoMuna #KwentongPinoy"
- **Comment bait:** "Kung ikaw si Paolo, ano ang gagawin mo? 1️⃣ I-share sa GC 2️⃣ Kausapin si Carlo 👇"

## ✅ Crew check
- [x] Hook sa unang 7 s: dalawang phone, dalawang mukha
- [x] Curiosity sa 1b, sagot sa 4a–4c
- [x] Relatable sa Gen Z at millennials: alter account, GC ng tropa, burnout sa opisina
- [x] Walang brand logo; walang maselang larawan
- [x] Walang captions
- [x] Aral + paalala sa batas sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_alter/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Carlo · Ang alter", "Isang pindot · Kape · Ang aral"]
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
const page=+(new URLSearchParams(location.search).get('p')||1), per=12, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Dalawang Mukha 📱</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:00 · malambot na piano</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 180
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "dalawang-mukha.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
