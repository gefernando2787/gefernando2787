# full 9:16 episodes, one after another: render (4 pages), then join + captions + the approved 16:9 sound
export NODE_PATH=/opt/node22/lib/node_modules; B=/home/user/gefernando2787/storyboards; P=/tmp/claude-0/s/815019006481/scratchpad; S=$P/f9; mkdir -p $S/out
fin(){ e=$1 d=$2 n=$3 src=$4; cd $B/video_$d; L=$S/l$e.txt; python3 -c "
import json
for s in json.load(open('timeline_169.json'))['shots']: print(\"file '$S/v$e/\"+s['id']+\".mp4'\")" > $L; T=$(python3 -c "import json;print(json.load(open('timeline_169.json'))['total'])")
  FC="[0:v]trim=0:$T,setpts=PTS-STARTPTS,fps=60,setsar=1,ass=captions_916_full.ass:fontsdir=../video_lola/fonts[v0];[1:v]fps=60,scale=1080:1920,setsar=1[v1];[v0][v1]concat=n=2:v=1:a=0[v]"; O=$S/out/${n}_full-episode_916_kp
  for p in 1 2; do [ $p = 1 ] && X="-an -f mp4 /dev/null" || X="-map 2:a:0 -c:a copy -pix_fmt yuv420p -movflags +faststart $O.part.mp4"; nice ffmpeg -loglevel error -y -f concat -safe 0 -i $L -i ../endscreen/endscreen_9x16.mp4 -i $src -filter_complex "$FC" -map "[v]" -c:v libx264 -preset medium -b:v 2600k -pass $p -passlogfile $S/pass$e $X || { echo "FAIL $n"; return 1; }; done
  mv $O.part.mp4 $O.mp4 && rm -rf $S/v$e $S/pass$e*; echo "FINISHED $n $(date +%T)"; }
i=0; for row in "1 softmode soft-mode sm" "2 cryforme cry-for-me cf" "3 momonduty mom-on-duty mo" "4 delete delete-for-everyone de" "5 sorry sorry-on-repeat so"; do set -- $row; [ -f $S/out/$3_full-episode_916_kp.mp4 ] && continue
  cd $B/images_terms/2d; for try in 1 2; do AR=916 FULL=1 WORKERS=4 node ep$1_video.cjs video $S/v$1 > $S/r$1.log 2>&1; done; echo "RENDERED $3 $(date +%T)"; wait; fin $1 $2 $3 $P/$4/out/$3_169_kp.mp4 & done; wait; echo ALLDONE
