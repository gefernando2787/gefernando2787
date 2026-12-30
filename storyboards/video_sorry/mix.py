# SORRY ON REPEAT (finale): original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# One tune in three states: stuck (the first bar repeats and never moves on) while she keeps pressing ULIT; whole, on one piano, when she hears the real night; the full band when the witnesses stand up. The company keeps its jingle. No music in the 'none' shots.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; SET=dict(__import__('re').findall(r"^F\('([^']+)', '(\w+)'",open('../images_terms/2d/ep5.js').read(),8)); N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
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
TUNE=[(0,69),(1,72),(2,71),(3,67),(4,69),(5,76),(6,74),(8,72),(9,74),(10,76),(11,79),(12,77),(13,76),(14,74),(15,72)]   # beats
STUCK=[(0,69),(1,72),(2,71),(3,67)]                                                        # its first bar, on repeat
CHD=[(48,(64,67,72)),(41,(65,69,72)),(48,(64,67,72)),(43,(62,67,71))]
MOODS="""hook:1a|stuck:1b 1c 1d 1e|none:1f 1g|dread:1h|title:1i 1j 1k
warm:2a 2b 2c 2d 2e|happy:2f 2g 2h 2i 2j|warm:2k 2l 2m 2n|none:2o 2p|low:2p1|none:2q|sad:2r
low:3a 3b 3c 3c1 3c2|lobby:3d 3e 3f 3g 3h 3i|none:3j|stuck:3k 3l|none:3m 3n|low:3o 3p 3q|sad:3r|none:3s|stuck:3t|bedside:3u
stuck:4a|offer:4b 4c|stuck:4d 4e 4f 4g|warm:4g1 4g2 4g3 4g4|sad:4h 4i|stuck:4j|low:4j1 4j2 4j3 4j4|none:4k|dread:4l 4m 4n|offer:4n1|none:4n2|offer:4n3|low:4o|bedside:4p|none:4q
dread:5a 5b|none:5c 5d|dread:5e 5f|low:5g|warm:5h|none:5i 5j|low:5k|bedside:5l|dread:5m|stuck:5n|offer:5n1 5n2 5n3 5n4|stuck:5o|bedside:5o1 5o2 5o3 5o4 5o5 5o6|none:5o7|sad:5p 5q|low:5r|none:5s
low:6a|dread:6b 6c|low:6d 6e|bedside:6f|dread:6g 6h|sad:6i 6j 6k|bedside:6k1 6k2 6k3 6k4|dread:6l 6m|bedside:6n 6o
none:7a|calm:7b 7c 7d 7e 7f 7g 7h|none:7i 7j 7k 7l 7m 7n 7o 7p 7q 7r 7s 7s1 7s2 7s3|sad:7s4|bedside:7t 7u|none:7v|full:7w|low:7x1 7x2|bedside:7x3 7x4
offer:8a|dread:8b 8c 8d 8e 8f|none:8g|offer:8h 8h1 8h2|calm:8i|none:8j|calm:8k 8k1 8k2|sad:8l|calm:8m 8n 8o|none:8p|offer:8q|bedside:8r|dread:8s|bedside:8t|none:8u|low:8v|dread:8w|none:8x 8x1|bedside:8x2 8y
hook:9a|none:9b 9c|sad:9d 9e|low:9f 9g|bedside:9h|dread:9i 9j|bedside:9k 9k1 9k2|sad:9l|none:9m 9n 9o|bedside:9o1|none:9o2|sad:9o3 9p|warm:9q 9r|none:9s 9t|happy:9u 9u1 9u2
low:10a|bedside:10b 10c 10d 10e|sad:10f|none:10g|sad:10h 10i 10j 10j1|low:10k 10l|full:10m 10n 10o 10p 10q 10r 10s|dread:10t 10u|none:10v|low:10w|none:10x 10y
lobby:11a|none:11b|warm:11c 11d 11e|lobby:11f|low:11g|none:11h 11i|bedside:11j 11k|warm:11k1 11k2|none:11l|full:11m 11n|title:11o|low:11p 11z"""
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
    elif m=='stuck':
        pads(a,b,6,[(33,45,52)],.085); bt=.62; k=0
        while a+.2+k*4*bt<b-.3: [add(mus,a+.2+(k*4+o)*bt,box(q,1.8),.075,.2) for o,q in STUCK if a+.2+(k*4+o)*bt<b-.2]; add(mus,a+.2+k*4*bt,pno(45,2.6),.10); k+=1
    elif m=='calm':   # the pretty song the device plays over everything
        pads(a,b,4.8,[(48,55,64,71),(45,52,60,67),(41,53,57,64),(43,50,59,65)],.085); tune(a+.2,b,.6,lambda q:box(q,2.2),.07); [add(mus,t,plk((60,64,67,71)[i%4],1.2),.05,(-.4,.4)[i%2]) for i,t in enumerate(np.arange(a+.2,b-.4,.3))]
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
RAIN={'2k':.02,'2o':.05,'2p':.05,'2p1':.045,'4h':.05,'4i':.05,'4j':.05,'5a':.03,'5b':.03,'5c':.03,'5d':.04,'5e':.07,'5f':.05,'5g':.06,'5o':.09,'7i':.09,'7m':.10,'7n':.09,'7o':.10,'7p':.08,'7r':.07,'7s':.07,'7s1':.07,'7s2':.07,'7s3':.07,'7t':.07,'7v':.06,'7x3':.09,'8t':.02,'8u':.05,'10g':.05,'10x':.06}
holo=[i for i in ('1b','1d','1f','3k','3l','3n','4a','4f','4g2','4h','4k','5a','5b','8i','8m','8o') if i in S]
for s in SH:
    i,d,p=s['id'],s['dur'],place(s['id'])
    if i in RAIN: add(fx,at(i)-.04,bed(d+.1,500,7000,.08),RAIN[i])
    if i in holo: add(fx,at(i)-.04,pad(57,d+.1,.05),.02); add(fx,at(i)-.04,pad(97,d+.1,.05),.004)      # the projector hums
    if p=='lobby': add(fx,at(i)-.04,bed(d+.1,90,420,.1),.02)
    if p in('korte','hukom','pasilyo'): add(fx,at(i)-.04,bed(d+.1,70,260,.1),.022)
    if p=='eskinita': [add(fx,at(i,q),box(rng.choice([98,100,103]),.09),.012,.6) for q in rng.uniform(0,d,int(d*1.4))]
    if i in('7b','7c','7d','7e'): add(fx,at(i)-.04,bed(d+.1,45,190,.08),.05)                            # the van, softened by the device
