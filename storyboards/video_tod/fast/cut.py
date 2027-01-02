# Cut the picture: one clip per edit entry, with a smooth sub-pixel push-in. usage: cut.py <169|916> <shots dir> <cards dir> <out dir> [still] [clip numbers]
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ar, sh, cd, out = sys.argv[1:5]; still = 'still' in sys.argv; only = [int(x) for x in sys.argv[5:] if x.isdigit()]; os.makedirs(out, exist_ok=True); E = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'edit.json')))['clips']; W, H = (1920, 1080) if ar == '169' else (1080, 1920)
def go(i):
    e = E[i]; n0, n1 = round(e['t'] * 60), round((e['t'] + e['d']) * 60); n = n1 - n0; o = f'{out}/{i:03d}'; a, b = e['z']; cx, cy = e['cv'] if ar == '916' else e['c']
    if e['id'] == 'black': src = ['-f', 'lavfi', '-i', f'color=black:s={W}x{H}:r=60']; vf = 'null'
    else:
        src = ['-ss', f"{e['src']:.4f}", '-i', f"{cd if e['id'][0] == 'q' else sh}/{e['id']}.mp4"]; z = f'({a}+{b - a:.4f}*min(1,on/{n}))'; L, T = f'W*{cx}*(1-1/{z})', f'H*{cy}*(1-1/{z})'; R, B = f'({L}+W/{z})', f'({T}+H/{z})'
        vf = f'perspective=x0={L}:y0={T}:x1={R}:y1={T}:x2={L}:y2={B}:x3={R}:y3={B}:interpolation=cubic:sense=source:eval=frame'.replace('min(1,', 'min(1\\,') if (a, b) != (1, 1) else 'null'
        if e.get('fl'): vf += ',fade=t=in:st=0:d=0.13:color=white'
    if still: subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *src, '-vf', f'{vf},scale=-1:200', '-ss', f"{min(e['d'] * .7, e['d'] - .05):.3f}", '-frames:v', '1', o + '.png'], check=True)
    else: subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *src, '-vf', vf + ',setsar=1,format=yuv420p', '-frames:v', str(n), '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-threads', '2', '-video_track_timescale', '15360', o + '.mp4'], check=True)
with ThreadPoolExecutor(3) as p: list(p.map(go, only or range(len(E))))
if not still: open(f'{out}/list.txt', 'w').write(''.join(f"file '{os.path.abspath(out)}/{i:03d}.mp4'\n" for i in range(len(E))))
