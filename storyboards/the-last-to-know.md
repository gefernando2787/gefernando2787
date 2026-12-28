# THE LAST TO KNOW

**Haba:** 19:47 kasama ang 8 s end screen · **279 shots** · 16:9 at 9:16 · Taglish
Tantiya pa ang mga oras; susunod ito sa totoong boses. **May spoiler ang file na ito.**
Boses: `the-last-to-know_dialogue_part*.txt` (iba-ibang boses) o `the-last-to-know_narration_part*.txt` (iisang boses).
Engine: `images_lastknow/2d/film.js` (shots), `locations.js`, `cards.js`, `action.js` (ang laban), `cast.js`. `AR=169|916 WORKERS=3 node film.cjs <dir> [ids]`, tapos `python3 images_lastknow/build_docs.py <dir>`.

## Ang ideya
Naniniwala si Elias na nakikita niya ang mangyayari, at na may kapangyarihan din ang apat niyang kasama. Nasa recovery center pala sila. Siya na lang ang hindi nakakaalam. Ang vision niya ay hindi hinaharap kundi alaala, at ang mga "powers" ng iba ay laro na sinakyan nila para kumain siya.

## Bakit sila nagpanggap
1. **Sinabi na nila, tatlong beses** (207–209). Kinabukasan, limot na niya at hinahanap na naman niya si Luna. Bawat pagsasabi, unang araw ulit ng pagkawala. Sa pangatlo, siyam na araw siyang hindi kumain.
2. **Hindi sila ang nag-imbento ng powers** (200, 210). Isip ni Elias ang gumawa: ang power niyang makakita bago mangyari ang mismong kulang niya noong gabing iyon. Nang umagang tinawag niya silang team, humingi siya ng kanin. Kaya walang kumontra.
3. **Kailangan din nila ang kuwento** (213, 214). Sakit ang nakikita ng iba sa kanila; lakas ang nakita ni Elias. Nagtago rin sila roon.
4. **May kapalit** (215). Bawat gumaling at umuwi, "nabura" sa paningin niya.
5. **Bakit ngayon** (219, 220). Tatlong araw na siyang walang gamot at gusto na niyang lumabas. Binuksan nila ang pinto, at siya ang naglakad. Ang bilin ng doktor: hintaying siya mismo ang magtanong (064). *"Nasaan ako?"* (178) ang tanong na iyon.

## Ang laban (077–101) at ang totoo (245–257)
Parehong kuha at parehong puwesto ang bawat pares sa `action.js`: `(0)` ang nakita ni Elias, `(1)` ang totoo.

| Ang nakita ni Elias | Ang totoo |
|---|---|
| Napunit ang kisame, lumipat sila sa KABILA (079) | Bagyo at brownout |
| Mga Burador (081) | Mga kumot mula sa labada, nilipad ng hangin (247) |
| Dalawang mata ng WALANG MUKHA (086) | Emergency light. Umilaw nang mawala ang kuryente (248) |
| Magkakapit silang lumaban (094) | Niyakap nila si Elias hanggang tumigil ang ulan (249) |
| Hinugot ni Mira ang puso ng halimaw (096) | Binunot niya ang saksakan (250) |
| Ang batang nailigtas (100) | Unan na nakabalot sa kapa ni Luna (252) |
| "Tin! Kaliwa!" (088, 089) | TOTOO. Bumabagsak ang shelf at si Elias lang ang nakakita (255) |

Dalawang ilaw, bibig na parang makina at 6:06: ang halimaw ay ang gabing hindi niya kayang tingnan. Kaya siya natigilan sa harap nito (093). Ang "Marunong ka lang tumingin" (257) ang naghahanda sa huling linya ng pelikula.

## Ang cast
| Tauhan | Ang akala ni Elias | Ang totoo |
|---|---|---|
| **Mira**, 24 | Invisible | Tahimik lang. Si Elias ang unang nakapansin sa kaniya |
| **Dodong**, 45 | Hindi nasasaktan | Laging "okay lang ako" |
| **Lola Chayong**, 70 | Nakakausap ang patay | Nami-miss ang asawa niyang si Ambo |
| **Tin**, 19 | Nababasa ang isip | Kabisado ang sinasabi ni Elias tuwing umaga |
| **Dr. Reyes**, 52 | Ang Eraser | Doktor. Ang mga "nabura" ay gumaling at nakauwi |
| **Paz**, 38 | Handler | Nurse |

## Direksiyon
- **Unang kalahati:** ang nakikita ni Elias. Malamig na asul, mababang ilaw, radar at Mission Board.
- **Pagkatapos ng huling pinto:** ang PAREHONG mga kuwarto, may araw na. `VAR.real` ang switch sa `locations.js`.
- **Ugong:** mahina sa buong unang kalahati. Mawawala sa pagbukas ng pinto (shot 166). Babalik lang sa masamang gabi (232) at sa kalsada (267).
- **Ang laban:** ang tanging bahaging lila at may musikang pang-aksyon. Putol ang lahat ng tunog sa PUTI (097), tapos ambon na lang.
- **Walang musika:** "Kumakain ka" (189), "Nangyari na" (197), at "'Yung baso" (226).
- **Damit:** pare-parehong pantalon, tsinelas at wristband ang lima mula sa simula. Sariling damit na ang mga nakauwi. Nawawala ang hood ni Mira (181) at ang headphones ni Tin (185).

## Mga nakatagong clue (bago ang reveal)
- **003** (0:07): Bakit "pa"?
- **005** (0:16): Mas mabilis ang sagot ni Tin kaysa sa dapat
- **007** (0:20): Ang braso ni Dodong, malabo sa gilid ng frame
- **008** (0:23): Tumalbog, hindi nabasag
- **013** (0:42): Anim na upuan, lima sila
- **016** (0:57): Ngumiti siya sa "ako lang"
- **018** (1:07): "Okay lang ako" ang lagi niyang sagot
- **023** (1:34): Kabisado ni Tin, pati ang susunod na linya
- **025** (1:42): Sila ang magkakaintindihan, hindi si Elias
- **027** (1:48): Papel na baso, eksaktong oras
- **031** (2:02): May pangalan, natatakpan ng anino
- **033** (2:07): Alam nila kung kanino ang upuan
- **036** (2:19): Babalik ang linyang ito sa huling eksena
- **040** (2:31): May harina: panadero siya, hindi sundalo
- **046** (2:59): Hindi siya natatakot sa Eraser
- **051** (3:20): Hindi sila nagtanong kung sino ang bata
- **053** (3:27): Hindi umaandar
- **055** (3:33): Walang ibang tunog sa pasilyo
- **060** (3:58): Tsinelas din ang suot ng lahat
- **067** (4:31): Iba-iba ang sulat-kamay. At ano ang "tatlong beses na"?
- **068** (4:36): Araw-araw nahuhulog ang baso
- **083** (5:27): Hindi siya lumaban pabalik. Sumangga lang siya
- **086** (5:35): Dalawang ilaw sa ulan
- **098** (6:09): Mga kumot sa sahig
- **101** (6:18): Ang tagal niyang sumagot
- **107** (6:47): Ito ang gabing nagsimula siyang gumaling
- **110** (6:57): Ito ang tanda na magaling na siya
- **118** (7:33): Bagong tanong: hindi niya kabisado
- **131** (8:30): Hindi nababasa ang keycard sa isip
- **133** (8:40): Pinayagan sila ni Paz
- **136** (8:48): Pare-parehong tsinelas at pantalon
- **140** (9:01): Nakita niya. Pinalampas niya
- **142** (9:09): Kilala niya sa pangalan ang guard
- **144** (9:15): Sinabi niya nang malakas, para marinig nila
- **145** (9:19): Kakampi siya

