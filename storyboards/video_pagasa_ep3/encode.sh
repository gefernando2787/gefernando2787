#!/bin/bash
# Barangay Pag-asa Episode 3: join the rendered shot segments with mix.wav, append the house end screen, optionally burn captions, two-pass to < 100 MB.
# usage: encode.sh <segdir> <916|169> <out.mp4> [captions.ass]
set -e
cd "$(dirname "$0")"
SEG=${1:?segments dir}; AR=${2:?916 or 169}; OUT=${3:?out}; ASS=${4:-}; TMP=$(mktemp -d)
if [ $AR = 916 ]; then WH=1080:1920; ES=../endscreen/endscreen_9x16.mp4; BR=2250k; else WH=1920:1080; ES=../endscreen/endscreen_16x9.mp4; BR=2250k; fi
TOTAL=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
: > $TMP/list.txt
for row in $(python3 -c "import json;print(' '.join(f\"{s['id']}:{s['dur']}\" for s in json.load(open('timeline.json'))['shots']))"); do
  id=${row%%:*}; d=${row##*:}; vf=""
  case $id in
    1a) vf="fade=in:st=0:d=0.8";;
    2a|3d) vf="fade=in:st=0:d=0.5";;
    3a|4a|4g|5a|5d|6a|6b) vf="fade=in:st=0:d=0.35";;
    1h|3m|4l|5h) vf="fade=out:st=$(python3 -c "print($d-.45)"):d=0.45";;
    4b|4f) vf="fade=in:st=0:d=0.18:color=white";;
  esac
  if [ -n "$vf" ]; then ffmpeg -loglevel error -y -i $SEG/$id.mp4 -vf "$vf" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p $TMP/$id.mp4; else cp $SEG/$id.mp4 $TMP/$id.mp4; fi
  echo "file '$TMP/$id.mp4'" >> $TMP/list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i $TMP/list.txt -c copy $TMP/story.mp4
SUB=""; [ -n "$ASS" ] && SUB=",ass=$ASS:fontsdir=../video_lola/fonts"
FC="[0:v]trim=0:$TOTAL,setpts=PTS-STARTPTS,fps=30,scale=$WH,setsar=1$SUB[v0];[1:a]atrim=0:$TOTAL,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[a0];[2:v]fps=30,scale=$WH,setsar=1[v1];[2:a]aformat=sample_rates=48000:channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]"
ffmpeg -loglevel error -y -i $TMP/story.mp4 -i mix.wav -i $ES -filter_complex "$FC" -map "[v]" -map "[a]" -c:a aac -c:v libx264 -preset slow -b:v $BR -pass 1 -passlogfile $TMP/pass -f mp4 /dev/null
ffmpeg -loglevel error -y -i $TMP/story.mp4 -i mix.wav -i $ES -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset slow -b:v $BR -pass 2 -passlogfile $TMP/pass -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $OUT
rm -rf $TMP; ls -la $OUT

