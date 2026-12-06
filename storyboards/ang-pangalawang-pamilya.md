# Ang Pangalawang Pamilya 🚚 (Storyboard, 4:00)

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


## SEQUENCE 1 · HOOK · ANG BISITA SA BUROL (0:00–0:13)

### 1a · 0:00.0–0:05.0 (F1–F150)

![1a](images_pangalawa/2d/out/1a.png)

- **Shot:** WS → MS · Labas ng burol sa kalye, gabi
- 🎥 Mabagal na **crane down** mula sa buwan (parallax: buwan 0.1, gusali 0.4, tolda 1.0); humihinto sa MS ng mga nakikiramay
- 💡 Malalim na asul na gabi + bilog na buwan na may halo; mainit na dilaw na string bulbs sa ilalim ng tolda (additive glow)
- 🎬 Mga nakikiramay sa monobloc, nagkakape, may nagbaraha. Si Mara (puting blusa, itim na laso) nakatayo malapit sa kabaong, hawak ang tasa
- 🧰 Tarp "RAMON 'MON' REYES 1966–2026", kabaong na may salamin, flower stands, kandila, card table, coffee urn, asong natutulog
- ✨ Usok ng kape (2-frame loop), kumikislap na bulbs, mahinang dust motes
- 🎙️ "Ikatlong gabi ng burol ni Tatay Ramon."
- 🔊 Kuliglig, mahinang tawanan sa baraha, tunog ng kutsarita sa tasa
- ➡️ **Hard cut** sa reverse angle (sa "Alas-onse")

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1 | 0:00.0 | Buwan lang + wires ng poste; dahan-dahang bumababa |
| F46 | 0:01.5 | Lumilitaw ang tarp at string bulbs |
| F91 | 0:03.0 | Kita ang mga monobloc, card table, kabaong |
| F130 | 0:04.3 | Hold: MS, si Mara sa tabi ng kabaong, tumitingin sa relo |

### 1b · 0:05.0–0:09.0 (F151–F270)

![1b](images_pangalawa/2d/out/1b.png)

- **Shot:** Reverse MS · Mula sa loob ng tolda papunta sa gate
- 🎥 Over-the-shoulder ng mga nakikiramay (mga ulo sa foreground, parallax 1.3); **slow push-in** sa gate
- 💡 Street lamp sa labas: matigas na dilaw na cone; ang dalawang dumating ay naka-silhouette muna
- 🎬 Bumukas ang bakal na gate. Pumasok si Lorna (itim, mahabang buhok, may bitbit na bag) hawak ang kamay ni Ella (puting bestida, may yellow na pony tie)
- 🧰 Bakal na gate, tricycle na naka-park, ilaw ng poste, mga likod ng ulo
- ✨ Isang "?" sa ulo ng dalawang nakikiramay (pop sa 2 frames)
- 🎙️ "Alas-onse na nang may dumating na babaeng walang nakakakilala…"
- 🔊 **Kalansing ng bakal na gate** (malakas), tumigil ang baraha
- ➡️ **Whip cut** sa split screen

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F151 | 0:05.0 | Gate, sarado; dalawang anino sa labas |
| F187 | 0:06.2 | Kalansing: bumukas ang gate |
| F223 | 0:07.4 | Pumasok si Lorna at Ella; lumingon ang mga ulo sa foreground |
| F256 | 0:08.5 | Hold: si Ella, hawak ang kahoy na laruang truck |

### 1c · 0:09.0–0:13.0 (F271–F390)

![1c](images_pangalawa/2d/out/1c.png)

- **Shot:** Vertical split · Itaas: Mara MCU · Ibaba: Ella CU
- 🎥 Parehong **snap zoom** (3 frames) papasok; mirror composition: magkaharap ang dalawang mukha
- 💡 Itaas: dilaw na bulb sa gilid. Ibaba: puting street lamp. Pareho ang posisyon ng nunal (kanang pisngi) na naka-highlight
- 🎬 Nabitawan ni Mara ang tasa (natapon ang kape, held pose 4 frames). Si Ella, inosenteng nakatingin. Pareho ang nunal, pareho ang pony
- 🧰 Tasa na nahuhulog, kape na tumatalsik, laruang truck
- ✨ Shock ticks sa ulo ni Mara, maliit na **circle wipe** na naka-highlight sa dalawang nunal
- 🎙️ "…kasama ang isang batang babae. At ang mukha ng bata… kamukhang-kamukha ni Mara."
- 🔊 Basag ng tasa sa semento; **music sting** (cello low note)
- ➡️ **Flash to white (4 frames)** → title card "ANG PANGALAWANG PAMILYA" sa 12.4 s, tapos dissolve

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F271 | 0:09.0 | Split: magkaharap ang dalawa |
| F301 | 0:10.0 | Mara: nanlaki ang mata, bumagsak ang tasa |
| F337 | 0:11.2 | Snap zoom sa dalawang nunal (circle highlight) |
| F373 | 0:12.4 | Title card, 0.6 s |


## SEQUENCE 2 · ANG PAMILYA REYES (0:13–0:48)

### 2a · 0:13.0–0:19.0 (F391–F570)

![2a](images_pangalawa/2d/out/2a.png)

