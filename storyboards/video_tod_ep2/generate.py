# Voices for Time of Death: Tomorrow Episode 2, one file per line, through the ElevenLabs API. Never regenerates a file that exists; stops before the credits run out.
# python3 generate.py timeline_raw.json [dry]; lines said the same way in the trailer are copied, not bought again
import json, subprocess, os, sys, shutil, re
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); API = 'https://api.elevenlabs.io/v1/'
CAST = json.load(open('../time-of-death-tomorrow_voices.json')); WHO = {'INESV': 'INES', 'PULISV': 'PULIS', 'BOSES': 'CELIA', 'ISKO': 'KA ISKO'}
N = lambda t: re.sub(r'[^\w]+', ' ', re.sub(r'\[[^\]]*\]', '', t)).strip().lower()
TR = {(WHO.get(s['sp'], s['sp']), N(s['ln'])): s['id'] for s in json.load(open('../video_tod/timeline_169.json'))['shots'] if s.get('ln')}   # lines the trailer already paid for
FIX = {'old woman': 'warm', 'man on the phone': 'serious', 'a sad half-smile': 'sad', 'after a pause': 'hesitant', 'leaning over': 'curious', 'dropping the phone': 'shocked', 'opening it': 'curious', 'into the phone': 'serious', 'looking down': 'ashamed', 'turning': 'startled', 'logic': 'calm', 'reading his notes': 'flat', 'shaking her head': 'confused', 'small proud smile': 'proud', 'weak smile': 'tired', 'in the dark': 'whisper', 'dreading the answer': 'dreading', 'whispering to someone': 'whispering', 'shrugging it off': 'casual', 'needing to hear it': 'pleading', 'calming both of them': 'calming', 'begging him to believe': 'begging', 'grasping for it': 'desperate', 'no hesitation': 'certain', 'lowering his voice': 'low voice', 'woman': 'whispering', 'whispering through a phone': 'whispering', 'a beat too late': 'hesitant', 'a breath': 'whisper', 'a small breath': 'quiet', 'a chill': 'uneasy', 'a cold breath': 'cold', 'a shaking whisper': 'trembling whisper', 'a sudden': 'hopeful', 'afraid to ask': 'afraid', 'alive': 'urgent', 'at the door': 'curious', 'calling softly after her': 'whispering', 'catching her breath': 'nervous', 'catching it': 'realizing', 'counting again': 'counting', 'defending him': 'doubtful', 'describing': 'matter-of-fact', 'easy': 'casual', 'examining': 'focused', 'first lie of her life': 'nervous', 'freezing': 'shocked', 'frowning': 'puzzled', 'going quiet': 'sad', 'ice cold': 'cold whisper', 'leaning in': 'intense', 'letting her breath go': 'relieved', 'light': 'curious', 'listing': 'slow', 'looking past her': 'curious', 'mind racing': 'tense', 'no voice left': 'whisper', 'old': 'matter-of-fact', 'piecing it together': 'realizing', 'pointing': 'curious', 'quick': 'urgent', 'reading the tag': 'stunned', 'sharp interest': 'curious', 'standing': 'determined', 'stopping cold': 'shocked', 'talking to the picture': 'sad', 'testing him': 'careful', 'throat tightening': 'afraid', 'too quick': 'nervous', 'trying to recall': 'thoughtful', 'raw': 'sad', 'stung': 'hurt', 'sinking': 'sad', 'small': 'sad'}   # stage directions become a feeling the voice can act
def tag(l): m = re.match(r'\[([^\]]*)\]', l); t = m and m[1].split(',')[0].strip(); return f"[{FIX.get(t, t)}] " if m else ''
def credits(): j = json.loads(subprocess.run(['curl', '-s', API + 'user/subscription'], capture_output=True).stdout); return j['character_limit'] - j['character_count']
def one(j):
    k, vid, t = j; f = f'vo/{k}.mp3'; h = f'vo/{k}.h'
    r = subprocess.run(['curl', '-s', '-D', h, '-o', f + '.part', '-w', '%{http_code}', '-X', 'POST', API + f'text-to-speech/{vid}?output_format=mp3_44100_128', '-H', 'Content-Type: application/json', '--data-binary', json.dumps({'text': t, 'model_id': 'eleven_v4', 'language_code': 'fil', 'voice_settings': {'stability': .5, 'similarity_boost': .75}})], capture_output=True, text=True).stdout
    c = [int(l.split(':')[1]) for l in open(h) if l.lower().startswith('character-cost')]; os.remove(h)
    if r != '200': e = open(f + '.part', 'rb').read()[:260]; os.remove(f + '.part'); return k, 0, r, e
    os.rename(f + '.part', f); return k, c[0] if c else 0, r, ''
if __name__ == '__main__':
    J = []
    for s in json.load(open(sys.argv[1]))['shots']:
        if not s.get('ln') or os.path.exists(f"vo/{s['id']}.mp3"): continue
        w = WHO.get(s['sp'], s['sp']); r = TR.get((w, N(s['ln'])))
        if r: shutil.copy(f'../video_tod/vo/{r}.mp3', f"vo/{s['id']}.mp3"); continue
        J.append((s['id'], CAST[w]['voice_id'], tag(s['ln']) + re.sub(r'^\[[^\]]*\]\s*', '', s['ln']).replace('. …', '…').replace('Window 3', 'Window three')))
    need = round(sum(len(t) for *_, t in J) * .4); have = credits(); print(len(J), 'lines, about', need, 'credits; have', have)
    if 'dry' in sys.argv or need > have: raise SystemExit
    if len(J) > 3:   # one line first: if the account refuses it, nothing else is sent
        r = one(J[0]); print(r)
        if r[2] != '200': raise SystemExit
        J = J[1:]
    with ThreadPoolExecutor(3) as p: R = list(p.map(one, J))
    print('cost', sum(r[1] for r in R)); [print(r) for r in R if r[2] != '200']; print('left', credits())
