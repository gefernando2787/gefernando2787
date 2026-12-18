# -*- coding: utf-8 -*-
"""Builds si-mama-at-ang-tiktok.md and images_tiktok/storyboard.html from one shot list.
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

SEQ = {
    1: "HOOK",
    2: "ANG CRINGE NA NANAY",
    3: "NAKAKAHIYA KA NA",
    4: "ANG PAG-ALIS",
    5: "WALA SI MAMA",
    6: "ANG MGA DRAFT",
    7: "ANG SAYAW",
}

def D(id, seq, t0, t1, shot, cam, light, act, props, fx, vo, music, trans, frames, fb=False):
    return dict(id=id, seq=seq, t0=t0, t1=t1, shot=shot, cam=cam, light=light, act=act, props=props, fx=fx, vo=vo, sfx=music, trans=trans, frames=frames, fb=fb)

S = [
 D('1a', 1, 0, 4.0, 'ECU · Hatinggabi', cam='Mabagal na push-in, nakatutok sa mukha', light='—', act='Umiiyak pero nakangiti si Jasmine habang nanonood.', props='Kwarto ni Jasmine · fairy lights, cork board, alarm clock 2:47', fx='—', vo='"Nahihiya ako noon sa nanay kong nagti-TikTok."', music='—', trans='**Cut**', frames=[(0, 'Simula')], fb=False),
 D('1b', 1, 4.0, 7.9, 'OTS · Ang pinapanood niya', cam='Over-the-shoulder, malabong ulo ni Jasmine sa harap', light='—', act='Video ni Mama na sumasayaw gamit ang sandok.', props='Phone insert', fx='—', vo='"Ngayon, doon ko na lang siya nakikita araw-araw."', music='—', trans='**Cut**', frames=[(4.0, 'Simula')], fb=False),
 D('2a', 2, 7.9, 12.9, 'WS · Si Mama sa kusina', cam='Wide, dahan-dahang lumalapit', light='—', act='Sumasayaw si Mama, nakataas ang sandok.', props='Kusina (araw) · tiles, kalan, LPG, ref na puno ng magnet, Sto. Niño', fx='—', vo='"Si Mama. Kwarenta’y dos anyos."', music='—', trans='**Cut**', frames=[(7.9, 'Simula')], fb=False),
 D('2b', 2, 12.9, 16.9, 'Insert · 47 video', cam='Static, phone na bahagyang nakatagilid', light='—', act='Profile: "Mama Weng 💃 · 47 videos".', props='Phone insert', fx='—', vo='"Apatnapu’t pitong video ng sayaw sa kusina."', music='—', trans='**Cut**', frames=[(12.9, 'Simula')], fb=False),
 D('2c', 2, 16.9, 21.9, 'MS · Adobo at sandok', cam='Medium sa kalan, lumilipat sa kanan', light='—', act='Wacky si Mama, sandok ang mikropono.', props='Kusina (araw) · kaldero na may usok, rice cooker, dish rack, toyo at suka', fx='—', vo='"Habang nagluluto ng adobo, sumasayaw siya gamit ang sandok."', music='—', trans='**Cut**', frames=[(16.9, 'Simula')], fb=False),
 D('2d', 2, 21.9, 24.8, 'MS · Sa sampayan', cam='Medium, mula sa gilid', light='—', act='Nagli-lip-sync si Mama habang naglalaba.', props='Bakuran · sampayan, batya na may bula, halaman sa lata, tandang', fx='—', vo='"Habang naglalaba, nagli-lip-sync."', music='—', trans='**Cut**', frames=[(21.9, 'Simula')], fb=False),
 D('2e', 2, 24.8, 27.8, 'MS · Walis challenge', cam='Medium, maliit na pag-alog', light='—', act='Sumasayaw kasama ang walis; lumulutang na hashtags.', props='Kusina (araw) · walis tambo', fx='—', vo='"Habang nagwawalis, may hashtag pa."', music='—', trans='**Cut**', frames=[(24.8, 'Simula')], fb=False),
 D('2f', 2, 27.8, 31.8, 'Insert · Ang caption', cam='Static, malapit', light='—', act='"Para sa anak kong maganda! 💃 @jasmine".', props='Phone insert', fx='—', vo='"At iisa ang caption niya sa lahat…"', music='—', trans='**Cut**', frames=[(27.8, 'Simula')], fb=False),
 D('2g', 2, 31.8, 36.8, 'CU · "Ako ’yon"', cam='Dutch angle na umaayos', light='—', act='Gulat at hiya si Jasmine, takip ang bibig.', props='Kwarto ni Jasmine · bukas ang laptop', fx='—', vo='"Ako ’yon. Si Jasmine. At gusto ko nang lumubog sa lupa."', music='—', trans='**Cut**', frames=[(31.8, 'Simula')], fb=False),
 D('2h', 2, 36.8, 43.7, 'WS · Flashback: Family Day', cam='Mula sa likod ng audience; malabong mga ulo sa harap', light='—', act='Nakatayo si batang-Mama sa upuan, todo palakpak.', props='Covered court · banner, banderitas, lobo, entablado, speakers', fx='—', vo='"Noong bata ako, gustong-gusto ko ’yon… nakatayo pa sa upuan."', music='—', trans='**Cut**', frames=[(36.8, 'Simula')], fb=True),
 D('2i', 2, 43.7, 47.7, 'MS · Flashback: sayaw sa likod', cam='Medium, drift', light='—', act='Sumasayaw si Mama sa likod ng batang Jasmine.', props='Entablado ng Family Day', fx='—', vo='"Sumasayaw pa siya sa likod habang nagpe-perform kami."', music='—', trans='**Cut**', frames=[(43.7, 'Simula')], fb=True),
 D('2j', 2, 47.7, 51.7, 'MS · Nag-college', cam='Tracking shot habang naglalakad', light='—', act='Naglalakad si Jasmine, mag-isa.', props='Corridor ng college · RM 204, bulletin board, basurahan, water dispenser', fx='—', vo='"Pero nag-college ako. At biglang… nakakahiya na lahat ng ginagawa niya."', music='—', trans='**Cut**', frames=[(47.7, 'Simula')], fb=False),
 D('3a', 3, 51.7, 55.6, 'MS · Ang mga kaklase', cam='3-shot, dahan-dahang lumalapit', light='—', act='Ipinapakita ni Bea ang phone; tumuturo si Kim.', props='Corridor ng college', fx='—', vo='"Sa campus, ipinapakita sa akin ng mga kaklase ko ang phone nila."', music='—', trans='**Cut**', frames=[(51.7, 'Simula')], fb=False),
 D('3b', 3, 55.6, 60.6, 'OTS · "Uy, Jas!"', cam='Over-the-shoulder ni Bea', light='—', act='Video ni Mama, may comment na "si tita ang galing!!".', props='Phone insert · mga comment na 😂', fx='—', vo='"Uy, Jas! Si Mama mo ’to, ’di ba? Ang galing sumayaw, ha!"', music='—', trans='**Cut**', frames=[(55.6, 'Simula')], fb=False),
 D('3c', 3, 60.6, 64.6, 'CU · Pilit na ngiti', cam='Close-up sa pagitan ng malalabong ulo ng kaklase', light='—', act='Ngumingiti si Jasmine, may luha.', props='Corridor ng college', fx='—', vo='"Tumatawa sila. Tumatawa rin ako. Pero pag-uwi ko…"', music='—', trans='**Cut**', frames=[(60.6, 'Simula')], fb=False),
 D('3d', 3, 64.6, 70.5, '2-shot · "Tama na!"', cam='Dutch angle na umaayos, umaalog', light='—', act='Sumisigaw si Jasmine; natigilan si Mama.', props='Kusina (gabi)', fx='—', vo='"Ma, tama na! Nakakahiya ka na! Pinagtatawanan ako dahil sa’yo!"', music='—', trans='**Cut**', frames=[(64.6, 'Simula')], fb=False),
 D('3e', 3, 70.5, 75.5, 'OTS · Ngiting nawawala', cam='Over-the-shoulder ni Jasmine, close kay Mama', light='—', act='Ngumiti lang si Mama, malungkot ang mata.', props='Kusina (gabi)', fx='—', vo='"Hindi siya sumagot. Ngumiti lang siya, tapos bumalik sa paghuhugas ng pinggan."', music='—', trans='**Cut**', frames=[(70.5, 'Simula')], fb=False),
 D('3f', 3, 75.5, 80.5, 'MS · Mag-isa sa gabi', cam='Mabagal na push-in', light='—', act='Nakaupo si Mama, nakatitig sa phone.', props='Kusina (gabi) · orasan 11:40', fx='—', vo='"Mula noon, wala na siyang bagong video. Akala ko, tumigil na siya."', music='—', trans='**Cut**', frames=[(75.5, 'Simula')], fb=False),
 D('4a', 4, 80.5, 86.4, 'WS · Umuwi si Papa', cam='Pan mula sa pintuan (beaded curtain)', light='—', act='Pumasok si Papa, naka-saklay at may benda; sinalubong ni Mama.', props='Kusina (gabi)', fx='—', vo='"Isang gabi, umuwi si Papa nang maaga. Naaksidente ang tricycle…"', music='—', trans='**Cut**', frames=[(80.5, 'Simula')], fb=False),
 D('4b', 4, 86.4, 91.4, 'Insert · Mga bayarin', cam='Static na overhead', light='—', act='Tuition ₱18,500 · Kuryente (disconnection) · Lista.', props='Mesa', fx='—', vo='"Kasabay noon ang tuition ko. Ang gatas ni Kiko… Ang kuryente."', music='—', trans='**Cut**', frames=[(86.4, 'Simula')], fb=False),
 D('4c', 4, 91.4, 95.4, 'WS · Ang hapag sa umaga', cam='Wide, lumilipat pakanan', light='—', act='Nakaupo si Mama, may sobre; papalapit si Jasmine.', props='Kusina (araw) · orasan 6:30', fx='—', vo='"Kaya isang umaga, nakaupo si Mama sa hapag, may hawak na sobre."', music='—', trans='**Cut**', frames=[(91.4, 'Simula')], fb=False),
 D('4d', 4, 95.4, 98.3, 'Insert · Kontrata', cam='Overhead sa mesa', light='—', act='Sobre na "Kontrata ng Trabaho · Riyadh", pasaporte, one-way ticket.', props='Mesa', fx='—', vo='—', music='—', trans='**Cut**', frames=[(95.4, 'Simula')], fb=False),
 D('4e', 4, 98.3, 103.3, 'OTS · "May nakuha akong trabaho"', cam='Over-the-shoulder ni Jasmine', light='—', act='Malumanay na nagsasalita si Mama.', props='Kusina (araw)', fx='—', vo='MAMA: "Anak… may nakuha akong trabaho. Sa Saudi. Dalawang taon lang."', music='—', trans='**Cut**', frames=[(98.3, 'Simula')], fb=False),
 D('4f', 4, 103.3, 106.3, 'OTS · Natigilan', cam='Reverse, over-the-shoulder ni Mama', light='—', act='Natulala si Jasmine.', props='Kusina (araw)', fx='—', vo='"Hindi ako nakapagsalita."', music='—', trans='**Cut**', frames=[(103.3, 'Simula')], fb=False),
 D('4g', 4, 106.3, 110.3, 'CU · "Para makatapos ka"', cam='Close-up, push-in', light='—', act='May luha si Mama, nakahawak sa dibdib.', props='Kusina (araw)', fx='—', vo='MAMA: "Para sa tuition mo. Para makatapos ka."', music='—', trans='**Cut**', frames=[(106.3, 'Simula')], fb=False),
 D('4h', 4, 110.3, 115.2, 'MS · Ang yakap', cam='Pull-back, nakikita ang trolley at eroplano', light='—', act='Mahigpit na yakap ni Mama; nakatayo lang si Jasmine.', props='Airport · glass wall, eroplano, railing, balikbayan box na "MAMA WENG"', fx='—', vo='"Sa airport, mahigpit niya akong niyakap. Ako, nakatayo lang."', music='—', trans='**Cut**', frames=[(110.3, 'Simula')], fb=False),
 D('4i', 4, 115.2, 119.2, 'OTS · "Sayaw tayo minsan"', cam='Over-the-shoulder ni Jasmine', light='—', act='Kumakaway si Mama, nakangiti, may luha.', props='Airport', fx='—', vo='MAMA: "Sayaw tayo minsan, ha? Kahit sa video call."', music='—', trans='**Cut**', frames=[(115.2, 'Simula')], fb=False),
 D('4j', 4, 119.2, 123.2, 'CU · Malamig na sagot', cam='Dutch angle na umaayos', light='—', act='Nakatingin sa malayo si Jasmine.', props='Airport', fx='—', vo='"Ma, ano ba. Sige na, baka maiwan ka ng eroplano."', music='—', trans='**Cut**', frames=[(119.2, 'Simula')], fb=False),
 D('4k', 4, 123.2, 129.1, 'EWS · Lumipad ang eroplano', cam='Pull-back mula sa glass wall; umaangat ang eroplano', light='—', act='Maliliit na silhouette nina Jasmine, Papa at Kiko.', props='Airport', fx='—', vo='"Iyon ang huling sinabi ko sa kanya bago siya umalis."', music='—', trans='**Cut**', frames=[(123.2, 'Simula')], fb=False),
 D('5a', 5, 129.1, 135.1, 'Detail · Ang apron sa sabitan', cam='Tilt pababa mula sa apron papunta sa bakanteng kusina', light='—', act='Walang tao. Walang kanta.', props='Kusina (gabi) · nakasabit ang apron', fx='—', vo='"Tahimik ang bahay… Walang sandok na ginagawang mikropono."', music='—', trans='**Cut**', frames=[(129.1, 'Simula')], fb=False),
 D('5b', 5, 135.1, 139.1, 'MS · Sunog na adobo', cam='Dutch angle, push-in', light='—', act='Nagpapanic si Jasmine; umiiyak si Kiko.', props='Kusina (gabi) · umuusok ang kaldero', fx='—', vo='"Sinubukan kong magluto ng adobo. Sunog."', music='—', trans='**Cut**', frames=[(135.1, 'Simula')], fb=False),
 D('5c', 5, 139.1, 142.1, 'CU · Si Kiko', cam='Low angle, close-up sa bata', light='—', act='Humahagulgol si Kiko.', props='Kusina (gabi)', fx='—', vo='KIKO: "Ate, hindi ganyan ang luto ni Mama."', music='—', trans='**Cut**', frames=[(139.1, 'Simula')], fb=False),
 D('5d', 5, 142.1, 147.0, 'Insert · Video call', cam='Static', light='—', act='Pagod si Mama; double deck sa likod.', props='Phone insert', fx='—', vo='"Gabi-gabi, nagvi-video call si Mama. Pagod ang mukha niya…"', music='—', trans='**Cut**', frames=[(142.1, 'Simula')], fb=False),
 D('5e', 5, 147.0, 150.0, 'MS · Bedspace sa Saudi', cam='Dahan-dahang lumalapit', light='—', act='Masaya si Mama habang nasa call.', props='Kwarto sa Saudi · double deck, family photo, flag, calendar na may ✕, rosaryo, balikbayan box', fx='—', vo='MAMA: "Anak, napanood mo na ba ’yung bago kong video?"', music='—', trans='**Cut**', frames=[(147.0, 'Simula')], fb=False),
 D('5f', 5, 150.0, 153.0, 'MS · "Busy po"', cam='Static, drift', light='—', act='Nakahiga ang tingin, walang ginagawa si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"Hindi pa po, Ma. Busy po."', music='—', trans='**Cut**', frames=[(150.0, 'Simula')], fb=False),
 D('5g', 5, 153.0, 157.0, 'High angle · Guilty', cam='Mula sa itaas, pababa', light='—', act='Nakayuko si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"Hindi ko alam kung bakit ko nasabi ’yon. Wala naman akong ginagawa."', music='—', trans='**Cut**', frames=[(153.0, 'Simula')], fb=False),
 D('5h', 5, 157.0, 161.9, 'MS · Ang amo', cam='Dutch angle, umaalog', light='—', act='May sumisigaw; tinakpan ni Mama ang phone.', props='Kwarto sa Saudi', fx='—', vo='"Minsan, may naririnig akong sumisigaw sa likod niya…"', music='—', trans='**Cut**', frames=[(157.0, 'Simula')], fb=False),
 D('5i', 5, 161.9, 164.9, 'Insert · Naka-off ang camera', cam='Static', light='—', act='"📷 Naka-off ang camera · Mahina ang signal".', props='Phone insert', fx='—', vo='"Agad niyang pinapatay ang camera."', music='—', trans='**Cut**', frames=[(161.9, 'Simula')], fb=False),
 D('5j', 5, 164.9, 168.9, 'Insert · "Kumain ka na ba?"', cam='Static', light='—', act='Nakangiti ulit si Mama.', props='Phone insert', fx='—', vo='MAMA: "Okay lang ako, anak. Kumain ka na ba?"', music='—', trans='**Cut**', frames=[(164.9, 'Simula')], fb=False),
 D('6a', 6, 168.9, 172.8, 'WS → CU · Hindi makatulog', cam='Push-in mula sa wide', light='—', act='Nakatitig si Jasmine sa phone.', props='Kwarto ni Jasmine · alarm clock 2:14, patay ang ilaw', fx='—', vo='"Isang gabi, hindi ako makatulog. Binuksan ko ang account ni Mama."', music='—', trans='**Cut**', frames=[(168.9, 'Simula')], fb=False),
 D('6b', 6, 172.8, 176.8, 'Insert · Drafts', cam='Static', light='—', act='"Walang bagong post" · 📁 Drafts 52.', props='Phone insert', fx='—', vo='"Walang bagong video… Pero may isang folder… Drafts."', music='—', trans='**Cut**', frames=[(172.8, 'Simula')], fb=False),
 D('6c', 6, 176.8, 180.8, 'Insert · 52 drafts', cam='Zoom', light='—', act='Grid ng video, lahat may 🔒 "Only me".', props='Phone insert', fx='—', vo='"Limampu’t dalawang video. Lahat, Only me."', music='—', trans='**Cut**', frames=[(176.8, 'Simula')], fb=False),
 D('6d', 6, 180.8, 183.8, 'ECU · Pagkagulat', cam='Extreme close-up', light='—', act='Natulala si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"Hindi pala siya tumigil. Itinago lang niya."', music='—', trans='**Cut**', frames=[(180.8, 'Simula')], fb=False),
 D('6e', 6, 183.8, 187.7, 'WS · Si Papa sa pinto', cam='Pan papunta kay Papa', light='—', act='Pumasok si Papa, naka-saklay.', props='Kwarto ni Jasmine', fx='—', vo='"Pumasok si Papa sa kwarto ko, hawak ang saklay…"', music='—', trans='**Cut**', frames=[(183.8, 'Simula')], fb=False),
 D('6f', 6, 187.7, 192.7, 'OTS · "Alam mo ba…"', cam='Over-the-shoulder ni Jasmine', light='—', act='Nakaupo si Papa sa kama, malumanay.', props='Kwarto ni Jasmine', fx='—', vo='PAPA: "Alam mo ba kung bakit siya sumasayaw, anak?"', music='—', trans='**Cut**', frames=[(187.7, 'Simula')], fb=False),
 D('6g', 6, 192.7, 199.7, 'WS · Flashback: Evacuation center', cam='Wide, sepia, ulan', light='—', act='Umiiyak ang batang Jasmine; sumasayaw si Mama para patahanin siya.', props='Evacuation center · basketball board, sampayan, relief boxes, banig, emergency lamp', fx='—', vo='PAPA: "Noong binaha tayo at nawalan ng bahay, iyak ka nang iyak gabi-gabi."', music='—', trans='**Cut**', frames=[(192.7, 'Simula')], fb=True),
 D('6h', 6, 199.7, 203.6, 'CU · Flashback: Tumahan', cam='Close-up sa bata, sepia', light='—', act='Tumatawa na ang batang Jasmine habang umiiyak pa.', props='Evacuation center', fx='—', vo='PAPA: "Ang tanging nagpapatahan sa’yo… ang sayaw ng Mama mo."', music='—', trans='**Cut**', frames=[(199.7, 'Simula')], fb=True),
 D('6i', 6, 203.6, 207.6, 'CU · "Hindi ko na maalala"', cam='Push-in', light='—', act='Umiiyak si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"Hindi ko na maalala ’yon. Pero siya, hindi niya nakalimutan."', music='—', trans='**Cut**', frames=[(203.6, 'Simula')], fb=False),
 D('6j', 6, 207.6, 211.6, 'Insert · Draft 1', cam='Static', light='—', act='"Para sa unang araw mo sa college, anak. Galingan mo!"', props='Phone insert', fx='—', vo='"Unang video…"', music='—', trans='**Cut**', frames=[(207.6, 'Simula')], fb=False),
 D('6k', 6, 211.6, 215.6, 'Insert · Draft 2', cam='Static, bahagyang nakatagilid', light='—', act='"Para sa birthday mo 🎂 Wala akong pambili ng cake."', props='Phone insert', fx='—', vo='"Ikalawa…"', music='—', trans='**Cut**', frames=[(211.6, 'Simula')], fb=False),
 D('6l', 6, 215.6, 219.5, 'Insert · Draft 3', cam='Static', light='—', act='"Scholar na ang anak ko!!!" hawak ang sulat.', props='Phone insert', fx='—', vo='"Ikatlo. Noong pumasa ako sa scholarship…"', music='—', trans='**Cut**', frames=[(215.6, 'Simula')], fb=False),
 D('6m', 6, 219.5, 225.5, 'Insert · Draft 4', cam='Static, malapit', light='—', act='Hindi sumasayaw si Mama. Nakaupo, namumula ang mata.', props='Phone insert', fx='—', vo='MAMA: "Okay lang, anak. Hindi na ako magpo-post. Pero sasayaw pa rin ako… para sa’yo."', music='—', trans='**Cut**', frames=[(219.5, 'Simula')], fb=False),
 D('6n', 6, 225.5, 228.5, 'ECU · Luha', cam='Extreme close-up', light='—', act='Humahagulgol si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"At ang huli. Ni-record niya sa airport…"', music='—', trans='**Cut**', frames=[(225.5, 'Simula')], fb=False),
 D('6o', 6, 228.5, 233.4, 'Insert · Ang huling draft', cam='Static', light='—', act='Si Mama sa airport, umiiyak pero kumakaway.', props='Phone insert', fx='—', vo='MAMA: "Anak, pag nami-miss mo ’ko… sayawan mo lang ’to."', music='—', trans='**Cut**', frames=[(228.5, 'Simula')], fb=False),
 D('6p', 6, 233.4, 237.4, 'WS → MS · Yakap sa phone', cam='Push-in', light='—', act='Yakap ni Jasmine ang phone sa dibdib.', props='Kwarto ni Jasmine', fx='—', vo='"Ilang oras akong umiyak."', music='—', trans='**Cut**', frames=[(233.4, 'Simula')], fb=False),
 D('7a', 7, 237.4, 240.4, 'Low angle · Tumayo siya', cam='Low angle, tumataas ang camera', light='—', act='Determinado si Jasmine.', props='Kwarto ni Jasmine', fx='—', vo='"Tapos, tumayo ako."', music='—', trans='**Cut**', frames=[(237.4, 'Simula')], fb=False),
 D('7b', 7, 240.4, 243.4, 'Detail · Ang sandok', cam='Close sa utensil rail', light='—', act='Kinuha ni Jasmine ang sandok sa sabitan.', props='Kusina (gabi)', fx='—', vo='"Kinuha ko ang sandok."', music='—', trans='**Cut**', frames=[(240.4, 'Simula')], fb=False),
 D('7c', 7, 243.4, 247.4, 'WS · Ginising sila', cam='Wide, pan', light='—', act='Inaantok si Kiko; nakangiti si Papa, naka-saklay.', props='Kusina (gabi)', fx='—', vo='"Ginising ko si Kiko. Pati si Papa, kahit naka-saklay."', music='—', trans='**Cut**', frames=[(243.4, 'Simula')], fb=False),
 D('7d', 7, 247.4, 252.3, 'WS · Ang sayaw', cam='Wide, umaalog, may phone sa tripod', light='—', act='Sablay-sablay na sayaw; muntik madapa si Papa.', props='Kusina (gabi)', fx='—', vo='"Sinayaw namin ang sayaw ni Mama. Sablay-sablay…"', music='—', trans='**Cut**', frames=[(247.4, 'Simula')], fb=False),
 D('7e', 7, 252.3, 256.3, 'Insert · Public post', cam='Static', light='—', act='"Para sa Mama kong maganda 💃🤍" · 🌐 Public · 24K ❤.', props='Phone insert', fx='—', vo='"Pinost ko. Public."', music='—', trans='**Cut**', frames=[(252.3, 'Simula')], fb=False),
 D('7f', 7, 256.3, 260.3, 'WS · 3 AM sa Saudi', cam='Push-in, nagba-vibrate ang phone', light='—', act='Nagising si Mama sa tunog ng phone.', props='Kwarto sa Saudi · patay ang ilaw', fx='—', vo='"Alas-tres ng madaling-araw sa Saudi nang tumunog ang phone ni Mama."', music='—', trans='**Cut**', frames=[(256.3, 'Simula')], fb=False),
 D('7g', 7, 260.3, 264.2, 'CU · Tawa at iyak', cam='Close-up', light='—', act='Tawa nang tawa at umiiyak si Mama.', props='Kwarto sa Saudi', fx='—', vo='"Sa video call, hindi raw siya makahinga kakatawa. At kakaiyak."', music='—', trans='**Cut**', frames=[(260.3, 'Simula')], fb=False),
 D('7h', 7, 264.2, 268.2, 'Insert · "Mana ka sa akin"', cam='Static', light='—', act='Parehong tawa nang tawa.', props='Phone insert', fx='—', vo='MAMA: "Anak… ang pangit mong sumayaw. Mana ka sa akin."', music='—', trans='**Cut**', frames=[(264.2, 'Simula')], fb=False),
 D('7i', 7, 268.2, 272.2, 'WS · Pagdating', cam='Tracking habang naglalakad si Mama palabas', light='—', act='Lumabas si Mama, may trolley.', props='Airport (arrival) · "Maligayang pagbabalik!", mga welcome sign', fx='—', vo='"Pagkalipas ng dalawang taon, umuwi si Mama."', music='—', trans='**Cut**', frames=[(268.2, 'Simula')], fb=False),
 D('7j', 7, 272.2, 277.2, 'MS · Sayaw sa arrival area', cam='Mula sa likod ng mga nanonood; malalabong ulo sa harap', light='—', act='Sumasayaw si Jasmine sa gitna ng mga tao.', props='Airport (arrival)', fx='—', vo='"Hindi yakap ang isinalubong ko sa kanya. Sayaw… Pinagtinginan kami ng lahat."', music='—', trans='**Cut**', frames=[(272.2, 'Simula')], fb=False),
 D('7k', 7, 277.2, 280.1, '2-shot · Sumali si Mama', cam='Pull-back', light='—', act='Sumasayaw na rin si Mama, tawa at iyak.', props='Airport (arrival)', fx='—', vo='"At ngayon lang ako hindi nahiya."', music='—', trans='**Cut**', frames=[(277.2, 'Simula')], fb=False),
 D('7l', 7, 280.1, 284.1, 'WS · Gabi-gabi', cam='Wide, dahan-dahang lumalapit', light='—', act='Sabay-sabay na sumasayaw ang pamilya.', props='Kusina (gabi) · phone sa tripod', fx='—', vo='"Ngayon, gabi-gabi, sabay kaming sumasayaw. Sa kusina, kasama na siya."', music='—', trans='**Cut**', frames=[(280.1, 'Simula')], fb=False),
 D('7m', 7, 284.1, 289.1, 'MS · Pinagtatawanan pa rin', cam='Medium', light='—', act='Nagkibit-balikat si Jasmine, nakangiti.', props='Corridor ng college', fx='—', vo='"Cringe pa rin… Pero wala na akong pakialam."', music='—', trans='**Cut**', frames=[(284.1, 'Simula')], fb=False),
 D('7n', 7, 289.1, 294.0, '2-shot · Mag-ina', cam='Medium, push-in', light='—', act='Magkaharap na sumasayaw sina Mama at Jasmine.', props='Kusina (gabi)', fx='—', vo='"Kasi darating ang araw… iyon pala ang pinakahahanap-hanapin mo."', music='—', trans='**Cut**', frames=[(289.1, 'Simula')], fb=False),
 D('7o', 7, 294.0, 300.0, 'WS · Ang aral', cam='Pull-back hanggang makita ang buong kusina', light='—', act='Ang buong pamilya, sumasayaw.', props='Kusina (gabi)', fx='—', vo='"Kaya habang nandiyan pa sila… sumayaw ka kasama nila."', music='—', trans='**Cut**', frames=[(294.0, 'Simula')], fb=False),
]

HEADER = """# Si Mama at ang TikTok 💃 (Storyboard, ≈5:00 · 70 shots)