## Pag-iingat
Hindi nakakatakot o katawa-tawa ang mga pasyente, at hindi kontrabida ang doktor. Walang ipinapakitang aksidente: puting ilaw lang. Lumalala si Elias nang itigil niya ang gamot, at gumaling siya sa tulong ng iba.
Sa description: *"Kung mabigat ang pinagdaraanan mo, tumawag sa NCMH Crisis Hotline: 1553, 0919-057-1553, o 0917-899-8727. Libre ang 1553 at bukas 24/7."* at *"Ang kuwentong ito ay kathang-isip lamang."* I-check muli ang mga numero bago i-post.

---

### 1 · GISING NA SIYA (0:00)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **001** | 0:00<br>5.6 s | POV ni Elias. Itim. Dilat. Malabong ilaw. Pikit. Dilat ulit: apat na mukhang nakayuko sa kaniya. | *(walang boses)* |
| **002** | 0:05<br>2.3 s | Luminaw ang mukha ni Mira. | **MIRA:** Gising na siya. |
| **003** | 0:07<br>5.8 s | Lumapit si Dodong. Masyado siyang nag-aalala para sa simpleng paggising.<br>🔎 *Bakit "pa"?* | **DODONG:** Boss? Okay ka lang? Kilala mo pa ba kami? |
| **004** | 0:13<br>2.7 s | Hindi niya sila sinagot. May tinitingnan siya. | **ELIAS:** …'Yung baso. |
| **005** | 0:16<br>2.2 s | Nagkatinginan sina Tin at Mira.<br>🔎 *Mas mabilis ang sagot ni Tin kaysa sa dapat* | **TIN:** Ha? Anong baso? |
| **006** | 0:18<br>1.6 s | Hindi siya kumukurap. | **ELIAS:** Mahuhulog. |
| **007** | 0:20<br>3.5 s | Close-up: orange na baso sa gilid ng mesa. Tatlong segundong katahimikan. May malabong braso sa gilid. Nahulog.<br>🔎 *Ang braso ni Dodong, malabo sa gilid ng frame* | *(walang boses)* |
| **008** | 0:23<br>1.8 s | Tumalsik ang tubig. Tumalbog ang baso. Hindi ito nabasag.<br>🔎 *Tumalbog, hindi nabasag* | *(walang boses)* |
| **009** | 0:25<br>2.6 s | Walang nagsalita. Lahat sila, nakatingin kay Elias. | *(walang boses)* |
| **010** | 0:28<br>4.4 s | Ngumiti si Lola Chayong. Parang tapos na ang kaba. | **CHAYONG:** Ayan. Bumalik na ang powers niya. |
| **011** | 0:32<br>6.3 s | Inalis niya ang kumot. | **ELIAS:** Ako si Elias. Nakikita ko ang mangyayari… bago pa ito mangyari. |
| **012** | 0:38<br>4.0 s | TITLE: THE LAST TO KNOW. | *(walang boses)* |

### 2 · ANG TEAM (0:42)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **013** | 0:42<br>5.0 s | Malamig na asul. Radar. Mission Board. Anim ang upuan sa mesa.<br>🔎 *Anim na upuan, lima sila* | **ELIAS:** Ito ang base. Walang nakakaalam na nandito kami. |
| **014** | 0:47<br>4.9 s | Lumingon si Elias. Katabi na pala niya si Mira. | **ELIAS:** Ay! Mira! Kanina ka pa diyan? |
| **015** | 0:52<br>4.8 s | Deadpan. Nakasuot ang hood niya. | **MIRA:** Kanina pa, boss. Nag-good morning pa nga ako. |
| **016** | 0:57<br>5.5 s | Tumingin si Mira kay Elias. May maliit na ngiti.<br>🔎 *Ngumiti siya sa "ako lang"* | **ELIAS:** Si Mira. Invisible. Ako lang ang nakakakita sa kaniya. |
| **017** | 1:03<br>4.0 s | BLAG. Tumama ang tuhod ni Dodong sa mesa. Pumikit si Lola para sa kaniya. | **DODONG:** Okay lang ako! Okay lang. |
| **018** | 1:07<br>7.3 s | Nakangiti si Dodong. Namumula ang mata niya.<br>🔎 *"Okay lang ako" ang lagi niyang sagot* | **ELIAS:** Si Dodong. Hindi nasasaktan. Kahit kailan, hindi ko pa siya narinig na umaray. |
| **019** | 1:14<br>7.7 s | Kinakausap ni Lola ang isang maliit na litrato. | **CHAYONG:** Oo nga, Ambo. Sinabi ko na sa kanila. Magdala raw kayo ng payong. |
| **020** | 1:22<br>6.4 s | Tumango si Elias, seryoso. "Copy, Mang Ambo." | **ELIAS:** Si Lola Chayong. Nakakausap ang patay. Asawa niya ang informant namin. |
| **021** | 1:28<br>4.5 s | Malaking headphones. Nakapikit siya, parang nakikinig sa malayo. | **ELIAS:** At si Tin. Nababasa niya ang isip ko. |
| **022** | 1:32<br>1.4 s | Tumayo si Elias. | **ELIAS:** Team, may— |
| **023** | 1:34<br>4.2 s | Sabay pa ang bibig ni Mira sa likod.<br>🔎 *Kabisado ni Tin, pati ang susunod na linya* | **TIN:** —may mission tayo. Walang uuwi hangga't hindi tapos. |
| **024** | 1:38<br>4.2 s | Bilib na bilib siya. | **ELIAS:** Grabe. Nababasa mo na naman ako! |
| **025** | 1:42<br>3.1 s | Nagpigil ng tawa ang tatlo.<br>🔎 *Sila ang magkakaintindihan, hindi si Elias* | **TIN:** Ang galing ko, 'no? |
| **026** | 1:45<br>3.1 s | Dumating si Paz, ang handler nila. May tray ng maliliit na papel na baso. | **PAZ:** Boss Elias! Energy capsule. |
| **027** | 1:48<br>6.9 s | Kumikinang ang capsule sa papel na baso.<br>🔎 *Papel na baso, eksaktong oras* | **ELIAS:** Para hindi maubos ang powers namin. Alas-otso ng umaga. Alas-otso ng gabi. |
| **028** | 1:55<br>1.8 s | Sabay-sabay silang uminom, parang shot. | **DODONG:** Cheers! |
| **029** | 1:57<br>1.6 s | Close-up mula sa itaas: limang papel na baso, nagbanggaan. | *(walang boses)* |
| **030** | 1:59<br>2.8 s | Uupo sana si Dodong sa ikaanim na upuan. | **ELIAS:** Huwag diyan. |
| **031** | 2:02<br>2.6 s | Sa tapat ng ikaanim na upuan: nakatuping pulang tela. May pangalang nakatahi.<br>🔎 *May pangalan, natatakpan ng anino* | *(walang boses)* |
| **032** | 2:04<br>3.0 s | Kahit siya, hindi niya alam kung bakit. | **ELIAS:** Walang uupo riyan. |
| **033** | 2:07<br>2.8 s | Tumahimik ang lahat. Sila, parang alam nila.<br>🔎 *Alam nila kung kanino ang upuan* | *(walang boses)* |
| **034** | 2:10<br>3.0 s | Gabi. Dalawa na lang sila sa mesa. Sina Dodong, nakatulog na. | *(walang boses)* |
| **035** | 2:13<br>5.8 s | Hindi siya tumitingin kapag nagtatanong. | **MIRA:** Boss. Paano mo ako nakikita? 'Yung iba, hindi naman. |
| **036** | 2:19<br>3.8 s | Para sa kaniya, simple lang ang sagot.<br>🔎 *Babalik ang linyang ito sa huling eksena* | **ELIAS:** Ewan ko. Nakatingin kasi ako. |
| **037** | 2:23<br>2.8 s | Walang nakapagsabi sa kaniya nito, kahit kailan. | *(walang boses)* |
| **038** | 2:25<br>2.3 s | Itinaas niya ang hood niya para hindi mahalata. | **MIRA:** Copy, boss. |