- **Shot:** MS · Mara sa harap ng kabaong (ilang oras bago dumating si Lorna)
- 🎥 Slow **truck right** (lateral) sa likod ng flower stands; foreground flowers dumadaan (parallax 1.4)
- 💡 Kandila: mainit na orange sa mukha; asul na gabi sa likod
- 🎬 Si Mara, inaayos ang laso sa litrato ni Tatay; pagod na half-lidded; kinakausap ang kapitbahay nang magalang
- 🧰 Oval na litrato ni Tatay na naka-DRIVER cap, kandila, abuloy box, listahan ng nag-abuloy
- ✨ Liwanag ng kandila na kumikislap (2-frame boil)
- 🎙️ "Si Mara. Trenta'y dos. Panganay sa tatlong magkakapatid."
- 🔊 Mahinang piano motif (simula ng theme)
- ➡️ **Pan** sa kanan, tuloy-tuloy sa 2b

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F391 | 0:13.0 | Flowers sa foreground, si Mara sa likod |
| F451 | 0:15.0 | Inayos ang laso ng litrato |
| F511 | 0:17.0 | Lumingon, maliit na tango sa bisita |

### 2b · 0:19.0–0:23.0 (F571–F690)

![2b](images_pangalawa/2d/out/2b.png)

- **Shot:** WS · Ang pamilya sa iisang linya ng monobloc
- 🎥 Tuloy ang **truck right**; **mini-freeze** (6 frames) sa bawat karakter habang binabanggit
- 💡 Pareho sa 2a; si Nanay naka-highlight ng mas mainit na bulb
- 🎬 Paolo (27, itim, spiky) nakakuyom ang kamao; Kim (19, puting blusa, bob) nag-cellphone na namumugto ang mata; Nanay Cora (itim na lace, glasses, rosaryo) nakatulala
- 🧰 Rosaryo, panyo, tasa ng kape, phone ni Kim
- ✨ Eyebags (dalawang grey arc) kay Nanay; mahinang "z" na hindi lumalabas: gising siya
- 🎙️ "Si Paolo, bente-siyete. Si Kim, disinuwebe. At si Nanay Cora, tatlong araw nang hindi natutulog."
- 🔊 Tik-tak ng relo
- ➡️ **Match cut**: ang ilaw ng bulb → headlight ng truck

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F571 | 0:19.0 | Paolo, freeze |
| F607 | 0:20.2 | Kim, freeze |
| F643 | 0:21.4 | Nanay, freeze + dahan-dahang kumurap |

### 3a · 0:23.0–0:29.0 (F691–F870)

![3a](images_pangalawa/2d/out/3a.png)

- **Shot:** EWS · Truck sa highway, gabi (alaala)
- 🎥 **Side-scroll tracking** kasabay ng truck (bundok 0.2, puno 0.6, poste 1.0); ang camera ay 5% mas mabilis kaysa truck kaya unti-unting naiiwan
- 💡 Headlights: dalawang puting cone; ilaw sa cab na dilaw; mga bituin
- 🎬 Ang trak na "RDS TRUCKING / GOD BLESS OUR TRIP"; si Tatay kumakaway sa bintana sa isang dumaang bus
- 🧰 Truck, km marker, palm trees, poste at kable
- ✨ Speed lines sa kalsada, alikabok sa likod ng gulong
- 🎙️ "Si Tatay Ramon, truck driver. Tatlumpung taon sa kalsada."
- 🔊 Ugong ng diesel, busina (dalawang beses, masaya)
- ➡️ **Push-in** sa bintana ng cab → 3b

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F691 | 0:23.0 | Bundok at buwan |
| F736 | 0:24.5 | Pumasok ang truck mula kaliwa |
| F796 | 0:26.5 | Kaway sa bus |
| F850 | 0:28.3 | Push sa bintana |

### 3b · 0:29.0–0:34.0 (F871–F1020)

![3b](images_pangalawa/2d/out/3b.png)

- **Shot:** MCU · Si Tatay sa loob ng cab
- 🎥 Static na may **2% breathing push**; dashboard at manibela sa foreground (fg layer)
- 💡 Dashboard na mainit; asul na gabi sa windshield; maliit na bulb ng Sto. Niño
- 🎬 Nakangiti si Tatay, naka-DRIVER cap at towel sa balikat; sumulyap sa visor kung saan may **dalawang litrato ng batang babae**
- 🧰 Visor photos (kid Mara at Ella: **pareho ng ayos, pareho ng nunal**), rosaryo sa salamin, sticker "BASTA DRIVER, SWEET LOVER", Sto. Niño
- ✨ Rosaryo na umuugoy (4-frame loop)
- 🎙️ "Biyaheng Maynila–Bicol. Tatlong araw bago makauwi… minsan apat."
- 🔊 Radyo: lumang OPM, mahina
- ➡️ **Dissolve sa sepia** (12 frames)

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F871 | 0:29.0 | Tatay, nakangiti sa kalsada |
| F931 | 0:31.0 | Sulyap sa visor: dalawang litrato (plant: hindi pa ito napapansin ng manonood) |
| F991 | 0:33.0 | Balik ang tingin sa kalsada, buntong-hininga |

### 4a · 0:34.0–0:40.0 (F1021–F1200) · **FLASHBACK (sepia)**

![4a](images_pangalawa/2d/out/4a.png)

