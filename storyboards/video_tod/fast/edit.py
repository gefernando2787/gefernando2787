# Fast cut of the Time of Death: Tomorrow trailer, made only from the rendered shots and recorded lines. Writes edit.json (picture clips, voice slices, sound marks).
# S = we see the speaker (lips stay in sync; a pause is jumped with a punch-in)   P = picture, with any line running over it   K = black
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__))); T = {s['id']: s for s in json.load(open('../timeline_169.json'))['shots']}; E = []; V = []; t = 0
def S(k, a, b, text, z=(1, 1.05), pre=.08, post=.08, c=(.5, .42), cv=None, mark=''):
    global t; snap(mark); s = T[k]; src = s['at'] + a - pre; d = round(b - a + pre + post, 3); V.append(dict(t=round(t + pre, 3), line=k, a=a, b=b, text=text)); E.append(dict(id=k, src=round(src, 3), d=d, z=z, c=c, cv=cv or c, t=round(t, 3), mark=mark)); t += d
def P(k, src, d, *v, z=(1.02, 1.10), c=(.5, .45), cv=None, fl='', mark=''):
    global t; snap(mark); [V.append(dict(t=round(t + o, 3), line=l, a=a, b=b, text=x)) for o, l, a, b, x in v]; E.append(dict(id=k, src=src, d=d, z=z, c=c, cv=cv or c, t=round(t, 3), fl=fl, mark=mark)); t += d