### 3 · ANG ERASER (2:28)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **039** | 2:28<br>3.6 s | Nagbilang siya. Kulang. | **ELIAS:** Teka. Nasaan si Obet? |
| **040** | 2:31<br>2.4 s | Bakanteng upuan ni Obet. Naiwan ang apron niyang may harina, at isang supot ng tinapay.<br>🔎 *May harina: panadero siya, hindi sundalo* | *(walang boses)* |
| **041** | 2:34<br>2.8 s | Mission Board. Dahan-dahang nagkaroon ng guhit ang pangalan ni OBET. | *(walang boses)* |
| **042** | 2:36<br>4.0 s | Nagtinginan muna sila bago sumagot si Mira. | **MIRA:** Boss… kagabi. Umalis na siya. |
| **043** | 2:40<br>4.9 s | Nagbago ang ilaw sa mukha niya. | **ELIAS:** Hindi siya umalis. Kinuha siya. Ng Eraser. |
| **044** | 2:45<br>4.6 s | Mahabang pasilyo. Sa dulo, may aninong nakatayo. | **ELIAS:** Nakaputi siya. Laging may hawak na listahan. |
| **045** | 2:50<br>9.2 s | Bumukas ang dulong pinto. Nilamon ng puting ilaw ang anino. | **ELIAS:** Kapag tinawag niya ang pangalan mo… lalabas ka sa pintong 'yon. At hindi ka na babalik. |
| **046** | 2:59<br>4.9 s | Muntik nang ngumiti si Lola.<br>🔎 *Hindi siya natatakot sa Eraser* | **CHAYONG:** Baka naman… mabuti ang pinuntahan niya, anak. |
| **047** | 3:04<br>3.9 s | Tumaas ang boses niya. | **ELIAS:** 'La, walang bumabalik! Paano naging mabuti 'yon? |
| **048** | 3:08<br>1.9 s | Biglang tumigil si Elias. Humawak sa ulo. | *(walang boses)* |
| **049** | 3:10<br>3.4 s | VISION. Pulang tela. Ulan. Dalawang ilaw. Kamay ng bata na inaabot niya. 6:06. | *(walang boses)* |
| **050** | 3:13<br>6.3 s | Pawis. Nanginginig ang kamay. | **ELIAS:** May batang masasaktan. Six-oh-six. Hindi ko alam kung anong araw. |
| **051** | 3:20<br>2.8 s | Yumuko silang lahat. Hindi sila nagulat. Nasaktan sila.<br>🔎 *Hindi sila nagtanong kung sino ang bata* | *(walang boses)* |
| **052** | 3:22<br>5.0 s | May misyon na siya. | **ELIAS:** Kailangan kong makalabas dito. Bago mahuli ang lahat. |
| **053** | 3:27<br>2.6 s | Ang orasan sa base. 6:06. Kumikibot ang kamay, pero hindi umaandar.<br>🔎 *Hindi umaandar* | *(walang boses)* |
| **054** | 3:30<br>2.8 s | Hatinggabi. Nakaupo si Tin sa pasilyo. Mahigpit ang kapit sa headphones. | *(walang boses)* |
| **055** | 3:33<br>5.5 s | Tahimik ang buong pasilyo.<br>🔎 *Walang ibang tunog sa pasilyo* | **TIN:** Kuya, ang ingay. Ang daming nag-uusap. Hindi ko mapatay. |
| **056** | 3:38<br>5.5 s | Umupo siya sa tabi ni Tin. | **ELIAS:** Ganito. Ilan ang ilaw sa kisame? Bilangin natin. Sabay. |
| **057** | 3:44<br>3.5 s | Bumagal ang hininga ni Tin. | **TIN:** Isa. Dalawa. Tatlo. |
| **058** | 3:47<br>4.2 s | Sumandal siya kay Elias. | **TIN:** Apat. Humina na sila, Kuya. |
| **059** | 3:51<br>6.4 s | Binantayan niya si Tin hanggang umaga. | **ELIAS:** Lahat ng powers, may kapalit. Kaya kailangan namin ang isa't isa. |

