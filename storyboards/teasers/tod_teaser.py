# Time of Death: Tomorrow trailer teaser, 15.0 s: cut from the episode's rendered shots + its own sound. python tod_teaser.py <segroot> <169|916>
import subprocess, sys, json, re, bisect, os
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line, cta
R, ar = sys.argv[1], sys.argv[2]; V = '../video_tod/'; TL = {s['id']: s for s in json.load(open(f'{V}timeline_{ar}.json'))['shots']}; W, H = (1920, 1080) if ar == '169' else (1080, 1920); A = json.load(open(V + 'voice.json'))
def cut(k, lead=.15, tail=.2, d=None): s = TL[k]; return (k, round(max(0, s['at'] - lead), 2), d or round(min(s['len'] + lead + tail, s['dur'] - max(0, s['at'] - lead)), 2))
CUT = [cut('1h', .1, .1), cut('1k', .1, .1), cut('1m', .25, .3), cut('3m', .1, .1)]; card = round(15 - sum(c[2] for c in CUT), 2); print(CUT, 'card', card); a = []; fc = ''; ev = []; t = 0
for i, (k, s, d) in enumerate(CUT):
    a += ['-ss', str(s), '-t', str(d), '-i', f'{R}/v{ar}/{k}.mp4']; fc += f'[{i}:v]fps=60,setsar=1,setpts=PTS-STARTPTS[v{i}];'; L = TL[k]
    if L['ln']: at = lambda p: L['at'] + bisect.bisect_left(A[k], p - 1e-6) / 100; ev += [(x + t - s, min(y + t - s, t + d), re.sub(r'^…', '', w).strip()) for x, y, w in [(at(p), at(q) + .08, w) for p, q, w in chunk_line(0, 1, re.sub(r'\[[^\]]*\]\s*', '', L['ln']))] if x + t - s < t + d]
    t += d
n = len(CUT); a += ['-loop', '1', '-framerate', '60', '-t', f'{card:.3f}', '-i', f"../thumbnails/time-of-death-tomorrow_trailer_{'16x9' if ar == '169' else '9x16'}.png", '-i', f'{V}mix_{ar}.wav']
fc += f"[{n}:v]scale={W*2}:{H*2},zoompan=z='1+.00015*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{H}:fps=60,setsar=1,fade=in:st=0:d=0.25:color=white[v{n}];" + ''.join(f'[v{i}]' for i in range(n + 1)) + f'concat=n={n+1}:v=1:a=0[vv];'
ass = f'{R}/teaser_{ar}.ass'; open(ass, 'w').write(HDR[ar] + '\n'.join(logo(t, ar) + [cap(x, y, w, ar) for x, y, w in ev] + [cta(t + .6, 15, ar, (540, 210) if ar == '916' else (1590, 90)).replace('KUWENTO', 'TRAILER')]) + '\n')
for i, (s, o, d) in enumerate(CUT): st = TL[s]['start'] + o; fc += f'[{n+1}:a]atrim={st}:{st+d},asetpts=PTS-STARTPTS,afade=in:d=0.02,afade=out:st={d-.02}:d=0.02[a{i}];'
st = TL['1n']['start']; fc += f'[{n+1}:a]atrim={st}:{st+card},asetpts=PTS-STARTPTS,apad=whole_dur={card},afade=out:st={card-.6}:d=0.6[a{n}];' + ''.join(f'[a{i}]' for i in range(n + 1)) + f'concat=n={n+1}:v=0:a=1[aa];[vv]ass={ass}:fontsdir=../video_lola/fonts[v]'
if '--dry' not in sys.argv: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a, '-filter_complex', fc, '-map', '[v]', '-map', '[aa]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', '15', '-movflags', '+faststart', f'tod_teaser_{ar}.mp4'], check=True)
