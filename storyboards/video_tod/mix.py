# TIME OF DEATH: TOMORROW trailer: original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# The clock is the instrument: a tick that starts, stops at 9:14 and becomes the drum of the chase. Memory has a music box. No music on "Bukas", either time.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; N=int(TL['total']*sr); rng=np.random.default_rng(9); f=lambda m:440*2**((m-69)/12)
mus=np.zeros((N,2),np.float32); fx=np.zeros((N,2),np.float32); at=lambda i,o=0:S[i]['start']+o; end=lambda i:S[i]['start']+S[i]['dur']; A=lambda i:S[i]['start']+S[i]['at']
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
MOODS="""office:1a 1b 1c 1d|dread:1e 1f 1g 1h 1i 1j 1k 1l|none:1m|title:1n
case:2a 2b 2c|memory:2d|sad:2e|low:2f 2g 2h
warm:3a 3a1 3a2 3b 3c|clock:3d|none:3e|warm:3f|low:3g|dread:3h 3i 3j 3k 3l 3m 3n 3o
case:4a|dread:4b 4c 4d 4e 4f|none:4g 4h|low:4i 4j 4k
build:5a 5b 5c 5d 5e 5f 5g|tense:6a 6b|sad:6c
chase:7a 7b 7c 7d 7e 7f 7g|memory:7h|none:8a 8b 8c 8d 8e 8f|title:8g|none:8h|low:8i"""
MOOD={i:p.split(':')[0] for p in MOODS.replace('\n','|').split('|') if p for i in p.split(':')[1].split()}; assert set(MOOD)==set(S),set(MOOD)^set(S)
cues=[]
for s in SH:
    m=MOOD[s['id']]; a,b=s['start'],s['start']+s['dur']
    if cues and cues[-1][0]==m: cues[-1][2]=b
    else: cues.append([m,a,b])
def tick(t,g=.3,p=.25,lo=0): add(fx,t,hit(.05,1900 if not lo else 1100,7000 if not lo else 4200,75),g,p); add(fx,t,boom(.12,190),g*.35,p)
def pads(a,b,bl,ch,g):
    for i in range(int(np.ceil((b-a)/bl))):
        t=a+i*bl; d=min(bl+1.2,b-t+.8)
        if d>.6: [add(mus,t,pad(m,d),g,(m%5-2)*.2) for m in ch[i%len(ch)]]
TH=[69,68,69,64]                                             # nine-one-four: the case's four notes
for m,a,b in cues:
    if m=='dread': pads(a,b,6,[(33,45,51),(32,44,52)],.10); [add(mus,t,pno(TH[i%4],3),.075,.15) for i,t in enumerate(np.arange(a+.5,b-1,1.9))]; [add(mus,t,boom(.9,46),.13) for t in np.arange(a+.2,b-.5,1.9)]
    elif m=='case': pads(a,b,5,[(33,45,52),(29,41,53)],.08); [add(mus,t,plk((45,45,52,45,48,45,51,45)[i%8],.5),.12,(-.3,.3)[i%2]) for i,t in enumerate(np.arange(a+.1,b-.2,.3))]; [add(mus,t,pno(TH[i%4]+12,2.5),.05,.2) for i,t in enumerate(np.arange(a+.4,b-.8,1.2))]
    elif m=='memory': pads(a,b,b-a,[(48,55,60,64)],.07); [add(mus,a+.1+i*.5,box(q,2.2),.10,.2) for i,q in enumerate((76,72,74,67,72,69,71,64,67)) if a+.1+i*.5<b-.4]
    elif m=='warm': pads(a,b,4.4,[(45,52,60,64),(41,53,57,60),(48,55,60,64),(43,50,59,62)],.075); [add(mus,t,pno((64,69,72,71,69,67,64,62)[i%8],3),.08,.1) for i,t in enumerate(np.arange(a+.4,b-.6,1.1))]
    elif m=='sad': pads(a,b,4.5,[(45,52,60,64),(41,53,57,60)],.09); [add(mus,t,pno((69,72,71,64)[i%4],3.5),.11,.1) for i,t in enumerate(np.arange(a+.2,b-.6,1.15))]
    elif m=='low': pads(a,b,6,[(33,40,45),(32,39,44)],.10); [add(mus,t,boom(.8,44),.10) for t in np.arange(a+.6,b-.5,2.4)]
    elif m=='clock': add(mus,a,pad(33,b-a,.4),.1); add(mus,a,rise(b-a),.12)
    elif m=='title': pads(a,b,b-a,[(33,40,45,51)],.10)
    elif m in('build','tense'):
        pads(a,b,4,[(33,45,52),(34,46,53),(32,44,51),(31,43,50)],.09); q=.5 if m=='build' else .62
        for i,t in enumerate(np.arange(a+.1,b-.25,q)):
            k=(t-a)/(b-a); add(mus,t,plk((45,45,46,45,44,45,48,45)[i%8],.4),.09+.05*k,(-.35,.35)[i%2])
            if i%2==0: add(mus,t,boom(.35,56),.12+.16*k)
            if i%4==2 and k>.35: add(mus,t,hit(.16,300,3000,20),.07+.05*k,.1)
    elif m=='chase':
        pads(a,b,3.2,[(33,45,52,57),(29,41,53,56),(32,44,51,56),(28,40,52,56)],.10)
        for i,t in enumerate(np.arange(a+.05,b-.15,.2)):
            k=(t-a)/(b-a); add(mus,t,plk((45,57,45,56,45,57,45,52)[i%8]-(0,12)[i%8==0],.3),.10+.04*k,(-.4,.4)[i%2])
            if i%4==0: add(mus,t,boom(.4,58),.26+.08*k)
            if i%8==4: add(mus,t,hit(.22,250,4200,14),.16)
            if i%16==14: add(mus,t,boom(.3,90),.2)
        add(mus,max(a,b-3),rise(3),.16)
