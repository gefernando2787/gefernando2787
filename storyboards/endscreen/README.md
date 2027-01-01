# KwentongPagong end screen (8 s)

Every video ends with this: append `endscreen_16x9.mp4` to 16:9 videos and `endscreen_9x16.mp4` to 9:16 videos, after ~2 s of fade and black.

- Owner's choice: option 4, like film credits. "THANK YOU / FOR WATCHING", thin red line, "Subscribe · KwentongPagong" (9:16: "Follow · KwentongPagong"), quiet music.
- 16:9 keeps one frame on the right for a YouTube end-screen video. Set the end screen in YouTube Studio to the last 8 s.
- Rebuild: `./build_simple.sh 4`. Other designs are in `simple.html` (1 to 7); preview with `./options.sh out.jpg 1 2 3`.
- Change the end screen of a finished video without a full encode: `./swap_end.sh <video> <mix.wav> <story seconds> <169|916> <out.mp4>`.
- `endscreen_classic_*.mp4` (endscreen.html, render.js) is the old one with the waving cast.
