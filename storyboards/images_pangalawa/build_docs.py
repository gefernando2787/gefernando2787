# -*- coding: utf-8 -*-
"""Builds ang-pangalawang-pamilya.md and images_pangalawa/storyboard.html from one shot list.
Usage: python3 build_docs.py   (run from anywhere)"""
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
    1: "HOOK · ANG BISITA SA BUROL (0:00–0:13)",
    2: "ANG PAMILYA REYES (0:13–0:48)",
    3: "ANG TAWAG (0:48–1:06)",
    4: "ANG PAGDATING (1:06–1:42)",
    5: "ANG KOMPRONTASYON (1:42–2:09)",
    6: "ANG BULUNGAN (2:09–2:31)",
    7: "ANG PHONE NI TATAY (2:31–3:00)",
    8: "ANG KABILANG BAHAY (3:00–3:25)",
    9: "ANG LIHIM NI NANAY (3:25–3:37)",
    10: "ANG LIBING (3:37–3:53)",
    11: "ANG ARAL (3:53–4:00)",
}

# Each shot: id, seq, t0, t1, fb (sepia flashback), shot, cam, light, act, props, fx, vo, sfx, trans, frames[(t, action)]
S = [
 dict(id="1a", seq=1, t0=0.0, t1=5.0, shot="WS → MS · Labas ng burol sa kalye, gabi",
  cam="Mabagal na **crane down** mula sa buwan (parallax: buwan 0.1, gusali 0.4, tolda 1.0); humihinto sa MS ng mga nakikiramay",
  light="Malalim na asul na gabi + bilog na buwan na may halo; mainit na dilaw na string bulbs sa ilalim ng tolda (additive glow)",
  act="Mga nakikiramay sa monobloc, nagkakape, may nagbaraha. Si Mara (puting blusa, itim na laso) nakatayo malapit sa kabaong, hawak ang tasa",
  props="Tarp \"RAMON 'MON' REYES 1966–2026\", kabaong na may salamin, flower stands, kandila, card table, coffee urn, asong natutulog",
  fx="Usok ng kape (2-frame loop), kumikislap na bulbs, mahinang dust motes",
  vo="\"Ikatlong gabi ng burol ni Tatay Ramon.\"",
  sfx="Kuliglig, mahinang tawanan sa baraha, tunog ng kutsarita sa tasa",
  trans="**Hard cut** sa reverse angle (sa \"Alas-onse\")",
  frames=[(0.0, "Buwan lang + wires ng poste; dahan-dahang bumababa"), (1.5, "Lumilitaw ang tarp at string bulbs"),
          (3.0, "Kita ang mga monobloc, card table, kabaong"), (4.3, "Hold: MS, si Mara sa tabi ng kabaong, tumitingin sa relo")]),
 dict(id="1b", seq=1, t0=5.0, t1=9.0, shot="Reverse MS · Mula sa loob ng tolda papunta sa gate",
  cam="Over-the-shoulder ng mga nakikiramay (mga ulo sa foreground, parallax 1.3); **slow push-in** sa gate",
  light="Street lamp sa labas: matigas na dilaw na cone; ang dalawang dumating ay naka-silhouette muna",
  act="Bumukas ang bakal na gate. Pumasok si Lorna (itim, mahabang buhok, may bitbit na bag) hawak ang kamay ni Ella (puting bestida, may yellow na pony tie)",
  props="Bakal na gate, tricycle na naka-park, ilaw ng poste, mga likod ng ulo",
  fx="Isang \"?\" sa ulo ng dalawang nakikiramay (pop sa 2 frames)",
  vo="\"Alas-onse na nang may dumating na babaeng walang nakakakilala…\"",
  sfx="**Kalansing ng bakal na gate** (malakas), tumigil ang baraha",
  trans="**Whip cut** sa split screen",
  frames=[(5.0, "Gate, sarado; dalawang anino sa labas"), (6.2, "Kalansing: bumukas ang gate"),
          (7.4, "Pumasok si Lorna at Ella; lumingon ang mga ulo sa foreground"), (8.5, "Hold: si Ella, hawak ang kahoy na laruang truck")]),
 dict(id="1c", seq=1, t0=9.0, t1=13.0, shot="Vertical split · Itaas: Mara MCU · Ibaba: Ella CU",
  cam="Parehong **snap zoom** (3 frames) papasok; mirror composition: magkaharap ang dalawang mukha",
  light="Itaas: dilaw na bulb sa gilid. Ibaba: puting street lamp. Pareho ang posisyon ng nunal (kanang pisngi) na naka-highlight",
  act="Nabitawan ni Mara ang tasa (natapon ang kape, held pose 4 frames). Si Ella, inosenteng nakatingin. Pareho ang nunal, pareho ang pony",
  props="Tasa na nahuhulog, kape na tumatalsik, laruang truck",
  fx="Shock ticks sa ulo ni Mara, maliit na **circle wipe** na naka-highlight sa dalawang nunal",
  vo="\"…kasama ang isang batang babae. At ang mukha ng bata… kamukhang-kamukha ni Mara.\"",
  sfx="Basag ng tasa sa semento; **music sting** (cello low note)",
  trans="**Flash to white (4 frames)** → title card \"ANG PANGALAWANG PAMILYA\" sa 12.4 s, tapos dissolve",
  frames=[(9.0, "Split: magkaharap ang dalawa"), (10.0, "Mara: nanlaki ang mata, bumagsak ang tasa"),
          (11.2, "Snap zoom sa dalawang nunal (circle highlight)"), (12.4, "Title card, 0.6 s")]),

 dict(id="2a", seq=2, t0=13.0, t1=19.0, shot="MS · Mara sa harap ng kabaong (ilang oras bago dumating si Lorna)",
  cam="Slow **truck right** (lateral) sa likod ng flower stands; foreground flowers dumadaan (parallax 1.4)",
  light="Kandila: mainit na orange sa mukha; asul na gabi sa likod",
  act="Si Mara, inaayos ang laso sa litrato ni Tatay; pagod na half-lidded; kinakausap ang kapitbahay nang magalang",
  props="Oval na litrato ni Tatay na naka-DRIVER cap, kandila, abuloy box, listahan ng nag-abuloy",
  fx="Liwanag ng kandila na kumikislap (2-frame boil)",
  vo="\"Si Mara. Trenta'y dos. Panganay sa tatlong magkakapatid.\"",
  sfx="Mahinang piano motif (simula ng theme)",
  trans="**Pan** sa kanan, tuloy-tuloy sa 2b",
  frames=[(13.0, "Flowers sa foreground, si Mara sa likod"), (15.0, "Inayos ang laso ng litrato"), (17.0, "Lumingon, maliit na tango sa bisita")]),
 dict(id="2b", seq=2, t0=19.0, t1=23.0, shot="WS · Ang pamilya sa iisang linya ng monobloc",
  cam="Tuloy ang **truck right**; **mini-freeze** (6 frames) sa bawat karakter habang binabanggit",
  light="Pareho sa 2a; si Nanay naka-highlight ng mas mainit na bulb",
  act="Paolo (27, itim, spiky) nakakuyom ang kamao; Kim (19, puting blusa, bob) nag-cellphone na namumugto ang mata; Nanay Cora (itim na lace, glasses, rosaryo) nakatulala",
  props="Rosaryo, panyo, tasa ng kape, phone ni Kim",
  fx="Eyebags (dalawang grey arc) kay Nanay; mahinang \"z\" na hindi lumalabas: gising siya",
  vo="\"Si Paolo, bente-siyete. Si Kim, disinuwebe. At si Nanay Cora, tatlong araw nang hindi natutulog.\"",
  sfx="Tik-tak ng relo",
  trans="**Match cut**: ang ilaw ng bulb → headlight ng truck",
  frames=[(19.0, "Paolo, freeze"), (20.2, "Kim, freeze"), (21.4, "Nanay, freeze + dahan-dahang kumurap")]),
 dict(id="3a", seq=2, t0=23.0, t1=29.0, shot="EWS · Truck sa highway, gabi (alaala)",
  cam="**Side-scroll tracking** kasabay ng truck (bundok 0.2, puno 0.6, poste 1.0); ang camera ay 5% mas mabilis kaysa truck kaya unti-unting naiiwan",
  light="Headlights: dalawang puting cone; ilaw sa cab na dilaw; mga bituin",
  act="Ang trak na \"RDS TRUCKING / GOD BLESS OUR TRIP\"; si Tatay kumakaway sa bintana sa isang dumaang bus",
  props="Truck, km marker, palm trees, poste at kable",
  fx="Speed lines sa kalsada, alikabok sa likod ng gulong",
  vo="\"Si Tatay Ramon, truck driver. Tatlumpung taon sa kalsada.\"",
  sfx="Ugong ng diesel, busina (dalawang beses, masaya)",
  trans="**Push-in** sa bintana ng cab → 3b",
  frames=[(23.0, "Bundok at buwan"), (24.5, "Pumasok ang truck mula kaliwa"), (26.5, "Kaway sa bus"), (28.3, "Push sa bintana")]),
 dict(id="3b", seq=2, t0=29.0, t1=34.0, shot="MCU · Si Tatay sa loob ng cab",
  cam="Static na may **2% breathing push**; dashboard at manibela sa foreground (fg layer)",
  light="Dashboard na mainit; asul na gabi sa windshield; maliit na bulb ng Sto. Niño",
  act="Nakangiti si Tatay, naka-DRIVER cap at towel sa balikat; sumulyap sa visor kung saan may **dalawang litrato ng batang babae**",
  props="Visor photos (kid Mara at Ella: **pareho ng ayos, pareho ng nunal**), rosaryo sa salamin, sticker \"BASTA DRIVER, SWEET LOVER\", Sto. Niño",
  fx="Rosaryo na umuugoy (4-frame loop)",
  vo="\"Biyaheng Maynila–Bicol. Tatlong araw bago makauwi… minsan apat.\"",
  sfx="Radyo: lumang OPM, mahina",
  trans="**Dissolve sa sepia** (12 frames)",
  frames=[(29.0, "Tatay, nakangiti sa kalsada"), (31.0, "Sulyap sa visor: dalawang litrato (plant: hindi pa ito napapansin ng manonood)"), (33.0, "Balik ang tingin sa kalsada, buntong-hininga")]),
 dict(id="4a", seq=2, t0=34.0, t1=40.0, fb=True, shot="WS · FLASHBACK: pag-uwi ni Tatay, bakuran (sepia)",
  cam="**Follow pan** kay batang Mara na tumatakbo; camera sa taas ng bata",
  light="Sepia na hapon, mababang araw; film grain + vignette",
  act="Batang Mara (yellow gingham) tumatakbo palapit; batang Tatay may bilao ng pasalubong; si Lola kumakaway sa pinto",
  props="Bilao ng pili at pinangat, truck na naka-park, puno ng mangga, sampayan",
  fx="Film grain, dust na may araw, tumatalbog na pigtails (overlap animation)",
  vo="\"Pag-uwi niya, laging may pasalubong. Pili. Pinangat.\"",
  sfx="Tilaok, tawanan ng bata, preno ng truck",
  trans="**Cut** sa 4b",
  frames=[(34.0, "Truck sa bakuran"), (35.5, "Batang Mara, takbo + kaway ng dalawang kamay"), (37.5, "Itinaas ni Tatay ang bilao"), (39.0, "Yakap (hold 6 frames)")]),
 dict(id="4b", seq=2, t0=40.0, t1=48.0, fb=True, shot="MS → CU · FLASHBACK: ang kahoy na truck",
  cam="**Slow push-in** mula MS hanggang CU sa laruang truck sa kamay ni batang Mara",
  light="Sepia; golden rim light sa gilid ng mga ulo",
  act="Nakaupo si Tatay sa bangko, inukit ang **kahoy na laruang truck**, ibinigay, tinapik ang ulo ni Mara",
  props="Kahoy na laruang truck (hero prop: kulay kahoy, may pulang ilaw sa harap), kutsilyo, kusot ng kahoy",
  fx="Kusot ng kahoy na nahuhulog, sparkle sa laruan (2 frames)",
  vo="TATAY: \"Ikaw ang panganay ko. Ikaw ang matapang.\"",
  sfx="Ukit ng kahoy, mahinang tawa ni Tatay",
  trans="**Dissolve** pabalik sa kulay; **J-cut** ng ring tone",
  frames=[(40.0, "Inukit ang truck"), (42.5, "Ibinigay kay Mara"), (44.5, "Tapik sa ulo (pat pose)"), (46.5, "CU: truck sa maliit na kamay")]),

 dict(id="5a", seq=3, t0=48.0, t1=53.0, shot="MS · Opisina ni Mara, umaga (5 araw bago ang burol)",
  cam="Static + **snap zoom** sa phone kapag tumunog",
  light="Malamig na fluorescent; puting monitor glow",
  act="Si Mara (teal blazer, lanyard) nagta-type; tumunog ang phone: \"PROVINCIAL HOSPITAL\". Sinagot",
  props="Laptop, sticky notes, kape sa mug \"#1 ATE\", katrabaho sa likod",
  fx="Phone UI: incoming call na nag-vibrate (shake 2 px)",
  vo="\"Isang Martes ng umaga, may tumawag mula sa ospital.\"",
  sfx="Keyboard, **ring tone + vibrate**",
  trans="**Cut** sa 5b",
  frames=[(48.0, "Type, type"), (49.5, "Phone: PROVINCIAL HOSPITAL"), (51.0, "Sinagot; ngumiti pa")]),
 dict(id="5b", seq=3, t0=53.0, t1=59.0, shot="CU · Reaksyon ni Mara",
  cam="**Slow push-in** (dolly zoom feel: background bahagyang lumalaki)",
  light="Nawawala ang kulay ng opisina (desaturate 40% sa loob ng 2 s)",
  act="Unti-unting nawawala ang ngiti → stunned; nabitawan ang ballpen",
  props="Ballpen, phone sa tainga",
  fx="Sweat drop; tumahimik ang paligid (blur ng background)",
  vo="\"Atake sa puso. Sa terminal ng bus sa Daet. Hindi na umabot.\"",
  sfx="Muffled na ingay ng opisina, **tinnitus ring**",
  trans="**Smash cut** sa ospital",
  frames=[(53.0, "Ngiti pa"), (55.0, "Nawawala ang ngiti"), (57.0, "Stunned; bumagsak ang ballpen")]),
 dict(id="6a", seq=3, t0=59.0, t1=66.0, shot="MS · Ospital, gabi · Plastic ng gamit ni Tatay",
  cam="Static; **inset circle** (comic) bumubukas sa 62 s: CU ng basag na phone",
  light="Malamig na puti mula sa EMERGENCY ROOM sign, flickering na tubo",
  act="Inabot ng nurse ang plastic na \"PATIENT BELONGINGS\". Laman: wallet, susi ng truck, **phone na basag ang screen**",
  props="Plastic bag, susi na may keychain na maliit na truck, basag na phone",
  fx="Inset circle na may comic border; crack na kumikislap",
  vo="\"Ang naiwan niya: isang wallet, ang susi ng truck… at isang phone na may basag na screen.\"",
  sfx="Beep ng monitor sa malayo, plastic crinkle",
  trans="**Fade to black** (8 frames)",
  frames=[(59.0, "Nurse at Mara sa counter"), (61.0, "Inabot ang plastic"), (62.5, "Inset: wallet + susi"), (64.5, "Inset: basag na phone (hold)")]),

 dict(id="7a", seq=4, t0=66.0, t1=72.0, shot="WS · Burol, ikatlong gabi (balik sa present)",
  cam="**Crane down** mula sa tarp; parallax ng string bulbs",
  light="Pareho sa 1a",
  act="Mga kapitbahay nagkukwentuhan; si Tita (pink floral, pamaypay) nakikiusyoso; mga bata naglalaro",
  props="Pareho sa 1a + mas maraming tao, biskwit sa bilao",
  fx="Usok ng kape",
  vo="\"Ikatlong gabi. Puno ang burol. Kapitbahay, katrabaho, mga kapwa driver.\"",
  sfx="Ambience ng burol",
  trans="**Cut** sa gate",
  frames=[(66.0, "Tarp"), (68.0, "Bumababa sa mga tao"), (70.5, "Si Tita, nagpapaypay")]),
 dict(id="7b", seq=4, t0=72.0, t1=77.0, shot="MS · Ang gate, POV ng mga nakaupo",
  cam="**Push-in** sa pagitan ng dalawang ulo sa foreground",
  light="Street lamp sa likod nila: rim light",
  act="Nakatayo sa bukas na gate si Lorna at Ella. Huminga nang malalim si Lorna bago pumasok",
  props="Gate, mga ulo sa fg, laruang truck sa kamay ni Ella",
  fx="Tumahimik: unti-unting nawawala ang ambience",
  vo="\"Hanggang bumukas ang gate.\"",
  sfx="Gate creak, kuliglig lang",
  trans="**Cut**",
  frames=[(72.0, "Dalawa sa gate"), (74.0, "Hinga ni Lorna"), (76.0, "Unang hakbang")]),
 dict(id="8a", seq=4, t0=77.0, t1=84.0, shot="WS · Lakad sa gitna ng mga monobloc",
  cam="**Tracking dolly** paatras sa harap nina Lorna at Ella; mga ulo lumilingon isa-isa (cascade 3-frame offset)",
  light="Bulbs sa taas; anino ng dalawa humahaba sa sahig",
  act="Naglalakad ang mag-ina; lahat ng ulo sumusunod; may nagbulungan",
  props="Hilera ng monobloc, bisita na may tasa",
  fx="Mga \"?\" at \"!\" sa ilang ulo",
  vo="\"Tahimik silang naglakad papunta sa kabaong. Isa-isang lumingon ang lahat.\"",
  sfx="Yabag ng tsinelas, langitngit ng monobloc",
  trans="**Cut** sa kabaong",
  frames=[(77.0, "Simula ng lakad"), (79.5, "Ulo, lingon, lingon, lingon"), (82.0, "Malapit na sa kabaong")]),
 dict(id="8b", seq=4, t0=84.0, t1=91.0, shot="MCU · Sa harap ng kabaong",
  cam="Low angle mula sa gilid ng kabaong; **slow push** sa kamay ni Ella",
  light="Kandila sa magkabilang gilid; reflection sa salamin ng kabaong",
  act="Lumuhod si Lorna, umiiyak nang tahimik. Idinikit ni Ella ang palad sa salamin",
  props="Kabaong na may salamin, kandila, flowers",
  fx="Isang luha (tear1), hamog sa salamin sa ilalim ng palad",
  vo="ELLA (bulong): \"Papa…\"",
  sfx="Isang note ng piano, tapos katahimikan",
  trans="**Hard cut** sa rosaryo",
  frames=[(84.0, "Luhod si Lorna"), (86.0, "Palad ni Ella sa salamin"), (88.5, "\"Papa…\""), (90.0, "Hold")]),
 dict(id="9a", seq=4, t0=91.0, t1=97.0, shot="MCU · Nanay at Mara, reaksyon",
  cam="**Snap zoom** kay Nanay; tapos **tilt down** sa nahuhulog na rosaryo",
  light="Matigas na side light",
  act="Nabitawan ni Nanay ang rosaryo. Si Mara, bukas ang bibig. Si Tita, napahinto ang pamaypay",
  props="Rosaryo (hero), pamaypay",
  fx="Shock ticks, rosaryo bumabagsak (smear frame)",
  vo="(walang VO)",
  sfx="**Kalansing ng rosaryo sa sahig** (pinalakas)",
  trans="**Cut** sa wide",
  frames=[(91.0, "Nanay, stunned"), (93.0, "Rosaryo nahulog"), (95.0, "Tilt down: rosaryo sa sahig")]),
 dict(id="9b", seq=4, t0=97.0, t1=102.0, shot="WS · Ang buong burol, nakatigil",
  cam="**Static lock-off** (ang tanging static na shot: sinasadya para sa bigat)",
  light="Pareho; isang bulb kumikislap",
  act="Lahat nakatingin; walang gumagalaw. Tanging ang usok ng kape at ang bulb",
  props="Lahat ng props ng burol",
  fx="Kumikislap na bulb",
  vo="\"Walang nagsalita.\"",
  sfx="Kuliglig lang, isang ubo sa malayo",
  trans="**Cut on action**: tumayo si Paolo",
  frames=[(97.0, "Tahimik"), (99.5, "Kumislap ang bulb"), (101.5, "Galaw ng upuan ni Paolo")]),

 dict(id="10a", seq=5, t0=102.0, t1=107.0, shot="MS · Paolo, sumisigaw",
  cam="**Snap push** + 3-frame camera shake",
  light="Bulb sa itaas: matigas na anino sa mata",
  act="Tumayo si Paolo, itinuro sila (pointAngry), anger vein",
  props="Natumbang monobloc",
  fx="Anger vein, speed lines sa daliri",
  vo="PAOLO: \"Sino kayo?! Anong 'Papa'?!\"",
  sfx="Tumbang monobloc",
  trans="**Cut**",
  frames=[(102.0, "Tayo"), (103.5, "Turo"), (105.5, "Sigaw: shake")]),
 dict(id="10b", seq=5, t0=107.0, t1=112.0, shot="MS · Hinila ni Mara si Lorna palabas",
  cam="**Follow pan** pakanan; mga bisita sa fg",
  light="Mula sa dilaw ng tolda papunta sa asul ng kalye",
  act="Hinawakan ni Mara ang braso ni Lorna (pull pose), mabilis na lakad palabas; si Ella sumunod, hawak ang truck",
  props="Gate, tricycle",
  fx="Sweat drop kay Mara",
  vo="\"Bago pa lumala, hinila ni Mara ang babae palabas.\"",
  sfx="Yabag, bulungan",
  trans="**Cut** sa ilalim ng poste",
  frames=[(107.0, "Hawak sa braso"), (109.0, "Lakad"), (111.0, "Labas ng gate")]),
 dict(id="11a", seq=5, t0=112.0, t1=119.0, shot="2-shot · Sa ilalim ng street lamp",
  cam="Slow **arc** 15° sa paligid ng dalawa",
  light="Isang matigas na dilaw na cone ng poste; lahat ng iba, asul at madilim",
  act="Si Lorna, nanginginig ang boses, nakatingin kay Ella sa likod niya",
  props="Poste, saradong tindahan (ALING NENA STORE / SARADO), tricycle",
  fx="Gamu-gamo sa ilaw (loop)",
  vo="LORNA: \"Ako si Lorna. Siya si Ella. Siyam na taon na siya.\"",
  sfx="Ugong ng poste, aso sa malayo",
  trans="**Cut** sa CU ni Mara",
  frames=[(112.0, "Harapan"), (114.5, "\"Ako si Lorna.\""), (116.5, "\"Siyam na taon na siya.\"")]),
 dict(id="11b", seq=5, t0=119.0, t1=124.0, shot="CU · Mara, nagbibilang ng taon",
  cam="**Slow push**; sa likod niya, **ghost** ni Tatay na naglalakad palayo (sepia, 40% opacity)",
  light="Poste sa itaas; lumalamig ang kulay",
  act="Si Mara, stunned, unti-unting naiintindihan",
  props="—",
  fx="Ghost overlay, mga eksenang \"biyahe\" sa isip",
  vo="\"Siyam na taon. Siyam na taong 'biyahe'.\"",
  sfx="Ugong ng truck na palayo (echo)",
  trans="**Cut**",
  frames=[(119.0, "CU Mara"), (121.0, "Ghost ni Tatay lumilitaw"), (123.0, "Ghost lumalayo")]),
 dict(id="12a", seq=5, t0=124.0, t1=129.0, shot="WS · Si Nanay sa gate",
  cam="Low angle mula sa kalye; Nanay sa gitna ng bukas na gate (frame within frame)",
  light="Backlit ng tolda: si Nanay halos silhouette, kumikinang ang salamin",
  act="Si Nanay, firm, nakaturo palabas; si Lorna yumuko; si Ella umiiyak",
  props="Gate, ilaw ng tolda",
  fx="Luha kay Ella",
  vo="NANAY: \"Umalis na kayo. At huwag na kayong babalik.\"",
  sfx="Gate na isinara",
  trans="**Dip to black** (6 frames)",
  frames=[(124.0, "Nanay sa gate"), (126.0, "Turo palabas"), (128.0, "Sara ng gate")]),

 dict(id="13a", seq=6, t0=129.0, t1=136.0, shot="WS · Sari-sari store, kinaumagahan",
  cam="**Truck left** sa harap ng tindahan; bawat tsismosa may maliit na push",
  light="Maliwanag na umaga, maaliwalas na asul na langit",
  act="Tatlong kapitbahay sa bangko, bulungan (gossip expression), tasa ng kape",
  props="ALING NENA SARI-SARI, sachet na nakasabit, \"BAWAL ANG UTANG / BUKAS PWEDE\", softdrinks",
  fx="Speech bubble na walang text (puro \"…\") sa itaas ng ulo",
  vo="KAPITBAHAY: \"Kabit pala.\" · \"Kawawa si Cora.\" · \"Ang kapal ng mukha…\"",
  sfx="Tilaok, tricycle na dumadaan, tawanan",
  trans="**Swipe** papuntang phone",
  frames=[(129.0, "Bangko"), (131.0, "\"Kabit pala.\""), (133.0, "\"Kawawa si Cora.\""), (135.0, "\"Ang kapal ng mukha…\"")]),
 dict(id="13b", seq=6, t0=136.0, t1=143.0, shot="Insert · Group chat \"PAMILYA REYES 🏠\"",
  cam="**Scroll** pataas ng chat; bawat bubble may pop",
  light="Phone glow sa madilim na background (bokeh)",
  act="Paolo: \"Wag nating papasukin sa libing.\" · Kim: \"Ate, ano gagawin natin?\" · Seen by Nanay",
  props="Phone UI",
  fx="Bubble pop, typing dots",
  vo="\"Sa group chat ng pamilya, iisa ang tanong.\"",
  sfx="Notification pops",
  trans="**Cut**",
  frames=[(136.0, "Chat"), (138.0, "Paolo"), (140.0, "Kim"), (142.0, "Typing…")]),
 dict(id="14a", seq=6, t0=143.0, t1=151.0, shot="WS · Sala, lahat nakatingin kay Mara",
  cam="**Slow push** mula sa likod ni Mara papunta sa kanya mismo (ang pamilya ay nakapalibot)",
  light="Dilaw na bombilya; asul na gabi sa bintana",
  act="Nakaupo si Nanay at Kim; nakatayo si Tita at Paolo; lahat nakatingin kay Mara",
  props="Litrato ni Tatay at Mara (DRIVER cap), family photo, plastic ng PATIENT BELONGINGS sa mesa",
  fx="Worried mouth kay Mara",
  vo="\"At gaya ng dati, lahat sila tumingin sa panganay.\"",
  sfx="Tik-tak ng wall clock",
  trans="**Cut** sa kwarto",
  frames=[(143.0, "Lahat"), (146.0, "Lumingon kay Mara"), (149.0, "Mara, hindi alam ang gagawin")]),

 dict(id="15a", seq=7, t0=151.0, t1=157.0, shot="MS · Kwarto ni Tatay, gabi",
  cam="**Push-in** sa phone glow",
  light="Tanging phone glow (cool white) sa mukha ni Mara",
  act="Binuksan ni Mara ang basag na phone ni Tatay. Passcode: birthday ni Mara. Bumukas",
  props="Kama, calendar na may mga \"B\" na marka, DRIVER cap sa pako",
  fx="Glow sa mukha",
  vo="\"Nang gabing iyon, binuksan ni Mara ang phone ni Tatay. Ang passcode… birthday niya.\"",
  sfx="Click ng unlock",
  trans="**Snap zoom** sa screen",
  frames=[(151.0, "Kwarto"), (153.0, "Passcode"), (155.5, "Unlock")]),
 dict(id="15b", seq=7, t0=157.0, t1=165.0, shot="Insert · Call log",
  cam="**Scroll down** dahan-dahan; highlight sa dalawang hilera",
  light="Phone UI",
  act="\"Ella 💛 · 11:42 PM · 14 min\" (gabi ng atake). Sa ilalim: \"Panganay ko · Hindi sinagot ×2\"",
  props="Call log UI",
  fx="Highlight bar",
  vo="\"Ang huling tawag niya… kay Ella. Labing-apat na minuto. Bago noon, dalawang beses niyang tinawagan si Mara. Hindi niya sinagot.\"",
  sfx="Isang mabigat na piano chord",
  trans="**Cut**",
  frames=[(157.0, "Log"), (159.5, "Ella 💛 highlight"), (162.0, "Panganay ko ×2")]),
 dict(id="16a", seq=7, t0=165.0, t1=172.0, shot="Insert · Unsent draft",
  cam="**Slow push** sa draft",
  light="Phone UI",
  act="Draft kay \"Panganay ko 💪\", naka-save noong March 2023, hindi naipadala",
  props="Notes / message draft UI",
  fx="Cursor na kumikislap",
  vo="\"At may isang mensaheng hindi niya naipadala.\"",
  sfx="Tahimik",
  trans="**Cut** sa Mara",
  frames=[(165.0, "Draft list"), (168.0, "Binuksan"), (170.5, "Cursor blink")]),
 dict(id="16b", seq=7, t0=172.0, t1=180.0, shot="CU · Mara, binabasa · ghost ni Tatay sa likod",
  cam="**Very slow push** + bahagyang arc; ghost ni Tatay lumilitaw sa kanan",
  light="Phone glow; mainit na sepia rim mula sa ghost",
  act="Umiiyak si Mara (sob), hawak ang phone sa dibdib",
  props="Phone",
  fx="Luha, ghost overlay",
  vo="TATAY: \"Anak, patawarin mo si Tatay. May kapatid ka. Ikaw ang matapang… ikaw na sana ang bahala sa kanya, kung wala na ako.\"",
  sfx="Theme sa piano, buong melody",
  trans="**Dissolve** sa terminal",
  frames=[(172.0, "Basa"), (175.0, "Ghost"), (178.0, "Yakap sa phone")]),

 dict(id="17a", seq=8, t0=180.0, t1=185.0, shot="WS · Paupahan malapit sa terminal ng bus",
  cam="**Pan** mula sa mga bus (BICOL / NAGA / DAET) papunta sa pinto #3",
  light="Hapon, mainit",
  act="Bumaba si Mara sa tricycle, kumatok sa pinto #3",
  props="ROOM FOR RENT, mga bus, tindera ng mani",
  fx="Init ng hapon (heat shimmer)",
  vo="\"Kinabukasan, pumunta si Mara sa address na nasa phone.\"",
  sfx="Busina ng bus, barker: \"Naga! Naga!\"",
  trans="**Cut** sa loob",
  frames=[(180.0, "Bus"), (182.0, "Pinto #3"), (184.0, "Katok")]),
 dict(id="17b", seq=8, t0=185.0, t1=191.0, shot="WS · Kwarto ni Ella",
  cam="**Lateral pan** sa dingding ng mga drawing",
  light="Mainit na hapon sa bintana; fridge light",
  act="Mga drawing: \"PAPA KO, DRIVER\", \"AKO AT SI PAPA\", \"I ♥ U PAPA\"; medals; litrato ni Tatay at Ella. Sa ref: cake na \"HAPPY 9th BIRTHDAY ELLA\", hindi nagalaw",
  props="Drawings, medals, shelf ng laruang truck, fridge, teddy bear",
  fx="—",
  vo="\"Sa dingding, puro drawing ng isang truck driver.\"",
  sfx="Electric fan, ugong ng ref",
  trans="**Cut**",
  frames=[(185.0, "Drawings"), (187.5, "Litrato"), (189.5, "Cake sa ref")]),
 dict(id="18a", seq=8, t0=191.0, t1=198.0, shot="CU · Ella",
  cam="Static + 2% push; eye level ng bata",
  light="Mainit",
  act="Si Ella, umiiyak, hawak ang truck",
  props="Laruang truck",
  fx="Luha",
  vo="ELLA: \"Birthday ko po nung gabing 'yon. Kinantahan pa po ako ni Papa. Sabi niya, uuwi siya kinabukasan.\"",
  sfx="—",
  trans="**Cut**",
  frames=[(191.0, "Ella"), (194.0, "\"Kinantahan pa po ako\""), (196.5, "\"uuwi siya kinabukasan\"")]),
 dict(id="18b", seq=8, t0=198.0, t1=205.0, shot="2-shot · Dalawang magkaparehong truck",
  cam="**Push-in** sa dalawang laruang truck na magkatapat",
  light="Mainit; rim light sa dalawa",
  act="Lumuhod si Mara, inilabas ang sarili niyang **lumang kahoy na truck**. Pareho. Ngumiti si Ella",
  props="Dalawang kahoy na truck",
  fx="Sparkle sa dalawang truck",
  vo="ELLA: \"Ikaw po si Ate Mara? Sabi ni Papa, matapang daw po kayo.\"",
  sfx="Theme, mas mainit",
  trans="**Cut** sa sala",
  frames=[(198.0, "Luhod"), (200.5, "Dalawang truck"), (203.0, "\"Ate Mara?\"")]),

 dict(id="19a", seq=9, t0=205.0, t1=211.0, shot="MS · Sala, gabi: Nanay at ang lumang sobre",
  cam="**Slow push**",
  light="Dilaw na bombilya; wall clock 9:40",
  act="Nanay sa mesa, may lumang sobre at litratong \"Ella, 1 buwan\". Si Mara nakatayo, stunned",
  props="Sobre, litrato ng sanggol",
  fx="—",
  vo="NANAY: \"Alam ko. Matagal na.\"",
  sfx="Tik-tak",
  trans="**Cut**",
  frames=[(205.0, "Sobre"), (207.5, "Litrato"), (209.5, "\"Alam ko.\"")]),
 dict(id="19b", seq=9, t0=211.0, t1=217.0, shot="CU · Nanay",
  cam="Static + 3% push",
  light="Mainit; luha kumikinang",
  act="Umiiyak si Nanay; hinawakan ni Mara ang likod niya",
  props="Litrato",
  fx="Luha",
  vo="NANAY: \"Pinili kong manahimik… para buo kayo.\"",
  sfx="Isang note",
  trans="**Dissolve** sa sementeryo",
  frames=[(211.0, "Nanay"), (213.5, "Tapik ni Mara"), (215.5, "Hold")]),

 dict(id="20a", seq=10, t0=217.0, t1=222.0, shot="EWS · Sementeryo, libing",
  cam="**Wide establish** na may mabagal na pan pakaliwa papunta sa gate",
  light="Maliwanag na tanghali; puting tolda",
  act="Ang pamilya sa harap ng nitso. Sa gate, malayo: si Lorna at Ella, hindi imbitado",
  props="Apartment-type nitso, tolda, payong, flowers, SEMENTERYO arch",
  fx="—",
  vo="\"Sa libing, nasa gate lang sila. Hindi pumasok.\"",
  sfx="Hangin, ibon",
  trans="**Cut**",
  frames=[(217.0, "Pamilya"), (219.5, "Pan"), (221.0, "Lorna at Ella sa gate")]),
 dict(id="20b", seq=10, t0=222.0, t1=227.0, shot="MS · Lumakad si Mara papunta sa gate",
  cam="**Tracking** kasama ni Mara",
  light="Tanghali",
  act="Lumapit si Mara kay Ella, inabot ang kamay. Si Tita, gulat",
  props="Gate, pamaypay",
  fx="Shock ticks kay Tita",
  vo="\"Pero lumakad si Mara palabas… at hinawakan ang kamay ni Ella.\"",
  sfx="Yabag",
  trans="**Cut**",
  frames=[(222.0, "Lakad"), (224.5, "Abot ng kamay"), (226.0, "Hawak")]),
 dict(id="21a", seq=10, t0=227.0, t1=233.0, shot="MS · Sa harap ng kabaong",
  cam="**Slow push** sa laruang truck sa ibabaw ng kabaong",
  light="Tanghali; tolda",
  act="Inilagay ni Ella ang truck sa kabaong. Tumingin sa ibang direksyon si Nanay, pero hindi pinigilan",
  props="Kabaong, truck",
  fx="—",
  vo="\"Hindi sila tiningnan ni Nanay. Pero hindi rin niya sila pinigilan.\"",
  sfx="Theme",
  trans="**Dissolve** sa golden hour",
  frames=[(227.0, "Lapit"), (229.5, "Truck sa kabaong"), (231.5, "Nanay, lingon palayo")]),
 dict(id="22a", seq=11, t0=233.0, t1=240.0, shot="WS · Golden hour, magkapatid sa bangko",
  cam="**Slow pull-back** (dolly out) hanggang makita ang nitso at si Nanay sa malayo",
  light="Ginintuang hapon, lens flare, dust",
  act="Si Mara at Ella sa bangko, magkatabi ang dalawang truck. Si Nanay, malayo, nakatingin",
  props="Dalawang truck, bangko, nitso",
  fx="Dust motes, flare",
  vo="\"Ang kasalanan ng magulang… hindi dapat pasanin ng anak. At minsan, ang tunay na tapang… ay ang pagtanggap.\"",
  sfx="Theme resolve",
  trans="**End frame** hold 1 s",
  frames=[(233.0, "Magkapatid"), (236.0, "Pull back"), (239.0, "END")]),
]