- **Shot:** WS · FLASHBACK: pag-uwi ni Tatay, bakuran (sepia)
- 🎥 **Follow pan** kay batang Mara na tumatakbo; camera sa taas ng bata
- 💡 Sepia na hapon, mababang araw; film grain + vignette
- 🎬 Batang Mara (yellow gingham) tumatakbo palapit; batang Tatay may bilao ng pasalubong; si Lola kumakaway sa pinto
- 🧰 Bilao ng pili at pinangat, truck na naka-park, puno ng mangga, sampayan
- ✨ Film grain, dust na may araw, tumatalbog na pigtails (overlap animation)
- 🎙️ "Pag-uwi niya, laging may pasalubong. Pili. Pinangat."
- 🔊 Tilaok, tawanan ng bata, preno ng truck
- ➡️ **Cut** sa 4b

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1021 | 0:34.0 | Truck sa bakuran |
| F1066 | 0:35.5 | Batang Mara, takbo + kaway ng dalawang kamay |
| F1126 | 0:37.5 | Itinaas ni Tatay ang bilao |
| F1171 | 0:39.0 | Yakap (hold 6 frames) |

### 4b · 0:40.0–0:48.0 (F1201–F1440) · **FLASHBACK (sepia)**

![4b](images_pangalawa/2d/out/4b.png)

- **Shot:** MS → CU · FLASHBACK: ang kahoy na truck
- 🎥 **Slow push-in** mula MS hanggang CU sa laruang truck sa kamay ni batang Mara
- 💡 Sepia; golden rim light sa gilid ng mga ulo
- 🎬 Nakaupo si Tatay sa bangko, inukit ang **kahoy na laruang truck**, ibinigay, tinapik ang ulo ni Mara
- 🧰 Kahoy na laruang truck (hero prop: kulay kahoy, may pulang ilaw sa harap), kutsilyo, kusot ng kahoy
- ✨ Kusot ng kahoy na nahuhulog, sparkle sa laruan (2 frames)
- 🎙️ TATAY: "Ikaw ang panganay ko. Ikaw ang matapang."
- 🔊 Ukit ng kahoy, mahinang tawa ni Tatay
- ➡️ **Dissolve** pabalik sa kulay; **J-cut** ng ring tone

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1201 | 0:40.0 | Inukit ang truck |
| F1276 | 0:42.5 | Ibinigay kay Mara |
| F1336 | 0:44.5 | Tapik sa ulo (pat pose) |
| F1396 | 0:46.5 | CU: truck sa maliit na kamay |


## SEQUENCE 3 · ANG TAWAG (0:48–1:06)

### 5a · 0:48.0–0:53.0 (F1441–F1590)

![5a](images_pangalawa/2d/out/5a.png)

- **Shot:** MS · Opisina ni Mara, umaga (5 araw bago ang burol)
- 🎥 Static + **snap zoom** sa phone kapag tumunog
- 💡 Malamig na fluorescent; puting monitor glow
- 🎬 Si Mara (teal blazer, lanyard) nagta-type; tumunog ang phone: "PROVINCIAL HOSPITAL". Sinagot
- 🧰 Laptop, sticky notes, kape sa mug "#1 ATE", katrabaho sa likod
- ✨ Phone UI: incoming call na nag-vibrate (shake 2 px)
- 🎙️ "Isang Martes ng umaga, may tumawag mula sa ospital."
- 🔊 Keyboard, **ring tone + vibrate**
- ➡️ **Cut** sa 5b

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1441 | 0:48.0 | Type, type |
| F1486 | 0:49.5 | Phone: PROVINCIAL HOSPITAL |
| F1531 | 0:51.0 | Sinagot; ngumiti pa |

### 5b · 0:53.0–0:59.0 (F1591–F1770)

![5b](images_pangalawa/2d/out/5b.png)

- **Shot:** CU · Reaksyon ni Mara
- 🎥 **Slow push-in** (dolly zoom feel: background bahagyang lumalaki)
- 💡 Nawawala ang kulay ng opisina (desaturate 40% sa loob ng 2 s)
- 🎬 Unti-unting nawawala ang ngiti → stunned; nabitawan ang ballpen
- 🧰 Ballpen, phone sa tainga
- ✨ Sweat drop; tumahimik ang paligid (blur ng background)
- 🎙️ "Atake sa puso. Sa terminal ng bus sa Daet. Hindi na umabot."
- 🔊 Muffled na ingay ng opisina, **tinnitus ring**
- ➡️ **Smash cut** sa ospital

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1591 | 0:53.0 | Ngiti pa |
| F1651 | 0:55.0 | Nawawala ang ngiti |
| F1711 | 0:57.0 | Stunned; bumagsak ang ballpen |

### 6a · 0:59.0–1:06.0 (F1771–F1980)

![6a](images_pangalawa/2d/out/6a.png)

- **Shot:** MS · Ospital, gabi · Plastic ng gamit ni Tatay
- 🎥 Static; **inset circle** (comic) bumubukas sa 62 s: CU ng basag na phone
- 💡 Malamig na puti mula sa EMERGENCY ROOM sign, flickering na tubo
- 🎬 Inabot ng nurse ang plastic na "PATIENT BELONGINGS". Laman: wallet, susi ng truck, **phone na basag ang screen**
- 🧰 Plastic bag, susi na may keychain na maliit na truck, basag na phone
- ✨ Inset circle na may comic border; crack na kumikislap
- 🎙️ "Ang naiwan niya: isang wallet, ang susi ng truck… at isang phone na may basag na screen."
- 🔊 Beep ng monitor sa malayo, plastic crinkle
- ➡️ **Fade to black** (8 frames)

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1771 | 0:59.0 | Nurse at Mara sa counter |
| F1831 | 1:01.0 | Inabot ang plastic |
| F1876 | 1:02.5 | Inset: wallet + susi |
| F1936 | 1:04.5 | Inset: basag na phone (hold) |


