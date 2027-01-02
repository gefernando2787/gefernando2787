#!/bin/bash
# Teaser (under 15 s) cut from the finished captioned video: who died, when, tomorrow, the title, 'you are dead', the light comes on. usage: teaser.sh <video> <out>
cd "$(dirname "$0")"; python3 - "$1" "$2" <<'P'
import json,subprocess,sys
S={s['id']:s for s in json.load(open('timeline_169.json'))['shots']}; C=[]
for k,a,b in (('1a',.75,3.5),('1b',.2,2.1),('1d',.25,2.95),('1h',1.5,3.8),('8l',2.3,0),('8n',0,1.3)): s=S[k]; C.append((s['start']+a,s['start']+(b or s['dur'])))
n=sum(b-a for a,b in C); I=[]; F=''
for i,(a,b) in enumerate(C): d=b-a; I+=['-ss','%.3f'%a,'-t','%.3f'%d,'-i',sys.argv[1]]; F+=f"[{i}:v]setpts=PTS-STARTPTS,fps=60,setsar=1[v{i}];[{i}:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={d-.06:.3f}:d=0.06[a{i}];"
F+=''.join(f'[v{i}][a{i}]' for i in range(len(C)))+f"concat=n={len(C)}:v=1:a=1[v][a0];[a0]afade=t=out:st={n-.5:.3f}:d=0.5[a]"
subprocess.run(['ffmpeg','-loglevel','error','-y',*I,'-filter_complex',F,'-map','[v]','-map','[a]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',sys.argv[2]],check=True); print(round(n,1),'s')
P
