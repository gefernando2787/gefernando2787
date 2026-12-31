#!/bin/bash
# join the clips with mix.wav, burn captions, add the end screen; two passes, under 100 MB. usage: encode.sh <clip dir> <169|916> <out.mp4>
set -e
D=$(realpath $1); AR=$2; OUT=$3; cd "$(dirname "$0")"; T=$(python3 -c "import json;print(json.load(open('edit.json'))['total'])")
if [ $AR = 916 ]; then WH=1080:1920; ES=../../endscreen/endscreen_9x16.mp4; else WH=1920:1080; ES=../../endscreen/endscreen_16x9.mp4; fi
FC="[0:v]trim=0:$T,setpts=PTS-STARTPTS,fps=60,scale=$WH,setsar=1,ass=captions_$AR.ass:fontsdir=../../video_lola/fonts[v0];[1:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[a0];[2:v]fps=60,scale=$WH,setsar=1,fade=t=in:st=0:d=0.6[v1];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:st=0:d=0.5[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]"
for p in 1 2; do ffmpeg -loglevel error -y -f concat -safe 0 -i $D/list.txt -i mix.wav -i $ES -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset medium -b:v 5500k -maxrate 11M -bufsize 22M -pass $p -passlogfile $D/pass -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $([ $p = 1 ] && echo "-f mp4 /dev/null" || echo $OUT); done
ls -la $OUT
