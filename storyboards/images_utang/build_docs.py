# -*- coding: utf-8 -*-
"""Builds utang-na-loob.md and images_utang/storyboard.html from one shot list.
Usage: python3 build_docs.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SB = os.path.dirname(HERE)
FPS = 30

def tc(s):
    m, r = divmod(s, 60)
    return f"{int(m)}:{r:04.1f}"

def fr(s):
    return int(round(s * FPS)) + 1

SEQ = {1: "HOOK: ANG SIGAWAN", 2: "ANG PANGANAY", 3: "SI MIGUEL", 4: "ANG AWAY", 5: "ANG NOTEBOOK", 6: "ANG TOTOO", 7: "ANG PAGBANGON"}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0.0, 2.0, 'Nagsisigawan sa kusina, nakaturo si Rica', cam='Medium · dutch angle', light='—', act='Nagsisigawan sa kusina, nakaturo si Rica', props='Kusina', fx='—', vo='"Ma, hindi ako ATM!"', music='—', trans='**Cut**', frames=[(0.0, 'Simula')], fb=False),
 D('1b', 1, 2.0, 5.0, 'OTS · Si Mama, sumisigaw at umiiyak', cam='Over-the-shoulder · Close-up · dutch angle', light='—', act='OTS · Si Mama, sumisigaw at umiiyak', props='Kusina', fx='—', vo='"Wala kang utang na loob! Pinag-aral kita!"', music='—', trans='**Cut**', frames=[(2.0, 'Simula')], fb=False),
 D('1c', 1, 5.0, 9.7, 'Si Rica, tulala habang tumutulo ang luha', cam='Extreme close-up', light='—', act='Si Rica, tulala habang tumutulo ang luha', props='Kusina', fx='—', vo='"Iyan ang huling sigawan namin ni Mama… bago ko nalaman ang totoo."', music='—', trans='**Cut**', frames=[(5.0, 'Simula')], fb=False),
 D('2a', 2, 9.7, 12.1, 'Si Rica sa ward, naka-uniporme ng nurse', cam='Medium', light='—', act='Si Rica sa ward, naka-uniporme ng nurse', props='Ward ng ospital', fx='—', vo='"Ako si Rica. Nurse. Panganay."', music='—', trans='**Cut**', frames=[(9.7, 'Simula')], fb=False),
 D('2b', 2, 12.1, 18.7, 'ALAALA: Si Mama naglalaba, si Papa sa tricycle, batang Rica may baon', cam='Medium', light='—', act='ALAALA: Si Mama naglalaba, si Papa sa tricycle, batang Rica may baon', props='Bakuran at gate', fx='—', vo='"Lumaki kaming kapos. Labandera si Mama, tricycle driver si Papa. Pero kahit kailan, hindi ako nawalan ng baon."', music='—', trans='**Cut**', frames=[(12.1, 'Simula')], fb=True),
 D('2c', 2, 18.7, 25.3, 'Pinning: si Mama nagpi-pin ng badge, umiiyak sa tuwa', cam='Wide', light='—', act='Pinning: si Mama nagpi-pin ng badge, umiiyak sa tuwa', props='Pinning sa campus', fx='—', vo='"Noong pumasa ako sa board exam, si Mama ang pinakamalakas umiyak. Siya pa ang nag-pin ng badge ko."', music='—', trans='**Cut**', frames=[(18.7, 'Simula')], fb=False),
 D('2d', 2, 25.3, 30.9, 'Insert: payslip ₱18,000, kalahati kay Mama', cam='Insert, dahan-dahang push-in', light='—', act='Insert: payslip ₱18,000, kalahati kay Mama', props='Insert', fx='—', vo='"Unang sweldo ko, labing-walong libo. Iniabot ko kay Mama ang kalahati. Masaya pa ako noon."', music='—', trans='**Cut**', frames=[(25.3, 'Simula')], fb=False),
 D('2e', 2, 30.9, 33.3, 'Iniabot ni Rica ang sobre, yakap ni Mama', cam='Wide', light='—', act='Iniabot ni Rica ang sobre, yakap ni Mama', props='Kusina', fx='—', vo='"Salamat, anak. Malaking tulong \'to."', music='—', trans='**Cut**', frames=[(30.9, 'Simula')], fb=False),
 D('2f', 2, 33.3, 37.0, 'OTS · Si Rica, nakatitig sa phone', cam='Over-the-shoulder · Extreme close-up', light='—', act='OTS · Si Rica, nakatitig sa phone', props='Kusina', fx='—', vo='"Pero tuwing kinsenas at katapusan, iisa ang message niya."', music='—', trans='**Cut**', frames=[(33.3, 'Simula')], fb=False),
 D('2g', 2, 37.0, 39.0, 'Phone: "Anak, padala 🙏" paulit-ulit', cam='Phone insert, bahagyang push-in', light='—', act='Phone: "Anak, padala 🙏" paulit-ulit', props='Phone', fx='—', vo='"Anak, padala."', music='—', trans='**Cut**', frames=[(37.0, 'Simula')], fb=False),
 D('2h', 2, 39.0, 42.0, 'Locker room: tawag ni Mama, pagod si Rica', cam='Close-up', light='—', act='Locker room: tawag ni Mama, pagod si Rica', props='Locker room', fx='—', vo='"Kapag kulang, tatawag siya. Kapag late, magtatampo."', music='—', trans='**Cut**', frames=[(39.0, 'Simula')], fb=False),
 D('2i', 2, 42.0, 44.4, 'Barkada aalis, naiwan si Rica', cam='Wide', light='—', act='Barkada aalis, naiwan si Rica', props='Locker room', fx='—', vo='"Hindi ako makasama sa barkada."', music='—', trans='**Cut**', frames=[(42.0, 'Simula')], fb=False),
 D('2j', 2, 44.4, 49.7, 'Insert: butas na sapatos sa duty', cam='Insert, dahan-dahang push-in', light='—', act='Insert: butas na sapatos sa duty', props='Insert', fx='—', vo='"Hindi ako makabili ng bagong sapatos, kahit butas na ang suot ko sa duty."', music='—', trans='**Cut**', frames=[(44.4, 'Simula')], fb=False),
 D('2k', 2, 49.7, 53.4, 'Kwarto 11:20 PM: alkansya, wala pang ₱3,000', cam='Medium', light='—', act='Kwarto 11:20 PM: alkansya, wala pang ₱3,000', props='Kwarto ni Rica', fx='—', vo='"At ang ipon ko… hindi umaabot ng tatlong libo."', music='—', trans='**Cut**', frames=[(49.7, 'Simula')], fb=False),
 D('2l', 2, 53.4, 60.3, 'Nagbibilang ng barya, kasama nagpaplano ng abroad', cam='Medium', light='—', act='Nagbibilang ng barya, kasama nagpaplano ng abroad', props='Locker room', fx='—', vo='"Minsan, sa locker room, nagbibilang ako ng barya para sa pamasahe. Habang ang mga kasama ko, nagpaplano ng abroad."', music='—', trans='**Cut**', frames=[(53.4, 'Simula')], fb=False),
 D('3a', 3, 60.3, 63.3, 'Kapihan: sina Rica at Miguel, masaya', cam='Medium', light='—', act='Kapihan: sina Rica at Miguel, masaya', props='Kapihan', fx='—', vo='"Tapos dumating si Miguel. Limang taon kami."', music='—', trans='**Cut**', frames=[(60.3, 'Simula')], fb=False),
 D('3b', 3, 63.3, 66.0, 'Lumuhod si Miguel, may singsing', cam='Medium', light='—', act='Lumuhod si Miguel, may singsing', props='Kapihan', fx='—', vo='"Isang gabi sa kapihan, lumuhod siya."', music='—', trans='**Cut**', frames=[(63.3, 'Simula')], fb=False),
 D('3c', 3, 66.0, 68.4, 'CU · Si Miguel, kinakabahan', cam='Extreme close-up', light='—', act='CU · Si Miguel, kinakabahan', props='Kapihan', fx='—', vo='"Rica… pakakasalan mo ba ako?"', music='—', trans='**Cut**', frames=[(66.0, 'Simula')], fb=False),
 D('3d', 3, 68.4, 70.8, '"Oo!" — yakap, tawa at iyak', cam='Medium', light='—', act='"Oo!" — yakap, tawa at iyak', props='Kapihan', fx='—', vo='"Oo agad ang sagot ko."', music='—', trans='**Cut**', frames=[(68.4, 'Simula')], fb=False),
 D('3e', 3, 70.8, 77.7, 'Kwarto sa gabi: nag-iisip si Rica, hawak ang singsing', cam='Close-up', light='—', act='Kwarto sa gabi: nag-iisip si Rica, hawak ang singsing', props='Kwarto ni Rica', fx='—', vo='"Napag-usapan namin. Pagkatapos ng kasal, bubukod kami. Mag-iipon para sa sariling bahay. Kailangan ko na lang sabihin kay Mama."', music='—', trans='**Cut**', frames=[(70.8, 'Simula')], fb=False),
 D('4a', 4, 77.7, 80.1, 'Hapunan: magkakaharap sina Rica, Mama at Papa', cam='Wide', light='—', act='Hapunan: magkakaharap sina Rica, Mama at Papa', props='Kusina', fx='—', vo='"Nang gabing iyon, sinabi ko."', music='—', trans='**Cut**', frames=[(77.7, 'Simula')], fb=False),
 D('4b', 4, 80.1, 82.1, 'CU · Si Mama, malamig ang tingin', cam='Extreme close-up', light='—', act='CU · Si Mama, malamig ang tingin', props='Kusina', fx='—', vo='"Bubukod? Paano kami?"', music='—', trans='**Cut**', frames=[(80.1, 'Simula')], fb=False),
 D('4c', 4, 82.1, 85.8, 'OTS · Si Rica, maingat magsalita', cam='Over-the-shoulder · Close-up', light='—', act='OTS · Si Rica, maingat magsalita', props='Kusina', fx='—', vo='"Ma, tutulong pa rin ako. Pero hindi na kalahati."', music='—', trans='**Cut**', frames=[(82.1, 'Simula')], fb=False),
 D('4d', 4, 85.8, 90.1, 'Dutch · Tumayo si Mama, galit', cam='Close-up · dutch angle', light='—', act='Dutch · Tumayo si Mama, galit', props='Kusina', fx='—', vo='"Utang mo sa akin ang buhay mo! Ilang taon kitang pinag-aral!"', music='—', trans='**Cut**', frames=[(85.8, 'Simula')], fb=False),
 D('4e', 4, 90.1, 93.1, 'Low dutch · Sumigaw si Rica', cam='Medium · dutch angle', light='—', act='Low dutch · Sumigaw si Rica', props='Kusina', fx='—', vo='"Ma, hindi ako ATM! Anak mo ako!"', music='—', trans='**Cut**', frames=[(90.1, 'Simula')], fb=False),
 D('4f', 4, 93.1, 95.5, 'ECU · Si Mama, sumisigaw at umiiyak', cam='Extreme close-up · dutch angle', light='—', act='ECU · Si Mama, sumisigaw at umiiyak', props='Kusina', fx='—', vo='"Wala kang utang na loob!"', music='—', trans='**Cut**', frames=[(93.1, 'Simula')], fb=False),
 D('4g', 4, 95.5, 99.5, 'Insert: basag na plato sa sahig', cam='Insert, dahan-dahang push-in', light='—', act='Insert: basag na plato sa sahig', props='Insert', fx='—', vo='"Ibinagsak ni Mama ang plato. Ako, ibinagsak ko ang pinto."', music='—', trans='**Cut**', frames=[(95.5, 'Simula')], fb=False),
 D('4h', 4, 99.5, 104.8, 'Umalis si Rica, si Papa inuubo sa sala', cam='Wide', light='—', act='Umalis si Rica, si Papa inuubo sa sala', props='Kusina', fx='—', vo='"Narinig ko si Papa sa sala, inuubo, tinatawag ang pangalan ko. Hindi ako lumingon."', music='—', trans='**Cut**', frames=[(99.5, 'Simula')], fb=False),
 D('4i', 4, 104.8, 108.8, 'Dorm ng ospital: si Rica sa double deck', cam='Medium', light='—', act='Dorm ng ospital: si Rica sa double deck', props='Dorm ng ospital', fx='—', vo='"Kinabukasan, umalis ako. Doon muna ako sa dorm ng ospital."', music='—', trans='**Cut**', frames=[(104.8, 'Simula')], fb=False),
 D('4j', 4, 108.8, 112.5, 'Phone: 7 araw, walang message', cam='Phone insert, bahagyang push-in', light='—', act='Phone: 7 araw, walang message', props='Phone', fx='—', vo='"Isang linggo. Walang text si Mama. Wala ring "padala.""', music='—', trans='**Cut**', frames=[(108.8, 'Simula')], fb=False),
 D('4k', 4, 112.5, 116.8, 'CU · Si Rica sa dilim ng dorm', cam='Extreme close-up', light='—', act='CU · Si Rica sa dilim ng dorm', props='Dorm ng ospital', fx='—', vo='"Sabi ko sa sarili ko, tama ako. Pero bakit ang bigat?"', music='—', trans='**Cut**', frames=[(112.5, 'Simula')], fb=False),
 D('5a', 5, 116.8, 124.4, 'Pag-uwi: may mga kolektor sa gate', cam='Wide', light='—', act='Pag-uwi: may mga kolektor sa gate', props='Bakuran at gate', fx='—', vo='"Bumalik ako sa bahay para kunin ang birth certificate ko, para sa kasal. Sa gate, may dalawang taong hindi ko kilala."', music='—', trans='**Cut**', frames=[(116.8, 'Simula')], fb=False),
 D('5b', 5, 124.4, 129.4, 'Dutch · Sinisingil ng kolektor si Mama', cam='Medium', light='—', act='Dutch · Sinisingil ng kolektor si Mama', props='Bakuran at gate', fx='—', vo='"Aling Linda, kinsenas na. Nasaan ang hulog? Huwag mo na kaming pagtataguan, ha."', music='—', trans='**Cut**', frames=[(124.4, 'Simula')], fb=False),
 D('5c', 5, 129.4, 132.4, 'CU · Nanginginig si Mama, iniaabot ang sobre', cam='Extreme close-up', light='—', act='CU · Nanginginig si Mama, iniaabot ang sobre', props='Bakuran at gate', fx='—', vo='"Nanginginig si Mama habang iniaabot ang sobre."', music='—', trans='**Cut**', frames=[(129.4, 'Simula')], fb=False),
 D('5d', 5, 132.4, 134.4, 'Si Rica, nakatago at gulat', cam='Extreme close-up', light='—', act='Si Rica, nakatago at gulat', props='Bakuran at gate', fx='—', vo='"Hindi niya ako nakita."', music='—', trans='**Cut**', frames=[(132.4, 'Simula')], fb=False),
 D('5e', 5, 134.4, 138.4, 'Kwarto ni Mama: notebook sa ilalim ng banig', cam='Medium', light='—', act='Kwarto ni Mama: notebook sa ilalim ng banig', props='Kwarto nina Mama', fx='—', vo='"Sa kwarto niya, sa ilalim ng banig, may lumang notebook."', music='—', trans='**Cut**', frames=[(134.4, 'Simula')], fb=False),
 D('5f', 5, 138.4, 141.1, 'Insert: listahan ng utang, five-six 2019', cam='Insert, dahan-dahang push-in', light='—', act='Insert: listahan ng utang, five-six 2019', props='Insert', fx='—', vo='"Listahan ng utang. Five-six. Simula 2019."', music='—', trans='**Cut**', frames=[(138.4, 'Simula')], fb=False),
 D('5g', 5, 141.1, 150.0, 'Insert zoom: "Ospital ni Papa. Huwag sabihin kay Rica."', cam='Insert, dahan-dahang push-in', light='—', act='Insert zoom: "Ospital ni Papa. Huwag sabihin kay Rica."', props='Insert', fx='—', vo='"Hulog kada kinsenas. Kada katapusan. Kasabay ng mga araw na nagpapadala ako. Sa unang pahina, sulat-kamay ni Mama. "Ospital ni Papa. Huwag sabihin kay Rica.""', music='—', trans='**Cut**', frames=[(141.1, 'Simula')], fb=False),
 D('5h', 5, 150.0, 152.4, 'ALAALA 2019: si Papa sa ospital, umiiyak si Mama', cam='Medium', light='—', act='ALAALA 2019: si Papa sa ospital, umiiyak si Mama', props='Ospital (2019)', fx='—', vo='"2019. Noong na-stroke si Papa."', music='—', trans='**Cut**', frames=[(150.0, 'Simula')], fb=True),
 D('5i', 5, 152.4, 154.4, 'ALAALA: si Mama, palihim na umuutang', cam='Medium', light='—', act='ALAALA: si Mama, palihim na umuutang', props='Bakuran at gate', fx='—', vo='"Noong graduating ako."', music='—', trans='**Cut**', frames=[(152.4, 'Simula')], fb=True),
 D('5j', 5, 154.4, 156.5, 'ECU · Si Rica, humahagulgol', cam='Extreme close-up', light='—', act='ECU · Si Rica, humahagulgol', props='Kwarto nina Mama', fx='—', vo='— (walang salita, musika lang)', music='—', trans='**Cut**', frames=[(154.4, 'Simula')], fb=False),
 D('5k', 5, 156.5, 160.8, 'Pumasok si Papa, mahina pero mahinahon', cam='Wide', light='—', act='Pumasok si Papa, mahina pero mahinahon', props='Kwarto nina Mama', fx='—', vo='"Ayaw niyang malaman mo, anak. Para hindi ka tumigil sa pag-aaral."', music='—', trans='**Cut**', frames=[(156.5, 'Simula')], fb=False),
 D('5l', 5, 160.8, 165.8, 'CU · Si Papa, nagkukuwento', cam='Over-the-shoulder · Close-up', light='—', act='CU · Si Papa, nagkukuwento', props='Kwarto nina Mama', fx='—', vo='"Ibinenta niya ang singsing namin. Umutang siya sa five-six para sa gamot ko."', music='—', trans='**Cut**', frames=[(160.8, 'Simula')], fb=False),
 D('5m', 5, 165.8, 168.8, 'ECU · Si Rica, natigilan', cam='Extreme close-up', light='—', act='ECU · Si Rica, natigilan', props='Kwarto nina Mama', fx='—', vo='"Kaya kada sweldo mo… diretso sa interes."', music='—', trans='**Cut**', frames=[(165.8, 'Simula')], fb=False),
 D('6a', 6, 168.8, 172.8, 'Pumasok si Mama, nakita ang notebook', cam='Wide', light='—', act='Pumasok si Mama, nakita ang notebook', props='Kwarto nina Mama', fx='—', vo='"Pagpasok ni Mama, nakita niya ang notebook sa kamay ko."', music='—', trans='**Cut**', frames=[(168.8, 'Simula')], fb=False),
 D('6b', 6, 172.8, 177.1, 'Umupo si Mama at umiyak', cam='Medium', light='—', act='Umupo si Mama at umiyak', props='Kwarto nina Mama', fx='—', vo='"Akala ko magagalit siya ulit. Pero umupo lang siya. At umiyak."', music='—', trans='**Cut**', frames=[(172.8, 'Simula')], fb=False),
 D('6c', 6, 177.1, 181.8, 'CU · Si Mama: "Nahihiya ako, anak."', cam='Extreme close-up', light='—', act='CU · Si Mama: "Nahihiya ako, anak."', props='Kwarto nina Mama', fx='—', vo='"Nahihiya ako, anak. Ako dapat ang nagbibigay sa\'yo… hindi ikaw sa akin."', music='—', trans='**Cut**', frames=[(177.1, 'Simula')], fb=False),
 D('6d', 6, 181.8, 188.7, 'OTS · Si Mama, umaamin', cam='Over-the-shoulder · Close-up', light='—', act='OTS · Si Mama, umaamin', props='Kwarto nina Mama', fx='—', vo='"Ayokong isipin mong pabigat kami. Kaya kita sinisingil… kasi takot ako. Takot akong maiwan mag-isa sa utang na \'to."', music='—', trans='**Cut**', frames=[(181.8, 'Simula')], fb=False),
 D('6e', 6, 188.7, 193.4, 'Niyakap ni Rica si Mama', cam='Close-up', light='—', act='Niyakap ni Rica si Mama', props='Kwarto nina Mama', fx='—', vo='"Niyakap ko siya. Doon ko lang naramdaman kung gaano na siya kapayat."', music='—', trans='**Cut**', frames=[(188.7, 'Simula')], fb=False),
 D('6f', 6, 193.4, 195.5, 'ECU · Magkayakap, tahimik', cam='Extreme close-up', light='—', act='ECU · Magkayakap, tahimik', props='Kwarto nina Mama', fx='—', vo='— (walang salita, musika lang)', music='—', trans='**Cut**', frames=[(193.4, 'Simula')], fb=False),
 D('7a', 7, 195.5, 198.2, 'Kinaumagahan: binibilang ang utang kasama si Miguel', cam='Wide', light='—', act='Kinaumagahan: binibilang ang utang kasama si Miguel', props='Kusina', fx='—', vo='"Kinabukasan, sabay naming binilang ang utang."', music='—', trans='**Cut**', frames=[(195.5, 'Simula')], fb=False),
 D('7b', 7, 198.2, 203.2, 'Insert: kooperatiba, bayad na ang five-six', cam='Insert, dahan-dahang push-in', light='—', act='Insert: kooperatiba, bayad na ang five-six', props='Insert', fx='—', vo='"Tumulong si Miguel. Lumapit kami sa kooperatiba para mabayaran nang buo ang five-six."', music='—', trans='**Cut**', frames=[(198.2, 'Simula')], fb=False),
 D('7c', 7, 203.2, 207.2, 'Si Mama nagluluto ng kakanin, si Papa tagabalot', cam='Wide', light='—', act='Si Mama nagluluto ng kakanin, si Papa tagabalot', props='Kusina', fx='—', vo='"Nagsimulang magbenta si Mama ng kakanin online. Si Papa, tagabalot."', music='—', trans='**Cut**', frames=[(203.2, 'Simula')], fb=False),
 D('7d', 7, 207.2, 209.3, 'Phone: video ni Mama, may bilao ng kakanin', cam='Phone insert, bahagyang push-in', light='—', act='Phone: video ni Mama, may bilao ng kakanin', props='Phone', fx='—', vo='— (walang salita, musika lang)', music='—', trans='**Cut**', frames=[(207.2, 'Simula')], fb=False),
 D('7e', 7, 209.3, 215.3, 'Si Mama, mahimbing na natutulog', cam='Close-up', light='—', act='Si Mama, mahimbing na natutulog', props='Kwarto nina Mama', fx='—', vo='"At sa unang pagkakataon sa loob ng pitong taon, nakita kong natulog si Mama nang mahimbing."', music='—', trans='**Cut**', frames=[(209.3, 'Simula')], fb=False),
 D('7f', 7, 215.3, 219.0, 'Kasal: sina Rica at Miguel sa altar', cam='Wide', light='—', act='Kasal: sina Rica at Miguel sa altar', props='Simbahan', fx='—', vo='"Sa kasal ko, si Mama ang nagbigay ng mensahe."', music='—', trans='**Cut**', frames=[(215.3, 'Simula')], fb=False),
 D('7g', 7, 219.0, 221.7, 'Si Mama, nagbibigay ng mensahe', cam='Medium', light='—', act='Si Mama, nagbibigay ng mensahe', props='Simbahan', fx='—', vo='"Hindi ka nagkautang sa akin, anak."', music='—', trans='**Cut**', frames=[(219.0, 'Simula')], fb=False),
 D('7h', 7, 221.7, 224.7, 'CU · Si Mama, tawa at iyak', cam='Extreme close-up', light='—', act='CU · Si Mama, tawa at iyak', props='Simbahan', fx='—', vo='"Ako ang may utang sa\'yo… ang pagtitiwala."', music='—', trans='**Cut**', frames=[(221.7, 'Simula')], fb=False),
 D('7i', 7, 224.7, 226.7, 'CU · Si Rica, umiiyak sa belo', cam='Extreme close-up', light='—', act='CU · Si Rica, umiiyak sa belo', props='Simbahan', fx='—', vo='"Umiyak ang lahat."', music='—', trans='**Cut**', frames=[(224.7, 'Simula')], fb=False),
 D('7j', 7, 226.7, 230.0, 'Pumalakpak si Papa, may confetti', cam='Wide', light='—', act='Pumalakpak si Papa, may confetti', props='Simbahan', fx='—', vo='"Pati si Papa, kahit hirap nang tumayo, pumalakpak."', music='—', trans='**Cut**', frames=[(226.7, 'Simula')], fb=False),
 D('7k', 7, 230.0, 232.7, 'Yakap nina Rica at Mama', cam='Medium', light='—', act='Yakap nina Rica at Mama', props='Simbahan', fx='—', vo='"Ang pagmamahal ng anak, hindi utang."', music='—', trans='**Cut**', frames=[(230.0, 'Simula')], fb=False),
 D('7l', 7, 232.7, 237.0, 'Hapunan ulit: masaya ang buong pamilya', cam='Medium', light='—', act='Hapunan ulit: masaya ang buong pamilya', props='Kusina', fx='—', vo='"Pero minsan, ang magulang na pinakamahigpit kumapit… siya pala ang pinakanatatakot."', music='—', trans='**Cut**', frames=[(232.7, 'Simula')], fb=False),
 D('7m', 7, 237.0, 240.0, 'Pull-back: ang mesa sa kusina, mainit na ilaw', cam='Wide', light='—', act='Pull-back: ang mesa sa kusina, mainit na ilaw', props='Kusina', fx='—', vo='"Kaya bago kayo magsigawan… mag-usap muna kayo."', music='—', trans='**Cut**', frames=[(237.0, 'Simula')], fb=False),
]

HEADER = """# Utang na Loob 💸 (Storyboard, ≈4:00 · 63 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong detalyadong set at character texture ng *Si Mama at ang TikTok*. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration:** `storyboards/utang-na-loob_dialogue.txt` (lalaking NARRATOR, third person, may hiwalay na boses sina RICA, MAMA, PAPA, MIGUEL at KOLEKTOR para sa ElevenLabs Text to Dialogue) · `utang-na-loob_narration.txt` (lumang bersyon, iisang boses, si Rica ang nagkukuwento) · ≈ 4:00
**Images:** `storyboards/images_utang/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_utang/2d/out/<shot>.png`
**Hook:** Sigawan ng mag-ina: "Ma, hindi ako ATM!" / "Wala kang utang na loob! Pinag-aral kita!"
**Curiosity:** "…bago ko nalaman ang totoo." Ano ang totoo? Sinasagot sa 5a–5m (ang notebook ng utang).
**Twist:** Sinisingil pala si Mama ng five-six mula pa noong na-stroke si Papa noong 2019. Itinago niya para hindi tumigil si Rica sa pag-aaral.
**Aral:** Ang pagmamahal ng anak, hindi utang. Pero ang magulang na pinakamahigpit kumapit, minsan siya pala ang pinakanatatakot. Mag-usap muna bago magsigawan.

