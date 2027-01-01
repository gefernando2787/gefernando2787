# Quiet 8 s ending for the simple end screen: one low held chord and four soft piano-like notes, no clicks. usage: simple_audio.py <out.wav>
import numpy as np,sys,scipy.io.wavfile as wf
sr=48000; n=8*sr; t=np.arange(n)/sr; L=np.zeros(n); R=np.zeros(n)
f=lambda m: 440*2**((m-69)/12)
env=np.clip(t/1.2,0,1)**2*np.clip((7.8-t)/3.2,0,1)**1.5
for i,m in enumerate((38,45,50,53,57)):
    for d,ch in((-.0012,L),(.0012,R)): ch+=env*.05*sum(np.sin(2*np.pi*f(m)*(1+d)*k*t+i*k)/k**2.2 for k in(1,2,3))
for a,m,v in((.35,74,.15),(1.0,69,.12),(1.7,77,.13),(2.7,74,.11)):
    u=np.clip(t-a,0,None); e=np.where(t>=a,(1-np.exp(-u*220))*np.exp(-u*1.25),0); s=v*e*sum(np.sin(2*np.pi*f(m)*k*u)*np.exp(-u*k*.9)/k**1.7 for k in range(1,6)); L+=s*.95; R+=s*.8
x=np.stack([L,R],1)*np.clip((7.95-t)/.4,0,1)[:,None]; x*=.28/np.abs(x).max(); wf.write(sys.argv[1],sr,(x*32767).astype(np.int16))
