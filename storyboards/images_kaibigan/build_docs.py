# -*- coding: utf-8 -*-
"""Builds kaibigan.md and images_kaibigan/storyboard.html from one shot list.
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
    1: "HOOK · 2:03 AM (0:00–0:12)",
    2: "SI RICA (0:12–0:50)",
    3: "ANG GABING 'YON (0:50–1:22)",
    4: "KINAUMAGAHAN (1:22–1:56)",
    5: "ANG MGA HINDI KO NAKITA (1:56–2:27)",
    6: "PAGKATAPOS (2:27–2:48)",
    7: "ANG ARAL + HELPLINE (2:48–3:05)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 6, 'Insert · Lock screen 2:03 AM',
   cam='**Slow push** sa phone', light='Madilim, asul na bokeh',
   act='Lock screen: **Martes, Setyembre 10 · 2:03**. Notification mula kay **Rica 🌻**: "Best, gising ka pa ba? Need ko ng kausap ngayon."', props='Phone',
   fx='—', vo='KAYE: "Alas dos ng umaga… nang mag-message ang best friend ko."',
   music='Mahinang piano, ticking ng orasan', trans='**Cut**',
   frames=[(0, "Simula"), (3.0, "Gitna")]),
 D('1b', 1, 6, 12, 'MS · Si Kaye sa kama',
   cam='**Push-in** sa mukha', light='Gabi, ilaw lang ng phone',
   act='Nakahiga si **Kaye** (lavender na pajama), pagod ang mukha, hawak ang phone', props='Kwarto, fairy lights, corkboard na "BEST"',
   fx='Ilaw ng phone sa mukha', vo='KAYE: "Hindi ko alam… iyon na pala ang huling beses."',
   music='Piano', trans='**Flash** pabalik',
   frames=[(6, "Simula"), (9.0, "Gitna")]),
 D('2a', 2, 12, 19, 'WS · Magkaibigan sa campus',
   cam='**Truck right**', light='Maliwanag na umaga',
   act='Nakaupo sa bench sina **Kaye** at **Rica** (pony, pink na ribbon), tawa nang tawa. Kumakaway si Rica', props='Campus, bench',
   fx='—', vo='KAYE: "Si Rica. Best friend ko mula high school…"',
   music='Masiglang gitara', trans='**Cut**',
   frames=[(12, "Simula"), (15.5, "Gitna")]),
 D('2b', 2, 19, 25, 'MS · Kulitan sa kapihan',
   cam='**Slow push-in**', light='Mainit na kapihan',
   act='Nag-wacky face si Rica, natatawang tinatakpan ni Kaye ang bibig', props='Kapihan, dalawang tasa',
   fx='—', vo='KAYE: "Siya ang pinakamaingay sa barkada… laging may wacky na mukha sa bawat litrato."',
   music='Gitara', trans='**Cut** sa beat',
   frames=[(19, "Simula"), (22.0, "Gitna")]),
 D('2c', 2, 25, 31, 'Insert · Photobooth strip',
   cam='**Tilt down** sa strip', light='Mainit na lampara',
   act='Apat na frame: nakangiti, wacky, nakangiti, wacky. "BEST FRIENDS ✌"', props='Photobooth strip sa mesa',
   fx='—', vo='KAYE: "Kahit saan kami pumunta… kami lang dalawa."',
   music='Gitara humihina', trans='**Dissolve**',
   frames=[(25, "Simula"), (28.0, "Gitna")]),
 D('2d', 2, 31, 37, 'WS · Nag-iisa si Rica',
   cam='**Slow push-in** kay Rica', light='Kupas na kulay',
   act='Nakaupong mag-isa si Rica, nakayuko. Nag-aalalang nakatingin si Kaye mula sa malayo', props='Campus, bench',
   fx='—', vo='KAYE: "Pero nitong mga nakaraang buwan… nagbago siya. Naging tahimik. Madalas mag-isa."',
   music='Gitara tumigil; mahinang piano', trans='**Cut**',
   frames=[(31, "Simula"), (34.0, "Gitna")]),
 D('2e', 2, 37, 43, 'Insert · Mga late-night chat',
   cam='**Scroll** pababa', light='Madilim na bokeh',
   act='Messenger: "Best, ang bigat ng pakiramdam ko 😔" (1:12 AM), "Sorry ha, ako na naman." (1:47 AM), "Gising ka pa? 🥺" (2:30 AM). Maiikling reply ni Kaye: "huy bakit na naman", "matulog ka na lang best"', props='Phone',
   fx='—', vo='KAYE: "Halos gabi-gabi, nagme-message siya… Sorry daw, siya na naman."',
   music='Messenger pop', trans='**Cut**',
   frames=[(37, "Simula"), (40.0, "Gitna")]),
 D('2f', 2, 43, 50, 'MS · Unan sa mukha',
   cam='**Static**, bahagyang push', light='Gabi',
   act='Tinakpan ni Kaye ng unan ang mukha niya', props='Kwarto',
   fx='—', vo='KAYE: "Ayoko mang aminin… napapagod na ako."',
   music='Buntong-hininga', trans='**Cut** sa itim',
   frames=[(43, "Simula"), (46.5, "Gitna")]),
 D('3a', 3, 50, 56, 'Insert · "Nandiyan ka pa ba?"',
   cam='**Push-in**', light='Madilim',
   act='Dalawang message ni Rica, may typing indicator', props='Phone',
   fx='—', vo='RICA: "Best, gising ka pa ba?… Nandiyan ka pa ba? Gusto ko lang mailabas lahat ng sama ng loob ko ngayon."',
   music='Halos tahimik; ticking', trans='**Cut**',
   frames=[(50, "Simula"), (53.0, "Gitna")]),
 D('3b', 3, 56, 63, 'CU · Inis na nagta-type si Kaye',
   cam='**Push-in** sa mukha', light='Ilaw ng phone',
   act='Nakakunot ang noo ni Kaye habang mabilis na nagta-type', props='Kwarto',
   fx='—', vo='KAYE: "Alas dos na ng umaga… Tama na muna drama, okay? Itulog mo na lang \'yan."',
   music='Typing SFX', trans='**Cut**',
   frames=[(56, "Simula"), (59.5, "Gitna")]),
 D('3c', 3, 63, 69, 'Insert · Seen',
   cam='**Static**', light='Madilim',
   act='Naipadala ang reply. **Seen 2:06 AM**. Walang sagot', props='Phone',
   fx='—', vo='KAYE: "Seen. Hindi na siya nag-reply. Napangiti pa ako… mabuti."',
   music='Katahimikan', trans='**Cut**',
   frames=[(63, "Simula"), (66.0, "Gitna")]),
 D('3d', 3, 69, 75, 'Insert · Good night',
   cam='**Slow push**', light='Madilim',
   act='"Good night, best! 😴" / "Good night din, best. 🤍"', props='Phone',
   fx='—', vo='KAYE: "Nag-good night ako. Nag-good night din siya."',
   music='Messenger pop', trans='**Cut**',
   frames=[(69, "Simula"), (72.0, "Gitna")]),
 D('3e', 3, 75, 82, 'WS · Mahimbing na tulog',
   cam='**Slow pull-out**', light='Asul na gabi',
   act='Tulog si Kaye. Sa tabi niya, nakataob ang phone na **umiilaw at nagba-vibrate**, at hindi niya naririnig', props='Kwarto',
   fx='Ilaw ng phone', vo='KAYE: "At mahimbing akong nakatulog."',
   music='Mahinang vibrate (**plant**)', trans='**Fade** sa itim',
   frames=[(75, "Simula"), (78.5, "Gitna")]),
 D('4a', 4, 82, 88, 'WS · Unit test',
   cam='**Slow push** sa bakanteng upuan', light='Maliwanag na classroom',
   act='Nasa pisara ang **UNIT TEST · Psych 101 · 1:00 PM**. Nag-aalalang lumilingon si Kaye sa **bakanteng upuan** ni Rica', props='Classroom',
   fx='—', vo='KAYE: "Kinaumagahan, may unit test kami. Tanghali na… wala pa rin si Rica."',
   music='Ingay ng klase', trans='**Cut**',
   frames=[(82, "Simula"), (85.0, "Gitna")]),
 D('4b', 4, 88, 94, 'MS · Tumatawag si Kaye',
   cam='**Truck left**', light='Hallway',
   act='Nasa hallway si Kaye, nakadikit ang phone sa tainga', props='Hallway, lockers',
   fx='—', vo='KAYE: "Tinawagan ko siya. Ring lang nang ring."',
   music='Ring tone', trans='**Cut**',
   frames=[(88, "Simula"), (91.0, "Gitna")]),
 D('4c', 4, 94, 100, 'Insert · Calling Rica 🌻',
   cam='**Static**', light='—',
   act='Call screen: "Rica 🌻 · Calling…"', props='Phone',
   fx='—', vo='KAYE: "Hanggang may sumagot."',
   music='Ring tumigil', trans='**Cut**',
   frames=[(94, "Simula"), (97.0, "Gitna")]),
 D('4d', 4, 100, 108, 'Split · Kaye / Tita',
   cam='**Static**, bahagyang push', light='Hallway / madilim na sala',
   act='Itaas: si Kaye, nag-aalala. Ibaba: si **Tita** (nanay ni Rica), namumugto ang mata', props='Hallway / bahay',
   fx='—', vo='TITA: "Hello… sino \'to?" KAYE: "Tita? Nandiyan po ba si Rica? May unit test po kasi kami."',
   music='Katahimikan', trans='**Cut**',
   frames=[(100, "Simula"), (104.0, "Gitna")]),
 D('4e', 4, 108, 116, 'CU · Humagulgol si Tita',
   cam='**Very slow push**', light='Madilim na sala',
   act='Umiiyak si Tita. **Walang anumang detalye kung paano o bakit**', props='Bahay',
   fx='—', vo='TITA: "Wala na siya… Wala na ang anak ko."',
   music='Walang musika', trans='**Hard cut**',
   frames=[(108, "Simula"), (112.0, "Gitna")]),
 D('5a', 5, 116, 122, 'CU · Natulala si Kaye',
   cam='**Static**', light='Kupas',
   act='Tulala si Kaye. Nahulog ang phone sa sahig', props='Hallway',
   fx='—', vo='KAYE: "Hindi ko na narinig ang sumunod."',
   music='High-pitched ring (tinnitus), malabo', trans='**Cut**',
   frames=[(116, "Simula"), (119.0, "Gitna")]),
 D('5b', 5, 122, 128, 'WS · Alaala ni Rica',
   cam='**Slow push**', light='Kupas, malabong liwanag',
   act='Sa dulo ng hallway, malabong **alaala ni Rica** (35% opacity) na nakangiti kay Kaye, tapos tumalikod at naglaho', props='Hallway',
   fx='Ghost fade', vo='KAYE: "Parang nakita ko siya sa dulo ng hallway… nakangiti. Tapos tumalikod siya… at nawala."',
   music='Mahinang piano', trans='**Dissolve**',
   frames=[(122, "Simula"), (125.0, "Gitna")]),
 D('5c', 5, 128, 134, 'Insert · Missed calls',
   cam='**Scroll**', light='Madilim na pula',
   act='**4 missed calls** mula kay Rica 🌻: 2:21, 2:24, 2:30, 2:31 AM', props='Phone',
   fx='—', vo='KAYE: "Apat na missed call… habang mahimbing akong natutulog."',
   music='Vibrate (payoff sa 3e)', trans='**Cut**',
   frames=[(128, "Simula"), (131.0, "Gitna")]),
 D('5d', 5, 134, 141, 'Insert · "Hindi ko na kaya."',
   cam='**Very slow push**', light='Madilim',
   act='Pagkatapos ng good night, isa pang message (2:33 AM): **"Hindi ko na kaya."**', props='Phone',
   fx='—', vo='KAYE: "At ang huli niyang message… hindi lang pala good night." (mahabang hinto)',
   music='Katahimikan', trans='**Cut**',
   frames=[(134, "Simula"), (137.5, "Gitna")]),
 D('5e', 5, 141, 147, 'MS · Umiiyak sa sahig',
   cam='**Slow pull-out**', light='Malamig na liwanag',
   act='Nakaupo si Kaye sa sahig ng hallway, yakap ang tuhod, humahagulgol', props='Hallway',
   fx='Luha', vo='(Walang salita)',
   music='Piano', trans='**Fade** sa itim',
   frames=[(141, "Simula"), (144.0, "Gitna")]),
 D('6a', 6, 147, 154, 'WS · Bulaklak sa upuan',
   cam='**Slow push**', light='Mahinang liwanag ng hapon',
   act='Sa upuan ni Rica: bulaklak at litrato niya. Sa pisara: "Rica 🌻 · Mahal ka namin." Naglagay si Kaye ng isang bulaklak', props='Classroom',
   fx='—', vo='KAYE: "Hindi \'yon drama. Baka iyon na ang pinakamatapang niyang ginawa… ang humingi ng tulong. At hindi ako nakinig."',
   music='Piano', trans='**Cut**',
   frames=[(147, "Simula"), (150.5, "Gitna")]),
 D('6b', 6, 154, 160, 'MS · 2 AM ulit',
   cam='**Push-in**', light='Gabi, ilaw ng phone',
   act='Gising si Kaye sa kama, may binabasa sa phone', props='Kwarto',
   fx='—', vo='KAYE: "Hanggang ngayon, gising pa rin ako tuwing alas dos."',
   music='Piano', trans='**Cut**',
   frames=[(154, "Simula"), (157.0, "Gitna")]),
 D('6c', 6, 160, 167, 'Insert · Sumagot na siya',
   cam='**Slow push**', light='Mainit na bokeh',
   act='Message ni **Ken** (2:07 AM): "gising ka pa? ang bigat lang ng araw ko". Sagot ni Kaye: "Gising pa ako. 🤍 Kwentuhan tayo? Tawag ako?"', props='Phone',
   fx='—', vo='KAYE: "At kapag may nag-message na \'Gising ka pa ba?\'… sumasagot na ako. \'Oo. Nandito ako.\'"',
   music='Piano umaangat', trans='**Cut**',
   frames=[(160, "Simula"), (163.5, "Gitna")]),
 D('7a', 7, 167, 175, 'WS · Nakikinig si Kaye',
   cam='**Slow pull-out**', light='Umaga, mainit',
   act='Sa bench, nakikinig si Kaye kay **Ken**, hawak ang balikat niya', props='Campus, bench',
   fx='—', vo='KAYE: "Kung may kaibigan kang laging nagkukwento ng bigat… pakinggan mo siya. Kahit pagod ka. Kahit alas dos na."',
   music='Piano', trans='**Fade** sa card',
   frames=[(167, "Simula"), (171.0, "Gitna")]),
 D('7b', 7, 175, 185, 'Card · Hindi ka nag-iisa',
   cam='**Static**', light='Madilim na asul, mainit na glow',
   act='**Hindi ka nag-iisa.** NCMH Crisis Hotline 24/7: **1553** · 0917-899-8727 · 0908-639-2672', props='—',
   fx='—', vo='KAYE: "At kung ikaw ang may mabigat na pinagdadaanan… magsabi ka. May makikinig sa\'yo. Hindi ka nag-iisa."',
   music='Piano, huling nota', trans='**Fade out**',
   frames=[(175, "Simula"), (180.0, "Gitna")]),
]

HEADER = """# Kaibigan 🌻 (Storyboard, ≈3:05)

