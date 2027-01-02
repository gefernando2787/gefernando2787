# THE LAST TO KNOW trailer: original score + sound effects, placed from timeline.json so it re-times itself. No voices yet (voice.wav is optional and ducks the music).
# One low hum runs under everything Elias believes; it stops dead when the last door opens. Theme: D A Bb A | F E D, never finished until the title.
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
def strs(m,d,a=.06):   # short bowed string
    t=T(d); return sum(np.sin(2*np.pi*f(m)*k*t*(1+.0008*s)+s)/k for k in range(1,9) for s in(-1,1))*np.minimum(1,np.minimum(t/.012,t[::-1]/(d*.5)))*.35
def brass(m,d): t=T(d); e=np.minimum(1,t/.09)*np.minimum(1,t[::-1]/.25); return sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-.32*k*(1.3-.5*e))/k**.5 for k in range(1,10))*e*.6
def choir(m,d): t=T(d); v=1+.004*np.sin(2*np.pi*5*t); e=np.minimum(1,np.minimum(t/.35,t[::-1]/.5)); return sum(np.sin(2*np.pi*f(m)*k*np.cumsum(v)/sr*c)*a for k,a in((1,1),(2,.5),(3,.35),(4,.12)) for c in(1,1.005,.994))*e*.22
def taiko(p=1): t=T(.9); return np.sin(2*np.pi*(70*p*t+7*(1-np.exp(-t*18))))*np.exp(-t*5.5)+.4*hit(.9,150,1800,26)[:len(t)]
def thunder(d=3): n=noise(d,30,500); t=T(d)[:len(n)]; return n*np.exp(-t*1.3)*(1+.6*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*1.7*t))*np.minimum(1,t/.02)*3
def whoosh(d=.5): n=noise(d,300,4500); t=T(d)[:len(n)]; return n*np.sin(np.pi*t/d)**2
def crunch(): return hit(.6,120,3000,9)*1.4+boom(.6,75)
def roar(d):
    t=T(d); w=np.cumsum(58+16*np.sin(2*np.pi*.6*t)+8*np.sin(2*np.pi*11*t))/sr; x=np.tanh(2.6*(np.sin(2*np.pi*w)+.7*np.sin(2*np.pi*w*1.51)+.5*np.sin(2*np.pi*w*2.02))+1.2*noise(d,120,1600)[:len(t)]); return x*np.minimum(1,np.minimum(t/.12,t[::-1]/(d*.4)))
def tick(t0,g=.3): add(fx,t0,hit(.04,1800,7500,110),g); add(fx,t0,np.sin(2*np.pi*1650*T(.05))*np.exp(-T(.05)*90),g*.25)
def braam(t0,d=2.6,g=.5):
    for m in(26,38,45,50): add(mus,t0,np.tanh(brass(m,d)*2.2),g*.24)
    add(fx,t0,boom(3,46),g)
