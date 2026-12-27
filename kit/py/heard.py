"""Compares what the listening model heard with the script. No model in here, so it can be tested for free.

The voice sometimes leaves out the last short sentence of a line while its own transcript says it is there.
So words that nobody heard are an error, and one word heard as another is only a note."""
import difflib, re, unicodedata

norm = lambda x: ''.join(c for c in unicodedata.normalize('NFC', x.lower()) if unicodedata.category(c)[0] in 'LNM')
like = lambda x, y: difflib.SequenceMatcher(None, x, y, autojunk=False).ratio()
NUMBER = re.compile(r'\d|^(zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen|(twen|thir|for|fif|six|seven|eigh|nine)ty.*|'
                    r'hundreds?|thousands?|lakhs?|crores?|millions?|billions?|and|point|half|quarters?|past|to|first|second|third|\w+th)$')
# the model writes signs where the narrator says words
SAYS = [(r'(\d)\s*%', r'\1 percent '), (r'[₹]\s*([\d.,]+)', r'\1 rupees '), (r'\$\s*([\d.,]+)', r'\1 dollars '), (r'£\s*([\d.,]+)', r'\1 pounds '), (r'°\s*c\b', ' degrees celsius '), (r'°', ' degrees '),
        (r'\bkm/h\b|\bkmph\b', ' kilometres per hour '), (r'\bm/s\b', ' metres per second '), (r'(?<!\w)[-−](?=\d)', ' minus '), (r'\+', ' plus '), (r'=', ' equals '),
        (r'×|(?<=\d)\s*x\s*(?=[-−\d])|^\s*x\s*$', ' times '), (r'÷', ' divided by '), (r'&', ' and ')]


def split(word):
    """One word from the model -> the plain words a narrator says: "40%" -> 40, percent"""
    w = word.lower()
    for a, b in SAYS:
        w = re.sub(a, b, w)
    return [n for n in map(norm, w.split()) if n]


def align(x, y, english=True):
    """Which script words (x) have something in the heard words (y). For each: 'heard', 'other' (heard as another word) or None (not there)."""
    n, m = len(x), len(y)
    if n == m == 1:
        number = re.search(r'\d', y[0]) and NUMBER.search(x[0])                              # "ten" is written as 10
        return ['heard' if number or like(x[0], y[0]) >= .5 else 'other']                    # one word for one word: misheard, not missing
    best = {(n, m): (0, None)}
    for i in range(n, -1, -1):
        for j in range(m, -1, -1):
            if (i, j) == (n, m):
                continue
            c = []
            if i < n:
                c.append((1 + best[i + 1, j][0], (1, 0, None)))
            if j < m:
                c.append((.3 + best[i, j + 1][0], (0, 1, None)))
            for p in range(1, min(8, n - i) + 1):
                for q in range(1, min(4, m - j) + 1):
                    a, b = ''.join(x[i:i + p]), ''.join(y[j:j + q])
                    if re.search(r'\d', b) and all(NUMBER.search(w) for w in x[i:i + p]) or not english and re.search(r'\d', b) and p < 5:
                        cost, kind = .1, 'heard'
                    elif p > 4 or not .5 <= len(b) / len(a) <= 2:                         # "relaxes" is not in "her"
                        continue
                    elif (r := like(a, b)) >= .5 and (p == 1 or q == 1 or r >= .6):
                        cost, kind = 1 - r, 'heard'
                    elif p == q == 1:
                        cost, kind = .8, 'other'
                    else:
                        continue
                    c.append((cost + best[i + p, j + q][0], (p, q, kind)))
            best[i, j] = min(c, key=lambda v: v[0])
    out, i, j = [], 0, 0
    while (i, j) != (n, m):
        p, q, kind = best[i, j][1]
        out += [kind] * p
        i, j = i + p, j + q
    return out


def match(text, near, english=True):
    """near: [time, plain word] as heard. Gives the script's words, their times, single words that sound wrong, and the stretches nobody heard: (from, to)."""
    said = [w for w in text.split() if norm(w)]
    x, at, state, odd = [norm(w) for w in said], [None] * len(said), ['heard'] * len(said), []
    for op, a, b, c, d in difflib.SequenceMatcher(None, x, [w for _, w in near], autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(b - a):
                at[a + k] = near[c + k][0]
        elif op != 'insert':
            if op == 'replace':
                at[a] = near[c][0]
            state[a:b] = align(x[a:b], [w for _, w in near[c:d]], english)
            u, v = ''.join(x[a:b]), ''.join(w for _, w in near[c:d])
            if len(u) > 4 and not re.search(r'\d', v) and like(u, v) < .75:               # numbers and spellings are fine
                odd.append((a, b, f"\"{' '.join(said[a:b])}\" was heard as \"{v or 'nothing'}\""))
    gone, a = set(), 0
    for k in range(len(said) + 1):                                                        # two or more words in a row
        if k == len(said) or state[k] is not None:
            if k - a >= 2:
                gone.update(range(a, k))
            a = k + 1
    a = 0
    for k, w in enumerate(said):                                                          # a whole sentence, or nearly
        if k == len(said) - 1 or re.search(r'[.!?।॥]["\'”’)]*$', w):
            s = range(a, k + 1)
            one = [state[q] for q in s if state[q] != 'heard'] == ['other']
            if state[k] != 'heard' and len(s) == 1 or len(s) > 1 and not one and sum(len(x[q]) for q in s if state[q] == 'heard') < .4 * sum(len(x[q]) for q in s):
                gone.update(s)
            a = k + 1
    runs = []
    for k in sorted(gone):
        if runs and runs[-1][1] == k:
            runs[-1][1] = k + 1
        else:
            runs.append([k, k + 1])
    return said, at, odd, [tuple(r) for r in runs]


def line(text, near, again, english=True):
    """again(): hears this line once more by itself, because the model can skip words in a long recording. Only what is missing both times is missing."""
    said, at, odd, gone = match(text, near, english)
    if odd or gone or at.count(None) > 2:
        _, at2, odd2, gone2 = match(text, again(), english)
        gone = [g for g in gone2 if any(g[0] < h[1] and h[0] < g[1] for h in gone)]
        if at2.count(None) < at.count(None) or len(odd2) < len(odd):
            at, odd = at2, odd2
    return said, at, [o[2] for o in odd if not any(o[0] < g[1] and g[0] < o[1] for g in gone)], [' '.join(said[a:b]) for a, b in gone]