**Format:** 9:16 · 1080×1920 · 30 fps · may narration · **walang captions**
**Style:** flat **2D cartoon**, parehong style ng mga naunang video. Sinusunod ang `reference/STYLE_BIBLE.md`.
**Narration (may emotion tags para sa ElevenLabs v3):** `storyboards/si-mama-at-ang-tiktok_narration.txt` (si JASMINE ang narrator, first person) · mga 730 na salita ≈ 5:00
**Images:** `storyboards/images_tiktok/page1.jpg` – `page3.jpg`; isa-isang frame sa `images_tiktok/2d/out/<shot>.png`
**Audience:** babae, 18–24
**Hook:** "Nahihiya ako noon sa nanay kong nagti-TikTok. Ngayon, doon ko na lang siya nakikita araw-araw."
**Curiosity:** Bakit "doon na lang"? Sinasagot sa 3d–3h (nag-abroad si Mama) at 5b–5k (ang 52 na nakatagong draft).
**Twist:** Hindi tumigil si Mama. Itinago lang niya ang mga sayaw bilang "Only me" na drafts, para kay Jasmine.
**Aral:** Pahalagahan ang mga "cringe" na sandali kasama ang magulang. Darating ang araw, iyon ang hahanap-hanapin mo.

Legend: 🎥 camera · 💡 ilaw · 🎬 aksyon at ekspresyon · 🧰 props at set · ✨ FX · 🎙️ VO / dialogue · 🔊 musika at SFX · ➡️ transition
**Color script:** cringe era = maliwanag na kusina · away at pag-alis = malamig na asul · Saudi = madilim na kwarto · drafts = ilaw ng phone sa dilim · sayaw = mainit at maliwanag