def chime(t0,n=3,g=.09): [add(fx,t0+k*.7,box(q,2.6),g,-.4) for k in range(n) for q in(67,74)]
tick=lambda i,g=.10:[add(fx,at(i,.15+k),hit(.05,1500,5000,90),g) for k in range(int(S[i]['dur']))]
for i in on('1a','9a'): chime(at(i,.1),2)
for i in on('9b'): chime(at(i,.2),3)
for i in on('2o'): chime(at(i,.15),2,.06)
for i in on('2p','2q','4o','11m'): tick(i)
for i in on('1c','1e','3t'): click(at(i,.05),.5)
for i in on('4d'): [click(at(i,.15+k*.42),.45) for k in range(max(1,int((S[i]['dur']-.2)/.42)))]
for i in on('4n'): [click(at(i,.05+k*.17),.32+.02*(k%3)) for k in range(int((S[i]['dur']-.1)/.17))]
for i in on('4j'): [click(end(i)-.95+k*.3,.4) for k in range(3)]
for i in on('1j','3j'): click(at(i,.7 if S[i]['dur']>1.1 else .4),.6)
for i in on('8x'): click(at(i,.9),.7); add(fx,at(i,.95),box(84,2.4),.12); add(fx,at(i,1.1),box(91,2.4),.08)
for i in on('5d','4j1'): knock(at(i,.9 if i=='5d' else .02))
for i in on('5i','9b'): slam(at(i,.25 if i=='5i' else 1.1),.45)
for i in on('5n'): add(fx,at(i,.15),box(97,.5),.10); add(fx,at(i,.2),hit(.1,2500,8000,40),.2)          # the kitchen knife on the floor
for i in on('4c','4n1','4n3'): ding(at(i,.02),.04)
for i in on('7d','7e','7g'): ding(at(i,.05),.05)
for i in on('7e'): add(fx,at(i,.1),boom(.6,48),.35)                                                   # what the device calls a bump
for i in on('7f','7m'): add(fx,at(i,.02),hit(.5,300,1800,8),.12)
for i in on('7o'): add(fx,at(i),bed(S[i]['dur'],45,220,.6),.09)
for i in on('7i'): add(fx,at(i,.2),boom(.4,90),.3); add(fx,at(i,.7),box(98,.3),.07); add(fx,at(i,1.),bed(1.4,45,220,.3),.08)
for i in on('4k','8o','8q'): glitch(at(i,min(1.2,S[i]['dur']-.6)),.5,.04)
for i in on('8i'): add(fx,at(i,.1),box(76,1.8),.07); add(fx,at(i,.3),box(83,1.8),.06)
for i in on('8u','5d'): glitch(at(i,.02),.35,.06); add(fx,at(i),boom(2.4,44),.3)
for i in on('8y'): add(fx,at(i,.9),box(98,.6),.08); add(fx,at(i,.95),hit(.09,1800,6000,50),.16)
for i in on('6b','6c','8f'): add(fx,at(i),boom(2.4,44),.28)
for i in on('6m'): [add(fx,at(i,.3+k*.4),box(88,.2),.04) for k in range(4)]
for i in on('1f'): add(fx,at(i,S[i]['at']+S[i]['len']*.42),boom(2.4,44),.3)
for i in on('1h','1k','4m','11o'): add(fx,at(i),boom(),.4)
for i in on('7l'): add(fx,max(0,end(i)-1.1),rise(1.1),.10)
for i in on('3n','5c','7q','8j','9o2'): [heart(at(i,.1+k*1.05),.2) for k in range(max(1,int((S[i]['dur']-.3)/1.05)))]
for i in on('9u','9u1','4e'): [add(fx,at(i,q),box(rng.choice([96,99,101]),.12),.022,.3) for q in rng.uniform(.1,S[i]['dur'],3)]
for i in on('10w'): gavel(end(i)-.7,2)
for i in on('10s'): add(fx,at(i,.9),hit(.6,200,1200,6),.14)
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
REC={k:(280,3600) for k in ('2b','2d','2f','2h','2j','2l','4c','4n1','4n3','7b')}; REC.update({k:(200,6000) for k in ('7d','7e','7g')})   # over the phone; the device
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
