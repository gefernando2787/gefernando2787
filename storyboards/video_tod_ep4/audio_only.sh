#!/bin/bash
# Put a new mix.wav under an already finished video (picture untouched, end screen sound kept). usage: audio_only.sh <169|916> <old.mp4> <new.mp4>
cd "$(dirname "$0")"; [ $1 = 169 ] && ES=../endscreen/endscreen_16x9.mp4 || ES=../endscreen/endscreen_9x16.mp4; T=$(python3 -c "import json;print(json.load(open('timeline_$1.json'))['total'])"); F="aformat=sample_rates=48000:channel_layouts=stereo"
ffmpeg -loglevel error -y -i "$2" -i mix.wav -i $ES -filter_complex "[1:a]atrim=0:$T,asetpts=PTS-STARTPTS,$F[a];[2:a]$F[b];[a][b]concat=n=2:v=0:a=1[o]" -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 160k -movflags +faststart "$3"
