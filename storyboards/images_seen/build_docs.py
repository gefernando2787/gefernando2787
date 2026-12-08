# -*- coding: utf-8 -*-
"""Builds seen-zone.md and images_seen/storyboard.html from one shot list.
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
    1: "HOOK · ANG 'SEEN' (0:00–0:19)",
    2: "PITONG TAON (0:19–1:01) · sepia na alaala",
    3: "LONG DISTANCE (1:01–1:51)",
    4: "ANG ANIBERSARYO (1:51–2:29)",
    5: "ANG PAGHIHIWALAY (2:29–3:05)",
    6: "ANG TAWAG (3:05–3:50)",
    7: "CEBU (3:50–4:31)",
    8: "ANG ARAL (4:31–5:00)",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, sfx, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=sfx, trans=trans, frames=frames, fb=fb)

S = [
 D("1a", 1, 0, 6, "Insert · Ang mensahe at ang \"Seen\"",
   "**Snap zoom** (3 frames) sa \"Seen 9:42 PM\"; mabagal na drift ng phone",
   "Glow ng screen sa madilim na bokeh",
   "Messenger ni Mark: mahabang **\"Happy 7th anniversary, mahal ko…\"** Sa ilalim, pulang bilog sa **\"Seen 9:42 PM\"**. Walang reply",
   "Phone UI (Messenger), maliit na avatar ni Ella sa tabi ng Seen",
   "Pulang bilog na iginuguhit (6 frames)",
   "\"Pitong taon silang magkasama.\"",
   "Isang **ding** ng Messenger, tapos tahimik; tik-tak",
   "**Cut** sa mukha ni Mark",
   [(0, "Chat"), (2, "Snap zoom sa Seen"), (4.5, "Pulang bilog")]),
 D("1b", 1, 6, 12, "CU · Si Mark sa dilim ng condo",
   "Static + **2% breathing push**",
   "Malamig na puti mula sa phone; asul na ilaw ng siyudad sa bintana",
   "Nakaupo si Mark (**pulang hoodie**) sa kama, hawak ang phone. Bumagsak ang isang luha, tapos tumigas ang mukha",
   "Phone, kama, wall clock 9:43",
   "Luha (tear1)",
   "\"Natapos ang lahat… sa isang 'Seen.'\"",
   "Mababang cello (sting)",
   "**Cut** sa Block",
   [(6, "Titig"), (8.5, "Luha"), (10.5, "Tumigas ang mukha")]),
 D("1c", 1, 12, 19, "Insert · Block",
   "**Push** sa daliri na pumipindot ng BLOCK",
   "Pulang bokeh",
   "Dialog: **\"Block Ella Reyes?\"** Pinindot ni Mark ang pulang **Block**",
   "Phone UI (dialog)",
   "Tap ripple; screen na **nag-freeze** at nag-sepia (transition)",
   "\"Pero bago natin husgahan si Ella… balikan natin kung paano nagsimula ang lahat.\"",
   "Tap; rewind whoosh",
   "**Rewind** (VHS-style na 8 frames) papunta sa sepia",
   [(12, "Dialog"), (15, "Tap Block"), (17.5, "Rewind")]),

 D("2a", 2, 19, 26, "WS · FLASHBACK: Unibersidad, 2018", fb=True,
   cam="**Truck left** sa daanan; mga puno sa foreground (parallax .7)",
   light="Sepia na umaga, dust motes",
   act="Nabunggo si Mark (college uniform), nalaglag ang mga libro. Si Ella (uniform, pulang bow, **dilaw na clip**) lumuhod at tumulong, tumatawa",
   props="Unibersidad na may mga column, \"UNIBERSIDAD NG MAYNILA\", mga libro, bench, acacia",
   fx="Grain, vignette, dust",
   vo="\"2018. Isang bungguan sa hallway ng unibersidad. Nalaglag ang mga libro ni Mark… at tinulungan siya ni Ella.\"",
   sfx="Kalabog ng libro, tawa, ibon",
   trans="**Cut**",
   frames=[(19, "Bungguan"), (21.5, "Libro sa sahig"), (24, "Ngiti ni Ella")]),
 D("2b", 2, 26, 33, "MS · FLASHBACK: Iisang payong sa ulan", fb=True,
   cam="**Slow push-in** sa dalawang mukha",
   light="Sepia; ilaw ng poste bilang halo sa likod ng payong",
   act="Magkasilong sa iisang payong; nagkatinginan, tumawa",
   props="Payong, poste, siyudad sa gabi",
   fx="Ulan, splash sa sahig",
   vo="\"Isang payong. Isang jeep pauwi. Doon nagsimula ang pitong taon.\"",
   sfx="Ulan, busina ng jeep",
   trans="**Dissolve** (12 frames)",
   frames=[(26, "Ulan"), (28.5, "Payong"), (31, "Tawa")]),
 D("2c", 2, 33, 40, "WS · FLASHBACK: Unang biyahe sa Cebu", fb=True,
   cam="**Truck right** sa dalampasigan; araw sa likod",
   light="Sepia na golden hour",
   act="Itinuturo ni Ella (lavender na cardigan) ang araw; si Mark, sa kanya nakatingin, hindi sa araw",
   props="Dagat, araw, buhangin",
   fx="Kislap ng tubig, dust",
   vo="\"Graduation. Unang trabaho. Unang biyahe sa Cebu, ang probinsya ni Ella.\"",
   sfx="Alon, hangin",
   trans="**Cut**",
   frames=[(33, "Dagat"), (35.5, "Turo"), (38, "Tingin ni Mark")]),
 D("2d", 2, 40, 47, "WS · FLASHBACK: Ang pamilya ni Ella", fb=True,
   cam="**Slow pan** mula kay Ella papunta kay Nanay",
   light="Sepia; mainit na ilaw ng sala",
   act="Nagmamano si Mark kay Nanay; kumakaway si Bea (bunsong kapatid, berdeng t-shirt); kilig si Ella",
   props="Sala sa Cebu, altar, mga litrato ng pamilya",
   fx="Dust",
   vo="\"Tinanggap siya ng pamilya ni Ella na parang tunay na anak. 'Kuya Mark' na ang tawag sa kanya ni Bea.\"",
   sfx="Tawanan, \"Mano po\"",
   trans="**Cut**",
   frames=[(40, "Sala"), (42.5, "Mano"), (45, "Kaway ni Bea")]),
 D("2e", 2, 47, 54, "WS · FLASHBACK: Airport, paalam", fb=True,
   cam="**Slow push**; departure board sa itaas",
   light="Sepia; araw sa malalaking bintana",
   act="Mahigpit na yakap. Umiiyak si Ella; nakapikit si Mark",
   props="Gate 7, board: \"CEBU · 5J 557 · BOARDING\", eroplano sa labas, duffel ng ibang pasahero",
   fx="Dust",
   vo="\"Hanggang kinailangang umuwi ni Ella sa Cebu. Doon siya nagtuturo, at doon kailangan siya ng pamilya.\"",
   sfx="Announcement sa airport, ugong ng eroplano",
   trans="**Cut**",
   frames=[(47, "Board"), (49.5, "Yakap"), (52, "Luha")]),
 D("2f", 2, 54, 61, "CU · FLASHBACK: Ang pangako", fb=True,
   cam="**Push-in** sa magkadikit na hinliliit",
   light="Sepia; bloom sa pagitan nila",
   act="Pinky promise. May luha si Ella pero nakangiti",
   props="Maliit na puso sa ibabaw ng kamay",
   fx="Puso na lumalaki (pop)",
   vo="ELLA: \"Araw-araw tayong mag-uusap, ha? Kahit 'good night' lang.\" MARK: \"Promise.\"",
   sfx="Piano theme",
   trans="**Dissolve sa kulay** (sepia → kulay, 12 frames)",
   frames=[(54, "Magkaharap"), (56.5, "Pinky"), (59, "Puso")]),

 D("3a", 3, 61, 68, "Vertical split · Itaas: Mark sa Manila · Ibaba: Ella sa Cebu",
   "Magkasabay na mabagal na push-in; magkaharap ang dalawang mukha",
   "Itaas: asul na gabi + phone. Ibaba: fairy lights + phone",
   "Video call gabi-gabi; parehong tumatawa",
   "Phone, kama, fairy lights, litrato nilang dalawa",
   "Puting linya sa gitna ng split",
   "\"Long distance. Manila at Cebu. Pero araw-araw: good morning, video call, good night. Kahit pagod.\"",
   "Tawa sa speaker, ding",
   "**Cut**",
   [(61, "Split"), (64, "Tawa"), (66.5, "Good night")]),
 D("3b", 3, 68, 75, "Insert · Masayang chat",
   "**Scroll** pataas",
   "Mainit na bokeh",
   "\"Good morning, mahal! Kain ka na ha…\" · \"Miss na kita\" · \"Video call mamayang 9?\" · \"9 sharp ❤\"",
   "Phone UI",
   "Mga puso na lumulutang",
   "\"Tatlong taon nilang tiniis ang layo. Ang usapan nila, pangarap na magkasama na sila balang araw.\"",
   "Ding ding ding",
   "**Cut**",
   [(68, "Chat"), (70.5, "Scroll"), (73, "Puso")]),
 D("3c", 3, 75, 83, "MS · Opisina: ang singsing",
   "**Slow push** sa kahon ng singsing",
   "Maliwanag na tanghali sa opisina",
   "Si Mark (puting polo, lanyard), nakangiti, hawak ang **maliit na pulang kahon ng singsing**. Phone: booking MNL → CEB, DEC 14",
   "Kalendaryo DISYEMBRE na may ❤ sa 14, computer, halaman",
   "Kislap ng singsing",
   "\"Plano ni Mark: sa ikapitong anibersaryo nila, susurpresahin niya si Ella sa Cebu… may dalang singsing.\"",
   "Keyboard, tunog ng opisina",
   "**Cut**",
   [(75, "Opisina"), (78, "Singsing"), (81, "Booking")]),
 D("3d", 3, 83, 90, "Insert · \"Huwag ka munang pumunta\"",
   "Static; **pop** bawat bubble",
   "Malamig na bokeh",
   "Ella: \"Mark, 'wag ka munang pumunta sa Dec. Busy ako sa school.\" Mark: \"Ha? Bakit? Na-book ko na…\" \"Video call tayo? Please.\" → **Seen 11:48 PM**",
   "Phone UI",
   "Pops",
   "\"Pero isang araw… nag-iba si Ella.\"",
   "Pops, isang mababang note",
   "**Cut**",
   [(83, "Mensahe ni Ella"), (86, "Sagot ni Mark"), (88.5, "Seen")]),
 D("3e", 3, 90, 97, "MS · Kwarto ni Ella sa Cebu, gabi (PLANT)",
   "**Slow push** mula sa pinto; madilim",
   "Halos walang ilaw; phone glow lang sa mukha",
   "Nakaupo si Ella sa kama, pagod, tinakpan ang bibig (umuubo). Sa side table, **mga gamot**. Hindi pa alam ng manonood",
   "Mga bote ng gamot, litrato nila, \"7 years na!\" sa pader, fairy lights na nakapatay",
   "Maputlang mukha",
   "\"Hindi na siya sumasagot sa video call. Puro 'ok.' Puro 'sorry, pagod.'\"",
   "Ubo, tik-tak",
   "**Cut**",
   [(90, "Dilim"), (93, "Ubo"), (95.5, "Gamot sa mesa")]),
 D("3f", 3, 97, 104, "2-shot · Opisina: si Jun",
   "**Push** papunta kay Mark",
   "Opisina, hapon",
   "Si Jun (orange na polo, salamin) tinapik si Mark: \"Pre, baka may iba na 'yan.\" Nag-alala si Mark",
   "Desk, phone",
   "Sweat drop",
   "JUN: \"Pre, baka may iba na 'yan.\"",
   "Tunog ng opisina",
   "**Cut**",
   [(97, "Tapik"), (100, "Bulong ni Jun"), (102.5, "Mukha ni Mark")]),
 D("3g", 3, 104, 111, "Insert · Puro \"Seen\"",
   "**Scroll** pababa; bawat \"Seen\" may maliit na zoom",
   "Malamig na bokeh",
   "\"Ella?\" Seen. \"Okay ka lang ba? Sagutin mo naman ako.\" Seen. \"Mahal, kahit 'ok' lang.\" **Seen 2:13 AM**",
   "Phone UI",
   "Paulit-ulit na Seen",
   "\"Hanggang 'Seen' na lang ang sagot. Walang reply. Walang paliwanag.\"",
   "Tatlong mahinang ding",
   "**Cut**",
   [(104, "Ella?"), (107, "Seen"), (109.5, "Seen 2:13 AM")]),

 D("4a", 4, 111, 118, "MS · Condo, gabi ng anibersaryo",
   "**Slow push** mula sa likod ng desk",
   "Phone glow + ilaw ng laptop",
   "Nagta-type si Mark ng mahabang mensahe. Sa desk, **bukas ang kahon ng singsing**",
   "Singsing, laptop, litrato nila sa pader, relo 9:30",
   "Kislap ng singsing",
   "\"Dumating ang ikapitong anibersaryo nila. Hindi natuloy ang biyahe. Kaya nag-message na lang si Mark.\"",
   "Tap tap tap",
   "**Cut**",
   [(111, "Desk"), (114, "Type"), (116.5, "Singsing")]),
 D("4b", 4, 118, 125, "Insert · Ang mensahe (balik sa hook)",
   "**Match cut** sa 1a; push sa \"Seen 9:42 PM\"",
   "Bokeh",
   "Ang mahabang anniversary message → **Seen 9:42 PM**",
   "Phone UI",
   "—",
   "MARK: \"Happy 7th anniversary, mahal ko. Pitong taon na tayo. Mahal na mahal kita.\" · NARRATOR: \"At ang sagot… 'Seen.'\"",
   "Ding; tahimik",
   "**Cut**",
   [(118, "Mensahe"), (121, "Sent"), (123, "Seen")]),
 D("4c", 4, 125, 133, "MS · Naghihintay si Mark",
   "Static; **time-lapse** ng relo 9:42 → 1:15",
   "Phone glow; lumalalim ang dilim",
   "Nakaupo si Mark, nakatitig. Biglang may **\"typing…\"**. Ngumiti siya… tapos nawala ang typing",
   "Relo, phone UI na may typing dots",
   "Typing dots na lumilitaw at nawawala",
   "\"May lumabas na 'typing…' Nawala. Lumabas ulit. Nawala. Hanggang madaling-araw.\"",
   "Tik-tak (pabilis)",
   "**Cut** sa phone ni Ella",
   [(125, "Hintay"), (128, "Typing…"), (131, "Nawala")]),
 D("4d", 4, 133, 141, "Insert · Phone ni Ella (dark mode): ang hindi naipadala",
   "**Close-up** sa nanginginig na daliri",
   "Madilim; screen glow lang",
   "Nagta-type si Ella: **\"Mark, may kailangan kang malam…\"**, tapos dahan-dahang binubura. May **patak ng luha** sa screen",
   "Phone UI, daliri",
   "Nanginginig ang daliri (2 px shake), luha sa screen",
   "\"Sa kabilang dulo, may sinusubukang isulat si Ella. Pero binubura niya, letra por letra.\"",
   "Backspace clicks, hikbi",
   "**Cut**",
   [(133, "Type"), (136, "Luha"), (139, "Bura")]),
 D("4e", 4, 141, 149, "WS · Galit ni Mark",
   "**Shake** (3 px) + mabilis na push",
   "Asul na gabi; siyudad sa bintana",
   "Nakatayo si Mark, nakakuyom ang kamao; galit at sakit",
   "Kama, bintana, relo 1:30",
   "Anger vein",
   "\"Napuno si Mark. Pitong taon… tapos 'Seen' lang?\"",
   "Hampas sa kama; heartbeat",
   "**Cut**",
   [(141, "Tayo"), (144, "Kamao"), (147, "Galit")]),

 D("5a", 5, 149, 156, "Insert · Ang huling mensahe ni Mark",
   "Static; **pop**",
   "Pulang bokeh",
   "\"Kung ayaw mo na, sabihin mo na lang. Pagod na rin ako. Tapusin na natin 'to.\" → **Seen 1:47 AM**",
   "Phone UI",
   "—",
   "MARK: \"Kung ayaw mo na, sabihin mo na lang. Tapusin na natin 'to.\"",
   "Whoosh ng send; ding",
   "**Cut**",
   [(149, "Type"), (152, "Send"), (154.5, "Seen")]),
 D("5b", 5, 156, 162, "Insert · Na-block",
   "Static; **dim** ng screen",
   "Madilim na pula",
   "\"Na-block mo si Ella Reyes.\" Ang pangalan ni Ella, wala nang litrato",
   "Phone UI",
   "Avatar na nagiging grey",
   "\"Seen. Walang sagot. Kaya ni-block niya si Ella.\"",
   "Isang mabigat na note",
   "**Cut**",
   [(156, "Seen"), (158.5, "Blocked"), (160.5, "Hold")]),
 D("5c", 5, 162, 169, "MS · Binura ang lahat",
   "**Slow push**",
   "Asul na gabi; bakanteng pako sa pader kung saan nakasabit ang litrato",
   "Hawak ni Mark ang kahon ng singsing, nakapikit. Phone: **\"Delete 2,341 photos?\"**",
   "Singsing, phone (gallery), bakanteng pako",
   "—",
   "\"Binura niya ang dalawang libong litrato. Itinago ang singsing.\"",
   "Tap; katahimikan",
   "**Dissolve**",
   [(162, "Singsing"), (165, "Delete"), (167.5, "Bakanteng pader")]),
 D("5d", 5, 169, 177, "WS · Inuman sa kanto",
   "**Truck left** sa mesa",
   "Ilaw ng poste; buwan",
   "Tumatawa ang barkada. Tinapik ni Jun si Mark. **Pilit ang ngiti ni Mark**",
   "Plastik na mesa, bote ng beer, pulutan, sari-sari store na sarado",
   "—",
   "JUN: \"Move on na, pre! Hindi ka niya deserve!\"",
   "Tawanan, kalansing ng bote, videoke sa malayo",
   "**Cut**",
   [(169, "Barkada"), (172, "Tapik"), (175, "Pilit na ngiti")]),
 D("5e", 5, 177, 185, "WS · Gabi-gabi",
   "**Top-down** na mabagal na rotate",
   "Asul na gabi",
   "Nakahiga si Mark, nakatitig sa kisame. Nakataob ang phone sa tabi",
   "Kama, phone",
   "—",
   "\"Pero gabi-gabi, hinihintay pa rin niya ang pangalan ni Ella sa phone… kahit alam niyang siya mismo ang nag-block.\"",
   "Tik-tak, siyudad sa malayo",
   "**Time cut** (isang buwan)",
   [(177, "Higa"), (180, "Titig"), (183, "Phone")]),

 D("6a", 6, 185, 191, "MS · Opisina: hindi kilalang number",
   "**Snap zoom** sa phone",
   "Opisina, umaga; kalendaryo ENERO",
   "Tumunog ang phone: **\"+63 917 *** 4521 · Cebu, Philippines\"**",
   "Phone UI (incoming call), kalendaryo",
   "Vibrate",
   "\"Makalipas ang isang buwan, may tumawag. Hindi kilalang number. Taga-Cebu.\"",
   "Ringtone",
   "**Split**",
   [(185, "Ring"), (187.5, "Cebu"), (189.5, "Sagot")]),
 D("6b", 6, 191, 198, "Split · Mark sa Manila / Bea sa ospital",
   "Magkasabay na push-in",
   "Itaas: opisina. Ibaba: malamig na ilaw ng ospital, \"ONCOLOGY WARD\"",
   "Si Bea, umiiyak sa hallway ng ospital",
   "Phone, bench ng ospital",
   "Luha",
   "BEA: \"Kuya Mark… si Bea po 'to. Kapatid ni Ate Ella.\"",
   "Hikbi sa phone",
   "**Cut**",
   [(191, "Split"), (194, "Bea"), (196.5, "Mark")]),
 D("6c", 6, 198, 207, "CU · Ang balita",
   "**Very slow push**",
   "Malamig na ilaw",
   "Humahagulgol si Bea habang nagsasalita",
   "Phone",
   "Luha",
   "BEA: \"May cancer po si Ate. Stage 4. Matagal na. Ayaw niyang sabihin sa inyo… ayaw daw niyang mag-alala kayo.\"",
   "Isang note ng piano",
   "**Cut**",
   [(198, "Bea"), (202, "Stage 4"), (205, "Hagulgol")]),
 D("6d", 6, 207, 213, "MS · Tumigil ang mundo",
   "**Dolly zoom** (vertigo) kay Mark",
   "Opisina; nag-blur ang paligid",
   "Nalaglag ang phone ni Mark. Stunned. Napatingin ang katrabaho",
   "Phone sa sahig",
   "Shock ticks; tunog na nawawala",
   "\"Parang tumigil ang mundo ni Mark.\"",
   "High-pitched ring; muffled",
   "**Cut** sa ospital",
   [(207, "Stunned"), (209.5, "Phone"), (211.5, "Katrabaho")]),
 D("6e", 6, 213, 222, "WS · REVEAL: si Ella sa ospital",
   "**Slow truck** papunta sa kama",
   "Malambot na liwanag ng araw sa bintana",
   "Si Ella, **naka-pink na bonnet** (nakalbo sa chemo), payat, nakaupo sa kama, binabasa ang mga mensahe ni Mark at umiiyak nang nakangiti. Si Bea sa tabi",
   "IV, monitor, bulaklak, phone UI: \"Ella?\" \"Okay ka lang ba?\" (mula sa panig ni Ella)",
   "Phone glow, luha",
   "\"Ang bawat 'Seen'… binasa pala ni Ella sa kama ng ospital. Hindi na niya kayang mag-type. Nanginginig ang kamay niya sa chemo.\"",
   "Beep ng monitor; piano theme",
   "**Cut**",
   [(213, "Kuwarto"), (217, "Ella"), (220, "Mga mensahe")]),
 D("6f", 6, 222, 230, "CU · Ang dahilan ni Ella",
   "Static + 3% push",
   "Gabi; ilaw ng buwan",
   "Yakap ni Ella ang phone sa dibdib, nakapikit, umiiyak",
   "Phone, kumot",
   "Luha",
   "ELLA: \"Kapag nalaman niya, iiwan niya ang lahat para sa akin. Ayokong masira ang buhay niya dahil sa akin.\"",
   "Theme",
   "**Cut** sa airport",
   [(222, "Yakap"), (225.5, "Pikit"), (228, "Luha")]),

 D("7a", 7, 230, 236, "WS · Takbo sa airport",
   "**Ground-level follow** (truck kasabay niya)",
   "Hapon; araw sa bintana",
   "Tumatakbo si Mark papunta sa gate",
   "Board: CEBU BOARDING, eroplano",
   "Speed lines",
   "\"Sa parehong araw, lumipad si Mark papuntang Cebu.\"",
   "Yabag, announcement",
   "**Whip pan**",
   [(230, "Takbo"), (232.5, "Gate"), (234.5, "Eroplano")]),
 D("7b", 7, 236, 242, "WS · Hallway ng ospital",
   "**Push** papunta kay Bea",
   "Malamig na ilaw",
   "Tumakbo si Mark papasok. Si Bea sa pinto, takip ang bibig, umiiling",
   "ONCOLOGY WARD sign, bench",
   "—",
   "\"Pero pagdating niya…\"",
   "Yabag na biglang tumigil",
   "**Cut**",
   [(236, "Takbo"), (238.5, "Bea"), (240.5, "Iling")]),
 D("7c", 7, 242, 249, "WS · Ang bakanteng kama",
   "**Slow push** mula sa pinto",
   "Puting liwanag sa bintana",
   "Bakante ang kama. Nakatupi ang kumot; sa unan, ang **pink na bonnet**. Flat ang monitor. Nakatayo si Mark, stunned",
   "Bonnet, kumot, phone sa kama, monitor",
   "Tahimik",
   "\"…wala na si Ella. Kaninang madaling-araw lang.\"",
   "Flatline (malayo), tapos katahimikan",
   "**Cut**",
   [(242, "Kama"), (245, "Bonnet"), (247.5, "Mark")]),
 D("7d", 7, 249, 256, "2-shot · Ang phone ni Ella",
   "**Push** sa kamay",
   "Puting liwanag",
   "Iniabot ni Bea ang phone ni Ella kay Mark. Pareho silang umiiyak",
   "Phone",
   "Luha",
   "BEA: \"Kuya… gusto niyang mapasa'yo 'to. May mga hindi siya naipadala.\"",
   "Hikbi",
   "**Cut**",
   [(249, "Abot"), (252, "Hawak"), (254.5, "Luha")]),
 D("7e", 7, 256, 263, "Insert · Drafts",
   "**Scroll** pababa sa napakahabang listahan",
   "Mainit na bokeh",
   "Daan-daang draft, lahat para kay Mark: \"Nanginginig na kamay ko, sorry\", \"Huwag mo akong kalimutan ha\", \"Mark, may kailangan kang malam\"… \"… 214 pa\"",
   "Phone UI",
   "Highlight sa pinakabago",
   "\"Daan-daang mensahe. Lahat para kay Mark. Wala ni isang naipadala.\"",
   "Isang note",
   "**Cut**",
   [(256, "Listahan"), (259, "Scroll"), (261.5, "Pinakabago")]),
 D("7f", 7, 263, 271, "Insert · Ang huling draft",
   "**Very slow push**",
   "Mainit na glow",
   "**\"Sorry kung hindi na ako makareply. Mahal na mahal kita.\"** · Enero 15 · 4:12 AM",
   "Phone UI",
   "Patak ng luha sa screen",
   "ELLA: \"Sorry kung hindi na ako makareply. Mahal na mahal kita.\"",
   "Theme (piano lang)",
   "**Cut**",
   [(263, "Draft"), (266.5, "Mahal na mahal kita"), (269, "4:12 AM")]),

 D("8a", 8, 271, 279, "MS · Humagulgol si Mark",
   "**Slow pull-back**",
   "Puting liwanag; ghost ni Ella sa sepia",
   "Nakaluhod si Mark sa tabi ng kama, yakap ang phone. Sa likod niya, ang **ghost ni Ella** (lavender na cardigan) na hinahaplos ang ulo niya",
   "Kama, bonnet",
   "Ghost (30%)",
   "\"Pitong taon. Natapos sa isang 'Seen'… na hindi pala pag-ayaw, kundi pagmamahal.\"",
   "Theme + strings",
   "**Cut**",
   [(271, "Luhod"), (274.5, "Ghost"), (277, "Haplos")]),
 D("8b", 8, 279, 287, "Insert · Unblock",
   "Static; **pop**",
   "Bokeh",
   "Na-unblock si Ella. Mark: **\"Mahal din kita. Sorry kung hindi ako nagtanong.\"** → \"Sent ✓\" lang. **Walang Seen.**",
   "Phone UI",
   "Kumikislap na cursor",
   "MARK: \"Mahal din kita. Sorry kung hindi ako nagtanong.\" · NARRATOR: \"Ngayon, si Mark naman ang naghihintay ng 'Seen'… na hindi na darating.\"",
   "Whoosh ng send; katahimikan",
   "**Dissolve** sa dagat",
   [(279, "Unblock"), (282, "Send"), (285, "Sent lang")]),
 D("8c", 8, 287, 300, "EWS · Dalampasigan sa Cebu, golden hour",
   "**Slow pull-back** hanggang lumiit si Mark; ghost ni Ella sa langit",
   "Araw sa horizon; mainit na flare",
   "Nakaupo si Mark sa buhangin, hawak ang bukas na kahon ng singsing. Sa langit, faint na ghost ni Ella na kumakaway",
   "Singsing, dagat",
   "Ghost (18%), flare",
   "\"Bago ka magalit sa katahimikan… alamin mo muna kung bakit. Minsan, ang hindi pagsagot… ay pinakamabigat na paraan ng pagmamahal.\"",
   "Alon; theme resolve",
   "**End frame** hold 1 s",
   [(287, "Dagat"), (292, "Pull back"), (298, "END")]),
]

HEADER = """# Seen Zone 👁️ (Storyboard, 5:00)

