# one short emotional line per auditioned voice; stops before the credits run out; never regenerates a file that exists
import json,subprocess,os
C=json.load(open('cast.json')); API='https://api.elevenlabs.io/v1/'
L={'INES':"[whisper, chilled] Hindi ako 'to… Pero sulat ko 'to.",'CELIA':"[nervous laugh] Ha? E… nandito ako, o.",'KA ISKO':"[horrified] Diyos ko… walang laman.",'DIZON':"[gentle] Para sa 'yo rin 'to, Ines.",'TATAY':"[gentle, slow] Ang kamay, 'nak… hindi nagsisinungaling.",'KLERK':"[frightened] Ma'am… ayon po sa papel…",'PULIS':"[shaken] Ma'am, may natagpuan po kami. Patay."}
def left():
    j=json.loads(subprocess.run(['curl','-s',API+'user/subscription'],capture_output=True).stdout); return j['character_limit']-j['character_count']
rem=left(); print('credits',rem)
for c,t in L.items():
    for k,(nm,i) in zip('AB',C[c]):
        f=f'emo/{c.replace(" ","")}_{k}.mp3'
        if os.path.exists(f): continue
        if rem<len(t)*.5: print('STOP before',c,k,rem); continue
        r=subprocess.run(['curl','-s','-D','h.txt','-o',f+'.part','-w','%{http_code}','-X','POST',API+f'text-to-speech/{i}?output_format=mp3_44100_128','-H','Content-Type: application/json','--data-binary',json.dumps({'text':t,'model_id':'eleven_v4','language_code':'fil','voice_settings':{'stability':.5,'similarity_boost':.75}})],capture_output=True,text=True).stdout
        if r!='200': print(c,k,nm,r,open(f+'.part','rb').read()[:300]); os.remove(f+'.part'); raise SystemExit
        os.rename(f+'.part',f); cost=int([l.split(':')[1] for l in open('h.txt') if l.lower().startswith('character-cost')][0]); rem-=cost; print(c,k,nm,'| chars',len(t),'cost',cost,'left',rem)
