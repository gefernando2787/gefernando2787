# how YouTube shows the one banner on TV, computer and phone
from PIL import Image, ImageDraw, ImageFont
import os; H=os.path.dirname(os.path.abspath(__file__)); y=Image.open(H+'/kp-studio_youtube-banner.png').convert('RGB'); ic=Image.open(H+'/kp-studio_icon_dark.png').convert('RGB')
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
im=Image.new('RGB',(1800,1180),'#e9ecf1'); d=ImageDraw.Draw(im)
def rnd(a,w,h,r): a=a.resize((w,h),Image.LANCZOS); m=Image.new('L',(w*2,h*2),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w*2-1,h*2-1),r*2,fill=255); return a,m.resize((w,h))
def put(a,x,yy,w,h,r): p,m=rnd(a,w,h,r); im.paste(p,(x,yy),m)
def lab(t,x,yy): d.text((x,yy),t,font=F(24),fill='#0d1626')
lab('TV',40,20); d.rounded_rectangle((40,60,1140,684),14,fill='#111'); put(y,52,72,1076,600,4); d.rectangle((520,684,660,700),fill='#222')
lab('COMPUTER',40,735); d.rounded_rectangle((40,775,1140,1150),14,fill='#fff'); put(y.crop((0,508,2560,932)),60,795,1060,176,14); put(ic,60,995,130,130,65); d.text((215,1025),'KP Studio',font=F(34),fill='#111')
lab('CELLPHONE',1260,20); d.rounded_rectangle((1260,60,1700,960),48,fill='#111'); d.rounded_rectangle((1274,74,1686,946),36,fill='#fff'); put(y.crop((507,508,2053,931)),1288,130,384,105,12); put(ic,1288,258,90,90,45); d.text((1395,285),'KP Studio',font=F(26),fill='#111')
for k in range(3): d.rounded_rectangle((1288,385+k*180,1672,540+k*180),12,fill='#e4e7ec')
im.save(H+'/youtube-banner_preview.jpg',quality=92)