### 4 · SINO ANG MAY ALAM? (3:58)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **060** | 3:58<br>6.4 s | Naglalakad siya nang nakatsinelas. Madilim.<br>🔎 *Tsinelas din ang suot ng lahat* | **ELIAS:** Gabi. Hindi ako makatulog. May mga boses sa dulo ng pasilyo. |
| **061** | 4:04<br>1.9 s | Close-up: mga paa sa malamig na tiles. Mahinang yabag ng tsinelas. | *(walang boses)* |
| **062** | 4:06<br>5.9 s | Sumandal siya sa pinto. May ilaw sa ilalim. | **PAZ:** Doc, naaawa na po ako. Hanggang kailan natin 'to gagawin? |
| **063** | 4:12<br>2.0 s | Close-up: ang ilaw sa ilalim ng pinto. Dalawang anino ng paa sa loob. | *(walang boses)* |
| **064** | 4:14<br>4.0 s | Hindi humihinga si Elias. | **REYES:** Hanggang siya na mismo ang magtanong. |
| **065** | 4:18<br>7.5 s | TITLE DROP. Dahan-dahang bumaba ang kamay niya. | **PAZ:** Alam na po ng lahat, Doc. Siya na lang ang hindi. |
| **066** | 4:26<br>5.0 s | Kinalkal niya ang gamit sa kuwarto. | **ELIAS:** May traydor sa team. At alam nilang lahat. |
| **067** | 4:31<br>5.0 s | Isang notebook sa ilalim ng mesa. Bawat galaw niya, nakasulat.<br>🔎 *Iba-iba ang sulat-kamay. At ano ang "tatlong beses na"?* | *(walang boses)* |
| **068** | 4:36<br>4.6 s | Binuklat niya. Pare-pareho ang bawat pahina.<br>🔎 *Araw-araw nahuhulog ang baso* | **ELIAS:** Binabantayan nila ako. Araw-araw. |
| **069** | 4:40<br>2.7 s | Umaga. Ibinagsak niya ang notebook sa mesa. | **ELIAS:** Sino sa inyo?! |
| **070** | 4:43<br>2.6 s | Walang umamin. Pero walang nagulat sa notebook. | *(walang boses)* |
| **071** | 4:45<br>5.0 s | Lumapit si Mira. | **MIRA:** Boss, hindi ganyan 'yan. Matulog ka muna. Please. |
| **072** | 4:50<br>5.2 s | Umatras siya sa kanila. | **ELIAS:** Lahat kayo, may alam. Ako lang ang wala. |
| **073** | 4:56<br>2.0 s | Bubuka na ang bibig ni Tin. | **TIN:** Kuya Elias, kasi— |
| **074** | 4:58<br>1.6 s | Umiling si Dodong. Tumahimik si Tin. | **DODONG:** Tin. |
| **075** | 4:59<br>5.6 s | Alas-otso. Itinago niya ang capsule sa manggas. | **ELIAS:** Mula ngayon, wala na akong iinumin na galing sa kanila. |
| **076** | 5:05<br>3.5 s | Ngumiti si Elias. Masyadong mabilis. | **PAZ:** Nainom mo na, boss? |
| **077** | 5:08<br>3.8 s | Kumukulog. Sumasayaw ang ilaw. Magkakasama silang lima. | **ELIAS:** Unang gabi na walang capsule. Bumagyo. |
| **078** | 5:12<br>2.8 s | NAMATAY ANG ILAW. May malakas na hampas mula sa bintana. | **TIN:** Kuya… ano 'yon? |
| **079** | 5:15<br>2.2 s | Napunit ang kisame. Lila ang langit sa likod nito. Lumutang ang mga upuan. | *(walang boses)* |
| **080** | 5:17<br>3.8 s | KABILA. Orasan ang buwan. Pataas ang ulan. Lumulutang ang sahig na kinatatayuan nila. | **ELIAS:** Wala na tayo sa base. |
| **081** | 5:21<br>3.0 s | Lumusob ang mga puting nilalang. Walang mukha, puro butas. | **ELIAS:** Mga Burador! Huwag kayong magpapahawak! |
| **082** | 5:24<br>3.3 s | Sinuntok ni Dodong ang una. Sumabog ito sa liwanag. | **DODONG:** Sa likod ko kayong lahat! |
| **083** | 5:27<br>3.1 s | Apat na kuko ang bumagsak. Katawan niya ang isinangga.<br>🔎 *Hindi siya lumaban pabalik. Sumangga lang siya* | **DODONG:** Okay… lang… ako! |
| **084** | 5:30<br>2.6 s | Itinaas niya ang litrato. Lumitaw ang mga kaluluwang ginto. | **CHAYONG:** Ambo! Ngayon na! |
| **085** | 5:33<br>1.9 s | Kumalat ang ginintuang liwanag. Natunaw ang mga Burador. | *(walang boses)* |
| **086** | 5:35<br>5.3 s | Dilim. Tapos dalawang ilaw. Papalapit.<br>🔎 *Dalawang ilaw sa ulan* | **TIN:** Iisa lang ang iniisip niya, Kuya. Ikaw. |
| **087** | 5:40<br>3.0 s | ANG WALANG MUKHA. Katawang bagyo, bibig na bakal. Umuungal na parang makina. | *(walang boses)* |
| **088** | 5:43<br>1.5 s | Nakita niya ang susunod na segundo bago ito nangyari. | **ELIAS:** Tin! Kaliwa! |
| **089** | 5:45<br>1.8 s | Tumalon si Tin pakaliwa. Bumaon ang kuko sa mismong kinatatayuan niya. | *(walang boses)* |
| **090** | 5:46<br>2.1 s | Sa paanan ng halimaw: isang batang may pulang kapa. | **ELIAS:** 'Yung bata! |
| **091** | 5:49<br>4.6 s | Unti-unti siyang naglaho. | **MIRA:** Ako na. Hindi naman niya ako makikita. |
| **092** | 5:53<br>2.2 s | Tumakbo si Mira sa pagitan ng mga sinag. Walang nakapansin sa kaniya. | *(walang boses)* |
| **093** | 5:55<br>3.7 s | Harap-harapan. Sa gitna ng dalawang ilaw, 6:06. | **ELIAS:** Hindi ako… makagalaw. |
| **094** | 5:59<br>3.9 s | Kumapit sa kaniya sina Dodong, Tin at Lola. | **DODONG:** Boss! Nandito kami! Hindi ka namin bibitawan! |
| **095** | 6:03<br>2.6 s | SLOW MOTION. Sumugod ang halimaw. Walang umatras. | *(walang boses)* |
| **096** | 6:06<br>1.7 s | Narating ni Mira ang puso ng halimaw. Hinugot niya ito. | **MIRA:** Pikit! |
| **097** | 6:07<br>1.3 s | Pumutok ang dalawang ilaw. PUTI. Walang tunog. | *(walang boses)* |
| **098** | 6:09<br>3.4 s | Ang base ulit. Madilim. Nakasalampak silang lahat. Ambon na lang.<br>🔎 *Mga kumot sa sahig* | **ELIAS:** Panalo… tayo? |
| **099** | 6:12<br>2.5 s | Nakahawak siya sa balikat niya. Ayaw niyang ipakitang may pasa. | **DODONG:** Panalo tayo, boss. |
| **100** | 6:14<br>3.7 s | Pulang tela na lang ang hawak niya. | **ELIAS:** Nasaan 'yung bata? |
| **101** | 6:18<br>4.4 s | Hindi siya makatingin nang diretso.<br>🔎 *Ang tagal niyang sumagot* | **MIRA:** Ligtas na siya, boss. |
| **102** | 6:23<br>2.8 s | Hatinggabi. Mag-isa si Dodong. May binabasang sulat. | *(walang boses)* |
| **103** | 6:25<br>3.8 s | Itinago niya ang sulat. | **DODONG:** O, boss! Okay lang ako! |
| **104** | 6:29<br>3.5 s | Umupo siya sa tabi. | **ELIAS:** Hindi ko pa tinatanong. |
| **105** | 6:33<br>8.6 s | Hindi na siya nakangiti. | **DODONG:** May anak ako, boss. Si Bea. Tatlong taon ko nang hindi sinasagot ang sulat niya. |
| **106** | 6:41<br>6.0 s | Tumama ito nang hindi niya sinasadya. | **ELIAS:** Alam mo, kahit hindi ka nasasaktan… baka siya, oo. |
| **107** | 6:47<br>3.4 s | Namula ang mata ni Dodong. Tumango siya nang matagal.<br>🔎 *Ito ang gabing nagsimula siyang gumaling* | *(walang boses)* |
| **108** | 6:51<br>3.6 s | Araw ng ikatlong pagkawala. Tinawag ng Eraser ang pangalan ni Dodong. | **REYES:** Dodong. Handa ka na? |
| **109** | 6:54<br>3.0 s | Tumakbo si Elias sa pasilyo. | **ELIAS:** Dodong, huwag! Huwag kang sasama! |
| **110** | 6:57<br>5.7 s | Unang beses niyang sinabi ang salitang iyon.<br>🔎 *Ito ang tanda na magaling na siya* | **DODONG:** Okay lang ako, boss. Hindi. Ang totoo, masakit. |
| **111** | 7:03<br>4.1 s | Niyakap niya si Elias nang mahigpit. | **DODONG:** Ang tagal kong hindi naramdaman 'to. |
| **112** | 7:07<br>2.4 s | Bumukas ang dulong pinto. Puting ilaw. Wala na si Dodong. | **ELIAS:** DODONG! |

