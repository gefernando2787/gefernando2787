# independent check: a voice-gender classifier and speech recognition on the finished lines. usage: check_voices.py part of [ids]
import json, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss, torch, warnings; warnings.filterwarnings('ignore'); torch.set_num_threads(1)
from transformers import AutoModelForAudioClassification, AutoFeatureExtractor, pipeline
from voices import FEM, MAL, CUT, SAME
p, n = int(sys.argv[1]), int(sys.argv[2]); ids = (sys.argv[3:] or list(FEM) + list(MAL))[p::n]; M = 'alefiury/wav2vec2-large-xlsr-53-gender-recognition-librispeech'; m = AutoModelForAudioClassification.from_pretrained(M).eval(); fe = AutoFeatureExtractor.from_pretrained(M); fi = [i for i, v in m.config.id2label.items() if v.lower().startswith('f')][0]; asr = pipeline('automatic-speech-recognition', model='openai/whisper-small')
def c(y):
    with torch.no_grad(): return float(torch.softmax(m(**fe(y / np.abs(y).max() * .7, sampling_rate=16000, return_tensors='pt')).logits, -1)[0, fi])
for k in ids:
    y = ss.resample_poly(wf.read(f'vo/lines/{k}.wav')[1] / 32768., 1, 3).astype(np.float32); print(k, CUT[k][3], f'fem={c(y):.2f}', [round(c(y[i:i + 16000]), 1) for i in range(0, max(1, len(y) - 8000), 8000)], '|', CUT[k][4], '|', asr(y.copy(), generate_kwargs={'language': 'tl', 'task': 'transcribe'})['text'], flush=True)
