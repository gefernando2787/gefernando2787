# line length + mouth opening (50 per second) + speech activity for captions, from vo/lines -> ../images_terms/2d/tep2_voice.js and voice.json
import json, numpy as np, scipy.io.wavfile as wf
V, A = {}, {}
for k in json.load(open('cuts.json')):
    y = wf.read(f'vo/lines/{k}.wav')[1] / 32768.; e = np.array([np.sqrt((y[i * 480:(i + 1) * 480] ** 2).mean()) for i in range(len(y) // 480)]); act = e > max(.006, .06 * np.percentile(e, 95)); A[k] = [round(float(v), 3) for v in np.cumsum(act) / act.sum()]
    q = np.clip(e / np.percentile(e, 95), 0, 1) ** .7 * act; q = np.convolve(q, [.25, .5, .25], 'same')[::2]; V[k] = [round(len(y) / 48000, 2), [round(float(v), 2) for v in q]]
open('../images_terms/2d/tep2_voice.js', 'w').write('// made by video_tod_ep2/mouth.py: [line length, mouth opening 50 per second] from the recorded voices\nexport const VO = ' + json.dumps(V, separators=(',', ':')) + ';\n'); json.dump(A, open('voice.json', 'w'))