HEADER = """# Ang Pangalawang Pamilya 🚚 (Storyboard, 4:00)

**Format:** 9:16 · 1080×1920 · 30 fps (7,200 frames) · may narration · **walang captions** (narration at boses lang)
**Style:** flat **2D cartoon** (parehong animation style ng "Ang Ninang na Nagtago"): bilog na ulo, makapal na itim na outline, flat na layered na background, gabi na asul na may mainit na glow, **sepia** sa flashback. Sinusunod pa rin ang `reference/STYLE_BIBLE.md` sa pacing, ekspresyon, props at crew checklist.
**Narration script:** `storyboards/ang-pangalawang-pamilya_narration.txt`
**Images:** `storyboards/images_pangalawa/page1.jpg` – `page5.jpg`; isa-isang frame sa `images_pangalawa/2d/out/<shot>.png` (gawa sa `images_pangalawa/2d/`, `node render.js`)
**Tono:** tahimik na drama → aral sa dulo. Walang kontrabida: lahat may sugat. Ang camera ay laging may galaw (push, pan, parallax), maliban sa **9b** na sadyang static.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 SFX at musika · ➡️ transition · **F** = frame (30 fps)
**Color script:** BUROL / GABI = malalim na asul + dilaw na string bulbs · OSPITAL = malamig na puti · FLASHBACK = **sepia + grain** · KWARTO NI ELLA = mainit na kahel · LIBING = maliwanag na tanghali → **golden hour** sa dulo

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) | Default na ekspresyon |
|---|---|---|
| **MARA** (32, panganay) | **Puting blusa + itim na mourning ribbon**, ponytail na may **dilaw na tali**, **nunal sa kanang pisngi**. Opisina: teal blazer + lanyard. Bahay: grey knit | Pagod pero matatag; sa dulo, malambot |
| **ELLA** (9) | **Puting eyelet na bestida**, ponytail na may dilaw na tali, **parehong nunal**; laging hawak ang **kahoy na laruang truck** | Mahiyain, umaasa |
| **LORNA** (38) | Itim na damit, mahabang tuwid na buhok, may bitbit na bag | Hiya + lungkot, laging nakayuko |
| **TATAY RAMON** (60) | **Puting sando, DRIVER cap**, bigote, nunal, towel sa balikat. Batang bersyon sa sepia | Masayahin; sa ghost, malungkot na ngiti |
| **NANAY CORA** (58) | **Itim na lace**, grey na kulot, salamin, rosaryo. Bahay: maroon floral | Matigas sa labas, wasak sa loob |
| **PAOLO** (27) | Itim na polo, spiky na buhok | Galit, nakakuyom ang kamao |
| **KIM** (19) | Puting blusa, bob na may clip | Umiiyak, nakadikit sa phone |
| **TITA / mga kapitbahay** | Pink floral, kulot, hikaw, pamaypay | Tsismosa (gossip eyes) |
| **Batang MARA** (8, sepia) | Yellow gingham na bestida | Masaya, tumatakbo |

## 🌍 Mga set

| Set | Detalye |
|---|---|
| **Burol sa kalye (gabi)** | Tolda na may string bulbs, tarp "RAMON 'MON' REYES 1966–2026", kabaong na may salamin, flower stands, kandila, monobloc (depth-sorted), card table, coffee urn, asong natutulog, poste at kable, bilog na buwan |
| **Burol, reverse angle** | Bakal na gate (bukas/sarado), tricycle, street lamp, mga likod ng ulo sa foreground |
| **Kalye (gabi)** | ALING NENA STORE / SARADO, poste na may cone ng liwanag, tricycle, mga gusali na may ilaw |
| **Highway / cab ng truck** | RDS TRUCKING "GOD BLESS OUR TRIP"; cab: visor na may **dalawang litrato ng batang babae**, rosaryo, Sto. Niño, "BASTA DRIVER, SWEET LOVER" |
| **Bakuran (sepia)** | Puno ng mangga, sampayan, truck, bahay na kahoy |
| **Opisina / Ospital** | Fluorescent; EMERGENCY ROOM sign, counter, plastic na PATIENT BELONGINGS |
| **Sala ng mga Reyes** | Dilaw na bombilya, family photo, litrato ni Tatay at Mara, wall clock, kurtina, bintana sa gabi, mesa |
| **Kwarto ni Tatay** | Kama, calendar na may "B" na marka (biyahe), DRIVER cap sa pako |
| **Sari-sari store (umaga)** | "BAWAL ANG UTANG / BUKAS PWEDE", sachet, bangko |
| **Paupahan sa terminal** | Mga bus BICOL / NAGA / DAET, ROOM FOR RENT, pinto 1–4 |
| **Kwarto ni Ella** | Drawings "PAPA KO, DRIVER", medals, shelf ng laruang truck, ref na may cake "HAPPY 9th BIRTHDAY ELLA" |
| **Sementeryo** | Apartment-type na nitso na may bukas na slot, puting tolda, SEMENTERYO arch, gate |

## 🎞️ 2D animation notes
- **Cut-out puppets:** ulo, katawan, braso at binti ay hiwalay na layer; pose "snaps" na naka-hold 3–6 frames (parang Ninang). Kumukurap tuwing 2–4 s.
- **Animate on 2s** para sa lakad at kilos; **on 1s** lang para sa camera moves at mabilis na reaksyon.
- **Parallax:** 3–5 na layer bawat set (langit 0.1 · gusali 0.4 · gitna 1.0 · foreground 1.3–1.5).
- **Ekspresyon:** shock ticks, sweat drop, anger vein, luha (tear1 / cry / sob), gossip eyes. Bago ang malaking reaksyon, **anticipation** na 2 frames.
- **Sepia flashback:** sepia filter + film grain + vignette; papasok at lalabas sa 12-frame dissolve.
- **Ghost ni Tatay:** sepia at 40% opacity, naglalakad o nakangiti sa likod ni Mara (11b, 16b).
- **Hero prop:** ang **kahoy na laruang truck** (4b → 1b → 18b → 21a → 22a). Ito ang pinakamaliwanag na bagay sa bawat frame.
- **Walang captions:** walang text sa screen maliban sa props (tarp, sign, phone UI).

---
"""