## SEQUENCE 4 · ANG PAGDATING (1:06–1:42)

### 7a · 1:06.0–1:12.0 (F1981–F2160)

![7a](images_pangalawa/2d/out/7a.png)

- **Shot:** WS · Burol, ikatlong gabi (balik sa present)
- 🎥 **Crane down** mula sa tarp; parallax ng string bulbs
- 💡 Pareho sa 1a
- 🎬 Mga kapitbahay nagkukwentuhan; si Tita (pink floral, pamaypay) nakikiusyoso; mga bata naglalaro
- 🧰 Pareho sa 1a + mas maraming tao, biskwit sa bilao
- ✨ Usok ng kape
- 🎙️ "Ikatlong gabi. Puno ang burol. Kapitbahay, katrabaho, mga kapwa driver."
- 🔊 Ambience ng burol
- ➡️ **Cut** sa gate

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F1981 | 1:06.0 | Tarp |
| F2041 | 1:08.0 | Bumababa sa mga tao |
| F2116 | 1:10.5 | Si Tita, nagpapaypay |

### 7b · 1:12.0–1:17.0 (F2161–F2310)

![7b](images_pangalawa/2d/out/7b.png)

- **Shot:** MS · Ang gate, POV ng mga nakaupo
- 🎥 **Push-in** sa pagitan ng dalawang ulo sa foreground
- 💡 Street lamp sa likod nila: rim light
- 🎬 Nakatayo sa bukas na gate si Lorna at Ella. Huminga nang malalim si Lorna bago pumasok
- 🧰 Gate, mga ulo sa fg, laruang truck sa kamay ni Ella
- ✨ Tumahimik: unti-unting nawawala ang ambience
- 🎙️ "Hanggang bumukas ang gate."
- 🔊 Gate creak, kuliglig lang
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F2161 | 1:12.0 | Dalawa sa gate |
| F2221 | 1:14.0 | Hinga ni Lorna |
| F2281 | 1:16.0 | Unang hakbang |

### 8a · 1:17.0–1:24.0 (F2311–F2520)

![8a](images_pangalawa/2d/out/8a.png)

- **Shot:** WS · Lakad sa gitna ng mga monobloc
- 🎥 **Tracking dolly** paatras sa harap nina Lorna at Ella; mga ulo lumilingon isa-isa (cascade 3-frame offset)
- 💡 Bulbs sa taas; anino ng dalawa humahaba sa sahig
- 🎬 Naglalakad ang mag-ina; lahat ng ulo sumusunod; may nagbulungan
- 🧰 Hilera ng monobloc, bisita na may tasa
- ✨ Mga "?" at "!" sa ilang ulo
- 🎙️ "Tahimik silang naglakad papunta sa kabaong. Isa-isang lumingon ang lahat."
- 🔊 Yabag ng tsinelas, langitngit ng monobloc
- ➡️ **Cut** sa kabaong

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F2311 | 1:17.0 | Simula ng lakad |
| F2386 | 1:19.5 | Ulo, lingon, lingon, lingon |
| F2461 | 1:22.0 | Malapit na sa kabaong |

### 8b · 1:24.0–1:31.0 (F2521–F2730)

![8b](images_pangalawa/2d/out/8b.png)

- **Shot:** MCU · Sa harap ng kabaong
- 🎥 Low angle mula sa gilid ng kabaong; **slow push** sa kamay ni Ella
- 💡 Kandila sa magkabilang gilid; reflection sa salamin ng kabaong
- 🎬 Lumuhod si Lorna, umiiyak nang tahimik. Idinikit ni Ella ang palad sa salamin
- 🧰 Kabaong na may salamin, kandila, flowers
- ✨ Isang luha (tear1), hamog sa salamin sa ilalim ng palad
- 🎙️ ELLA (bulong): "Papa…"
- 🔊 Isang note ng piano, tapos katahimikan
- ➡️ **Hard cut** sa rosaryo

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F2521 | 1:24.0 | Luhod si Lorna |
| F2581 | 1:26.0 | Palad ni Ella sa salamin |
| F2656 | 1:28.5 | "Papa…" |
| F2701 | 1:30.0 | Hold |

### 9a · 1:31.0–1:37.0 (F2731–F2910)

![9a](images_pangalawa/2d/out/9a.png)

- **Shot:** MCU · Nanay at Mara, reaksyon
- 🎥 **Snap zoom** kay Nanay; tapos **tilt down** sa nahuhulog na rosaryo
- 💡 Matigas na side light
- 🎬 Nabitawan ni Nanay ang rosaryo. Si Mara, bukas ang bibig. Si Tita, napahinto ang pamaypay
- 🧰 Rosaryo (hero), pamaypay
- ✨ Shock ticks, rosaryo bumabagsak (smear frame)
- 🎙️ (walang VO)
- 🔊 **Kalansing ng rosaryo sa sahig** (pinalakas)
- ➡️ **Cut** sa wide

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F2731 | 1:31.0 | Nanay, stunned |
| F2791 | 1:33.0 | Rosaryo nahulog |
| F2851 | 1:35.0 | Tilt down: rosaryo sa sahig |

