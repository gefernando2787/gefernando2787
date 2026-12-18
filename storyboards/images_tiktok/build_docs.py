# -*- coding: utf-8 -*-
"""Builds si-mama-at-ang-tiktok.md and images_tiktok/storyboard.html from one shot list.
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
    2: "ANG CRINGE NA NANAY",
    3: "ANG PAG-ALIS",
    4: "WALA SI MAMA",
    5: "ANG MGA DRAFT",
    6: "ANG SAYAW",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 5.9, 'CU · Hatinggabi, si Jasmine', cam='Push-in', light='—', act='Nakaupo sa kama, umiiyak pero nakangiti habang nanonood sa phone.', props='—', fx='—', vo='"Nahihiya ako noon sa nanay kong nagti-TikTok. Ngayon, doon ko na lang siya nakikita araw-araw."', music='—', trans='**Cut**', frames=[(0, 'Simula')], fb=False),
 D('1b', 1, 5.9, 10.9, 'Insert · Video ni Mama', cam='Bahagyang zoom', light='—', act='Si Mama, sumasayaw sa kusina gamit ang sandok. Caption: "Para sa anak kong maganda! 💃".', props='—', fx='—', vo='—', music='—', trans='**Cut**', frames=[(5.9, 'Simula')], fb=False),
 D('2a', 2, 10.9, 16.8, 'MS · Sayaw sa kusina', cam='Drift', light='—', act='Si Mama, nakataas ang sandok, sumasayaw habang nagluluto.', props='—', fx='—', vo='"Si Mama. Kwarenta’y dos anyos. Apatnapu’t pitong video ng sayaw sa kusina."', music='—', trans='**Cut**', frames=[(10.9, 'Simula')], fb=False),
 D('2b', 2, 16.8, 23.7, 'MS · Sa bakuran', cam='Drift', light='—', act='Si Mama, naka-wacky face, nagli-lip-sync habang naglalaba.', props='—', fx='—', vo='"Habang nagluluto… sumasayaw… Habang nagwawalis, may hashtag pa."', music='—', trans='**Cut**', frames=[(16.8, 'Simula')], fb=False),
 D('2c', 2, 23.7, 27.6, 'Insert · Profile ni Mama', cam='Static', light='—', act='"Mama Weng 💃 · 47 videos". Grid ng mga sayaw.', props='—', fx='—', vo='—', music='—', trans='**Cut**', frames=[(23.7, 'Simula')], fb=False),
 D('2d', 2, 27.6, 32.6, 'Insert · Naka-tag si Jasmine', cam='Static', light='—', act='"Para sa anak kong maganda! 💃 @jasmine".', props='—', fx='—', vo='"At iisa ang caption niya sa lahat…"', music='—', trans='**Cut**', frames=[(27.6, 'Simula')], fb=False),
 D('2e', 2, 32.6, 37.5, 'CU · Si Jasmine, nahihiya', cam='Push-in', light='—', act='Nakatakip ang bibig, gulat at hiya.', props='—', fx='—', vo='"Ako ’yon. Si Jasmine. At gusto ko nang lumubog sa lupa."', music='—', trans='**Cut**', frames=[(32.6, 'Simula')], fb=False),
 D('2f', 2, 37.5, 44.4, 'WS · Flashback: Family Day', cam='Wide, sepia', light='—', act='Batang Jasmine sa harap; si Mama, nakatayo sa likod, todo palakpak.', props='—', fx='—', vo='"Noong bata ako, gustong-gusto ko ’yon…"', music='—', trans='**Cut**', frames=[(37.5, 'Simula')], fb=True),
 D('2g', 2, 44.4, 49.3, 'CU · Flashback: Sayaw ni Mama', cam='Sepia', light='—', act='Sumasayaw si Mama sa likod ng mga bata.', props='—', fx='—', vo='"Sumasayaw pa siya sa likod habang nagpe-perform kami."', music='—', trans='**Cut**', frames=[(44.4, 'Simula')], fb=True),
 D('2h', 2, 49.3, 58.2, 'MS · Sa campus', cam='Drift', light='—', act='Ipinapakita ng mga kaklase ang phone, tawa nang tawa. Pilit ang ngiti ni Jasmine.', props='—', fx='—', vo='"Pero nag-college ako… Uy, Jas! Si Mama mo ’to, ’di ba?"', music='—', trans='**Cut**', frames=[(49.3, 'Simula')], fb=False),
 D('2i', 2, 58.2, 64.1, '2-shot · "Nakakahiya ka na!"', cam='Push-in', light='—', act='Sumisigaw si Jasmine; gulat si Mama sa lababo.', props='—', fx='—', vo='"Ma, tama na! Nakakahiya ka na!"', music='—', trans='**Cut**', frames=[(58.2, 'Simula')], fb=False),
 D('2j', 2, 64.1, 69.1, 'CU · Ngiting nawawala', cam='Push-in', light='—', act='Ngumiti lang si Mama, malungkot ang mata.', props='—', fx='—', vo='"Hindi siya sumagot. Ngumiti lang siya…"', music='—', trans='**Cut**', frames=[(64.1, 'Simula')], fb=False),
 D('2k', 2, 69.1, 75.0, 'MS · Mag-isa sa gabi', cam='Push-in', light='—', act='Nakaupo si Mama sa kusina, malungkot habang nakatingin sa phone.', props='—', fx='—', vo='"Mula noon, wala na siyang bagong video. Akala ko, tumigil na siya."', music='—', trans='**Cut**', frames=[(69.1, 'Simula')], fb=False),
 D('3a', 3, 75.0, 81.9, 'WS · Umuwi si Papa', cam='Drift', light='—', act='Naka-saklay si Papa; nag-aalala si Mama at si Jasmine.', props='—', fx='—', vo='"Naaksidente ang tricycle. Hindi siya makakapasada nang ilang buwan."', music='—', trans='**Cut**', frames=[(75.0, 'Simula')], fb=False),
 D('3b', 3, 81.9, 87.8, 'Insert · Mga bayarin', cam='Static', light='—', act='Tuition ₱18,500 · Kuryente (disconnection notice) · Gatas ni Kiko.', props='—', fx='—', vo='"Kasabay noon ang tuition ko. Ang gatas ni Kiko… Ang kuryente."', music='—', trans='**Cut**', frames=[(81.9, 'Simula')], fb=False),
 D('3c', 3, 87.8, 92.8, '2-shot · Ang sobre', cam='Push-in', light='—', act='Nakaupo si Mama sa hapag, may hawak na sobre.', props='—', fx='—', vo='"Kaya isang umaga, nakaupo si Mama sa hapag, may hawak na sobre."', music='—', trans='**Cut**', frames=[(87.8, 'Simula')], fb=False),
 D('3d', 3, 92.8, 98.7, 'CU · Si Mama', cam='Push-in', light='—', act='"Anak… may nakuha akong trabaho. Sa Saudi."', props='—', fx='—', vo='MAMA: "Anak… may nakuha akong trabaho. Sa Saudi. Dalawang taon lang."', music='—', trans='**Cut**', frames=[(92.8, 'Simula')], fb=False),
 D('3e', 3, 98.7, 103.6, 'CU · Si Jasmine', cam='Push-in', light='—', act='Natigilan si Jasmine.', props='—', fx='—', vo='"Hindi ako nakapagsalita." / MAMA: "Para sa tuition mo."', music='—', trans='**Cut**', frames=[(98.7, 'Simula')], fb=False),
 D('3f', 3, 103.6, 109.5, 'MS · Airport, ang yakap', cam='Drift', light='—', act='Mahigpit na yakap ni Mama; nakatayo lang si Jasmine.', props='—', fx='—', vo='"Sa airport, mahigpit niya akong niyakap. Ako, nakatayo lang."', music='—', trans='**Cut**', frames=[(103.6, 'Simula')], fb=False),
 D('3g', 3, 109.5, 117.4, 'WS · Paalam', cam='Wide', light='—', act='Kumakaway si Mama palayo; umiiyak si Kiko; naka-saklay si Papa.', props='—', fx='—', vo='MAMA: "Sayaw tayo minsan, ha?" / JASMINE: "Ma, ano ba…"', music='—', trans='**Cut**', frames=[(109.5, 'Simula')], fb=False),
 D('3h', 3, 117.4, 122.4, 'CU · Pagsisisi', cam='Push-in', light='—', act='Nag-iisa si Jasmine sa harap ng eroplano.', props='—', fx='—', vo='"Iyon ang huling sinabi ko sa kanya bago siya umalis."', music='—', trans='**Cut**', frames=[(117.4, 'Simula')], fb=False),
 D('4a', 4, 122.4, 128.3, 'WS · Tahimik na kusina', cam='Slow push', light='—', act='Walang tao, walang kanta.', props='—', fx='—', vo='"Tahimik ang bahay… Walang sandok na ginagawang mikropono."', music='—', trans='**Cut**', frames=[(122.4, 'Simula')], fb=False),
 D('4b', 4, 128.3, 135.2, 'MS · Sunog na adobo', cam='Drift', light='—', act='Umuusok ang kaldero; umiiyak si Kiko.', props='—', fx='—', vo='"Sunog. Umiyak si Kiko. ‘Ate, hindi ganyan ang luto ni Mama.’"', music='—', trans='**Cut**', frames=[(128.3, 'Simula')], fb=False),
 D('4c', 4, 135.2, 141.1, 'Insert · Video call', cam='Static', light='—', act='Pagod si Mama; double deck sa likod.', props='—', fx='—', vo='"Gabi-gabi, nagvi-video call si Mama. Pagod ang mukha niya…"', music='—', trans='**Cut**', frames=[(135.2, 'Simula')], fb=False),
 D('4d', 4, 141.1, 146.1, 'MS · Kwarto sa Saudi', cam='Push-in', light='—', act='Si Mama sa maliit na kwarto, naka-uniporme.', props='—', fx='—', vo='MAMA: "Anak, napanood mo na ba ’yung bago kong video?"', music='—', trans='**Cut**', frames=[(141.1, 'Simula')], fb=False),
 D('4e', 4, 146.1, 153.0, 'MS · "Busy po"', cam='Push-in', light='—', act='Si Jasmine sa kama, walang ginagawa.', props='—', fx='—', vo='"Hindi pa po, Ma. Busy po."', music='—', trans='**Cut**', frames=[(146.1, 'Simula')], fb=False),
 D('4f', 4, 153.0, 158.9, 'MS · Ang amo', cam='Drift', light='—', act='May sumisigaw sa likod; nag-aalala si Mama.', props='—', fx='—', vo='"Minsan, may naririnig akong sumisigaw sa likod niya…"', music='—', trans='**Cut**', frames=[(153.0, 'Simula')], fb=False),
 D('4g', 4, 158.9, 163.8, 'Insert · "Kumain ka na ba?"', cam='Static', light='—', act='Nakangiti ulit si Mama.', props='—', fx='—', vo='MAMA: "Okay lang ako, anak. Kumain ka na ba?"', music='—', trans='**Cut**', frames=[(158.9, 'Simula')], fb=False),
 D('5a', 5, 163.8, 168.8, 'CU · Hindi makatulog', cam='Push-in', light='—', act='Si Jasmine, nakatitig sa phone sa dilim.', props='—', fx='—', vo='"Isang gabi, hindi ako makatulog…"', music='—', trans='**Cut**', frames=[(163.8, 'Simula')], fb=False),
 D('5b', 5, 168.8, 173.7, 'Insert · Walang bagong post', cam='Static', light='—', act='Profile ni Mama: "Walang bagong post" · 📁 Drafts 52.', props='—', fx='—', vo='"Walang bagong video… Pero may isang folder… Drafts."', music='—', trans='**Cut**', frames=[(168.8, 'Simula')], fb=False),
 D('5c', 5, 173.7, 179.6, 'Insert · 52 drafts', cam='Zoom', light='—', act='Grid ng mga video, lahat may 🔒 "Only me".', props='—', fx='—', vo='"Limampu’t dalawang video. Lahat, Only me."', music='—', trans='**Cut**', frames=[(173.7, 'Simula')], fb=False),
 D('5d', 5, 179.6, 186.5, 'MS · Si Papa', cam='Drift', light='—', act='Pumasok si Papa, naka-saklay.', props='—', fx='—', vo='PAPA: "Alam mo ba kung bakit siya sumasayaw, anak?"', music='—', trans='**Cut**', frames=[(179.6, 'Simula')], fb=False),
 D('5e', 5, 186.5, 194.4, 'WS · Flashback: Evacuation center', cam='Sepia, ulan', light='—', act='Umiiyak ang batang Jasmine; sumasayaw si Mama para patahanin siya.', props='—', fx='—', vo='PAPA: "Noong binaha tayo… ang tanging nagpapatahan sa’yo… ang sayaw ng Mama mo."', music='—', trans='**Cut**', frames=[(186.5, 'Simula')], fb=True),
 D('5f', 5, 194.4, 200.3, 'Insert · Draft 1', cam='Static', light='—', act='"Para sa unang araw mo sa college, anak. Galingan mo!"', props='—', fx='—', vo='"Unang video…"', music='—', trans='**Cut**', frames=[(194.4, 'Simula')], fb=False),
 D('5g', 5, 200.3, 206.3, 'Insert · Draft 2', cam='Static', light='—', act='"Para sa birthday mo 🎂 Wala akong pambili ng cake."', props='—', fx='—', vo='"Ikalawa…"', music='—', trans='**Cut**', frames=[(200.3, 'Simula')], fb=False),
 D('5h', 5, 206.3, 212.2, 'Insert · Draft 3', cam='Static', light='—', act='"Scholar na ang anak ko!!!" hawak ang sulat.', props='—', fx='—', vo='"Ikatlo. Noong pumasa ako sa scholarship…"', music='—', trans='**Cut**', frames=[(206.3, 'Simula')], fb=False),
 D('5i', 5, 212.2, 220.1, 'Insert · Draft 4', cam='Static', light='—', act='Hindi sumasayaw si Mama. Nakaupo, namumula ang mata.', props='—', fx='—', vo='MAMA: "Okay lang, anak. Hindi na ako magpo-post. Pero sasayaw pa rin ako… para sa’yo."', music='—', trans='**Cut**', frames=[(212.2, 'Simula')], fb=False),
 D('5j', 5, 220.1, 224.0, 'ECU · Umiiyak si Jasmine', cam='Push-in', light='—', act='Luha sa ilaw ng phone.', props='—', fx='—', vo='—', music='—', trans='**Cut**', frames=[(220.1, 'Simula')], fb=False),
 D('5k', 5, 224.0, 230.9, 'Insert · Ang huling draft', cam='Static', light='—', act='Si Mama sa airport, umiiyak pero kumakaway.', props='—', fx='—', vo='MAMA: "Anak, pag nami-miss mo ’ko… sayawan mo lang ’to."', music='—', trans='**Cut**', frames=[(224.0, 'Simula')], fb=False),
 D('5l', 5, 230.9, 235.9, 'MS · Yakap sa phone', cam='Static', light='—', act='Yakap ni Jasmine ang phone sa dibdib, humahagulgol.', props='—', fx='—', vo='"Ilang oras akong umiyak."', music='—', trans='**Cut**', frames=[(230.9, 'Simula')], fb=False),
 D('6a', 6, 235.9, 239.8, 'MS · Tumayo siya', cam='Push-in', light='—', act='Determinado si Jasmine.', props='—', fx='—', vo='"Tapos, tumayo ako."', music='—', trans='**Cut**', frames=[(235.9, 'Simula')], fb=False),
 D('6b', 6, 239.8, 245.7, 'WS · Sa kusina', cam='Drift', light='—', act='Hawak ni Jasmine ang sandok; inaantok si Kiko; naka-saklay si Papa.', props='—', fx='—', vo='"Kinuha ko ang sandok. Ginising ko si Kiko. Pati si Papa…"', music='—', trans='**Cut**', frames=[(239.8, 'Simula')], fb=False),
 D('6c', 6, 245.7, 251.6, 'WS · Ang sayaw', cam='Drift', light='—', act='Sablay-sablay na sayaw; muntik madapa si Papa.', props='—', fx='—', vo='"Sinayaw namin ang sayaw ni Mama…"', music='—', trans='**Cut**', frames=[(245.7, 'Simula')], fb=False),
 D('6d', 6, 251.6, 256.6, 'Insert · Public post', cam='Static', light='—', act='"Para sa Mama kong maganda 💃🤍" · 🌐 Public · 24K ❤.', props='—', fx='—', vo='"Pinost ko. Public."', music='—', trans='**Cut**', frames=[(251.6, 'Simula')], fb=False),
 D('6e', 6, 256.6, 262.5, 'MS · 3 AM sa Saudi', cam='Push-in', light='—', act='Si Mama sa kama, tawa at iyak habang nanonood.', props='—', fx='—', vo='"Alas-tres ng madaling-araw sa Saudi…"', music='—', trans='**Cut**', frames=[(256.6, 'Simula')], fb=False),
 D('6f', 6, 262.5, 269.4, 'Insert · Video call', cam='Static', light='—', act='Parehong tawa nang tawa at umiiyak.', props='—', fx='—', vo='MAMA: "Anak… ang pangit mong sumayaw. Mana ka sa akin."', music='—', trans='**Cut**', frames=[(262.5, 'Simula')], fb=False),
 D('6g', 6, 269.4, 278.3, 'WS · Airport, pag-uwi', cam='Drift', light='—', act='Sinalubong ni Jasmine si Mama ng sayaw; nakatingin ang mga tao.', props='—', fx='—', vo='"Pagkalipas ng dalawang taon, umuwi si Mama… Sayaw."', music='—', trans='**Cut**', frames=[(269.4, 'Simula')], fb=False),
 D('6h', 6, 278.3, 284.2, 'WS · Buong pamilya', cam='Drift', light='—', act='Sabay-sabay na sumasayaw sa kusina.', props='—', fx='—', vo='"Ngayon, gabi-gabi, sabay kaming sumasayaw…"', music='—', trans='**Cut**', frames=[(278.3, 'Simula')], fb=False),
 D('6i', 6, 284.2, 290.1, 'MS · Pinagtatawanan pa rin', cam='Drift', light='—', act='Tawa ang mga kaklase; nagkibit-balikat si Jasmine, nakangiti.', props='—', fx='—', vo='"Cringe pa rin… Pero wala na akong pakialam."', music='—', trans='**Cut**', frames=[(284.2, 'Simula')], fb=False),
 D('6j', 6, 290.1, 300.0, 'WS · Ang aral', cam='Pull-back', light='—', act='Ang pamilya, sumasayaw sa kusina.', props='—', fx='—', vo='"…ang mga cringe na sandaling ’yan, iyon pala ang pinakahahanap-hanapin mo. Kaya habang nandiyan pa sila… sumayaw ka kasama nila."', music='—', trans='**Cut**', frames=[(290.1, 'Simula')], fb=False),
]

HEADER = """# Si Mama at ang TikTok 💃 (Storyboard, ≈5:00 · 50 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/si-mama-at-ang-tiktok_narration.txt` (si JASMINE ang narrator, first person) · mga 730 na salita ≈ 5:00
**Images:** `storyboards/images_tiktok/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_tiktok/2d/out/<shot>.png`
**Audience:** babae, 18–24
**Hook:** "Nahihiya ako noon sa nanay kong nagti-TikTok. Ngayon, doon ko na lang siya nakikita araw-araw."
**Curiosity:** Bakit "doon na lang"? Sinasagot sa 3d–3h (nag-abroad si Mama) at 5b–5k (ang 52 na nakatagong draft).
**Twist:** Hindi tumigil si Mama. Itinago lang niya ang mga sayaw bilang "Only me" na drafts, para kay Jasmine.
**Aral:** Pahalagahan ang mga "cringe" na sandali kasama ang magulang. Darating ang araw, iyon ang hahanap-hanapin mo.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** cringe era = maliwanag na kusina · away at pag-alis = malamig na asul · Saudi = madilim na kwarto · drafts = ilaw ng phone sa dilim · sayaw = mainit at maliwanag

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) |
|---|---|
| **JASMINE** (19, narrator) | **Mahabang buhok, puting clip**, pink na blouse · pantulog na lilac stripes sa bahay |
| **MAMA (Mama Weng)** (42) | **Kulot na buhok**, orange na floral, **apron at sandok** · gray na uniporme sa Saudi |
| **PAPA** | Puting sando, bigote · **naka-saklay** pagkatapos ng aksidente |
| **KIKO** (bunso) | Asul na stripes |
| **Mga kaklase** | Bea at Kim |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Kusina** | Bahay nina Jasmine (araw: maliwanag · gabi: asul) |
| **Kwarto ni Jasmine** | Madilim, ilaw ng phone |
| **Campus** | College |
| **Airport** | Pag-alis (3f–3h) at pag-uwi (6g) |
| **Kwarto sa Saudi** | Maliit, may double deck |
| **Phone inserts** | Generic na short-video app (**walang logo**): video, profile, drafts, video call |

