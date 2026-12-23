# The one caption + logo spec used by every KwentongPagong video, teaser and test (same font, size, colours, motion as the
# earlier videos, e.g. video_lola and video_recitation):
#   9:16  Cap = Bungee 215 at (540,1500)   Logo = Bebas Neue 112, yellow bar, slides in
#   16:9  Cap = Bungee 300 at (960,950)    Logo = Bebas Neue 84
# Words are uppercase, two per chunk (one when the word ends a phrase), each chunk fades/blurs in.
import re
HDR = {
 '916': """[Script Info]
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
Style: Cta,Bebas Neue,78,&H00062A3A,&H00062A3A,&H008AE0FF,&H008AE0FF,0,0,0,0,100,100,2,0,3,18,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""",
 '169': """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Bungee,300,&H00E0E8EE,&H00E0E8EE,&H20202020,&H70181818,0,0,0,0,100,100,1,0,1,6,6,5,40,40,0,1
Style: Logo,Bebas Neue,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,0,2,4,0,0,0,1
Style: Bar,Bebas Neue,10,&H000FD8F2,&H000FD8F2,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Cta,Bebas Neue,64,&H00062A3A,&H00062A3A,&H008AE0FF,&H008AE0FF,0,0,0,0,100,100,2,0,3,16,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""}
# Film caption style, chosen by the owner for the 16:9 "Barangay Pag-asa" trailer: Bebas Neue, small (size "C"). The house default above is unchanged.
def film(hdr): return hdr.replace('Style: Cap,Bungee,300,', 'Style: Cap,Bebas Neue,106,').replace('100,100,1,0,1,6,6,5,40', '100,100,2,0,1,5,4,5,40')
CAP_POS = {'916': (540, 1500), '169': (960, 950)}
def ts(x): x = max(0, x); return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
def logo(T, ar):
    if ar == '916': return [f"Dialogue: 2,{ts(0)},{ts(T)},Bar,,0,0,0,,{{\\fad(200,1200)\\p1\\pos(30,73)}}m 0 0 l 20 0 20 174 0 174{{\\p0}}",
                            f"Dialogue: 1,{ts(.05)},{ts(T)},Logo,,0,0,0,,{{\\fad(0,1200)\\clip(50,0,1080,400)\\move(-502,160,98,160,0,450)}}KWENTONGPAGONG"]
    return [f"Dialogue: 2,{ts(0)},{ts(T)},Bar,,0,0,0,,{{\\fad(200,1200)\\p1\\pos(40,30)}}m 0 0 l 16 0 16 120 0 120{{\\p0}}",
            f"Dialogue: 1,{ts(.05)},{ts(T)},Logo,,0,0,0,,{{\\fad(0,1200)\\clip(56,0,1920,300)\\move(-512,90,88,90,0,450)}}KWENTONGPAGONG"]
def cap(a, b, text, ar, pos=None):
    x, y = pos or CAP_POS[ar]; return f"Dialogue: 3,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\pos({x},{y})\\fad(120,60)\\blur8\\t(0,140,\\blur0)}}{text.upper()}"
def chunk_line(a, b, line):
    """Split a line spoken between a and b into the house 2-word chunks, timed by character length (when no word timings exist)."""
    words = [w for w in line.replace('…', '… ').replace('—', ' ').split() if re.sub(r"^[^\w]+|[^\w]+$", '', w)]
    groups, k = [], 0
    while k < len(words):
        n = 1 if re.search(r'[.!?,…]["”]?$', words[k]) else 2; groups.append(words[k:k + n]); k += n
    tot = sum(len(' '.join(g)) + 2 for g in groups); t, out = a, []
    for g in groups: d = (b - a) * (len(' '.join(g)) + 2) / tot; out.append((t, t + d, ' '.join(g))); t += d
    return out
def cta(a, b, ar, pos=None):
    x, y = pos or ((540, 300) if ar == '916' else (960, 140)); return f"Dialogue: 4,{ts(a)},{ts(b)},Cta,,0,0,0,,{{\\pos({x},{y})\\fad(250,0)}}▶ PANOORIN ANG BUONG KUWENTO"
