# ≤15 s teaser of THE LAST TO KNOW: the glass -> the two lights -> "Kaliwa!" -> "Siya na lang ang hindi." -> poster. python3 lastknow_teaser.py (after video_lastknow/encode.sh)
import json, subprocess, numpy as np, scipy.io.wavfile as wf
TL = {s['id']: s for s in json.load(open('../video_lastknow/timeline.json'))['shots']}; SR = 48000; full = wf.read('../video_lastknow/mix.wav')[1] / 32768
P = [(TL[k]['start'] + a, TL[k]['start'] + b) for k, a, b in (('t1f', .1, 1.4), ('t1g', 1.0, 3.0), ('t1h', 0, .9), ('t4X11', 0, 2.2), ('t4X12', .1, 1.5), ('t4X13', 0, 1.2), ('t4d', 2.9, 5.9))]
CARD = round(14.9 - sum(b - a for a, b in P), 2); aud = []
for a, b in P: y = full[int(a * SR):int(a * SR) + int((b - a) * SR)].copy(); f = int(.03 * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; aud.append(y)
i = int(TL['title']['start'] * SR); m = full[i:i + int(CARD * SR)].copy(); f = int(.6 * SR); m[-f:] *= np.linspace(1, 0, f)[:, None]; wf.write('lastknow_teaser.wav', SR, (np.concatenate(aud + [m]) * 32767).astype(np.int16)); N = round(CARD * 60); print('card', CARD)
for ar, W, H, n in (('916', 1080, 1920, '9x16'), ('169', 1920, 1080, '16x9')):
    inp, fc = [], ''
    for k, (a, b) in enumerate(P): inp += ['-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f'../video_lastknow/the-last-to-know-trailer_{ar}_kp.mp4']; fc += f'[{k}:v]setpts=PTS-STARTPTS,fps=60,setsar=1[p{k}];'
    k = len(P); fc += f"[{k}:v]scale={W * 2}:{H * 2},zoompan=z='1+0.05*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s={W}x{H}:fps=60,setsar=1,fade=in:st=0:d=0.15:color=white[c];" + ''.join(f'[p{j}]' for j in range(k)) + f'[c]concat=n={k + 1}:v=1:a=0[v]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-i', f'../thumbnails/the-last-to-know-trailer_{n}.png', '-i', 'lastknow_teaser.wav', '-filter_complex', fc, '-map', '[v]', '-map', f'{k + 1}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', '14.9', '-movflags', '+faststart', f'the-last-to-know_teaser_{n}.mp4'], check=True)
