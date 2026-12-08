# -*- coding: utf-8 -*-
"""Builds ang-huling-voice-message.md and images_voicemsg/storyboard.html from one shot list.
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
    1: "HOOK · ANG VOICE MESSAGE SA HATINGGABI (0:00–0:15)",
    2: "SI PAOLO (0:15–0:45) · sepia na alaala",
    3: "ANG BAGYO (0:45–1:15)",
    4: "ANG MGA BIRTHDAY (1:15–1:53)",
    5: "ANG TANONG (1:53–2:11)",
    6: "ANG KATOTOHANAN (2:11–2:42)",
    7: "ANG HULING MENSAHE (2:42–3:00)",
}

S = [
 dict(id="1a", seq=1, t0=0, t1=5, shot="WS · Maliit na kusina, hatinggabi",
  cam="Mabagal na **push-in** mula sa pinto; dumadaan ang kurtina sa foreground (parallax 1.3)",
  light="Malamig na asul na gabi sa bintana; isang **kandila sa cake** ang tanging mainit na ilaw sa mukha ni Jessa",
  act="Nakaupo si Jessa (mustard na daster, may clip ang buhok) sa harap ng maliit na cake na may kandilang \"6\". Sa tabi niya, **bakanteng monobloc na may beanie ni Paolo**. Pagod, nakatitig sa relo",
  props="Wall clock 11:59, calendar MARSO na may 🎂 sa 14, pancit sa bilao, ref na may litrato ni Paolo at magnet na ABC",
  fx="Kumikislap na apoy ng kandila (2-frame loop), tik-tak ng segundo",
  vo="\"Alas-onse singkwenta'y nuwebe. Bukas, anim na taon na si Migo.\"",
  sfx="Tik-tak ng relo, ugong ng ref, kuliglig sa labas",
  trans="**Cut** sa phone, sabay sa pagtunog",
  frames=[(0, "Kurtina sa foreground, madilim na kusina"), (1.5, "Lumalapit: kandila, cake, bakanteng upuan"), (3.5, "Relo: 11:59 → 12:00")]),
 dict(id="1b", seq=1, t0=5, t1=9, shot="Insert · Lock screen ng phone",
  cam="**Snap zoom** (3 frames) papasok sa notification",
  light="Puting glow ng screen sa madilim na bokeh",
  act="12:00 · Sabado, Marso 14. Notification: **\"Paolo Santos ⚓ · 🎤 Sent a voice message\"**",
  props="Phone ni Jessa (lumang Android)",
  fx="Notification pop + vibrate (shake 2 px)",
  vo="\"Biglang tumunog ang phone ni Jessa.\"",
  sfx="**Messenger ding** + bzzz",
  trans="**Whip** pataas sa mukha ni Jessa",
  frames=[(5, "Dilim, tapos ilaw ng screen"), (6.2, "Pop: Paolo Santos ⚓"), (8, "Hold sa pangalan")]),
 dict(id="1c", seq=1, t0=9, t1=15, shot="CU · Mukha ni Jessa sa liwanag ng phone",
  cam="Static + **2% breathing push**",
  light="Malamig na puti mula sa phone sa ilalim ng baba; kandila sa gilid",
  act="Nanlaki ang mata (stunned), isang luha ang bumagsak. Hindi siya kumukurap",
  props="Phone, cake sa gilid ng frame",
  fx="Luha (tear1), bahagyang pag-blur ng background",
  vo="\"Voice message… galing kay Paolo. Ang asawa niyang tatlong taon nang patay.\"",
  sfx="Isang mababang note ng cello (sting)",
  trans="**Dissolve sa sepia** (12 frames)",
  frames=[(9, "Stunned"), (11.5, "Luha"), (13.5, "Hold: hindi makahinga")]),

 dict(id="2a", seq=2, t0=15, t1=21, fb=True, shot="WS · FLASHBACK: Pier, araw ng alis",
  cam="**Truck right** kasabay ng mga pamilyang kumakaway; barko sa likod (parallax .5)",
  light="Sepia na umaga, mainit na araw, film grain",
  act="Yakap ni Jessa si Paolo; si Migo (3) nakakapit sa pantalon ng tatay. Ibang pamilya kumakaway sa gangway",
  props="Barkong \"MV PACIFIC STAR\", gangway, duffel bag na may ⚓, bollards, cranes",
  fx="Dust motes, grain, vignette",
  vo="\"Si Paolo. Seaman. Siyam na buwan sa barko… tatlong buwan lang sa bahay.\"",
  sfx="Busina ng barko (malalim), alon, ingay ng pier",
  trans="**Cut** sa 2b",
  frames=[(15, "Barko at mga kumakaway"), (17, "Yakap"), (19.5, "Kapit ni Migo")]),
 dict(id="2b", seq=2, t0=21, t1=27, fb=True, shot="MS · FLASHBACK: ang papel na bangka",
  cam="**Slow push-in** sa kamay ni Paolo at ng bangkang papel",
  light="Sepia; golden rim light",
  act="Lumuhod si Paolo, iniabot kay Migo ang **papel na bangka** na may \"M\". Tuwang-tuwa si Migo",
  props="Papel na bangka (**hero prop**: puti, may asul na M)",
  fx="Sparkle sa bangka (2 frames)",
  vo="PAOLO: \"Pag-uwi ni Papa, sasakay tayo sa totoong barko, ha? Pangako.\"",
  sfx="Tawa ng bata, alon",
  trans="**Dissolve** sa gabi sa dagat (kulay na ulit)",
  frames=[(21, "Luhod"), (23, "Abot ng bangka"), (25, "Ngiti ni Migo")]),
 dict(id="3a", seq=2, t0=27, t1=33, shot="WS · Deck ng barko, gabi",
  cam="**Crane down** mula sa buwan papunta kay Paolo; railing sa foreground",
  light="Bilog na buwan, kislap sa dagat; asul na gabi",
  act="Nakataas ang phone ni Paolo (naka-navy coverall + beanie), naghahanap ng signal; pagod",
  props="Containers, mast light, railing",
  fx="Isang bar ng signal na kumikislap; alon na gumagalaw",
  vo="\"Sa gitna ng dagat, mahina ang signal. Kaya alas-tres ng madaling-araw siya tumatawag.\"",
  sfx="Hangin sa dagat, ugong ng makina",
  trans="**Split** papasok",
  frames=[(27, "Buwan"), (29, "Bumababa kay Paolo"), (31.5, "Phone sa taas")]),
 dict(id="3b", seq=2, t0=33, t1=39, shot="Vertical split · Itaas: Paolo sa deck · Ibaba: Jessa sa sofa",
  cam="Parehong mabagal na push-in; magkaharap ang dalawang mukha",
  light="Itaas: buwan + phone glow. Ibaba: malamlam na lampara, 3:00 AM",
  act="Nakangiti si Paolo sa video call. Si Jessa, antok pero nakangiti at may luha; tulog si Migo sa tabi",
  props="Phone, sofa, wall clock 3:00",
  fx="Choppy na video (2 frames na freeze)",
  vo="PAOLO: \"Jess? Naririnig mo ako? Gusto ko lang marinig boses n'yo…\"",
  sfx="Choppy na boses sa speaker",
  trans="**Cut** sa cabin",
  frames=[(33, "Split"), (35.5, "Ngiti"), (37.5, "Freeze ng video")]),
 dict(id="3c", seq=2, t0=39, t1=45, shot="MS · Cabin ni Paolo, gabi bago ang bagyo",
  cam="**Slow push** papunta sa phone; porthole sa likod",
  light="Desk lamp; phone glow; buwan sa porthole",
  act="Nagre-record si Paolo sa phone, malambot ang mukha. (Plant: hindi pa alam ng manonood kung ano)",
  props="Bunk bed, life vest, litrato nina Jessa at Migo, calendar na puro ✕ (bilang ng araw pauwi)",
  fx="Maliit na \"● REC\" sa sulok",
  vo="\"Isang gabi, bago dumating ang bagyo… may ni-record siya. Hindi niya sinabi kahit kanino.\"",
  sfx="Langitngit ng barko, ugong ng hangin",
  trans="**Smash cut** sa bagyo",
  frames=[(39, "Cabin"), (41.5, "REC"), (43.5, "Ngiti sa phone")]),

 dict(id="4a", seq=3, t0=45, t1=50, shot="EWS · Ang bagyo",
  cam="**Shake** (4 px) + tilt; kidlat bilang flash frame",
  light="Halos itim; kidlat na puti (2 frames)",
  act="Malalaking alon; si Paolo maliit, nakakapit sa railing",
  props="Containers, mast na may pulang ilaw",
  fx="Ulan, kidlat, spray ng alon",
  vo="\"Pero hindi na siya nakauwi.\"",
  sfx="**Kulog**, hampas ng alon, ulan",
  trans="**Hard cut sa katahimikan** (kusina, araw)",
  frames=[(45, "Alon"), (47, "Kidlat"), (49, "Itim (4 frames)")]),
 dict(id="4b", seq=3, t0=50, t1=56, shot="MS · Kusina, umaga: ang tawag",
  cam="Static; **snap zoom** sa mukha ni Jessa sa \"aksidente\"",
  light="Maliwanag na umaga: kontrast sa balita",
  act="Si Jessa (may apron) sumagot ng phone: **MANNING AGENCY**. Si Migo kumakain sa mesa, walang alam",
  props="Phone UI (incoming call), sandok, kaldero",
  fx="Stunned eyes; tumahimik ang paligid",
  vo="\"Isang umaga, tumawag ang agency. Naaksidente si Paolo sa barko, sa gitna ng bagyo.\"",
  sfx="Ring tone, tapos muffled",
  trans="**Cut**",
  frames=[(50, "Ring"), (52, "Sagot"), (54.5, "Stunned")]),
 dict(id="4c", seq=3, t0=56, t1=61, shot="MS · Bumagsak si Jessa",
  cam="**Drop** ng camera kasabay niya (crane down)",
  light="Umaga pa rin",
  act="Napaluhod si Jessa, takip ang bibig (sob). Lumapit si Migo, hawak ang papel na bangka, nagtataka",
  props="Papel na bangka",
  fx="Luha",
  vo="JESSA (hikbi): \"Hindi… Pao…\"",
  sfx="Tahimik; isang note ng piano",
  trans="**Dip to black** (8 frames)",
  frames=[(56, "Luhod"), (58, "Sob"), (59.5, "Migo, nagtataka")]),
 dict(id="5a", seq=3, t0=61, t1=68, shot="WS · Burol sa bahay",
  cam="**Slow push** mula sa likod ng mga monobloc",
  light="Kandila sa magkabilang gilid; malamig na gabi",
  act="Nakaluhod si Jessa (itim) sa harap ng kabaong; si Lola nagdadasal; mga nakikiramay",
  props="Kabaong na may salamin, **papel na bangka sa ibabaw**, litrato ni Paolo na naka-beanie na may itim na laso, \"PAOLO 'PAO' SANTOS 1990–2023\", flower stands",
  fx="Kumikislap na kandila",
  vo="\"Umuwi nga si Paolo. Pero sa loob ng kahon.\"",
  sfx="Rosaryo (mahinang dasal sa background)",
  trans="**Cut**",
  frames=[(61, "Mga upuan"), (64, "Jessa sa kabaong"), (66.5, "Bangka sa kabaong")]),
 dict(id="5b", seq=3, t0=68, t1=75, shot="MCU · Si Migo sa kabaong",
  cam="Low angle sa taas ng bata; **slow push**",
  light="Kandila; reflection sa salamin",
  act="Idinikit ni Migo ang kamay sa salamin; umaasa pa. Si Jessa sa likod, umiiyak",
  props="Kabaong, bangka",
  fx="Hamog sa salamin sa ilalim ng palad",
  vo="MIGO: \"Ma, gigising pa si Papa? Sasakay pa kami sa barko…\"",
  sfx="Isang note; tapos katahimikan",
  trans="**Fade to black**",
  frames=[(68, "Migo"), (70.5, "Kamay sa salamin"), (73, "Jessa, iyak")]),

 dict(id="6a", seq=4, t0=75, t1=81, shot="WS · Karinderya ni Jessa (montage)",
  cam="**Truck left**; mabilis na 3-beat montage (luto, tinda, laba)",
  light="Mainit na tanghali",
  act="Si Jessa, pawisan, nagsasandok; si Migo kumakain sa gilid",
  props="KARINDERYA NI JESSA, mga kaldero, \"ULAM ₱50 / KANIN ₱15\"",
  fx="Sweat drop, usok ng ulam",
  vo="\"Mag-isang itinaguyod ni Jessa si Migo. Nagluto. Nagtinda. Naglabada.\"",
  sfx="Kalansing ng kaldero, tricycle",
  trans="**Dissolve** sa gabi",
  frames=[(75, "Luto"), (77, "Tinda"), (79, "Pagod")]),
 dict(id="6b", seq=4, t0=81, t1=87, shot="MS · Sala, gabi",
  cam="**Slow push** sa litrato ni Paolo sa altar",
  light="Isang kandila sa altar; buwan sa bintana",
  act="Nakaupo si Jessa sa sofa, tulog si Migo sa tabi; nakatingin siya sa litrato",
  props="Litrato ni Paolo (may laso), wedding photo, papel na bangka sa shelf",
  fx="Luha",
  vo="\"Gabi-gabi, kinakausap niya ang litrato. 'Pao… kaya ko pa naman.'\"",
  sfx="Kuliglig, tik-tak",
  trans="**Cut** sa party",
  frames=[(81, "Sala"), (83.5, "Tingin sa litrato"), (85.5, "Luha")]),
 dict(id="6c", seq=4, t0=87, t1=93, shot="WS · Ika-4 na birthday ni Migo",
  cam="**Pan** mula sa banderitas pababa sa bakanteng upuan",
  light="Hapon; maliwanag pero tahimik",
  act="Kumakanta si Lola; masaya si Migo sa cake na \"4\"; si Jessa ngumingiti pero may luha. **Bakanteng upuan na may beanie**",
  props="Banderitas, lobo, cake, beanie",
  fx="—",
  vo="\"Sa unang birthday ni Migo na wala si Paolo… isang upuan ang bakante.\"",
  sfx="Mahinang \"Happy Birthday\" (hummed)",
  trans="**Time cut** sa hatinggabi",
  frames=[(87, "Banderitas"), (89.5, "Migo + cake"), (91.5, "Bakanteng upuan")]),
 dict(id="7a", seq=4, t0=93, t1=99, shot="Insert · Ang unang voice message",
  cam="**Push** sa bubble",
  light="Phone glow",
  act="Messenger: \"Paolo Santos · Active 3 years ago\". MAR 14, 2024 · 12:00 AM · 🎤 0:42",
  props="Phone UI",
  fx="Play button na pinipindot",
  vo="\"Hatinggabi. May dumating na voice message… galing sa account ni Paolo.\"",
  sfx="Ding",
  trans="**Cut**",
  frames=[(93, "Chat"), (95.5, "Bubble"), (97.5, "Play")]),
 dict(id="7b", seq=4, t0=99, t1=107, shot="MS · Nakikinig sina Jessa at Migo",
  cam="**Very slow push**; ghost ni Paolo lumilitaw sa likod nila",
  light="Phone glow + kandila ng cake",
  act="Umiiyak si Jessa; si Migo, kumikinang ang mata. Sa likod, sepia na multo ni Paolo na nakangiti",
  props="Phone, cake \"4\"",
  fx="Ghost overlay (33% opacity)",
  vo="PAOLO: \"Happy birthday, anak! Si Papa 'to. Ang laki mo na siguro. 'Wag mong pahirapan si Mama, ha? Mahal na mahal ka ni Papa.\"",
  sfx="Boses ni Paolo na parang galing sa speaker ng phone; piano theme",
  trans="**Cut**",
  frames=[(99, "Play"), (102, "Ghost"), (105, "Migo, ngiti")]),
 dict(id="7c", seq=4, t0=107, t1=113, shot="CU · Yakap ni Jessa ang phone",
  cam="Static + 3% push",
  light="Kandila",
  act="Niyakap ni Jessa ang phone sa dibdib, humahagulgol",
  props="Phone",
  fx="Luha",
  vo="\"Hindi alam ni Jessa kung paano. Pero hindi siya nagtanong. Takot siyang baka tumigil.\"",
  sfx="Theme",
  trans="**Cut**",
  frames=[(107, "Yakap"), (109.5, "Hagulgol"), (111.5, "Hold")]),

 dict(id="8a", seq=5, t0=113, t1=119, shot="Insert · Tatlong voice message",
  cam="**Scroll** pababa",
  light="Phone glow",
  act="MAR 14, 2024 🎤 0:42 · MAR 14, 2025 🎤 0:38 · MAR 14, 2026 🎤 0:51 (bago)",
  props="Phone UI",
  fx="Highlight sa pinakabago",
  vo="\"Ikalimang birthday. Ikaanim. Taon-taon, eksaktong alas-dose.\"",
  sfx="Tatlong ding",
  trans="**Match cut** pabalik sa 1c",
  frames=[(113, "2024"), (115, "2025"), (117, "2026")]),
 dict(id="8b", seq=5, t0=119, t1=125, shot="MS · Kusina, hatinggabi (balik sa hook)",
  cam="**Slow push**",
  light="Phone glow + kandilang \"6\"",
  act="Nagta-type si Jessa: **\"Sino ka?\"**, nagdadalawang-isip, tapos pinindot ang send",
  props="Phone UI na may draft",
  fx="Worried mouth, sweat",
  vo="\"Ngayong taon… sa wakas, nag-reply siya.\"",
  sfx="Tap tap tap, whoosh ng send",
  trans="**Cut**",
  frames=[(119, "Type"), (121.5, "Alinlangan"), (123.5, "Send")]),
 dict(id="8c", seq=5, t0=125, t1=131, shot="Insert · Ang sagot",
  cam="Static; bawat bubble may pop",
  light="Phone glow",
  act="\"Paolo Santos is typing…\" → \"Ma'am Jessa, si Rodel po ito. Kasamahan ni Pao sa barko.\" → \"Pwede po ba akong pumunta bukas? May ipinabibigay po siya.\"",
  props="Phone UI",
  fx="Typing dots, pops",
  vo="(walang VO: hayaang basahin ng manonood ang chat)",
  sfx="Pops",
  trans="**Cut** sa pinto",
  frames=[(125, "Typing…"), (127, "Rodel"), (129, "May ipinabibigay")]),

 dict(id="9a", seq=6, t0=131, t1=136, shot="WS · Sa pinto",
  cam="Static mula sa loob ng bahay; nakabukas ang pinto (frame within frame)",
  light="Araw sa labas, silhouette si Rodel",
  act="Si Rodel (green polo, bigote) may hawak na maliit na kahon \"PAO\". Si Jessa, stunned; si Migo sa likod niya",
  props="Kahon, pinto, wedding photo",
  fx="—",
  vo="\"Kinabukasan, dumating si Rodel. Kasamahan ni Paolo sa barko.\"",
  sfx="Katok, langitngit ng pinto",
  trans="**Cut**",
  frames=[(131, "Pinto"), (133, "Kahon"), (135, "Tingin")]),
 dict(id="9b", seq=6, t0=136, t1=144, shot="2-shot · Sa sofa, nagkukuwento si Rodel",
  cam="**Slow push**; **inset circle** bumubukas: alaala ni Paolo na nagre-record (sepia)",
  light="Hapon sa bintana",
  act="Hawak ni Rodel ang kahon; si Jessa nakikinig, hindi makapaniwala",
  props="Kahon, litrato ni Paolo sa altar",
  fx="Inset circle (comic) na may pulang REC",
  vo="RODEL: \"Isang gabi bago ang bagyo, nag-record si Pao. Isa para sa bawat birthday ni Migo… hanggang mag-disiotso.\"",
  sfx="Theme, mahina",
  trans="**Cut**",
  frames=[(136, "Kwento"), (139, "Inset"), (142, "Jessa")]),
 dict(id="9c", seq=6, t0=144, t1=151, shot="CU · Umiiyak si Rodel",
  cam="Static + 2% push",
  light="Hapon",
  act="Umiiyak si Rodel habang inuulit ang bilin ni Paolo",
  props="Kahon",
  fx="Luha",
  vo="RODEL: \"Sabi niya, 'Pare, kung may mangyari sa akin… ikaw ang magpadala. Ayokong lumaki ang anak ko nang hindi naririnig ang boses ko.'\"",
  sfx="—",
  trans="**Cut**",
  frames=[(144, "Rodel"), (147, "Bilin"), (149.5, "Luha")]),
 dict(id="10a", seq=6, t0=151, t1=157, shot="Insert · Voice Memos sa lumang phone ni Paolo",
  cam="**Scroll** pababa hanggang sa huli",
  light="Mainit na bokeh",
  act="Migo – 4th ✓, 5th ✓, 6th ✓, 7th, 8th, 9th … hanggang 18th. Sa dulo, naka-highlight: **\"Para kay Jess ❤ · 1:12\"**",
  props="Phone UI",
  fx="Highlight",
  vo="\"Labinlimang voice message. At may isa pa… para kay Jessa.\"",
  sfx="Isang note",
  trans="**Cut**",
  frames=[(151, "Listahan"), (153.5, "Scroll"), (155.5, "Para kay Jess")]),
 dict(id="10b", seq=6, t0=157, t1=162, shot="CU · Jessa, pinindot ang play",
  cam="Static",
  light="Hapon",
  act="Hawak ni Jessa ang phone sa tainga, humahagulgol bago pa magsalita si Paolo",
  props="Phone",
  fx="Luha",
  vo="\"Pinindot niya ang play.\"",
  sfx="Click; huminga si Paolo sa recording",
  trans="**Dissolve** sa dagat (golden hour)",
  frames=[(157, "Phone"), (159, "Play"), (160.5, "Hagulgol")]),

 dict(id="11a", seq=7, t0=162, t1=170, shot="WS · Dagat, golden hour",
  cam="**Slow truck right**; sa tabi ni Jessa, ghost ni Paolo na nakaupo",
  light="Ginintuang araw sa horizon, glow sa tubig",
  act="Nakaupo si Jessa sa bangkang \"MIGO\", nakikinig; ang ghost ni Paolo, nakatingin sa kanya",
  props="Bangka, dagat, araw",
  fx="Ghost overlay, dust",
  vo="PAOLO: \"Jess… kung naririnig mo 'to, wala na ako. Salamat sa pagiging matapang. Huwag mo na akong hintayin sa pinto…\"",
  sfx="Alon, theme sa piano + strings",
  trans="**Cut**",
  frames=[(162, "Dagat"), (165, "Jessa"), (168, "Ghost")]),
 dict(id="11b", seq=7, t0=170, t1=175, shot="MS · Pinalutang ni Migo ang papel na bangka",
  cam="Eye level ng bata; **push** sa bangka sa tubig",
  light="Golden hour",
  act="Lumuhod si Migo (6) sa dalampasigan at pinalutang ang papel na bangka",
  props="Papel na bangka",
  fx="Kislap ng tubig",
  vo="PAOLO: \"…hihintayin ko kayo sa kabilang pampang.\"",
  sfx="Alon",
  trans="**Pull back**",
  frames=[(170, "Luhod"), (172, "Lutang"), (174, "Bangka papalayo")]),
 dict(id="11c", seq=7, t0=175, t1=180, shot="EWS · Mag-ina sa dalampasigan, bangkang papalayo",
  cam="**Slow pull-back** hanggang lumiit sila; bangka papunta sa araw",
  light="Araw sa horizon; faint na ghost ni Paolo sa langit na kumakaway",
  act="Magkahawak-kamay sina Jessa at Migo; tinatanaw ang bangka",
  props="Bangka",
  fx="Ghost (18%), flare",
  vo="\"Ang tunay na pagmamahal… naghahanda para sa mga araw na wala ka na. Kaya habang naririnig mo pa ang boses nila… yakapin mo sila.\"",
  sfx="Theme resolve",
  trans="**End frame** hold 1 s",
  frames=[(175, "Mag-ina"), (177.5, "Pull back"), (179.5, "END")]),
]

HEADER = """# Ang Huling Voice Message 💌 (Storyboard, 3:00)