hs=0; he=at('wh')                                   # the hum
t=T(he-hs); h=(np.sin(2*np.pi*60*t)+.5*np.sin(2*np.pi*120*t)+.16*np.sin(2*np.pi*180*t))*(1+.15*np.sin(2*np.pi*.23*t)); h*=np.minimum(1,t/3); add(fx,hs,h,.020)
# HOOK: opening eyes, the glass
add(mus,0,pad(38,at('c1'),.12),.13); add(mus,at('t1b'),pad(45,at('c1')-at('t1b'),.2),.06)
for o in(.5,1.4,2.3,3.2,4.0): heart(at('t1a',o),.32)
for i,(o,m) in enumerate(((.4,74),(2.2,81),(4.2,82))): add(mus,at('t1b',o),pno(m,4),.10,.2)
for o in(.4,1.0): tick(at('t1f',o),.18)
for i in range(6): tick(at('t1g',.2+i*.42),.18+.04*i)
add(fx,at('t1g'),rise(S['t1g']['dur']),.09); add(fx,at('t1h',.02),hit(.35,500,5000,16),.42); add(fx,at('t1h',.28),hit(.22,700,5200,24),.24); add(fx,at('t1h',.5),hit(.16,800,5200,30),.14); add(fx,at('t1h',.03),bed(.9,1800,8000,.1)*np.exp(-T(.9)[:int(.9*sr)]*4),.10)
add(fx,at('t1h',.02),boom(2.2,50),.42); add(mus,at('t1i',.2),pno(50,5),.13)
for o,m in((.3,74),(1.1,77),(1.9,81)): add(mus,at('t1j',o),box(m,3),.07,-.2)
TH=[(0,62),(1,69),(2,70),(2.5,69),(3,65),(3.5,64)]
for o,m in TH: add(mus,at('t1k',.3+o*.95),pno(m,4),.12); add(mus,at('t1k',.3+o*.95),strs(m-12,1.1),.03)
add(fx,at('c1')-1.2,rise(1.2),.16)
# THE TEAM: a proud little march
braam(at('c1'),2.1,.62); a0=at('t2d'); a1=at('t2q'); b=.6; k=0; CH=[(38,(62,65,69)),(34,(62,65,70)),(41,(60,65,69)),(36,(60,64,67))]
while a0+k*b/2<a1-.05:
    tt=a0+k*b/2; ro,ch=CH[(k//8)%4]; u=min(1,k/40)
    add(mus,tt,strs(ch[k%3],.26),.075+.03*u,(-.4,.4)[k%2])
    if k%4==0: add(mus,tt,taiko(),.20+.12*u); add(mus,tt,plk(ro,1.1),.2)
    if k%4==3: add(mus,tt,taiko(1.5),.09+.08*u)
    if k%8==0: [add(mus,tt,pad(m,b*4+.5,.15),.05) for m in ch]; add(mus,tt,pad(ro,b*4+.4,.15),.09)
    if u>.35 and k%2==0: add(mus,tt,hit(.09,3000,9000,50),.04)
    k+=1
for rep in(1,3):
    for o,m in TH:
        tt=a0+rep*b*8+o*b*1.6
        if tt<a1-.8: add(mus,tt,brass(m,b*1.7),.12)
for i in('t2d','t2f','t2h','t2i'): add(fx,at(i)-.12,whoosh(.35),.07)
for o in(0,.09): add(fx,at('t2p2',.35+o),hit(.12,900,5000,40),.16)
# THE EMPTY CHAIR
c=int((at('t2q',.42))*sr); mus[c:]=0; add(fx,at('t2q',.42),boom(2.4,44),.6); add(mus,at('t2r'),pad(38,end('t2s')-at('t2r'),.3),.12); [add(mus,at('t2r',.3+o),box(m-12,3.4),.10,.2) for o,m in((0,86),(.8,81),(1.6,82),(2.9,81))]
add(fx,at('c2')-1,rise(1),.16)
# THE ERASER
braam(at('c2'),2.6,.75); e0=at('t3a'); e1=at('c3'); i=0
while e0+i*.5<e1-.1:
    u=(i*.5)/(e1-e0); add(mus,e0+i*.5,strs((38,38,41,37)[(i//4)%4],.3),.13+.07*u); tick(e0+i*.5,.12+.1*u)
    if i%4==0: add(mus,e0+i*.5,taiko(.8),.18+.16*u)
    i+=1
for m,o in((50,0),(57,.3),(61,.6)): add(mus,e0+(e1-e0)*o,pad(m,(e1-e0)*(1-o)),.07)
add(fx,at('t3b',.6),bed(.5,1500,6000,.08),.12); add(fx,at('t3b',1.1),boom(1.5),.4); add(fx,at('t4p'),pno(32,4),.22); add(fx,at('t4t',.25),whoosh(1.2),.20); add(fx,at('t4t',.35),boom(3,40),.65)
glitch(at('t3j'),.4,.11); glitch(at('t3j',2.6),.7,.10); add(fx,at('t3j'),bed(3.4,900,8000,.3),.07); add(fx,at('t3j'),rise(3.3),.24); add(mus,at('t3j',.6),box(93,2.4),.07); add(mus,at('t3j',1.4),box(88,2.4),.07); add(fx,at('t3k'),boom(2.6,42),.6)
add(fx,at('c3')-1,rise(1),.14)
# WHO KNOWS?
braam(at('c3'),2.2,.55); w0=at('t4a2'); w1=at('t4X2'); add(mus,w0,pad(37,w1-w0,.1),.15); add(mus,w0,pad(44,w1-w0,.3),.06)
for o in(.25,.8,1.3): add(fx,at('t4a2',o),hit(.12,150,1500,34),.16)
for i in range(int((w1-w0)/.95)): heart(w0+1.6+i*.95,.24+.02*i)
for o,m in((.5,73),(2.2,68),(4.0,74),(5.2,73)): add(mus,at('t4d',o),pno(m,4),.11,.15)
for o in(.05,.55,1.15,1.75): add(fx,at('t4f',o),bed(.32,2200,7000,.06),.045)
add(fx,at('t4h',.15),crunch(),.55); add(mus,at('t4k',.4),strs(50,3.6),.04); [add(mus,at('t4k',.4+o),pno(m,4),.11) for o,m in((0,65),(1.3,64),(2.6,62))]
# THE BATTLE
b0=at('t4X2'); b1=at('bk'); add(fx,b0,bed(b1-b0,700,6000,1),.03); add(fx,b0+.05,thunder(3),.5); d=at('t4X3')-b0; add(fx,at('t4X3')-1.4,rise(1.4),.2); add(fx,at('t4X3'),thunder(3.4),.7); add(fx,at('t4X3'),boom(3,42),.8); add(fx,at('t4X3',.2),roar(1.6),.10)
[add(mus,at('t4X3',.1),choir(m,S['t4X3']['dur']+S['t4X4']['dur']),.16) for m in(50,57,62,65,69)]; braam(at('t4X4'),2.8,.5)
m0=at('t4X5'); q=at('t4X10'); q2=at('t4X11'); z1=at('t4X17'); z2=at('t4X18')
def drive(a,z,g0,g1,st=.21,shift=0):
    i=0; SQ=(50,50,57,50,58,57,50,53)
    while a+i*st<z-.02:
        u=i*st/(z-a); g=g0+(g1-g0)*u; ro=(0,0,-4,-2)[(i//16)%4]+shift; tt=a+i*st
        add(mus,tt,strs(SQ[i%8]+ro,.19),.17*g,(-.35,.35)[i%2]); add(mus,tt,strs(SQ[i%8]+ro+12,.17),.08*g,(.35,-.35)[i%2])
        if i%8 in(0,3,6): add(mus,tt,taiko(),.62*g)
        if i%8 in(4,): add(mus,tt,taiko(1.4),.5*g); add(mus,tt,hit(.25,800,6000,16),.14*g)
        if i%2: add(mus,tt,hit(.07,3500,10000,60),.06*g)
        if i%16==0: [add(mus,tt,brass(m+ro,st*15),.10*g) for m in(38,50,57,62)]; [add(mus,tt,choir(m+ro,st*16),.075*g) for m in(62,65,69)]
        i+=1
drive(m0,q,.8,1); 
for o,m in TH: add(mus,m0+1.7+o*.84,brass(m+12,.95),.15)
# hits on the cuts
for i in('t4X5','t4X6','t4X7','t4X8'): add(fx,at(i)-.1,whoosh(.35),.13)
for o in(.3,1.0,1.7): add(fx,at('t4X5',o),whoosh(.7)*np.sin(2*np.pi*9*T(.7)[:int(.7*sr)]),.14,(-.6,.6)[int(o)%2])
[add(fx,at('t4X6',o-.2),whoosh(.3),.2) for o in(.25,1.38)]; [add(fx,at('t4X6',o),crunch(),.9) for o in(.25,1.38)]; [add(fx,at('t4X7',o),crunch(),.8) for o in(.12,.95,1.75)]; add(fx,at('t4X7',.12),np.sin(2*np.pi*740*T(1.4))*np.exp(-T(1.4)*4),.07); add(fx,at('t4X7',.4),roar(1.8),.13)
[add(fx,at('t4X8',.1+j*.09),box(m,2.4),.10,j/5-.5) for j,m in enumerate((74,77,81,86,89,93))]; add(fx,at('t4X9'),boom(2.4,60),.7); add(fx,at('t4X9',.05),whoosh(1.2),.24); [add(fx,at('t4X9',.05+j*.06),box(m,2),.09,j/4-.7) for j,m in enumerate((86,89,93,98,101,105))]
# silence, then two lights
c0=int((q)*sr); mus[c0:]=0; add(mus,q,pad(26,q2-q,.3),.2); add(mus,q,pad(49,q2-q,.6),.05); [heart(q+.2+j*.8,.4+.08*j) for j in range(5)]
add(fx,at('t4X10',-.0)+.0,hit(.3,900,6000,20),.2); add(fx,at('t4X10',.05),boom(2.2,40),.5); add(fx,q2-1.3,rise(1.3),.24)
braam(q2,3,.95); add(fx,q2+.35,roar(2.5),.36); [add(mus,q2,choir(m,2.9),.16) for m in(50,56,61,62)]
drive(at('t4X12'),z1,1,1.15,.18,1)
add(fx,at('t4X12'),np.sin(2*np.pi*(900*T(.9)+500*T(.9)**2))*np.exp(-T(.9)*3),.08); add(fx,at('t4X13',.1),whoosh(.5),.3); add(fx,at('t4X13',.6),crunch(),1); add(fx,at('t4X13',.62),thunder(1.6),.5); add(fx,at('t4X14'),roar(1.4),.2); [add(fx,at('t4X16',j*.2),hit(.08,300,2500,40),.12) for j in range(8)]; add(fx,at('t4X16'),whoosh(1.5),.16)
c0=int(z1*sr); mus[c0:]=0; t=T(z2-z1); add(fx,z1,np.sin(2*np.pi*3400*t)*np.minimum(1,t/.3)*np.exp(-t*.5),.02); add(mus,z1,pad(38,z2-z1,.2),.14); [heart(z1+.1+j*.72,.5) for j in range(4)]
drive(z2,at('t4X19'),1.05,1.25,.18); [add(mus,z2,brass(m,3.4),.12) for m in(50,57,62,66,69)]
s=at('t4X19'); d=b1-s; [add(mus,s,choir(m,d+.1),.2) for m in(50,57,62,66,69,74)]; add(mus,s,pad(38,d,.05),.2); add(fx,s,boom(3,48),.9); [add(mus,s+j*.6,taiko(.8),.6) for j in range(4)]; add(fx,s+.2,roar(d-.2),.24); add(fx,s,rise(d),.4)
c0=int(b1*sr)
for z in(mus,fx): z[c0:]=0
# after the cut: only the hum, slippers, a lamp
t=T(he-b1); add(fx,b1,(np.sin(2*np.pi*60*t)+.5*np.sin(2*np.pi*120*t))*np.minimum(1,t/.8),.026)
[add(fx,at('t6b2',o),hit(.12,150,1500,34),.13) for o in(.2,.65,1.1,1.5)]; add(fx,at('t6o',.03),hit(.06,1500,7000,70),.24); add(mus,at('t6o',.1),pno(38,4),.18); add(mus,at('t6o',.1),pad(37,2.4,.2),.10)
dd=S['t7d']['dur']; add(fx,at('t7d'),bed(.8,120,900,.2),.16); add(fx,at('t7d'),rise(dd),.30); [add(mus,at('t7d',.3+j*.3),choir(m,dd-.3-j*.3),.13) for j,m in enumerate((50,57,62,69,74))]
c0=int(he*sr)
for z in(mus,fx): z[c0:]=0                          # the hum is gone
g0=at('title'); add(fx,g0,boom(4.5,44),1); braam(g0,3.6,.7); [add(mus,g0+.1,choir(m,3.8),.13) for m in(50,57,62,65)]
for o,m in TH[:5]: add(mus,g0+.5+o*.85,pno(m+12,4),.13)
r0=at('t6P1'); c0=int(r0*sr); mus[c0:]*=.35; x=0
while r0+x<at('last',1.55): tick(r0+x,.42); x+=.5
t=T(at('last')-r0); add(fx,r0,np.sin(2*np.pi*60*t)*np.minimum(1,t/1.5),.03); add(mus,at('t6P2',.3),pno(44,3),.16); add(mus,at('t6P3',.4),pno(43,3),.18)
add(fx,at('last',1.6),boom(2.2,40),.7); add(mus,at('soon',.2),pad(38,2.8,.25),.13); [add(mus,at('soon',.3+o*.7),box(m+12,2.6),.09) for o,m in TH[:3]]
def room(o,w):
    r=np.zeros_like(o)
    for d,g in((.031,.3),(.047,.27),(.071,.23),(.113,.18),(.173,.14),(.257,.10),(.371,.06)): k=int(d*sr); r[k:]+=o[:-k,::-1]*g
    return o+w*r

mus=room(mus,.9); fx=room(fx,.4)
for a_,b_ in((b1,b1+.35),(he,g0)): i,j=int(a_*sr),int(b_*sr); mus[i:j]=0; fx[i:j]*=.12   # dead stops stay dry
mus/=np.abs(mus).max(); fx/=np.abs(fx).max()
def level(z,ref,pw,mx):   # slow leveller: lifts the quiet scenes, keeps the shape
    k=int(1.5*sr); c=np.cumsum(np.r_[0,(z**2).mean(1)]); i=np.arange(N); a_=np.maximum(0,i-k//2); b_=np.minimum(N,i+k//2); r=np.sqrt((c[b_]-c[a_])/(b_-a_))+1e-5; return z*np.minimum(mx,(ref/r)**pw)[:,None]
mus=level(mus,.15,.6,5); fx=level(fx,.10,.3,2.4)
duck=np.ones(N); vo=np.zeros(N)
if os.path.exists('voice.wav'):
    vo=w.read('voice.wav')[1].astype(float)/32768; vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]; e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same'); duck=1-.62*np.clip(e*14,0,1)
o=mus*.72*duck[:,None]+fx*.66*(.5+.5*duck)[:,None]+vo[:,None]*.95; fo=int(.9*sr); o[-fo:]*=np.linspace(1,0,fo)[:,None]; o=np.tanh(o*1.9)*.86; w.write('mix.wav',sr,(o*32767).astype(np.int16))
db=lambda i:round(20*np.log10(np.sqrt(np.mean(o[int(at(i)*sr):int(end(i)*sr)]**2))+1e-9),1); print(' '.join(f'{i}:{db(i):.0f}' for i in S)); print('peak',np.abs(o).max().round(2),'nan',np.isnan(o).any())