**Format:** 9:16 · 1080×1920 · 30 fps (9,000 frames) · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng "Ang Huling Voice Message" at "Ang Ninang na Nagtago": bilog na ulo, makapal na outline, flat na layered na background; sepia ang flashback. Sinusunod ang `reference/STYLE_BIBLE.md` sa pacing, ekspresyon, props at crew checklist.
**Mga boses (hiwalay na file bawat isa):** Narrator `seen-zone_narration.txt` · Mark `seen-zone_mark.txt` · Ella `seen-zone_ella.txt` · Bea `seen-zone_bea.txt` · Jun `seen-zone_jun.txt`
**Images:** `storyboards/images_seen/page1.jpg` – `page4.jpg`; isa-isang frame sa `images_seen/2d/out/<shot>.png` (gawa sa `images_seen/2d/`, `node render.js`)
**Hook:** "Pitong taon silang magkasama. Natapos ang lahat sa isang 'Seen.'"
**Tono:** relate ng Gen Z at millennials (Seen, typing…, block, LDR), may **plot twist** sa 3:05.
**Aral:** Bago ka magalit sa katahimikan, alamin mo muna kung bakit.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 SFX at musika · ➡️ transition · **F** = frame (30 fps)
**Color script:** CONDO NI MARK = malamig na asul · FLASHBACK = **sepia** · KWARTO NI ELLA = lila at fairy lights (dumidilim habang lumalala) · OPISINA = maliwanag at neutral · OSPITAL = malamig na mint · DULO = **golden hour** sa Cebu

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Default na ekspresyon |
|---|---|---|
| **MARK** (29, Manila, office worker) | **Pulang knit na hoodie**, maong, maikling buhok. Opisina: puting polo + lanyard. College: puting uniform | Malambing; nagiging galit at sugatan |
| **ELLA** (28, Cebu, teacher) | **Lavender na cardigan**, mahabang buhok na may **dilaw na clip**. College: puting blouse + pulang bow. Ospital: hospital gown + **pink na knit bonnet** | Masayahin; kalaunan, pagod at nagtatago |
| **BEA** (22, bunsong kapatid ni Ella) | **Berdeng t-shirt**, bob na buhok na may dilaw na clip | Masigla; sa dulo, wasak |
| **JUN** (barkada/katrabaho ni Mark) | Orange na polo, salamin, stubble | Mapang-asar, \"move on, pre\" |
| **NANAY** ni Ella | Maroon na floral, salamin, kulot na grey | Mapagmahal |

