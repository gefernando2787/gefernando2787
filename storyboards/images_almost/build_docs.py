# -*- coding: utf-8 -*-
"""Builds almost-tayo.md and images_almost/storyboard.html from one shot list.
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
    1: "HOOK · DELETE? (0:00–0:11)",
    2: "ANG SIMULA (0:11–0:48)",
    3: "BEST FRIENDS LANG (0:48–1:26)",
    4: "ANG MENSAHE (1:26–2:05)",
    5: "WALA NA (2:05–2:20)",
    6: "ANG TAGAL MO (2:20–2:44)",
    7: "DELETE · ANG ARAL (2:44–3:08)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D("1a", 1, 0, 6, "Insert · \"Delete 'Panaginip'?\"",
   cam="**Slow push** sa dialog", light="Ilaw ng screen sa dilim",
   act="Playlist na **\"Panaginip\"** (Migs & Jana, 24 kanta) na may dialog: **Delete \"Panaginip\"?** Nakahinto ang daliri sa itaas ng DELETE", props="Phone UI (music app)",
   fx="Bokeh", vo="NARRATOR: \"Hindi naging sila. Pero bakit siya… ang pinakamasakit na nawala?\"",
   music="**Panaginip**: intro, isang nota lang", trans="**Rewind whoosh** (8 frames)",
   frames=[(0, "Playlist"), (2.5, "Dialog"), (5, "Daliri")]),
 D("1b", 1, 6, 11, "WS · Mag-isa sa hood ng kotse",
   cam="Static + **2% push**", light="Malamig na asul na gabi, ilaw ng siyudad",
   act="Nakaupo si Migs (asul na jacket, salamin) sa hood, nakatingala sa siyudad", props="Kotse, kalye sa gabi, poste",
   fx="—", vo="(tuloy ang hook)",
   music="Intro", trans="**Cut** sa unang araw ng college",
   frames=[(6, "Siyudad"), (8.5, "Migs"), (10, "Buntong-hininga")]),

 D("2a", 2, 11, 18, "WS · Unang araw ng college",
   cam="**Truck right**", light="Maliwanag na umaga",
   act="Mag-isang nakaupo si Migs. Umupo si **Jana** (dilaw na sweater, ponytail na may pink na tali) at inabot ang kalahati ng earphones niya", props="Unibersidad, mahabang mesa",
   fx="Mga music note", vo="NARRATOR: \"Unang araw ng college… inabot ang kalahati ng earphones niya.\" JANA: \"Uy, pakinggan mo 'to! Favorite ko 'to!\"",
   music="Verse 1 (kilig)", trans="**Cut**",
   frames=[(11, "Mag-isa si Migs"), (14, "Upo si Jana"), (16.5, "Earphones")]),
 D("2b", 2, 18, 23, "CU · Iisang earphones",
   cam="**Slow push-in**", light="Gintong sinag",
   act="Magkadikit ang ulo, iisang kanta; napangiti si Migs", props="Puting earphones na may kable",
   fx="Music notes", vo="NARRATOR: \"Si Jana. Mula noon, sila na ang magkasama sa lahat.\"",
   music="Verse 1", trans="**Match cut** sa kapihan",
   frames=[(18, "Earphones"), (20.5, "Ngiti"), (22, "Tingin")]),
 D("2c", 2, 23, 28, "MS · Kape tuwing Biyernes",
   cam="**Truck left**", light="Mainit na kapihan",
   act="Tawanan sa mesa; tinatakpan ni Jana ang bibig sa kakatawa", props="Kapihan, dalawang tasa",
   fx="—", vo="NARRATOR: \"Kape tuwing Biyernes. Kantahan sa jeep.\"",
   music="Verse 1", trans="**Cut** sa beat",
   frames=[(23, "Kape"), (25.5, "Tawa")]),
 D("2d", 2, 28, 34, "WS · Midnight drive",
   cam="**Slow push**", light="Ilaw ng siyudad, headlight",
   act="Nakaupo silang dalawa sa hood, kumakanta si Jana", props="Kotse, kalye sa gabi",
   fx="Music note", vo="NARRATOR: \"Midnight drive tuwing may problema ang isa.\"",
   music="Pre-chorus", trans="**Cut** sa beat",
   frames=[(28, "Hood"), (31, "Kanta")]),
 D("2e", 2, 34, 40, "Insert · Ang playlist na \"Panaginip\"",
   cam="**Scroll** sa listahan", light="Screen",
   act="Playlist: \"Kanta natin (unang kanta)\", \"Midnight drive\", \"Kape sa Biyernes\"…", props="Phone UI",
   fx="—", vo="NARRATOR: \"Gumawa pa sila ng playlist… at pinangalanan nila itong 'Panaginip.'\"",
   music="**Chorus 1**", trans="**Cut**",
   frames=[(34, "Cover"), (37, "Listahan")]),
 D("2f", 2, 40, 48, "SPLIT · Tawag sa hatinggabi",
   cam="Dalawang **slow push**", light="Itaas: pink na kwarto · Ibaba: asul na phone glow",
   act="Itaas: umiiyak si Jana sa phone (bagong crush, sawi). Ibaba: nakikinig si Migs, malungkot na ngiti", props="Mga phone",
   fx="Luha", vo="NARRATOR: \"Siya ang unang tinatawagan ni Jana kapag umiiyak siya… kahit masakit.\"",
   music="Chorus 1 (mahina)", trans="**Cut** sa dagat",
   frames=[(40, "Split"), (44, "Iyak ni Jana"), (46.5, "Ngiti ni Migs")]),

 D("3a", 3, 48, 55, "WS · Barkada sa dagat",
   cam="**Truck right**", light="Golden hour",
   act="Tinuturo ni Jun ang dalawa (\"Kayo na ba?\"); tawa si Bea; kumakaway at tumatawa si Jana", props="Dagat, araw",
   fx="—", vo="NARRATOR: \"Tatlong taon. Lahat ng tao, akala… sila na.\" KAIBIGAN: \"Hoy! Kayo na ba, ha?\" JANA: \"Ano ka ba! Best friends lang kami!\"",
   music="Verse 2", trans="**Cut** kay Migs",
   frames=[(48, "Barkada"), (51, "Turo ni Jun"), (53.5, "Tawa ni Jana")]),
 D("3b", 3, 55, 63, "CU · Hindi makatingin si Migs",
   cam="**Very slow push-in**", light="Golden rim",
   act="Ngumiti si Migs pero umiwas ng tingin", props="—",
   fx="—", vo="NARRATOR: \"Tumawa rin si Migs. Pero hindi siya makatingin sa kanya. Kasi totoo. Matagal na. Mula pa noong unang kanta.\"",
   music="Verse 2", trans="**Cut**",
   frames=[(55, "Ngiti"), (59, "Iwas-tingin")]),
 D("3c", 3, 63, 69, "Insert · \"Jana, gusto kita\" (binura)",
   cam="**Push** sa text box", light="Screen",
   act="Tinype: **\"Jana, gusto kita\"** → backspace hanggang maubos", props="Phone UI (chat)",
   fx="Cursor na kumikislap, backspace", vo="NARRATOR: \"Sa chat, tinype niya: 'Jana, gusto kita.' Tapos binura.\"",
   music="Pre-chorus", trans="**Cut**",
   frames=[(63, "Type"), (66, "Backspace")]),
 D("3d", 3, 69, 75, "WS · Palubog na araw",
   cam="**Slow push**", light="Araw sa likod nila (silhouette rim)",
   act="Magkatabi sa buhangin; humugot ng hininga si Migs", props="Dagat",
   fx="—", vo="NARRATOR: \"Sa dagat, habang palubog ang araw…\" MIGS: \"Jana… may sasabihin sana ako…\"",
   music="Pre-chorus build", trans="**Cut**",
   frames=[(69, "Araw"), (72, "Hinga")]),
 D("3e", 3, 75, 81, "MS · \"Best friend forever\"",
   cam="**Push-in**", light="Golden",
   act="Sumandal si Jana sa balikat niya, masaya; natigilan si Migs", props="—",
   fx="Puso", vo="JANA: \"Alam mo, Migs? Ikaw talaga ang best friend ko. Forever, ha?\"",
   music="**Chorus 2**", trans="**Cut**",
   frames=[(75, "Sandal"), (78, "Natigilan")]),
 D("3f", 3, 81, 86, "CU · \"Oo naman. Forever.\"",
   cam="Static", light="Huling liwanag",
   act="Pilit na ngiti; may luhang hindi bumabagsak", props="—",
   fx="Maliit na luha", vo="MIGS: \"…Oo naman. Forever.\"",
   music="Chorus 2 → hinto", trans="**Dip to black** (8 frames)",
   frames=[(81, "Ngiti"), (84, "Luha")]),

 D("4a", 4, 86, 92, "Insert · \"May sasabihin ako. Importante\"",
   cam="**Snap zoom** sa typing dots", light="Screen sa dilim",
   act="Chat ni Jana: \"Migs\" · \"may sasabihin ako. importante 🥺\" · typing…", props="Phone UI",
   fx="Typing dots", vo="NARRATOR: \"Isang gabi, nag-chat si Jana…\"",
   music="Verse (bounce, hopeful)", trans="**Cut**",
   frames=[(86, "Chat"), (89, "Typing")]),
 D("4b", 4, 92, 101, "MS · Inayos ang buhok, kinikilig",
   cam="**Push-in**", light="Asul na kwarto + pink na puso",
   act="Kinikilig si Migs, inaayos ang buhok kahit chat lang", props="Kwarto ni Migs (condo), relo 10:48",
   fx="Mga puso", vo="NARRATOR: \"Bumilis ang tibok ng puso niya… Inayos pa niya ang buhok niya, kahit chat lang.\"",
   music="Pre-chorus", trans="**Cut**",
   frames=[(92, "Kilig"), (96, "Ayos ng buhok"), (99, "Ngiti")]),
 D("4c", 4, 101, 107, "Insert · \"Ako rin\" vs \"SINAGOT KO NA SI PAULO!\"",
   cam="**Static**, tapos **snap zoom** sa bagong mensahe", light="Screen",
   act="Naka-type na ang **\"Ako rin\"**, tapos lumabas: **\"SINAGOT KO NA SI PAULO!!! 😭💖\"** · \"ikaw una kong sinabihan hehe\"", props="Phone UI",
   fx="Pop ng bagong bubble", vo="NARRATOR: \"Tinype niya ang 'Ako rin'… Tapos dumating ang mensahe.\" JANA: \"Sinagot ko na si Paulo! Ikaw ang una kong sinabihan!\"",
   music="**Musika tumigil** sa pop", trans="**Cut**",
   frames=[(101, "Ako rin"), (104, "Pop"), (106, "Basa")]),
 D("4d", 4, 107, 113, "CU · Tulala sa screen",
   cam="**Very slow push-in**", light="Phone glow lang",
   act="Tulala si Migs, hawak ang phone", props="Phone",
   fx="—", vo="NARRATOR: \"Matagal na nakatitig si Migs sa screen. Tapos ngumiti siya… at nag-reply.\"",
   music="Katahimikan, isang piano note", trans="**Cut**",
   frames=[(107, "Tulala"), (111, "Ngiti")]),
 D("4e", 4, 113, 118, "Insert · \"Congrats. Deserve mo 'yan.\"",
   cam="Static", light="Madilim na screen",
   act="Binura ang \"Ako rin\"; ipinadala: **\"Congrats. Deserve mo 'yan.\"** · Sent", props="Phone UI",
   fx="—", vo="MIGS: \"Congrats. Deserve mo 'yan.\"",
   music="Piano", trans="**Cut**",
   frames=[(113, "Type"), (116, "Sent")]),
 D("4f", 4, 118, 125, "MS · Pinatay ang ilaw",
   cam="Static, **pull-back**", light="Halos itim",
   act="Pinatay ni Migs ang ilaw; nakaupo sa dilim, yakap ang sarili", props="Kwarto",
   fx="—", vo="NARRATOR: \"Binura niya ang 'Ako rin.' Pinatay niya ang ilaw… hindi niya pinakinggan ang 'Panaginip.'\"",
   music="Katahimikan", trans="**Fade to black**",
   frames=[(118, "Ilaw"), (121, "Dilim")]),

 D("5a", 5, 125, 130, "MS · Biyernes, mag-isa",
   cam="Static", light="Kupas na kulay",
   act="Mag-isa si Migs sa kapihan; bakanteng upuan sa harap", props="Isang tasa, bakanteng upuan",
   fx="—", vo="NARRATOR: \"Hindi na sila nagkakape tuwing Biyernes.\"",
   music="Verse (malungkot na bersyon)", trans="**Cut**",
   frames=[(125, "Mag-isa"), (128, "Bakanteng upuan")]),
 D("5b", 5, 130, 135, "WS · May iba nang sumusundo",
   cam="**Truck**", light="Hapon",
   act="Magkahawak-kamay sina Jana at Paulo (maroon na polo); sa malayo, nakatingin si Migs", props="Unibersidad",
   fx="Puso sa kanila", vo="NARRATOR: \"May iba nang sumusundo kay Jana.\"",
   music="Verse", trans="**Cut**",
   frames=[(130, "Sina Jana at Paulo"), (133, "Si Migs sa malayo")]),
 D("5c", 5, 135, 140, "WS · Mag-isang midnight drive",
   cam="Static (mirror ng 2d)", light="Patay ang headlight, asul",
   act="Mag-isa si Migs sa hood", props="Kotse",
   fx="—", vo="NARRATOR: \"At ang midnight drives… mag-isa na lang si Migs.\"",
   music="Verse", trans="**Dissolve** (isang taon)",
   frames=[(135, "Mag-isa"), (138, "Tingala")]),

 D("6a", 6, 140, 148, "WS · Birthday ng barkada",
   cam="**Truck left**", light="Mainit na party lights",
   act="Tawanan ang barkada; si Jana (pink na floral dress) at si Migs, nagkukuwentuhan na parang dati", props="Kusina na may banderitas, party",
   fx="—", vo="NARRATOR: \"Makalipas ang isang taon, nagkita sila sa birthday ng barkada… Parang dati.\"",
   music="**Chorus** (masaya pero mahina)", trans="**Cut**",
   frames=[(140, "Party"), (144, "Tawanan")]),
 D("6b", 6, 148, 155, "MS · \"Hinintay kitang magsabi\"",
   cam="**Slow push-in**", light="Mainit",
   act="Mahinang sinabi ni Jana, nakangiti; natigilan si Migs", props="—",
   fx="—", vo="JANA: \"Alam mo, Migs… dati, hinintay kitang magsabi. Ang tagal mo.\"",
   music="**Musika tumigil**", trans="**Cut**",
   frames=[(148, "Jana"), (152, "Natigilan si Migs")]),
 D("6c", 6, 155, 164, "ECU · Tawa sa labas, gumuho sa loob",
   cam="**Very slow push-in**", light="Mainit pero lumalamig",
   act="Tumatawa si Migs, pero may luha", props="—",
   fx="Luha", vo="NARRATOR: \"Tumawa si Migs. Pero sa loob niya… may gumuho. Dahil ang tatlong taong 'almost'… puwede palang naging 'tayo.'\"",
   music="Isang mabigat na piano chord", trans="**Dip to black**",
   frames=[(155, "Tawa"), (159, "Luha"), (162, "Hold")]),

 D("7a", 7, 164, 170, "MS · Huling kanta",
   cam="**Push-in**", light="Phone glow",
   act="Naka-earphones si Migs sa dilim, pinapakinggan ang huling kanta, may luha", props="Phone, earphones",
   fx="Luha", vo="NARRATOR: \"Pag-uwi niya, binuksan niya ang playlist. 'Panaginip.' Pinakinggan niya ang huling kanta…\"",
   music="**Huling chorus** (mahina, parang galing sa earphones)", trans="**Cut**",
   frames=[(164, "Earphones"), (167, "Luha")]),
 D("7b", 7, 170, 176, "Insert · DELETE",
   cam="**Snap zoom** sa daliri", light="Screen",
   act="Pinindot ang **DELETE** (bookend ng 1a)", props="Phone UI",
   fx="Tap ripple; nawala ang playlist", vo="NARRATOR: \"…tapos pinindot niya ang 'Delete.'\"",
   music="Hinto sa tap", trans="**Cut**",
   frames=[(170, "Dialog"), (173, "Tap"), (175, "Wala na")]),
 D("7c", 7, 176, 188, "WS · Ang aral",
   cam="**Slow pull-back**", light="Gabi, malamig", fb=True,
   act="Mag-isa si Migs sa hood; sa tabi niya, **malabong alaala ni Jana** (30%) na kumakanta, tapos naglaho", props="Kotse, siyudad",
   fx="Alaala na naglalaho", vo="NARRATOR: \"Ang pinakamabigat dalhin… hindi ang 'hindi niya ako mahal.' Kundi ang… 'sana sinabi ko.' Kaya kung may gusto kang sabihin… sabihin mo na. Habang hindi pa huli.\"",
   music="Outro ng Panaginip → fade", trans="**Fade to black** (2 s)",
   frames=[(176, "Mag-isa"), (181, "Alaala ni Jana"), (186, "Fade")]),
]

HEADER = """# Almost Tayo 🎧 (Storyboard, ≈3:08)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Musika:** *Panaginip* (instrumental). Gagamitin ang audio na in-upload mo dati, o puwede kang mag-upload ng bago. Ise-sync ang mga cut sa beat: chorus sa playlist (2e) at sa "best friend forever" (3e); tumitigil ang musika sa "Sinagot ko na si Paulo" (4c) at sa "Ang tagal mo" (6b); huling chorus sa earphones (7a).
**Style:** flat **2D cartoon**, parehong style ng "Isang Daang Araw" at "Seen Zone". Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/almost-tayo_narration.txt` (NARRATOR / MIGS / JANA / KAIBIGAN) · mga 380 na salita ≈ 3:00
**Images:** `storyboards/images_almost/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_almost/2d/out/<shot>.png`
**Hook:** "Hindi naging sila. Pero bakit siya… ang pinakamasakit na nawala?"
**Twist:** "Dati, hinintay kitang magsabi. Ang tagal mo."
**Aral:** Ang pinakamabigat dalhin… hindi ang "hindi niya ako mahal." Kundi ang "sana sinabi ko."

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition · **F** = frame (30 fps)
**Color script:** SIMULA = maliwanag at mainit (college, kapihan) · GABI = asul na siyudad (midnight drive) · DAGAT = golden hour · ANG MENSAHE = asul na kwarto → halos itim · WALA NA = kupas na kulay · PARTY = mainit · DULO = malamig na gabi

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Ekspresyon |
|---|---|---|
| **MIGS** (early 20s) | **Asul na jacket**, puting t-shirt, **salamin**. Bahay: grey na knit | Mahiyain, malambing; pilit na ngiti |
| **JANA** (early 20s) | **Dilaw na sweater**, ponytail na may **pink na tali**. Party: pink na floral dress | Masayahin, bubbly, walang kamalay-malay |
| **PAULO** | Maroon na polo, maikling buhok | Masaya |
| **JUN** at **BEA** (barkada) | Orange na polo + salamin; berdeng t-shirt + bob | Mapang-asar |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Unibersidad** | Gusali na may mga column, mahabang mesa (2a, 5b) |
| **Kapihan** | Bintana sa bundok, bilog na mesa (2c, 5a) |
| **Kalye sa gabi + kotse** | Siyudad, poste, asul na hatchback na inuupuan nila sa hood (1b, 2d, 5c, 7c) |
| **Dagat** | Golden hour, palubog na araw (3a–3f) |
| **Kwarto ni Migs** | Condo sa gabi, relo, phone glow (4b–4f, 7a) |
| **Kwarto ni Jana** | Pink, fairy lights (2f) |
| **Party** | Kusina na may banderitas (6a–6c) |

## 🎞️ 2D animation notes
- **Mga plant at payoff:** playlist (1a → 2e → 7b); midnight drive (2d → 5c → 7c); "Jana, gusto kita" na binura (3c) → "Ako rin" na binura (4e); kape tuwing Biyernes (2c → 5a); "Forever" (3e → 6b).
- **Phone UI = pangalawang bida:** music app, Messenger, typing dots, draft na binubura, Delete dialog. Hawak nang 2–3 s para mabasa.
- **Alaala ni Jana** sa 7c: sepia, 30% opacity, unti-unting naglalaho.
- **Walang captions**: text lang na bahagi ng phone UI at mga sign.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Panaginip (instrumental):** intro sa hook; verse 1 sa college at kapihan; **chorus 1 sa playlist (2e)**; verse 2 sa dagat; **chorus 2 sa "best friend forever" (3e)**; hopeful na verse sa chat; **hinto sa "Sinagot ko na si Paulo" (4c)**; malungkot na bersyon sa "Wala na"; **hinto sa "Ang tagal mo" (6b)**; **huling chorus sa earphones (7a)**; outro sa dulo.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX (mahina):** Messenger pop (4a, 4c), backspace (3c, 4e), alon (3a–3f), switch ng ilaw (4f), tap sa DELETE (7b), ugong ng siyudad (1b, 2d, 5c, 7c).

## ✅ Crew check
- [x] Hook sa unang 6 s: "Delete 'Panaginip'?"
- [x] Relatable sa Gen Z at millennials: situationship, "best friends lang", playlist, chat na binubura, "Ikaw una kong sinabihan"
- [x] Twist: "Hinintay kitang magsabi. Ang tagal mo."
- [x] Walang namamatay
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral sa dulo + call to action ("sabihin mo na")
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **PANAGINIP (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_almost/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Ang simula · Best friends lang", "Ang mensahe · Congrats", "Wala na · Ang tagal mo · Delete"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Almost Tayo 🎧</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈3:08 · musika: Panaginip (instrumental) · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 188
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "almost-tayo.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
