# KwentongPagong end screen (8 s)

Every video ends with this: append `endscreen_16x9.mp4` to 16:9 videos and `endscreen_9x16.mp4` to 9:16 videos (after the story's fade-out).

- Contents: "SALAMAT SA PANONOOD!", cast waving, cursor clicks SUBSCRIBE (bell rings) then FOLLOW, turtle walks by, "KITA-KITS SA SUSUNOD NA KUWENTO!"
- 16:9 keeps two dashed frames on the right for YouTube end-screen video elements. Set the end screen in YouTube Studio to the last 8 s.
- Rebuild: `node render.js 916` and `node render.js 169` (silent), then mux the SFX/music wav (see git history).
- Append: `ffmpeg -i story.mp4 -i endscreen_9x16.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" out.mp4`