Legend: 🎥 camera · 🎬 aksyon · 🧰 set · 🎙️ VO
**Color script:** away = madilim at malamig na kusina · panganay = maliwanag pero pagod · kapihan = mainit · notebook = maputla · pagbangon at kasal = mainit at gintong ilaw

---

## 🎭 Cast
| Karakter | Itsura |
|---|---|
| **RICA** (26, narrator) | Nurse, panganay · bun na buhok · teal na scrubs sa trabaho |
| **MAMA (Aling Linda)** | Labandera · floral na duster, payat at pagod |
| **PAPA** | Dating tricycle driver · na-stroke noong 2019, mahina at inuubo |
| **MIGUEL** | Nobyo ni Rica, limang taon na sila |
| **Mga kolektor** | Dalawang taga-five-six |

## 🌍 Mga set (detalyado, kita kahit sa close-up)
| Set | Detalye |
|---|---|
| **Kusina** | Tiles, kalan at LPG, ref na may magnet, Sto. Niño, orasan, mesang may plastic na floral |
| **Ward at locker room** | IV pole, notice board, orasan · lockers na may pangalan, scrubs sa sabitan, bangko |
| **Kapihan** | Brick na pader, mga garapon ng kape, chalkboard menu, fairy lights, halaman |
| **Dorm ng ospital** | Double deck, polaroids ng pamilya, DUTY schedule, NCLEX na libro, kalendaryo |
| **Kwarto nina Mama** | Banig, makinang panahi, istante na may radyo, Sto. Niño at litrato ng graduation ni Rica, salamin, bayong |
| **Simbahan** | Altar, kandila, pulang carpet, mga upuan |

