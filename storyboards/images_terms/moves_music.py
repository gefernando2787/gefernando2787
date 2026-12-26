# Original 10 s cue for the movement sample: felt piano, soft pad, light steps and cloth. python moves_music.py out.wav
import numpy as np, sys, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
sr=48000; N=sr*10; rng=np.random.default_rng(4); o=np.zeros((N,2)); f=lambda m:440*2**((m-69)/12)
def add(t,x,g,p=0):
    i=int(t*sr); n=min(len(x),N-i)
    if n>0: o[i:i+n]+=(x[:n]*g)[:,None]*[np.cos((p+1)*np.pi/4)*1.41,np.sin((p+1)*np.pi/4)*1.41]
def pno(m,d=3.):
    t=np.arange(int(d*sr))/sr; return sum(np.sin(2*np.pi*f(m)*k*(1+.0004*k*k)*t)*np.exp(-t*(1.1+.9*k))/k**1.7 for k in range(1,7))*np.minimum(1,t/.006)
def pad(m,d):
    t=np.arange(int(d*sr))/sr; e=np.sin(np.pi*np.clip(t/d,0,1))**.7; return sum(np.sin(2*np.pi*f(m)*c*t+q) for c,q in((1,0),(1.003,1),(.997,2),(2,.5)))*e/4
def noise(d,lo,hi,dec):
    n=int(d*sr); return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(n))*np.exp(-np.arange(n)/sr*dec)*np.minimum(1,np.arange(n)/(.004*sr))
for t,ch,ml in((0,(45,52,60,64),((0,76),(.98,71),(1.5,72))),(1.95,(41,53,57,60),((0,72),(.5,76),(1.05,77),(1.55,79))),(4.05,(48,52,55,64),((.1,76),(1.0,74),(1.6,67))),(6.1,(40,52,56,59),((.1,71),(.85,68))),(8.05,(41,48,57,64),((0,69),(.4,72),(.82,81),(1.3,79)))):
    for m in ch: add(max(0,t-.15),pad(m,2.7),.05,(m%5-2)*.2)
    add(t+.02,pno(ch[0]-0),.13)
    for dt,m in ml: add(t+dt,pno(m),.12,.15)
for t in(.3,.76,1.1): add(t,noise(.12,300,2600,45),.09,.4)
for i in range(6): add(2.05+i*.36,noise(.1,180,1500,50),.06,-.1); add(2.2+i*.31,noise(.08,500,2800,60),.035,.2)
add(4.95,noise(.4,700,3500,11),.02); add(7.25,noise(.35,80,500,14),.22); add(7.1,noise(.5,900,4000,9),.03)
for i in range(4): add(8.1+i*.23,noise(.08,250,2200,55),.08,-.4+i*.1)
add(8.86,noise(.3,120,900,16),.16)
rn=sosfilt(butter(2,[900,7000],'band',fs=sr,output='sos'),rng.standard_normal(int(4.1*sr))); n=len(rn); rn*=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.25*sr)); add(3.98,rn,.012)   # rain, kitchen and chapel
for i in range(14): add(6.45+1.55*(i/14)**.8,np.sin(2*np.pi*(1500+i*45)*np.arange(1400)/sr)*np.exp(-np.arange(1400)/260),.022,.45)   # the price climbing
r=np.zeros_like(o)
for d,g in((.031,.3),(.047,.26),(.071,.22),(.113,.17),(.173,.12),(.257,.08)): k=int(d*sr); r[k:]+=o[:-k,::-1]*g
o+=r; o*=np.minimum(1,np.arange(N)[::-1]/(.45*sr))[:,None]; o=np.tanh(o/np.abs(o).max()*1.1)*.72; w.write(sys.argv[1],sr,(o*32767).astype(np.int16))
