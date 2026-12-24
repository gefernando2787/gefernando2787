#!/bin/bash
# Real snippets of the page's first nine videos, for the LED wall (o.led = 'vids'). Writes clips/<k>/<n>.jpg at 30 fps (not in git).
cd "$(dirname "$0")"; R=../../..; k=0
while read -r f t; do mkdir -p clips/$k; ffmpeg -nostdin -loglevel error -y -ss $t -t 7.5 -i $R/$f -vf "fps=30,scale=372:662" -q:v 3 clips/$k/%d.jpg; k=$((k+1)); done <<L
videos/ang-regalo-ni-tatay.mp4 32.5
storyboards/video_panganay/ang-panganay.mp4 95
storyboards/video_pangalawa/ang-pangalawang-pamilya.mp4 50
storyboards/video_voicemsg/ang-huling-voice-message.mp4 23
storyboards/video_seen/seen-zone.mp4 23
storyboards/video_100/isang-daang-araw.mp4 32
storyboards/video_almost/almost-tayo.mp4 68
storyboards/video_ex/ex-na-ikakasal.mp4 32
storyboards/video_kumpleto/kumpleto.mp4 32
L