**Format:** 9:16 · 1080×1920 · 30 fps (5,400 frames) · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng "Ang Pangalawang Pamilya" at "Ang Ninang na Nagtago": bilog na ulo, makapal na outline, flat na layered na background; sepia ang flashback. Sinusunod ang `reference/STYLE_BIBLE.md` sa pacing, ekspresyon, props at crew checklist.
**Narration script:** `storyboards/ang-huling-voice-message_narration.txt`
**Images:** `storyboards/images_voicemsg/page1.jpg` – `page4.jpg`; isa-isang frame sa `images_voicemsg/2d/out/<shot>.png` (gawa sa `images_voicemsg/2d/`, `node render.js`)
**Tono:** tahimik, malalim na lungkot. Para sa mga pamilya ng **seaman at OFW**: ang tawag sa madaling-araw, ang bakanteng upuan sa birthday, ang boses sa phone.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 SFX at musika · ➡️ transition · **F** = frame (30 fps)
**Color script:** KUSINA SA GABI = asul + kandila · FLASHBACK = **sepia** · DAGAT SA GABI = malalim na asul at buwan · BAGYO = halos itim + kidlat · BUROL = malamig na lila · BIRTHDAY = maliwanag pero tahimik · DULO = **golden hour**

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Default na ekspresyon |
|---|---|---|
| **JESSA** (32, asawa) | **Mustard na floral na daster**, buhok na naka-clip (pulang clip). Trabaho: may apron. Burol: itim | Pagod pero matatag; madalas umiiyak nang tahimik |
| **PAOLO** (33, seaman) | **Navy na coverall na may reflective stripes + navy na beanie na may orange na pompom**, may stubble. Bahay: puting t-shirt | Masayahin, malambing; sa ghost, malungkot na ngiti |
| **MIGO** (3 → 6) | **Asul na striped na t-shirt**, maikling buhok; laging may **papel na bangka** | Inosente, umaasa |
| **RODEL** (40, kasamahan sa barko) | Green na polo, bigote. Sa barko: orange na coverall | Tahimik, may dalang lungkot |
| **LOLA** | Maroon na floral, salamin, kulot na grey | Mapag-alaga |

