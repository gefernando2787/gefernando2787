# -*- coding: utf-8 -*-
"""Builds isang-daang-araw.md and images_100/storyboard.html from one shot list.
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
    1: "HOOK · ANG PANAGINIP (0:00–0:10)",
    2: "ANG SIMULA (0:10–0:48)",
    3: "ANG BALITA AT ANG NOTEBOOK (0:48–1:19)",
    4: "ARAW-ARAW (1:19–1:53)",
    5: "ANG TOTOO · DAY 87–100 (1:53–2:17)",
    6: "DAY 101 (2:17–2:52)",
    7: "PANAGINIP · ANG ARAL (2:52–3:12)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D("1a", 1, 0, 5, "MS · Sayaw sa kusina (panaginip)", fb=True,
   cam="**Slow orbit/push-in** (z 1.25 → 1.35)", light="Rosas at gintong bloom, lumulutang na kislap",
   act="Nagsasayaw sina Paolo at Carla sa kusina, magkadikit ang noo, nakangiti", props="Kusina sa gabi, wall clock, kalendaryo",
   fx="Dream look: bloom + sparkles; maliliit na puso", vo="NARRATOR: \"Sabi ni Paolo, parang panaginip daw si Carla…\"",
   music="**Panaginip (instrumental)**: intro, pumasok sa unang nota", trans="**White dip** (8 frames) sa kwarto",
   frames=[(0, "Kislap"), (2, "Sayaw"), (4, "Ngiti")]),
 D("1b", 1, 5, 10, "MS · Gising si Paolo, walang katabi",
   cam="Static + **2% push**", light="Malamig na umaga mula sa bintana",
   act="Nakaupo si Paolo sa gilid ng kama; tinitingnan ang **bakanteng unan**", props="Kama, kumot, bintana",
   fx="—", vo="NARRATOR: \"…Hindi niya alam, si Carla pala ang mawawala na parang panaginip.\"",
   music="Intro, hinto sa isang mahabang nota", trans="**Cut** sa title beat / kapihan",
   frames=[(5, "Unan"), (7.5, "Lingon"), (9, "Buntong-hininga")]),

 D("2a", 2, 10, 17, "WS · Kapihan sa Tagaytay: natapon ang kape",
   cam="**Truck right**; Taal sa bintana (parallax .25)", light="Mainit na umaga, pendant lamps",
   act="Nabangga ni Paolo (berdeng plaid) ang mesa; **natapon ang kape sa sketchbook** ni Carla (coral na blouse, dilaw na clip). Gulat si Carla", props="Bilog na mesa, sketchbook, tasa, menu board \"KAPE\", Taal Lake sa bintana",
   fx="Splash ng kape (smear 3 frames), pawis ni Paolo", vo="NARRATOR: \"Nagkakilala sila sa isang maliit na kapihan sa Tagaytay. Natapon ni Paolo ang kape sa sketchbook ni Carla…\"",
   music="Verse 1 (kilig)", trans="**Cut**",
   frames=[(10, "Kapihan"), (12.5, "Natapon"), (15, "Gulat")]),
 D("2b", 2, 17, 22, "CU · Tumawa si Carla",
   cam="**Push-in** sa mukha", light="Gintong backlight",
   act="Itinaas ni Carla ang may mantsang sketchbook, **tumatawa**", props="Sketchbook na may mantsang kape",
   fx="Maliit na kislap", vo="CARLA: \"Okay lang. Mas maganda na nga, may kulay na.\"",
   music="Verse 1", trans="**Match cut** (tawa → ulan)",
   frames=[(17, "Sketchbook"), (19, "Tawa"), (21, "Tingin kay Paolo")]),
 D("2c", 2, 22, 27, "MS · Unang date sa ulan",
   cam="**Slow push-in**", light="Poste ng ilaw bilang halo",
   act="Iisang payong; nagtatawanan habang umuulan", props="Payong, kalye sa gabi",
   fx="Ulan, splash", vo="NARRATOR: \"Mula noon, hindi na sila naghiwalay. Unang date sa ulan.\"",
   music="Verse 1 → pre-chorus", trans="**Cut** sa beat",
   frames=[(22, "Ulan"), (24.5, "Payong"), (26, "Tawa")]),
 D("2d", 2, 27, 31, "MS · Sayawan sa kusina, walang kanta",
   cam="**Truck left** kasabay ng sayaw", light="Mainit na ilaw ng kusina",
   act="Nakataas ang mga kamay, nagkukulitan sa sayaw", props="Kusina, mesa",
   fx="Puso", vo="NARRATOR: \"Sayawan sa kusina kahit walang kanta.\"",
   music="Pre-chorus", trans="**Cut** sa beat",
   frames=[(27, "Sayaw"), (29, "Ikot"), (30.5, "Tawa")]),
 D("2e", 2, 31, 36, "WS · Kasal sa hardin",
   cam="**Crane up** papunta sa arko ng bulaklak", light="Golden hour + string lights",
   act="Paolo (barong) at Carla (puting lace, bulaklak) sa ilalim ng arko, nakangiti", props="Arko ng bulaklak, bahay-kubo, string lights",
   fx="Confetti ng petals", vo="NARRATOR: \"Kasal sa isang maliit na hardin, apatnapung bisita lang.\"",
   music="**Chorus** (unang buhos)", trans="**Dissolve** (12 frames) sa gabi",
   frames=[(31, "Arko"), (33, "Ngiti"), (35, "Petals")]),
 D("2f", 2, 36, 48, "MS · Hatinggabi: nakatitig si Paolo",
   cam="**Very slow push-in** (12 s)", light="Asul na buwan, malambot",
   act="Tulog si Carla; nakaupo si Paolo sa gilid ng kama, nakatitig sa kanya", props="Kama, kumot, bintana na may bituin",
   fx="—", vo="NARRATOR: \"Simple lang ang buhay nila… nakatitig si Paolo sa natutulog niyang asawa.\" PAOLO (bulong): \"Minsan natatakot akong pumikit. Baka paggising ko… panaginip ka lang.\"",
   music="Chorus → breakdown (piano lang)", trans="**Hard cut** sa puting ospital (tahimik 0.5 s)",
   frames=[(36, "Tulog si Carla"), (41, "Titig"), (45, "Bulong")]),

 D("3a", 3, 48, 57, "MS · Ang doktor",
   cam="Static, **slow push** kay Carla", light="Malamig na puti ng ospital",
   act="Hinawakan ng doktor ang balikat ni Carla; **natulala** si Carla", props="\"ONCOLOGY\" sign, hallway, mga pinto",
   fx="Bahagyang **blur** sa background (tunnel)", vo="NARRATOR: \"Pero isang umaga, sa ospital…\" DOKTOR: \"Stage four na po. Mga isang daang araw… siguro.\"",
   music="**Musika humina / tumigil**; tunog ng ospital", trans="**Cut**",
   frames=[(48, "Hallway"), (52, "Doktor"), (55, "Tulala")]),
 D("3b", 3, 57, 64, "MS · Umiiyak sa pasilyo, mag-isa",
   cam="**Slow pull-back** (lumiliit siya sa frame)", light="Malamig na mint",
   act="Nakaupo si Carla sa bench, tinatakpan ang bibig, **humahagulgol**; tapos pinunasan ang luha", props="Asul na upuan ng ospital",
   fx="Luha", vo="NARRATOR: \"Hindi siya umiyak sa harap ng doktor. Umiyak siya sa pasilyo, mag-isa… at bumili ng isang notebook.\"",
   music="Isang piano note lang", trans="**Cut** sa notebook",
   frames=[(57, "Hagulgol"), (60, "Punas ng luha"), (62.5, "Tayo")]),
 D("3c", 3, 64, 70, "Insert · \"Isang Daang Araw\"",
   cam="**Top-down**, slow drift", light="Mainit na lampara",
   act="Isinusulat ni Carla sa unang pahina: **\"Isang Daang Araw\"**", props="Notebook, asul na ballpen",
   fx="Sulat-kamay na lumilitaw (write-on)", vo="NARRATOR: \"Sa unang pahina, isinulat niya: 'Isang Daang Araw.'\"",
   music="Bumalik ang instrumental (verse 2, mahina)", trans="**Page turn**",
   frames=[(64, "Blangkong pahina"), (66, "Sulat"), (68.5, "Pamagat")]),
 D("3d", 3, 70, 79, "Insert · Ang listahan para kay Paolo",
   cam="**Slow tilt down** sa listahan", light="Mainit",
   act="\"Para kay Paolo ❤\": Day 1 adobo, Day 12 kuryente, Day 30 halaman, Day 45 matulog nang mag-isa, Day 60 mamalengke… may **patak ng luha** sa papel", props="Notebook",
   fx="Isa-isang lumilitaw ang mga linya", vo="NARRATOR: \"Hindi ito listahan ng mga gusto niyang gawin bago siya mawala. Listahan ito ng mga kailangang matutunan ni Paolo… para mabuhay nang wala siya.\"",
   music="Verse 2", trans="**Cut** sa beat (DAY 1 tab pops)",
   frames=[(70, "Pamagat"), (73.5, "Listahan"), (77, "Patak ng luha")]),

 D("4a", 4, 79, 86, "MS · DAY 1: Sunog na adobo",
   cam="**Snap zoom** sa usok, tapos hold", light="Maliwanag na umaga",
   act="Gulat si Paolo sa **itim na usok**; tumatawa si Carla, tinatakpan ang bibig", props="Kawali, sandok, kalan; sticky tab **DAY 1**",
   fx="Itim na usok, pawis", vo="NARRATOR: \"Day 1. Magluto ng adobo. Sunog.\" CARLA: \"Ulit tayo bukas, chef.\"",
   music="Verse 2 (bounce)", trans="**Cut** sa beat",
   frames=[(79, "Usok"), (82, "Gulat"), (84.5, "Tawa ni Carla")]),
 D("4b", 4, 86, 90, "MS · DAY 12: Bayad sa kuryente",
   cam="**Quick push**", light="Umaga",
   act="Nalilito si Paolo sa phone app; itinuturo ni Carla", props="Mga bill (MERALCO), mesa; tab **DAY 12**",
   fx="—", vo="NARRATOR: \"Day 12. Magbayad ng kuryente.\"",
   music="Verse 2", trans="**Cut** sa beat",
   frames=[(86, "Bills"), (88, "Turo")]),
 D("4c", 4, 90, 94, "MS · DAY 30: Diligan ang halaman",
   cam="**Truck right** sa mga paso", light="Maaraw",
   act="Nagdidilig si Paolo; tumatawa si Carla, itinuturo ang tamang paso", props="Mga paso, regadera; tab **DAY 30**",
   fx="Tubig", vo="NARRATOR: \"Day 30. Magdilig ng mga halaman ni Carla.\"",
   music="Pre-chorus", trans="**Cut** sa beat",
   frames=[(90, "Paso"), (92, "Dilig")]),
 D("4d", 4, 94, 98, "MS · DAY 45: Matulog nang mag-isa",
   cam="Static", light="Asul na gabi",
   act="Nakaupo si Paolo sa kama, nag-aalala; kumakaway si Carla mula sa pinto (\"tulog na\")", props="Kama; tab **DAY 45**",
   fx="—", vo="NARRATOR: \"Day 45. Matulog nang hindi siya hinihintay.\"",
   music="Pre-chorus", trans="**Cut** sa beat",
   frames=[(94, "Kama"), (96, "Kaway")]),
 D("4e", 4, 98, 104, "MS · DAY 60: Mamalengke · kontrast",
   cam="**Slow push** kay Carla (hindi kay Paolo)", light="Umaga, bahagyang malamig sa side ni Carla",
   act="Proud si Paolo sa bayong; sa likod, si Carla **pagod**, hawak ang dibdib", props="Bayong; tab **DAY 60**",
   fx="—", vo="NARRATOR: \"Day 60. Mamalengke nang mag-isa. Natatawa lang si Paolo… Hindi niya napapansin na pumapayat si Carla.\"",
   music="**Chorus 2**", trans="**Cut**",
   frames=[(98, "Bayong"), (101, "Pagod si Carla"), (103, "Hawak sa dibdib")]),
 D("4f", 4, 104, 113, "CU · Nagre-record si Carla sa gabi",
   cam="**Slow push-in** sa mukha", light="Ilaw lang ng phone",
   act="Naka-dilaw na bonnet si Carla, nagre-record sa phone; ngiti na may luha", props="Phone na may pulang REC dot, sala sa dilim",
   fx="Luha", vo="NARRATOR: \"Na mas madalas na siyang pagod. Na tuwing gabi… may nire-record siya sa phone.\"",
   music="Chorus 2 (mas malambot)", trans="**Dip to black** (10 frames)",
   frames=[(104, "Dilim"), (107.5, "REC"), (111, "Ngiti at luha")]),

 D("5a", 5, 113, 119, "MS · DAY 87: Hindi na makabangon",
   cam="Static, bahagyang **dutch angle**", light="Maputlang umaga",
   act="Nakaupo si Carla sa kama; nakaluhod si Paolo, umiiyak, inaabot ang kamay niya", props="Kama, mga gamot; tab **DAY 87**",
   fx="Luha", vo="NARRATOR: \"Day 87. Hindi na nakabangon si Carla. Doon na niya sinabi ang totoo.\" PAOLO: \"Bakit hindi mo sinabi?\"",
   music="**Bridge**", trans="**Cut**",
   frames=[(113, "Kama"), (116, "Luhod"), (118, "Tanong")]),
 D("5b", 5, 119, 127, "CU · \"Panaginip. Hindi bangungot.\"",
   cam="**Very slow push-in**", light="Mainit na rim light",
   act="Mahina si Carla, umiiyak pero nakangiti", props="Dilaw na bonnet",
   fx="Luha", vo="CARLA: \"Kasi gusto ko, ang huling isang daang araw natin… panaginip. Hindi bangungot.\"",
   music="Bridge (piano lang)", trans="**Cut**",
   frames=[(119, "Mukha"), (123, "Luha"), (126, "Ngiti")]),
 D("5c", 5, 127, 133, "Insert · DAY 100: Magkahawak ang kamay",
   cam="**Static**, ulan sa bintana", light="Asul na gabi",
   act="Kamay ni Paolo sa kamay ni Carla sa kumot; dahan-dahang **lumuwag** ang kamay niya", props="Kumot; tab **DAY 100**",
   fx="Ulan, bokeh", vo="NARRATOR: \"Day 100. Hawak ni Paolo ang kamay niya hanggang sa huling hininga.\"",
   music="Isang mahabang nota → **katahimikan**", trans="**Cut**",
   frames=[(127, "Kamay"), (130, "Hawak"), (132, "Luwag")]),
 D("5d", 5, 133, 137, "WS · Umuulan, gaya noon",
   cam="**Slow pull-back**", light="Poste ng ilaw sa ulan",
   act="Walang tao: **payong na nakataob** sa kalye, gaya ng unang date", props="Payong, kalye",
   fx="Ulan", vo="NARRATOR: \"Umuulan sa labas… gaya noong unang date nila.\"",
   music="Ulan lang", trans="**Fade to white** (umaga)",
   frames=[(133, "Ulan"), (135, "Payong")]),

 D("6a", 6, 137, 145, "MS · DAY 101: Adobo, hindi na sunog",
   cam="Static, **2% push**", light="Malinis na umaga",
   act="Mag-isang nagluluto si Paolo; maayos na adobo, puting singaw", props="Kawali; tab **DAY 101**",
   fx="Singaw", vo="NARRATOR: \"Kinabukasan, nagising si Paolo sa tahimik na bahay. Nagluto siya ng adobo. Hindi na sunog.\"",
   music="Bumalik ang **verse melody**, solo piano", trans="**Cut**",
   frames=[(137, "Kusina"), (140.5, "Adobo"), (143.5, "Tingin sa tabi")]),
 D("6b", 6, 145, 149, "MS · Namumulaklak ang mga halaman",
   cam="**Truck right**", light="Maaraw",
   act="Nagdidilig si Paolo; **namumulaklak** na ang mga paso ni Carla", props="Paso na may bulaklak",
   fx="Tubig", vo="NARRATOR: \"Nagdilig siya ng mga halaman. Nagbayad siya ng kuryente.\"",
   music="Verse", trans="**Cut**",
   frames=[(145, "Dilig"), (147, "Bulaklak")]),
 D("6c", 6, 149, 158, "Insert · Folder: \"Kapag nagising ka na\"",
   cam="**Slow push** sa phone; scroll", light="Ilaw ng screen",
   act="Folder na may **100 video**, Day 101, 102, 103…", props="Phone UI (Files)",
   fx="Scroll", vo="NARRATOR: \"Tapos may nakita siya sa phone. Isang folder: 'Kapag nagising ka na.' Isang daang video…\"",
   music="Pre-chorus build", trans="**Tap** → video",
   frames=[(149, "Folder"), (153, "Scroll"), (156.5, "Tap Day 101")]),
 D("6d", 6, 158, 167, "Insert · Video message ni Carla",
   cam="**Slow push-in** sa phone", light="Mainit na ilaw sa video",
   act="Si Carla sa video, naka-bonnet, kumakaway, nakangiti na may luha", props="Phone UI (video, Day 101.mp4)",
   fx="—", vo="CARLA (video): \"Good morning, mahal. Day 101. Kumain ka na ba? Hindi ako nawala, ha. Panaginip lang ako… na puwede mong balikan.\"",
   music="**Huling chorus** (buong buhos)", trans="**Cut** kay Paolo",
   frames=[(158, "Play"), (162, "Kaway"), (165.5, "Ngiti")]),
 D("6e", 6, 167, 172, "CU · Umiiyak at nakangiti si Paolo",
   cam="**Push-in**", light="Mainit na ilaw ng phone",
   act="Umiiyak si Paolo pero tumatawa, hawak ang phone sa dibdib", props="Phone",
   fx="Luha", vo="PAOLO: \"Kumain na ako, mahal. Hindi na sunog.\"",
   music="Huling chorus", trans="**Dissolve** sa gabi",
   frames=[(167, "Luha"), (169.5, "Ngiti"), (171, "Yakap sa phone")]),

 D("7a", 7, 172, 178, "MS · Gabi-gabi",
   cam="**Slow push-in**", light="Rosas na dream glow mula sa phone",
   act="Tulog si Paolo, nakangiti, hawak ang phone", props="Kama, kumot", fb=True,
   fx="Sparkles (simula ng panaginip)", vo="NARRATOR: \"Gabi-gabi, pinapanood ni Paolo ang isang video. At gabi-gabi, sa panaginip niya…\"",
   music="Outro", trans="**Dream dissolve** (sparkles)",
   frames=[(172, "Tulog"), (175, "Glow"), (177, "Kislap")]),
 D("7b", 7, 178, 184, "WS · Sayaw sa kusina (bookend)", fb=True,
   cam="**Crane up / pull-back** (mirror ng 1a)", light="Dream bloom",
   act="Nagsasayaw ulit sina Paolo at Carla sa kusina", props="Kusina", fx="Dream look, puso",
   vo="NARRATOR: \"…nagsasayaw pa rin sila sa kusina. Hindi na siya takot pumikit… dahil alam na niya kung saan siya babalik.\"",
   music="Outro", trans="**Dissolve** sa paglubog ng araw",
   frames=[(178, "Sayaw"), (181, "Ikot"), (183, "Puso")]),
 D("7c", 7, 184, 192, "WS · Ang aral, paglubog ng araw",
   cam="**Slow pull-back** hanggang lumiit si Paolo sa dalampasigan", light="Golden hour",
   act="Nakatayo si Paolo sa dalampasigan; sa tabi niya, **malabong anino ni Carla** (28%) na nakangiti", props="Dagat, araw", fb=True,
   fx="Dream sparkles; fade out", vo="NARRATOR: \"Ang ilang tao, dumarating na parang panaginip. Maikli lang… pero dala mo habambuhay.\"",
   music="Huling nota ng Panaginip → fade", trans="**Fade to black** (1.8 s)",
   frames=[(184, "Dagat"), (188, "Anino ni Carla"), (191, "Fade")]),
]

HEADER = """# Isang Daang Araw 🌙 (Storyboard, ≈3:10)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Musika:** *Panaginip* (instrumental), ia-upload mo. Ise-sync ang mga cut sa beat at sa chorus: unang chorus sa kasal (2e), huling chorus sa video message ni Carla (6d).
**Style:** flat **2D cartoon**, parehong style ng "Seen Zone" at "Ang Huling Voice Message". Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may voice tags para sa ElevenLabs):** `storyboards/isang-daang-araw_narration.txt` (NARRATOR / CARLA / PAOLO / DOKTOR) · mga 414 na salita ≈ 3:00
**Images:** `storyboards/images_100/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_100/2d/out/<shot>.png`
**Hook:** "Sabi ni Paolo, parang panaginip daw si Carla. Hindi niya alam… si Carla pala ang mawawala na parang panaginip."
**Aral:** Ang ilang tao, dumarating na parang panaginip. Maikli lang… pero dala mo habambuhay.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition · **F** = frame (30 fps)
**Color script:** PANAGINIP = rosas at ginto na may sparkles · SIMULA = mainit (kapihan, kusina, kasal) · OSPITAL = malamig na mint · ARAW-ARAW = maliwanag, unti-unting lumalamig sa side ni Carla · DAY 87–100 = asul at ulan · DAY 101 = malinis na umaga · DULO = golden hour

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Ekspresyon |
|---|---|---|
| **CARLA** (late 20s, artist) | **Coral na eyelet blouse**, mahabang buhok, **dilaw na clip**. Bahay: peach na knit. Kasal: puting lace. May sakit: **dilaw na knit bonnet** | Masayahin, mapagbiro; kalaunan, pagod pero laging nakangiti |
| **PAOLO** (≈30) | **Berdeng plaid na polo**, maikling buhok, stubble. Bahay: puting t-shirt. Kasal: barong | Medyo clumsy, malambing; wasak tapos payapa |
| **DOKTOR** | Puting coat, salamin, kulay-abong buhok | Mahinahon, malungkot |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Kapihan sa Tagaytay** (bago) | Malaking bintana sa **Taal Lake**, kahoy na dingding, pendant lamps, bilog na mesa, menu board \"KAPE\" |
| **Kusina** | Kalan, mesa, ref, bintana, wall clock; dito ang sayaw (1a, 2d, 7b) at ang adobo (4a, 6a) |
| **Kwarto** | Kama, kumot, bintana sa gabi |
| **Sala** | Sofa, mesa (bills sa 4b, recording sa 4f) |
| **Hardin / bakuran** | Bahay-kubo, arko ng bulaklak (kasal), mga paso ni Carla |
| **Ospital** | Hallway na may \"ONCOLOGY\", asul na upuan |
| **Kalye sa ulan** | Poste ng ilaw (unang date sa 2c, payong sa 5d) |
| **Dagat** | Golden hour sa dulo |