# --- the world
def fan(a,b,g=.05): t=T(b-a); add(fx,a,bed(b-a,60,320,.5)[:len(t)]*(.75+.25*np.sin(2*np.pi*2.1*t)),g)
def murmur(a,b,g=.02): x=bed(b-a,250,900,.6); t=T(b-a)[:len(x)]; add(fx,a,x*(.6+.4*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t+1)),g,-.3)
def rain(a,b,g=.07): add(fx,a,bed(b-a,900,7500,.6),g); add(fx,a,bed(b-a,120,500,.6),g*.5,-.2)
def crickets(a,b,g=.02):
    for t in np.arange(a+.3,b-.4,.9): [add(fx,t+q*.06,np.sin(2*np.pi*4300*T(.04))*np.hanning(int(.04*sr)),g,.5) for q in range(4)]
def ring(t,g=.13,muf=0):
    y=np.zeros(int(1.5*sr))
    for i,q in enumerate((88,91,95,91,88,91,95,100)): z=box(q-(12 if muf else 0),.5); k=int(i*.15*sr); n=min(len(z),len(y)-k); y[k:k+n]+=z[:n]
    add(fx,t,sosfilt(butter(2,900,'low',fs=sr,output='sos'),y)*1.6 if muf else y,g,.15)
def slam(t,g=.4): add(fx,t,boom(2.2,50),g); add(fx,t,hit(.35,150,1800,12),g*.7)
def knock(t,g=.4): [add(fx,t+k*.26,hit(.12,120,900,35),g) or add(fx,t+k*.26,boom(.16,110),g*.7) for k in range(3)]
def steps(a,b,d=.55,g=.16): [add(fx,t,hit(.09,150,1400,42),g,(-.2,.2)[i%2]) for i,t in enumerate(np.arange(a+.1,b-.1,d))]
fan(at('1a'),at('1m'),.05); murmur(at('1a'),at('1h'),.025); [tick(t,.10) for t in np.arange(.4,at('1m'),1.)]; click(at('1a',.25),.3)
add(fx,at('1e',.7),box(64,.5),.10); add(fx,at('1e',1.3),box(60,.9),.12); slam(at('1e',1.35),.16); add(fx,at('1l',.3),rise(2.6),.10); slam(at('1l',2.9),.28); [tick(A('1m')-.2,.0)]
for o in (.35,1.15,1.95): tick(at('1n',o),.5); slam(at('1n',o),.42)
fan(at('2a'),at('2d'),.025); add(fx,at('2c',.2),box(100,.5),.05); add(fx,at('2d',.4),bed(3.2,1500,6000,.8),.02); steps(at('2f'),at('2f',1.1),.45,.12); add(fx,at('2h',.3),hit(.2,200,2200,22),.2)
rain(at('3a'),at('3f'),.06); [tick(t,.16) for t in np.arange(at('3a',.5),at('3d'),1.)]; [tick(at('3d',.2+k*1.),.26+.05*k) for k in range(5)]; slam(at('3e',.05),.5); add(fx,at('3e',.3),hit(2.4,40,220,1.5),.4); [heart(at('3e',.9+k),.16) for k in range(2)]; tick(A('3f')-.45,.3)
add(fx,at('3g'),bed(S['3g']['dur'],400,2500,.6),.012); crickets(at('3h'),at('3o'),.010)
for t in np.arange(at('3h'),at('3k'),2.6): x=T(2.6); add(fx,t,np.sin(2*np.pi*(520*x+45*np.sin(2*np.pi*.38*x)))*np.hanning(len(x)),.012,-.5)   # a far-off siren
add(fx,at('3i',.4),box(98,1.2),.08); slam(at('3i',.45),.2); add(fx,at('3n',.2),rise(2.6),.11); slam(at('3n',2.8),.3)
rain(at('4b'),at('4g',.9),.05); crickets(at('4b'),at('4e'),.008); add(fx,at('4d',.2),hit(.06,900,6000,60),.2)
for o in (.1,): add(fx,at('4e',o),bed(.8,180,900,.2),.15); slam(at('4e',.75),.42)
[ (add(fx,at('4f',.2+k*.55),bed(.3,180,900,.08),.10),slam(at('4f',.42+k*.55),.26)) for k in range(int((S['4f']['dur']-.5)/.55)) ]
ring(at('4g',.55),.16,1); ring(at('4h',.15),.15); ring(at('4h',1.8),.15); click(at('4i',.25),.35); add(fx,at('4i',.4),bed(end('4k')-at('4i',.4),500,2800,.3),.012); slam(at('4k',.25),.34)
[slam(at('5f',o),.34) for o in (.2,1.7,3.2)]; add(fx,at('5g'),rise(max(1,A('5g')-at('5g')+.3)),.06)
[ (add(fx,at('6a',.4+k*.55),hit(.18,1800,6500,22),.10,(-.4,.4)[k%2])) for k in range(7) ]; add(fx,at('6b',.35),hit(.12,300,2600,35),.3)
steps(at('7a'),end('7a'),.52,.2); steps(at('7a',.25),end('7a'),.7,.1); [slam(at('7b',.2+k*.48),.26) for k in range(4)]; knock(at('7c',.02),.5); steps(at('7d'),end('7d'),.23,.24); [slam(at('7f',.25+k*.3),.18+.012*k) for k in range(11)]; slam(end('7g')-.05,.5)
fan(at('8a'),end('8e'),.03); [tick(t,.15) for t in np.arange(at('8a',.3),at('8f'),1.)]; add(fx,at('8f'),bed(S['8f']['dur'],40,160,.3),.06); [heart(at('8f',.3+k*1.0),.22) for k in range(2)]
slam(A('8f')+S['8f']['len']+.15,.4)
for o in (.35,1.15,1.95): tick(at('8g',o),.5); slam(at('8g',o),.42)
[tick(at('8h',.1+k*.6),.35) for k in range(2)]; ring(at('8h',1.45),.17)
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
REC={k:(320,3200) for k in ('4i','4k')}; REC['7c']=(120,2600); SOFT={'1m','3o','4i','4j','4k','5g','6c','7h','8e','8f'}   # over the phone; through the door
vo=np.zeros(N,np.float32); VOX=json.load(open('cuts.json'))
for s in SH:
    if not s['ln']: continue
    k=s['id'] if s['id'] in VOX else s['id'].rstrip('R')
    y=w.read(f'vo/lines/{k}.wav')[1].astype(np.float32)/32768; e=np.sqrt(np.convolve(y**2,np.ones(2400)/2400,'same')); y=sosfilt(butter(2,REC[k],'band',fs=sr,output='sos'),y).astype(np.float32) if k in REC else y; r=np.sqrt((y[e>.25*e.max()]**2).mean()); y=y*min(6,(.10 if k in SOFT else .135)/r); p=np.abs(y).max(); y=np.tanh(y/p*1.1)/np.tanh(1.1)*min(p,.92) if p>.92 else y; n=int((s['start']+s['at'])*sr); m_=min(len(y),N-n); vo[n:n+m_]+=y[:m_]
