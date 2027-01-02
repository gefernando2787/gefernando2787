# Original orchestral score for the fast trailer, written to the marks in edit.json and played with FluidR3_GM.sf2 (Frank Wen, MIT licence: apt install fluidsynth fluid-soundfont-gm). usage: score.py -> score.wav
# One theme, A C B G#: it stops on the note that wants to go home and never does. Music box, then cello, then horns, then everybody.
import json, os, subprocess, mido, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); J = json.load(open('edit.json')); M = {}; [M.setdefault(e['mark'], []).append(e['t']) for e in J['clips']]; m = lambda k, i=0: M[k][i]; EV = []; R = np.random.default_rng(4)
I = dict(pno=(0, 0, 64, 100), box=(1, 10, 84, 105), vn=(2, 48, 40, 112), vc=(3, 42, 84, 118), cb=(4, 43, 76, 118), tre=(5, 44, 50, 105), piz=(6, 45, 74, 112), leg=(7, 49, 64, 108), choir=(8, 52, 64, 118), tim=(10, 47, 60, 120), tbn=(11, 57, 80, 112), hn=(12, 60, 46, 118), tuba=(13, 58, 70, 118), taiko=(14, 116, 64, 127), solo=(15, 40, 54, 108), kit=(9, 48, 64, 112))
def n(i, t, d, p, v=80):
    for q in (p if isinstance(p, (list, tuple)) else [p]): j = R.uniform(0, .006); c = I[i][0]; EV.append((max(0, t + j), 1, mido.Message('note_on', channel=c, note=int(q), velocity=int(max(1, min(127, v * R.uniform(.94, 1.04))))))); EV.append((t + j + d, 0, mido.Message('note_off', channel=c, note=int(q))))
def swell(i, a, b, x, y):      # expression ramp from x to y
    for k in range(31): EV.append((a + (b - a) * k / 30, .5, mido.Message('control_change', channel=I[i][0], control=11, value=int(x + (y - x) * (k / 30) ** 1.6))))
def full(i, t, v=127): EV.append((t, .4, mido.Message('control_change', channel=I[i][0], control=11, value=v)))
TH = (69, 72, 71, 68); AM, F, DM, E = (57, 60, 64), (53, 57, 60), (50, 57, 62), (52, 56, 59)
def impact(t, root=33, v=120, d=2.2, ch=AM, up=None):      # up: how long the upper voices hold (short when the theme follows)
    [full(i, t - .02) for i in ('tbn', 'tuba', 'hn', 'choir', 'vn', 'cb', 'leg')]; n('tuba', t, d, [root, root + 12 if root < 34 else root], v); u = up or d; n('tbn', t, u, [root + 12, root + 19], v); n('hn', t, u, ch, v); n('vn', t, u, [q + 12 for q in ch] + [root + 12], v * .85); n('choir', t, u, [q + 12 for q in ch], v * .85); n('taiko', t, 1, [36, 41, 43], 127); n('tim', t, 1.2, [root + 12, root], 127); n('kit', t, 2, [49, 36], v * .85)
def beat(a, b, q, v0=80, v1=118, hats=False):      # war drums: 3+3+2
    for i, t in enumerate(np.arange(a, b - .03, q / 2)):
        k = (t - a) / (b - a); v = v0 + (v1 - v0) * k; s = i % 8
        if s in (0, 3, 6): n('taiko', t, .5, (36, 43, 40)[(0, 3, 6).index(s)], v); s == 0 and n('tim', t, .4, 45, v * .85)
        if s == 4: n('kit', t, .3, 38, v * .75)
        if hats or k > .5: n('taiko', t, .2, 60, v * .5)
