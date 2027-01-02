# CRY FOR ME: original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# TUNE is Jia's: plucked and bright while she is alive, one bare piano when she is missed, the whole band when the grief goes home. The company has its own jingle. No music at all in the SILENT shots.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; SET=dict(__import__('re').findall(r"^F\('([^']+)', '(\w+)'",open('../images_terms/2d/ep2.js').read(),8)); N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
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
TUNE=[(0,72),(1,69),(1.5,72),(2,74),(3,72),(4,69),(5,67),(6,69),(8,65),(9,67),(9.5,69),(10,72),(11,69),(12,67),(13,64),(14,67)]   # beats
CHD=[(41,(65,69,72)),(45,(64,69,72)),(46,(65,70,74)),(48,(64,67,72))]
MOODS="""hook:1a 1b 1c 1d|none:1e 1f|sad:1g 1h|none:1i|title:1j 1k 1l|lobby:2a 2b 2c|sad:2d 2e 2f|low:2g 2h 2i 2j|lobby:2k 2l|none:2m 2n|low:2o|lobby:2p 2q 2r
happy:3a 3b 3c 3d 3e|warm:3f 3g|happy:3k1 3k2|lobby:3m1 3m2 3m3 3m4 3m5 3m6 3m7 3m8 3m9 3m10 3m11 3m12|bedside:3n1 3n2 3n3 3n4|none:3n5 3n6 3n7|warm:3n8|happy:3n9 3n10 3n11 3n12 3n13 3g2 3g3|warm:3h
warm:4a 4b 4c 4d|happy:4e 4f 4f1 4f2 4f3 4f4 4f5|warm:4f6 4f7 4f8 4g|none:4h 4i 4j|rec:4k 4l 4m 4n 4o|none:4p|rec:4q 4r 4s|memory:4t 4u 4v|low:4w
low:5a|warm:5b 5c|none:5d|lobby:5e|sad:5f 5g 5h 5i 5j 5k 5l|none:5m|dread:5n 5o 5o2 5p 5q|offer:5r|none:6a|rec:6b 6c|dread:6d 6e|none:6f 6g|sad:6g2 6g3|low:6h 6i
sad:7a 7b 7c 7c2 7d|none:7d1|rec:7d2 7d3 7d4|low:7e 7f|offer:7g 7h 7i 7j 7k 7l 7m|low:8a|sad:8b 8c 8d 8e|rec:8f|none:8g|dread:8h 8i|none:8j|dread:8k 8l|warm:8l1|full:8m 8n 8o
low:9a 9a2|lobby:9b|dread:9c 9d 9e 9f|none:9g|full:9h 9i 9j 9k|none:9l|full:9m 9n 9o|happy:9o2 9o3 9o5 9o6 9o7|none:9o8|bedside:9o9 9o10 9o11 9o12|low:9o4 9p|none:9q 9r 9s|memory:9t 9u 9v|none:9w|rec:9x 9x2|none:9y|rec:9z
full:10a|dread:10b 10c|none:10d|low:10d2 10d3|offer:10d4|full:10e 10f 10f1 10g 10h|offer:10i 10j 10k|rec:10l 10n|title:10m"""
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
for s in SH:
    i,d,p=s['id'],s['dur'],place(s['id'])
    if p=='transfer': add(fx,at(i)-.04,bed(d+.1,60,300,.08),.05); [add(fx,at(i,q),box(rng.choice([55,58,62,65]),.16),.012,rng.uniform(-.4,.4)) for q in rng.uniform(0,d,int(d*3))]   # the tank: a low hum and bubbles
    if p=='burol': add(fx,at(i)-.04,bed(d+.1,250,1100,.1),.007)      # the room
    if p=='locker': add(fx,at(i)-.04,np.sin(2*np.pi*120*T(d+.08))*np.minimum(1,np.minimum(T(d+.08),T(d+.08)[::-1])/.05),.006)   # the tube light
    if p=='clinic': add(fx,at(i)-.04,bed(d+.1,200,900,.1),.009); [add(fx,k,box(81,.18),.012,.5) for k in np.arange(np.ceil(s['start']/1.3)*1.3,s['start']+d,1.3) if i not in('6g',)]
    if p=='bahay' and i in('4k','4l','4m','4o','4p','4q','4r','4s','9v'): add(fx,at(i)-.04,bed(d+.1,3800,5200,.1),.004)   # night insects
    if p=='bahay' and i in('4t','4v','4w','10g','10h'): [add(fx,at(i,q),box(rng.choice([98,100,103]),.09),.012,.6) for q in rng.uniform(0,d,int(d*1.6))]   # morning birds
