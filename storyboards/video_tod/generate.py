# Voices for the Time of Death: Tomorrow trailer, one file per line, through the ElevenLabs API. Never regenerates a file that exists; stops before the credits run out.
# python3 generate.py <timeline.json> [dry]
import json, subprocess, os, sys, shutil, re
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); API = 'https://api.elevenlabs.io/v1/'
CAST = json.load(open('../time-of-death-tomorrow_voices.json')); WHO = {'INESV': 'INES', 'BOSES': 'CELIA', 'ISKO': 'KA ISKO'}
TAG = {'1a':'tired','1b':'shy','1c':'flat','1d':'cheerful','1f':'confused','1g':'puzzled','1h':'quiet','1j':'reading slowly','1k':'nervous','1m':'whisper','2a':'calm','2b':'confident','2c':'precise','2d':'gentle','2e':'softly','2f':'urgent','2g':'kindly','2h':'casual','3a':'firm','3a1':'moved','3a2':'dry','3b':'afraid','3c':'steady','3f':'laughing, crying','3g':'uneasy','3h':'tired','3j':'dread','3k':'flat','3l':'breathless','3m':'suspicious','4a':'low','4b':'casual','4c':'warning','4d':'scared','4e':'horrified','4f':'panicking','4g':'terrified whisper','4i':'whisper','4j':'whisper','4k':'urgent whisper','5a':'intense','5b':'gentle','5c':'shaken','5d':'hesitant','5e':'slowly','5f':'cold','5g':'whisper','6a':'tense','6b':'quiet','6c':'tearful whisper','7c':'urgent whisper','7g':'crying','8a':'exhausted','8b':'bored','8c':'steady','8e':'whisper','8f':'scared whisper'}
OLD = {'1i': 'CELIA_B', '3o': 'INES_A', '7e': 'DIZON_B', '7h': 'TATAY_A', '8d': 'KLERK_B'}   # same words, already paid for in the audition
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
        if s['id'] in OLD: shutil.copy(f"../voice_test/tod_audition/{OLD[s['id']]}.mp3", f"vo/{s['id']}.mp3"); continue
        J.append((s['id'], CAST[WHO.get(s['sp'], s['sp'])]['voice_id'], f"[{TAG[s['id']]}] " + re.sub(r'^\[[^\]]*\]\s*', '', s['ln']).replace('. …', '…').replace('Window 3', 'Window three')))
    need = round(sum(len(t) for *_, t in J) * .4); have = credits(); print(len(J), 'lines, about', need, 'credits; have', have)
    if 'dry' in sys.argv or need > have: raise SystemExit
    if len(J) > 3:   # one line first: if the account refuses it, nothing else is sent
        r = one(J[0]); print(r)
        if r[2] != '200': raise SystemExit
        J = J[1:]
    with ThreadPoolExecutor(3) as p: R = list(p.map(one, J))
    print('cost', sum(r[1] for r in R)); [print(r) for r in R if r[2] != '200']; print('left', credits())
