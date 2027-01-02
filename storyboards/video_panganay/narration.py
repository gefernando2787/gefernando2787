# Scratch narration for "Ang Panganay" using the open Tagalog TTS model facebook/mms-tts-tgl (CC-BY-NC 4.0).
# One file per shot in audio/<shot>.wav (24 kHz mono), plus timeline.json with each shot's duration.
# Replace with the ElevenLabs takes (ang-panganay_narration.txt) for the final cut.
import json, os, sys, numpy as np, torch, scipy.signal as ss, scipy.io.wavfile as wf
from transformers import VitsModel, AutoTokenizer
SR = 24000
# shot, planned seconds, [(voice, text, pause_after_s), ...]
SHOTS = [
 ('1a', 3.5, [('n', 'Sampung taon niyang binuhay ang buong pamilya.', .2)]),
 ('1b', 3.5, [('n', 'Ngayon, sinabi niyang titigil na siya.', .35), ('n', 'At tinawag siyang madamot.', 0)]),
 ('2a', 4, [('n', 'Si Carla.', .3), ('n', 'Panganay sa apat na magkakapatid.', 0)]),
 ('2b', 4, [('n', 'Bente kwatro siya nang umalis papuntang Dubai, para maglinis ng mga kwarto sa hotel.', 0)]),
 ('3a', 5, [('n', 'Siya ang nagpaaral kay Jun, na engineer na ngayon.', .25), ('n', 'Kay Bea, na nurse na.', 0)]),
 ('3b', 5, [('n', 'Pero ang graduation nila.', .4), ('n', 'napanood lang niya sa cellphone.', 0)]),
 ('4a', 5, [('n', 'Siya ang nagpagawa ng bahay.', .25), ('n', 'Mula sa yerong tagpi tagpi, naging dalawang palapag na bato.', 0)]),
 ('4b', 4, [('n', 'Pero kahit isang gabi, hindi pa niya natutulugan.', 0)]),
 ('5a', 4, [('n', 'Siya rin ang nagbayad ng utang ni Tatay.', 0)]),
 ('5b', 4, [('n', 'Tatlong daang libo.', .3), ('n', 'Hulog hulog, hanggang matapos.', 0)]),
 ('6a', 5, [('n', 'Sa Dubai, kasya ang buhay niya sa isang double deck.', 0)]),
 ('6b', 4, [('n', 'Noodles sa hapunan.', .2), ('n', 'Walang handa tuwing birthday.', .3), ('n', 'Lahat, ipinapadala.', 0)]),
 ('7a', 4, [('n', 'Hanggang isang gabi, tiningnan niya ang sarili niyang ipon.', 0)]),
 ('7b', 4, [('n', 'Trenta y kwatro na siya.', .35), ('n', 'Halos wala siyang naitabi.', 0)]),
 ('8a', 4, [('n', 'Kaya tumawag siya.', 0)]),
 ('8b', 5, [('c', 'Ma. simula next month, kalahati na lang po ang maipapadala ko.', .3), ('c', 'Mag iipon na rin po ako para sa sarili ko.', 0)]),
 ('9a', 3, [('n', 'Tumahimik ang linya.', 0)]),
 ('9b', 6, [('m', 'Madamot ka na ngayon?', .15), ('m', 'Utang na loob mo yan sa amin!', .15), ('m', 'Kami ang nagpalaki sa iyo!', 0)]),
 ('10a', 4.5, [('n', 'Kinagabihan, sunod sunod ang chat.', .25), ('n', 'Ate, paano na tuition ni bunso?', 0)]),
 ('10b', 4.5, [('n', 'Nagbago ka na, Carla.', .25), ('n', 'Nakalimot ka na sa pinanggalingan mo.', 0)]),
 ('11a', 5, [('n', 'Hindi siya nakatulog.', .2), ('n', 'Tinitigan niya ang lumang litrato.', 0)]),
 ('11b', 5, [('n', 'Siyam na taon siya rito, karga ang mga kapatid niya.', .3), ('n', 'Bata pa lang.', .3), ('n', 'panganay na.', 0)]),
 ('12a', 5, [('n', 'Sa probinsya, gising din si Nanay.', .2), ('n', 'Hawak ang parehong litrato.', 0)]),
 ('12b', 5, [('n', 'Hindi siya galit.', .3), ('n', 'takot siya.', .3), ('n', 'Hindi niya alam kung paano sila mabubuhay nang wala ang padala.', 0)]),
 ('13a', 4, [('n', 'Sa wakas, nag type si Carla.', 0)]),
 ('13b', 4, [('c', 'Ma, mahal ko kayo.', .35), ('c', 'Pero gusto ko rin pong mabuhay.', .4), ('n', 'Sent.', 0)]),
 ('14', 6, [('n', 'Ikaw, tama ba si Carla?', .35), ('n', 'O dapat tumulong pa rin siya?', .35), ('n', 'I comment mo.', 0)]),
]
VOICE = {'n': dict(rate=1.0, pitch=1.0, seed=3, gain=1.0), 'c': dict(rate=1.0, pitch=1.07, seed=11, gain=1.0), 'm': dict(rate=1.02, pitch=.9, seed=7, gain=1.15)}
model = VitsModel.from_pretrained('facebook/mms-tts-tgl'); tok = AutoTokenizer.from_pretrained('facebook/mms-tts-tgl')
def say(text, v):
    p = VOICE[v]; model.speaking_rate = p['rate']; torch.manual_seed(p['seed'])
    with torch.no_grad(): y = model(**tok(text, return_tensors='pt')).waveform[0].numpy().astype(np.float64)
    y = ss.resample_poly(y, 3, 2)  # 16k -> 24k
    if p['pitch'] != 1.0:  # pitch shift keeping duration: resample then time-stretch back via overlap-add
        n = int(len(y) / p['pitch']); y2 = ss.resample(y, n)  # pitch*, shorter/longer
        win = 1024; hop_out = 256; hop_in = hop_out * len(y2) / len(y); out = np.zeros(len(y) + win); w = np.hanning(win); norm = np.zeros_like(out)
        for i in range(0, len(y) - win, hop_out):
            j = int(i * len(y2) / len(y)); seg = y2[j:j + win]
            if len(seg) < win: break
            out[i:i + win] += seg * w; norm[i:i + win] += w
        y = out[:len(y)] / np.maximum(norm[:len(y)], 1e-3)
    # trim silence
    a = np.abs(y); th = a.max() * .02; idx = np.where(a > th)[0]; y = y[max(0, idx[0] - 240): idx[-1] + 480]
    return y / (np.abs(y).max() + 1e-9) * .85 * p['gain']
os.makedirs('audio', exist_ok=True)
LEAD, TAIL = .2, .3; t = 0; timeline = []
for sid, planned, lines in SHOTS:
    parts = []
    for v, text, pause in lines: parts += [say(text, v), np.zeros(int(pause * SR))]
    y = np.concatenate(parts); speech = len(y) / SR
    dur = round(max(planned, LEAD + speech + TAIL), 2)
    full = np.zeros(int(dur * SR)); full[int(LEAD * SR): int(LEAD * SR) + len(y)] = y
    wf.write(f'audio/{sid}.wav', SR, (np.clip(full, -1, 1) * 32767).astype(np.int16))
    timeline.append(dict(id=sid, start=round(t, 2), dur=dur, speech=round(speech, 2))); t += dur
    print(sid, planned, round(speech, 2), dur)
json.dump(dict(total=round(t, 2), shots=timeline), open('timeline.json', 'w'), indent=1)
print('TOTAL', round(t, 2))