---

## 🎭 Cast (2D bean puppets)

| Karakter | Itsura (signature **naka-bold**) |
|---|---|
| **JASMINE** (19, narrator) | **Mahabang buhok, puting clip**, pink na blouse · pantulog na lilac stripes sa bahay |
| **MAMA (Mama Weng)** (42) | **Kulot na buhok**, orange na floral, **apron at sandok** · gray na uniporme sa Saudi |
| **PAPA** | Puting sando, bigote · **naka-saklay** pagkatapos ng aksidente |
| **KIKO** (bunso) | Asul na stripes |
| **Mga kaklase** | Bea at Kim |

## 🌍 Mga set
| Set | Detalye |
|---|---|
| **Kusina** | Tiles at kalan na may LPG, kaldero, rice cooker, dish rack, toyo at suka, sabitan ng sandok, apron sa sabitan, jalousie na may kurtina at halaman, ref na puno ng magnet at drawing ni Kiko, orasan, kalendaryo, family photo, Sto. Niño, beaded curtain papuntang sala, mesa na may floral na plastic at food cover. Araw at gabi. |
| **Kwarto ni Jasmine** | Fairy lights, cork board na may polaroids at Dean's List, poster na "DREAM BIG", salamin, desk na may laptop at lamp, kama na may teddy bear at kuneho, alarm clock, electric fan, uniporme sa sabitan, bintana na may city lights |
| **Bakuran** | Sampayan, batya na may bula, halaman sa lata ng pintura, hollow blocks, bubong ng kapitbahay, tandang |
| **Corridor ng college** | Pinto ng RM 204, bulletin board (Enrollment, Org Fair, Scholarship), basurahang Nabubulok at Di-nabubulok, water dispenser, mga estudyante sa likod |
| **Airport** | Glass wall na may eroplano, sign na Departure at Arrival, railing, trolley na may balikbayan box na "MAMA WENG", mga taong may welcome sign |
| **Kwarto sa Saudi** | Double deck, taped na family photo, maliit na watawat, kalendaryo na may ✕ ("UWI: 730 araw"), rosaryo, bintanang may grills at buwan, aircon, uniporme, balikbayan box na "JASMINE · KIKO", noodles at kettle |
| **Family Day (flashback)** | Covered court, banner, banderitas, lobo, entablado, speakers, mga monobloc |
| **Evacuation center (flashback)** | Basketball board, banner, sampayan, relief boxes, banig, emergency lamp, ulan |
| **Phone inserts** | Generic na short-video app (**walang logo**): video, profile, drafts, video call |