## 🌍 Mga set

| Set | Detalye |
|---|---|
| **Condo ni Mark (Manila, gabi)** | Malaking bintana sa siyudad, kama, desk na may laptop, litrato nilang dalawa (natatanggal sa 5c), wall clock, **kahon ng singsing** |
| **Kwarto ni Ella (Cebu)** | Fairy lights, bintana na may buwan, litrato nila, \"7 years na! ❤\", kama, side table (**mga gamot** sa 3e) |
| **Unibersidad (sepia)** | Gusali na may mga column, \"UNIBERSIDAD NG MAYNILA\", acacia, bench, daanan |
| **Kalye sa gabi (sepia / kulay)** | Poste ng ilaw, siyudad; ulan sa 2b; inuman sa 5d |
| **Dagat sa Cebu** | Araw sa horizon, buhangin (sepia sa 2c, golden hour sa 8c) |
| **Sala ng pamilya ni Ella** | Altar, mga litrato, mesa |
| **Airport (NAIA)** | Malaking bintana na may eroplano, departure board CEBU · BOARDING, Gate 7, upuan |
| **Opisina** | Cubicles, computer, kalendaryo (DISYEMBRE → ENERO), relo |
| **Ospital: hallway at kuwarto** | \"ONCOLOGY WARD\"; kama na may rail, IV, monitor, bulaklak, kurtina |