### 5 · ANG PLANO (7:09)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **113** | 7:09<br>8.2 s | Nadagdagan ng guhit: DODONG. | **ELIAS:** Dalawa na ang nawala. Tatlong araw na rin akong walang capsule. Lumalakas ang mga vision. |
| **114** | 7:18<br>3.2 s | Apat na lang sila sa mesa. Bakante ang puwesto ni Dodong. | **ELIAS:** Ngayong gabi, tatakas tayo. |
| **115** | 7:21<br>5.4 s | Tumingin si Tin kay Mira, humihingi ng tulong. | **TIN:** Ngayon na? Baka puwedeng… bukas? Adobo bukas, eh. |
| **116** | 7:26<br>3.2 s | Tahimik. | **ELIAS:** Bukas, wala nang tayo. |
| **117** | 7:29<br>3.9 s | Biglang tumahimik ang mesa. | **ELIAS:** Tin. Ano'ng iniisip ko ngayon? |
| **118** | 7:33<br>3.4 s | Wala ito sa script. Pinagpawisan si Tin.<br>🔎 *Bagong tanong: hindi niya kabisado* | *(walang boses)* |
| **119** | 7:37<br>2.8 s | Umubo si Lola. | **CHAYONG:** Ehem! Adobo. |
| **120** | 7:40<br>4.8 s | Nakapikit ang isang mata niya. | **TIN:** Iniisip mo… kung masarap ang… adobo? |
| **121** | 7:44<br>4.4 s | Tatlong segundo. Tapos namangha siya. | **ELIAS:** Grabe ka talaga. |
| **122** | 7:49<br>2.4 s | Sabay-sabay silang nakahinga. | *(walang boses)* |
| **123** | 7:51<br>7.3 s | Asin ang guard. Paminta si Mira. | **ELIAS:** Ito ang guard. Ikaw, Mira, ang dadaan sa harap niya. Invisible ka naman. |
| **124** | 7:58<br>2.4 s | Close-up: itinulak ni Elias ang paminta papunta sa asin. | *(walang boses)* |
| **125** | 8:01<br>3.6 s | Comedy beat. | **MIRA:** Sa harap niya. Mismo. |
| **126** | 8:04<br>5.0 s | Seryoso siya. Medyo. | **CHAYONG:** Ambo, ipagdasal mo kami. May lakad kami mamaya. |
| **127** | 8:09<br>5.0 s | Seryosong intel. | **ELIAS:** 'La, ano'ng sabi ni Mang Ambo? Uulan ba? |
| **128** | 8:14<br>8.3 s | Nakalimutan niya sandali ang laro. | **CHAYONG:** Uulan daw. Kapag umuulan, sinusundo niya ako sa sakayan. Dala niya 'yung sirang payong. |
| **129** | 8:23<br>3.1 s | Hindi ito tanong. | **ELIAS:** Miss mo siya. |
| **130** | 8:26<br>4.4 s | Tinapik niya ang kamay ni Elias. | **CHAYONG:** Araw-araw, anak. Hindi naman 'yon sakit. |
| **131** | 8:30<br>5.5 s | Inilapag niya ang keycard sa mesa.<br>🔎 *Hindi nababasa ang keycard sa isip* | **TIN:** May keycard ako. Nabasa ko… sa isip ng guard. |
| **132** | 8:36<br>4.1 s | Lumambot ang mukha niya. | **ELIAS:** Akala ko, nag-iisa na lang ako. |
| **133** | 8:40<br>3.0 s | Sa likod ni Elias: tumingin si Mira kay Paz sa may pinto. Dahan-dahang tumango si Paz.<br>🔎 *Pinayagan sila ni Paz* | *(walang boses)* |

### 6 · ANG PAGTAKAS (8:43)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **134** | 8:43<br>1.9 s | Alas-onse ng gabi. Pero 6:06 pa rin sa orasan. | **ELIAS:** Go. |
| **135** | 8:45<br>3.4 s | Apat na anino sa madilim na pasilyo. Mahina ang ugong ng ilaw. | *(walang boses)* |
| **136** | 8:48<br>1.8 s | Close-up: apat na pares ng tsinelas, sabay-sabay na tumitingkayad.<br>🔎 *Pare-parehong tsinelas at pantalon* | *(walang boses)* |
| **137** | 8:50<br>2.4 s | Si Mang Caloy, nakatayo sa dilim. Nakatingin sa direksiyon nila. | **ELIAS:** May guard. |
| **138** | 8:52<br>4.6 s | Huminga nang malalim si Mira. | **ELIAS:** Kaya mo 'yan. Walang makakakita sa 'yo. |
| **139** | 8:57<br>4.0 s | Naglakad si Mira. Isang hakbang. Dalawa. Tumingin ang guard. Diretso sa mata niya. | *(walang boses)* |
| **140** | 9:01<br>4.4 s | Dahan-dahan siyang tumalikod.<br>🔎 *Nakita niya. Pinalampas niya* | **CALOY:** Hay. Wala akong nakikita. |
| **141** | 9:05<br>3.3 s | Napasuntok siya sa hangin. | **ELIAS:** Sabi sa inyo! Invisible! |
| **142** | 9:09<br>3.6 s | Siniko siya ni Tin.<br>🔎 *Kilala niya sa pangalan ang guard* | **CHAYONG:** Ang bait talaga ni Caloy. |
| **143** | 9:12<br>2.8 s | May mga yabag. May flashlight sa likod nila. Hindi sila gumalaw. | *(walang boses)* |
| **144** | 9:15<br>4.0 s | Si Paz. Dalawang metro ang layo sa kanila.<br>🔎 *Sinabi niya nang malakas, para marinig nila* | **PAZ:** Wala namang tao rito! |
| **145** | 9:19<br>3.4 s | Pinatay niya ang flashlight.<br>🔎 *Kakampi siya* | **PAZ:** Kaya mo 'yan, boss. |
| **146** | 9:22<br>5.0 s | Hindi alam ni Mira kung tatawa o iiyak. | **ELIAS:** Pati kami, naging invisible! Nahawa kami sa 'yo! |
| **147** | 9:27<br>1.8 s | Insert: ang keycard sa pinto. SARADO. Tapos BUKAS. | *(walang boses)* |
| **148** | 9:29<br>4.2 s | Bumukas ang unang pinto. Walang alarma. | **ELIAS:** Ang dali. Bakit ang dali? |
| **149** | 9:33<br>2.2 s | Vision ulit. Mas malakas. Pumula ang buong pasilyo, sa paningin lang niya. | *(walang boses)* |
| **150** | 9:36<br>6.3 s | Humiwalay siya sa team. | **ELIAS:** Mauna na kayo. May kukunin lang ako… sa opisina niya. |
| **151** | 9:42<br>3.2 s | Opisina ng Eraser. Isang lampara. Libo-libong folder. | *(walang boses)* |
| **152** | 9:45<br>7.8 s | Isang folder na may pangalan niya. Litrato ng isang babae at isang batang may pulang kapa. | **ELIAS:** Elias. Bakit may litrato ko rito? Hindi. Hindi ako 'to. Sino sila? |
| **153** | 9:53<br>4.3 s | Naunang umiyak ang katawan niya kaysa sa alaala. | **ELIAS:** Bakit… bakit ako umiiyak? |
| **154** | 9:57<br>2.8 s | Bumukas ang lampara. Kanina pa pala siya nakaupo roon. | **REYES:** Good evening, Elias. |
| **155** | 10:00<br>3.7 s | Magkaharap na sila. | **ELIAS:** Nasaan si Dodong?! Nasaan si Obet?! |
| **156** | 10:04<br>6.9 s | Hindi siya tumayo. | **REYES:** Sasagutin ko 'yan. Pero may itatanong muna ako. Anong oras na, Elias? |
| **157** | 10:11<br>2.1 s | Lumabas ito nang hindi niya iniisip. | **ELIAS:** Six-oh-six. |
| **158** | 10:13<br>3.3 s | May isinulat siya. | **REYES:** At kahapon? Anong oras? |
| **159** | 10:16<br>3.6 s | Ngayon lang niya narinig ang sarili niya. | **ELIAS:** Six… oh-six. |
| **160** | 10:20<br>3.6 s | Tumayo siya. May hawak na susi. | **REYES:** Gusto mo ba silang makita? |
| **161** | 10:23<br>2.9 s | Una niyang pag-amin ng takot. | **ELIAS:** Buburahin mo rin ako. |
| **162** | 10:26<br>4.4 s | Sa unang pagkakataon, nakita natin ang mukha niya nang buo. Pagod. Mabait. | **REYES:** Elias. Wala akong binura kahit isa. |

