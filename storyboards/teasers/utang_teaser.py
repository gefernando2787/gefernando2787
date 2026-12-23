# 11-second Shorts teaser for "Utang na Loob": the shouting hook from the full video (0-8.58 s), then the movie-poster
# thumbnail with a slow push-in under "…bago ko nalaman ang totoo." Captions + KWENTONGPAGONG in the house CapCut style.
import subprocess, numpy as np, scipy.io.wavfile as wf
V, MIX, CARD = '../video_utang/utang-na-loob.mp4', '../video_utang/mix.wav', '../thumbnails/utang-na-loob_movie_9x16.png'
CUT, T = 8.58, 11.0
SR = 48000
sr, m = wf.read(MIX); m = m.astype(np.float64) / 32768; m = m[:int(T * SR)]
n = len(m); f = int(.6 * SR); m[n - f:] *= np.linspace(1, 0, f)[:, None]
tt = np.arange(int(1.2 * SR)) / SR; boom = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 4) * .45)[:, None]   # low hit on the reveal
i = int(CUT * SR); m[i:i + len(boom)] += boom[:n - i]
m = m / np.abs(m).max() * .9; wf.write('utang_teaser.wav', SR, (m * 32767).astype(np.int16))
def ts(x): return f"0:{int(x // 60):02d}:{x % 60:05.2f}"
caps = [(0.0, 1.4, 'MA, HINDI AKO'), (1.4, 2.66, 'ATM!'), (2.66, 3.5, 'WALA KANG UTANG'), (3.5, 4.3, 'NA LOOB!'), (4.4, 6.18, 'PINAG-ARAL KITA!'),
        (6.48, 7.12, 'IYAN ANG HULING'), (7.12, 7.82, 'SIGAWAN NAMIN'), (7.82, 8.58, 'NI MAMA,'), (8.58, 9.4, 'BAGO KO NALAMAN'), (9.4, 10.6, 'ANG TOTOO.')]
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Bungee,150,&H00E0E8EE,&H00E0E8EE,&H20202020,&H70181818,0,0,0,0,100,100,1,0,1,6,5,5,40,40,0,1
Style: Logo,Bebas Neue,112,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,0,2,4,0,0,0,1
Style: Bar,Bebas Neue,10,&H000FD8F2,&H000FD8F2,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Cta,Bebas Neue,78,&H00062A3A,&H00062A3A,&H008AE0FF,&H008AE0FF,0,0,0,0,100,100,2,0,3,18,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev = [f"Dialogue: 2,{ts(0)},{ts(T)},Bar,,0,0,0,,{{\\p1\\pos(30,73)}}m 0 0 l 20 0 20 174 0 174{{\\p0}}",
      f"Dialogue: 1,{ts(.05)},{ts(T)},Logo,,0,0,0,,{{\\clip(50,0,1080,400)\\move(-502,160,98,160,0,450)}}KWENTONGPAGONG"]
for a, b, t in caps:
    y = 1450 if a < CUT else 450
    ev.append(f"Dialogue: 3,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\pos(540,{y})\\fad(100,60)\\blur8\\t(0,140,\\blur0)}}{t}")
ev.append(f"Dialogue: 4,{ts(9.3)},{ts(T)},Cta,,0,0,0,,{{\\pos(540,300)\\fad(250,0)}}▶ PANOORIN ANG BUONG KUWENTO")
open('utang_teaser.ass', 'w').write(hdr + '\n'.join(ev) + '\n')
D = T - CUT; N = int(round(D * 30))
fc = (f"[0:v]trim=0:{CUT},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1,fps=30[a];"
      f"[1:v]scale=2160:3840,zoompan=z='1+0.06*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s=1080x1920:fps=30,setsar=1,fade=in:st=0:d=0.15:color=white[b];"
      f"[a][b]concat=n=2:v=1:a=0[v];[v]ass=utang_teaser.ass:fontsdir=fonts[out]")
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', V, '-loop', '1', '-t', str(D), '-i', CARD, '-i', 'utang_teaser.wav', '-filter_complex', fc,
                '-map', '[out]', '-map', '2:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', str(T),
                '-movflags', '+faststart', 'utang-na-loob_teaser.mp4'], check=True)
print('ok')