## 🌍 Mga set

| Set | Detalye |
|---|---|
| **Kusina (gabi/araw)** | Wall clock (11:59 → 12:00), calendar MARSO 🎂14, ref na may litrato ni Paolo, kalan at kaldero, mesa na may cake; **bakanteng monobloc na may beanie ni Paolo** |
| **Pier (sepia)** | Barkong "MV PACIFIC STAR", gangway, cranes, bollards, mga pamilyang kumakaway |
| **Deck ng barko (gabi / bagyo)** | Buwan at kislap sa dagat, containers, mast light, railing; bagyo: kidlat, ulan, malalaking alon |
| **Cabin** | Bunk bed, porthole, desk lamp, life vest, litrato ng mag-ina, calendar na puro ✕ |
| **Bahay (sala)** | Pinto, wedding photo, litrato ni Paolo sa altar (may itim na laso pagkatapos), Sto. Niño, kandila, sofa, papel na bangka sa shelf |
| **Burol** | Kabaong na may salamin at papel na bangka sa ibabaw, litrato "PAOLO 'PAO' SANTOS 1990–2023", flower stands, kandila, monobloc |
| **Karinderya** | "KARINDERYA NI JESSA", mga kaldero, "ULAM ₱50 / KANIN ₱15" |
| **Dagat (golden hour)** | Araw sa horizon, bangkang "MIGO", dalampasigan |

