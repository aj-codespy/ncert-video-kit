"""Narration + music + sound effects -> public/audio/mix.m4a

Every sound effect is made here by code (no sound files, nothing to license) and is placed on a spoken word by sounds.json, e.g.
  {"on": "3:waves", "plus": 0.2, "play": "bell", "with": [392, 1.4], "gain": 0.4, "pan": -0.3}
  "on" is line:word, line:start, line:end, or line:word#2 for the second time the line says it. "times" and "every" repeat it.
"""
import json, os, re, subprocess, unicodedata, wave
import numpy as np

SR = 48000
T0 = json.load(open('data/timing.json', encoding='utf8'))
film = json.load(open('film.json', encoding='utf8'))
cues = json.load(open('sounds.json', encoding='utf8')) if os.path.exists('sounds.json') else []
if T0['draft']:
    raise SystemExit('The timing is still a draft. Record the voice and run the time step first.')
D = T0['length']; N = int(D * SR); LINES = T0['lines']
rng = np.random.default_rng(5)
norm = lambda x: ''.join(c for c in unicodedata.normalize('NFC', x.lower()) if unicodedata.category(c)[0] in 'LNM')
db = lambda a, b: 20 * np.log10(max(1e-9, np.sqrt((a ** 2).mean())) / max(1e-9, np.sqrt((b ** 2).mean())))
vo = np.load('work/voice.npy')[:N]; vo = np.pad(vo, (0, N - len(vo)))


def when(on):
    line, _, word = str(on).partition(':')
    line = int(line)
    if line >= len(LINES): raise SystemExit(f'sounds: there is no line {line}')
    if word in ('', 'start'): return LINES[line]['a']
    if word == 'end': return LINES[line]['b']
    word, _, n = word.partition('#')
    hits = [t for l, w, t in T0['words'] if l == line and norm(w) == norm(word)]
    if len(hits) < int(n or 1): raise SystemExit(f'sounds: line {line} does not say "{on}". It says: {LINES[line]["text"]}')
    return hits[int(n or 1) - 1]


# ---- the sound effects ----
def T(d): return np.arange(max(1, int(d * SR))) / SR
def noise(t): return rng.standard_normal(len(t))
def band(y, lo, hi):
    n = len(y) + 4096; f = np.fft.rfftfreq(n, 1 / SR) + 1e-9
    return np.fft.irfft(np.fft.rfft(y, n) / np.sqrt((1 + (lo / f) ** 4) * (1 + (f / hi) ** 4)), n)[:len(y)]
def whoosh(d=.6, lo=300, hi=3500):
    lo, hi, t = min(lo, 700), max(hi, 1300), T(d); n, k = noise(t), t / d
    return (band(n, lo, 900) * (1 - k) + band(n, 900, hi) * k) * np.sin(np.pi * k) ** 2 * .5
def pop(f=520, d=.13): t = T(d); return np.sin(2 * np.pi * (f * t + f * 1.6 * t * t / d / 2)) * np.exp(-t * 28) * .5
def boom(d=.9, f=62): t = T(d); return np.sin(2 * np.pi * (f * t + 30 * (1 - np.exp(-t * 18)) / 18 * 1.5)) * np.exp(-t * 5.5) * .9
def bell(f=1046, d=1.2): t = T(d); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4) * .2
def ding(f=880): return bell(f, 1.3)
def crack(): t = T(.4); return band(noise(t), 900, 6000) * np.exp(-t * 22) * .5
def rise(d=1): t = T(d); return band(noise(t), 400, 5000) * (t / d) ** 2 * .35
def wind(d=3, lo=250, hi=1400):
    t = T(d); lfo = .6 + .4 * np.sin(2 * np.pi * .37 * t + 1) * np.sin(2 * np.pi * .9 * t)
    return band(noise(t), lo, hi) * lfo * np.minimum(1, np.minimum(t / .6, (d - t) / .7)) * .45
