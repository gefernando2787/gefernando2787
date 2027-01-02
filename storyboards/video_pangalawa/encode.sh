#!/bin/bash
# Join rendered shot segments (SEG/<id>.mp4 from images_pangalawa/2d/video.js) with mix.wav -> ang-pangalawang-pamilya.mp4
# Fades: in at 1a, white flash after 1c, dips around the flashbacks, fade out at the end.
set -e
SEG=${1:?segments dir}; OUT=${2:-ang-pangalawang-pamilya.mp4}; TMP=$(mktemp -d)
IDS=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('timeline.json'))['shots']))")
TOTAL=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
: > $TMP/list.txt
for id in $IDS; do
  d=$(python3 -c "import json;print([s['dur'] for s in json.load(open('timeline.json'))['shots'] if s['id']=='$id'][0])")
  vf=""
  case $id in
    1a)  vf="fade=in:st=0:d=0.6";;
    1c)  vf="fade=out:st=$(python3 -c "print($d-0.2)"):d=0.2:color=white";;
    2a)  vf="fade=in:st=0:d=0.3:color=white";;
    3b|6a|12a|16b|19b|21a) vf="fade=out:st=$(python3 -c "print($d-0.3)"):d=0.3";;
    4a|7a|13a|17a|20a|22a) vf="fade=in:st=0:d=0.3";;
    22a) ;;
  esac
  [ "$id" = 22a ] && vf="fade=in:st=0:d=0.3,fade=out:st=$(python3 -c "print($d-1.8)"):d=1.8"
  if [ -n "$vf" ]; then ffmpeg -loglevel error -y -i $SEG/$id.mp4 -vf "$vf" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p $TMP/$id.mp4; else cp $SEG/$id.mp4 $TMP/$id.mp4; fi
  echo "file '$TMP/$id.mp4'" >> $TMP/list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i $TMP/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $TOTAL -movflags +faststart $OUT
rm -rf $TMP; ls -la $OUT