## 🎥 Camera at pacing
- **70 shots, mga 4 na segundo bawat isa**: isang shot bawat linya ng narration, kaya laging may bagong larawan.
- **Iba-ibang anggulo:** wide para sa lugar, over-the-shoulder (malabong ulo sa harap) sa mga usapan, close-up at extreme close-up sa emosyon, high angle sa pagsisisi, low angle sa "Tumayo ako", dutch angle (nakatagilid) sa away at gulo.
- **Laging gumagalaw ang camera:** push-in, pull-back, pan, tracking at bahagyang pag-alog sa sayaw.
- **Detalyadong set:** bawat lugar may sariling props na kita sa likod ng mga character, kahit sa close-up.

## 🎞️ 2D animation notes
- **Plant at payoff:** sandok bilang mikropono (2a) → kinuha ni Jasmine ang sandok (6b); "Para sa anak kong maganda!" (1b) → "Para sa Mama kong maganda" (6d); sayaw sa evacuation center (5e) → sayaw sa airport (6g).
- **Walang namamatay.** OFW ang tema, kaya malakas sa shares.
- **Walang captions**: ang tanging text ay ang mga phone screen, ang mga bayarin at ang pisara.

---
"""

FOOTER = """
---

## 🔊 Musika at audio
- **Musika:** original na upbeat na tugtog para sa sayaw ni Mama (paulit-ulit na motif), nagiging mabagal na piano sa pag-alis at sa mga draft, tapos bumabalik nang buo sa sayaw ng pamilya.
- **Ducking:** hihina ang musika tuwing may salita.
- **SFX:** kaldero at sandok, tawanan sa campus, notification, eroplano, sigaw ng amo (malayo), pop ng video call.

