# round-crop preview, large and at phone sizes
from PIL import Image, ImageDraw
import os; H=os.path.dirname(os.path.abspath(__file__)); im=Image.new('RGB',(1560,680),'white')
def rnd(a,n): m=Image.new('L',(n*4,n*4),0); ImageDraw.Draw(m).ellipse((0,0,n*4-1,n*4-1),fill=255); return a.resize((n,n),Image.LANCZOS),m.resize((n,n))
for i,v in enumerate(['clapper','play','duo']):
    a=Image.open(f'{H}/kp-studio_{v}.png').convert('RGB'); x=20+i*520
    for n,dx,dy in ((480,0,20),(110,60,530),(56,220,557),(32,320,569)): b,m=rnd(a,n); im.paste(b,(x+dx,dy),m)
im.save(H+'/preview.jpg',quality=92)
