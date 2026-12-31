# contact sheet of the stills made by cut.py: sheet.py <still dir> <cell w> <cell h> <cols> <out.jpg>
import glob, json, sys
from PIL import Image, ImageDraw
d, w, h, c, o = sys.argv[1], *map(int, sys.argv[2:5]), sys.argv[5]; E = json.load(open('edit.json'))['clips']; F = sorted(glob.glob(d + '/*.png')); im = Image.new('RGB', (c * w, -(-len(F) // c) * h)); D = ImageDraw.Draw(im)
for f in F: i = int(f[-7:-4]); im.paste(Image.open(f).convert('RGB').resize((w - 3, h - 3)), (i % c * w, i // c * h)); D.text((i % c * w + 4, i // c * h + 3), f"{E[i]['id']} {E[i]['t']:.0f}", fill='yellow')
im.save(o, quality=88)