## 🎞️ 2D animation notes
- **Plant at payoff:** sandok bilang mikropono (2a) → kinuha ni Jasmine ang sandok (6b); "Para sa anak kong maganda!" (1b) → "Para sa Mama kong maganda" (6d); sayaw sa evacuation center (5e) → sayaw sa airport (6g).
- **Walang namamatay.** OFW ang tema, kaya malakas sa shares.
- **Walang captions**: ang tanging text ay ang mga phone screen, ang mga bayarin at ang pisara.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na upbeat na tugtog para sa sayaw ni Mama (paulit-ulit na motif), nagiging mabagal na piano sa pag-alis at sa mga draft, tapos bumabalik nang buo sa sayaw ng pamilya.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX:** kaldero at sandok, tawanan sa campus, notification, eroplano, sigaw ng amo (malayo), pop ng video call.

## 📣 Para sa pag-post
- **Title:** "Nahihiya ako sa nanay kong nagti-TikTok… hanggang sa makita ko ang drafts niya"
- **Caption:** "Para sa lahat ng may nanay na ‘cringe’ 💃🤍 Habang nandiyan pa sila, sumayaw ka kasama nila. #SiMamaAtAngTikTok #OFW #KwentongPinoy"
- **Comment bait:** "I-tag ang nanay mong laging nagpo-post tungkol sa’yo. 😂👇"

## ✅ Crew check
- [x] Hook sa unang 6 s
- [x] Relatable sa babae, 18–24: college, hiya sa magulang, OFW na nanay
- [x] Walang namamatay; walang brand logo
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
        out.append(f"![{s['id']}](images_tiktok/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Ang cringe na nanay", "Ang pag-alis · Wala si Mama", "Ang mga draft · Ang sayaw"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Si Mama at ang TikTok 💃</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈5:00 · 50 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 300) < .2
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "si-mama-at-ang-tiktok.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