> ⚠️ **Sensitibong tema (pagpapakamatay).** Sinusunod ang mga gabay sa ligtas na pagkukuwento: **hindi ipinapakita o binabanggit kung paano** nangyari, walang detalye ng lugar o paraan, hindi ito ginagawang "maganda" o solusyon, at may **helpline card sa dulo**.

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/kaibigan_narration.txt` (KAYE bilang narrator, first person / RICA / TITA) · mga 340 na salita ≈ 3:00
**Images:** `storyboards/images_kaibigan/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_kaibigan/2d/out/<shot>.png`
**Hook:** "Alas dos ng umaga… nang mag-message ang best friend ko."
**Twist:** Apat na missed call at isang huling message, "Hindi ko na kaya.", habang mahimbing siyang natutulog.
**Aral:** Hindi drama ang paghingi ng tulong. Kung may kaibigan kang laging nagkukwento ng bigat, pakinggan mo siya. At kung ikaw ang may pinagdadaanan, magsabi ka. Hindi ka nag-iisa.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** HOOK = madilim na asul · SI RICA = maliwanag at masaya → kupas · ANG GABI = asul at malamig · KINAUMAGAHAN = maliwanag pero tahimik → kupas · PAGKATAPOS = mahinang liwanag · DULO = mainit na liwanag ng pag-asa

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Ekspresyon |
|---|---|---|
| **KAYE** (narrator) | **Bob na buhok**, dilaw na clip. Bahay: lavender na pajama. School: puting uniform, navy na ribbon | Masaya → pagod at inis → gulat → nagsisisi → mapag-aruga |
| **RICA** | **Ponytail na may pink na ribbon**. Orange na knit; school uniform | Masayahin at wacky → tahimik at malungkot |
| **TITA** | Nanay ni Rica, **floral na damit**, bun | Umiiyak |
| **KEN** | Kaklase, berdeng polo | Malungkot → gumagaan ang loob |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Kwarto ni Kaye** | Kama, fairy lights, corkboard na "BEST", litrato nila ni Rica (1b, 2f, 3b, 3e, 6b) |
| **Campus** | Bench sa damuhan (2a, 2d, 7a) |
| **Kapihan** | (2b) |
| **Classroom** | Pisara, mga armchair; bulaklak sa upuan ni Rica (4a, 6a) |
| **Hallway** | Asul na lockers (4b, 4d, 5a, 5b, 5e) |
| **Bahay nina Rica** | Madilim na sala (4d, 4e) |

## 🎞️ 2D animation notes
- **Plant at payoff:** umiilaw na phone habang tulog (3e) → 4 na missed call (5c); "Gising ka pa ba?" (1a) → sumasagot na si Kaye (6c).
- **Phone UI = pangalawang bida:** lock screen, Messenger, call, missed calls. Hawak nang 2–3 s para mabasa.
- **Alaala ni Rica** sa 5b: 35% opacity, walang anumang nakakatakot na itsura.
- **Ligtas na pagkukuwento:** walang eksena, salita o simbolo ng paraan; walang kabaong o detalye ng pagkamatay; nakatuon sa pakikinig at paghingi ng tulong.
- **Walang captions**: text lang na bahagi ng phone, pisara at end card.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** mahinang piano o gitara (hindi masyadong dramatic). Masigla sa 2a–2c, tumitigil sa 3a–4e, bumabalik nang mahina sa 5b, at umaangat nang may pag-asa sa 6c–7b.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX (mahina):** ticking ng orasan (1a, 3a), Messenger pop (2e, 3d), typing (3b), vibrate (3e, 5c), ring (4b–4c), tinnitus (5a).

## 📣 Para sa pag-post
- **Sa simula ng caption**, maglagay ng babala: "⚠️ Sensitibong tema: pagpapakamatay."
- **Sa dulo ng caption**, ilagay ang helpline: NCMH Crisis Hotline **1553** (24/7) · 0917-899-8727 · 0908-639-2672. **I-verify muna ang mga numero bago i-post.**
- Iwasan ang salitang "nagpakamatay" sa title at thumbnail. Puwede ang "Kaibigan" o "Gising ka pa ba?".

## ✅ Crew check
- [x] Hook sa unang 6 s: message sa 2:03 AM
- [x] Walang paraan o detalye ng pagkamatay na ipinakita o binanggit
- [x] Helpline card sa dulo
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral: makinig, at humingi ng tulong
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_kaibigan/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Rica · Ang gabing 'yon", "Kinaumagahan · Ang mga hindi ko nakita", "Pagkatapos · Aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Kaibigan 🌻</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:05 · mahinang piano · ⚠️ sensitibong tema</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 185
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "kaibigan.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
