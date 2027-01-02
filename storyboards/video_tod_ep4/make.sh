#!/bin/bash
# Episode 4, both sizes: render the shots (finished ones are skipped), join with captions, mix.wav and the end screen. usage: make.sh <workdir>
export NODE_PATH=$(npm root -g); D=$(cd "$(dirname "$0")"; pwd); W=$1; mkdir -p $W/out; N=time-of-death-tomorrow-ep4
enc(){ a=$1; cd $D; python3 -c "
import json
for s in json.load(open('timeline_$a.json'))['shots']: print(\"file '$W/v$a/\"+s['id']+\".mp4'\")" > $W/l$a.txt; T=$(python3 -c "import json;print(json.load(open('timeline_$a.json'))['total'])"); [ $a = 169 ] && { WH=1920:1080; ES=../endscreen/endscreen_16x9.mp4; } || { WH=1080:1920; ES=../endscreen/endscreen_9x16.mp4; }
  AF="aformat=sample_rates=48000:channel_layouts=stereo"; FC="[0:v]trim=0:$T,setpts=PTS-STARTPTS,fps=60,scale=$WH,setsar=1,ass=captions_$a.ass:fontsdir=../video_lola/fonts[v0];[1:a]atrim=0:$T,asetpts=PTS-STARTPTS,$AF[a0];[2:v]fps=60,scale=$WH,setsar=1[v1];[2:a]$AF[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]"
  nice ffmpeg -loglevel error -y -f concat -safe 0 -i $W/l$a.txt -i mix.wav -i $ES -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset faster -b:v 2900k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $W/out/${N}_${a}_kp.part.mp4 && mv $W/out/${N}_${a}_kp.part.mp4 $W/out/${N}_${a}_kp.mp4 && echo "FINISHED $a $(date +%T)" || echo "FAIL $a"; }
cd $D/../images_terms/2d
one(){ a=$1; for try in 1 2; do AR=$a WORKERS=${WORKERS:-2} node tep4_video.cjs video $W/v$a > $W/r$a.log 2>&1; done; n=$(ls $W/v$a | grep -vc part); echo "RENDERED $a $n $(date +%T)"; [ "$NOENC" ] || enc $a; }   # WORKERS per size; both sizes render at the same time
for a in 169 916; do [ -f $W/out/${N}_${a}_kp.mp4 ] || one $a & done; wait; echo ALLDONE