def blub(f=180, d=.16): t = T(d); return np.sin(2 * np.pi * (f * t + f * 3.2 * t * t / d / 2)) * np.sin(np.pi * t / d) * .5
def fizz(d=1): t = T(d); return band(noise(t), 3500, 11000) * (.35 + .65 * (rng.random(len(t) // 600 + 1) > .5).repeat(600)[:len(t)]) * np.sin(np.pi * t / d) ** .5 * .22
def splat(d=.5): t = T(d); return band(noise(t), 150, 1400) * np.exp(-t * 11) * .8 + np.sin(2 * np.pi * (190 * t - 120 * t * t)) * np.exp(-t * 9) * .5
def growl(d=1.2, f=62):
    t = T(d); p = 2 * np.pi * np.cumsum(f + 16 * np.sin(2 * np.pi * 2.3 * t) + 9 * np.sin(2 * np.pi * 7 * t)) / SR
    return band(np.sign(np.sin(p)) * (.6 + .4 * np.sin(2 * np.pi * 19 * t)), 70, 650) * np.sin(np.pi * t / d) ** .7 * .6
def snip(): t = T(.09); a = band(noise(t), 4000, 12000) * np.exp(-t * 60); return np.concatenate([a, np.zeros(int(.05 * SR)), a * 1.2]) * .6
def slurp(d=.5): t = T(d); return band(noise(t), 500, 2600) * np.sin(np.pi * t / d) ** 2 * (.6 + .4 * np.sin(2 * np.pi * 31 * t)) * .5
def tick(): t = T(.05); return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 90) * .4
def creak(d=.6): t = T(d); return band(np.sign(np.sin(2 * np.pi * np.cumsum(90 + 60 * t / d + 25 * np.sin(2 * np.pi * 3 * t)) / SR)), 300, 2200) * np.sin(np.pi * t / d) * .22
def shiver(d=.8): t = T(d); return bell(2093, d) * (.6 + .4 * np.sin(2 * np.pi * 17 * t))


SOUNDS = {f.__name__: f for f in (whoosh, pop, boom, bell, ding, crack, rise, wind, blub, fizz, splat, growl, snip, slurp, tick, creak, shiver)}
fx = np.zeros((N, 2), np.float32)


def put(t, y, g=1.0, pan=0.0):
    s = int(t * SR)
    if s < 0: y, s = y[-s:], 0
    if s >= N: return
    y = y[:N - s]
    fx[s:s + len(y), 0] += y * g * (1 - max(0, pan)); fx[s:s + len(y), 1] += y * g * (1 + min(0, pan))


for l in LINES[1:]:                                          # the scene change, at the moment Film.tsx wipes
    put(l['a'] - .30, whoosh(), .45); put(l['a'] - .06, pop(330, .18), .35)
for c in cues:
    if c['play'] not in SOUNDS: raise SystemExit(f"sounds: no sound called \"{c['play']}\". There is: {', '.join(SOUNDS)}")
    for k in range(c.get('times', 1)):
        put(when(c['on']) + c.get('plus', 0) + k * c.get('every', .3), SOUNDS[c['play']](*c.get('with', [])), c.get('gain', .5), c.get('pan', 0))

# ---- the music ----
mu = np.zeros((N, 2), np.float32)
if os.path.exists('work/music.bin'):
    def music(*f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'work/music.bin', *f, '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    m = music(); e = np.sqrt((m[:len(m) // 4800 * 4800].reshape(-1, 4800, 2) ** 2).mean((1, 2)))
    last = np.nonzero(e > .02 * e.max())[0][-1] * .1 + .1
    rate = min(1.06, max(.94, last / (D - 1.2)))             # a small stretch, so the final chord lands at the end of the film
    m = music('-af', f'atempo={rate:.5f}')[:N]; mu[:len(m)] = m
    mu *= .1 / np.sqrt((mu ** 2).mean())
    end = last / rate
    print(f'music plays until {end:.0f} s of {D:.0f} s' + ('   <- it ends early: ask for a longer piece' if end < D - 6 else ''))
    for d in film.get('music', {}).get('dips', []):          # quiet moments: {"from": "3:how", "to": "3:end", "level": 0.35}
        t = np.arange(N) / SR; a, b = when(d['from']) - .2, when(d['to']) + .3
        mu *= (1 - (1 - d.get('level', .4)) * np.clip(np.minimum((t - a) / .25, (b - t) / .25), 0, 1))[:, None]
else:
    print('No music yet (work/music.bin): mixing the voice and the sounds only.')

# ---- the balance: the voice always sits at least 8.7 dB above everything else ----
env = np.convolve(np.abs(vo), np.ones(9600) / 9600, 'same'); talk = np.clip(env / .04, 0, 1)
bed = mu * (1 - .55 * talk)[:, None] * .62 + fx * (.62 * (1 - .3 * talk))[:, None]
G = np.ones(N)
for l in LINES:
    a, b = int(l['a'] * SR), int(l['b'] * SR); r = db(vo[a:b], bed[a:b].mean(1))
    if r < 8.7: G[a:b] = 10 ** ((r - 8.7) / 20)
k = int(.25 * SR); G = np.convolve(np.pad(G, k, 'edge'), np.ones(k) / k, 'same')[k:-k]; bed = bed * G[:, None]
y = vo[:, None] + bed; f = int(1.6 * SR); y[-f:] *= np.linspace(1, 0, f)[:, None]
y *= 10 ** (-18 / 20) / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05) * .95
os.makedirs('public/audio', exist_ok=True)
w = wave.open('work/mix.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'work/mix.wav', '-c:a', 'aac', '-b:a', '224k', '-movflags', '+faststart', 'public/audio/mix.m4a'], check=True)
T0['audio'] = True
json.dump(T0, open('data/timing.json', 'w', encoding='utf8'), ensure_ascii=False)
r = [round(float(db(vo[int(l['a'] * SR):int(l['b'] * SR)], bed[int(l['a'] * SR):int(l['b'] * SR)].mean(1))), 1) for l in LINES]
print(f'loudest point {np.abs(y).max():.2f}; voice above the rest: {min(r)} to {max(r)} dB' + ('' if min(r) > 8 else '   <- too close: turn some sounds down'))