## 🎥 Camera at pacing
- **63 shots, mga 4 na segundo bawat isa**: isang shot bawat linya ng narration.
- **Dutch angle at alog** sa sigawan (1a–1c, 4d–4g); **over-the-shoulder** sa mga usapan; **ECU** sa luha at sa notebook; **pull-back** sa dulo.
- Laging gumagalaw ang camera: push-in, pull-back, pan.
- Tantiya lang ang mga oras; itutugma sa mismong narration kapag nasa amin na ang mp3.

## ⚠️ Sensitibong tema
- Walang pisikal na pananakit; ang plato lang ang nabasag. Walang namamatay.
- Ang five-six ay ipinapakita bilang pasanin, hindi bilang kasalanan ng nanay.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na score: walang music sa sigawan, malambot na piano sa alaala, tahimik at mabigat sa notebook, mainit at buo sa pagbangon at kasal.
- **SFX:** sigawan, basag na plato, kalabog ng pinto, ubo ni Papa, boses ng kolektor, kaluskos ng notebook, palakpak sa kasal.

## 📣 Para sa pag-post
- **Title:** "Sinigawan ko si Mama: 'Hindi ako ATM!'… bago ko nalaman ang totoo"
- **Caption:** "Bago kayo magsigawan… mag-usap muna kayo. 🤍 #UtangNaLoob #Panganay #KwentongPinoy"
- **Comment bait:** "Panganay ka rin ba? Ilang porsyento ng sweldo mo ang napupunta sa pamilya? 👇"

