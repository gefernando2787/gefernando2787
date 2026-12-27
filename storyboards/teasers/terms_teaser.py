# Terms & Conditions teaser, 15.0 s: cut from the trailer's rendered shots + its own sound. python terms_teaser.py <segroot> <169|916>
import subprocess, sys, json, re, bisect
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, chunk_line, cta
R, ar = sys.argv[1], sys.argv[2]; TL = {s['id']: s for s in json.load(open('../video_terms/timeline.json'))['shots']}; W, H = (1920, 1080) if ar == '169' else (1080, 1920)
CUT = [('a3', .3, 3.85), ('a4', .4, 1.95), ('b9', .4, 3.0), ('b10', .9, 1.3), ('m7', 0, .9), ('m4', 0, .7), ('m2', .1, .6)]; card = 15 - sum(c[2] for c in CUT); VO = json.load(open('../video_terms/voice.json'))['meta']; a = []; fc = ''; ev = []; t = 0
for i, (k, s, d) in enumerate(CUT):
    a += ['-ss', str(s), '-t', str(d), '-i', f'{R}/s{ar}/{k}.mp4']; fc += f'[{i}:v]fps=60,setsar=1,setpts=PTS-STARTPTS[v{i}];'; L = TL[k]
    if L['ln']: m = VO[k]; at = lambda p: m['off'] + bisect.bisect_left(m['act'], p - 1e-6) / 100; ev += [(x + t - s, min(y + t - s, t + d), w) for x, y, w in [(at(p), at(q) + .08, w) for p, q, w in chunk_line(0, 1, re.sub(r'\[[^\]]*\]\s*', '', L['ln']))] if x + t - s < t + d]
    t += d
n = len(CUT); th = f"../thumbnails/terms-and-conditions_{'16x9' if ar == '169' else '9x16'}.png"; a += ['-loop', '1', '-framerate', '60', '-t', f'{card:.3f}', '-i', th, '-i', '../video_terms/mix.wav']
fc += f"[{n}:v]scale={W*2}:{H*2},zoompan=z='1+.0004*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{H}:fps=60,setsar=1,fade=in:st=0:d=0.25:color=white[v{n}];" + ''.join(f'[v{i}]' for i in range(n + 1)) + f'concat=n={n+1}:v=1:a=0[vv];'
ass = f'/tmp/claude-0/s/815019006481/scratchpad/tr/teaser_{ar}.ass'; open(ass, 'w').write(HDR[ar] + '\n'.join(logo(t, ar) + [cap(x, y, w, ar) for x, y, w in ev] + [cta(t + .8, 15, ar, (540, 1290) if ar == '916' else (1590, 1030))]) + '\n')
k = 0
for i, (s, o, d) in enumerate(CUT): st = TL[s]['start'] + o; fc += f'[{n+1}:a]atrim={st}:{st+d},asetpts=PTS-STARTPTS,afade=in:d=0.01,afade=out:st={d-.01}:d=0.01[a{i}];'
st = TL['c1']['start']; fc += f'[{n+1}:a]atrim={st}:{st+card},asetpts=PTS-STARTPTS,afade=out:st={card-.6}:d=0.6[a{n}];' + ''.join(f'[a{i}]' for i in range(n + 1)) + f'concat=n={n+1}:v=0:a=1[aa];[vv]ass={ass}:fontsdir=../video_lola/fonts[v]'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a, '-filter_complex', fc, '-map', '[v]', '-map', '[aa]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', '15', '-movflags', '+faststart', f'terms_teaser_{ar}.mp4'], check=True)
