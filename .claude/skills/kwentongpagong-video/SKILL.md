---
name: kwentongpagong-video
description: House workflow for every KwentongPagong video (Filipino emotional / inspiring animated stories, flat 2D bean characters). Use for any new storyboard, narration, video, teaser or thumbnail in this repo, so the character acting, voices, music, captions and pacing stay the same across all videos.
---

# KwentongPagong video workflow

Follow `reference/STYLE_BIBLE.md` for the look. This skill adds the rules the owner set while we made the videos.
Reply to the owner in Tagalog/Taglish.

## 1. Engine: always start from the acting engine
- **New stories (owner's choice since the Terms & Conditions trailer): use the characters and movement of section 1d**, engine `storyboards/images_terms/2d/`. The bullets below still say how people should act; their file and parameter names belong to the older engine.
- Running series keep their own cast and engine so nobody changes looks mid-series: Barangay Pag-asa (`images_pagasa/2d/`), KP, Trina and Gong (`images_views/2d/`).
- Copy `storyboards/anim_sample/2d/` (NOT an older `images_*/2d`) into `storyboards/images_<story>/2d/`. Then add the story's cast to `gfx.js`, its sets to `sets.js`, and its shots to `shots.js`.
- That engine has the character-acting features. Use them on every emotional shot (reference: `storyboards/anim_sample/2d/sample.js` and `animation_sample.mp4`):
  - `headRot`, `headDx`, `headDy`: head tilt, nod, sob bob, looking up. They move separately from the body.
  - `armsFront: true` draws the arms and hands over the face. Use it for covering the mouth, wiping tears, or a hand on the cheek.
  - `lerpPose(p, q, t)`: arms move smoothly between POSES. Never jump from one pose to the next. Rubbing or patting = oscillate between two poses with `sin`.
  - `_breath`: idle breathing always. Sobbing = fast shoulder shake (`|sin(sec*7.5)|`). A deep breath = a slow rise and fall before a change of heart.
  - `tears()`: animated drops from both eyes for every crying beat.
  - Walking in = alternate `legs: 'walk'/'stand'` with a small vertical bounce. Hugs = both characters lean in (`rot`), sway, and pat.
  - Expressions change on the beat, e.g. sob → closedSad (wiping) → hopeful (looking up) → laughcry (reunion).
  - Light tells the emotion: cool night-blue multiply for sadness, golden light rays and rising warm dust for hope.
- Camera on every shot: push-in, pan, pull-back. Crash zoom, shake and dutch angle for shouting. Hooks zoom into the main character.

- **Tears:** never draw long tear streams. Draw a wet lower lid, a small drop under the eye, and animated falling drops (`tears()` particles). The `anim_sample/2d/gfx.js` `tear()` already does this.

- **Framing: wide by default.** Keep characters full-body with the room in frame (canvas zoom about .75–1.1).
  - Get emphasis from slow push-ins and drifts, a small bump on a beat, and a pull-back at the end.
  - Use a close-up only for the hook and the single heaviest line of a scene, at most one or two per minute.
  - Check stills: heads and feet must be inside the frame. Reference: `storyboards/anim_sample/dialogue_test_wide.mp4`.

- **Smooth movement (owner's request):** new stories use section 1d. For work in the older look, start from the `storyboards/images_views/2d/` engine and render at **60 fps** (`FPS=60`, the default there; `video_views/encode.sh` keeps 60). It eases poses in, closes eyelids gradually, moves hands and head with the loudness of the voice, makes listeners nod, has slow sways in place of fast shakes, and dissolves softly when the place changes (`mixFrom`). No sudden pops, no jittery `shake`.

## 1b. Camera tricks (use them in every video, matched to the beat)

- **Never film a whole scene from the front at eye level.** Every shot gets a plan (`storyboards/images_terms/2d/ep1_cine.js`, `PLAN`): where the camera stands (left/right and height), how it travels, where the subject stands in the picture, what is out of focus near the lens. The subject stays pinned while the room slides behind it.
  - Dialogue: over-the-shoulder shots, look room on the side the person looks at. Fights: low, tilted, hand-held, sudden push. Power (villain): low angle. Small or lost: high angle, pull-back. Realisation: dolly zoom or very slow push. Private moments: from the doorway or through wet glass.
  - Each chapter has its own colour (`PAL`). Bright scenes keep contrast; faces stay readable in night scenes. Day scenes show day buildings.
  - No blank walls, counters or beds: shelves, books, photos, plants, curtains, wood slats, light strips.
Reference: `storyboards/anim_sample/camera_showcase.mp4`; code in `storyboards/anim_sample/2d/showcase.js` (copy the beat functions and the `post` effects).
| Trick | How (showcase.js) | Use it for |
|---|---|---|
| Flying camera (drone) | cam from high/wide (y ≈ -1700, z ≈ .45) easing down to the face | opening shot, establishing a place |
| Crash zoom + dutch angle | snap z ×2 in the first ~18% of the shot, r ≈ .07, decaying shake, boom SFX | hook, shock, sudden realization |
| Rack focus | render the scene to an offscreen canvas; blur scene vs a sharp foreground object, then swap | a letter, photo or phone that matters |
| Parallax truck / orbit | slide cam.x with slight r; blurred dark foreground posts move fast (`post: 'posts'`) | reflection, quiet crying, wiping tears |
| Dolly zoom (vertigo) | raise cam.z while setting character s = const / z (cam.y follows the head) | the moment the truth sinks in |
| Whip pan | big cam.x sweep out of scene A and into scene B with a 10-copy horizontal motion blur, whoosh SFX | time jump or change of place |
| Low-angle hero + crane up | low camera, character bigger, cam rises; sun rays and lens flare (`post: 'rays'`) | hope, decision, inspiring turn |
| Pull-back reveal | someone walks in, then cam pulls back and up to a wide, fade out | endings, reunions |
- Each video's hook uses at least one of: drone in, crash zoom, dolly zoom. Use a whip pan for each time jump. Use rack focus whenever an important object appears. End with a pull-back reveal.
- Do not overuse: change trick per beat, keep calm push-ins between them so the big moves land. Add whoosh/boom SFX in `mix.py` on fast moves.

## 1c. Sets, props and lighting (every scene must look polished)
Reference: `storyboards/anim_sample/scenery_showcase.mp4`; code in `storyboards/anim_sample/2d/scenery.js` (copy the helpers).
- **Light layer per scene**, drawn after the set. Positions are measured on a still at a reference cam, then turned into world coordinates with `toWorld`/`toScreen`/`at()`, so the lights follow the camera. Helpers:
  - `glow`: practical lights (lamps, candles, bulbs, sun, moon)
  - `rays`: sun, moon and doorway rays
  - `shaft`: window or lamp light beams
  - `motes`: dust and embers
  - `grade`: multiply or soft-light colour grade
  - `flick`: candle and lamp flicker
- **Polish pass on every frame:** `polish(g, floorY)` adds bloom, floor contact shading and a soft vignette. Never leave a scene flat.
- **Set dressing to fill empty areas:**
  - `plant`: potted plants
  - `pole` + `wires`: power lines outside
  - `bulbs`: string lights
  - `cloud`
  - `dapple`: leaf shadows
  - `parol`: Christmas
  - `lamp`: bedside lamp on a nightstand
  - plus railings and foreground props
- **Framing:** No big blank walls or empty floors. Reframe (z/y) to show the detailed parts of the set, and dress whatever is still empty.
- **Choose the light by mood and time:**
  - morning window shaft + dust (hope, new day)
  - noon sun + clouds + leaf shadows
  - golden hour sun + rays + water sparkles (love, endings)
  - blue hour + city lights (longing)
  - warm pendant cones (cosy talks)
  - midnight blue + fairy lights + moon shaft + bedside lamp (alone at night)
  - rain + neon + puddle ripples (heartbreak)
  - moonlight + candle flicker (wake, grief)
  - church rays + candles (prayer)
  - doorway glow + parols (Pasko)
- **Check:** after rendering, look at a still of every set. If any scene looks plain or flat, add dressing and light before sending.

- **Series "Barangay Pag-asa":** read `storyboards/barangay-pag-asa.md` first (cast, street, episodes, what not to reveal). Start from `storyboards/images_pagasa/2d/`, not from `anim_sample`.

## 1d. Characters and movement (approved look; default for new stories)
Look at these first: `storyboards/images_terms/locations/cast_1.jpg` to `cast_3.jpg`, `storyboards/images_terms/terms_movement-sample_16x9.mp4`, `storyboards/video_terms/terms-and-conditions-trailer_169.mp4`.

**Character design** (`CAST` and `figure()` in `images_terms/2d/cast.js`)
- KwentongPagong round head, big eyes and blush, on a grown-up body: neck, shoulders, real clothes, shoes. Dark outline.
- Arms and legs are straight, clean tubes of even width with one joint; hands are plain circles. No fingers, no noodle limbs (the owner rejected both).
- One person = one line in `CAST`: height `h` in cm, `skin`, `hair` + `hc`, `top` (shirt, cardigan, dress, hoodie, polo, stripe, blouse, suit) + `c1`/`c2`, `skirt`/`shorts`, `shoe`, and one or two marks people remember (`stubble`, `beard`, `glasses`, `shawl`, `ring`, `scar`, `mole`, `streak`, `bags`, `ear`).
- Every new story gets NEW people: different height, age, skin tone, hair silhouette and main colour, recognisable as a silhouette. Do not reuse the Terms & Conditions cast (Rey, Alma, Lorna, Jia, Grace, Mila, Ino, Lia, Nena, Dario, Aling Cion, Arvin, Ms. Vera) outside that series.
- Send a cast sheet for approval before animating a new cast. Marks and worn props stay on the same side in every shot (check the earpiece, ring, bag).

**Movement** (`A()` in `trailer.js`, `key`, `walk`, `blink` in `moves.js`; 60 fps)
- Joints: elbows and knees bend by two-bone reach (`ik`); give the hand target, the elbow follows. `el`/`er: -1` turns an elbow that sticks out like a wing.
- Hand poses in `HP`: rest, chest, clasp, heart, ear, mouth, tablet, offer, offerL, open, lap, beg, point, fists. Write them as keys, `pose: [[-9, 'rest'], [.7, 'heart']]`; they flow into each other in about .6 s and the two hands never move at exactly the same time.
- Never still: breathing, small weight shift, blinks. Change expression under a blink: `ex: [[-9, 'smile'], [1.1, 'cry']]`.
- Follow-through: head, hair and skirt arrive a little after the body.
- Weight: the standing foot stays planted, its leg straight; only the swinging leg bends. Knees give way in grief, the body rocks back when catching a child, a hug has a lean-in and a sway.
- Walks fit the person: calm adult, skipping child, running child, tired mother.
- Emotion: `tremble` for held-back crying, `drip` for drops rolling down the cheek (never streams), `look` and `tilt` so people react to each other. `legs: 'sit' | 'kneel'`.
- Mouth follows the recorded voice (`trailer_voice.js`, made by `video_terms/clean.py`). Listeners keep acting.

**Picture**
- Sets are real rooms in metres (`stage.js`, `locations.js`): perspective, light and shadow, floor reflection, living details (rain, laundry, steam, dust).
- `drawScene` keeps people sharp over a softly blurred room, with a blurred object in front, shade and a coloured rim light from the scene's lamp. Slow push-in on every shot; medium shots and close-ups carry the emotion here.
- Both sizes are framed separately: `s: [16:9, 9:16]`, `q`, `xv`.

**Checks before sending**
- Stills of every shot in both sizes: `AR=169|916 node trailer.cjs stills <dir> id@sec …`. Look for wing elbows, seated-looking walks, hidden faces, floating props.
- No sudden jump between frames inside a shot, except planned glitches and flashes.

## 2. Storyboard
- **Story arc on every video, interviews included** (owner: "masyadong boring, make it engaging, may hook, may build up, may final ending"):
  - **Hook (0:00-0:15):** the most painful line plus an unanswered question shown on screen (reference: the angry reply with the cursor shaking on SEND, "ISE-SEND KO BA?"), then the title. Do not answer it until past the middle.
  - **Build-up:** light start, a surprise or scare in the first minute, then each scene harder than the last; return to the hook question at the lowest point, answer it, then the heaviest line.
  - **Final ending:** close the story with a callback to the beginning (reference: 2 VIEWS becomes 3, "IKAW ANG PANGATLO.", WAKAS). A teaser for the next work goes before the ending, never last.
  - Never more than about 15 s of people only sitting and talking: act out what they tell (flashback room, clock, counter, inserts). Cut pleasantries. Reference: `storyboards/images_views/2d/shots.js` (STORY CUT).
- **Length:** 3–5 min as asked. One shot per narration line, each ~4 s.
- **Hook:** an intense, curiosity-driving opening. Sensitive topics are handled gently, with no graphic content.
- **Sets:** detailed sets, and props held in the hands.
- **Deliverables:**
  - `storyboards/<story>.md` and the storyboard pages from `build_docs.py`
  - `<story>_narration.txt`: ElevenLabs v3 emotion tags only, no titles or speaker labels
  - `<story>_dialogue.txt`: labels for Text to Dialogue that always show gender and age: `NAME (BATANG LALAKI / BATANG BABAE / LALAKI / BABAE / MATANDANG LALAKI / MATANDANG BABAE, age):`
  - In the one-voice script, put a voice tag at every change of speaker, e.g. `[very old man, weak trembling voice]`. Pattern: `V` in `storyboards/video_pagasa/captions.py`.
- **ElevenLabs script format:** no character names. The bracket holds only age, kind of voice and emotion: `[55-year-old man, deep voice, shouting angrily] Rey! …`. One line per speaker turn, parts under 4,800 characters, numbers in words.
- **The look follows the story:** a sick, tired, poor or older character must look it, and change step by step across scenes (Soft Mode `STAGE` in `ep1.js`: pale, then bonnet, then hospital gown and hollow eyes). Shots from behind and memories must match their own time.

## 3. Video (after the owner uploads the ElevenLabs mp3, voice "Pio – Friendly")
1. **ASR:** Whisper word timings, then map each line to a shot.
2. **Voices:** keep the owner's take exactly as recorded: no pitch, formant, speed or EQ change (owner's rule since the Barangay Pag-asa trailer). Only cut the pauses, add short fades and level the volume, as in `video_pagasa/clean.py`. Build converted character voices (`voices.py`) only if the owner asks. Never clone a voice.
   - The speaking character's mouth follows the recorded voice (`voice.js`, `TALK` in `images_pagasa/2d/anim.js`).
   - narrator = Pio as-is
   - old woman / old man: lower or tremulous
   - woman: higher pitch and formants
   - child: highest
3. **Timing:** `clean.py` → timeline. No dead air (pauses ≤ ~1 s).
4. **Acting:** every shot's motion matches the narration line, using the acting features above.
5. **Music:** `mix.py` uses my own original score (`compose.py`), sad → hopeful, ducked under the voices ("balance lang", voices clearly louder). No music under shouts.
   - If the owner gives a track: use it unaltered, keep it out of git, and warn about copyright. Never alter copyrighted music to dodge detection.
6. **Sound effects:** small SFX that match the actions.
7. **Captions:** KWENTONGPAGONG logo (**always top LEFT**) + word captions (`_kp.mp4`). Story tags such as RECORDING 001 go top RIGHT in 16:9, never under the logo. **Send the owner only the `_kp` version** (a plain copy was mistaken for the finished video); make the plain one only when asked.
   - **Always use `storyboards/captions_lib.py`** (`HDR`, `logo`, `cap`, `chunk_line`, `cta`). The owner chose small Bebas Neue captions (film-subtitle look) for all new videos; never go back to Bungee or change the size unless asked:
     - 9:16: Bebas Neue 130 at (540,1500)
     - 16:9: Bebas Neue 106 at (960,950)
     - Logo: Bebas Neue 112 (9:16) or 84 (16:9), with the yellow bar sliding in
   - Uppercase, 2 words per chunk (1 when the word ends a phrase), fade and blur in. Burn with ffmpeg `ass=…:fontsdir=storyboards/video_lola/fonts`.
   - Never draw captions or the logo in the canvas, and never change the size. This also applies to teasers and tests.
8. **Encode:** `encode.sh`, two-pass, under 100 MB.
   - **Every video is delivered in BOTH 16:9 (1920×1080) and 9:16 (1080×1920)**, each with logo + captions (`_kp`). Plain versions only when asked.
   - **YouTube and Reels have the SAME length** (owner's rule): same shots, same lines, same order and timing, from one timeline. No shorter Reels cut unless asked; only the framing differs.
   - Re-render the shots for each frame size. Never just crop one into the other.
   - Keep one engine copy per aspect, e.g. `2d/` (9:16) and `2d_169/` (16:9), by setting `W`/`H` in `gfx.js`. See `storyboards/images_recitation/2d` and `2d_916` for how inserts, overlays and the per-shot zoom factor were adapted.
   - Captions and logo need their own `.ass` for each size:
     - 16:9: PlayRes 1920x1080, Bebas Neue 106 at (960,950)
     - 9:16: PlayRes 1080x1920, Bebas Neue 130 at (540,1500)
   - Check frames of both versions so faces and key props are in frame.
9. **Check:** look at frames of every shot before sending. Say that the audio could not be listened to.

## 3b. Every video ships as a full package (always, without being asked)
When a video is finished, also deliver, in the same turn:
0. **End screen on every video:** append `storyboards/endscreen/endscreen_16x9.mp4` or `endscreen_9x16.mp4` (8 s, simple film-credits look chosen by the owner: "THANK YOU / FOR WATCHING", thin red line, "Subscribe · KwentongPagong", on 9:16 "Follow · KwentongPagong"). No question or "I-comment" text card before it (owner). Leave about 2 s between the last shot and the end screen: let the last picture or card stay, fade, ~1 s of black while the music rings out, then fade the end screen in (0.6 s). Never cut straight to Follow/Subscribe (owner).
   - Add it to both the `_kp` and plain versions, after the story's fade.
   - Tell the user to set the YouTube end-screen elements over the last 8 s. The 16:9 version has two empty frames on the right for video elements.
1. **Thumbnails:** 16:9 (1920×1080) and 9:16 (1080×1920), in the house thumbnail style (section 4).
2. **Teaser, up to 15 seconds:** 16:9 and 9:16, with logo and captions:
   - Intense hook clip, then the twist or curiosity line.
   - End on the thumbnail card with push-in, white flash, boom and "▶ PANOORIN ANG BUONG KUWENTO".
   - Hard cap 15.0 s. Trim the lines rather than going over.
3. **YouTube description**, with timestamps from the timeline, and copy-ready tags.
4. **Facebook/Shorts caption.**
Commit all of it, then send the videos, thumbnails and teasers with SendUserFile.

**Pacing check, before every render** (the owner found 39% speech too slow and boring):
- Speech fills about 60% of the running time or more. Measure it from the timeline: total line length / total length.
- A cut lands about 0.15 s before the line and 0.3 s after it. Only a few chosen emotional beats may hold for 1 to 1.5 s.
- Silent shots 1.5 to 3 s. Drop a silent shot or a repeated joke that adds nothing new.
- A shorter tight episode beats a slow one padded to 15 minutes. Example code: PACE in `storyboards/images_terms/2d/ep1.js`.

- **Trailers must be cut like trailers** (owner, Time of Death: Tomorrow): about 1:30 to 2:00, not a short episode. Hook in the first 10 s, 60 to 90 cuts averaging ~1.3 s, no full scenes; jump pauses with punch-ins, run a line over other pictures, 3 or 4 short question/statement cards (2 to 6 words), one breath of silence, a rapid flash montage before the last line, the title, then a last sting that turns the hook around. Every cut should raise a question and none is answered. Drums, slams and hard stops on the cuts.
- **Mystery and trailer music needs a real score, not ticks and drones** (owner found that boring): one 4-note theme that never resolves, heard small first (music box), then cello, horns, full orchestra and choir; string ostinato and war drums that speed up; chords that climb by half steps; dead silence before the key line. Use sampled instruments: `apt-get install fluidsynth fluid-soundfont-gm` (FluidR3, MIT licence, safe to monetize) with `storyboards/video_tod/fast/music.py` as the pattern. **It must be seamless and keep people on the edge of their seats** (the owner sent back a first orchestral version that jumped from section to section): one pulse for the whole trailer, and `edit.py` snaps the cuts to that beat; layers fade in and out over the pulse instead of separate cues; chords move by single steps over a bass that barely moves; one long hall reverb so every ending rings into the next scene; breath-like swells that land on the cuts; an endless rising tone (Shepard) under the chase; quiet start, loud peak. No hard gates, no moving loudness leveller: music level may change at most ~3 dB per 0.1 s, and pauses under 0.8 s count as talking. In a trailer the voice sits 9 dB above the sound (13 for whispers), and the 1 to 4 kHz band of the music dips while someone talks. Check the words with the speech checker on the finished mix. New sound on a finished video: `remux.sh`. Reuse rendered shots and lines (`storyboards/video_tod/fast/` is the pattern: edit.py, cut.py, mix.py, captions.py, encode.sh).
- **A prop is always in a hand.** Never place a phone as a loose object near a face. Use `fig: { tel: { s: 1 } }` (phone at the ear, elbow out, fingers around it) or `tel: { s, low: 1 }` (held in front of the chest; `pic: 1` shows photos) in `images_terms/2d/cast.js`. The phone stays in the hand between shots, and the eyes stay visible.
- **No sentences on black.** No text card that repeats a line or sums up the story, and none before the end screen. Show a picture instead; the title, place and time labels, and captions stay. Last shot, 2 s of black, end screen.
- **Voices stay dry.** No reverb, hall or "room" effect on any voice (the owner found it too echoey). Music and scene sounds may have a hall; voices never. Phone voices get only the narrow telephone filter.

## 4. Thumbnails, teasers, posts

- **Series episodes:** the series name and episode number are on the thumbnail, the title card and the YouTube title (e.g. TERMS & CONDITIONS Episode 1: SOFT MODE).
- **Thumbnails:** `storyboards/thumbnails/story/` (per-story layout and set). Title in Titan One (condensed .86), cream → gold, brown extrude, dark outline, orange glow. Warm golden light and bokeh. Keep earlier wording. Make both 16:9 and 9:16.
- **Teasers:** up to 15 s, always made, both 16:9 and 9:16. `storyboards/teasers/*_teaser.py`: hook clip + twist clip + thumbnail card with push-in, white flash, boom and "▶ PANOORIN ANG BUONG KUWENTO". Logo and captions included. To keep memory low, feed one ffmpeg input per segment.
- **Feed posts / polls:** same warm thumbnail theme unless asked otherwise.

## 5. Always
- Commit and push to the session branch with the trailer lines. No PRs unless asked.
- Never put the owner's email or personal details in files or external requests.

## 6. Movie look for 16:9 (when the owner asks for "pang-movie" / cinematic)
Reference: `storyboards/images_pagasa/2d/` (`WX` in `shots.js`, `softBg` / `wet` / `film` in `main.js`).
- 2.35:1 bars, teal shadows and amber highlights, bloom, grain, anamorphic streaks.
- Subjects on the thirds with look-room, never dead centre by default. Negative space for loneliness.
- Shallow focus (`dof`), out-of-focus foregrounds (`fore`: heads, jars, leaves, door frames, grilles), a motivated `key` light, wet-street reflections at night.
- Medium shots and close-ups carry the emotion here, mixed with wides. This overrides "wide by default" for film-style pieces only.
