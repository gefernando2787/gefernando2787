#!/bin/bash
# Encode rendered frames (FRAMES/<shot>/%05d.jpg) + mix.wav into ang-panganay.mp4 (1080x1920, 30 fps, H.264 + AAC).
set -e
FRAMES=${1:?frames dir}; OUT=${2:-ang-panganay.mp4}; SEG=$(mktemp -d)
TL=${TL:-timeline.json}; MIX=${MIX:-mix.wav}
IDS=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('$TL'))['shots']))")
TOTAL=$(python3 -c "import json;print(json.load(open('$TL'))['total'])")
: > $SEG/list.txt
for id in $IDS; do
  n=$(ls $FRAMES/$id | wc -l); d=$(python3 -c "print($n/30)")
  vf="format=yuv420p"
  case $id in
    1a)  vf="fade=in:st=0:d=0.4,$vf";;
    11a) vf="fade=out:st=$(python3 -c "print($d-0.35)"):d=0.35:color=white,$vf";;
    11b) vf="fade=in:st=0:d=0.45:color=white,fade=out:st=$(python3 -c "print($d-0.35)"):d=0.35:color=white,$vf";;
    12a) vf="fade=in:st=0:d=0.35:color=white,$vf";;
    14)  vf="fade=out:st=$(python3 -c "print($d-1.2)"):d=1.2,$vf";;
  esac
  ffmpeg -loglevel error -y -framerate 30 -i $FRAMES/$id/%05d.jpg -vf "$vf" -c:v libx264 -preset medium -crf 18 -r 30 $SEG/$id.mp4
  echo "file '$SEG/$id.mp4'" >> $SEG/list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i $SEG/list.txt -i $MIX -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $TOTAL -movflags +faststart $OUT
rm -rf $SEG; ls -la $OUT
