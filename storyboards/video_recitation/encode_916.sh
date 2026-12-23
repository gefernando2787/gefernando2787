#!/bin/bash
# Join rendered shot segments (SEG/<id>.mp4 from images_recitation/2d_916/video.js) with mix.wav -> ang-recitation.mp4
# Fades: in at 1a, white flashes into the flashbacks (1d, 1f back to the hall, 2a), dip after the run out (3h), white out of school (6d), fade in on the stage (7c), out at the end.
set -e
SEG=${1:?segments dir}; OUT=${2:-ang-recitation.mp4}; ASS=${3:-}; TMP=$(mktemp -d)
# optional 3rd arg: an .ass file (captions.py) burned in during the final re-encode, fonts from ./fonts
VF=""; [ -n "$ASS" ] && VF="-vf ass=$ASS:fontsdir=fonts"
IDS=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('timeline.json'))['shots']))")
TOTAL=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
: > $TMP/list.txt
for id in $IDS; do
  d=$(python3 -c "import json;print([s['dur'] for s in json.load(open('timeline.json'))['shots'] if s['id']=='$id'][0])")
  vf=""
  case $id in
    1a)  vf="fade=in:st=0:d=0.4";;
    1d)  vf="fade=in:st=0:d=0.25:color=white";;
    1f)  vf="fade=in:st=0:d=0.25:color=white";;
    2a)  vf="fade=in:st=0:d=0.3:color=white";;
    3h)  vf="fade=out:st=$(python3 -c "print($d-0.4)"):d=0.4";;
    6d)  vf="fade=in:st=0:d=0.4:color=white";;
    7c)  vf="fade=in:st=0:d=0.3";;
    8c)  vf="fade=out:st=$(python3 -c "print($d-2.5)"):d=2.5";;
  esac
  if [ -n "$vf" ]; then ffmpeg -loglevel error -y -i $SEG/$id.mp4 -vf "$vf" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p $TMP/$id.mp4; else cp $SEG/$id.mp4 $TMP/$id.mp4; fi
  echo "file '$TMP/$id.mp4'" >> $TMP/list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i $TMP/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $TOTAL -movflags +faststart $OUT
rm -rf $TMP; ls -la $OUT
# The grain makes the CRF-19 join ~260 MB; re-encode two-pass at 2.25 Mb/s so the file stays under GitHub's 100 MB limit.
mv $OUT $OUT.full.mp4
ffmpeg -loglevel error -y -i $OUT.full.mp4 $VF -c:v libx264 -preset slow -b:v 2250k -pass 1 -passlogfile /tmp/x264pass -an -f mp4 /dev/null
ffmpeg -loglevel error -y -i $OUT.full.mp4 $VF -c:v libx264 -preset slow -b:v 2250k -pass 2 -passlogfile /tmp/x264pass -pix_fmt yuv420p -c:a copy -movflags +faststart $OUT
rm -f $OUT.full.mp4; ls -la $OUT
