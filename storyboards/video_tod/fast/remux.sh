#!/bin/bash
# new sound on a finished video without encoding the picture again. usage: remux.sh <video.mp4> <169|916> <out.mp4>
set -e
cd "$(dirname "$0")"; T=$(python3 -c "import json;print(json.load(open('edit.json'))['total'])"); ES=../../endscreen/endscreen_$([ $2 = 916 ] && echo 9x16 || echo 16x9).mp4
ffmpeg -loglevel error -y -i "$1" -i mix.wav -i $ES -filter_complex "[1:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[a];[2:a]aformat=sample_rates=48000:channel_layouts=stereo[b];[a][b]concat=n=2:v=0:a=1[o]" -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$3"
