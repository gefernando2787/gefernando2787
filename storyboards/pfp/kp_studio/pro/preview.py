from PIL import Image, ImageDraw
import os; H=os.path.dirname(os.path.abspath(__file__)); im=Image.new('RGB',(1560,680),'#e9ecf1')
def rnd(a,n): m=Image.new('L',(n*4,n*4),0); ImageDraw.Draw(m).ellipse((0,0,n*4-1,n*4-1),fill=255); return a.resize((n,n),Image.LANCZOS),m.resize((n,n))
for i,v in enumerate(['emblem','monogram','shell']):
    x=20+i*520
    for bg,n,dx,dy in (('dark',480,0,20),('dark',110,30,535),('dark',56,170,562),('dark',32,256,574),('light',110,330,535)): b,m=rnd(Image.open(f'{H}/kp-studio_{v}_{bg}.png').convert('RGB'),n); im.paste(b,(x+dx,dy),m)
im.save(H+'/preview.jpg',quality=93)
