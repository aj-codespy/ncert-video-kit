"""Lays the recorded lines out in time and finds when every word is spoken -> data/timing.json

  python timing.py            uses the recordings in work/voice
  python timing.py --draft    no recordings: guesses the times from the word count, so scenes can be built for free
  python timing.py --ok 4,7   a person listened to lines 4 and 7, and every word is there

Stops with an error, after writing its files, when a sentence or two words in a row were not heard.
"""
import json, os, subprocess, sys
import numpy as np
from heard import line, norm, split

SR = 24000
film = json.load(open('film.json', encoding='utf8'))
script = [l.strip() for l in open('script.txt', encoding='utf8') if l.strip()]
pauses, speed = film.get('pauses', {}), film.get('speed', 1.05)
gap = lambda i: pauses.get(str(i), pauses.get('default', .7))
TAIL = film.get('ending', 5.5)
WPM = 156                                      # words a minute at speed 1, measured on 36 films (kit/lib.mjs uses the same number)


def save(lines, words, length, draft, missing=()):
    os.makedirs('data', exist_ok=True)
    json.dump(dict(length=length, draft=draft, audio=False, **(dict(missing=missing) if missing else {}), lines=lines, words=words), open('data/timing.json', 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{len(lines)} lines, {len(words)} words, film length {length:.0f} s' + (' (draft guess)' if draft else ''))


def option(name):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv[:-1] else None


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


def listen(vo16, lang):
    """-> hear(from, to): [time, word] in that part of the narration"""
    if '--heard' in sys.argv:                                                 # npm test: made-up words instead of the model
        fake = json.load(open(option('--heard'), encoding='utf8'))
        return lambda a=0, b=1e9: [(t, n) for t, w in fake if a <= t <= b for n in split(w)]
    from faster_whisper import WhisperModel
    m = WhisperModel('small.en' if lang == 'en' else 'small', device='cpu', compute_type='int8', cpu_threads=4)
    digits = [i for t, i in m.hf_tokenizer.get_vocab().items() if not t.startswith('<|') and any(c.isdigit() or c in '%$£€₹' for c in t)]   # numbers are then written as words, like in the script

    def hear(a=0, b=None):
        part = vo16[int(a * 16000):int(b * 16000) if b else None]
        ways = [[-1, *digits], [-1]] if b else [[-1, *digits]]                    # one line by itself: both ways, because without digits it sometimes gives up at a number
        found = [m.transcribe(part, language=lang, beam_size=1, word_timestamps=True, suppress_tokens=x, condition_on_previous_text=False)[0] for x in ways]
        return max(([(w.start + a, n) for s in f for w in s.words for n in split(w.word)] for f in found), key=len)
    return hear


def spoken_words(lines, vo16):
    """Listens to the narration, then gives every SCRIPT word its time (so numbers and spellings always match the script)."""
    lang = film.get('language', 'en')
    hear = listen(vo16, lang)
    heard = hear()
    words, odd, missing = [], [], []
    for i, l in enumerate(lines):
        near = [(t, w) for t, w in heard if max(l['a'] - .6, lines[i - 1]['b'] - .1 if i else 0) <= t <= l['b'] + .1]
        said, at, wrong, gone = line(l['text'], near, lambda: hear(max(0, l['a'] - .15), l['b'] + .2), lang == 'en')
        odd += [f'line {i}: {o}' for o in wrong]
        missing += [[i, g] for g in gone]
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
    return words, missing


def report(missing):
    """The last thing on the screen, and an error: nobody should build scenes on a line with a hole in it."""
    name = os.path.basename(os.getcwd())
    print(f'\n✗ {len(missing)} place(s) in the script were NOT SPOKEN. The times are written, but do not build on them yet.\n')
    for i in sorted({i for i, _ in missing}):
        print(f'✗ line {i}: not heard: ' + ', '.join(f'"{g}"' for k, g in missing if k == i))
        print(f'    record work/voice/{i:02d}.wav again' if os.path.exists(f'work/voice/{i:02d}.wav') else f'    npm run film -- voice {name} --redo {i}')
    print(f'\nThen: npm run film -- time {name}      Again, until nothing is missing.')
    print(f'Only when a person has listened to a line and every word is there: npm run film -- time {name} --ok <line>')
    sys.exit(1)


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
    words, missing = spoken_words(lines, np.clip(vo[::3] * 2, -1, 1))
    ok = {int(x) for x in (option('--ok') or '').split(',') if x.strip().isdigit()}
    missing = [m for m in missing if m[0] not in ok]
    save(lines, words, length, False, missing)
    if missing:
        report(missing)


if __name__ == '__main__':
    draft() if '--draft' in sys.argv else recorded()