BEAT = .5      # the whole trailer runs on one pulse, 120 a minute; a marked clip starts on a beat (big cue) or on a half beat
BIG = {'card', 'cold', 'drive', 'chase', 'lamps', 'title', 'end', 'silence'}; HALF = {'setup', 'clock', 'out', 'slam', 'lids', 'ring', 'roll', 'office', 'knock', 'hush', 'calm', 'rise', 'low', 'tick', 'hit', 'heart', 'stop', 'bukas'}
def snap(mark):
    global t; g = BEAT if mark in BIG else BEAT / 2 if mark in HALF else 0
    if not g or not E: return
    u = -(-round(t / g, 4) // 1) * g; x = round(u - t, 3); L = E[-1]
    if x > .001: L['d'] = round(L['d'] + x, 3); t = u
def K(d, mark=''): P('black', 0, d, z=(1, 1), mark=mark)
# ---- 1 · hook: the paper says she is dead
S('1h', 0, 1.62, 'Ayon po kasi sa papel…', (1, 1.05), .15, mark='hook'); S('1h', 2.12, 3.26, 'patay na po kayo.', (1.25, 1.32), post=.25, mark='hit')
S('1i', 0, 1.2, 'Ha? E…', (1, 1.03), post=.1); S('1k', 0, 1.82, "Kailan daw po 'ko namatay?", (1.12, 1.18), post=.15)
P('1l', 2.3, .95, z=(1.5, 1.75), c=(.36, .5), cv=(.0, .33), fl='w', mark='hit'); S('1m', 0, .94, 'Bukas.', (1.3, 1.42), .3, .45, mark='bukas'); K(.8, 'tick')
P('q1', 0, 2.3, z=(1, 1), mark='card')
# ---- 2 · who she is, and the night that should have proved the paper wrong
P('2a', .3, 1.75, (.05, '2a', 0, 1.68, 'Ako si Ines Robles.'), z=(1, 1.12), mark='setup'); P('2c', .3, 1.15, (.02, '2a', 1.93, 3.1, 'Records examiner.'), fl='w', z=(1, 1.15))
P('2b', .5, 1.35, (.02, '2a', 3.62, 6.21, 'Trabaho kong malaman kung totoo ang papel.')); P('6a', 1.6, 1.3, z=(1.1, 1.3))
S('2f', 0, 1.8, "Sir, buhay 'yung babae.", (1, 1.06)); S('2g', 0, 2.02, "Encoding error lang 'yan, hija.", (1.05, 1.12), post=.12)
P('3a', 1.47, 2.2, (.03, '3a', 1.2, 3.33, 'Hanggang lumipas ang nine fourteen.'), z=(1, 1.15), mark='rain'); P('3d', 3.0, 1.75, z=(1, 1.35), c=(.5, .5), mark='clock'); P('3e', .15, 1.1, z=(1.05, 1.1), mark='out')
S('3f', 0, 1.9, "Buhay pa 'ko.", (1, 1.08), post=.1, mark='calm'); K(.45, 'stop')
P('3g', 0, 1.45, (.05, '3h', 0, 1.42, 'Celia Manalo.'), z=(1, 1.1), mark='cold'); S('3h', 1.84, 2.9, 'Namatay kagabi.', (1, 1.08)); P('3i', .5, 1.4, (.05, '3h', 3.42, 4.67, 'Nasunog ang kotse.'), z=(1.1, 1.3), c=(.5, .5), fl='w', mark='hit')
S('3j', 0, 1.42, 'Anong oras?', (1.05, 1.12)); S('3k', 0, 1.18, 'Nine fourteen.', (1.15, 1.2), post=.2, mark='tock')
S('3m', 1.46, 3.74, 'bakit kayo ang nakapirmang testigo?', (1.1, 1.18), c=(.45, .4)); P('3n', 1.75, 1.45, z=(1.25, 1.6), c=(.7, .5), cv=(1, .24), mark='rise')
S('3o', 0, 1.02, "Hindi ako 'to.", (1, 1.04), mark='hit'); S('3o', 1.57, 3.07, "Pero sulat ko 'to.", (1.28, 1.36), post=.3)
# ---- 3 · eleven more
P('4a', .5, 1.1, (.05, '4a', 0, .98, 'Hindi lang siya.'), z=(1, 1.12), mark='drive'); S('4a', 1.45, 2.42, 'May labing-isa pa.', (1.35, 1.42))
P('q2', 0, 1.1, z=(1, 1), mark='slam'); S('4c', 1.39, 2.48, "'Pag binuksan 'yan…", (1.45, 1.52), c=(.66, .42), cv=(.68, .42)); S('4c', 2.84, 4.37, 'hindi mo na maisasara.', (1.8, 1.9), c=(.67, .38), cv=(.7, .4), post=.1)
S('4d', 0, 1.36, "Buksan n'yo po.", (1.05, 1.12)); S('4e', 0, .8, 'Jusko…', (1, 1.05), .3, mark='slam'); S('4e', 1.38, 2.52, 'walang laman.', (1.28, 1.35))
S('4f', 0, 2.99, 'Wala. Wala rin. Lahat sila.', (1, 1.25), mark='lids'); P('q3', 0, 1.1, z=(1, 1), mark='slam')
P('4g', .15, .75, z=(1.1, 1.14), mark='hush'); P('4h', .1, 1.6, z=(1, 1.25), c=(.5, .45), mark='ring'); S('4i', 0, 2.14, "Tigilan mo ang paghahanap sa 'min.", (1.05, 1.15), post=.05, mark='phone'); S('4k', 0, 1.52, "May sumusunod sa 'yo.", (1.0, 1.3), post=.5, c=(.4, .4), cv=(.55, .4), mark='low')
P('q4', 0, 2.5, z=(1, 1), mark='card')
# ---- 4 · it closes in
P('5e', .3, 1.0, (.05, '5e', 0, 2.92, 'Paano mo hahanapin ang pumatay…'), z=(1, 1.15), mark='chase'); P('7a', .3, .8, z=(1.05, 1.15)); P('3n', 2.6, .6, z=(1.4, 1.6), c=(.7, .5), cv=(1, .24)); P('7b', .5, .65, z=(1, 1.2), c=(.62, .42))
P('6a', 2.2, .8, (.02, '5e', 3.36, 5.73, 'sa taong matagal nang patay?'), z=(1.1, 1.4), fl='w'); P('7d', .2, .8, z=(1.05, 1.2)); P('4k', 1.9, .85, z=(1.5, 1.8), c=(.4, .4), cv=(.38, .42))
S('5g', 0, 1.18, 'May pumapatay…', (1.05, 1.12)); S('5g', 1.53, 2.7, 'sa mga patay.', (1.35, 1.45), mark='hit'); S('7c', 0, 2.12, 'Ines, huwag mong buksan ang pinto!', (1, 1.25), mark='knock')
S('6c', 0, 1.84, "Kilala ko ang kamay na 'to.", (1.1, 1.18)); S('7e', 0, 1.86, "Para sa 'yo rin 'to, Ines.", (1.05, 1.15), mark='low')
q = [('2d', 1, .9), ('1l', 2.6, 1.6), ('3i', .8, 1.3), ('7b', 1.2, 1.4), ('3n', 2.8, 1.5), ('4k', 2, 1.7), ('7d', .9, 1.1), ('4e', 1.2, 1.2), ('2c', 1.2, 1.2), ('3e', .8, 1.2), ('6a', 3, 1.4), ('3l', 1, 1.2), ('4h', 1, 1.3), ('1m', 1.2, 1.6)]
CV = {'1l': (0, .33), '3n': (1, .24)}
for i, (k, a, z) in enumerate(q): P(k, a, .25 if i < 8 else .125, *([(.05, '7h', 0, .84, "Ang kamay, 'nak…"), (1.0, '7h', 2.26, 3.79, 'hindi nagsisinungaling.')] if i == 0 else []), z=(max(1, z), max(1, z) + .06), cv=CV.get(k), fl='w' if i % 4 == 0 else '', mark='flash' if i else 'roll')
P('7f', 1.4, 2.2, (.1, '7g', 0, 2.18, 'Kung patay na kayong lahat…'), z=(1, 1.15), mark='lamps'); S('7g', 2.46, 4.56, "sino'ng inilibing namin?", (1.05, 1.2), post=.05, mark='last'); K(.75, 'silence')
P('8g', .1, 3.3, z=(1, 1), mark='title')
# ---- 5 · Window 3 again, from the other side
S('8b', 0, 1.61, 'Pangalan po ng namatay?', (1, 1.04), mark='office'); S('8c', 0, 1.62, 'Ines Robles.', (1, 1.05), post=.1); S('8d', 0, .6, "Ma'am…", (1.05, 1.08)); S('8d', 1.06, 2.37, 'ayon po sa papel…', (1.28, 1.34), post=.15)
S('8e', 0, .84, 'Kailan?', (1.15, 1.22), .3, .35); P('8f', 1.4, 2.6, (1.15, '8f', 0, .97, 'Bukas.'), z=(1.1, 1.6), c=(.42, .45), cv=(0, .33), mark='heart'); K(.5, 'stop'); P('8i', 0, 4.6, z=(1, 1), mark='end'); K(1.0)      # the last question stays, fades by itself, one second of black, then the end screen
V.sort(key=lambda v: v['t']); L = [(round(b['t'] - a['t'] - (a['b'] - a['a']), 2), a['text'], b['text']) for a, b in zip(V, V[1:]) if b['t'] < a['t'] + a['b'] - a['a'] - .02]
for e in E: s_ = T.get(e['id']); assert not s_ or e['src'] + e['d'] <= s_['dur'] + .005, ('no picture left', e['id'], e['t'], round(e['src'] + e['d'] - s_['dur'], 2))
json.dump(dict(total=round(t, 3), clips=E, voices=V), open('edit.json', 'w'), ensure_ascii=False, indent=0); print('total %.1f s, %d clips, average %.2f s, speech %.0f%%' % (t, len(E), t / len(E), 100 * sum(v['b'] - v['a'] for v in V) / t)); print('overlaps', L)