duck=np.ones(N,np.float32)   # the music steps back for the whole line, pauses included
for s in SH:
    if s['ln']: duck[max(0,int((s['start']+s['at']-.15)*sr)):int((s['start']+s['at']+s['len']+.1)*sr)]=.22
k=int(.3*sr); c=np.cumsum(np.r_[0,duck.astype(float)]); duck=((c[np.minimum(N,i+k//2)]-c[np.maximum(0,i-k//2)])/k).astype(np.float32)
bg=mus*.55*duck[:,None]+fx*.5*(.1+.9*duck)[:,None]; o=bg+vo[:,None]; fo=int(1.2*sr); o[-fo:]*=np.linspace(1,0,fo)[:,None]; o=np.tanh(o*1.55)*.88; w.write(f'mix_{AR}.wav',sr,(o*32767).astype(np.int16))
db=lambda x:20*np.log10(np.sqrt(np.mean(x.astype(float)**2))+1e-9); G=[]
for s in SH:
    if s['ln']: a=int((s['start']+s['at'])*sr); b=a+int(s['len']*sr); G.append((round(db(vo[a:b])-db(bg[a:b]),1),s['id']))
G.sort(); print(AR,'voice above background dB, lowest:',G[:6],'median',G[len(G)//2][0]); print('peak',np.abs(o).max().round(2),'cues',[(m,round(a),round(b)) for m,a,b in cues])