## 🎞️ 2D animation notes
- **Cut-out puppets**, pose snaps na naka-hold 3–6 frames; kumukurap tuwing 2–4 s; humihinga ang katawan (1% scale loop).
- **Parallax** 3–5 na layer bawat set; laging may galaw ang camera (push, pan, truck, pull-back).
- **Sepia flashback** (2a–2f): sepia + grain + vignette; papasok sa **rewind** (1c), palabas sa 12-frame dissolve sa kulay (2f → 3a).
- **Phone UI = pangalawang bida:** Messenger bubbles, \"Seen 9:42 PM\", typing dots, Block dialog, gallery delete, incoming call, drafts. Laging malinaw at madaling basahin (hawak nang 2–3 s).
- **Plant at payoff:** gamot at ubo (3e) → bonnet sa ospital (6e); \"Mark, may kailangan kang malam…\" (4d) → drafts (7e); singsing (3c → 4a → 5c → 8c); \"Seen\" (1a → 4b) → \"Sent\" na walang Seen (8b).
- **Ghost ni Ella** (8a, 8c): sepia, 18–30% opacity, naka-lavender na cardigan (malusog na Ella).
- **Walang captions**: text lang na bahagi ng props at phone UI.

---
"""

FOOTER = """
---

## 🔊 Audio at musika
- **Theme:** malambot na solo piano (minor) → may strings sa 6e at 8a; mainit na major resolve sa 8c.
- **Messenger SFX bilang motif:** ding ng mensahe (masaya sa 3b, mabigat sa 1a/4b), **katahimikan pagkatapos ng Seen**.
- **Mga boses sa phone** (Bea sa 6b–6c): bahagyang phone-speaker EQ.
- **Katahimikan:** 6d (high-pitched ring), 7c (flatline sa malayo → wala).
- **SFX:** tik-tak (1b, 4c, 5e), ulan at jeep (2b), alon (2c, 8c), airport announcements (2e, 7a), ubo (3e), backspace (4d), bote at tawanan (5d), ringtone (6a), beep ng monitor (6e).
- **Mga boses:** 5 magkakaibang boses: Narrator (mahinahon, storyteller), MARK (lalaki, 20s, malambing → galit → wasak), ELLA (babae, 20s, malambing at mahina sa ospital), BEA (batang babae, umiiyak), JUN (lalaki, maingay at mapang-asar). Bawat character, hiwalay na mp3; ilalagay sa tamang shot ayon sa 🎙️ ng bawat shot.

## ✅ Crew check
- [x] Hook sa unang 19 s: \"Seen\" → Block
- [x] Relatable sa Gen Z at millennials: Seen, typing…, block, LDR, \"move on, pre\"
- [x] Plot twist sa 3:05: hindi siya iniwan, may sakit pala si Ella
- [x] Plant at payoff: gamot (3e), binurang mensahe (4d), drafts (7e), singsing (8c)
- [x] Gumagalaw ang camera sa bawat shot
- [x] Walang captions
- [x] Aral sa dulo: \"Bago ka magalit sa katahimikan, alamin mo muna kung bakit.\"
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **FLASHBACK (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_seen/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Pitong taon", "Long distance · Ang anibersaryo", "Ang paghihiwalay · Ang tawag", "Cebu · Ang aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Seen Zone 👁️</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · 5:00 · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">FLASHBACK</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert S[-1]["t1"] == 300
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "seen-zone.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