## 📣 Para sa pag-post
- **Title:** "Nahihiya ako sa nanay kong nagti-TikTok… hanggang sa makita ko ang drafts niya"
- **Caption:** "Para sa lahat ng may nanay na ‘cringe’ 💃🤍 Habang nandiyan pa sila, sumayaw ka kasama nila. #SiMamaAtAngTikTok #OFW #KwentongPinoy"
- **Comment bait:** "I-tag ang nanay mong laging nagpo-post tungkol sa’yo. 😂👇"

## ✅ Crew check
- [x] Hook sa unang 6 s
- [x] Relatable sa babae, 18–24: college, hiya sa magulang, OFW na nanay
- [x] Walang namamatay; walang brand logo
- [x] Walang captions
- [x] Aral sa dulo
"""

def md():
    out = [HEADER]; cur = None
    for s in S:
        if s["seq"] != cur:
            cur = s["seq"]; out.append(f"\n## SEQUENCE {cur} · {SEQ[cur]}\n")
        fb = " · **ALAALA (sepia)**" if s.get("fb") else ""
        out.append(f"### {s['id']} · {tc(s['t0'])}–{tc(s['t1'])} (F{fr(s['t0'])}–F{fr(s['t1'])-1}){fb}\n")
        out.append(f"![{s['id']}](images_tiktok/2d/out/{s['id']}.png)\n")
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
    pages = ["Hook · Ang cringe na nanay · Nakakahiya ka na", "Ang pag-alis · Wala si Mama", "Ang mga draft · Ang sayaw"]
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
document.getElementById('root').innerHTML=`<div class="sheet"><h1>Si Mama at ang TikTok 💃</h1><p class="sub">Storyboard (2D) · Page ${page} of ${total} · ${pages[page-1]} · 9:16 · ≈5:00 · 70 shots · original na musika</p><div class="grid">${list.map(sh=>`<div class="cell"><img src="2d/out/${sh.id}.png"><div class="tag"><span>SHOT ${sh.id}${sh.fb?'<span class="fbmark">ALAALA</span>':''}</span><span class="t">${sh.time}</span></div><p class="d"><b>${sh.title}</b><br>🎥 ${sh.cam}</p><p class="vo">${sh.vo}</p></div>`).join('')}</div></div>`;
</script></body></html>
"""

if __name__ == "__main__":
    assert abs(S[-1]["t1"] - 300) < .3
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < .05, (a["id"], b["id"])
    open(os.path.join(SB, "si-mama-at-ang-tiktok.md"), "w").write(md())
    open(os.path.join(HERE, "storyboard.html"), "w").write(html())
    print(len(S), "shots ok")
