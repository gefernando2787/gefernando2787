# The finale's take came in three files (sequences 1-3, 4-6, 7-9): read as one, with a second of silence between them.
import subprocess, numpy as np
def take(sr):
    p = []
    for i in (1, 2, 3): p += [np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'vo/raw{i}.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32), np.zeros(sr, np.float32)]
    return np.concatenate(p)