FOOTER = """
---

## 🔊 Audio at musika
- **Theme:** solo piano (minor) na may cello. Unang lumabas sa 2a; buong melody sa 16b; mainit na major resolve sa 22a.
- **Katahimikan:** 1:31–1:42 (9a–9b) walang musika, kuliglig lang. Ito ang pinakamalakas na sandali.
- **Mahahalagang SFX:** kalansing ng gate (1b), basag na tasa (1c), ring + vibrate (5a), tinnitus (5b), kalansing ng rosaryo (9a), tumbang monobloc (10a), notification pops (13b), unlock click (15a), barker ng bus (17a).
- **Mga boses:** Narrator (babae, mahinahon, third person) + TATAY, LORNA, ELLA, NANAY, PAOLO, KAPITBAHAY. Tingnan ang narration script.

## ✅ Crew check
- [x] Hook sa unang 13 s: misteryosong bisita + "kamukhang-kamukha ni Mara"
- [x] Bawat shot may galaw ng camera (maliban sa sadyang static na 9b)
- [x] Plant at payoff: visor photos (3b) → passcode (15a) → call log (15b) → draft (16a); kahoy na truck (4b → 22a)
- [x] Bawat panig may dahilan: Paolo (galit), Nanay (lihim), Lorna (hiya), Ella (inosente)
- [x] Mainit vs malamig: burol asul, flashback sepia, Ella kahel, dulo golden hour
- [x] Walang captions
- [x] Ang dulo ay aral: hindi kasalanan ng anak ang kasalanan ng magulang; ang tunay na tapang ay ang pagtanggap
"""