### 7 · ANG HULING PINTO (10:31)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **163** | 10:31<br>3.4 s | Naglakad sila papunta sa dulong pinto. Nakasunod sina Mira, Tin, at Lola, malayo. | *(walang boses)* |
| **164** | 10:34<br>4.2 s | Nasa hawakan na ang kamay niya. | **ELIAS:** Dito sila nawala. Dito rin ako mawawala. |
| **165** | 10:38<br>2.2 s | Close-up: ang "tracker" sa pulso niya, habang binubuksan ang pinto.<br>🔎 *E-06* | *(walang boses)* |
| **166** | 10:40<br>3.6 s | Bumukas ang pinto. Puting ilaw. NAWALA ANG UGONG na kanina pa pala natin naririnig. | *(walang boses)* |
| **167** | 10:44<br>4.2 s | Hardin. Araw. Mga ibon. Mga mesang may pansit. Banderitas. | *(walang boses)* |
| **168** | 10:48<br>2.2 s | Close-up: pansit na may itlog at kalamansi, pandesal, lumpia. Totoong handaan. | *(walang boses)* |
| **169** | 10:50<br>4.9 s | Kumakain siya ng pansit. Buo siya. Buhay. | **DODONG:** Boss! Boss, si Bea. Anak ko. |
| **170** | 10:55<br>5.8 s | Si Obet, ang unang "nabura." May harina pa sa damit. | **OBET:** Boss Elias! Dala ko 'yung pandesal! May bakery na 'ko! |
| **171** | 11:01<br>3.9 s | Hindi siya makagalaw. | **ELIAS:** Hindi sila… nabura. |
| **172** | 11:05<br>4.4 s | Lumingon siya. Ang PAREHONG pasilyo. Pero dilaw ang dingding. May halaman. May mga painting. May araw. | *(walang boses)* |
| **173** | 11:09<br>4.4 s | Ang PAREHONG base. Telebisyon ang radar. "Sino ang uuwi?" ang Mission Board. | *(walang boses)* |
| **174** | 11:14<br>3.0 s | Hindi pala guhit. Check. OBET: nakauwi. DODONG: nakauwi. | *(walang boses)* |
| **175** | 11:17<br>1.8 s | Hindi tracker. Wristband. ELIAS. | *(walang boses)* |
| **176** | 11:19<br>1.8 s | Pare-pareho ang tsinelas nilang lima. | *(walang boses)* |
| **177** | 11:20<br>1.8 s | Hindi energy capsule. | *(walang boses)* |
| **178** | 11:22<br>2.5 s | Bumalik tayo sa hardin. | **ELIAS:** Nasaan ako? |
| **179** | 11:25<br>8.1 s | Hindi siya kontrabida. Kahit kailan. | **REYES:** Nasa recovery center ka, Elias. Ako si Doctor Reyes. Fourteen months na kitang kinukumusta. |
| **180** | 11:33<br>5.5 s | Lumingon siya sa team. | **ELIAS:** Hindi. May powers ako. Nakita ko 'yung baso bago mahulog! |
| **181** | 11:38<br>4.1 s | Ibinaba ni Mira ang hood niya. Unang beses. | **MIRA:** Boss… plastic 'yung baso. |
| **182** | 11:42<br>4.0 s | Parehong kuha ng baso. Malinaw na ngayon ang siko. | **TIN:** Araw-araw siyang nahuhulog. Nasasagi ni Kuya Dodong. |
| **183** | 11:46<br>4.0 s | Tawa na may luha. | **DODONG:** Ang laki ko kasi, boss. Sorry. |
| **184** | 11:50<br>3.7 s | Kumakapit pa siya. | **ELIAS:** Tin. Nabasa mo ang isip ko. |
| **185** | 11:54<br>7.8 s | Tinanggal niya ang headphones. | **TIN:** Kabisado ko lang, Kuya. Pareho lang po kasi ang sinasabi mo… tuwing umaga. |
| **186** | 12:02<br>7.8 s | Ito ang dahilan kung bakit siya nanatili. | **MIRA:** Hindi rin ako invisible. Tahimik lang ako. Ikaw 'yung unang nakapansin sa 'kin. |
| **187** | 12:10<br>6.3 s | Hinalikan niya ang litrato. | **CHAYONG:** Ako naman, kinakausap ko lang talaga si Ambo. Nami-miss ko, eh. |
| **188** | 12:16<br>3.9 s | Ito na ang sagot sa title. | **ELIAS:** Alam n'yo? Lahat kayo? |
| **189** | 12:20<br>6.2 s | Ang pinakamahalagang linya ng pelikula. | **DODONG:** Boss… 'pag superhero ka kasi, kumakain ka. |

