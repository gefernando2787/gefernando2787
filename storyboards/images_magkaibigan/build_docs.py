# -*- coding: utf-8 -*-
"""Builds magkaibigan.md and images_magkaibigan/storyboard.html from one shot list.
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
    1: "HOOK",
    2: "ILIGAN, 2003–2014",
    3: "MAYO 2017",
    4: "ANG HANAP",
    5: "ANG KASAL",
    6: "ANG ARAL",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0.0, 3.07, 'CU · Dalawang bata sa bangko, maghrib', cam='Push-in', light='—', act='Batang Ben at batang Nico, tig-isang **pandesal sa kamay**, tawa nang tawa paglubog ng araw.', props='—', fx='—', vo='BEN: "Tuwing Ramadan, hinihintay ko siyang kumain."', music='—', trans='**Cut**', frames=[(0.0, 'Simula')], fb=False),
 D('1b', 1, 3.07, 6.31, 'MS · Noche Buena', cam='Drift pakanan', light='—', act='Si Nico sa Noche Buena nina Ben; may plato na "Para kay Nico".', props='—', fx='—', vo='BEN: "Tuwing Pasko, siya naman ang naghihintay sa akin."', music='—', trans='**Cut**', frames=[(3.07, 'Simula')], fb=False),
 D('1c', 1, 6.31, 10.73, 'MS · Ang altar', cam='Push-in kay Ben', light='—', act='Kinakabahan si Ben sa altar, nakatingin sa pinto. Katabi si Ana.', props='—', fx='—', vo='BEN: "Ngayong kasal ko… isa lang ang hinihintay ko sa pintuan ng simbahan."', music='—', trans='**Cut**', frames=[(6.31, 'Simula')], fb=False),
 D('1d', 1, 10.73, 15.39, 'Insert · Message kay Nico', cam='Bahagyang zoom', light='—', act='"Ikaw lang ang naisip kong best man." · Seen, walang reply.', props='—', fx='—', vo='BEN: "Siyam na taon na kaming hindi nagkikita…"', music='—', trans='**Cut**', frames=[(10.73, 'Simula')], fb=False),
 D('2a', 2, 15.39, 18.45, 'WS · Grade 3, Iligan', cam='Wide, kita ang pisara', light='—', act='Pisara: "Grade 3 · 2003". Kumakaway si Ben; bago si Nico.', props='—', fx='—', vo='BEN: "Iligan, 2003. Grade 3."', music='—', trans='**Cut**', frames=[(15.39, 'Simula')], fb=False),
 D('2b', 2, 18.45, 21.28, 'CU · Si Nico', cam='Zoom kay Nico', light='—', act='Mahiyaing ngiti ni batang Nico (naka-kopiah).', props='—', fx='—', vo='BEN: "May bago kaming kaklase na Maranao. Si Nico."', music='—', trans='**Cut**', frames=[(18.45, 'Simula')], fb=False),
 D('2c', 2, 21.28, 23.02, '2-shot · Inalok ang pandesal', cam='Push-in', light='—', act='Iniaabot ni Ben ang **pandesal na hawak niya**.', props='—', fx='—', vo='BEN: "Inalok ko siya ng pandesal."', music='—', trans='**Cut**', frames=[(21.28, 'Simula')], fb=False),
 D('2d', 2, 23.02, 26.32, 'CU · "Nagpupuasa ako"', cam='Drift', light='—', act='Ngumiti si Nico, kamay sa dibdib.', props='—', fx='—', vo='BEN: "Salamat, pero nagpupuasa ako."', music='—', trans='**Cut**', frames=[(23.02, 'Simula')], fb=False),
 D('2e', 2, 26.32, 31.53, 'CU · Si Ben, nalito', cam='Drift', light='—', act='Hawak ni Ben ang pandesal sa dibdib, nagtataka, tapos ngumiti at naghintay.', props='—', fx='—', vo='BEN: "Hindi ko alam kung ano \'yon… at hinintay ko siya."', music='—', trans='**Cut**', frames=[(26.32, 'Simula')], fb=False),
 D('2f', 2, 31.53, 35.74, 'WS · Maghrib sa bangko', cam='Push-in', light='—', act='Sabay kumakain sa bangko, **pandesal sa kamay**.', props='—', fx='—', vo='BEN: "Pagsapit ng maghrib, sabay kaming kumain…"', music='—', trans='**Cut**', frames=[(31.53, 'Simula')], fb=False),
 D('2g', 2, 35.74, 39.6, 'MS · Recess tuwing Ramadan', cam='Drift', light='—', act='Pisara: "Ramadan · 2004". Hindi kumakain si Ben sa harap ni Nico.', props='—', fx='—', vo='BEN: "Mula noon, tuwing Ramadan, hindi na ako kumakain sa harap niya."', music='—', trans='**Cut**', frames=[(35.74, 'Simula')], fb=False),
 D('2h', 2, 39.6, 42.8, 'WS · Noche Buena 2004', cam='Wide', light='—', act='Kasama si Nico sa Noche Buena.', props='—', fx='—', vo='BEN: "Tuwing Pasko naman, nasa Noche Buena namin si Nico."', music='—', trans='**Cut**', frames=[(39.6, 'Simula')], fb=False),
 D('2i', 2, 42.8, 49.46, 'CU · Plato para kay Nico', cam='Push-in sa karatula', light='—', act='Inaabot ni Mama ang plato: "Para kay Nico · manok · walang baboy".', props='—', fx='—', vo='BEN: "Si Mama, laging may hiwalay na luto… May pangalan pa sa plato."', music='—', trans='**Cut**', frames=[(42.8, 'Simula')], fb=False),
 D('2j', 2, 49.46, 52.45, 'WS · Hari Raya', cam='Wide', light='—', act='Bahay nina Nico, banderitas.', props='—', fx='—', vo='BEN: "Tuwing Hari Raya, ako naman ang nasa bahay nila."', music='—', trans='**Cut**', frames=[(49.46, 'Simula')], fb=False),
 D('2k', 2, 52.45, 57.24, 'CU · Ang dodol ni Inay', cam='Push-in sa tray', light='—', act='Tawa nang tawa si Ben sa dami ng dodol.', props='—', fx='—', vo='BEN: "Si Inay… ang dami-daming dodol."', music='—', trans='**Cut**', frames=[(52.45, 'Simula')], fb=False),
 D('2l', 2, 57.24, 59.44, 'MS · High school', cam='Drift', light='—', act='Teen Ben at Nico, nagbibiruan.', props='—', fx='—', vo='BEN: "High school, college…"', music='—', trans='**Cut**', frames=[(57.24, 'Simula')], fb=False),
 D('2m', 2, 59.44, 64.25, 'MS · Iisang tropa', cam='Drift', light='—', act='Binata na sila, tawa nang tawa.', props='—', fx='—', vo='BEN: "Magkaiba ang dasal namin. Pero iisa ang tropa."', music='—', trans='**Cut**', frames=[(59.44, 'Simula')], fb=False),
 D('2n', 2, 64.25, 68.67, 'WS · Burol ni Papa, 2014', cam='Wide, kita ang banner', light='—', act='Nakaupo si Nico sa tabi ni Ben.', props='—', fx='—', vo='BEN: "Nang mamatay si Papa… tatlong gabi siyang hindi umuwi."', music='—', trans='**Cut**', frames=[(64.25, 'Simula')], fb=False),
 D('2o', 2, 68.67, 73.76, 'CU · Tahimik na samahan', cam='Push-in', light='—', act='Tinatapik ni Nico ang balikat ni Ben.', props='—', fx='—', vo='BEN: "Hindi siya nagsasalita. Hindi na kailangan."', music='—', trans='**Cut**', frames=[(68.67, 'Simula')], fb=False),
 D('3a', 3, 73.76, 81.17, 'Insert · Mayo 2017', cam='Static; lumalabas ang message', light='—', act='"Pre, aalis muna kami. Lilikas daw kami."', props='—', fx='—', vo='BEN: "Mayo 2017. Nag-message si Nico…"', music='—', trans='**Cut**', frames=[(73.76, 'Simula')], fb=False),
 D('3b', 3, 81.17, 83.52, 'WS · Paglikas', cam='Drift', light='—', act='Naglalakad sina Inay at Nico na may dalang bag. Walang karahasan.', props='—', fx='—', vo='BEN: "Iyon na ang huli kong balita sa kanya."', music='—', trans='**Cut**', frames=[(81.17, 'Simula')], fb=False),
 D('3c', 3, 83.52, 88.93, 'MS · Naghihintay sa bangko', cam='Push-in', light='—', act='Adult Ben, **pandesal sa kamay**, isa pa sa tabi niya.', props='—', fx='—', vo='BEN: "Tuwing hapon… may dalawang pandesal. Naghihintay."', music='—', trans='**Cut**', frames=[(83.52, 'Simula')], fb=False),
 D('3d', 3, 88.93, 92.47, 'Insert · Hindi ma-contact', cam='Static', light='—', act='Call screen: "Hindi ma-contact".', props='—', fx='—', vo='BEN: "Tinawagan ko siya nang ilang beses…"', music='—', trans='**Cut**', frames=[(88.93, 'Simula')], fb=False),
 D('3e', 3, 92.47, 96.99, 'MS · Opisina, umaga', cam='Drift', light='—', act='Pagod si Ben, nakatingin sa phone.', props='—', fx='—', vo='BEN: "Lumipas ang mga taon. Nagtrabaho ako."', music='—', trans='**Cut**', frames=[(92.47, 'Simula')], fb=False),
 D('3f', 3, 96.99, 101.68, 'CU · Ramadan sa opisina', cam='Push-in', light='—', act='Hindi kumakain si Ben ng tanghalian.', props='—', fx='—', vo='BEN: "Tuwing Ramadan, hindi pa rin ako kumakain…"', music='—', trans='**Cut**', frames=[(96.99, 'Simula')], fb=False),
 D('3g', 3, 101.68, 106.77, 'WS · Tinatawanan', cam='Drift', light='—', act='Tawa nang tawa ang mga katrabaho; nakangiti si Ben.', props='—', fx='—', vo='BEN: "Pero ugali na \'yon. Para sa kanya."', music='—', trans='**Cut**', frames=[(101.68, 'Simula')], fb=False),
 D('4a', 4, 106.77, 112.36, 'MS · Ang listahan', cam='Push-in', light='—', act='"Best man: ?" sa listahan ng entourage.', props='—', fx='—', vo='BEN: "May isang linya sa listahan… Best man."', music='—', trans='**Cut**', frames=[(106.77, 'Simula')], fb=False),
 D('4b', 4, 112.36, 114.83, 'CU · Si Ana', cam='Drift', light='—', act='Tinatapik ni Ana si Ben.', props='—', fx='—', vo='BEN: "Hanapin mo siya."', music='—', trans='**Cut**', frames=[(112.36, 'Simula')], fb=False),
 D('4c', 4, 114.83, 119.46, 'Insert · Group post', cam='Static', light='—', act='"Dodol ni Inay · Bukas na ulit."', props='—', fx='—', vo='BEN: "Sa isang group ng mga taga-Lanao, may post."', music='—', trans='**Cut**', frames=[(114.83, 'Simula')], fb=False),
 D('4d', 4, 119.46, 122.61, 'ECU · Ang litrato', cam='Zoom sa litrato', light='—', act='Sina Inay at Nico sa post.', props='—', fx='—', vo='BEN: "At nandoon sila. Si Inay… at si Nico."', music='—', trans='**Cut**', frames=[(119.46, 'Simula')], fb=False),
 D('4e', 4, 122.61, 125.07, 'Insert · Na-seen', cam='Static', light='—', act='Seen, wala pang reply.', props='—', fx='—', vo='BEN: "Nag-message ako. Na-seen."', music='—', trans='**Cut**', frames=[(122.61, 'Simula')], fb=False),
 D('4f', 4, 125.07, 129.98, 'Insert · Ang reply', cam='Static', light='—', act='"Siyam na taon. Akala ko nakalimutan mo na ako. Darating ako."', props='—', fx='—', vo='BEN: "Pre…"', music='—', trans='**Cut**', frames=[(125.07, 'Simula')], fb=False),
 D('4g', 4, 129.98, 135.79, 'Insert · Video call', cam='Push-in', light='—', act='Pareho silang umiiyak, may bigote na.', props='—', fx='—', vo='BEN: "Kinagabihan, nag-video call kami…"', music='—', trans='**Cut**', frames=[(129.98, 'Simula')], fb=False),
 D('4h', 4, 135.79, 139.7, 'Insert · "Tumaba ka"', cam='Drift', light='—', act='Tawa nang tawa, palit ng frame.', props='—', fx='—', vo='BEN: "Pre, tumaba ka." / "Ikaw rin."', music='—', trans='**Cut**', frames=[(135.79, 'Simula')], fb=False),
 D('4i', 4, 139.7, 143.56, 'MS · Hatinggabi', cam='Drift', light='—', act='Si Ben sa sofa, tawa pa rin habang kausap si Nico.', props='—', fx='—', vo='BEN: "Tatlong oras kaming nag-usap…"', music='—', trans='**Cut**', frames=[(139.7, 'Simula')], fb=False),
 D('5a', 5, 143.56, 147.35, 'CU · Bumukas ang pinto', cam='Push-in kay Ben', light='—', act='Nagulat si Ben sa altar.', props='—', fx='—', vo='BEN: "Sa araw ng kasal ko, bumukas ang pinto ng simbahan."', music='—', trans='**Cut**', frames=[(143.56, 'Simula')], fb=False),
 D('5b', 5, 147.35, 150.35, 'MS · Si Nico', cam='Push-in', light='—', act='Naka-kopiah, may dalang kahon ng dodol.', props='—', fx='—', vo='BEN: "Naka-kopiah siya. May dalang dodol."', music='—', trans='**Cut**', frames=[(147.35, 'Simula')], fb=False),
 D('5c', 5, 150.35, 153.92, '2-shot · Yakap', cam='Drift', light='—', act='Nagyakap sila sa altar, parehong umiiyak.', props='—', fx='—', vo='BEN: "Niyakap ko siya na parang Grade 3 pa rin kami."', music='—', trans='**Cut**', frames=[(150.35, 'Simula')], fb=False),
 D('5d', 5, 153.92, 157.21, 'MS · Ang singsing', cam='Drift', light='—', act='Inaabot ni Nico ang singsing.', props='—', fx='—', vo='BEN: "Sa harap ng altar, siya ang nag-abot ng singsing."', music='—', trans='**Cut**', frames=[(153.92, 'Simula')], fb=False),
 D('5e', 5, 157.21, 161.54, 'CU · Nanginginig', cam='Push-in, **nanginginig** ang kamay', light='—', act='Kinakabahan si Nico.', props='—', fx='—', vo='BEN: "Nanginginig ang kamay niya…"', music='—', trans='**Cut**', frames=[(157.21, 'Simula')], fb=False),
 D('5f', 5, 161.54, 164.61, 'WS · Reception', cam='Wide', light='—', act='Ang mesang may karatula.', props='—', fx='—', vo='BEN: "Sa reception, may isang mesa na may pangalan niya."', music='—', trans='**Cut**', frames=[(161.54, 'Simula')], fb=False),
 D('5g', 5, 164.61, 166.75, 'ECU · "Halal"', cam='Zoom sa karatula', light='—', act='"Para sa best man ko · HALAL".', props='—', fx='—', vo='BEN: "Para sa best man ko. Halal."', music='—', trans='**Cut**', frames=[(164.61, 'Simula')], fb=False),
 D('5h', 5, 166.75, 169.06, 'Flashback · Si Mama', cam='White flash, sepia', light='—', act='Si Mama noong 2004, inaabot ang plato kay Nico.', props='—', fx='—', vo='BEN: "Gaya ng ginagawa ni Mama noon."', music='—', trans='**Cut**', frames=[(166.75, 'Simula')], fb=True),
 D('5i', 5, 169.06, 174.91, 'MS · Ang toast', cam='Push-in kay Nico', light='—', act='Nakatayo si Nico, nakataas ang baso.', props='—', fx='—', vo='BEN: "Noong bata kami, hinihintay ni Ben na makakain ako."', music='—', trans='**Cut**', frames=[(169.06, 'Simula')], fb=False),
 D('5j', 5, 174.91, 178.95, 'MS · "Inaanak"', cam='Drift', light='—', act='Itinuturo ni Nico sina Ben at Ana; gulat si Ana.', props='—', fx='—', vo='BEN: "Ngayon, ako naman ang maghihintay… sa magiging inaanak ko."', music='—', trans='**Cut**', frames=[(174.91, 'Simula')], fb=False),
 D('5k', 5, 178.95, 182.53, 'WS · Tawanan', cam='Wide', light='—', act='Nagtawanan ang lahat; namula si Ana.', props='—', fx='—', vo='BEN: "Nagtawanan ang lahat. Si Ana, namula."', music='—', trans='**Cut**', frames=[(178.95, 'Simula')], fb=False),
 D('5l', 5, 182.53, 185.48, 'ECU · Kahon ng dodol', cam='Zoom', light='—', act='Ang kahon ng dodol.', props='—', fx='—', vo='BEN: "Sa kahon ng dodol, may sulat si Inay."', music='—', trans='**Cut**', frames=[(182.53, 'Simula')], fb=False),
 D('5m', 5, 185.48, 190.94, 'Insert · Sulat ni Inay', cam='Static', light='—', act='"Ang anak kong hindi ko iniluwal, pero lagi kong pinaglulutuan."', props='—', fx='—', vo='BEN: "Para kay Ben…"', music='—', trans='**Cut**', frames=[(185.48, 'Simula')], fb=False),
 D('6a', 6, 190.94, 194.74, 'MS · Bangko, ngayon', cam='Push-in', light='—', act='Nag-aabutan sila ng **pandesal sa kamay**; may anino ng dalawang batang sila.', props='—', fx='—', vo='BEN: "Magkaiba ang dasal namin. Magkaiba ang araw ng pista."', music='—', trans='**Cut**', frames=[(190.94, 'Simula')], fb=False),
 D('6b', 6, 194.74, 200.87, 'WS · Paglubog ng araw', cam='Pull-back', light='—', act='Ang bangko, ang bahay, ang dalawang magkaibigan.', props='—', fx='—', vo='BEN: "Pero iisa ang paraan ng pagmamahal… ang hintayin ang isa\'t isa."', music='—', trans='**Cut**', frames=[(194.74, 'Simula')], fb=False),
]

HEADER = """# Magkaibigan 🤝 (Storyboard, ≈3:21 · 50 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/magkaibigan_narration.txt` (si BEN ang narrator, first person) · mga 500 na salita ≈ 3:21
**Images:** `storyboards/images_magkaibigan/page1.jpg` – `page2.jpg`; isa-isang frame sa `images_magkaibigan/2d/out/<shot>.png`
**Hook:** "Tuwing Ramadan, hinihintay ko siyang kumain. Tuwing Pasko, siya naman ang naghihintay sa akin."
**Curiosity:** Sino ang hinihintay ni Ben sa pintuan ng simbahan, at bakit siyam na taon silang hindi nagkita? Sinasagot sa 3a–4d.
**Twist:** May mesa sa reception na "Para sa best man ko · Halal", gaya ng ginagawa ng nanay ni Ben noong bata sila, at may sulat si Inay sa kahon ng dodol.
**Aral:** Magkaiba ang dasal, magkaiba ang pista, pero iisa ang paraan ng pagmamahal: ang hintayin ang isa't isa.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** 2003–2012 = mainit at maliwanag · 2017 = malamig na asul · paghahanap = unti-unting umiinit · kasal at bangko = golden hour

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) |
|---|---|
| **BEN** (narrator, Kristiyano) | **Orange na stripes** noong bata, tuft sa buhok · adult: asul na polo / **barong** sa kasal |
| **NICO** (Maranao) | **Itim na kopiah** (may gintong guhit paglaki), berdeng damit · formal na navy sa kasal |
| **INAY** (nanay ni Nico) | **Hijab**, floral na damit · gumagawa ng dodol |
| **MAMA at PAPA ni Ben** | Pink na floral / puting sando, bigote |
| **ANA** (asawa ni Ben) | Mahabang buhok, peach na knit · gown sa kasal |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Classroom (Iligan, 2003)** | Pisara na "Grade 3 · 2003" |
| **Bangko sa labas ng bahay** | Lumang bahay na kahoy, golden hour (bumabalik sa 3c at 6a–6b) |
| **Sala ni Ben** | Noche Buena, parol, Christmas tree |
| **Bahay nina Nico** | Hari Raya, banderitas, tray ng dodol |
| **Simbahan** | Altar at pintuan |
| **Phone inserts** | Messenger at community group (**walang brand logo**) |