def md():
    out = [HEADER]
    cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]
            out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **FLASHBACK (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_pangalawa/2d/out/{s['id']}.png)\n")
        out.append(f"- **Shot:** {s['shot']}")
        out.append(f"- 🎥 {s['cam']}")
        out.append(f"- 💡 {s['light']}")
        out.append(f"- 🎬 {s['act']}")
        out.append(f"- 🧰 {s['props']}")
        out.append(f"- ✨ {s['fx']}")
        out.append(f"- 🎙️ {s['vo']}")
        out.append(f"- 🔊 {s['sfx']}")
        out.append(f"- ➡️ {s['trans']}\n")
        out.append("| Frame | Oras | Larawan / Aksyon |\n|---|---|---|")
        for t, a in s["frames"]:
            out.append(f"| F{fr(t)} | {tc(t)} | {a} |")
        out.append("")
    out.append(FOOTER)
    return "\n".join(out)

def strip(x):
    return x.replace("**", "")

def html():
    meta = [dict(id=s["id"], time=f"{tc(s['t0'])}–{tc(s['t1'])}", title=strip(s["shot"]), cam=strip(s["cam"]),
                 vo=strip(s["vo"]), fb=bool(s.get("fb"))) for s in S]
    pages = ["Hook · Ang pamilya Reyes", "Flashback · Ang tawag · Ang pagdating", "Ang pagdating · Komprontasyon · Bulungan",
             "Ang phone ni Tatay · Ang kabilang bahay", "Ang lihim ni Nanay · Ang libing · Ang aral"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Ang Pangalawang Pamilya 🚚</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · 4:00 · walang captions · ${META.length} shots</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">FLASHBACK</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1e-6
    for a, b in zip(S, S[1:]):
        assert a["t1"] == b["t0"], (a["id"], b["id"])
    open(os.path.join(SB, "ang-pangalawang-pamilya.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
