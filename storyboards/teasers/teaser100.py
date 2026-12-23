# ~22-second Shorts teaser for "Isang Daang Araw": the hook -> the doctor's "isang daang araw" -> the folder of 100 videos ->
# "Good morning, mahal! Day 101." -> the movie-poster thumbnail with a push-in and the call to action.
import subprocess, numpy as np, scipy.io.wavfile as wf
V, MIX, CARD, OUT = '../video_100/isang-daang-araw.mp4', '../video_100/mix.wav', '../thumbnails/isang-daang-araw_movie_9x16.png', 'isang-daang-araw_teaser.mp4'
SEGS = [(0.0, 8.2), (54.6, 58.5), (164.5, 169.6), (170.0, 173.1)]; C = 2.6; SR = 48000
# captions: (start, end, text) in the source video's time
CAPS = [(0.0, .6, 'SABI NI PAOLO,'), (1.4, 2.5, 'PARANG PANAGINIP'), (2.5, 3.5, 'DAW SI CARLA.'), (3.74, 4.86, 'HINDI NIYA ALAM…'), (4.86, 5.84, 'SI CARLA PALA'),
        (5.84, 6.9, 'ANG MAWAWALA…'), (6.9, 8.1, 'NA PARANG PANAGINIP.'), (54.7, 56.0, 'STAGE FOUR NA PO.'), (56.0, 57.08, 'MGA ISANG DAANG'), (57.08, 58.4, 'ARAW… SIGURO.'),
        (164.6, 165.4, 'ISANG DAANG'), (165.4, 166.4, 'VIDEO.'), (166.46, 167.5, 'ISA PARA SA'), (167.5, 168.4, 'BAWAT ARAW…'), (168.4, 169.5, 'NA WALA NA SIYA.'),
        (170.08, 171.8, 'GOOD MORNING, MAHAL!'), (171.82, 173.0, 'DAY 101.')]
sr, m = wf.read(MIX); m = m.astype(np.float64) / 32768
def seg(a, b, fi=.05, fo=.15):
    y = m[int(a * SR):int(b * SR)].copy(); f, g = int(fi * SR), int(fo * SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-g:] *= np.linspace(1, 0, g)[:, None]; return y
L = SEGS[-1]; parts = [seg(a, b) for a, b in SEGS] + [seg(L[1], L[1] + C, fi=.02, fo=1.4) * .7]
out = np.concatenate(parts); T = sum(b - a for a, b in SEGS) + C; out = out[:int(T * SR)]
tb = np.arange(int(1.2 * SR)) / SR; boom = np.sin(2 * np.pi * 48 * tb) * np.exp(-tb * 4) * .35
j = int((T - C) * SR); out[j:j + len(boom)] += boom[:len(out) - j, None]
out = out / np.abs(out).max() * .9; wf.write(OUT.replace('.mp4', '.wav'), SR, (out * 32767).astype(np.int16))
def ts(x): return f"0:{int(x // 60):02d}:{x % 60:05.2f}"
def to_out(t):
    acc = 0
    for a, b in SEGS:
        if a <= t <= b: return acc + t - a
        acc += b - a
hdr = open('utang_teaser.ass').read().split('[Events]')[0] + '[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
ev = [f"Dialogue: 2,{ts(0)},{ts(T)},Bar,,0,0,0,,{{\\p1\\pos(30,73)}}m 0 0 l 20 0 20 174 0 174{{\\p0}}",
      f"Dialogue: 1,{ts(.05)},{ts(T)},Logo,,0,0,0,,{{\\clip(50,0,1080,400)\\move(-502,160,98,160,0,450)}}KWENTONGPAGONG"]
for a, b, t in CAPS: ev.append(f"Dialogue: 3,{ts(to_out(a))},{ts(to_out(b))},Cap,,0,0,0,,{{\\pos(540,1450)\\fad(100,60)\\blur8\\t(0,140,\\blur0)}}{t}")
ev.append(f"Dialogue: 4,{ts(T - C + .2)},{ts(T)},Cta,,0,0,0,,{{\\pos(540,300)\\fad(250,0)}}▶ PANOORIN ANG BUONG KUWENTO")
ass = OUT.replace('.mp4', '.ass'); open(ass, 'w').write(hdr + '\n'.join(ev) + '\n')
N = int(round(C * 30)); fc = ''; ins = []
for k, (a, b) in enumerate(SEGS):
    fc += f"[{k}:v]setpts=PTS-STARTPTS,scale=1080:1920,setsar=1,fps=30" + (",fade=in:st=0:d=0.15:color=white" if k else "") + f"[s{k}];"
fc += f"[{len(SEGS)}:v]scale=2160:3840,zoompan=z='1+0.06*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s=1080x1920:fps=30,setsar=1,fade=in:st=0:d=0.15:color=white[c];"
fc += ''.join(f"[s{k}]" for k in range(len(SEGS))) + f"[c]concat=n={len(SEGS) + 1}:v=1:a=0[v];[v]ass={ass}:fontsdir=fonts[out]"
ins = [x for a, b in SEGS for x in ('-ss', str(a), '-t', str(b - a), '-i', V)]   # one input per segment keeps memory low
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-loop', '1', '-t', str(C), '-i', CARD, '-i', OUT.replace('.mp4', '.wav'), '-filter_complex', fc,
                '-map', '[out]', '-map', f'{len(SEGS) + 1}:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', str(T),
                '-movflags', '+faststart', OUT], check=True)
print('ok', round(T, 2))
