# TERMS & CONDITIONS trailer: original score + sound effects, placed from timeline.json so it re-times itself. Voices (voice.wav, optional) stay clearly on top.
# One jingle (E G A G | C5 B G) is the company's sound: bright in the advert, slow in the price, a music box at the end, never resolved.
import numpy as np, json, os, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
sr=48000; TL=json.load(open('timeline.json')); S={s['id']:s for s in TL['shots']}; N=int(TL['total']*sr); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
mus=np.zeros((N,2)); fx=np.zeros((N,2)); at=lambda i,o=0:S[i]['start']+o; end=lambda i:S[i]['start']+S[i]['dur']
def add(b,t,x,g,p=0):
    i=int(t*sr); 
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n>0: b[i:i+n]+=(x[:n]*g)[:,None]*[np.cos((p+1)*np.pi/4)*1.41,np.sin((p+1)*np.pi/4)*1.41]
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
J=[(0,76),(.5,79),(1,81),(1.5,79),(2,84),(3,83),(3.5,79)]
# HOOK: rain, low air, a few keys
r0=at('a1'); r1=end('a4'); add(fx,r0,bed(r1-r0,900,7000,1),.016); add(mus,r0,pad(33,r1-r0+1,.3),.10); add(mus,r0,pad(45,r1-r0+1,.3),.05)
for o,m in((.6,69),(1.6,72),(2.8,76)): add(mus,at('a1',o),pno(m),.10,.1)
glitch(at('a2',.45),.35); glitch(at('a2',1.35),.2); t=T(2.2); add(fx,at('a2',1.5),np.sin(2*np.pi*6200*t)*np.exp(-t*1.6),.018)
add(mus,at('a3',.3),pno(65,5),.10); add(mus,at('a3',2),pno(64,5),.10); add(mus,at('a4',.4),pno(57,5),.12); add(fx,at('a5',.3),boom(),.42); add(fx,at('a5',1.6),boom(),.5); add(fx,end('a5')-1.1,rise(1.1),.10)
# ADVERT: bright and square, slowly going out of tune before it stops on "joke lang"
b=.5; a0=at('b1'); a1=at('b9',.6); k=0; CH=[(48,(64,67,72)),(45,(64,69,72)),(41,(65,69,72)),(43,(62,67,71))]
while a0+k*b/2<a1-.05:
    tt=a0+k*b/2; bad=max(0,(tt-at('b7'))/(a1-at('b7'))); ro,ch=CH[(k//8)%4]; de=-1.2*bad**2
    if k%4==0: add(mus,tt,plk(ro+de,.9),.20); add(mus,tt,boom(.25,85),.10)
    if k%4==2: add(mus,tt,hit(.12,1200,7000,38),.045,.1)
    add(mus,tt,plk(ch[k%3]+de,.6),.075,(-.4,.4)[k%2]); k+=1
for rep in range(9):
    for o,m in J:
        tt=a0+4*b*2*rep*.5+o*b*1.0+rep*0
        if tt<a1-.1: bad=max(0,(tt-at('b7'))/(a1-at('b7'))); add(mus,tt,box(m-1.2*bad**2,1.6),.075,.25)
add(fx,at('b1'),hit(1,1500,9000,5),.06)
for i in('b3','b4','b5','b6','b7'): add(fx,at(i),hit(.4,900,6000,12),.05); add(fx,at(i,.45),box(88,1),.05,.4)
add(mus,a1,pad(32,end('b9')-a1+.6,.2),.17); add(fx,a1,hit(.5,60,600,9),.2)
heart(at('b10',.35),.45); heart(at('b10',1.05),.5); click(at('b10',1.56),.7); add(fx,at('b10',1.58),boom(),.75); d=S['b11']['dur']; add(fx,at('b11'),rise(d),.20); add(fx,at('b11'),bed(d,2500,9000,.1)*(.5+.5*np.sign(np.sin(2*np.pi*18*T(d)[:int(d*sr)]))),.035)
def big(i,g=.9):
    add(fx,at(i),boom(4),g); [add(mus,at(i),pad(m,S[i]['dur']+.6,.2),.10) for m in(33,45,52,57,60)]
big('c1'); [add(mus,at('c1',.9+o*.9),box(m-12,3),.09,.2) for o,m in J[:5]]; add(fx,at('c2',.2),boom(),.35); add(fx,at('c2',1.7),boom(),.5)
# THE PRICE: the jingle, slow and in the minor, over changing chords
p0=at('d1'); p1=at('d11'); PR=[(45,52,60,64),(41,53,57,60),(48,52,55,64),(40,52,56,59)]; bl=4.; n=int(np.ceil((p1-p0)/bl))
for i in range(n):
    tt=p0+i*bl; dd=min(bl+1.2,p1-tt+1.2); g=.055+.025*i/n
    for m in PR[i%4]: add(mus,tt,pad(m,dd),g,(m%5-2)*.2)
    add(mus,tt,pno(PR[i%4][0]-12,4),.16); mel=[(.0,76),(1,72),(2,71),(3,69)] if i%2 else [(0,69),(1,72),(2,76),(3,74)]
    for o,m in mel:
        if tt+o<p1: add(mus,tt+o,pno(m-(1 if PR[i%4][0]==40 and m in(72,) else 0)),.095,.15)
add(fx,at('d3',1.6),hit(.5,60,500,10),.3)
for i in range(26): add(fx,at('d4',.1+2.1*(i/26)**.85),np.sin(2*np.pi*(1300+i*38)*T(.04))*np.exp(-T(.04)*70),.05,.2)
q=S['d8']['dur']+S['d9']['dur']; t=T(q); add(fx,at('d8'),np.sin(2*np.pi*98*t+.6*np.sin(2*np.pi*.7*t))*np.minimum(1,np.minimum(t,t[::-1])/.6),.03)
glitch(at('d10',.9),1.8,.05); add(fx,at('d10',2.7),hit(1.2,300,3000,3),.05)
q=end('d14')-p1; add(mus,p1,pad(33,q+.4,.15),.15); add(mus,p1,pad(40,q+.4,.15),.06); t=T(q); add(fx,p1,(np.sin(2*np.pi*120*t)+.4*np.sin(2*np.pi*240*t))*(.7+.3*np.sin(2*np.pi*13*t))*np.minimum(1,t[::-1]/.3),.018)
click(at('d12',1.9),.3); glitch(at('d13'),.22,.12); [add(mus,at('d14',.2+o*1.1),box(m-12),.06) for o,m in J[:3]]
# THE QUESTION and the MONTAGE
add(fx,at('e1'),boom(),.6); add(mus,at('e1'),pad(33,end('e3')-at('e1')+.3,.15),.15); add(mus,at('e2'),pad(39,S['e2']['dur'],.3),.05); [add(mus,at('e2',.5+o*1.1),box(m-12,2.4),.05,.3) for o,m in J[:4]]
add(fx,at('e3',.2),pno(45,3),.3); add(fx,end('e3')-1.6,rise(1.6),.16)
m0=at('m1'); m1=end('m10'); t=m0; i=0
while t<m1-.04:
    u=(t-m0)/(m1-m0); add(mus,t,boom(.5,70 if i%4 else 55),.34+.25*u); add(mus,t,hit(.1,1500,8000,45),.05+.06*u,(-.5,.5)[i%2]); add(mus,t,plk((45,45,48,44)[(i//4)%4]-12+12*(i%2),.35),.13); t+=.25 if u<.55 else .167 if u<.8 else .11; i+=1
for m,(o) in((57,0),(64,.1),(69,.3),(76,.5)): add(mus,m0+(m1-m0)*o,pad(m,(m1-m0)*(1-o)+.05,.08),.075)
for i in('m1','m2','m3','m4','m5','m6','m7','m8'): add(fx,at(i),boom(1.2,58),.42); add(fx,at(i),hit(.3,700,6000,14),.07)
glitch(at('m5'),.9,.10); glitch(at('m7',.7),.45,.13); add(fx,m0,rise(m1-m0),.20); [click(at(i,o),.8) for i,o in(('m8',.36),('m9',.31),('m10',.29))]
cut=int(m1*sr)
for z in(mus,fx): z[cut:]=0   # dead stop into the corridor
# THE QUIET
q=S['f1']['dur']; t=T(q); add(fx,at('f1'),(np.sin(2*np.pi*120*t)+.3*np.sin(2*np.pi*360*t))*np.minimum(1,np.minimum(t,t[::-1])/.8),.009); add(fx,at('f1'),bed(q,200,1500,1),.010)
add(mus,at('f2'),pad(33,S['f2']['dur']+.3,.3),.15); add(fx,at('f2',.5),bed(1.0,1800,5200,.1),.05); add(fx,at('f2',1.4),bed(1.0,1800,5200,.1),.05); add(fx,at('f2',2.6),boom(),.45)
[add(mus,at('f3',.3+o*1.05),box(m,3),.085,.2) for o,m in J]; add(mus,at('f3'),pad(45,S['f3']['dur'],.3),.05)
for i in range(int(S['f4']['dur']/1.05)): heart(at('f4',.2+i*1.05),.45+.06*i)
add(fx,end('f4')-1.2,rise(1.2),.12); big('f5',.95); [add(mus,at('f5',1+o*.75),box(m-12,3),.09,.2) for o,m in J[:-1]]
# room, balance, voices
def room(o,w):
    r=np.zeros_like(o)
    for d,g in((.031,.3),(.047,.27),(.071,.23),(.113,.18),(.173,.14),(.257,.10),(.371,.06)): k=int(d*sr); r[k:]+=o[:-k,::-1]*g
    return o+w*r
mus=room(mus,.9); fx=room(fx,.45); c1=int(m1*sr); 
for z in(mus,): z[c1:int(at('f1',.0)*sr)+int(.05*sr)]=0
mus/=np.abs(mus).max(); fx/=np.abs(fx).max()
def level(z,ref,pw,mx):   # slow leveller: lifts the quiet scenes, keeps the shape
    k=int(1.5*sr); c=np.cumsum(np.r_[0,(z**2).mean(1)]); i=np.arange(N); a_=np.maximum(0,i-k//2); b_=np.minimum(N,i+k//2); r=np.sqrt((c[b_]-c[a_])/(b_-a_))+1e-5; return z*np.minimum(mx,(ref/r)**pw)[:,None]
mus=level(mus,.16,.75,7); fx=level(fx,.10,.35,2.6)
duck=np.ones(N); vo=np.zeros(N)
if os.path.exists('voice.wav'):
    vo=w.read('voice.wav')[1].astype(float)/32768; vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]; e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same'); duck=1-.62*np.clip(e*14,0,1)
o=mus*.62*duck[:,None]+fx*.62*(.5+.5*duck)[:,None]+vo[:,None]*.95; fo=int(.9*sr); o[-fo:]*=np.linspace(1,0,fo)[:,None]; o=np.tanh(o*1.15)*.84; w.write('mix.wav',sr,(o*32767).astype(np.int16))
db=lambda i:round(20*np.log10(np.sqrt(np.mean(o[int(at(i)*sr):int(end(i)*sr)]**2))+1e-9),1); print(' '.join(f'{i}:{db(i):.0f}' for i in S)); print('peak',np.abs(o).max().round(2))
