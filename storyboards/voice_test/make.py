# five-second voice test: Pio through the ElevenLabs API over one shot of the Time of Death trailer. python3 make.py <16:9 shot> <9:16 shot>
import numpy as np, subprocess, sys; sys.path.insert(0, '..'); import captions_lib as c
import scipy.signal as sg, scipy.io.wavfile as wf
sr, T, OFF = 48000, 5.6, .3; n = int(sr * T); t = np.arange(n) / sr; r = np.random.default_rng(4)
v = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pio_test.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); v = v / abs(v).max() * .8
vo = np.zeros(n); k = int(OFF * sr); m = min(len(v), n - k); vo[k:k + m] = v[:m]
lp = lambda x, f: sg.sosfilt(sg.butter(2, f, 'low', fs=sr, output='sos'), x)
drone = sum(a * np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * .13 * t + f)) for f, a in ((55, .5), (55.4, .4), (82.4, .22), (116.5, .12))) * np.clip(t / .8, 0, 1)
wind = lp(r.standard_normal(n), 420); wind = wind / wind.std() * .12 * (.7 + .3 * np.sin(2 * np.pi * .3 * t))
hit = np.where(t > 3.0, 1, 0); th = lp(r.standard_normal(n), 150); th = th / th.std() * .5 * hit * np.exp(-np.clip(t - 3.0, 0, 9) * 1.5) * np.clip((t - 3.0) / .02, 0, 1)
beat = sum(np.exp(-np.clip(t - b, 0, 9) * 16) * (t > b) * np.sin(2 * np.pi * 52 * (t - b)) for b0 in (.4, 1.35, 2.3, 3.7, 4.4) for b in (b0, b0 + .2))
bed = .36 * (.09 * drone + .16 * wind + .22 * th + .22 * beat); env = np.convolve(abs(vo), np.ones(4800) / 4800, 'same'); bed *= 1 - .45 * np.clip(env * 6, 0, 1)
mix = (vo + bed) * np.clip((T - t) / .35, 0, 1); mix *= min(1, .92 / abs(mix).max()); wf.write('mix.wav', sr, (np.stack([mix, mix], 1) * 32767).astype(np.int16))
on = env > .03; print('voice over bed: %.1f dB' % (20 * np.log10(vo[on].std() / bed[on].std())))
W = [('AKALA NIYA,', .08, .8), ('MAG-ISA', .85, 1.35), ('LANG SIYA.', 1.35, 2.2), ('PERO MAY', 2.72, 3.12), ('NAKATAYO…', 3.12, 3.85), ('SA LIKOD', 3.93, 4.5), ('NIYA.', 4.5, 5.1)]
for ar, f, wh in (('169', sys.argv[1], '1920:1080'), ('916', sys.argv[2], '1080:1920')):
    open('c.ass', 'w').write(c.HDR[ar] + '\n'.join(c.logo(T, ar) + [c.cap(a + OFF, b + OFF, w, ar) for w, a, b in W]) + '\n')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f, '-i', 'mix.wav', '-vf', f'scale={wh},ass=c.ass:fontsdir=../video_lola/fonts,fade=t=out:st={T - .3}:d=0.3', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'pio_test_{ar}.mp4'], check=True)
