# SOFT MODE: original score + effects + the voices, timed from timeline_<ar>.json. usage: mix.py 169|916
# One happy tune (TUNE) belongs to the couple. Full band in the good year, wrong notes when something is hidden, one bare piano in the recordings. No music at all in the SILENT shots.
import numpy as np, json, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
AR=sys.argv[1]; sr=48000; TL=json.load(open(f'timeline_{AR}.json')); S={s['id']:s for s in TL['shots']}; SH=TL['shots']; SET=dict(__import__('re').findall(r"^F\('([^']+)', \w+, '(\w+)'",open('../images_terms/2d/ep1.js').read(),8)); N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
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
TUNE=[(0,67),(.5,72),(1,74),(1.5,76),(2.5,74),(3,72),(4,69),(4.5,72),(5,74),(5.5,72),(7,67),(8,65),(8.5,69),(9,72),(9.5,74),(10.5,72),(11,69),(12,71),(12.5,74),(13,76),(13.5,74),(15,72)]   # beats
CHD=[(48,(64,67,72)),(45,(64,69,72)),(41,(65,69,72)),(43,(62,67,71))]
SILENT={'1g','5h','5i','5j','5o','9l','10c','4k1'}
def mood(i):
    n=i.rstrip('R'); 
    if n in SILENT: return 'none'
    if n in('1h','1i','1j'): return 'title'
    if n[0]=='1' and not n.startswith('10'): return 'hook'
    if n.startswith('2p'): return 'warm'
    if n in('2a','2b','2c','2d','2e','2f'): return 'fight'
    if n in('4w1','4w5','2g'): return 'none'   # the real shouting: the music stops, and comes back with the sweet version
    if n.startswith('4w'): return 'happy'
    if n=='2k' or (n[0]=='3' and n!='3n'): return 'lobby'
    if n[0]=='2': return 'sad'
    if n in('3n','8i','4g','9p1'): return {'4g':'happy','9p1':'warm','8i':'rec'}.get(n,'none')
    if n[0]=='4': return 'happy' if n in('4a','4b','4c','4d','4e','4f','4f1','4f2','4f3','4f4','4f5','4f6','4h','4i','4j','4k') else 'wrong'
    if n[0]=='5': return 'low' if n in('5a','5b','5c','5d','5e','5f','5g','5k','5l','5m','5n') else 'sad'
    if n[0]=='6': return 'sad'
    if n[0]=='7': return 'dread'
    if n[0]=='8': return 'full' if n in('8s','8s1','8s2','8s3','8s4','8s5','8s6','8t','8u','8v','8w') else 'rec'
    if n.startswith('9p'): return 'warm'
    if n[0]=='9': return 'bedside'
    if n.startswith('10m'): return 'memory'
    if n in('10d',): return 'offer'
    if n in('10e','10f'): return 'low'
    if n in('10g','10h','10i','10j'): return 'out'
    return 'rec'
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
WET=[s['id'] for s in SH if SET.get(s['id'],SET.get(s['id'].rstrip('R')))in('kusina','kwarto') or s['id'] in('1d','1g','2g','5c')]
DRY={i for i in S if i.startswith(('2p','9p2','9p3','9p4','9p6a','10m','10z','4a','4b','4c','4d'))}
for s in SH:
    if s['id'] in WET and s['id'] not in DRY: q=s['dur']+.12; add(fx,s['start']-.06,bed(q,900,7000,.06),.020 if s['id'] in('5h','5i','5j','5o','1g','2g','4k1') else .011)
for i in on('1d','5c'): glitch(at(i,.3),.4,.10); q=T(2.); add(fx,at(i,.6),np.sin(2*np.pi*6200*q)*np.exp(-q*1.6),.014)
for i in on('1e','5d'): glitch(at(i,.02),.16,.05)
for i in on('1i','3n'): click(end(i)-S[i]['dur']*.45,.7); add(fx,end(i)-S[i]['dur']*.45,boom(),.5)
for i in on('2g'): click(at(i,.25),.6); add(fx,at(i,.3),boom(1.4,46),.35)
for i in on('2a','1j','5a','8p','10g'): add(fx,at(i),boom(),.45)
for i in on('4g','9p1'):
    for k in range(18): add(fx,at(i,.2+(S[i]['dur']-.8)*(k/18)**.8),box(84+(k%3),.12),.035,.2)
for i in on('4w1','4w2','4w3','4w4'): add(fx,at(i),bed(S[i]['dur']+.1,180,900,.1),.010); [add(fx,at(i,q),hit(.05,1800,6000,70),.02,.5) for q in rng.uniform(0,S[i]['dur'],int(S[i]['dur']*5))]   # office: hum and typing
for i in on('4w5','4w6','4w7'): add(fx,at(i),bed(S[i]['dur']+.1,60,420,.1),.05); q=T(S[i]['dur']); add(fx,at(i),np.sign(np.sin(2*np.pi*31*q))*.4*np.minimum(1,q/.1),.012,.4)   # street: traffic and the jeepney's engine
for i in on('4w5'): q=T(.42); add(fx,at(i)-.34,sum(np.sign(np.sin(2*np.pi*z*q)) for z in(392,494))*np.minimum(1,np.minimum(q,q[::-1])/.02),.10,.4); add(fx,at(i)-.05,bed(.5,1500,4500,.05),.10)   # horn and brakes
for i in on('4l','8f','5m','5n'):
    for k in range(int((S[i]['dur']-.3)/1.1)): heart(at(i,.3+k*1.1),.24)
for i in on('8a','8p','10a'): add(fx,at(i,.5),box(88,.3),.05); add(fx,at(i,.68),box(93,.3),.05)
for i in on('8b','8d','8e','8f','8g','8j','8k','8l','8m','8m1','8m2','8m3','8o','8o1','8r','8s','8s1','8t','8u','10b','10b1','10b2','10b3'): add(fx,at(i),bed(S[i]['dur'],2500,9000,.1),.0045)   # hiss of a recording
for i in on('8d','4e'): add(fx,at(i),bed(S[i]['dur'],3000,11000,.3),.016)
for s in SH:
    if SET.get(s['id'],SET.get(s['id'].rstrip('R')))=='ospital' and s['id'] not in('9l',) and not s['id'].startswith('10'):
        for k in np.arange(np.ceil(s['start']/1.3)*1.3,s['start']+s['dur'],1.3): add(fx,k,box(81,.18),.010,.5)
for i in on('2h','5r','10f'): add(fx,end(i)-.7,rise(.7),.05)
if '7a' in S: add(fx,at('7a'),boom(1.6),.55)
if '10f' in S: q=S['10f']['dur']; [heart(at('10f',.3+k*1.0),.34) for k in range(int((q-.4)/1.0))]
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
