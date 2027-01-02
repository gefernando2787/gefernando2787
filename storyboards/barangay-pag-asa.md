# Barangay Pag-asa: series bible

Season 1: 10 episodes, about 5 minutes each. One place, a different lead per episode.
Tagline: "Lahat may kuwento. Hindi mo lang tinatanong."

**Engine for every episode:** copy `storyboards/images_pagasa/2d/`. It holds the cast (`gfx.js`, first block of CAST), the street and the house interior (`sets.js`: `brgy`, `loob`), and Bagal the turtle (`bagal()`). One engine renders both sizes: `AR=916` or `AR=169`.

## Cast (keep the same looks)
| Key | Character | What everyone thinks | The truth |
|---|---|---|---|
| `baby` | Aling Baby, 58, sari-sari store | Sakim, "Bawal ang utang" | Secretly cancels the debts of the poorest |
| `cora` | Tita Cora, 52, always with a fan | Tsismosa | Alone, afraid of a quiet house |
| `tonyo` | Mang Tonyo, 60, tricycle PAG-ASA 08 | Masungit | Looks for the daughter he threw out |
| `lira` | Lira, 27, newcomer | "Kabit" | Escaped a violent husband |
| `popoy` | Popoy, 8, Lira's son | Doesn't talk | Stopped talking out of fear |
| `dante` | Kap. Dante, 50 | Puro porma | Pays for the ambulance himself |
| `jepoy` | Jepoy, 19 | Walang mararating | Studies at night under the street lamp |
| `tess` | Ma'am Tess, 65, retired teacher | Mataray | Slowly forgetting |
| `ising` | Lolo Ising, 78, waiting shed | Sira ang ulo | Has waited there for 30 years |
| `bong` | Bong, 35, just released | Magnanakaw | Took the blame for his brother |
| `sino` | The woman at the end (silhouette only) | | Joy / Ligaya, 35. Keep her face hidden until the end of Ep 9 |

## The street (`brgy`, world x)
Waiting shed -2700 · Lira's house (no. 7) -1500 · store 0 · street lamp 730 · house no. 15 at 1650 (burns in Ep 6) · barangay hall 2950.
`o.time`: day, gold, dusk, night, storm, dawn. `o.flood`, `o.fire`, `o.trikeX`.

## Episodes
Full plot, truth timeline, clues and cliffhangers: **`barangay-pag-asa_season1-plot.md`** (mystery drama; every episode opens on the previous cliffhanger).

1. Ang Bagong Lipat (Lira) · 2. Ang Listahan (Baby) · 3. Ang Tambay sa Kanto (Jepoy) · 4. Ang Tsismosa (Cora) · 5. Ang Pasahero (Tonyo) · 6. Ang Dating Preso (Bong) · 7. Ang Guro na Nakakalimot (Tess) · 8. Ang Kalabog (everyone) · 9. Ang Bagyo · 10. Ang Waiting Shed (finale)

The trailer's last scene ("'Tay?", both men turn) is the end of Ep 9. The answer, in Ep 10 only: both of them.
Domestic violence is never shown on screen; only the knocking and the silhouette.

## Trailer (3:00)
Scripts: `barangay-pag-asa-trailer_narration.txt` (one voice) and `_dialogue.txt` (labelled). Build: `images_pagasa/2d/export.mjs` → `video_pagasa/` (`compose.py`, `mix.py`, `captions.py`, `encode.sh`).
When a narration arrives, cut it to `video_pagasa/audio/<shot>.wav`, change `d` in `shots.js`, and rebuild: the score and sound effects follow the timeline.