for i in on('1c','7j','10b'): [add(fx,at(i,.2+(S[i]['dur']-.6)*(k/26)**.85),box(79+(k%4)*2,.1),.03,.2) for k in range(27)]   # the meter
for i in on('1f'): [add(fx,at(i,.7+k*.13),hit(.1,2500,8000,40),.05,.2) for k in range(7)]                         # signing
for i in on('1k','10k'): click(end(i)-S[i]['dur']*.35,.7)
for i in on('1l','5p','8k','9m','10m'): add(fx,at(i),boom(),.45)
for i in on('2i','5k','9h'): add(fx,at(i),rise(min(2.4,S[i]['dur'])),.05); add(fx,at(i),bed(S[i]['dur'],200,1400,.2),.03)
for i in on('3h','6g3'): add(fx,at(i,.3),box(88,.35),.06); add(fx,at(i,.42),box(93,.35),.06)
for i in on('5o','5q','5o2'): buzz(at(i,.15),max(1,int(S[i]['dur']/.62)),.07)
for i in on('6b','6c'): add(fx,at(i),bed(S[i]['dur'],2500,9000,.1),.0045)   # hiss of a voice message
for i in on('5d'): slam(end(i)-.5)
for i in on('10d4'): slam(at(i,.3),.4)
for i in on('6d'): [add(fx,at(i,k*.27),hit(.12,90,900,34),.4,(-.2,.2)[k%2]) for k in range(int(S[i]['dur']/.27))]   # running
for i in on('5r'): [add(fx,at(i,.05+k*.26),hit(.09,900,4500,45),.05,.4) for k in range(5)]
for i in on('7g'): knock(at(i,.1))
for i in on('8a'): knock(end(i)-.9)
for i in on('6g','9r','9s'): [heart(at(i,.3+k*1.05),.30) for k in range(int((S[i]['dur']-.3)/1.05))]
for i in on('9o8'): glitch(at(i,.35),.18,.05)
for i in on('8j'): add(fx,at(i),boom(3,44),.6)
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
vo=np.zeros(N,np.float32); VOX=json.load(open('cuts.json'))
for s in SH:
    if not s['ln']: continue
    k=s['id'] if s['id'] in VOX else s['id'].rstrip('R')
    y=w.read(f'vo/lines/{k}.wav')[1].astype(np.float32)/32768; e=np.sqrt(np.convolve(y**2,np.ones(2400)/2400,'same')); r=np.sqrt((y[e>.25*e.max()]**2).mean()); y=y*min(4,.135/r); p=np.abs(y).max(); y=np.tanh(y/p*1.1)/np.tanh(1.1)*min(p,.92) if p>.92 else y; n=int((s['start']+s['at'])*sr); m_=min(len(y),N-n); vo[n:n+m_]+=y[:m_]
duck=np.ones(N,np.float32)   # the music steps back for the whole line, pauses included
for s in SH:
    if s['ln']: duck[max(0,int((s['start']+s['at']-.15)*sr)):int((s['start']+s['at']+s['len']+.1)*sr)]=.22
k=int(.3*sr); c=np.cumsum(np.r_[0,duck.astype(float)]); duck=((c[np.minimum(N,i+k//2)]-c[np.maximum(0,i-k//2)])/k).astype(np.float32)
bg=mus*.55*duck[:,None]+fx*.5*(.1+.9*duck)[:,None]; o=bg+vo[:,None]; fo=int(1.2*sr); o[-fo:]*=np.linspace(1,0,fo)[:,None]; o=np.tanh(o*1.55)*.88; w.write(f'mix_{AR}.wav',sr,(o*32767).astype(np.int16))
db=lambda x:20*np.log10(np.sqrt(np.mean(x.astype(float)**2))+1e-9); G=[]
for s in SH:
    if s['ln']: a=int((s['start']+s['at'])*sr); b=a+int(s['len']*sr); G.append((round(db(vo[a:b])-db(bg[a:b]),1),s['id']))
G.sort(); print(AR,'voice above background dB, lowest:',G[:6],'median',G[len(G)//2][0]); print('peak',np.abs(o).max().round(2),'cues',[(m,round(a),round(b)) for m,a,b in cues])
