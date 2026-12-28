#!/bin/bash
# Full-series film: cut the ten captioned episodes at the parts.json marks (60 fps), one title, black dips, house end screen. usage: encode.sh <workdir> <169|916> <out.mp4> [crf]
cd "$(dirname "$0")"; W=$1; AR=$2; OUT=$3; CRF=${4:-24}; Q=$W/p$AR; mkdir -p $Q; [ $AR = 169 ] && { WH=1920:1080; ES=../endscreen/endscreen_16x9.mp4; } || { WH=1080:1920; ES=../endscreen/endscreen_9x16.mp4; }
python3 - $W $AR $WH $ES $CRF > $Q/jobs.txt <<'PY'
import json,sys,os
W,AR,WH,ES,CRF=sys.argv[1:]; Q=f'{W}/p{AR}'; X=f"-an -c:v libx264 -preset faster -crf {CRF} -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -r 60 -video_track_timescale 15360"; L=[]; D='../video_pagasa_ep%d/barangay-pag-asa-ep%d_'+AR+'_kp.mp4'; S=f'fps=60,scale={WH},setsar=1'
def job(cmd): o=f'{Q}/{len(L):03d}.mp4'; L.append(o); print(f"[ -f {o}.ok ] || {{ ffmpeg -nostdin -v error -y {cmd} {X} {o} && touch {o}.ok; }}")
for p in json.load(open('parts.json')):
    n=round((p['t']+p['d'])*60)-round(p['t']*60)
    if p['kind']=='clip':
        # long clips in ~60 s pieces so that the work is spread and restartable
        K=max(1,round(n/3600)); m=[round(n*i/K) for i in range(K+1)]
        for i in range(K):
            f=S+(',fade=in:st=0:d=0.25' if i==0 else '')+(f",fade=out:st={(m[i+1]-m[i])/60-.35:.3f}:d=0.33" if i==K-1 else '')
            job(f"-ss {p['a']+m[i]/60:.4f} -i {D%(p['ep'],p['ep'])} -vf {f} -frames:v {m[i+1]-m[i]}")
    elif p['kind']=='title': job(f"-i {W}/t{AR}/series.mp4 -vf {S} -frames:v {n}")
    else: job(f"-f lavfi -i color=c=black:s={WH.replace(':','x')}:r=60 -frames:v {n}")
job(f"-i {ES} -vf {S}")
open(f'{Q}/list.txt','w').write(''.join(f"file '{o}'\n" for o in L))
PY
xargs -P ${PAR:-2} -d '\n' -I{} bash -c '{}' < $Q/jobs.txt
ffmpeg -v error -y -f concat -safe 0 -i $Q/list.txt -c copy $Q/v.mp4
rm -f $Q/[0-9]*.mp4
T=$(python3 -c "import json;p=json.load(open('parts.json'))[-1];print(p['t']+p['d'])")
ffmpeg -v error -y -i $W/full.wav -i $ES -filter_complex "[0:a]atrim=0:$T[a];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[b];[a][b]concat=n=2:v=0:a=1[o]" -map "[o]" -c:a aac -b:a 160k $Q/a.m4a
ffmpeg -v error -y -i $Q/v.mp4 -i $Q/a.m4a -map 0:v -map 1:a -c copy -movflags +faststart $OUT && rm -f $Q/v.mp4; ls -la $OUT; ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $OUT
