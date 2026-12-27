"""Lays the recorded lines out in time and finds when every word is spoken -> data/timing.json

  python timing.py            uses the recordings in work/voice
  python timing.py --draft    no recordings: guesses the times from the word count, so scenes can be built for free
"""
import difflib, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np

SR = 24000
film = json.load(open('film.json', encoding='utf8'))
script = [l.strip() for l in open('script.txt', encoding='utf8') if l.strip()]
pauses, speed = film.get('pauses', {}), film.get('speed', 1.05)
norm = lambda x: ''.join(c for c in unicodedata.normalize('NFC', x.lower()) if unicodedata.category(c)[0] in 'LNM')
gap = lambda i: pauses.get(str(i), pauses.get('default', .7))
TAIL = film.get('ending', 5.5)
WPM = 156                                      # words a minute at speed 1, measured on 36 films (kit/lib.mjs uses the same number)


def save(lines, words, length, draft):
    os.makedirs('data', exist_ok=True)
    json.dump(dict(length=length, draft=draft, audio=False, lines=lines, words=words), open('data/timing.json', 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{len(lines)} lines, {len(words)} words, film length {length:.0f} s' + (' (draft guess)' if draft else ''))


def draft():
    t, lines, words = .5, [], []
    for i, x in enumerate(script):
        ws = x.split()
        d = len(ws) / (WPM * speed) * 60
        total = sum(len(w) + 2 for w in ws)
        at = t
        for w in ws:
            if norm(w):
                words.append([i, w, round(at, 2)])
            at += d * (len(w) + 2) / total
        lines.append(dict(a=round(t, 3), b=round(t + d, 3), text=x))
        t += d + gap(i)
    save(lines, words, float(int(t + TAIL + .5)), True)


def load(i):
    own, pcm = f'work/voice/{i:02d}.wav', f'work/voice/{i:02d}.pcm'
    src = ['-i', own] if os.path.exists(own) else ['-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', pcm]
    if src[-1] == pcm and not os.path.exists(pcm):
        raise SystemExit(f'Line {i} has no recording. Run the voice step (or use --draft).')
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *src, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True).stdout, np.float32)


def trim(a):
    """Cuts the silence off both ends and shortens long pauses inside a line."""
    e = np.abs(a)
    on = np.where(e > .02 * e.max())[0]
    a = a[max(0, on[0] - 400):on[-1] + 1200]
    loud = np.convolve(np.abs(a), np.ones(480) / 480, 'same') > .008
    keep, s = np.ones(len(a), bool), None
    for j, v in enumerate([*loud, True]):
        if not v and s is None:
            s = j
        if v and s is not None:
            if j - s > .42 * SR:
                keep[s + int(.21 * SR):j - int(.21 * SR)] = False
            s = None
    return a[keep]


def match(i, text, near):
    """Lines up the script's words with the heard ones: the time of every word it caught, and the stretches that sound wrong."""
    said, odd = [w for w in text.split() if norm(w)], []
    at = [None] * len(said)
    ops = difflib.SequenceMatcher(None, [norm(w) for w in said], [w for _, w in near], autojunk=False).get_opcodes()
    for op, a, b, c, d in ops:
        if op == 'equal':
            for k in range(b - a):
                at[a + k] = near[c + k][0]
        elif op != 'insert':
            if op == 'replace':
                at[a] = near[c][0]
            x, y = norm(''.join(said[a:b])), ''.join(w for _, w in near[c:d])
            if len(x) > 4 and not re.search(r'\d', y) and difflib.SequenceMatcher(None, x, y).ratio() < .75:             # numbers and spellings are fine
                odd.append(f"line {i}: \"{' '.join(said[a:b])}\" was heard as \"{y or 'nothing'}\"")
    return said, at, odd


def spoken_words(lines, vo16):
    """Listens to the narration, then gives every SCRIPT word its time (so numbers and spellings always match the script)."""
    from faster_whisper import WhisperModel
    lang = film.get('language', 'en')
    m = WhisperModel('small.en' if lang == 'en' else 'small', device='cpu', compute_type='int8', cpu_threads=4)
    hear = lambda x, t0: [(w.start + t0, norm(w.word)) for s in m.transcribe(x, language=lang, beam_size=1, word_timestamps=True, condition_on_previous_text=False)[0] for w in s.words if norm(w.word)]
    heard = hear(vo16, 0)
    words, odd = [], []
    for i, l in enumerate(lines):
        near = [(t, w) for t, w in heard if max(l['a'] - .6, lines[i - 1]['b'] - .1 if i else 0) <= t <= l['b'] + .1]
        said, at, wrong = match(i, l['text'], near)
        if wrong or at.count(None) > 2:                                       # it can skip a few words in a long recording: hear this line again by itself
            t0 = max(0, l['a'] - .15)
            again = match(i, l['text'], hear(vo16[int(t0 * 16000):int((l['b'] + .2) * 16000)], t0))
            if again[1].count(None) < at.count(None) or len(again[2]) < len(wrong):
                said, at, wrong = again
        odd += wrong
        if at[0] is None:
            at[0] = l['a']
        known = [(k, t) for k, t in enumerate(at) if t is not None] + [(len(said), l['b'])]
        for (k0, t0), (k1, t1) in zip(known, known[1:]):                      # words it did not catch are spread between their neighbours
            for k in range(k0 + 1, k1):
                at[k] = t0 + (t1 - t0) * (k - k0) / (k1 - k0)
        at[0] = max(at[0], l['a'])
        words += [[i, w, round(float(t), 2)] for w, t in zip(said, at)]
    if odd:
        print('Listen to these places, the voice may be wrong there:')
        print('\n'.join('  ' + o for o in odd))
    return words


def recorded():
    t, lines, takes = .5, [], []
    for i, x in enumerate(script):
        a = trim(load(i))
        d = len(a) / SR
        wpm = len(x.split()) / d * 60
        r = min(1.16, max(.97, 150 / wpm)) if wpm < 150 else max(.95, 152 / wpm) if wpm > 165 else 1.0      # one steady pace
        r *= speed
        d /= r
        takes.append((a, r))
        lines.append(dict(a=round(t, 3), b=round(t + d, 3), text=x))
        t += d + gap(i)
    length, HZ = float(int(t + TAIL + 1)), 48000
    vo = np.zeros(int(length * HZ), np.float32)
    for l, (a, r) in zip(lines, takes):
        y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={r:.4f}', '-f', 'f32le', '-ar', str(HZ), '-ac', '1', '-'],
                                         input=a.astype('<f4').tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
        y *= .11 / np.sqrt((y[np.abs(y) > .01] ** 2).mean())                      # every line equally loud
        y[:200] *= np.linspace(0, 1, 200)
        y[-900:] *= np.linspace(1, 0, 900)
        s = int(l['a'] * HZ)
        y = y[:len(vo) - s]
        vo[s:s + len(y)] += y
    np.save('work/voice.npy', vo)
    save(lines, spoken_words(lines, np.clip(vo[::3] * 2, -1, 1)), length, False)


if __name__ == '__main__':
    draft() if '--draft' in sys.argv else recorded()
