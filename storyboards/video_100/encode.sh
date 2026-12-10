#!/bin/bash
# Join rendered shot segments (SEG/<id>.mp4 from images_100/2d/video.js) with mix.wav -> isang-daang-araw.mp4
# Fades: in at 1a, dip to black after 4f, to white after Day 100 (5d), fade out at the end.
set -e
SEG=${1:?segments dir}; OUT=${2:-isang-daang-araw.mp4}; TMP=$(mktemp -d)
IDS=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('timeline.json'))['shots']))")
TOTAL=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
: > $TMP/list.txt
for id in $IDS; do
  d=$(python3 -c "import json;print([s['dur'] for s in json.load(open('timeline.json'))['shots'] if s['id']=='$id'][0])")
  vf=""
  case $id in
    1a)  vf="fade=in:st=0:d=0.8";;
    1b|3a|6a)  vf="fade=in:st=0:d=0.4";;
    4f)  vf="fade=out:st=$(python3 -c "print($d-0.4)"):d=0.4";;
    5d)  vf="fade=out:st=$(python3 -c "print($d-0.8)"):d=0.8:c=white";;
    7c)  vf="fade=out:st=$(python3 -c "print($d-2.0)"):d=2.0";;
  esac
  if [ -n "$vf" ]; then ffmpeg -loglevel error -y -i $SEG/$id.mp4 -vf "$vf" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p $TMP/$id.mp4; else cp $SEG/$id.mp4 $TMP/$id.mp4; fi
  echo "file '$TMP/$id.mp4'" >> $TMP/list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i $TMP/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $TOTAL -movflags +faststart $OUT
rm -rf $TMP; ls -la $OUT