## 🎞️ 2D animation notes
- **Cut-out puppets**, pose snaps na naka-hold 3–6 frames; kumukurap tuwing 2–4 s; humihinga ang katawan (1% scale loop).
- **Parallax** 3–5 na layer bawat set; laging may galaw ang camera (push, pan, crane, pull-back).
- **Sepia flashback** (2a–2b): sepia + grain + vignette, 12-frame dissolve papasok at palabas.
- **Ghost ni Paolo** (7b, 11a, 11c): sepia, 18–33% opacity. Lumilitaw lang kapag naririnig ang boses niya.
- **Hero prop: papel na bangka** (2b → 4c → 5a burol → 6b shelf → 11b pinalutang). Pinakamaliwanag na bagay sa frame.
- **Phone UI**: Messenger-style na voice bubbles, lock screen, incoming call, voice memos list.
- **Walang captions**: text lang na bahagi ng props at phone UI.

---
"""

FOOTER = """
---

## 🔊 Audio at musika
- **Theme:** solo piano (minor) → may strings sa 11a; mainit na major resolve sa 11c.
- **Boses ni Paolo** sa 7b, 11a at 11b: lagyan ng **phone-speaker EQ** (band-pass) para parang galing sa voice message; sa 2b at 3b, normal na boses (alaala/video call).
- **Katahimikan:** 4a → 4b (hard cut mula sa kulog papunta sa tahimik na umaga).
- **SFX:** tik-tak (1a), Messenger ding + vibrate (1b, 7a, 8a), busina ng barko (2a), alon at hangin (3a, 11a–c), kulog at ulan (4a), ring tone (4b), dasal (5a), kaldero (6a), katok at pinto (9a).
- **Mga boses:** Narrator (babae, mahinahon) + PAOLO, JESSA, MIGO, RODEL.

## ✅ Crew check
- [x] Hook sa unang 15 s: voice message mula sa patay
- [x] Plant at payoff: REC sa cabin (3c) → voice messages (7a) → listahan ng voice memos (10a); papel na bangka (2b → 11b)
- [x] Relatable sa FB: seaman/OFW na pamilya, tawag sa madaling-araw, bakanteng upuan, Messenger voice message
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral sa dulo: "Ang tunay na pagmamahal… naghahanda para sa mga araw na wala ka na."
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **FLASHBACK (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_voicemsg/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Si Paolo", "Ang bagyo · Ang burol", "Ang mga birthday · Ang tanong", "Ang katotohanan · Ang huling mensahe"]
    return """<!doctype html>
<html><head><meta charset="utf-8">
<style>
  body{margin:0;background:#e9e4da;font-family:Georgia,serif;color:#222}
  .sheet{width:1600px;padding:28px 34px 34px;box-sizing:border-box;background:#f6f2ea}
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
const page=+(new URLSearchParams(location.search).get('p')||1), per=8, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Huling Voice Message 💌</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · 3:00 · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">FLASHBACK</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 180
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "ang-huling-voice-message.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
