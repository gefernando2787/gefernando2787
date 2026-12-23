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

# Camera showcase (20 s, 9:16)

`camera_showcase.mp4` (`2d/showcase.js`, render with `node render_showcase.js`): eight camera tricks that fit emotional / inspiring stories, each labelled:
1. Flying camera (drone): high wide, flies down and in to the face (openings, establishing).
2. Crash zoom + dutch angle: snap into the eyes with a shake (shock, realization, hook).
3. Rack focus: letter in the foreground sharp, then focus moves to the face (an object that matters).
4. Parallax truck / orbit: blurred foreground posts pass fast while the camera slides (reflection, wiping tears).
5. Dolly zoom (vertigo): the character stays the same size while the world grows (the moment it sinks in).
6. Whip pan: motion-blurred swish to the next scene (time jump).
7. Low-angle hero + crane up with sun rays and flare (hope, decision).
8. Pull-back reveal: someone joins, the camera pulls back and up (ending, reunion).