### 9b · 1:37.0–1:42.0 (F2911–F3060)

![9b](images_pangalawa/2d/out/9b.png)

- **Shot:** WS · Ang buong burol, nakatigil
- 🎥 **Static lock-off** (ang tanging static na shot: sinasadya para sa bigat)
- 💡 Pareho; isang bulb kumikislap
- 🎬 Lahat nakatingin; walang gumagalaw. Tanging ang usok ng kape at ang bulb
- 🧰 Lahat ng props ng burol
- ✨ Kumikislap na bulb
- 🎙️ "Walang nagsalita."
- 🔊 Kuliglig lang, isang ubo sa malayo
- ➡️ **Cut on action**: tumayo si Paolo

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F2911 | 1:37.0 | Tahimik |
| F2986 | 1:39.5 | Kumislap ang bulb |
| F3046 | 1:41.5 | Galaw ng upuan ni Paolo |


## SEQUENCE 5 · ANG KOMPRONTASYON (1:42–2:09)

### 10a · 1:42.0–1:47.0 (F3061–F3210)

![10a](images_pangalawa/2d/out/10a.png)

- **Shot:** MS · Paolo, sumisigaw
- 🎥 **Snap push** + 3-frame camera shake
- 💡 Bulb sa itaas: matigas na anino sa mata
- 🎬 Tumayo si Paolo, itinuro sila (pointAngry), anger vein
- 🧰 Natumbang monobloc
- ✨ Anger vein, speed lines sa daliri
- 🎙️ PAOLO: "Sino kayo?! Anong 'Papa'?!"
- 🔊 Tumbang monobloc
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3061 | 1:42.0 | Tayo |
| F3106 | 1:43.5 | Turo |
| F3166 | 1:45.5 | Sigaw: shake |

### 10b · 1:47.0–1:52.0 (F3211–F3360)

![10b](images_pangalawa/2d/out/10b.png)

- **Shot:** MS · Hinila ni Mara si Lorna palabas
- 🎥 **Follow pan** pakanan; mga bisita sa fg
- 💡 Mula sa dilaw ng tolda papunta sa asul ng kalye
- 🎬 Hinawakan ni Mara ang braso ni Lorna (pull pose), mabilis na lakad palabas; si Ella sumunod, hawak ang truck
- 🧰 Gate, tricycle
- ✨ Sweat drop kay Mara
- 🎙️ "Bago pa lumala, hinila ni Mara ang babae palabas."
- 🔊 Yabag, bulungan
- ➡️ **Cut** sa ilalim ng poste

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3211 | 1:47.0 | Hawak sa braso |
| F3271 | 1:49.0 | Lakad |
| F3331 | 1:51.0 | Labas ng gate |

### 11a · 1:52.0–1:59.0 (F3361–F3570)

![11a](images_pangalawa/2d/out/11a.png)

- **Shot:** 2-shot · Sa ilalim ng street lamp
- 🎥 Slow **arc** 15° sa paligid ng dalawa
- 💡 Isang matigas na dilaw na cone ng poste; lahat ng iba, asul at madilim
- 🎬 Si Lorna, nanginginig ang boses, nakatingin kay Ella sa likod niya
- 🧰 Poste, saradong tindahan (ALING NENA STORE / SARADO), tricycle
- ✨ Gamu-gamo sa ilaw (loop)
- 🎙️ LORNA: "Ako si Lorna. Siya si Ella. Siyam na taon na siya."
- 🔊 Ugong ng poste, aso sa malayo
- ➡️ **Cut** sa CU ni Mara

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3361 | 1:52.0 | Harapan |
| F3436 | 1:54.5 | "Ako si Lorna." |
| F3496 | 1:56.5 | "Siyam na taon na siya." |

### 11b · 1:59.0–2:04.0 (F3571–F3720)

![11b](images_pangalawa/2d/out/11b.png)

- **Shot:** CU · Mara, nagbibilang ng taon
- 🎥 **Slow push**; sa likod niya, **ghost** ni Tatay na naglalakad palayo (sepia, 40% opacity)
- 💡 Poste sa itaas; lumalamig ang kulay
- 🎬 Si Mara, stunned, unti-unting naiintindihan
- 🧰 —
- ✨ Ghost overlay, mga eksenang "biyahe" sa isip
- 🎙️ "Siyam na taon. Siyam na taong 'biyahe'."
- 🔊 Ugong ng truck na palayo (echo)
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3571 | 1:59.0 | CU Mara |
| F3631 | 2:01.0 | Ghost ni Tatay lumilitaw |
| F3691 | 2:03.0 | Ghost lumalayo |

### 12a · 2:04.0–2:09.0 (F3721–F3870)

![12a](images_pangalawa/2d/out/12a.png)

- **Shot:** WS · Si Nanay sa gate
- 🎥 Low angle mula sa kalye; Nanay sa gitna ng bukas na gate (frame within frame)
- 💡 Backlit ng tolda: si Nanay halos silhouette, kumikinang ang salamin
- 🎬 Si Nanay, firm, nakaturo palabas; si Lorna yumuko; si Ella umiiyak
- 🧰 Gate, ilaw ng tolda
- ✨ Luha kay Ella
- 🎙️ NANAY: "Umalis na kayo. At huwag na kayong babalik."
- 🔊 Gate na isinara
- ➡️ **Dip to black** (6 frames)

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3721 | 2:04.0 | Nanay sa gate |
| F3781 | 2:06.0 | Turo palabas |
| F3841 | 2:08.0 | Sara ng gate |


