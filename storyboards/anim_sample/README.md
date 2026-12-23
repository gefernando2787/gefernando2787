# Animation sample (10 s, 9:16)

`animation_sample.mp4`: a test of richer character acting for emotional / inspiring videos.

New in the engine copy (`2d/gfx.js`):
- `headRot`, `headDx`, `headDy`: head tilt, nod and sob bob, separate from the body.
- `armsFront`: arms and hands drawn over the face (covering the mouth, wiping tears).
- Arm poses are interpolated between POSES (`lerpPose` in `2d/sample.js`), so gestures move instead of jumping.

`2d/sample.js` shows the acting: sob with shaking shoulders and falling tears, wiping the eyes, a deep breath
and look up, night-blue to golden morning light, Lola walking in with a bounce, a hug with sway and back pats,
rising warm dust. Render: `node render_sample.js` (silent) then mux the music.
Music: a slice of my own original score (`video_recitation/score.wav`).