## ✅ Crew check
- [x] Hook sa unang 6 s (sigawan)
- [x] Relatable: panganay, breadwinner, utang na loob
- [x] Walang captions; walang brand logo
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_utang/2d/out/{s['id']}.png)\n")
        for k, e in [('shot', '- **Shot:**'), ('cam', '- 🎥'), ('light', '- 💡'), ('act', '- 🎬'), ('props', '- 🧰'), ('fx', '- ✨'), ('vo', '- 🎙️'), ('sfx', '- 🔊'), ('trans', '- ➡️')]:
            out.append(f"{e} {s[k]}")
        out.append("\n| Frame | Oras | Larawan / Aksyon |\n|---|---|---|")
        for t, a in s["frames"]:
            out.append(f"| F{fr(t)} | {tc(t)} | {a} |")
        out.append("")
    out.append(FOOTER)
    return "\n".join(out)

def html():
    strip = lambda x: x.replace("**", "")
    meta = [dict(id=s["id"], time=f"{tc(s['t0'])}–{tc(s['t1'])}", title=strip(s["shot"]), cam=strip(s["cam"]), vo=strip(s["vo"]), fb=bool(s.get("fb"))) for s in S]
    pages = ["Hook · Ang panganay · Si Miguel", "Ang away · Ang notebook", "Ang totoo · Ang pagbangon"]
    return """<!doctype html>
<html><head><meta charset="utf-8">
<style>
  body{margin:0;background:#e9e4da;font-family:Georgia,serif;color:#222}
  .sheet{width:2200px;padding:28px 34px 34px;box-sizing:border-box;background:#f6f2ea}
  .sheet h1{margin:0 0 4px;font-size:30px}
  .sheet .sub{margin:0 0 20px;color:#666;font-size:16px;font-family:Arial,sans-serif}
  .grid{display:grid;grid-template-columns:repeat(6,1fr);gap:22px}
  .cell{background:#fff;border:1px solid #cfc7b8;padding:10px;box-shadow:0 2px 6px rgba(0,0,0,.08)}
  .cell img{width:100%;display:block;border:2px solid #222;border-radius:6px}
  .tag{display:flex;justify-content:space-between;font-family:Arial,sans-serif;font-weight:bold;font-size:15px;margin:8px 0 4px}
  .tag .t{color:#a33}
  .fbmark{font-size:11px;background:#b8860b;color:#fff;padding:1px 6px;border-radius:8px;margin-left:6px;font-weight:normal}
  .d{font-family:Arial,sans-serif;font-size:13px;line-height:1.35;margin:0}
  .vo{font-style:italic;color:#335;font-size:13px;margin:5px 0 0;line-height:1.35}
</style></head>
<body><div id="root"></div>
<script>
const META=""" + json.dumps(meta, ensure_ascii=False) + """;
const pages=""" + json.dumps(pages, ensure_ascii=False) + """;
const page=+(new URLSearchParams(location.search).get('p')||1), per=24, total=Math.ceil(META.length/per);
const list=META.slice((page-1)*per,page*per);
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Utang na Loob 💸</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈4:00 · 63 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 240) < 1
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "utang-na-loob.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
