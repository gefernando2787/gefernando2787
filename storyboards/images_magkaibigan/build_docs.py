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
    1: "HOOK · ANG BEST MAN (0:00–0:16)",
    2: "ILIGAN, 2003–2014 (0:16–1:14)",
    3: "MAYO 2017 (1:14–2:00)",
    4: "ANG HANAP (2:00–2:44)",
    5: "ANG KASAL (2:44–3:38)",
    6: "ANG ARAL (3:38–4:00)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 8, 'WS · Ang altar, araw ng kasal',
   cam='**Slow push-in** kay Ben', light='Mainit na ilaw ng simbahan',
   act='Nakatayo si **Ben** (barong) sa altar katabi si **Ana** (gown, belo). Kinakabahan siya, nakatingin sa pintuan.', props='Simbahan, pews, bulaklak',
   fx='—', vo='BEN: "Tuwing Ramadan, hinihintay ko siyang kumain. Tuwing Pasko, siya naman ang naghihintay sa akin. Ngayong kasal ko… isa lang ang hinihintay ko sa pintuan ng simbahan."',
   music='Mahinang kulintang-inspired na piano', trans='**Cut**',
   frames=[(0, 'Simula'), (4.0, 'Gitna')]),
 D('1b', 1, 8, 16, 'Insert · Message kay Nico',
   cam='**Static**, bahagyang zoom', light='Bokeh na berde at ginto',
   act='Messenger: "Pre… si Ben ’to." / "Ikakasal na ako. Ikaw lang ang naisip kong best man." · **Seen 9:15 PM**, walang reply pa.', props='Phone',
   fx='—', vo='BEN: "Siyam na taon na kaming hindi nagkikita. Pero siya lang ang naisip kong best man."',
   music='Notification pop', trans='**Flash** pabalik sa 2003',
   frames=[(8, 'Simula'), (12.0, 'Gitna')]),
 D('2a', 2, 16, 26, 'MS · Grade 3, Iligan',
   cam='**Slow push-in** sa dalawang bata', light='Maliwanag na classroom',
   act='Inaalok ni **batang Ben** ang pandesal kay **batang Nico** (naka-kopiah). Ngumiti si Nico at umiling: nagpupuasa siya.', props='Pisara: "Grade 3 · 2003", pandesal',
   fx='—', vo='BEN: "Iligan, 2003… May bago kaming kaklase na Maranao. Si Nico. Inalok ko siya ng pandesal… ‘Salamat, pero nagpupuasa ako.’ … Kaya itinabi ko na lang ang pandesal ko… at hinintay ko siya."',
   music='Kids chatter, piano', trans='**Cut**',
   frames=[(16, 'Simula'), (21.0, 'Gitna')]),
 D('2b', 2, 26, 36, 'WS · Maghrib sa bangko',
   cam='**Slow dolly** papalapit', light='Golden hour',
   act='Magkatabing nakaupo sa bangko sa labas ng bahay, tig-isang pandesal, sabay kumakain paglubog ng araw.', props='Bangko, bahay na kahoy, pandesal',
   fx='—', vo='BEN: "Pagsapit ng maghrib, sabay kaming kumain… Mula noon, tuwing Ramadan, hindi na ako kumakain sa harap niya."',
   music='Malayong adhan (mahina), kuliglig', trans='**Cut**',
   frames=[(26, 'Simula'), (31.0, 'Gitna')]),
 D('2c', 2, 36, 46, 'WS · Noche Buena 2004',
   cam='**Slow pan**', light='Mainit, may parol at Christmas tree',
   act='Kasama si Nico sa Noche Buena nina Ben. May hiwalay na plato si Nanay: "Para kay Nico 🤍 · manok · walang baboy".', props='Sala, parol, tree, karatula',
   fx='—', vo='BEN: "Tuwing Pasko naman, nasa Noche Buena namin si Nico. Si Mama, laging may hiwalay na luto para sa kanya. Manok. Walang baboy. May pangalan pa sa plato."',
   music='Christmas na piano', trans='**Cut**',
   frames=[(36, 'Simula'), (41.0, 'Gitna')]),
 D('2d', 2, 46, 56, 'MS · Hari Raya sa bahay nina Nico',
   cam='**Push-in** sa tray ng dodol', light='Maliwanag, may banderitas',
   act='Si **Inay** (naka-hijab) nag-aabot ng dodol. Tawa nang tawa si Ben habang kumakain.', props='Tray ng dodol',
   fx='—', vo='BEN: "Tuwing Hari Raya, ako naman ang nasa bahay nila. Si Inay… ang dami-daming dodol na ibinibigay sa akin."',
   music='Masayang piano', trans='**Cut**',
   frames=[(46, 'Simula'), (51.0, 'Gitna')]),
 D('2e', 2, 56, 64, 'MS · College',
   cam='**Static two-shot**', light='Maliwanag na campus',
   act='Teenagers na sina Ben at Nico, nagtatawanan, akbay-akbay.', props='Campus',
   fx='—', vo='BEN: "High school, college… hindi kami mapaghiwalay. Magkaiba ang dasal namin. Pero iisa ang tropa."',
   music='Piano', trans='**Dip to black**',
   frames=[(56, 'Simula'), (60.0, 'Gitna')]),
 D('2f', 2, 64, 74, 'MS · Ang burol ni Papa, 2014',
   cam='**Slow push-in**', light='Malamig na ilaw ng burol',
   act='Nakaupo si Ben (itim na damit, may ribbon) sa tabi ng kabaong. Katabi niya si Nico, tahimik, nakahawak sa balikat niya.', props='Burol, bangko',
   fx='—', vo='BEN: "Nang mamatay si Papa noong 2014, tatlong gabi siyang hindi umuwi. Nakaupo lang siya sa tabi ko sa burol. Hindi siya nagsasalita. Hindi na kailangan."',
   music='Tahimik na piano', trans='**Dip to black**',
   frames=[(64, 'Simula'), (69.0, 'Gitna')]),
 D('3a', 3, 74, 83, 'Insert · Mayo 2017',
   cam='**Static**', light='Madilim na bokeh',
   act='Messenger: "Pre, aalis muna kami. Lilikas daw kami." / "Huwag kang mag-alala. Okay kami." / Ben: "Ingat kayo, pre. Text ka pagdating n’yo, ha?"', props='Phone',
   fx='—', vo='BEN: "Mayo 2017. Nag-message si Nico. ‘Pre, aalis muna kami. Lilikas daw kami. Huwag kang mag-alala.’"',
   music='Tahimik, isang piano note', trans='**Cut**',
   frames=[(74, 'Simula'), (78.5, 'Gitna')]),
 D('3b', 3, 83, 90, 'WS · Ang paglikas',
   cam='**Slow track** kasabay nila', light='Malamig, gabi',
   act='Naglalakad sina Nico at Inay dala ang mga bag. Lumingon si Nico. (Walang anumang karahasan na ipinapakita.)', props='Mga bag, kalye',
   fx='—', vo='BEN: "Iyon na ang huli kong balita sa kanya."',
   music='Hangin, malungkot na piano', trans='**Cut**',
   frames=[(83, 'Simula'), (86.5, 'Gitna')]),
 D('3c', 3, 90, 98, 'MS · Naghihintay sa bangko',
   cam='**Slow push-in**', light='Golden hour, mas malungkot',
   act='Mag-isang nakaupo si **adult Ben** sa parehong bangko, may dalawang pandesal.', props='Bangko, dalawang pandesal',
   fx='—', vo='BEN: "Tuwing hapon, umuupo pa rin ako sa bangko, may dalawang pandesal. Naghihintay."',
   music='Piano', trans='**Cut**',
   frames=[(90, 'Simula'), (94.0, 'Gitna')]),
 D('3d', 3, 98, 104, 'Insert · Tawag',
   cam='**Static**', light='Madilim',
   act='Calling Nico… "Hindi ma-contact."', props='Phone',
   fx='—', vo='BEN: "Tinawagan ko siya nang ilang beses. Hindi na ma-contact."',
   music='Ring, tapos tahimik', trans='**Cut**',
   frames=[(98, 'Simula'), (101.0, 'Gitna')]),
 D('3e', 3, 104, 111, 'MS · Mga taon',
   cam='**Slow push-in**', light='Gabi sa opisina',
   act='Si Ben sa trabaho, pagod, nakatingin sa phone.', props='Opisina',
   fx='—', vo='BEN: "Lumipas ang mga taon. Nagtrabaho ako. Pero hindi ko siya nakalimutan."',
   music='Aircon hum, piano', trans='**Dip to black**',
   frames=[(104, 'Simula'), (107.5, 'Gitna')]),
 D('3f', 3, 111, 120, 'WS · Tanghalian sa opisina, Ramadan',
   cam='**Slow pan**', light='Maliwanag na opisina',
   act='Kumakain ang mga katrabaho; si Ben, nakangiti pero hindi kumakain, nakahawak sa dibdib. Tinutukso siya ng isa.', props='Opisina',
   fx='—', vo='BEN: "Tuwing Ramadan, hindi pa rin ako kumakain ng tanghalian sa harap ng kahit sino. Tinatawanan ako ng mga katrabaho ko. Pero ugali na ’yon. Para sa kanya."',
   music='Office chatter, piano', trans='**Cut**',
   frames=[(111, 'Simula'), (115.5, 'Gitna')]),
 D('4a', 4, 120, 129, 'MS · Listahan ng entourage',
   cam='**Slow push-in** sa papel', light='Mainit na ilaw sa bahay',
   act='Nakaupo sina Ben at **Ana**. Sa listahan: "Best man: ?" na naka-pula.', props='Listahan',
   fx='—', vo='BEN: "Nang magpakasal kami ni Ana, may isang linya sa listahan na hindi ko masulatan. Best man."',
   music='Piano bumabalik', trans='**Cut**',
   frames=[(120, 'Simula'), (124.5, 'Gitna')]),
 D('4b', 4, 129, 134, 'MS · Hanapin mo siya',
   cam='**Push-in**', light='Mainit',
   act='Tinapik ni Ana si Ben sa balikat, nakangiti.', props='—',
   fx='—', vo='ANA (sa VO ni Ben): "Hanapin mo siya."',
   music='Piano', trans='**Cut**',
   frames=[(129, 'Simula'), (131.5, 'Gitna')]),
 D('4c', 4, 134, 144, 'Insert · Post sa group',
   cam='**Slow scroll**', light='Bokeh na berde at ginto',
   act='Post sa "Mga Taga-Lanao 🤝": "Dodol ni Inay · Bukas na ulit ang tindahan namin! 🤍". Sa litrato: si Inay at si Nico.', props='Phone',
   fx='—', vo='BEN: "Sa isang group ng mga taga-Lanao, may post. ‘Dodol ni Inay. Bukas na ulit.’ At nandoon sila. Si Inay… at si Nico."',
   music='Heartbeat', trans='**Cut**',
   frames=[(134, 'Simula'), (139.0, 'Gitna')]),
 D('4d', 4, 144, 154, 'Insert · Ang sagot',
   cam='**Static**, bahagyang zoom', light='Mainit na bokeh',
   act='"Pre. 🥹" / "Siyam na taon. Akala ko nakalimutan mo na ako." / "Darating ako. Dadalhan kita ng dodol ni Inay. 🤍"', props='Phone',
   fx='—', vo='BEN: "Nag-message ako. Na-seen… ‘Pre. Siyam na taon. Akala ko nakalimutan mo na ako. Darating ako.’"',
   music='Typing dots, pop', trans='**Dip to white**',
   frames=[(144, 'Simula'), (149.0, 'Gitna')]),
 D('4e', 4, 154, 164, 'Insert · Video call',
   cam='**Static**, bahagyang zoom', light='Mainit na bokeh',
   act='Video call: si Nico (may bigote na) sa malaking screen, si Ben sa maliit. Parehong tumatawa habang umiiyak.', props='Phone',
   fx='—', vo='BEN: "Kinagabihan, nag-video call kami. Pareho kaming umiiyak. Pareho na kaming may bigote. Sabi niya, ‘Pre, tumaba ka.’ Sabi ko, ‘Ikaw rin.’ Tatlong oras kaming nag-usap…"',
   music='Call chime, tawanan', trans='**Dip to white**',
   frames=[(154, 'Simula'), (159.0, 'Gitna')]),
 D('5a', 5, 164, 173, 'WS · Bumukas ang pinto',
   cam='**Slow push-in** mula sa altar', light='Liwanag mula sa pinto',
   act='Pumasok si **Nico** (naka-kopiah at formal), may dalang kahon ng dodol.', props='Simbahan, kahon ng dodol',
   fx='—', vo='BEN: "Sa araw ng kasal ko, bumukas ang pinto ng simbahan. Naka-kopiah siya. May dalang dodol."',
   music='Piano + strings, lumalakas', trans='**Cut**',
   frames=[(164, 'Simula'), (168.5, 'Gitna')]),
 D('5b', 5, 173, 180, 'MS · Yakap',
   cam='**Static**, bahagyang push', light='Mainit',
   act='Magkayakap sina Ben at Nico sa harap ng altar, parehong umiiyak at tumatawa.', props='—',
   fx='—', vo='BEN: "Niyakap ko siya na parang Grade 3 pa rin kami."',
   music='Palakpakan', trans='**Cut**',
   frames=[(173, 'Simula'), (176.5, 'Gitna')]),
 D('5e', 5, 180, 189, 'MS · Ang singsing',
   cam='**Push-in** sa kamay ni Nico', light='Mainit na ilaw ng altar',
   act='Iniaabot ni Nico ang ring box, nanginginig ang kamay, kinakabahan. Natatawa sina Ben at Ana.', props='Ring box',
   fx='—', vo='BEN: "Sa harap ng altar, siya ang nag-abot ng singsing. Nanginginig ang kamay niya… mas kinakabahan pa siya kaysa sa akin."',
   music='Mahinang tawanan sa simbahan', trans='**Cut**',
   frames=[(180, 'Simula'), (184.5, 'Gitna')]),
 D('5c', 5, 189, 199, 'MS · Ang mesa sa reception',
   cam='**Push-in** sa karatula', light='Masaya, may banderitas',
   act='Nagulat si Nico: may karatulang "Para sa best man ko 🤍 · HALAL". Nakaturo si Ben, nakangiti.', props='Karatula',
   fx='—', vo='BEN: "Sa reception, may isang mesa na may pangalan niya. ‘Para sa best man ko. Halal.’ Gaya ng ginagawa ni Mama noon."',
   music='Reception ambience', trans='**Cut**',
   frames=[(189, 'Simula'), (194.0, 'Gitna')]),
 D('5f', 5, 199, 209, 'WS · Ang toast',
   cam='**Slow push-in**', light='Masaya, may confetti',
   act='Nakatayo si Nico, nakataas ang baso ng juice. Tawa nang tawa si Ben; si Ana, namumula at nakatakip ang bibig.', props='Reception, confetti',
   fx='—', vo='NICO (sa VO ni Ben): "Noong bata kami, hinihintay ni Ben na makakain ako. Ngayon, ako naman ang maghihintay… sa magiging inaanak ko." / BEN: "Nagtawanan ang lahat. Si Ana, namula."',
   music='Tawanan, palakpakan', trans='**Cut**',
   frames=[(199, 'Simula'), (204.0, 'Gitna')]),
 D('5d', 5, 209, 218, 'Insert · Sulat ni Inay',
   cam='**Slow push-in**', light='Mainit na lampara',
   act='Sa loob ng kahon ng dodol: "Para kay Ben. Ang anak kong hindi ko iniluwal, pero lagi kong pinaglulutuan. 🤍 — Inay"', props='Sulat, kahon ng dodol',
   fx='—', vo='BEN: "Sa kahon ng dodol, may sulat si Inay. ‘Para kay Ben. Ang anak kong hindi ko iniluwal, pero lagi kong pinaglulutuan.’"',
   music='Piano melody', trans='**Cut**',
   frames=[(209, 'Simula'), (213.5, 'Gitna')]),
 D('6a', 6, 218, 230, 'MS · Sa parehong bangko',
   cam='**Slow dolly**', light='Golden hour',
   act='Naka-barong at formal pa, nakaupo ulit sila sa lumang bangko, nag-aabutan ng pandesal. Sa tabi, malabong alaala ng dalawang batang sila.', props='Bangko, pandesal',
   fx='—', vo='BEN: "Magkaiba ang dasal namin. Magkaiba ang araw ng pista."',
   music='Buong piano', trans='**Cut**',
   frames=[(218, 'Simula'), (224.0, 'Gitna')]),
 D('6b', 6, 230, 240, 'WS · Paglubog ng araw',
   cam='**Crane up / pull back**', light='Golden hour',
   act='Maliit na sila sa frame, magkatabi sa bangko sa harap ng lumang bahay.', props='—',
   fx='—', vo='BEN: "Pero iisa ang paraan ng pagmamahal… ang hintayin ang isa’t isa."',
   music='Piano fade out', trans='**Fade out**',
   frames=[(230, 'Simula'), (235.0, 'Gitna')]),
]

HEADER = """# Magkaibigan 🤝 (Storyboard, ≈4:00)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/magkaibigan_narration.txt` (si BEN ang narrator, first person) · mga 500 na salita ≈ 4:00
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
- **Mga dagdag na eksena (4 na minuto):** burol ni Papa (2f), Ramadan sa opisina (3f), video call (4e), singsing (5e), toast (5f).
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
    pages = ["Hook · Iligan 2003 · Mayo 2017", "Ang hanap · Ang kasal · Ang aral"]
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
const page=+(new URLSearchParams(location.search).get('p')||1), per=14, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Magkaibigan 🤝</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · malambot na piano</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 240
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "magkaibigan.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
