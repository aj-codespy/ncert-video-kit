"""Listens to the finished sound and compares it with the script, word by word."""
import difflib, json, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel

src = sys.argv[1] if len(sys.argv) > 1 else 'public/audio/mix.m4a'
film = json.load(open('film.json', encoding='utf8')); lang = film.get('language', 'en')
norm = lambda x: ''.join(c for c in unicodedata.normalize('NFC', x.lower()) if unicodedata.category(c)[0] in 'LNM')
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout, np.float32)
m = WhisperModel('small.en' if lang == 'en' else 'small', device='cpu', compute_type='int8', cpu_threads=4)
heard = [norm(w) for s in m.transcribe(a, language=lang, beam_size=1, condition_on_previous_text=False)[0] for w in s.text.replace('-', ' ').split() if norm(w)]
said = [norm(w) for l in json.load(open('data/timing.json', encoding='utf8'))['lines'] for w in l['text'].replace('-', ' ').split() if norm(w)]
d = difflib.SequenceMatcher(None, said, heard, autojunk=False)
print(f'{sum(x.size for x in d.get_matching_blocks())} of {len(said)} script words heard clearly over the music')
for op, a1, a2, b1, b2 in d.get_opcodes():
    if op != 'equal': print(f"  script: {' '.join(said[a1:a2]) or '-'}   heard: {' '.join(heard[b1:b2]) or '-'}")
