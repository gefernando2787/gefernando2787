# -*- coding: utf-8 -*-
"""Builds ex-na-ikakasal.md and images_ex/storyboard.html from one shot list.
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
    1: "HOOK · ANG INVITATION (0:00–0:12)",
    2: "PITONG TAON (0:12–0:50)",
    3: "IKAW NA LANG MAG-SORRY (0:50–1:30)",
    4: "DALAWANG TAON (1:30–1:56)",
    5: "ANG KASAL (1:56–2:32)",
    6: "SALAMAT SA PITONG TAON (2:32–2:46)",
    7: "ANG ARAL (2:46–3:00)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D("1a", 1, 0, 6, "Insert · Invitation at phone sa mesa",
   cam="**Slow push** sa phone", light="Mainit na ilaw ng lampara sa umaga",
   act="Sa mesa: sobre na may pulang wax seal na **\"T&C\"** at **\"Para kay JM\"**. Sa tabi, lock screen ng phone: **Sabado, Marso 14 · 7:02** at reminder na **\"Anniversary natin ❤ (7 years)\"**. Wallpaper pa rin si JM at Trish", props="Sobre, phone, mesang kahoy",
   fx="—", vo="JM: \"Ang wedding invitation niya… dumating sa mismong araw ng anniversary sana namin.\"",
   music="**Panaginip**: intro, piano lang", trans="**Cut**",
   frames=[(0, "Sobre"), (2.5, "Lock screen"), (5, "Reminder")]),
 D("1b", 1, 6, 12, "MS · Si JM, hawak ang invitation",
   cam="**Push-in** sa mukha", light="Malamig na umaga sa apartment",
   act="Nakatayo si **JM** (grey na knit) sa sala, hawak ang invitation. Tulala. Sa pader, kalendaryong may **❤ sa 14**", props="Apartment, kalendaryo, relo (7:05)",
   fx="—", vo="JM: \"Ikapitong taon sana namin ngayon.\"",
   music="Intro", trans="**Flash** pabalik sa college",
   frames=[(6, "Tulala"), (9, "Tingin sa kalendaryo")]),

 D("2a", 2, 12, 19, "WS · Ang hiraman ng ballpen",
   cam="**Truck right**", light="Maliwanag na umaga sa campus",
   act="Nag-aaral si JM (asul na polo). Umupo si **Trish** (mint na blouse, kulot na buhok, dilaw na clip) at inabot ang kamay: \"Pahiram ng ballpen?\" Inabot ni JM ang **asul na ballpen**", props="Unibersidad, mesa, mga libro, **asul na ballpen**",
   fx="—", vo="JM: \"Nagkakilala kami ni Trish sa college. Nanghiram siya ng ballpen…\" TRISH: \"Bukas ko na lang isasauli, ha?\"",
   music="Verse 1 (kilig)", trans="**Cut**",
   frames=[(12, "Nag-aaral si JM"), (14.5, "Upo si Trish"), (17, "Ballpen")]),
 D("2b", 2, 19, 25, "CU · Hindi na isinauli",
   cam="**Slow push-in**", light="Gintong sinag",
   act="Tinatakpan ni Trish ang bibig sa kakatawa. Napangiti si JM. Lumulutang ang mga puso", props="—",
   fx="Mga puso", vo="JM: \"Hindi na niya isinauli. Sabi niya, para may dahilan siyang kausapin ako ulit.\"",
   music="Verse 1", trans="**Cut** sa beat",
   frames=[(19, "Tawa"), (22, "Ngiti ni JM")]),
 D("2c", 2, 25, 31, "MS · Puyat sa kapihan",
   cam="**Truck left**", light="Mainit na kapihan sa gabi",
   act="Nakatulog si Trish sa balikat ni JM sa gitna ng review. Ngumiti si JM at hindi gumalaw", props="Kapihan, tasa, mga libro",
   fx="\"z z\"", vo="JM: \"Pitong taon. Sabay kaming nag-review… Siya ang kasama ko sa puyat…\"",
   music="Verse 1", trans="**Cut**",
   frames=[(25, "Review"), (28, "Tulog si Trish")]),
 D("2d", 2, 31, 37, "MS · Graduation",
   cam="**Tilt up** sa mga toga cap", light="Maaraw",
   act="Naka-toga ang dalawa, sabay na itinaas ang kamay. Lumilipad ang confetti", props="Toga, cap na may dilaw na tassel",
   fx="Confetti", vo="JM: \"…sabay grumaduate, sabay naghanap ng unang trabaho.\"",
   music="**Chorus 1** (Panaginip)", trans="**Whip pan** sa phone",
   frames=[(31, "Toga"), (34, "Saya")]),
 D("2e", 2, 37, 43, "Insert · \"Kumain ka na?\"",
   cam="**Slow push** sa screen", light="Bokeh",
   act="Messenger: **\"Kumain ka na? 🍱\"** → \"Oo na po, boss 😘\" → \"Love you, JM 🤍\" → \"Love you more, Trish ❤\"", props="Phone UI",
   fx="—", vo="JM: \"Tuwing tanghali, may text siya: 'Kumain ka na?'\"",
   music="Chorus 1", trans="**Cut**",
   frames=[(37, "Kumain ka na?"), (40, "Love you")]),
 D("2f", 2, 43, 50, "Insert · \"Plano Natin\" notebook",
   cam="**Slow push** sa linya 5", light="Mainit na lampara",
   act="Notebook na **\"PLANO NATIN ❤\"**: Graduate ✓, First job ✓, Ipon para sa bahay, Aso (si Mochi), at naka-pula: **\"KASAL SA 30 💍\"**. Nakapatong ang asul na ballpen na may \"Trish ❤\"", props="Notebook, ballpen",
   fx="—", vo="JM: \"Sa isang notebook, isinulat namin ang plano. 'Kasal sa thirty.'\"",
   music="Chorus 1, papahina", trans="**Dissolve** sa gabi",
   frames=[(43, "Notebook"), (47, "Kasal sa 30")]),

 D("3a", 3, 50, 57, "WS · Late sa dinner",
   cam="**Slow push** mula sa pinto", light="Malamig na gabi; patay na kandila",
   act="Nakahalukipkip si Trish (pink na knit) sa tabi ng mesang may **malamig na ulam at patay na kandila**. Pumasok si JM (puting polo, ID lace), pagod. Relo: 10:40", props="Mesa, plato, kandila, bukas na pinto",
   fx="—", vo="JM: \"Pero habang tumatagal… lumaki rin ang pride namin. Nagsisimula sa maliit. Late ako sa dinner.\"",
   music="Tumitigil ang kanta; mahinang piano", trans="**Cut**",
   frames=[(50, "Malamig na ulam"), (53, "Pasok si JM"), (55.5, "Titig")]),
 D("3b", 3, 57, 63, "Two-shot · \"Ikaw na lang mag-sorry\"",
   cam="**Static**, maliit na shake sa sigawan", light="Malamig",
   act="Nagkibit-balikat si JM: **\"Ikaw na lang mag-sorry.\"** Nakakuyom ang kamao ni Trish: **\"Bakit ako na naman?\"**", props="Sala",
   fx="—", vo="JM: \"Ikaw na lang mag-sorry.\" TRISH: \"Bakit ako na naman?\"",
   music="Tahimik", trans="**Cut** sa phone",
   frames=[(57, "JM"), (60, "Trish")]),
 D("3c", 3, 63, 70, "Insert · Laging si Trish ang nagso-sorry",
   cam="**Slow scroll**", light="Bokeh na asul",
   act="Chat sa phone ni JM: ENE 12 \"Sorry na, ako na mali 🥺\" → \"ok\"; PEB 3 \"Sorry na po. Bati na tayo? 🥺\" → \"k\"; MAR 20 \"Sorry…\" \"Lagi na lang ako, JM.\" → **Seen**", props="Phone UI",
   fx="—", vo="JM: \"Paulit-ulit. At laging si Trish ang nauunang mag-sorry…\"",
   music="Mahinang piano", trans="**Cut**",
   frames=[(63, "ENE"), (66, "PEB"), (68.5, "Seen")]),
 D("3d", 3, 70, 76, "WS · Magkabilang dulo ng sofa",
   cam="**Slow pull-out**", light="Malamig na gabi",
   act="Magkabilang dulo ng sofa: nakatingin sa malayo si JM, nasa phone si Trish. Malaking puwang sa gitna", props="Sofa, unan",
   fx="—", vo="JM: \"…hanggang sa napagod siya. Magkatabi kami sa sofa… pero parang ang layo.\"",
   music="Mahinang piano", trans="**Cut**",
   frames=[(70, "Puwang"), (73, "Lalong lumalayo")]),
 D("3e", 3, 76, 83, "MS · Nag-impake si Trish",
   cam="**Push-in** kay Trish", light="Malamig; ilaw ng pasilyo",
   act="Umiiyak si Trish sa tabi ng **orange na bag** malapit sa pinto. Nakahalukipkip si JM, hindi gumagalaw", props="Bag, pinto",
   fx="Luha", vo="JM: \"Isang gabi, nag-impake siya.\" TRISH: \"Pagod na ako, JM. Lagi na lang ako ang nauuna.\"",
   music="Tahimik", trans="**Tunog ng pinto**, cut",
   frames=[(76, "Bag"), (79, "Pagod na ako"), (81.5, "JM")]),
 D("3f", 3, 83, 90, "MS · Hindi tumawag",
   cam="**Very slow push**", light="Halos madilim; ilaw ng phone lang",
   act="Mag-isa si JM sa sofa, hawak ang phone. Hindi pinipindot ang call. Relo: 2:15", props="Sofa, phone",
   fx="Phone glow", vo="JM: \"Hindi ko siya pinigilan. Hinintay kong siya ang unang tumawag. Hindi siya tumawag. Hindi rin ako.\"",
   music="Tahimik → dip to black", trans="**Dip to black**",
   frames=[(83, "Phone"), (87, "Hindi tumawag")]),

 D("4a", 4, 90, 96, "MS · Dalawang taon",
   cam="**Static** + 2% push", light="Kupas na ilaw ng opisina",
   act="Nasa opisina si JM, may balbas na, pagod. Huling tao sa opisina (6:30 PM). Kalendaryo: Marso", props="Opisina, cubicle, kalendaryo",
   fx="—", vo="JM: \"Dalawang taon. Nagtrabaho ako nang nagtrabaho. Kunwari, okay lang.\"",
   music="Bumabalik nang mahina ang Panaginip", trans="**Cut** sa phone",
   frames=[(90, "Opisina"), (93, "Pagod")]),
 D("4b", 4, 96, 102, "Insert · Story ni Trish",
   cam="**Slow push**", light="Bokeh na pink",
   act="Story ni **trish.santos**: selfie nila ni **Carlo** (barong, salamin) na may sticker na **\"my forever 🤍\"**", props="Phone UI (story)",
   fx="—", vo="JM: \"Nalaman ko na lang sa isang story… may Carlo na siya.\"",
   music="Mahina", trans="**Cut**",
   frames=[(96, "Story"), (99, "my forever")]),
 D("4c", 4, 102, 108, "MS · Ang sobre sa pinto",
   cam="**Tilt down** sa sobre", light="Umaga, Marso 14",
   act="Nakatingin si JM sa sobreng isiningit sa ilalim ng pinto (callback sa 1a)", props="Sobre na may wax seal",
   fx="—", vo="JM: \"At ngayong araw, March 14… dumating 'to.\"",
   music="Isang nota ng piano", trans="**Cut**",
   frames=[(102, "Pinto"), (105, "Sobre")]),
 D("4d", 4, 108, 116, "Insert · Isinauli ang ballpen",
   cam="**Slow push** sa sticky note", light="Mainit na lampara",
   act="Bukas na invitation: **\"Trish & Carlo · Sabado, Marso 28\"**. Sa tabi, ang **asul na ballpen** at sticky note: **\"Isinasauli ko na. Sana makapunta ka. – T\"**", props="Invitation, ballpen, sticky note",
   fx="—", vo="JM: \"Sa loob ng invitation… 'yung ballpen. 'Isinasauli ko na. Sana makapunta ka.'\"",
   music="Piano", trans="**Dissolve** sa simbahan",
   frames=[(108, "Invitation"), (111, "Ballpen"), (114, "Sticky note")]),

 D("5a", 5, 116, 122, "WS · Sa pinakalikod",
   cam="**Slow crane down**", light="Gintong ilaw ng altar, stained glass",
   act="Simbahan na puno ng bisita. Naka-barong si JM, mag-isa sa **pinakalikod na upuan**", props="Simbahan, altar, mga bulaklak, pulang carpet",
   fx="—", vo="JM: \"Pumunta ako. Hindi ko alam kung bakit. Siguro… gusto ko lang siyang makitang masaya. Umupo ako sa pinakalikod.\"",
   music="**Panaginip**: verse, buo ang piano", trans="**Cut**",
   frames=[(116, "Simbahan"), (119.5, "Si JM")]),
 D("5b", 5, 122, 129, "WS · Bumukas ang pinto",
   cam="**Slow push** papunta kay Trish", light="Liwanag mula sa pinto",
   act="Bumukas ang malaking pinto. Naglalakad si **Trish** (puting gown, belo, bulaklak) sa aisle. Natulala si JM", props="Pintuan ng simbahan, aisle",
   fx="Liwanag", vo="JM: \"Bumukas ang pinto… at nakita ko siya. Ang ganda niya.\"",
   music="**Build**", trans="**Cut**",
   frames=[(122, "Pinto"), (125, "Trish"), (127.5, "JM")]),
 D("5c", 5, 129, 134, "CU · Naka-puti, pero hindi na para sa akin",
   cam="**Push-in**", light="Liwanag mula sa pinto",
   act="Malapitan si JM, may luha. Sa tabi niya, **sepia na alaala** ni Trish sa college na nanghihiram ng ballpen", props="Upuan ng simbahan",
   fx="Sepia na alaala (30%)", vo="JM: \"Naka-puti… pero hindi na para sa akin.\"",
   music="Build", trans="**Cut** sa beat",
   frames=[(129, "Luha"), (131.5, "Alaala")]),
 D("5d", 5, 134, 140, "MCU · Ngumiti at tumango si Trish",
   cam="**Static**", light="Malambot na liwanag sa likod",
   act="Napalingon si Trish kay JM. **Ngumiti… at tumango.** Payapa", props="Belo, bulaklak",
   fx="—", vo="JM: \"Habang naglalakad siya sa aisle, napatingin siya sa akin. Ngumiti siya… at tumango.\"",
   music="**Chorus 2**", trans="**Cut**",
   frames=[(134, "Lingon"), (137, "Ngiti at tango")]),
 D("5e", 5, 140, 147, "CU · Ngumiti rin si JM",
   cam="**Very slow push**", light="Mainit",
   act="Umiiyak pero nakangiti si JM, at tumango pabalik", props="—",
   fx="Luha", vo="JM: \"Doon ko lang naintindihan. Tapos na talaga kami. At okay na siya. Kaya ngumiti rin ako… at tumango pabalik.\"",
   music="Chorus 2", trans="**Cut**",
   frames=[(140, "Luha"), (143.5, "Ngiti at tango")]),
 D("5f", 5, 147, 152, "WS · Sa altar",
   cam="**Slow pull-out**", light="Gintong ilaw",
   act="Sinalubong ni **Carlo** si Trish sa altar. Pumalakpak nang marahan si JM mula sa likod", props="Altar",
   fx="—", vo="(musika lang)",
   music="Chorus 2, papahina", trans="**Dissolve** sa gabi",
   frames=[(147, "Altar"), (150, "JM")]),

 D("6a", 6, 152, 159, "Insert · \"Salamat sa pitong taon\"",
   cam="**Slow push**", light="Bokeh",
   act="Chat (Mar 28, 9:41 PM): **\"Salamat sa pagpunta, JM. Sana masaya ka rin. 🤍\"** → JM: **\"Congrats, Trish. Salamat sa pitong taon. 🙂\"** · Sent", props="Phone UI",
   fx="—", vo="JM: \"Pag-uwi ko, may message siya.\" TRISH: \"Salamat sa pagpunta, JM. Sana masaya ka rin.\" JM: \"Congrats, Trish. Salamat sa pitong taon.\"",
   music="Mahinang piano", trans="**Cut**",
   frames=[(152, "Message ni Trish"), (156, "Reply ni JM")]),
 D("6b", 6, 159, 166, "MS · Ang kahon ng alaala",
   cam="**Push-in**", light="Mainit na lampara sa gabi",
   act="Naka-barong pa si JM sa sofa, may kandong na kahong **\"ALAALA\"** (nasa loob ang notebook at ballpen). Wala na ang litrato nila sa pader. Payapang ngiti", props="Kahon, sofa",
   fx="—", vo="JM: \"Itinabi ko ang lumang notebook at ang ballpen. Hindi na para sa amin ang plano… pero natuto ako.\"",
   music="Bumabalik ang Panaginip", trans="**Cut**",
   frames=[(159, "Kahon"), (162.5, "Ngiti")]),

 D("7a", 7, 166, 173, "WS · Bagong umaga",
   cam="**Slow crane up**", light="Golden hour sa dagat",
   act="Nakatayo si JM sa dagat sa paglubog ng araw, magaan na ang mukha", props="Dagat",
   fx="—", vo="JM: \"Hindi lahat ng nagmamahalan, nagkakatuluyan. May mga taong itinuturo sa'yo kung paano magmahal. Para sa susunod… hindi mo na sayangin.\"",
   music="**Huling chorus**", trans="**Cut**",
   frames=[(166, "Dagat"), (170, "JM")]),
 D("7b", 7, 173, 180, "Insert · Ikaw na ang mauna",
   cam="**Slow push** sa draft", light="Bokeh na mainit",
   act="Chat kay **Mama ❤**: \"Ikaw na lang muna mag-sorry kay Papa, anak.\" → \"Opo, Ma. Ako na po mauuna. ❤\". Tinatype ni JM: **\"Pa, sorry po kanina…\"**", props="Phone UI",
   fx="—", vo="JM: \"Kaya kung may 'ikaw na lang mag-sorry' ka ngayon… ikaw na ang mauna.\"",
   music="Huling nota → fade out", trans="**Fade to black**",
   frames=[(173, "Chat"), (177, "Draft")]),
]

HEADER = """# Ang Ex na Ikakasal 💍 (Storyboard, ≈3:00)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Musika:** *Panaginip* (instrumental), ang audio na in-upload mo dati. Chorus 1 sa graduation (2d); tumitigil sa away (3a–3f); bumabalik nang mahina sa "Dalawang taon" (4a); chorus 2 sa ngiti at tango ni Trish (5d); huling chorus sa dagat (7a).
**Style:** flat **2D cartoon**, parehong style ng "Almost Tayo" at "Isang Daang Araw". Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/ex-na-ikakasal_narration.txt` (JM bilang narrator, first person / TRISH) · mga 340 na salita ≈ 3:00
**Images:** `storyboards/images_ex/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_ex/2d/out/<shot>.png`
**Hook:** "Ang wedding invitation niya… dumating sa mismong araw ng anniversary sana namin."
**Twist:** Sa loob ng invitation, isinauli ni Trish ang ballpen na hiniram niya noong unang araw nila: "Isinasauli ko na. Sana makapunta ka."
**Aral:** May mga taong itinuturo sa'yo kung paano magmahal. Para sa susunod, hindi mo na sayangin. Kaya kung may "ikaw na lang mag-sorry" ka ngayon… ikaw na ang mauna.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition · **F** = frame (30 fps)
**Color script:** HOOK = mainit na umaga pero tahimik · PITONG TAON = maliwanag at masaya · AWAY = malamig na asul na gabi → halos itim · DALAWANG TAON = kupas · KASAL = ginto at puti · DULO = golden hour

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Ekspresyon |
|---|---|---|
| **JM** (narrator) | **Asul na polo**, maikling buhok. Bahay: grey na knit. Trabaho: puting polo + ID lace. Kasal: **barong** | Malambing → ma-pride → nagsisisi → payapa |
| **TRISH** | **Mint na blouse**, **kulot na buhok**, dilaw na clip. Bahay: pink na knit. Kasal: **puting gown, bun, belo** | Masayahin → pagod → payapa at masaya |
| **CARLO** | Barong, salamin | Masaya |
| **Mga bisita** | Iba't ibang karakter mula sa ibang kuwento | — |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Apartment nina JM at Trish** | Bintana sa siyudad, asul na sofa, mesa, pinto, litrato nila, relo (1b, 3a–3f, 4c, 6b) |
| **Unibersidad** | Gusali na may mga column, mesa (2a, 2b, 2d) |
| **Kapihan** | Bintana sa bundok (2c) |
| **Opisina** | Cubicle, kalendaryo (4a) |
| **Simbahan** | Stained glass, pulang carpet, mga upuan na may bisita; dalawang anggulo: altar at pintuan (5a–5f) |
| **Dagat** | Golden hour (7a) |

## 🎞️ 2D animation notes
- **Mga plant at payoff:** ballpen (2a → 2f → 4d → 6b); "Kasal sa 30" sa notebook (2f → 6b); anniversary (1a → 4c); "Ikaw na lang mag-sorry" (3b → 3c → 7b); tango ni Trish (5d) → tango ni JM (5e).
- **Phone UI = pangalawang bida:** lock screen reminder, Messenger, story, at ang huling draft. Hawak nang 2–3 s para mabasa.
- **Alaala ni Trish** sa 5c: sepia, 30% opacity.
- **Walang captions**: text lang na bahagi ng phone UI, invitation at notebook.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Panaginip (instrumental):** intro sa hook; verse 1 sa college; **chorus 1 sa graduation (2d)**; **tumitigil sa away (3a–3f)**; mahinang balik sa "Dalawang taon"; build sa pagbukas ng pinto (5b); **chorus 2 sa ngiti at tango ni Trish (5d–5f)**; **huling chorus sa dagat (7a)**.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX (mahina):** papel ng sobre (1a, 4c), Messenger pop (2e, 6a), pagsara ng pinto (3e), kampana ng simbahan (5a), pagbukas ng malaking pinto (5b), marahang palakpak (5f), alon (7a).

## ✅ Crew check
- [x] Hook sa unang 6 s: invitation sa araw ng anniversary
- [x] Relatable sa Gen Z at millennials: 7-year relationship, pride, "ikaw na lang mag-sorry", story ng ex, wedding invite
- [x] Twist: isinauli ang ballpen
- [x] Walang namamatay
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral sa dulo + call to action ("ikaw na ang mauna")
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_ex/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Pitong taon · Ikaw na lang mag-sorry", "Dalawang taon · Ang kasal", "Salamat · Ang aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Ex na Ikakasal 💍</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:00 · musika: Panaginip (instrumental) · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 180
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "ex-na-ikakasal.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