### 8 · 6:06 (12:26)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **190** | 12:26<br>5.8 s | Isa na lang ang hawak niya: ang vision. | **ELIAS:** Pero 'yung bata… may batang masasaktan! Kailangan ko siyang iligtas! |
| **191** | 12:32<br>4.2 s | Lumuhod ang doktor para pumantay sa kaniya. | **REYES:** Elias. Kailan mo siya nakita? |
| **192** | 12:36<br>4.6 s | ALAALA. Kotse. Ulan. Sa salamin: batang may pulang kapa. 6:06 sa dashboard. | **ANA:** Luna, seatbelt! Superhero ka man, seatbelt pa rin. |
| **193** | 12:41<br>3.1 s | Tumatawa si Luna. | **LUNA:** Papa, bilisan mo! Lumilipad tayo! |
| **194** | 12:44<br>4.0 s | Boses niya noon. Masaya. | **ELIAS:** Hawak ka, Captain Luna! Lilipad si Papa! |
| **195** | 12:48<br>2.8 s | Dalawang ilaw sa ulan. Palaki nang palaki. PUTI. Walang tunog. Walang ipinapakitang iba. | *(walang boses)* |
| **196** | 12:51<br>6.7 s | Tumingin siya sa bawat isa. Walang makatingin pabalik. | **ELIAS:** Hindi pa nangyayari. 'Di ba? Hindi pa. |
| **197** | 12:57<br>4.3 s | Hindi hinaharap ang nakikita niya. Nakaraan. | **REYES:** Nangyari na, Elias. |
| **198** | 13:02<br>6.1 s | Bumigay ang tuhod niya. | **ELIAS:** Kung may powers ako… naligtas ko sana sila. |
| **199** | 13:08<br>4.3 s | Hinawakan niya ang mukha ni Elias. | **CHAYONG:** Anak. Walang taong may gano'ng powers. |
| **200** | 13:12<br>12.1 s | Ito ang totoong pinanggalingan ng power niya: ang isang bagay na hindi niya mapatawad sa sarili. | **REYES:** Hindi mo nakita ang ilaw noong gabing 'yon. Walang makakakita no'n. Kaya gumawa ang isip mo ng matang nakakakita, bago pa mangyari. |
| **201** | 13:24<br>5.0 s | Lumapit silang lahat. Yakap. Siya pala ang inililigtas nila. | *(walang boses)* |
| **202** | 13:29<br>5.4 s | Bumabalik ang dalawang ilaw sa isip niya. | **ELIAS:** Hindi ko mapatay. Hindi ko mapatay ang ilaw. |
| **203** | 13:34<br>5.0 s | Ibinalik ni Tin ang itinuro sa kaniya ni Elias. | **TIN:** Kuya. Ganito. Ilan ang ulap? Bilangin natin. Sabay. |
| **204** | 13:39<br>3.3 s | Tumingala siya. | **ELIAS:** Isa. Dalawa. |
| **205** | 13:43<br>3.4 s | Sabay-sabay silang nagbilang. | **DODONG:** Tatlo. … |
| **206** | 13:46<br>5.9 s | Umatras siya sa kanila. May karapatan siyang magalit. | **ELIAS:** Niloko n'yo ako. Bakit hindi n'yo na lang sinabi? |
| **207** | 13:52<br>4.8 s | Walang nagsalita pagkatapos nito. | **MIRA:** Sinabi namin, boss. Tatlong beses. |
| **208** | 13:57<br>8.6 s | Mga unang pahina ng notebook. Ito ang "tatlong beses na." | **REYES:** Kinabukasan, hinahanap mo na naman sila. Sa bawat sabi namin, noon mo lang ulit nalalaman. |
| **209** | 14:05<br>8.0 s | ALAALA. Gabi. Mag-isa si Elias sa kama, yakap ang kumot. | **REYES:** Tatlong beses silang nawala sa 'yo. Sa pangatlo, siyam na araw kang hindi kumain. |
| **210** | 14:13<br>9.1 s | ALAALA. Ang unang umaga ng "team." Nakatitig silang lahat kay Elias. | **TIN:** Tapos isang umaga, tinawag mo akong mind reader. May misyon daw tayo. Tapos, humingi ka ng kanin. |
| **211** | 14:23<br>4.9 s | Kaya pala sumakay sila. Hindi laro. Kaligtasan. | **DODONG:** Unang subo mo 'yon, boss. Sino'ng kokontra? |
| **212** | 14:27<br>4.1 s | Hindi na siya galit. Gusto niyang maintindihan. | **ELIAS:** Pero kayo… bakit kayo pumayag? Araw-araw? |
| **213** | 14:32<br>8.7 s | Ang tahimik, naging invisible. Ang nagtitiis, naging hindi nasasaktan. | **MIRA:** Kasi 'pag tiningnan kami ng iba, sakit ang nakikita nila. Ikaw, lakas ang nakita mo. |
| **214** | 14:40<br>7.3 s | Hawak niya ang litrato ni Ambo. Ito ang pinakamahirap niyang inamin. | **CHAYONG:** Hindi lang ikaw ang nagtago sa kuwento mo, anak. Kami rin. |
| **215** | 14:48<br>7.7 s | ALAALA. Nakatayo si Dodong sa tapat ng pinto. Hindi siya makahakbang. | **DODONG:** Kaya ang hirap umuwi, boss. Alam kong pag-alis ko, iisipin mong nabura ako. |
| **216** | 14:55<br>4.3 s | Hindi siya makatingin sa kanila. | **ELIAS:** Fourteen months. Pinahirapan ko kayo. |
| **217** | 15:00<br>9.1 s | Babalik ang bilangan ng ilaw, ang tanong kay Mira, ang sulat ni Bea. | **DODONG:** Boss, gabi-gabi mo kaming binibilang. Tinatanong mo kung okay kami. Walang ibang gumagawa no'n sa 'min. |
| **218** | 15:09<br>2.1 s | Tumingin siya sa doktor. | **ELIAS:** Bakit ngayon? |
| **219** | 15:11<br>12.1 s | ALAALA. Ang gabi ng pagtakas, mula sa kabila. Nakabantay sina Dr. Reyes, Paz at Caloy. Kaya pala ang dali. | **REYES:** Tatlong araw ka nang walang gamot, at natakot kami. Pero gusto mo nang lumabas. Kaya binuksan lang namin ang pinto. Ikaw ang naglakad. |
| **220** | 15:23<br>8.7 s | Bumalik ang bilin niya sa pasilyo: hanggang siya na mismo ang magtanong. | **REYES:** Kanina, tinanong mo kung nasaan ka. Fourteen months naming hinintay ang tanong na 'yon. |
| **221** | 15:32<br>7.2 s | Iyon ang totoong superpower sa pelikulang ito. | **MIRA:** Habang nagpapanggap kaming malakas para sa 'yo… lumakas kami. Totoo na. |
| **222** | 15:39<br>5.6 s | Ang parehong notebook. Hindi pala pagmamanman. Pag-aalaga. | *(walang boses)* |
| **223** | 15:44<br>3.8 s | Ang pulang tela sa ikaanim na upuan. Nabasa na rin niya ang pangalan. | **ELIAS:** …Luna. |

