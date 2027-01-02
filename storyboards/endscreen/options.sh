#!/bin/bash
# contact sheet of end screen options. usage: options.sh <out.jpg> <option>...
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); O=$1; shift
for a in 169 916; do (for o in "$@"; do node render_simple.js $a $o 4.2; done) & done; wait
python3 - $O "$@" <<'P'
import sys
from PIL import Image,ImageDraw,ImageFont
L=sys.argv[2:]; im=Image.new('RGB',(1180,len(L)*480+10),'#888'); f=ImageFont.truetype('../video_lola/fonts/BebasNeue-Regular.ttf',44)
for i,o in enumerate(L):
    y=10+i*480; im.paste(Image.open(f'still_{o}_169_4.2.png').convert('RGB').resize((836,470)),(70,y)); im.paste(Image.open(f'still_{o}_916_4.2.png').convert('RGB').resize((264,470)),(912,y)); ImageDraw.Draw(im).text((22,y+200),o,font=f,fill='white')
im.save(sys.argv[1],quality=92)
P
rm -f still_[0-9]_*_4.2.png
