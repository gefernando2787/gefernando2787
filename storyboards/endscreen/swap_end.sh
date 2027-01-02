#!/bin/bash
# Put the current end screen on a finished video: keeps the story's picture as it is, encodes only the last second or so and the new ending. usage: swap_end.sh <video> <mix.wav> <story seconds> <169|916> <out.mp4>
set -e; D=$(cd "$(dirname "$0")"; pwd); V=$1; M=$2; T=$3; [ $4 = 169 ] && { WH=1920:1080; E=$D/endscreen_16x9.mp4; } || { WH=1080:1920; E=$D/endscreen_9x16.mp4; }; X=$(mktemp -d -p "$(dirname "$5")")
K=$(ffprobe -v error -select_streams v -skip_frame nokey -read_intervals $(python3 -c "print($T-12)")%$T -show_entries frame=pts_time -of csv=p=0 "$V" | python3 -c "import sys;print(max(x for x in map(float,sys.stdin.read().replace(',',' ').split()) if x<$T-.1))")
N=$(python3 -c "print(round($K*60))"); R=$(python3 -c "print(round($T*60)-round($K*60))")
ffmpeg -loglevel error -y -i "$V" -map 0:v -c copy -frames:v $N -bsf:v h264_mp4toannexb $X/a.ts
ffmpeg -loglevel error -y -ss $K -i "$V" -i $E -filter_complex "[0:v]trim=end_frame=$R,setpts=PTS-STARTPTS,fps=60,setsar=1[x];[1:v]fps=60,scale=$WH,setsar=1[y];[x][y]concat=n=2:v=1[v]" -map "[v]" -c:v libx264 -preset faster -b:v 2900k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -bsf:v h264_mp4toannexb $X/b.ts
ffmpeg -loglevel error -y -i $M -i $E -filter_complex "[0:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[x][y]concat=n=2:v=0:a=1[a]" -map "[a]" -c:a aac -b:a 160k $X/a.m4a
printf "file '$X/a.ts'\nfile '$X/b.ts'\n" > $X/l; ffmpeg -loglevel error -y -fflags +genpts -f concat -safe 0 -i $X/l -i $X/a.m4a -map 0:v -map 1:a -c copy -movflags +faststart "$5"; rm -r $X; echo "cut at $K, $N + $R + 480 frames"