## SEQUENCE 6 · ANG BULUNGAN (2:09–2:31)

### 13a · 2:09.0–2:16.0 (F3871–F4080)

![13a](images_pangalawa/2d/out/13a.png)

- **Shot:** WS · Sari-sari store, kinaumagahan
- 🎥 **Truck left** sa harap ng tindahan; bawat tsismosa may maliit na push
- 💡 Maliwanag na umaga, maaliwalas na asul na langit
- 🎬 Tatlong kapitbahay sa bangko, bulungan (gossip expression), tasa ng kape
- 🧰 ALING NENA SARI-SARI, sachet na nakasabit, "BAWAL ANG UTANG / BUKAS PWEDE", softdrinks
- ✨ Speech bubble na walang text (puro "…") sa itaas ng ulo
- 🎙️ KAPITBAHAY: "Kabit pala." · "Kawawa si Cora." · "Ang kapal ng mukha…"
- 🔊 Tilaok, tricycle na dumadaan, tawanan
- ➡️ **Swipe** papuntang phone

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F3871 | 2:09.0 | Bangko |
| F3931 | 2:11.0 | "Kabit pala." |
| F3991 | 2:13.0 | "Kawawa si Cora." |
| F4051 | 2:15.0 | "Ang kapal ng mukha…" |

### 13b · 2:16.0–2:23.0 (F4081–F4290)

![13b](images_pangalawa/2d/out/13b.png)

- **Shot:** Insert · Group chat "PAMILYA REYES 🏠"
- 🎥 **Scroll** pataas ng chat; bawat bubble may pop
- 💡 Phone glow sa madilim na background (bokeh)
- 🎬 Paolo: "Wag nating papasukin sa libing." · Kim: "Ate, ano gagawin natin?" · Seen by Nanay
- 🧰 Phone UI
- ✨ Bubble pop, typing dots
- 🎙️ "Sa group chat ng pamilya, iisa ang tanong."
- 🔊 Notification pops
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F4081 | 2:16.0 | Chat |
| F4141 | 2:18.0 | Paolo |
| F4201 | 2:20.0 | Kim |
| F4261 | 2:22.0 | Typing… |

### 14a · 2:23.0–2:31.0 (F4291–F4530)

![14a](images_pangalawa/2d/out/14a.png)

- **Shot:** WS · Sala, lahat nakatingin kay Mara
- 🎥 **Slow push** mula sa likod ni Mara papunta sa kanya mismo (ang pamilya ay nakapalibot)
- 💡 Dilaw na bombilya; asul na gabi sa bintana
- 🎬 Nakaupo si Nanay at Kim; nakatayo si Tita at Paolo; lahat nakatingin kay Mara
- 🧰 Litrato ni Tatay at Mara (DRIVER cap), family photo, plastic ng PATIENT BELONGINGS sa mesa
- ✨ Worried mouth kay Mara
- 🎙️ "At gaya ng dati, lahat sila tumingin sa panganay."
- 🔊 Tik-tak ng wall clock
- ➡️ **Cut** sa kwarto

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F4291 | 2:23.0 | Lahat |
| F4381 | 2:26.0 | Lumingon kay Mara |
| F4471 | 2:29.0 | Mara, hindi alam ang gagawin |


## SEQUENCE 7 · ANG PHONE NI TATAY (2:31–3:00)

### 15a · 2:31.0–2:37.0 (F4531–F4710)

![15a](images_pangalawa/2d/out/15a.png)

- **Shot:** MS · Kwarto ni Tatay, gabi
- 🎥 **Push-in** sa phone glow
- 💡 Tanging phone glow (cool white) sa mukha ni Mara
- 🎬 Binuksan ni Mara ang basag na phone ni Tatay. Passcode: birthday ni Mara. Bumukas
- 🧰 Kama, calendar na may mga "B" na marka, DRIVER cap sa pako
- ✨ Glow sa mukha
- 🎙️ "Nang gabing iyon, binuksan ni Mara ang phone ni Tatay. Ang passcode… birthday niya."
- 🔊 Click ng unlock
- ➡️ **Snap zoom** sa screen

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F4531 | 2:31.0 | Kwarto |
| F4591 | 2:33.0 | Passcode |
| F4666 | 2:35.5 | Unlock |

### 15b · 2:37.0–2:45.0 (F4711–F4950)

![15b](images_pangalawa/2d/out/15b.png)

- **Shot:** Insert · Call log
- 🎥 **Scroll down** dahan-dahan; highlight sa dalawang hilera
- 💡 Phone UI
- 🎬 "Ella 💛 · 11:42 PM · 14 min" (gabi ng atake). Sa ilalim: "Panganay ko · Hindi sinagot ×2"
- 🧰 Call log UI
- ✨ Highlight bar
- 🎙️ "Ang huling tawag niya… kay Ella. Labing-apat na minuto. Bago noon, dalawang beses niyang tinawagan si Mara. Hindi niya sinagot."
- 🔊 Isang mabigat na piano chord
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F4711 | 2:37.0 | Log |
| F4786 | 2:39.5 | Ella 💛 highlight |
| F4861 | 2:42.0 | Panganay ko ×2 |