| Shot | Start | Sec | Who | Line |
|---|---|---|---|---|
| a1 | 0:00.0 | 3 | title card |  |
| a2 | 0:03.0 | 3.2 | SFX / music |  |
| a3 | 0:06.2 | 3 | LIRA | Huwag kang gagalaw, anak. |
| a4 | 0:09.2 | 2.4 | LALAKI | LIRA! BUKSAN MO 'TO! |
| a5 | 0:11.6 | 2.2 | SFX / music |  |
| a6 | 0:13.8 | 2.6 | CORA | Hoy. Subukan mo. |
| a7 | 0:16.4 | 5 | NARRATOR | Isang gabi… buong barangay ang humarang sa pinto niya. |
| a8 | 0:21.4 | 2.6 | title card |  |
| a9 | 0:24.0 | 4 | NARRATOR | …sila mismo ang gustong magpaalis sa kanya. |
| b1 | 0:28.0 | 3.2 | title card |  |
| c1 | 0:31.2 | 6 | NARRATOR | Sa Barangay Pag-asa… lahat, magkakakilala. |
| c2 | 0:37.2 | 3 | BABY | Bawal ang utang! Bukas, puwede. |
| c3 | 0:40.2 | 2.8 | TONYO | Sakay na! Bilisan n'yo! |
| c4 | 0:43.0 | 3 | CORA | Alam n'yo na ba? |
| c5 | 0:46.0 | 3.6 | NARRATOR | Kapag may dumating na bagong mukha… |
| c6 | 0:49.6 | 3 | NARRATOR | …may kuwento na agad sila. |
| d1 | 0:52.6 | 2.2 | CORA | Kabit 'yan. Sigurado. |
| d2 | 0:54.8 | 2.2 | DANTE | Walang mararating 'yan. |
| d3 | 0:57.0 | 2.4 | BABY | Magnanakaw 'yan! |
| d4 | 0:59.4 | 2.4 | CORA | Sira na ang ulo niyan. |
| d5 | 1:01.8 | 2.2 | TONYO | Napakasakim! |
| d6 | 1:04.0 | 2.8 | title card |  |
| d7 | 1:06.8 | 3.4 | title card |  |
| e1 | 1:10.2 | 3.2 | NARRATOR | May mga utang… |
| e2 | 1:13.4 | 3.4 | NARRATOR | …na siya mismo ang bumura. |
| e3 | 1:16.8 | 4.2 | NARRATOR | May pangarap na nag-aaral… sa ilalim ng poste. |
| e4 | 1:21.0 | 4.6 | NARRATOR | May tsismosang takot lang pala… sa tahimik na bahay. |
| e5 | 1:25.6 | 2.2 | NARRATOR | May amang hinahanap… |
| e6 | 1:27.8 | 4.2 | NARRATOR | …ang anak na siya mismo ang nagpalayas. |
| e7 | 1:32.0 | 3.8 | TESS | Sino… sino nga ulit ako? |
| e8 | 1:35.8 | 3.8 | NARRATOR | May batang… tumigil nang magsalita. |
| e9 | 1:39.6 | 2.2 | NARRATOR | At may matandang… |
| e10 | 1:41.8 | 2.2 | NARRATOR | …tatlumpung taon nang naghihintay… |
| e11 | 1:44.0 | 2.4 | NARRATOR | …sa iisang upuan. |
| e12 | 1:46.4 | 3.6 | ISING | Darating siya. |
| f1 | 1:50.0 | 3 | title card |  |
| f2 | 1:53.0 | 3 | SFX / music |  |
| f3 | 1:56.0 | 2.2 | DANTE | LUMIKAS NA KAYO! |
| f4 | 1:58.2 | 2 | SFX / music |  |
| f5 | 2:00.2 | 2.4 | BABY | May tao pa sa loob! |
| f6 | 2:02.6 | 2 | SFX / music |  |
| f7 | 2:04.6 | 2.6 | SFX / music |  |
| f8 | 2:07.2 | 2.2 | CORA | Lira! Nasaan ang anak mo?! |
| f9 | 2:09.4 | 2.2 | LIRA | POPOY! |
| f10 | 2:11.6 | 3 | SFX / music |  |
| f11 | 2:14.6 | 3.8 | NARRATOR | Ang mga taong hinusgahan nila… |
| f12 | 2:18.4 | 3.4 | NARRATOR | …sila ang magliligtas sa lahat. |
| f13 | 2:21.8 | 4 | NARRATOR | At ang batang hindi nagsasalita… |
| f14 | 2:25.8 | 2.6 | NARRATOR | …magsasalita na. |
| g1 | 2:28.4 | 1.2 | title card |  |
| g2 | 2:29.6 | 8 | NARRATOR | Barangay Pag-asa. Lahat, may kuwento. Hindi mo lang tinatanong. |
| h1 | 2:37.6 | 4.2 | SFX / music |  |
| h2 | 2:41.8 | 3 | SFX / music |  |
| h3 | 2:44.8 | 2.6 | BABAE | …'Tay? |
| h4 | 2:47.4 | 3.4 | SFX / music |  |
| h5 | 2:50.8 | 3.8 | title card |  |
| h6 | 2:54.6 | 5.4 | title card |  |
