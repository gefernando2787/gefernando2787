# ≤15 s teaser of the full-series film: "Nasaan ang anak ko?!" -> "Ako ang nagsakay sa kanya." -> "'Tay?" two heads turn -> thumbnail. Sound = the film's own new mix.
import json, subprocess, sys, numpy as np, scipy.io.wavfile as wf
sys.path.insert(0, '..')
from captions_lib import HDR, logo, cap, cta
W0 = sys.argv[1]; F = json.load(open('../video_pagasa_full/parts.json')); SR = 48000; full = wf.read(W0 + '/full.wav', mmap=True)[1]
sec = lambda x: sum(float(v) * k for v, k in zip(x.split(':'), (3600, 60, 1)))
P = []
for e, k, a, b in ((1, '6j', .1, 3.7), (8, '1a', 0, 2.8), (6, '7h', .1, 4.3), (9, '7g', .5, 2.8)):
    s = next(s for s in json.load(open(f'../video_pagasa_ep{e}/timeline.json'))['shots'] if s['id'] == k); P.append((e, s['start'] + a, s['start'] + b))
CARD = round(14.95 - sum(b - a for _, a, b in P), 2); aud, caps, t = [], [], 0.0
for e, a, b in P:
    c = next(p for p in F if p['kind'] == 'clip' and p['ep'] == e and p['a'] <= a < p['b']); i = int((c['t'] + a - c['a']) * SR); y = full[i:i + int((b - a) * SR)].astype(np.float64) / 32768; f = int(.06 * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; aud.append(y)
    for l in open(f'../video_pagasa_ep{e}/captions_169.ass'):
        if l.startswith('Dialogue: 3'):
            q = l.split(',', 9); e0, e1 = sec(q[1]), sec(q[2])
            if a - .02 <= e0 < b - .1: caps.append((t + e0 - a, t + min(e1, b) - a, q[9].split('}')[-1].strip()))
    t += b - a
CUT = t; T = CUT + CARD; assert T <= 15; print('card', CARD, 'captions', [c[2] for c in caps])
m = wf.read(W0 + '/title.wav')[1][int(.12 * SR):].astype(np.float64) / 32768; n = int(CARD * SR); m = np.vstack([m, np.zeros((n, 2))])[:n]; tt = np.arange(n) / SR; m = m * .9 * np.minimum(1, (CARD - tt) / .5)[:, None] + (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 3.5) * .4)[:, None]
y = np.concatenate(aud + [m]); y *= .92 / np.abs(y).max(); wf.write('pagasa_full_teaser.wav', SR, (y * 32767).astype(np.int16))
for ar, W, H, name in (('916', 1080, 1920, '9x16'), ('169', 1920, 1080, '16x9')):
    ev = logo(CUT, ar) + [cap(a, b, tx, ar, None) for a, b, tx in caps]; open(f'pagasa_full_teaser_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(ev) + '\n'); N = int(round(CARD * 60)); inp, fc = [], ''
    for i, (e, a, b) in enumerate(P): inp += ['-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f'../video_pagasa_ep{e}/barangay-pag-asa-ep{e}_{ar}.mp4']; fc += f"[{i}:v]setpts=PTS-STARTPTS,fps=60,scale={W}:{H},setsar=1[p{i}];"
    fc += f"[4:v]scale={W * 2}:{H * 2},zoompan=z='1+0.02*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s={W}x{H}:fps=60,setsar=1,fade=in:st=0:d=0.15:color=white[c];[p0][p1][p2][p3][c]concat=n=5:v=1:a=0[v];[v]ass=pagasa_full_teaser_{ar}.ass:fontsdir=fonts[o]"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-i', f'../thumbnails/barangay-pag-asa_full_{name}.png', '-i', 'pagasa_full_teaser.wav', '-filter_complex', fc, '-map', '[o]', '-map', '5:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', f'{T:.2f}', '-movflags', '+faststart', f'barangay-pag-asa-full_teaser_{name}.mp4'], check=True)