def ost(a, b, q, chords, v0=70, v1=105, bar=8, up=0, hi=False):      # driving strings
    for i, t in enumerate(np.arange(a, b - .03, q / 2)):
        k = (t - a) / (b - a); v = v0 + (v1 - v0) * k; c = chords[(i // bar) % len(chords)]; r = c[0] - 12 + up; p = (r, r, c[2] - 12 + up, r, c[1] - 12 + up, r, c[2] - 12 + up, r + 1)[i % 8]
        n('vc', t, q * .4, p, v * (1.12 if i % 4 == 0 else .92)); n('piz', t, q * .4, [p + 12], v * .85); i % bar == 0 and n('cb', t, q * bar / 2 * .95, r - 12 if r > 43 else r, v)
        if hi: [n('vn', t + z * q / 4, q * .22, c[(i * 2 + z) % 3] + 24 + up, v * .7) for z in (0, 1)]
def theme(i, t, step, v=90, o=0, last=1.8): [n(i, t + k * step, step * (last if k == 3 else .98), [p + o] if not isinstance(o, tuple) else [p + z for z in o], v + 3 * k) for k, p in enumerate(TH)]
# 1 hook: a music box under the question, tremolo climbing by half steps, cut dead on "Bukas"
b0 = m('bukas'); swell('tre', 0, b0, 45, 127); swell('cb', 0, b0, 60, 127); n('cb', 0, b0, [33, 45], 88)
for k in range(4): n('tre', k * b0 / 4, b0 / 4, [57 + k, 60 + k, 68 + k], 84 + 9 * k)
[theme('box', .15 + k * 2.0, .5, 88 + 5 * k, 12, 1) for k in range(4) if .15 + k * 2 < b0 - 1.2]; [n('tim', t, .4, 33, 70 + 6 * t) for t in np.arange(.1, b0 - .1, 1.)]
c1 = m('card'); impact(c1, 33, 122, 2.1, AM, .22); [theme(i, c1 + .22, .46, 122, o) for i, o in (('hn', (0, -12)), ('leg', (0, 12)), ('tbn', -12), ('pno', (0, 12)), ('choir', 12))]
# 2 the case: cello ostinato, the theme on violins, the clock climbs, then one warm breath
s2, ck, out, ca, st = m('setup'), m('clock'), m('out'), m('calm'), m('stop'); q = (ck - s2) / 24; full('vn', s2 - .1); full('cb', s2 - .1); full('choir', s2 - .1, 70); ost(s2, ck, q, [AM, F, DM, E], 74, 104); beat(s2 + 8 * q, ck, q, 50, 92)
theme('leg', s2 + 4 * q, 2 * q, 92, 0); theme('leg', s2 + 12 * q, 2 * q, 104, (0, 12)); theme('hn', s2 + 16 * q, 2 * q, 92, -12)
full('tre', ck - .05, 90); [n('tre', ck + k * (out - ck) / 9, (out - ck) / 9, [64 + k, 71 + k, 76 + k], 92 + 3 * k) for k in range(9)]; [n('taiko', t, .2, 43, 60 + 40 * (t - ck)) for t in np.arange(ck, out - .05, (out - ck) / 16)]; impact(out, 29, 112, .9, F)
full('leg', ca - .1); full('solo', ca - .1); n('leg', ca, st - ca, [53, 60, 64, 69], 78); [n('pno', ca + k * .3, 1.2, p, 84) for k, p in enumerate((65, 69, 72, 76, 72, 77))]; n('solo', ca + .3, 1.0, 76, 88); n('solo', ca + 1.3, st - ca - 1.3, 81, 94)
# 3 the morning after: low choir and a cello that remembers the theme
co, ri, dr = m('cold'), m('rise'), m('drive'); swell('choir', co, ri + 1.4, 62, 127); swell('leg', co, ri + 1.4, 60, 127); swell('cb', co, ri + 1.4, 80, 127)
for k, c in enumerate((AM, F, DM, E)): a = co + k * (ri + 1.4 - co) / 4; d = (ri + 1.4 - co) / 4; n('choir', a, d, c, 88); n('leg', a, d, [z + 12 for z in c], 72 + 9 * k); n('cb', a, d, c[0] - 24, 95)
theme('vc', co + .6, 1.3, 104, -12); theme('solo', co + 6.4, .95, 96, 0, 1.3); [n('tim', t, .5, 33, 72 + 4 * (t - co)) or n('tim', t + .28, .4, 33, 55 + 4 * (t - co)) for t in np.arange(co, ri, 1.15)]
[n('tre', ri + k * .145, .16, [64 + k, 67 + k, 76 + k], 90 + 3 * k) for k in range(10)]; h = [t for t in M['hit'] if ri < t < dr][0]; impact(h, 32, 116, 1.1, E); full('tre', h + 1); swell('tre', h + 1, dr, 60, 127); n('tre', h + 1, dr - h - 1, [56, 59, 65, 68], 100)
# 4 the coffins: war drums, brass on every slam, choir over the open lids
li, hu = m('lids'), m('hush'); q = (li - dr) / 24; ost(dr, li, q, [AM, F, DM, E], 88, 112, 8, 0, True); beat(dr, li, q, 88, 116); theme('hn', dr + 4 * q, 2 * q, 104, -12); theme('hn', dr + 13 * q, 2 * q, 112, (-12, 0)); [impact(t, r, 118, 1.2, c) for t, r, c in zip(M['slam'], (33, 29, 28), (AM, F, E))]
full('choir', li - .05); [impact(li + .15 + k * .55, 33 + k, 90 + 6 * k, .5, tuple(z + k for z in AM)) for k in range(5)]; ost(li, m('slam', 2), q, [AM], 100, 118, 8, 1)
# only a phone, and a music box that knows the tune
ph, lo, c4 = m('phone'), m('low'), m('card', 1); full('tre', ph - .1, 70); n('tre', m('ring'), lo - m('ring'), [88], 70); theme('box', m('ring') + .5, .85, 88, 12); full('cb', ph - .1); n('cb', ph, lo - ph, [28, 40], 96); swell('tre', lo, c4, 70, 127); n('tre', lo + .05, c4 - lo - .1, [52, 58, 64, 70], 100); swell('choir', lo, c4, 40, 127); n('choir', lo, c4 - lo - .1, [58, 64], 100); impact(lo + .6, 28, 96, .8, E)
impact(c4, 33, 127, 2.4, AM, .22); [theme(i, c4 + .22, .5, 122, o) for i, o in (('hn', (0, -12)), ('leg', (0, 12)), ('tbn', -12), ('pno', (0, 12)), ('choir', 12))]
# 5 it closes in: everything, up a step at the knock, rising to the room of lamps
cs, kn, ro, la, si, ti = m('chase'), m('knock'), m('roll'), m('lamps'), m('silence'), m('title'); q = (kn - cs) / 20; full('vn', cs - .1); full('choir', cs - .1, 105); ost(cs, kn, q, [AM, F, DM, E], 98, 116, 8, 0, True); beat(cs, kn, q, 96, 120, True); theme('hn', cs + 4 * q, 2 * q, 114, (-12, 0)); theme('leg', cs + 12 * q, 2 * q, 116, (0, 12)); theme('tbn', cs + 12 * q, 2 * q, 104, -12)
q2 = (ro - kn) / 16; ost(kn, ro, q2, [AM, F, DM, E], 106, 120, 8, 1, True); beat(kn, ro, q2, 106, 124, True); theme('hn', kn, 2 * q2, 118, (-11, 1)); theme('choir', kn + 8 * q2, 2 * q2, 116, (1, 13)); theme('leg', kn + 8 * q2, 2 * q2, 116, (1, 13)); [impact(t, 34, 112, .5, tuple(z + 1 for z in AM)) for t in (kn, m('low', 1))]
for k in range(16): t = ro + k * (la - ro) / 16; n('vn', t, .16, [57 + k, 64 + k, 69 + k], 96 + 2 * k); n('tre', t, .2, [45 + k, 57 + k], 100); n('taiko', t, .2, [36, 43], 84 + 2.6 * k); n('kit', t, .1, 38, 70 + 3 * k); n('vc', t, .16, 45 + k, 112)
for k, c in enumerate((AM, F, DM, E)): t = la + k * (si - la) / 4; [impact(t, c[0] - 24, 120 + 2 * k, (si - la) / 4 * .97, c)]
theme('hn', la, (si - la) / 4, 120, (-12, 0), .95); theme('leg', la, (si - la) / 4, 122, (0, 12), .95); theme('choir', la, (si - la) / 4, 122, (0, 12), .95); beat(la, si, (si - la) / 12, 112, 127, True)
impact(ti + .1, 33, 116, .8); impact(ti + .95, 33, 127, 2.3, AM, .22); [theme(i, ti + 1.17, .48, 122, o) for i, o in (('hn', (0, -12)), ('leg', (0, 12)), ('tbn', -12), ('pno', (0, 12)), ('choir', 12))]
# 6 Window 3 again: a lone piano, strings that will not settle, nothing at "Bukas", the question left open
of, he, s3, en = m('office'), m('heart'), m('stop', 1), m('end'); theme('pno', of + .3, .9, 88, 0, 1.5); theme('pno', of + 4.1, .75, 96, (0, -12), 1.3); swell('tre', of, he + .9, 30, 120); [n('tre', of + k * (he + .9 - of) / 4, (he + .9 - of) / 4, [57 + k, 60 + k, 68 + k], 84 + 7 * k) for k in range(4)]; full('cb', of); n('cb', of, he + .9 - of, 33, 84)
impact(s3, 33, 127, .5); theme('box', en + .25, .55, 96, 12, 2.2); theme('pno', en + .25, .55, 88, 0, 2.2); full('leg', en); n('leg', en + .2, 3.2, [45, 52, 60], 74); n('choir', en + 1.9, 1.5, [57, 64, 68], 84)
mid = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=1000000))      # 1 beat = 1 s, so ticks are times
for c, p, pan, vol in I.values(): tr += [mido.Message('program_change', channel=c, program=p), mido.Message('control_change', channel=c, control=7, value=vol), mido.Message('control_change', channel=c, control=10, value=pan), mido.Message('control_change', channel=c, control=91, value=74)]
now = 0
for t, _, x in sorted(EV, key=lambda e: (e[0], e[1])): k = round(t * 960); tr.append(x.copy(time=max(0, k - now))); now = max(now, k)
mid.save('score.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-r', '48000', '-g', '.35', '-o', 'synth.reverb.room-size=.8', '-o', 'synth.reverb.level=.6', '-o', 'synth.polyphony=1024', '-F', 'score.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', 'score.mid'], check=True); print(len(EV), 'events')
