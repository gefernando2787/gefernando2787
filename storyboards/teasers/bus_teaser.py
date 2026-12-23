# ≤15 s teaser for "Ang Huling Bus Pauwi" (16:9 and 9:16): the hook (last bus, one seat, two people) → the twist (Ben gives Lola
# the seat) → the story thumbnail with a push-in, white flash and boom, plus "▶ PANOORIN ANG BUONG KUWENTO". Captions from the full video's
# word timings via captions_lib (same font/size as every video).
import json, subprocess, sys, numpy as np, scipy.io.wavfile as wf
sys.path.insert(0, '..'); sys.path.insert(0, '../video_bus')
from captions_lib import HDR, logo, cap, cta
D = '../video_bus/'; tl = json.load(open(D + 'timeline.json')); S = {s['id']: s for s in tl['shots']}
st = lambda k: S[k]['start']; en = lambda k: S[k]['start'] + S[k]['dur']
PARTS = [(0.0, en('1d') - .1), (st('4a'), en('4a') - .1)]   # hook, twist
CARD = 1.95
events = json.load(open(D + 'events.json'))
SR = 48000; sr, m = wf.read(D + 'mix.wav'); m = m.astype(np.float64) / 32768
aud, caps, t = [], [], 0.0
for a, b in PARTS:
    y = m[int(a * SR):int(b * SR)].copy(); f = int(.08 * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; aud.append(y)
    for e0, e1, tx in events:
        if e0 >= a - .02 and e0 < b - .1: caps.append((t + e0 - a, t + min(e1, b) - a, tx))
    t += b - a
CUT = t; T = CUT + CARD; assert T <= 15.0, T
tt = np.arange(int(CARD * SR)) / SR; tail = np.zeros((len(tt), 2)); boom = np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 3.5) * .5; tail += boom[:, None]
lo, hi = int(st('6i') * SR), int((st('6i') + CARD) * SR); tail += m[lo:hi][:len(tail)] * .6 * np.linspace(1, 0, len(tail))[:, None]   # warm music under the card
a_ = np.concatenate(aud + [tail]); a_ = a_ / np.abs(a_).max() * .9; wf.write('bus_teaser.wav', SR, (a_ * 32767).astype(np.int16))
for ar, W, H, card, vid in [('916', 1080, 1920, '../thumbnails/ang-huling-bus-pauwi_story_9x16.png', D + 'ang-huling-bus-pauwi_916.mp4'),
                            ('169', 1920, 1080, '../thumbnails/ang-huling-bus-pauwi_story_16x9.png', D + 'ang-huling-bus-pauwi_169.mp4')]:
    ev = logo(T, ar) + [cap(a, b, tx, ar) for a, b, tx in caps] + [cta(CUT + .4, T, ar)]
    open(f'bus_teaser_{ar}.ass', 'w').write(HDR[ar] + '\n'.join(ev) + '\n')
    N = int(round(CARD * 30)); fc = ''
    for i, (a, b) in enumerate(PARTS): fc += f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,scale={W}:{H},setsar=1,fps=30[p{i}];"
    fc += (f"[1:v]scale={W*2}:{H*2},zoompan=z='1+0.06*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s={W}x{H}:fps=30,setsar=1,fade=in:st=0:d=0.15:color=white[c];"
           f"[p0][p1][c]concat=n=3:v=1:a=0[v];[v]ass=bus_teaser_{ar}.ass:fontsdir=fonts[out]")
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', vid, '-loop', '1', '-t', str(CARD), '-i', card, '-i', 'bus_teaser.wav', '-filter_complex', fc,
                    '-map', '[out]', '-map', '2:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', f'{T:.2f}',
                    '-movflags', '+faststart', f"ang-huling-bus-pauwi_teaser_{'9x16' if ar == '916' else '16x9'}.mp4"], check=True)
print('teaser', round(T, 2), 's')