### 16a · 2:45.0–2:52.0 (F4951–F5160)

![16a](images_pangalawa/2d/out/16a.png)

- **Shot:** Insert · Unsent draft
- 🎥 **Slow push** sa draft
- 💡 Phone UI
- 🎬 Draft kay "Panganay ko 💪", naka-save noong March 2023, hindi naipadala
- 🧰 Notes / message draft UI
- ✨ Cursor na kumikislap
- 🎙️ "At may isang mensaheng hindi niya naipadala."
- 🔊 Tahimik
- ➡️ **Cut** sa Mara

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F4951 | 2:45.0 | Draft list |
| F5041 | 2:48.0 | Binuksan |
| F5116 | 2:50.5 | Cursor blink |

### 16b · 2:52.0–3:00.0 (F5161–F5400)

![16b](images_pangalawa/2d/out/16b.png)

- **Shot:** CU · Mara, binabasa · ghost ni Tatay sa likod
- 🎥 **Very slow push** + bahagyang arc; ghost ni Tatay lumilitaw sa kanan
- 💡 Phone glow; mainit na sepia rim mula sa ghost
- 🎬 Umiiyak si Mara (sob), hawak ang phone sa dibdib
- 🧰 Phone
- ✨ Luha, ghost overlay
- 🎙️ TATAY: "Anak, patawarin mo si Tatay. May kapatid ka. Ikaw ang matapang… ikaw na sana ang bahala sa kanya, kung wala na ako."
- 🔊 Theme sa piano, buong melody
- ➡️ **Dissolve** sa terminal

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F5161 | 2:52.0 | Basa |
| F5251 | 2:55.0 | Ghost |
| F5341 | 2:58.0 | Yakap sa phone |


## SEQUENCE 8 · ANG KABILANG BAHAY (3:00–3:25)

### 17a · 3:00.0–3:05.0 (F5401–F5550)

![17a](images_pangalawa/2d/out/17a.png)

- **Shot:** WS · Paupahan malapit sa terminal ng bus
- 🎥 **Pan** mula sa mga bus (BICOL / NAGA / DAET) papunta sa pinto #3
- 💡 Hapon, mainit
- 🎬 Bumaba si Mara sa tricycle, kumatok sa pinto #3
- 🧰 ROOM FOR RENT, mga bus, tindera ng mani
- ✨ Init ng hapon (heat shimmer)
- 🎙️ "Kinabukasan, pumunta si Mara sa address na nasa phone."
- 🔊 Busina ng bus, barker: "Naga! Naga!"
- ➡️ **Cut** sa loob

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F5401 | 3:00.0 | Bus |
| F5461 | 3:02.0 | Pinto #3 |
| F5521 | 3:04.0 | Katok |

### 17b · 3:05.0–3:11.0 (F5551–F5730)

![17b](images_pangalawa/2d/out/17b.png)

- **Shot:** WS · Kwarto ni Ella
- 🎥 **Lateral pan** sa dingding ng mga drawing
- 💡 Mainit na hapon sa bintana; fridge light
- 🎬 Mga drawing: "PAPA KO, DRIVER", "AKO AT SI PAPA", "I ♥ U PAPA"; medals; litrato ni Tatay at Ella. Sa ref: cake na "HAPPY 9th BIRTHDAY ELLA", hindi nagalaw
- 🧰 Drawings, medals, shelf ng laruang truck, fridge, teddy bear
- ✨ —
- 🎙️ "Sa dingding, puro drawing ng isang truck driver."
- 🔊 Electric fan, ugong ng ref
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F5551 | 3:05.0 | Drawings |
| F5626 | 3:07.5 | Litrato |
| F5686 | 3:09.5 | Cake sa ref |

### 18a · 3:11.0–3:18.0 (F5731–F5940)

![18a](images_pangalawa/2d/out/18a.png)

- **Shot:** CU · Ella
- 🎥 Static + 2% push; eye level ng bata
- 💡 Mainit
- 🎬 Si Ella, umiiyak, hawak ang truck
- 🧰 Laruang truck
- ✨ Luha
- 🎙️ ELLA: "Birthday ko po nung gabing 'yon. Kinantahan pa po ako ni Papa. Sabi niya, uuwi siya kinabukasan."
- 🔊 —
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F5731 | 3:11.0 | Ella |
| F5821 | 3:14.0 | "Kinantahan pa po ako" |
| F5896 | 3:16.5 | "uuwi siya kinabukasan" |

### 18b · 3:18.0–3:25.0 (F5941–F6150)

![18b](images_pangalawa/2d/out/18b.png)

- **Shot:** 2-shot · Dalawang magkaparehong truck
- 🎥 **Push-in** sa dalawang laruang truck na magkatapat
- 💡 Mainit; rim light sa dalawa
- 🎬 Lumuhod si Mara, inilabas ang sarili niyang **lumang kahoy na truck**. Pareho. Ngumiti si Ella
- 🧰 Dalawang kahoy na truck
- ✨ Sparkle sa dalawang truck
- 🎙️ ELLA: "Ikaw po si Ate Mara? Sabi ni Papa, matapang daw po kayo."
- 🔊 Theme, mas mainit
- ➡️ **Cut** sa sala

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F5941 | 3:18.0 | Luhod |
| F6016 | 3:20.5 | Dalawang truck |
| F6091 | 3:23.0 | "Ate Mara?" |


