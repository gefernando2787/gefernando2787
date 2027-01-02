# ~16-second Shorts teaser for "Si Mama at ang TikTok": the hook (0-6.61 s) -> jump to the twist (161.51-168.79 s: "Limampu't dalawang
# video. Lahat, 'Only me.' Hindi pala siya tumigil. Itinago lang niya.") -> the movie-poster thumbnail with a push-in and the call to action.
import subprocess, numpy as np, scipy.io.wavfile as wf
V, MIX, CARD = '../video_tiktok/si-mama-at-ang-tiktok.mp4', '../video_tiktok/mix.wav', '../thumbnails/si-mama-tiktok_movie_9x16.png'
A, B, C = (0.0, 6.61), (161.51, 168.79), 2.6
dA, dB = A[1] - A[0], B[1] - B[0]; T = dA + dB + C; SR = 48000
sr, m = wf.read(MIX); m = m.astype(np.float64) / 32768
def seg(a, b, fi=.03, fo=.12):
    y = m[int(a * SR):int(b * SR)].copy(); f, g = int(fi * SR), int(fo * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-g:] *= np.linspace(1, 0, g)[:, None]; return y
tail = seg(B[1], B[1] + C, fi=.02, fo=1.4) * .7          # the score carries on under the card
tt = np.arange(int(.4 * SR)) / SR; wh = np.random.default_rng(3).normal(0, 1, len(tt)) * np.sin(np.pi * tt / .4) ** 2 * .05
out = np.concatenate([seg(*A), seg(*B), tail])
i = int((dA - .15) * SR); out[i:i + len(wh)] += wh[:, None]                         # whoosh into the twist
tb = np.arange(int(1.2 * SR)) / SR; boom = np.sin(2 * np.pi * 48 * tb) * np.exp(-tb * 4) * .4
j = int((dA + dB) * SR); out[j:j + len(boom)] += boom[:len(out) - j, None]
out = out[:int(T * SR)]; out = out / np.abs(out).max() * .9; wf.write('tiktok_teaser.wav', SR, (out * 32767).astype(np.int16))
def ts(x): return f"0:{int(x // 60):02d}:{x % 60:05.2f}"
o = dA - (B[0] - 161.4)   # word times in B were measured from 161.4 s
caps = [(0.0, .94, 'NAHIHIYA AKO NOON'), (.94, 1.9, 'SA NANAY KONG'), (1.9, 2.9, 'NAGTI-TIKTOK.'), (3.04, 4.38, 'NGAYON, DOON KO NA LANG'), (4.38, 5.1, 'SIYA NAKIKITA'), (5.1, 6.4, 'ARAW-ARAW.'),
        (o + 0, o + 1.28, "LIMAMPU'T DALAWANG"), (o + 1.28, o + 2.2, 'VIDEO.'), (o + 2.2, o + 3.6, 'LAHAT, "ONLY ME."'),
        (o + 4.1, o + 4.66, 'HINDI PALA SIYA'), (o + 4.66, o + 5.6, 'TUMIGIL.'), (o + 5.66, o + 6.9, 'ITINAGO LANG NIYA.')]
hdr = open('utang_teaser.ass').read().split('[Events]')[0] + '[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
ev = [f"Dialogue: 2,{ts(0)},{ts(T)},Bar,,0,0,0,,{{\\p1\\pos(30,73)}}m 0 0 l 20 0 20 174 0 174{{\\p0}}",
      f"Dialogue: 1,{ts(.05)},{ts(T)},Logo,,0,0,0,,{{\\clip(50,0,1080,400)\\move(-502,160,98,160,0,450)}}KWENTONGPAGONG"]
for a, b, t in caps: ev.append(f"Dialogue: 3,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\pos(540,1450)\\fad(100,60)\\blur8\\t(0,140,\\blur0)}}{t}")
ev.append(f"Dialogue: 4,{ts(dA + dB + .2)},{ts(T)},Cta,,0,0,0,,{{\\pos(540,300)\\fad(250,0)}}▶ PANOORIN ANG BUONG KUWENTO")
open('tiktok_teaser.ass', 'w').write(hdr + '\n'.join(ev) + '\n')
N = int(round(C * 30))
fc = (f"[0:v]trim={A[0]}:{A[1]},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1,fps=30[a];"
      f"[1:v]trim={B[0]}:{B[1]},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1,fps=30,fade=in:st=0:d=0.15:color=white[b];"
      f"[2:v]scale=2160:3840,zoompan=z='1+0.06*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s=1080x1920:fps=30,setsar=1,fade=in:st=0:d=0.15:color=white[c];"
      f"[a][b][c]concat=n=3:v=1:a=0[v];[v]ass=tiktok_teaser.ass:fontsdir=fonts[out]")
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', V, '-i', V, '-loop', '1', '-t', str(C), '-i', CARD, '-i', 'tiktok_teaser.wav', '-filter_complex', fc,
                '-map', '[out]', '-map', '3:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', str(T),
                '-movflags', '+faststart', 'si-mama-at-ang-tiktok_teaser.mp4'], check=True)
print('ok', round(T, 2))
