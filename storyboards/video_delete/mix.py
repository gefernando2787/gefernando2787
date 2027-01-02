# DELETE FOR EVERYONE: original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# TUNE grows out of Dario's two-note whistle: a ukulele while he is home, one piano once he is gone, the whole band when the plate comes back. The company has its own jingle. No music at all in the 'none' shots.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; SET=dict(__import__('re').findall(r"^F\('([^']+)', '(\w+)'",open('../images_terms/2d/ep4.js').read(),8)); N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
mus=np.zeros((N,2),np.float32); fx=np.zeros((N,2),np.float32); at=lambda i,o=0:S[i]['start']+o; end=lambda i:S[i]['start']+S[i]['dur']
def add(b,t,x,g,p=0):
    i=int(t*sr)
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n>0: b[i:i+n]+=(x[:n]*g)[:,None]*np.array([np.cos((p+1)*np.pi/4)*1.41,np.sin((p+1)*np.pi/4)*1.41])
T=lambda d:np.arange(int(d*sr))/sr
def pno(m,d=3.5): t=T(d); return sum(np.sin(2*np.pi*f(m)*k*(1+.0004*k*k)*t)*np.exp(-t*(1+.8*k))/k**1.7 for k in range(1,7))*np.minimum(1,t/.005)*np.minimum(1,t[::-1]/.05)
def box(m,d=2.5): t=T(d); return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*4.02*t)*np.exp(-t*6)+.2*np.sin(2*np.pi*f(m)*2*t))*np.exp(-t*2.6)*np.minimum(1,t/.002)*np.minimum(1,t[::-1]/.05)
def plk(m,d=.7): t=T(d); return sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(6+3*k))/k for k in range(1,6))*np.minimum(1,t/.002)
def pad(m,d,a=.25): t=T(d); e=np.minimum(1,np.minimum(t/(d*a),t[::-1]/(d*a))); return sum(np.sin(2*np.pi*f(m)*c*t+q) for c,q in((1,0),(1.004,1),(.996,2),(2,.5)))*e/4
def noise(d,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(int(d*sr)))
def hit(d,lo,hi,dec): n=noise(d,lo,hi); t=T(d)[:len(n)]; return n*np.exp(-t*dec)*np.minimum(1,t/.003)
def bed(d,lo,hi,a=.4): n=noise(d,lo,hi); t=T(d)[:len(n)]; return n*np.minimum(1,np.minimum(t,t[::-1])/a)
def boom(d=3.2,f0=62): t=T(d); return np.sin(2*np.pi*(f0*t-9*(1-np.exp(-t*7))*-1))*np.exp(-t*1.7)*np.minimum(1,t/.004)+.35*hit(d,40,400,7)[:len(t)]
def rise(d): t=T(d); return noise(d,500,6000)[:len(t)]*(t/d)**3+.5*np.sin(2*np.pi*(110*t+90*t**2/d*2))*(t/d)**2*.5
def heart(t0,g=.5): add(fx,t0,boom(.5,54),g); add(fx,t0+.27,boom(.45,48),g*.7)
def glitch(t0,d,g=.12):
    n=int(d*sr); x=np.sign(np.sin(2*np.pi*np.repeat(rng.uniform(80,2400,n//900+1),900)[:n]*np.arange(n)/sr))*np.repeat(rng.random(n//600+1)>.35,600)[:n]; add(fx,t0,sosfilt(butter(2,[200,5000],'band',fs=sr,output='sos'),x),g)
click=lambda t0,g=.5:(add(fx,t0,hit(.09,900,7000,60),g*.6),add(fx,t0,boom(.35,120),g*.8))
J=[(0,76),(.5,79),(1,81),(1.5,79),(2,84),(3,83),(3.5,79)]                                    # the company's jingle
TUNE=[(0,67),(.5,72),(2,71),(2.5,72),(3,74),(4,76),(6,72),(8,67),(8.5,72),(10,74),(11,76),(12,74),(13,71),(14,72)]   # beats; the first two notes are the whistle
CHD=[(48,(64,67,72)),(41,(65,69,72)),(48,(64,67,72)),(43,(62,67,71))]
MOODS="""hook:1a 1b 1c 1d|none:1e 1f 1g|dread:1h|title:1i 1j 1k 1l
happy:2a 2b 2c 2d 2e|warm:2f 2g 2g1 2g2 2g3|none:2h|happy:2i 2j 2k|none:2l|happy:2m 2n|warm:2o 2p|happy:2q 2r 2s 2t|warm:2u 2v 2w 2x|none:2y
low:3a|none:3b 3c|low:3d 3e|dread:3f 3g|none:3h|sad:3i 3j 3k|low:3l 3m|sad:3n 3o|dread:3p
warm:4a 4b 4c 4d 4e 4f|bedside:4g 4h 4i|low:4j 4k 4l|none:4m|bedside:4n|none:4o 4p
dread:5a 5b|sad:5b1 5b2 5b3 5b4|low:5c 5d 5e|none:5f|low:5g|lobby:5h 5i 5j 5k 5l 5m 5n 5o|sad:5p|none:5q|offer:5r 5s
low:6a 6b 6c 6d|bedside:6e 6e1|low:6f|none:6g 6h|sad:6i 6j 6k 6l|rec:6m|offer:6n|sad:6o 6p
dread:7a 7b|offer:7c 7d 7e 7f 7g 7h|none:7i|memory:7j 7k 7l|offer:7m|wrong:7n|none:7o|low:7p|offer:7q|memory:7r 7s|wrong:7t|low:7u 7v|offer:7w|memory:7x|fight:7y 7y1 7y2|memory:7y3 7y4|none:7y5|fight:7y6 7z|none:7z1 7z2|sad:7z3|none:7z4|dread:7z5 7z6
low:8a 8b 8b1 8b2 8b3|sad:8c 8d|rec:8e|none:8f|rec:8g|sad:8h 8i|none:8j|rec:8k|none:8k1|low:8k2 8k3 8l|dread:8m 8n|sad:8o|none:8p|full:8q 8r 8s|dread:8t|none:8u
low:9a 9a1|none:9b|low:9c 9d|none:9e|dread:9f 9g 9h|offer:9i 9j 9k 9l|low:9m 9n 9o|none:9p|sad:9q 9r|none:9s|lobby:9t 9t1 9t2 9t3 9t4
low:10a 10b|bedside:10c 10d 10e|low:10e1 10e2 10e3|dread:10f|sad:10g|low:10g1|none:10g2|sad:10g3 10g4|hook:10h|none:10i 10j|low:10k 10l|bedside:10m 10n|warm:10o
warm:11a 11b|offer:11c|none:11d|happy:11e 11f 11g|warm:11h 11i 11i1 11i2 11i3|bedside:11i4|none:11j|bedside:11k 11l|warm:11m|none:11n 11o 11p 11q|sad:11r 11s|bedside:11t 11u|none:11v 11w 11x|full:11x1 11y|dread:11y1 11y2 11y3 11y4|title:11y5|low:11z"""
MOOD={i:p.split(':')[0] for p in MOODS.replace('\n','|').split('|') for i in p.split(':')[1].split()}; mood=lambda i:MOOD[i]
cues=[]
for s in SH:
    m=mood(s['id']); a,b=s['start'],s['start']+s['dur']
    if cues and cues[-1][0]==m: cues[-1][2]=b
    else: cues.append([m,a,b])
def tune(a,b,bt,ins,g,oct=0,pan=.15,det=0,skip=0,gap=16):
    k=0
    while a+k*bt<b:
        for o,m in TUNE:
            t=a+(k+o)*bt
            if t<b-.25 and rng.random()>=skip: add(mus,t,ins(m+oct+det*((t-a)/(b-a))),g,pan)
        k+=gap
def pads(a,b,bl,ch,g):
    n=int(np.ceil((b-a)/bl))
    for i in range(n):
        t=a+i*bl; d=min(bl+1.2,b-t+.8)
        if d>.6:
            for m in ch[i%len(ch)]: add(mus,t,pad(m,d),g,(m%5-2)*.2)
SAD=[(45,52,60,64),(41,53,57,60),(48,52,55,64),(43,50,59,62)]
for m,a,b in cues:
    if m=='hook':
        pads(a,b,6,[(33,45,52),(29,41,53)],.10)
        for i,t in enumerate(np.arange(a+.6,b-1,2.4)): add(mus,t,pno((69,72,76,71)[i%4]),.09,.1)
    elif m=='title':
        pads(a,b,b-a,[(33,45,52,57)],.09); [add(mus,b-3.8+o*.8,box(n-12,3),.08,.2) for o,n in J[:5]]
    elif m in('warm','happy'):
        bt=.52 if m=='warm' else .46; tune(a+.1,b,bt,lambda q:plk(q,.9),.12); tune(a+.1,b,bt,lambda q:box(q+12,1.4),.035,pan=-.3); k=0
        while a+.1+k*bt<b-.2:
            t=a+.1+k*bt; ro,ch=CHD[(k//4)%4]
            if k%4==0: add(mus,t,plk(ro,1),.17); add(mus,t,pad(ch[0]-12,min(4*bt+.6,b-t+.5)),.07)
            if k%2==0 and m=='happy': add(mus,t,boom(.22,85),.07)
            if k%2: add(mus,t,hit(.1,1500,7000,42),.03,.2)
            add(mus,t,plk(ch[k%3],.6),.05,(-.4,.4)[k%2]); k+=1
    elif m=='fight':
        pads(a,b,5,[(33,45,51),(32,44,52)],.10)
        for k,t in enumerate(np.arange(a+.2,b-.3,.5)): add(mus,t,boom(.35,60 if k%4 else 48),.20+.10*(t-a)/(b-a)); add(mus,t,plk((45,45,48,44)[(k//4)%4]-12,.4),.09)
    elif m in('lobby','offer'):
        pads(a,b,5,[(45,52,59,64),(41,52,57,64)] if m=='lobby' else [(33,45,52,56)],.075); k=0
        while a+.5+k*.62<b-1:
            for o,n in J: 
                if a+.5+(k+o)*.62<b-.6: add(mus,a+.5+(k+o)*.62,box(n-(12 if m=='offer' else 0),2.2),.05,.3)
            k+=10
        add(mus,a,pad(33,b-a+.4,.1),.08)
    elif m=='wrong':
        pads(a,b,6,[(33,45,52),(32,44,53)],.085); tune(a+.4,b,.62,lambda q:box(q,2),.07,det=-1.4,skip=.15); add(mus,a,pad(68,b-a,.4),.018)
    elif m=='low':
        pads(a,b,6,[(33,40,45),(32,39,45)],.10); [add(mus,t,pno(q,5),.085) for t,q in zip(np.arange(a+1,b-1,3.6),(57,60,56,57)*20)]
    elif m=='dread':
        pads(a,b,5,[(33,45,51,57),(32,44,51,56)],.10); [add(mus,t,boom(.6,52),.26) for t in np.arange(a+.3,b-.4,1.24)]; [add(mus,a+.8+k*.9+o*.9,box(n-12,2.4),.035,.3) for k in range(0,int((b-a)/.9),10) for o,n in J if a+.8+(k+o)*.9<b-.8]
    elif m in('sad','full','bedside'):
        pads(a,b,4.4,SAD,.062 if m!='full' else .085); tune(a+.5,b,.95 if m!='bedside' else 1.05,lambda q:pno(q-(0 if m=='full' else 12),4),.105); [add(mus,a+i*4.4,pno(SAD[i%4][0]-12,4.4),.09) for i in range(int((b-a)/4.4)+1)]
        if m=='full': tune(a+.5,b,.95,lambda q:pad(q-12,1.6,.3),.05,pan=-.2)
    elif m=='rec': tune(a+.6,b,.86,lambda q:pno(q,4),.13,skip=.04); add(mus,a,pad(45,b-a+.4,.3),.045)
    elif m=='memory': pads(a,b,b-a,[(48,55,64,67)],.06); tune(a+.1,b,.56,lambda q:box(q,2.4),.10)
    elif m=='out':
        pads(a,b,6,[(33,45,52,57),(29,41,48,57)],.10); [add(mus,a+1.2+o*.9,box(n-12,3),.085,.2) for o,n in J if a+1.2+o*.9<b-.5]; add(fx,a,boom(),.6)
# effects
def on(*ids): return [i for i in ids if i in S]
def buzz(t0,n=2,g=.10):
    for k in range(n): q=T(.38); add(fx,t0+k*.55,np.sign(np.sin(2*np.pi*152*q))*np.minimum(1,np.minimum(q,q[::-1])/.03)*(.6+.4*np.sin(2*np.pi*26*q)),g,.3)
def slam(t0,g=.6): add(fx,t0,hit(.35,120,2600,14),g*.6); add(fx,t0,boom(.6,70),g)
knock=lambda t0:[add(fx,t0+k*.24,hit(.12,150,1400,34),.5,-.4) for k in range(3)]
place=lambda i:SET.get(i)
def ding(t0,g=.05): add(fx,t0,box(88,.5),g); add(fx,t0+.13,box(95,.6),g)
def thunder(t0,g=.5): add(fx,t0,hit(3.2,30,170,1.1),g,-.2); add(fx,t0+.1,boom(2.6,40),g*.8)
def whistle(t0,g=.10,p=0):
    for o,d,a,b in((0,.24,1480,1568),(.30,.62,2093,2080)):
        q=T(d); h=a+(b-a)*np.minimum(1,q/.09)+14*np.sin(2*np.pi*5.5*q)*(q>.2); add(fx,t0+o,(np.sin(2*np.pi*np.cumsum(h)/sr)+.06*noise(d,1200,4000)[:len(q)])*np.minimum(1,np.minimum(q/.03,q[::-1]/.09)),g,p)
def gavel(t0,n=2,g=.6): [(add(fx,t0+k*.3,hit(.2,300,2400,30),g),add(fx,t0+k*.3,boom(.3,110),g*.6)) for k in range(n)]
def claps(t0,d,g=.05): [add(fx,t0+q,hit(.05,700,3500,80),g*rng.uniform(.4,1),rng.uniform(-.9,.9)) for q in rng.uniform(0,d,int(d*42))]
def water(i,g=.05,lo=700,hi=5200): add(fx,at(i)-.04,bed(S[i]['dur']+.1,lo,hi,.08),g); [add(fx,at(i,q),box(rng.choice([88,91,95]),.1),g*.35,.3) for q in rng.uniform(.1,S[i]['dur'],int(S[i]['dur']*1.3))]
for s in SH:
    i,d,p=s['id'],s['dur'],place(s['id'])
    if (i[0]=='3' and i!='3g') or i=='8s': add(fx,at(i)-.04,bed(d+.1,300,1700,.08),.03)     # rain through the wall
    if i in('3b','3c'): add(fx,at(i)-.04,bed(d+.1,700,7000,.08),.04)                      # the door is open
    if i in('3g','8t'): add(fx,at(i)-.04,bed(d+.1,700,7000,.08),.06)
    if p=='eskinita': [add(fx,at(i,q),box(rng.choice([98,100,103]),.09),.012,.6) for q in rng.uniform(0,d,int(d*1.4))]
    if p in('lobby','archive'): add(fx,at(i)-.04,bed(d+.1,90,420,.1),.02)
    if p in('korte','hukom'): add(fx,at(i)-.04,bed(d+.1,70,260,.1),.022); add(fx,at(i)-.04,pad(93,d+.1,.1),.003)     # the room and the machine
    if p=='bodega': add(fx,at(i)-.04,bed(d+.1,50,300,.1),.07); [add(fx,at(i,q),hit(.05,900,6000,90),rng.uniform(.02,.08),rng.uniform(-.8,.8)) for q in rng.uniform(0,d,int(d*9))]; water(i,.012,900,2600)    # fire on one side of the call, dishes on the other
for i in on('2h'): whistle(at(i,.25),.10,-.6)
for i in on('2y'): whistle(at(i,S[i]['at']+S[i]['len']+.35),.12)
for i in on('2x'): add(fx,at(i,.02),bed(.3,1500,6000,.1),.05)
for i in on('11n'): whistle(at(i,.7),.13,.2)
for i in on('4b','4c','4d','4e','4f','4g','4h','4i','4j','4k','4l','4m','4n','4o'): water(i,.030 if i in('4g','4j','4l','4n') else .045)
for i in on('11x1'): water(i,.045)
for i in on('4b'): buzz(at(i,.5))
for i in on('4p'): [add(fx,at(i,.2+k*.5),box(76,.3),.08) for k in range(3)]
for i in on('11c','10g1'): buzz(at(i),1,.06)
for i in on('2e'): [add(fx,at(i,.5+k*.07),box(100+k%3*3,.14),.03,.3) for k in range(5)]
for i in on('2h','11o'): add(fx,at(i,1.5 if i=='2h' else 1.6),box(93,.35),.06); add(fx,at(i,1.5 if i=='2h' else 1.6),hit(.08,1200,5000,60),.12)
for i in on('2u','2d','10b','10c','10d','11q','11y'): add(fx,at(i,.1),bed(.22,2500,7500,.08),.05)
for i in on('7z6'): gavel(at(i),3)
for i in on('9a'): gavel(end(i)-.75,2)
for i in on('9a1'): claps(end(i)-1.1,1.3,.05)
for i in on('9b'): claps(at(i),S[i]['dur']*.8,.045)
for i in on('7n','7t','7y1','7y4','8s'):
    q={'7n':.3,'7t':.2,'7y1':1.,'7y4':3.,'8s':.6}[i]; glitch(at(i,min(q,S[i]['dur']-1)),1.2 if i!='8s' else 2,.07)
for i in on('7i','8q'): add(fx,max(0,end(i)-1.1),rise(1.1),.10)
for i in on('7z'): [add(fx,at(i,.25+k*.05),box(81+(k%3)*2,.07),.02,.2) for k in range(int((S[i]['dur']-.9)/.05))]
for i in on('1k','5r'): click(at(i,1.1 if i=='1k' else .9),.6)
for i in on('1i','1l','11y5','5s','9h','9l'): add(fx,at(i),boom(),.4)
for i in on('5f','6g','7z1','8f','8u','9b'): add(fx,at(i),boom(2.4,44),.28)
for i in on('8j','8p','9e','11p'): [heart(at(i,.25+k*1.05),.2) for k in range(max(1,int((S[i]['dur']-.3)/1.05)))]
for i in on('8k'): add(fx,end(i)-1.6,boom(2.6,40),.4)
for i in on('9t4'): slam(end(i)-1.0,.4)
for i in on('11y1'): [add(fx,at(i,.2+k),hit(.05,1500,5000,90),.10) for k in range(int(S[i]['dur']))]
# fade music in and out around the silent shots, room, balance
gate=np.ones(N,np.float32); z=int(.35*sr)
for m,a,b in cues:
    if m=='none': gate[max(0,int(a*sr)-z//3):int(b*sr)]=0
c=np.cumsum(np.r_[np.zeros(1),gate.astype(float)]); i=np.arange(N); gate=((c[np.minimum(N,i+z//2)]-c[np.maximum(0,i-z//2)])/z).astype(np.float32)
def room(o,wt):
    r=np.zeros_like(o)
    for d,g in((.031,.3),(.047,.27),(.071,.23),(.113,.18),(.173,.14),(.257,.10),(.371,.06)): k=int(d*sr); r[k:]+=o[:-k,::-1]*g
    return o+wt*r
mus=room(mus,.9)*gate[:,None]; fx=room(fx,.45); mus/=np.abs(mus).max(); fx/=np.abs(fx).max()
def level(z,ref,pw,mx):
    k=int(2*sr); c=np.cumsum(np.r_[0,(z.astype(float)**2).mean(1)]); a_=np.maximum(0,i-k//2); b_=np.minimum(N,i+k//2); r=np.sqrt(np.maximum(0,c[b_]-c[a_])/(b_-a_))+1e-4; return z*np.minimum(mx,(ref/r)**pw).astype(np.float32)[:,None]
mus=level(mus,.12,.8,6); fx=level(fx,.07,.25,1.6)
# voices, each line set to the same loudness (no other change)
REC={k:(280,3600) for k in ('4c','4e','4g','4j','4l','4n','11c')}   # over the phone
vo=np.zeros(N,np.float32); VOX=json.load(open('cuts.json'))
for s in SH:
    if not s['ln']: continue
    k=s['id'] if s['id'] in VOX else s['id'].rstrip('R')
    y=w.read(f'vo/lines/{k}.wav')[1].astype(np.float32)/32768; e=np.sqrt(np.convolve(y**2,np.ones(2400)/2400,'same')); y=sosfilt(butter(2,REC[k],'band',fs=sr,output='sos'),y).astype(np.float32) if k in REC else y; r=np.sqrt((y[e>.25*e.max()]**2).mean()); y=y*min(4,.135/r); p=np.abs(y).max(); y=np.tanh(y/p*1.1)/np.tanh(1.1)*min(p,.92) if p>.92 else y; n=int((s['start']+s['at'])*sr); m_=min(len(y),N-n); vo[n:n+m_]+=y[:m_]
duck=np.ones(N,np.float32)   # the music steps back for the whole line, pauses included
for s in SH:
    if s['ln']: duck[max(0,int((s['start']+s['at']-.15)*sr)):int((s['start']+s['at']+s['len']+.1)*sr)]=.22
k=int(.3*sr); c=np.cumsum(np.r_[0,duck.astype(float)]); duck=((c[np.minimum(N,i+k//2)]-c[np.maximum(0,i-k//2)])/k).astype(np.float32)
bg=mus*.55*duck[:,None]+fx*.5*(.1+.9*duck)[:,None]; o=bg+vo[:,None]; fo=int(1.2*sr); o[-fo:]*=np.linspace(1,0,fo)[:,None]; o=np.tanh(o*1.55)*.88; w.write(f'mix_{AR}.wav',sr,(o*32767).astype(np.int16))
db=lambda x:20*np.log10(np.sqrt(np.mean(x.astype(float)**2))+1e-9); G=[]
for s in SH:
    if s['ln']: a=int((s['start']+s['at'])*sr); b=a+int(s['len']*sr); G.append((round(db(vo[a:b])-db(bg[a:b]),1),s['id']))
G.sort(); print(AR,'voice above background dB, lowest:',G[:6],'median',G[len(G)//2][0]); print('peak',np.abs(o).max().round(2),'cues',[(m,round(a),round(b)) for m,a,b in cues])
