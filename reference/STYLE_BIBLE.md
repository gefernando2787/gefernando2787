# Style Bible: "2D Bean Characters in a 3D World"

The house style for all future videos. It comes from a frame-by-frame study of the reference video
(59 s, 1080×1920, 30 fps, "the samurai bomb that wouldn't go off") and four reference screenshots
(rooftop at night, the captain's tent, a bank vault, a gold mine).

- Timeline sheets (3 frames per second, with timestamps): `frames/timeline_*.jpg`
- Full-resolution detail frames: `frames/detail_closeups.jpg`
- Reference screenshots: `screenshots/01–04_*.jpg`

---

## 1. The look in one sentence
Flat, hand-drawn **2D "bean" characters** with thick black outlines are composited into **rich,
game-engine-quality 3D environments** (PBR textures, volumetric haze, bloom). The characters pick
up the scene's light and cast soft shadows, so they feel *in* the world, not pasted on it.

---

## 2. Format and delivery
| Item | Spec |
|---|---|
| Aspect / resolution | 9:16, 1080×1920 |
| Frame rate | 30 fps |
| Length | about 60 s (this reference runs 59.07 s) |
| Audio | fast male narration about 3 words per second, loudness about −20 dB mean, −5 dB peak |
| Captions | **one word at a time** (sometimes 2–3 words), burned in (see §8) |
| Ending | hard punchline frame (an explosion or a reveal) with no outro, so it loops cleanly |

---

## 3. Characters: how they are built

### 3.1 Body anatomy (every character)
- **Head:** a large circle, off-white or cream (about `#F3EEE8`), with a **thick black outline**
  (about 7–9 px at 1080 wide). The head is roughly as wide as the body. A soft grey or blush
  gradient sits on the shadow-side cheek.
- **Body:** a **bean or egg shape** a little narrower than the head, filled with *textured* clothing
  (vertical pinstripes, brocade, armor lames with dot rows, knit). It has the same thick outline.
- **Limbs:** **single thin black lines**. The arms are stick lines ending in a small round nub or a
  simple mitten hand. The legs are long, about **1.2–1.4× the body height**, with tiny flat feet.
- **Proportions:** head 1 : body 1.1 : legs 1.3. A full figure is about 4 head-heights tall.
- **Face (minimal):** thick dash eyebrows, dot eyes or half-lidded eye lines, and a small mouth.
  There is no nose. The ears show only on profile turns.
- **Hair:** solid black shapes with white scribble strand lines (the topknot style), or a
  shaved-pate *chonmage* with a small black block on top.
- **Turns:** characters are drawn in front, 3/4 and profile views, and they lean into actions.

### 3.2 Expression library (used constantly, one per narration beat)
| Emotion | How it's drawn |
|---|---|
| Smug / scheming | half-lidded eyes, one brow raised, a small smirk (the hero's default) |
| Shock | big white circle eyes with tiny pupils, a round open mouth, plus little "shock tick" lines beside the head |
| Nervous | a **blue sweat drop** on the temple, a wavy mouth |
| Pain / strain / big laugh | `> <` squint eyes |
| Anger | a red **cross-vein mark** on the forehead, furrowed brows, gritted teeth |
| Menace | **glowing red eyes**, a toothy grin, red ground-crack glow underneath |
| Joy / greed | a wide open grin with teeth, glints in the eyes (the robber, the gamblers) |
| Sleep / faint | the body tips over horizontally, eyes as lines |
| Embarrassed | a soft grey blush ellipse on the cheek |

### 3.3 Costume = character identity (one strong silhouette each)
| Character (reference) | Costume details |
|---|---|
| **Hero / inventor** | a **mint-teal pinstripe** robe, a brown diagonal strap with a gold buckle, a white tied bow at the chest, a black topknot with **gold hairpins** |
| **Captain** | a **purple brocade** robe with a cream collar inset, a **red sash with a bow**, a wide black brim hat with a red tasseled crown and a **green feather plume**, a goatee |
| **Samurai grunts** | **red/orange lamellar armor** with rows of gold dots, a shaved pate, sometimes a headband or eyepatch |
| **Boss of the bet** | a jingasa hat, a teal robe with a **gold bead necklace** |
| **The big guy** | black lacquered armor with gold trim and a **kabuto with giant gold antlers** |
| **Swordsman** | a tall white conical hat, a white robe with a red patterned stripe |
| **Gate guard** | a black uniform with white straps and a red-topped cap |
| **Robber** (screenshot 3) | an orange prison jumpsuit, a black eye mask, a headlamp band, brown hair tuft, cash stuffed in pockets |
| **Miner** (screenshot 4) | a mustard knit beanie, a teal sweater, eating a sandwich |

**Rule:** each character has one **signature color block** (teal, purple, orange, red) that stays
readable at thumbnail size. Background extras reuse the costume set with small variations.

### 3.4 How characters sit in 3D
- Soft **contact shadow** under the feet, plus a cast shadow that matches the scene's key light.
- **Light tint:** warm orange on the fire side and cool blue on the moon side. The cream head
  takes a subtle gradient from the scene.
- The outline stays pure black and never takes on the lighting.
- Characters interact with real 3D props: they hold the bomb, sit on benches and barrels, stand on
  rugs and stone.

---

## 4. Environments and textures
Stylized realism: game-engine quality with slightly chunky, readable shapes and PBR materials
(stone, wood grain, fabric weave, metal).

| Set | Key details |
|---|---|
| **Night battlefield / camp** | deep navy sky, soft volumetric clouds, a **huge full moon with bloom**; grassland, dirt paths with ruts, tents, black and white clan banners (*nobori*), spears, wooden benches, barrels, cooking pots on tripods, **campfires** with stone rings and smoke columns |
| **City wall / rooftop** | sandstone blocks, tiled walkway, crenellations; a village below with **warm-lit windows** |
| **Captain's tent** | cream/lavender canvas with **bamboo poles**, a **red carpet with a navy border and gold floral medallion**, a red armor stand, a folding screen with green mountains, braziers with glowing coals, stacked red chests, a scroll, a clan crest plaque above a window |
| **Gate interior** | warm amber stone vault, hanging paper lanterns, a studded wooden door |
| **Bank vault** (screenshot 3) | a round gold vault door with 4 dials and an "OPENS 9:00 AM MON" plate, a gold safe-deposit wall, a money cart, sacks, a cracked floor medallion with a hole punched through |
| **Gold mine** (screenshot 4) | timber support beams, a hanging red lantern, a candle sconce, a **sparkling gold vein** in a cracked wall, wooden crates ("CANDLES 40 LBS"), a coffee pot on a camp stove, a tin cup, salt and pepper shakers, a tree-stump seat |

**Prop rule:** every set is dense with **period-specific, story-relevant props**, and crate labels
and signs carry small jokes or details. The hero prop (the bomb, the gold, the vault) always gets
the brightest value in the frame.

---

## 5. Lighting
- **Night formula:** cool blue-navy ambient (moon) plus a **warm orange key** from practical
  lights (fire, torches, lanterns, windows). The warm and cool contrast is the signature.
- **Bloom** on the moon, the fire, the sparks and the gold. **Ground haze** glows orange near fires.
- **Moon as halo:** the camera places the full moon right behind the hero prop or head (0:07–0:09:
  the bomb held up in front of the moon reads as a black ball inside a white disc).
- **Interiors:** soft top light from the canvas, warm practicals (braziers, lanterns), saturated reds.
- **Mine / vault:** a monochrome warm amber or gold palette with a god ray or dust beam and
  floating particles.
- **Day finale:** a bright blue sky with white clouds, sun flare and backlit dust; the explosion is
  the brightest thing in the whole video.
- Shallow **depth of field** on close-ups (the background softens). A subtle vignette.

---

## 6. Camera (virtual 3D camera, almost never static)
| Move | Where it's used (timecode) |
|---|---|
| **Ground-level follow** of a rolling object, lens about 20 cm off the ground | 0:01–0:03, the bomb rolls toward the camp |
| **Drone rise and fly-over** (pulls up from the characters into an aerial, then flies forward) | 0:04–0:06, the scale of the 10,000-man camp out to the city |
| **Crane down into a close-up**, with the head entering huge in the foreground | 0:06.3 |
| **Slow push-in** on the hero with the prop | 0:07–0:09 (rooftop) |
| **Gentle arcs / orbits** around a two-shot, with a cut to the over-the-shoulder reverse | 0:09–0:17 (tent) |
| **Low wide hero** shot, then a step in | 0:20–0:24 (campfire) |
| **Medium close-up push** as a character approaches the lens (perspective distortion) | 0:26–0:32 |
| **Snap dolly to an extreme close-up** on the reveal (the pot of gold fills the frame) | 0:38–0:39 |
| **Low angle on impacts** (sword or hammer at camera height) | 0:32–0:35, 0:40–0:44 |
| **Isolated cutaway orbit** of the hero prop, with an exploded view | 0:44–0:53 |
| **Push past and reveal** (the prop drifts away, revealing the next set) | 0:53 |

- The lens feels **wide (about 24–28 mm)**: characters near the camera bulge slightly, which adds comedy.
- **Framing:** the hero head sits in the **upper-middle third**. The lower third stays clear for captions.
- **Reveal grammar:** wide (where) → medium (who) → close-up (reaction) → insert (prop).

---

## 7. Editing and transitions
- Hard cuts in the reference fall at: 0:00.8, 0:12.4, 0:15.8, 0:19.6, 0:32.3, 0:35.4,
  0:39.1, 0:49.3, 0:54.3, and a white flash at 0:57.5.
- The camera moves **between** cuts, so every 3–6 s shot still feels like it changes every second.
- **Quick dissolves (about 0.3 s)** for time skips and location changes (tent → gate → hill, 0:18–0:19).
- **Whip pans / camera fly-throughs** for continuity jumps.
- A **white flash frame** for the explosion, cutting straight to the payoff wide.
- One visual beat per caption word: a new expression or action arrives about every 0.3–0.7 s.

---

## 8. Captions

> **Current house captions (all new videos):** small Bebas Neue, 2 words per chunk, 106 at 16:9 and 130 at 9:16, always from `storyboards/captions_lib.py`. This overrides the older caption notes in this document.
- A heavy rounded sans-serif (Montserrat ExtraBold / Black or similar), **white fill with a thick
  black stroke** and a soft shadow.
- **1–3 words on screen at a time**, timed to the voice, with punctuation kept ("go off.", "explode?").
- Placement: **horizontally centered, about 62–70 % down the frame**, under the character's face and
  above the feet. Size about 65–75 px cap height at 1080 wide.
- No animation beyond the hard swap word to word.

---

## 9. FX library
- **Sparks:** orange particle bursts on metal impacts (the sword, the hammer).
- **Lightning:** white-blue electric arcs plus **ground crack decals** (0:44).
- **Crack decals** with a red glow for menace (the hammer guy).
- **Fuse:** a sparkling glowing tip with small embers.
- **Exploded view:** the prop halves separate vertically and fragments float in slow motion (0:45).
- **Explosion:** a white flash, then an orange **mushroom fireball** with a dark smoke rim (0:57.7).
- Smoke columns from campfires, floating dust motes, glints on gold coins.
- Cartoon 2D symbols on characters: sweat drops, shock ticks, anger veins, ZZZ.

---

## 10. Story and pacing formula (about 60 s)
| Time | Beat | Reference |
|---|---|---|
| 0–3 s | **Hook: action plus paradox** in the first sentence | "He rolls the bomb into the enemy camp… but makes sure it *wouldn't* go off." |
| 3–9 s | **Stakes and scale** (aerial) | 10,000 samurai, they attack at sunrise |
| 9–18 s | **Backstory / setback** with comedy dialogue | the captain rejects the bomb: "Get out of my tent." |
| 18–20 s | **Plan in motion** | he sneaks out and rolls it |
| 20–44 s | **Escalation ladder**, each attempt bigger and funnier | they dive, nothing; a guy picks it up; it's a dud; something good inside; the sword snaps; the whole camp bets; another swing; thunder |
| 44–53 s | **Explainer cutaway** (how it works) with a real-object comparison | wooden tube, the fuse wrapped like thread on a spool |
| 53–59 s | **Payoff**: the clock runs out on the biggest attempt | the biggest guy lifts the hammer… boom; the hero watches from the wall |

- Narration: past or present tense storytelling, short punchy sentences, a question as a mini-cliffhanger ("So what's in there?").
- Comedy comes from **reaction faces, crowd gags (betting), and escalating force**.

---

## 11. Crew checklists (use these when planning each video)

**🎬 Director**
- [ ] Hook in sentence 1: a visible action plus a twist
- [ ] Escalation ladder of 4–6 attempts, each bigger
- [ ] Explainer cutaway with an everyday-object comparison
- [ ] Payoff on the final frame, built to loop
- [ ] Every character has one signature color and silhouette

**🎥 Camera**
- [ ] No locked-off shots: push, arc, follow or crane on every shot
- [ ] At least one ground-level follow, one drone reveal, one extreme close-up snap
- [ ] Moon or a light source placed behind the hero prop for a halo
- [ ] Head in the upper-middle third; the caption zone kept clear

**✏️ Animator (2D characters)**
- [ ] Thick black outline, cream head, textured bean body, single-line limbs
- [ ] A new expression on every 1–2 caption words; use the expression library
- [ ] Contact shadow, plus a light tint matching the scene
- [ ] Squash and lean on actions (throw, dive, swing)

**💡 Lighting / FX / Set**
- [ ] Warm practicals against cool ambient (night), or a monochrome amber (interiors underground)
- [ ] Bloom, haze, dust particles
- [ ] Dense period props, hero prop brightest
- [ ] FX: sparks, lightning, cracks, white flash, fireball as needed

**✂️ Editor**
- [ ] Word-by-word white captions with black stroke at about 65 % height
- [ ] Hard cuts on sentence starts, 0.3 s dissolves for location jumps, white flash for the climax
- [ ] Total about 60 s, 30 fps, 1080×1920

---

## 12. Shot template for future storyboards
```
### <shot#> · <start>–<end>
- Shot: <WS/MS/CU/ECU/INSERT/AERIAL> · <angle>
- 🎥 Camera: <follow / push / arc / crane / drone / snap-zoom>, lens ~24 mm
- 💡 Light: <ambient color> + <warm practical source>, bloom/haze notes
- 🎬 Action: <character> · expression: <from library> · head position in frame
- 🧰 Props/Set: <hero prop (brightest)> + <set dressing>
- ✨ FX: <sparks / lightning / sweat drop / none>
- 🎙️ VO: "<line>"   · Captions: word-by-word
- ➡️ Transition: <hard cut / 0.3 s dissolve / whip / white flash>
```

## 13. Character acting (required in every video)
Start each new story's engine from `storyboards/anim_sample/2d/`, and act every emotional beat (sample: `storyboards/anim_sample/animation_sample.mp4`):
- Head moves on its own: tilt, nod, sob bob, looking up (`headRot`, `headDx`, `headDy`).
- Arms ease between poses (`lerpPose`). Hands can come in front of the face (`armsFront`) to cover the mouth or wipe tears.
- Breathing always. Sobbing shakes the shoulders. A deep breath comes before a change of heart.
- Tears fall as animated drops. Walk-ins bounce. Hugs lean in, sway and pat.
- Expressions change on the beat. Light moves from cool blue (sad) to golden rays and warm dust (hope).

## 14. Camera tricks (required in every video)
Reference: `storyboards/anim_sample/camera_showcase.mp4` (`storyboards/anim_sample/2d/showcase.js`). Choose by beat:
- Flying camera / drone in: openings.
- Crash zoom + dutch angle: hooks and shocks.
- Rack focus: important objects.
- Parallax truck / orbit: reflection.
- Dolly zoom: realization.
- Whip pan: time jumps.
- Low-angle hero with crane up and sun rays: hope.
- Pull-back reveal: endings.
Keep calm push-ins between them, and put whoosh/boom SFX on the fast moves.

## 15. Sets, props and lighting polish (required in every video)
Reference: `storyboards/anim_sample/scenery_showcase.mp4` (`storyboards/anim_sample/2d/scenery.js`).
- Every scene gets its own light layer: practical glows, rays, window shafts, flicker, dust, and a colour grade by mood and time of day.
- Every frame gets the polish pass: bloom, floor contact shading and vignette.
- No plain walls or empty floors. Reframe, and dress the set with plants, string lights, wires and poles, clouds, leaf shadows, parols, lamps and foreground props.

## 16. Two aspect ratios (required)
Every video and teaser is delivered in both 16:9 (1920×1080, YouTube) and 9:16 (1080×1920, Reels, Shorts, TikTok).
Re-render the shots for each frame size rather than cropping, and give each size its own captions and logo layout.

## 17. Full package per video (required)
Every finished video comes with:
- thumbnails in 16:9 and 9:16
- a teaser of up to 15 seconds in 16:9 and 9:16 (hook, then twist, then thumbnail card with "▶ PANOORIN ANG BUONG KUWENTO")
- a YouTube description with timestamps and tags
- a Facebook/Shorts caption

## 18. Wide framing by default
Characters are shown full-body, with the set visible, in most shots. Close-ups are reserved for the hook and the heaviest line of a scene.

## 19. End screen (required)
Every video ends with the 8-second KwentongPagong end screen (`storyboards/endscreen/`): simple film-credits look, "THANK YOU / FOR WATCHING", thin red line, "Subscribe · KwentongPagong" (9:16: "Follow"). No question card before it.

## Story arc (all videos, interviews included)

Hook with an open question, a surprise in the first minute, rising difficulty, the question answered at the lowest point, the heaviest line, then a final ending that calls back to the beginning. Teasers for other work go before the ending. Act out what characters tell instead of showing them only sitting. Details: section 2 of the skill.
