#!/bin/bash
# Build endscreen_{16x9,9x16}.mp4 from a design in simple.html. usage: build_simple.sh <option>
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); O=${1:-4}; T=$(mktemp -d); ${PY:-python3} simple_audio.py $T/a.wav
for a in 169 916; do node render_simple.js $a $O & done; wait
for p in 169:16x9 916:9x16; do f=simple${O}_${p%:*}_silent.mp4; ffmpeg -loglevel error -y -i $f -i $T/a.wav -map 0:v -map 1:a -vf noise=c0s=3:allf=t -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 160k -t 8 -movflags +faststart endscreen_${p#*:}.mp4; rm $f; done; rm -r $T