## 🎞️ 2D animation notes
- **Pacing:** isang shot bawat linya ng narration (≈4 s bawat shot), may galaw ang camera sa bawat cut. **Pandesal laging nasa kamay** (1a, 2c–2f, 3c, 6a).
- **Mga dagdag na eksena:** burol ni Papa (2f), Ramadan sa opisina (3f), video call (4e), singsing (5e), toast (5f).
- **Plant at payoff:** pandesal sa bangko (2b) → dalawang pandesal habang naghihintay (3c) → nag-aabutan ng pandesal bilang adults (6a); hiwalay na plato ni Mama (2c) → mesang "Halal" sa reception (5c); hindi kumakain si Ben sa harap ni Nico (2b) → hindi pa rin kumakain sa harap ng iba tuwing Ramadan (3f); dodol ni Inay (2d) → kahon ng dodol at sulat (5a, 5d).
- **Respeto sa kultura:** walang stereotype. Ang paglikas noong 2017 ay ipinapakita lang sa mensahe at sa paglalakad na may bag, **walang karahasan**. Kathang-isip ang mga character.
- **Walang captions**: ang tanging text ay ang pisara, karatula, phone screens at sulat ni Inay.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na piano na may kaunting **kulintang-inspired** na nota (original, hindi kinopya sa ibang kanta). Masaya sa 2003–2012, tahimik sa Mayo 2017, unti-unting bumabalik sa paghahanap, buo sa kasal at sa bangko.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX:** classroom chatter (2a), kuliglig (2b), notification (1b, 3a, 4d), ring (3d), heartbeat (4c), pinto ng simbahan at palakpakan (5a–5b).

## 📣 Para sa pag-post
- **Title:** "Ang Best Man Kong Maranao" o "Magkaibigan"
- **Caption:** "Tuwing Ramadan, hinihintay ko siyang kumain. Tuwing Pasko, siya naman ang naghihintay sa akin. 🤝 Iba ang dasal, pero iisa ang tropa. #Magkaibigan #Mindanao #Iligan #KwentongPinoy"
- **Comment bait:** "I-tag ang kaibigan mong iba ang relihiyon pero kapatid na ang turing mo. 🤍👇"

## ✅ Crew check
- [x] Hook sa unang 8 s
- [x] Relatable sa 25–34 na taga-Mindanao: Iligan, Lanao, Hari Raya, dodol, pandesal sa bangko
- [x] Walang karahasan; may respeto sa dalawang relihiyon
- [x] Walang captions
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_magkaibigan/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Iligan 2003", "Iligan · Mayo 2017 · Ang hanap", "Ang kasal · Ang aral"]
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
const page=+(new URLSearchParams(location.search).get('p')||1), per=18, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Magkaibigan 🤝</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:21 · 50 shots, sabay sa narration · original na piano</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 200.87) < .05
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "magkaibigan.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
