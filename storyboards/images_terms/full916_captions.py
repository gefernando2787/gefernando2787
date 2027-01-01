# captions for the whole episode in 9:16: the 16:9 timing with the 9:16 type sizes. run inside video_<name>
s=open('captions.py').read(); n=s
for a,b in(("('169', '916')","('916',)"),("f'timeline_{ar}.json'","'timeline_169.json'"),("f'captions_{ar}.ass'","'captions_916_full.ass'")):
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
exec(s)