### 9 · GISING NA SIYA (ULIT) (15:48)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **224** | 15:48<br>4.2 s | Parehong POV. Parehong pagdilat. Pero bentilador na ang nasa kisame, at mainit ang ilaw. | *(walang boses)* |
| **225** | 15:52<br>2.5 s | Kinakabahan sila. Alin sa dalawang Elias ang nagising? | **MIRA:** Gising na siya. |
| **226** | 15:55<br>3.2 s | Napapikit si Tin. Balik na naman sa simula? | **ELIAS:** …'Yung baso. |
| **227** | 15:58<br>2.2 s | Hindi sila humihinga. | *(walang boses)* |
| **228** | 16:00<br>4.6 s | Inusog niya ang baso sa gitna ng mesa. | **ELIAS:** Huwag n'yo na kasing ilagay sa gilid. |
| **229** | 16:05<br>3.0 s | Sabay-sabay silang umiyak at tumawa. | *(walang boses)* |
| **230** | 16:08<br>3.1 s | Inabot ni Paz ang papel na baso. | **PAZ:** Boss… energy capsule? |
| **231** | 16:11<br>5.1 s | Ininom niya. Siya mismo. | **ELIAS:** Gamot. Tawagin na natin sa totoong pangalan. |
| **232** | 16:16<br>3.4 s | Isang gabi, bumalik ang ugong. Bumalik ang dalawang ilaw. | *(walang boses)* |
| **233** | 16:19<br>5.3 s | Tinutukso siya ng lumang mundo. | **ELIAS:** Mas madali kasi… noong hero pa ako. |
| **234** | 16:25<br>4.5 s | Hindi siya tumakas. Tumawag siya. | **ELIAS:** Paz? Hindi ako okay ngayon. |
| **235** | 16:29<br>4.9 s | Bumukas ang ilaw. Bumalik ang init ng kuwarto. Nawala ang ugong. | **PAZ:** Nandito ako. Hindi mo kailangang mag-isa. |
| **236** | 16:34<br>3.3 s | Parehong opisina. May araw na. Buwan ang lumipas. | **REYES:** Anong gusto mong pag-usapan ngayon? |
| **237** | 16:37<br>6.3 s | Hindi na 6:06 ang ikinukuwento niya. Si Luna na. | **ELIAS:** Si Luna. Mahilig siya sa pusa. At ang kulit niya. |
| **238** | 16:44<br>3.0 s | Naghintay siya. Hindi niya minadali. | **REYES:** At si Ana? |
| **239** | 16:47<br>6.5 s | Unang beses siyang natawa sa alaala. | **ELIAS:** Sintunado. Pero kanta nang kanta… lalo na 'pag umuulan. |
| **240** | 16:53<br>3.2 s | Drawing ni Luna. Nasa dingding pala ito mula sa simula.<br>🔎 *Nakita na ito sa unang eksena, sa likod nila* | **LUNA:** Si Papa 'to. Superhero. |
| **241** | 16:56<br>3.2 s | Pinalitan ni Elias ang baterya ng orasan. 6:07. | *(walang boses)* |
| **242** | 17:00<br>3.7 s | Umaga sa common room. May araw. | **TIN:** Kuya. Ano'ng iniisip ko ngayon? |
| **243** | 17:03<br>2.4 s | Nakapikit, nakahawak sa sentido. | **ELIAS:** Adobo. |
| **244** | 17:06<br>3.1 s | Totoong tawanan. Kasama na siya sa biro. | **CHAYONG:** Ay, naku. Nahawa na! |
| **245** | 17:09<br>5.5 s | Nawala ang ngiti ng lahat. Pero ngayon, kaya na niyang itanong. | **ELIAS:** 'Yung gabing may halimaw. Ano ba talaga'ng nangyari? |
| **246** | 17:14<br>2.7 s | Tumingin muna siya kay Lola. Tumango si Lola. | **TIN:** Bumagyo, Kuya. Nag-brownout. |
| **247** | 17:17<br>5.7 s | ANG TOTOO. Parehong kuha ng Burador. Bukas ang bintana, lumilipad ang mga kumot. | **CHAYONG:** 'Yung mga halimaw mo… kumot. Nilipad galing sa labada. |
| **248** | 17:23<br>6.2 s | ANG TOTOO. Parehong kuha ng dalawang mata. Dalawang ilaw sa dilim, gaya ng gabing iyon. | **TIN:** 'Yung mga mata niya… emergency light. Dalawa. Bigla silang umilaw. |
| **249** | 17:29<br>7.8 s | ANG TOTOO. Hindi sila nakikipaglaban. Yakap nila si Elias. | **MIRA:** Si Kuya Dodong, hindi lumaban. Niyakap ka lang niya. Hanggang tumigil ang ulan. |
| **250** | 17:37<br>3.1 s | ANG TOTOO. Ang "puso ng halimaw": isang plug sa dingding. | **MIRA:** Ako 'yung bumunot ng saksakan. |
| **251** | 17:40<br>3.0 s | Hindi niya tinapos ang tanong. | **ELIAS:** 'Yung bata… |
| **252** | 17:43<br>8.4 s | Bumalik ang tingin niyang hindi diretso noong gabing iyon. | **MIRA:** Unan, boss. Binalot mo sa kapa ni Luna. Hindi mo binitawan hanggang umaga. |
| **253** | 17:51<br>3.7 s | Tumango siya sa sarili. | **ELIAS:** So… wala talagang totoo. |
| **254** | 17:55<br>4.0 s | Ito ang matagal na niyang gustong sabihin. | **TIN:** May isa, Kuya. 'Yung 'kaliwa.' |
| **255** | 17:59<br>6.3 s | ANG TOTOO. Parehong kuha ng kuko. Shelf ang bumabagsak, at si Elias lang ang nakaturo. | **TIN:** Bumabagsak 'yung shelf sa 'kin. Walang nakakita. Ikaw lang. |
| **256** | 18:05<br>2.9 s | Unang beses na may totoo sa kuwento niya. | **ELIAS:** Walang powers 'yon? |
| **257** | 18:08<br>6.4 s | Babalik ang linyang ito sa kalsada. | **CHAYONG:** Tingin ang tawag do'n, anak. Marunong ka lang tumingin. |
| **258** | 18:15<br>6.3 s | Si Mira ang sumunod na nagka-check. | **MIRA:** Boss, uuwi na 'ko. Nakita na rin ako ni Mama. |
| **259** | 18:21<br>4.1 s | Yakap. | **ELIAS:** Ang hirap mo kayang hindi makita. |
| **260** | 18:25<br>3.4 s | Dalawang salita lang ang kailangan niya. | **MIRA:** Salamat, ha. Sa pagtingin. |
| **261** | 18:28<br>3.2 s | Lumipas ang mga buwan. Huling check: ELIAS. | *(walang boses)* |
| **262** | 18:32<br>4.6 s | Umupo si Elias sa tabi ng ikaanim na upuan. Sandali lang. Tapos kinuha niya ang pulang kapa. | *(walang boses)* |
| **263** | 18:36<br>2.8 s | Close-up: inilagay niya sa bag ang drawing at ang pulang kapa. Uuwi na siya. | *(walang boses)* |
| **264** | 18:39<br>9.6 s | POV ng BAGONG pasyente. Si Elias na ang nakayuko. | **ELIAS:** Gising ka na. Hindi mo kailangang maging okay agad. Nandito lang kami. |

### 10 · TUMINGIN LANG AKO (18:49)

| Shot | Oras | Eksena | Linya |
|---|---|---|---|
| **265** | 18:49<br>4.0 s | Takipsilim. Totoong kalsada. May bag si Elias. May batang nakapulang kapa sa tabi niya. | *(walang boses)* |
| **266** | 18:53<br>2.4 s | Nakita ng bata ang nanay niya sa kabila. Handa na siyang tumakbo. Pula pa ang ilaw. | *(walang boses)* |
| **267** | 18:55<br>1.9 s | Tumingin si Elias sa kaliwa. BUMALIK ANG UGONG. | *(walang boses)* |
| **268** | 18:57<br>0.9 s | Ang nakita niya: isang motor na hindi titigil. | *(walang boses)* |
| **269** | 18:58<br>1.2 s | Hinawakan niya ang balikat ng bata. | **ELIAS:** Sandali! |
| **270** | 18:59<br>1.9 s | VROOM. Dumaan ang motor. Hangin lang ang tumama sa kanila. | *(walang boses)* |
| **271** | 19:01<br>4.6 s | Nakatingala ang bata. | **BATA:** Kuya… paano n'yo po nalaman? |
| **272** | 19:05<br>5.4 s | Wala na ang ugong. Mga ibon at jeep lang. | **ELIAS:** Hindi ko alam. Tumingin lang ako. |
| **273** | 19:11<br>2.8 s | Kumikinang ang mata niya. | **BATA:** May powers po kayo? |
| **274** | 19:14<br>3.9 s | Unang beses niyang sinabi ito nang nakangiti. | **ELIAS:** Wala. Ordinaryo lang. |
| **275** | 19:18<br>3.6 s | Green light. Sabay silang tumawid. | *(walang boses)* |
| **276** | 19:21<br>2.2 s | Close-up: sapatos na ang suot niya, hindi na tsinelas. Unang hakbang sa tawiran. | *(walang boses)* |
| **277** | 19:23<br>9.2 s | Tumingala siya. Pumikit. | **ELIAS:** Hindi ko sila nailigtas. Pero may mga taong nagligtas sa akin. Ako lang ang huling nakaalam. |
| **278** | 19:33<br>1.2 s | Itim, kasabay ng pagpikit niya. Isang hinga. | *(walang boses)* |
| **279** | 19:34<br>5.0 s | Text card. Susunod ang NCMH hotline 1553 at ang end screen. | *(walang boses)* |
