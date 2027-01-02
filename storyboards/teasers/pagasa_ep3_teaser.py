# ≤15 s teaser of the "Barangay Pag-asa" Episode 3: the hand on his shoulder, then the thumbnail. House captions (captions_lib).
import json, re, subprocess, sys, numpy as np, scipy.io.wavfile as wf
sys.path.insert(0, '..'); sys.path.insert(0, '../video_pagasa_ep3')
from captions_lib import HDR, logo, cap, cta, chunk_line
D = '../video_pagasa_ep3/'; tl = json.load(open(D + 'timeline.json')); S = {s['id']: s for s in tl['shots']}
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
PARTS = [(st('1c'), en('1c')), (st('1f'), en('1f') - .1), (st('2c') + .05, st('2c') + 1.45), (st('1h') + .2, en('1h') - .3)]   # what is that? → the envelope shows → it's in the blood → Jepoy, you again?
CARD = round(14.98 - sum(b - a for a, b in PARTS), 2)
sec = lambda x: sum(float(v) * k for v, k in zip(x.split(':'), (3600, 60, 1)))   # caption timing comes from the trailer (matched to the voice)
events = [(sec(p[1]), sec(p[2]), p[9].split('}')[-1].strip()) for p in (l.split(',', 9) for l in open(D + 'captions_169.ass') if l.startswith('Dialogue: 3'))]
SR = 48000; sr, m = wf.read(D + 'mix.wav'); m = m.astype(np.float64) / 32768
aud, caps, t = [], [], 0.0
for a, b in PARTS:
    y = m[int(a * SR):int(b * SR)].copy(); f = int(.08 * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; aud.append(y)
    for e0, e1, tx in events:
        if e0 >= a - .02 and e0 < b - .1: caps.append((t + e0 - a, t + min(e1, b) - a, tx))
    t += b - a
CUT = t; T = CUT + CARD; assert T <= 15.0, T
tt = np.arange(int(CARD * SR)) / SR; tail = np.zeros((len(tt), 2)); boom = np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 3.5) * .5; tail += boom[:, None]
lo, hi = int(st('1i') * SR), int((st('1i') + CARD) * SR); mu = wf.read(D + 'music.wav')[1].astype(np.float64) / 32768; mu = mu[lo:lo + len(tail)]; tail += mu * .5 * np.linspace(1, 0, len(tail))[:, None]   # warm music under the card
a_ = np.concatenate(aud + [tail]); a_ = a_ / np.abs(a_).max() * .9; wf.write('pagasa_ep3_teaser.wav', SR, (a_ * 32767).astype(np.int16))
for ar, W, H, card, vid in [v for v in [('916', 1080, 1920, '../thumbnails/barangay-pag-asa-ep3_9x16.png', D + 'barangay-pag-asa-ep3_916.mp4'),
                            ('169', 1920, 1080, '../thumbnails/barangay-pag-asa-ep3_16x9.png', D + 'barangay-pag-asa-ep3_169.mp4')] if __import__('os').path.exists(v[4])]:
    ev = logo(CUT, ar) + [cap(a, b, tx, ar) for a, b, tx in caps] + [cta(CUT + .4, T, ar, (330, 90) if ar == '169' else None).replace('KUWENTO', 'EPISODE')]
    open(f'pagasa_ep3_teaser_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(ev) + '\n')
    N = int(round(CARD * 30)); fc = ''
    for i, (a, b) in enumerate(PARTS): fc += f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,scale={W}:{H},setsar=1,fps=30[p{i}];"
    fc += (f"[1:v]scale={W*2}:{H*2},zoompan=z='1+0.015*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s={W}x{H}:fps=30,setsar=1,fade=in:st=0:d=0.15:color=white[c];"
           f"[p0][p1][p2][p3][c]concat=n=5:v=1:a=0[v];[v]ass=pagasa_ep3_teaser_{ar}.ass:fontsdir=fonts[out]")
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', vid, '-loop', '1', '-t', str(CARD), '-i', card, '-i', 'pagasa_ep3_teaser.wav', '-filter_complex', fc,
                    '-map', '[out]', '-map', '2:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', f'{T:.2f}',
                    '-movflags', '+faststart', f"barangay-pag-asa-ep3_teaser_{'9x16' if ar == '916' else '16x9'}.mp4"], check=True)
print('teaser', round(T, 2), 's')
