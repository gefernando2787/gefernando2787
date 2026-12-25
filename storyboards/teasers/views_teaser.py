# ≤15 s teaser of "Dalawang Views": the harsh comment, "muntik na akong tumigil", "AI helps you a lot?", then the thumbnail. House captions (captions_lib).
import json, subprocess, sys, numpy as np, scipy.io.wavfile as wf
sys.path.insert(0, '..'); from captions_lib import HDR, logo, cap, cta
D = '../video_views/'; S = {s['id']: s for s in json.load(open(D + 'timeline.json'))['shots']}; st = lambda k: S[k]['start']; en = lambda k: st(k) + S[k]['dur']
PARTS = [(st('1a') + .5, en('1b') - .3), (st('4f') + .1, en('4f'))]; CARD = round(min(3.6, 14.98 - sum(b - a for a, b in PARTS)), 2)
sec = lambda x: sum(float(v) * k for v, k in zip(x.split(':'), (3600, 60, 1))); events = [(sec(p[1]), sec(p[2]), p[9].split('}')[-1].strip()) for p in (l.split(',', 9) for l in open(D + 'captions_169.ass') if l.startswith('Dialogue: 3'))]
SR = 48000; m = wf.read(D + 'mix.wav')[1].astype(float) / 32768; aud, caps, t = [], [], 0.0
for a, b in PARTS:
    y = m[int(a * SR):int(b * SR)].copy(); f = int(.08 * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; aud.append(y); caps += [(t + e0 - a, t + min(e1, b) - a, x) for e0, e1, x in events if a - .02 <= e0 < b - .1]; t += b - a
CUT, T = t, t + CARD; assert T <= 15, T
i = int((st('1c') + .02) * SR); tail = m[i:i + int(CARD * SR)].copy(); f = int(.7 * SR); tail[-f:] *= np.linspace(1, 0, f)[:, None]; A = np.concatenate(aud + [tail]); A *= .92 / np.abs(A).max(); wf.write('views_teaser.wav', SR, (A * 32767).astype(np.int16))
for ar, W, H, sz in (('916', 1080, 1920, '9x16'), ('169', 1920, 1080, '16x9')):
    open(f'views_teaser_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(logo(CUT, ar) + [cap(a, b, x, ar, (540, 1290) if ar == '916' and a < en('1a') - PARTS[0][0] else None) for a, b, x in caps] + [cta(CUT + .4, T, ar, (1600, 700) if ar == '169' else (540, 120)).replace('KUWENTO', 'PANAYAM')]) + '\n'); N = int(round(CARD * 60)); P = len(PARTS)
    fc = ''.join(f"[{i}:v]scale={W}:{H},setsar=1,fps=60[p{i}];" for i in range(P)) + f"[{P}:v]scale={W*2}:{H*2},zoompan=z='1+0.02*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s={W}x{H}:fps=60,setsar=1,fade=in:st=0:d=0.15:color=white[c];" + ''.join(f'[p{i}]' for i in range(P)) + f"[c]concat=n={P+1}:v=1:a=0[v];[v]ass=views_teaser_{ar}.ass:fontsdir=fonts[out]"
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *[q for a, b in PARTS for q in ('-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', D + f'dalawang-views_{ar}.mp4')], '-loop', '1', '-t', str(CARD), '-i', f'../thumbnails/dalawang-views_{sz}.png', '-i', 'views_teaser.wav', '-filter_complex', fc, '-map', '[out]', '-map', f'{P + 1}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', f'{T:.2f}', '-movflags', '+faststart', f'dalawang-views_teaser_{sz}.mp4'], check=True)
print('teaser', round(T, 2), 's')