## 🎞️ 2D animation notes
- **Mga plant at payoff:** adobo (sunog sa 4a → maayos sa 6a); halaman (walang bulaklak sa 4c → namumulaklak sa 6b); ulan at payong (2c → 5d); sayaw sa kusina (1a → 2d → 7b); \"panaginip\" (1a, 2f, 5b, 6d, 7b).
- **DAY tabs:** maliit na sticky note sa sulok (DAY 1, 12, 30, 45, 60, 87, 100, 101). Bahagi ito ng notebook graphic, hindi caption.
- **Dream look** (1a, 7a–7c): rosas at gintong bloom + lumulutang na kislap; malabong 28% na anino ni Carla sa 7c.
- **Montage sa beat:** 4a–4e ay naka-cut sa beat ng verse 2 at pre-chorus.
- **Walang captions**: text lang na bahagi ng notebook, sticky tabs at phone UI.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Panaginip (instrumental):** pagkatapos mong i-upload, ita-time ko ang mga cut sa beat. Target: intro sa 1a–1b, verse 1 sa kapihan, **unang chorus sa kasal (2e)**, hinto o tahimik sa ospital (3a), verse 2 sa montage, **huling chorus sa video ni Carla (6d)**, outro sa 7b–7c.
- **Ducking:** hihina ang musika (−10 dB) tuwing may salita, lalakas sa mga pagitan.
- **SFX (mahina lang):** kape na natapon (2a), ulan (2c, 5c–5d), tunog ng ospital (3a), sulat ng ballpen (3c), usok at sizzle (4a), REC beep (4f), tap ng phone (6c).

## ✅ Crew check
- [x] Hook sa unang 10 s: panaginip → bakanteng unan
- [x] Malinaw na countdown (Day 1 → Day 101)
- [x] Plant at payoff: adobo, halaman, ulan at payong, sayaw sa kusina
- [x] Twist sa dulo: folder ng 100 video
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **PANAGINIP (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_100/2d/out/{s['id']}.png)\n")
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
    pages = ["Panaginip · Ang simula · Ang balita", "Ang notebook · Araw-araw · Ang totoo", "Day 100 · Day 101 · Panaginip"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Isang Daang Araw 🌙</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:10 · musika: Panaginip (instrumental) · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">PANAGINIP</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 192
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "isang-daang-araw.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