## SEQUENCE 9 · ANG LIHIM NI NANAY (3:25–3:37)

### 19a · 3:25.0–3:31.0 (F6151–F6330)

![19a](images_pangalawa/2d/out/19a.png)

- **Shot:** MS · Sala, gabi: Nanay at ang lumang sobre
- 🎥 **Slow push**
- 💡 Dilaw na bombilya; wall clock 9:40
- 🎬 Nanay sa mesa, may lumang sobre at litratong "Ella, 1 buwan". Si Mara nakatayo, stunned
- 🧰 Sobre, litrato ng sanggol
- ✨ —
- 🎙️ NANAY: "Alam ko. Matagal na."
- 🔊 Tik-tak
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6151 | 3:25.0 | Sobre |
| F6226 | 3:27.5 | Litrato |
| F6286 | 3:29.5 | "Alam ko." |

### 19b · 3:31.0–3:37.0 (F6331–F6510)

![19b](images_pangalawa/2d/out/19b.png)

- **Shot:** CU · Nanay
- 🎥 Static + 3% push
- 💡 Mainit; luha kumikinang
- 🎬 Umiiyak si Nanay; hinawakan ni Mara ang likod niya
- 🧰 Litrato
- ✨ Luha
- 🎙️ NANAY: "Pinili kong manahimik… para buo kayo."
- 🔊 Isang note
- ➡️ **Dissolve** sa sementeryo

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6331 | 3:31.0 | Nanay |
| F6406 | 3:33.5 | Tapik ni Mara |
| F6466 | 3:35.5 | Hold |


## SEQUENCE 10 · ANG LIBING (3:37–3:53)

### 20a · 3:37.0–3:42.0 (F6511–F6660)

![20a](images_pangalawa/2d/out/20a.png)

- **Shot:** EWS · Sementeryo, libing
- 🎥 **Wide establish** na may mabagal na pan pakaliwa papunta sa gate
- 💡 Maliwanag na tanghali; puting tolda
- 🎬 Ang pamilya sa harap ng nitso. Sa gate, malayo: si Lorna at Ella, hindi imbitado
- 🧰 Apartment-type nitso, tolda, payong, flowers, SEMENTERYO arch
- ✨ —
- 🎙️ "Sa libing, nasa gate lang sila. Hindi pumasok."
- 🔊 Hangin, ibon
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6511 | 3:37.0 | Pamilya |
| F6586 | 3:39.5 | Pan |
| F6631 | 3:41.0 | Lorna at Ella sa gate |

### 20b · 3:42.0–3:47.0 (F6661–F6810)

![20b](images_pangalawa/2d/out/20b.png)

- **Shot:** MS · Lumakad si Mara papunta sa gate
- 🎥 **Tracking** kasama ni Mara
- 💡 Tanghali
- 🎬 Lumapit si Mara kay Ella, inabot ang kamay. Si Tita, gulat
- 🧰 Gate, pamaypay
- ✨ Shock ticks kay Tita
- 🎙️ "Pero lumakad si Mara palabas… at hinawakan ang kamay ni Ella."
- 🔊 Yabag
- ➡️ **Cut**

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6661 | 3:42.0 | Lakad |
| F6736 | 3:44.5 | Abot ng kamay |
| F6781 | 3:46.0 | Hawak |

### 21a · 3:47.0–3:53.0 (F6811–F6990)

![21a](images_pangalawa/2d/out/21a.png)

- **Shot:** MS · Sa harap ng kabaong
- 🎥 **Slow push** sa laruang truck sa ibabaw ng kabaong
- 💡 Tanghali; tolda
- 🎬 Inilagay ni Ella ang truck sa kabaong. Tumingin sa ibang direksyon si Nanay, pero hindi pinigilan
- 🧰 Kabaong, truck
- ✨ —
- 🎙️ "Hindi sila tiningnan ni Nanay. Pero hindi rin niya sila pinigilan."
- 🔊 Theme
- ➡️ **Dissolve** sa golden hour

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6811 | 3:47.0 | Lapit |
| F6886 | 3:49.5 | Truck sa kabaong |
| F6946 | 3:51.5 | Nanay, lingon palayo |


## SEQUENCE 11 · ANG ARAL (3:53–4:00)

### 22a · 3:53.0–4:00.0 (F6991–F7200)

![22a](images_pangalawa/2d/out/22a.png)

- **Shot:** WS · Golden hour, magkapatid sa bangko
- 🎥 **Slow pull-back** (dolly out) hanggang makita ang nitso at si Nanay sa malayo
- 💡 Ginintuang hapon, lens flare, dust
- 🎬 Si Mara at Ella sa bangko, magkatabi ang dalawang truck. Si Nanay, malayo, nakatingin
- 🧰 Dalawang truck, bangko, nitso
- ✨ Dust motes, flare
- 🎙️ "Ang kasalanan ng magulang… hindi dapat pasanin ng anak. At minsan, ang tunay na tapang… ay ang pagtanggap."
- 🔊 Theme resolve
- ➡️ **End frame** hold 1 s

| Frame | Oras | Larawan / Aksyon |
|---|---|---|
| F6991 | 3:53.0 | Magkapatid |
| F7081 | 3:56.0 | Pull back |
| F7171 | 3:59.0 | END |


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
