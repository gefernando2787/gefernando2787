# MOM ON DUTY: original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# TUNE is Mila's lullaby: a music box in the children's room, one bare piano when it is missed, the whole band at the last window. The company has its own jingle. No music at all in the SILENT shots.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; SET=dict(__import__('re').findall(r"^F\('([^']+)', '(\w+)'",open('../images_terms/2d/ep3.js').read(),8)); N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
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
TUNE=[(0,67),(1,72),(2,76),(3,74),(4,72),(6,69),(7,72),(8,67),(9,72),(10,74),(11,76),(12,74),(14,71),(15,67)]   # beats
CHD=[(48,(64,67,72)),(41,(65,69,72)),(48,(64,67,72)),(43,(62,67,71))]
MOODS="""bedside:1a 1b 1c 1d|none:1e|bedside:1f|none:1g 1h|dread:1i|none:1k|title:1l 1m 1n 1o
sad:2a 2b 2c 2d|lobby:2e 2f 2g 2h 2h1 2i 2j|low:2k 2l 2m|memory:2n 2o|none:2p|happy:2q|bedside:2r 2s|none:2t|bedside:2u|happy:2v 2w 2x|bedside:2y
memory:3b 3c 3d 3e|bedside:3f|happy:3g 3h 3i 3j 3k|warm:3l 3m 3n 3o|none:3p|sad:3p1 3p2 3p3|happy:3p4 3p5|warm:3p6 3p7|happy:3p8 3p9 3p91 3q 3r|sad:3s 3s1 3s2 3s3|lobby:3s4|low:3s5|happy:3t|bedside:3u 3v|warm:3w
sad:4b 4c 4f|low:5a 5a1|none:5b|sad:5c 5d 5f 5g 5h|low:5i 5j 5k 5l 5m|sad:5n 5o 5p|low:5q 5r|none:5s 5t|low:5u
wrong:6a|none:6b|wrong:6c 6d|none:6e|dread:6h|dread:7a 7b 7c 7d|fight:7e|sad:7f|none:7g|sad:7h 7k 7m|low:7m1 7m2|none:7m3
dread:8a 8b|low:8c 8d|none:8e 8f|low:8g 8h 8j|sad:8l|none:8m|full:8n|sad:8n2 8n3 8n1|rec:8o 8o1 8p|none:8p1|rec:8q 8r
lobby:9a 9b|low:9b1|lobby:9c 9d|dread:9e|low:9f|lobby:9g 9g1|sad:9g2 9h|offer:9i|sad:9k|offer:9l 9m 9n|none:9o|dread:9p|full:9r|offer:9r1 9r2 9s|none:9t|low:9u 9v
low:10a 10a1 10a2 10b 10c|sad:10d 10e 10f 10f1 10f2 10g|none:10g1 10g2|bedside:10g3|sad:10h 10h1 10h2|rec:10k|none:10m|full:10p 10q 10x|warm:10y 10y1 10y2
bedside:11a 11b|rec:11c|none:11d|bedside:11e 11f0|rec:11f01 11f02 11f03|low:11f1|none:11f2|sad:11f3 11f|none:11g 11g1|full:11g2 11g3 11g4 11g5 11g6 11h|dread:11i 11j|title:11k|low:11z"""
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
RAIN={'bintana'}
for s in SH:
    i,d,p=s['id'],s['dur'],place(s['id']); inside=p in('tahanan','silid') and (i[0]in'567' and i[:2]not in('5a',) or i in('1b','1c','1e','1f','1g'))
    if p in RAIN and i!='11h': add(fx,at(i)-.04,bed(d+.1,700,7000,.08),.05); [add(fx,at(i,q),hit(.05,1800,6000,90),.03,rng.uniform(-.7,.7)) for q in rng.uniform(0,d,int(d*7))]
    if i=='11h': add(fx,at(i)-.04,bed(d+.1,700,6000,.1),.03)
    if inside or i in('8a','8b','8c','8e','8f','8g','8h','8j','8l','8m','8n','8n2','8n3','10g1','10g2','10g3'): add(fx,at(i)-.04,bed(d+.1,300,1500,.08),.022)     # rain heard through the wall
    if p=='abroad': add(fx,at(i)-.04,bed(d+.1,60,240,.1),.035)      # a far city
    if p=='eskinita' and i[:1]!='3': add(fx,at(i)-.04,bed(d+.1,3800,5200,.1),.004)
    if p=='eskinita' and i[:1]=='3': [add(fx,at(i,q),box(rng.choice([98,100,103]),.09),.012,.6) for q in rng.uniform(0,d,int(d*1.4))]
    if p=='lobby': add(fx,at(i)-.04,bed(d+.1,90,420,.1),.02)
for i in on('2k'): ding(at(i,.35),.09)
for i in on('2o','2s','2x','2l'): ding(at(i,.02),.03)              # the light is alive on the first nights only; after that, no ding at all
for i in on('2v','3s2'): add(fx,at(i,.8),box(84,.4),.06); add(fx,at(i,.92),box(91,.5),.06)
for i in on('3q'): [add(fx,at(i,.45+k*.2),box(76+k*3,.5),.05,(k-2)*.2) for k in range(5)]
for i in on('1n','1i'): click(at(i,.9 if i=='1n' else .5),.6)
for i in on('1l','1o','11k'): add(fx,at(i),boom(),.45)
for i in on('8a'): thunder(at(i,-.3),.75)
for i in on('7h','8b','10g1','6h'): thunder(at(i,.4 if i!='7h' else 5.2),.30)
for i in on('7m'): slam(end(i)-.45)
for i in on('8e','8m','10m','11g1'): [heart(at(i,.25+k*1.05),.24) for k in range(max(1,int((S[i]['dur']-.3)/1.05)))]
for i in on('8o','8o1','8p','8q'): [add(fx,at(i,q),bed(.13,2500,7500,.05),.022,.2) for q in np.arange(.2,S[i]['dur']-.3,.27)]    # pencil on paper
for i in on('8p1','11c'): add(fx,at(i),bed(S[i]['dur'],2200,8500,.06),.010)      # tape and phone hiss
for i in on('8p1'): click(at(i,.05),.5)
for i in on('9p','9e'): [add(fx,at(i,.5+k*.07),box(81+(k%3)*2,.08),.022,.2) for k in range(int((S[i]['dur']-1.1)/.07))]
for i in on('9p','9l'): add(fx,at(i),boom(2.4,50),.35)
for i in on('9k','10a','10a1','10b','10c'): [add(fx,at(i,q),bed(.3,500,2600,.12),.035,.3) for q in np.arange(.1,S[i]['dur']-.3,.55)]     # washing
for i in on('3p4','3p5'): [add(fx,at(i,q),hit(.03,2500,7000,120),.03,-.2) for q in np.arange(.05,S[i]['dur'],.11)]   # the bicycle chain
for i in on('11j'): add(fx,at(i),boom(3,44),.35)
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
REC={'8p1':(350,3300),'11c':(280,3600),'2b':(300,3400)}   # an old tape, an old message, a phone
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
