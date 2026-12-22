# Burned-in branding + word captions for "Ang Lihim na Sulat ni Lola", matched to the user's CapCut sample:
#  - top-left "KWENTONGPAGONG" (Bebas Neue) beside a yellow bar; the text slides out from behind the bar at the start.
#  - captions two words at a time, uppercase, Bungee, off-white with a dark drop shadow, lower middle; each chunk fades/blurs in.
# Word times: Whisper word timestamps on vo/narration_clean.wav (words_lola.json), aligned to the script text.
import json, re, difflib
tl = json.load(open('timeline.json')); T = tl['total']
lines = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open('../lihim-na-sulat-ni-lola_narration.txt').read().split('\n') if l.strip()]
asr = json.load(open('words_lola.json'))
assert len(lines) == len(tl['shots'])
def toks(s):
    s = s.replace('…', ' ').replace('—', ' ').replace('-', ' ')
    out = []
    for w in s.split():
        w = re.sub(r"^[^\w]+|[^\w]+$", '', w)
        if w: out.append(w.upper())
    return out
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
events = []
for sh, line in zip(tl['shots'], lines):
    a0, a1 = sh['start'], sh['start'] + sh['dur']
    W = toks(line)
    A = [w for w in asr if a0 - .05 <= w[0] < a1 - .05]
    t = [None] * len(W)
    sm = difflib.SequenceMatcher(None, [norm(w) for w in W], [norm(w[2]) for w in A], autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): t[blk.a + k] = A[blk.b + k][0]
    s0 = A[0][0] if A else a0 + .1; s1 = A[-1][1] if A else a1 - .2
    # fill the gaps by interpolating on word length
    known = [(-1, s0)] + [(i, v) for i, v in enumerate(t) if v is not None] + [(len(W), s1)]
    for (i, ti), (j, tj) in zip(known, known[1:]):
        if j - i > 1:
            L = [len(W[k]) + 2 for k in range(i + 1, j)]; tot = sum(L) + (len(W[i]) + 2 if i >= 0 else 0); acc = len(W[i]) + 2 if i >= 0 else 0
            for k, l in zip(range(i + 1, j), L):
                t[k] = ti + (tj - ti) * acc / max(tot, 1); acc += l
    for k in range(1, len(t)): t[k] = max(t[k], t[k - 1] + .12)
    brk = []
    for w in line.replace('…', '… ').replace('—', ' ').replace('-', ' ').split():
        if re.sub(r"^[^\w]+|[^\w]+$", '', w): brk.append(bool(re.search(r'[.!?,…]["”]?$', w)))
    assert len(brk) == len(W), (line, len(brk), len(W))
    groups = []; k = 0
    while k < len(W):
        n = 1 if (brk[k] if k < len(brk) else False) else 2
        groups.append((k, min(k + n, len(W)))); k += n
    for gi, (k, k2) in enumerate(groups):
        st = t[k]; en = t[k2] if k2 < len(W) else min(s1 + .35, a1 - .02)
        events.append((st, max(en, st + .3), ' '.join(W[k:k2])))
events.sort()
events = [(st, min(en, events[i + 1][0]) if i + 1 < len(events) else en, tx) for i, (st, en, tx) in enumerate(events)]
def ts(x):
    x = max(0, x); h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h}:{m:02d}:{s:05.2f}"
BAR_X, TXT_X, Y = 30, 98, 160
hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Bungee,215,&H00E0E8EE,&H00E0E8EE,&H20202020,&H70181818,0,0,0,0,100,100,1,0,1,6,5,5,40,40,0,1
Style: Logo,Bebas Neue,112,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,0,2,4,0,0,0,1
Style: Bar,Bebas Neue,10,&H000FD8F2,&H000FD8F2,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev = []
end = ts(T)
ev.append(f"Dialogue: 2,{ts(0)},{end},Bar,,0,0,0,,{{\\fad(200,1200)\\p1\\pos({BAR_X},{Y - 87})}}m 0 0 l 20 0 20 174 0 174{{\\p0}}")
ev.append(f"Dialogue: 1,{ts(.05)},{end},Logo,,0,0,0,,{{\\fad(0,1200)\\clip({BAR_X + 20},0,1080,400)\\move({TXT_X - 600},{Y},{TXT_X},{Y},0,450)}}KWENTONGPAGONG")
for st, en, txt in events:
    ev.append(f"Dialogue: 3,{ts(st)},{ts(en)},Cap,,0,0,0,,{{\\pos(540,1500)\\fad(120,60)\\blur8\\t(0,140,\\blur0)}}{txt}")
open('captions.ass', 'w').write(hdr + '\n'.join(ev) + '\n'); print(len(events), 'caption chunks')
