"""Cuts the picture sheets into clean transparent pictures and puts them in public/art.

Edge pixels are un-mixed instead of just made see-through: every edge pixel is a blend of the object's own colour and the
flat background colour, so both the true colour and the true transparency are worked out. That is what removes the green rim.
"""
import json, os, sys
import cv2, numpy as np
from save import save

RAW, OUT = 'work/sheets/', 'public/art/'
disk = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))


def keyness(im, key):
    """How much a pixel looks like the background: high on the flat key colour, near 0 or below on the object."""
    b, g, r = cv2.split(im)
    return g - np.maximum(r, b) if key == 'green' else np.minimum(r, b) - g


def cut(im, key='green'):
    im = im.astype(np.float32)
    b, g, r = cv2.split(im)
    k = keyness(im, key)
    if (k > 120).mean() < .05:
        raise SystemExit(f'This sheet has no flat {key} background. Make it again.')
    kb = float(np.median(k[k > 120]))
    B = np.array([np.median(c[k > .92 * kb]) for c in (b, g, r)], np.float32)          # the exact background colour
    bg = (k > .8 * kb).astype(np.uint8)
    tinted = (g > r * 1.25) & (g > b * 1.25) if key == 'green' else (r > g * 1.25) & (b > g * 1.25)
    close = cv2.dilate(bg, np.ones((61, 61), np.uint8)) > 0
    near = cv2.dilate(bg, disk(11)) | ((k > .12 * kb) & close & (k > 25) & tinted).astype(np.uint8)
    solid = ((k < .05 * kb) | (near == 0)).astype(np.uint8)
    solid = np.where(near > 0, cv2.erode(solid, disk(3)), 1).astype(np.uint8) & (1 - bg)
    # F = the object's own colour just inside the edge, carried outwards to every edge pixel
    w = cv2.blur(solid.astype(np.float32), (5, 5))
    F = np.dstack([cv2.blur(c * solid, (5, 5)) / np.maximum(w, 1e-4) for c in (b, g, r)])
    _, lab = cv2.distanceTransformWithLabels(1 - solid, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    at = np.zeros((lab.max() + 1, 2), np.int32)
    at[lab[solid > 0]] = np.argwhere(solid > 0)
    N = at[lab]
    F = F[N[..., 0], N[..., 1]]
    d = F - B
    a = np.clip(((im - B) * d).sum(2) / np.maximum((d * d).sum(2), 1), 0, 1)            # pixel = a*F + (1-a)*B
    a = np.clip((a - .04) / .92, 0, 1)
    a = np.where(solid > 0, 1, np.where(bg > 0, 0, a)).astype(np.float32)
    C = np.where(solid[..., None] > 0, im, F)
    edge = cv2.dilate(bg, disk(15)) > 0                                                 # background light reflected on the rim
    if key == 'green':
        lim = np.maximum(C[..., 2], C[..., 0]) + 6
        C[..., 1] = np.where(edge & (C[..., 1] > lim), lim, C[..., 1])
    else:
        extra = np.where(edge, np.maximum(np.minimum(C[..., 2], C[..., 0]) - C[..., 1] - 6, 0), 0)
        C[..., 2] -= extra
        C[..., 0] -= extra
    return np.dstack([C, a])


def shrink(c, max_w):
    """Colours are weighted by transparency while shrinking, so no dark or green rim appears."""
    k = min(1, max_w / c.shape[1])
    p = cv2.resize(np.dstack([c[..., :3] * c[..., 3:], c[..., 3:]]), None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
    return np.dstack([p[..., :3] / np.maximum(p[..., 3:], 1e-3), p[..., 3:] * 255])


def rim(c, key):
    """Background colour left on the edge pixels (0 = none, above about 8 can be seen)."""
    a = c[..., 3] / 255
    e = (a > .1) & (a < .95)
    return round(float(np.maximum(keyness(c[..., :3], key), 0)[e].mean()), 1) if e.any() else 0.0


def peel(c, px):
    """Takes a thin dark outline off the outside."""
    d = cv2.distanceTransform((c[..., 3] > .5).astype(np.uint8), cv2.DIST_L2, 5)
    c = c.copy()
    c[..., 3] = np.minimum(c[..., 3], np.clip((d - px) / 1.8, 0, 1))
    return c


def items(s, art, report):
    key, names = s.get('key', 'green'), [x['name'] for x in s['items']]
    im = cv2.imread(f"{RAW}{s['name']}.png")
    if im is None:
        raise SystemExit(f"work/sheets/{s['name']}.png is missing. Run the pictures step first.")
    c = cut(im, key)
    if s.get('peel'):
        c = peel(c, s['peel'] * im.shape[1] / 1500)
    m = cv2.dilate((c[..., 3] > .5).astype(np.uint8), disk(9))
    n, lab, st, ce = cv2.connectedComponentsWithStats(m)
    ok = [i for i in range(1, n) if st[i, 4] > s.get('smallest', .002) * m.size]
    rows = s.get('rows', 1)
    ok.sort(key=lambda i: (int(ce[i][1] / im.shape[0] * rows), ce[i][0]))
    if len(ok) != len(names):
        v = im.copy()
        for q, i in enumerate(ok):
            x, y, w, h = st[i, :4]
            cv2.rectangle(v, (x, y), (x + w, y + h), (0, 0, 255), 6)
            cv2.putText(v, str(q + 1), (x + 10, y + 70), 0, 2.4, (0, 0, 255), 6)
        save('work/check/parts.jpg', cv2.resize(v, None, fx=.5, fy=.5))
        raise SystemExit(f"Sheet \"{s['name']}\": found {len(ok)} separate items but {len(names)} are listed. Look at work/check/parts.jpg. "
                         'Two items touching, or one in two pieces: make the sheet again, or fix "items", "rows" or "smallest".')
    for nm, i in zip(names, ok):
        x, y, w, h = st[i, :4]
        ys, xs = slice(max(y - 8, 0), y + h + 8), slice(max(x - 8, 0), x + w + 8)
        p = c[ys, xs].copy()
        p[..., 3] *= lab[ys, xs] == i
        p = shrink(p, s.get('maxWidth', 1400))
        q = np.clip(p, 0, 255).astype(np.uint8)
        save(f'{OUT}{nm}.webp', q, [cv2.IMWRITE_WEBP_QUALITY, 93])
        art[nm] = [q.shape[1], q.shape[0], 'webp']
        report.append((nm, q.shape[1], q.shape[0], rim(p, key)))
        if s.get('shadows'):                                                            # a flat silhouette, for cast shadows
            q = q.copy()
            q[..., :3] = (40, 22, 14)
            save(f'{OUT}{nm}_sh.webp', q, [cv2.IMWRITE_WEBP_QUALITY, 90])
            art[nm + '_sh'] = art[nm]


def places(s, art):
    im = cv2.imread(f"{RAW}{s['name']}.png")
    if im is None:
        raise SystemExit(f"work/sheets/{s['name']}.png is missing. Run the pictures step first.")
    cols, rows = map(int, s.get('grid', '2x2').split('x'))
    H, W = im.shape[:2]
    for i, it in enumerate(s['items']):
        y, x, cut_in = i // cols * H // rows, i % cols * W // cols, int(W / cols * it.get('inset', .016))   # inset = trims the dividing line
        c = im[y + cut_in:y + H // rows - cut_in, x + cut_in:x + W // cols - cut_in]
        h, w = c.shape[:2]
        t = int(w * 1188 / 2112)
        if t > h:
            w2 = int(h * 2112 / 1188); c = c[:, (w - w2) // 2:(w - w2) // 2 + w2]
        else:
            c = c[(h - t) // 2:(h - t) // 2 + t]
        W2 = max(2112, min(2816, c.shape[1] // 16 * 16)); H2 = W2 * 9 // 16                 # keeps what the sheet has: the film is 4K
        c = cv2.resize(c, (W2, H2), interpolation=cv2.INTER_AREA if c.shape[1] >= W2 else cv2.INTER_LANCZOS4)
        save(f"{OUT}{it['name']}.jpg", c, [cv2.IMWRITE_JPEG_QUALITY, 90])
        art[it['name']] = [W2, H2, 'jpg']
        # extra copies made from the same painting, for free: out of focus, and lit up by a warm light
        extra = {}
        if it.get('blur'):
            extra['_blur'] = cv2.GaussianBlur(c, (0, 0), float(it['blur']) * W2 / 2112)
        if it.get('lit'):
            f = c.astype(np.float32) / 255
            f = np.power(f, .58) * np.array([.86, 1.02, 1.16], np.float32)
            g = f.mean(2, keepdims=True)
            extra['_lit'] = np.clip((g + (f - g) * 1.25) * 255, 0, 255).astype(np.uint8)
        for k, v in extra.items():
            save(f"{OUT}{it['name']}{k}.jpg", v, [cv2.IMWRITE_JPEG_QUALITY, 88])
            art[it['name'] + k] = [W2, H2, 'jpg']


def proof(names):
    """Every cut-out over dark, bright and pale colours, with a 1:1 close-up of its top edge."""
    cols = min(6, max(1, len(names)))
    rows = -(-len(names) // cols)
    S = np.zeros((rows * 460, cols * 300, 3), np.uint8)
    for i, n in enumerate(names):
        col = [(53, 15, 10), (120, 60, 240), (205, 243, 255)][i % 3]
        s = cv2.imread(f'{OUT}{n}.webp', -1).astype(np.float32)
        y, x = i // cols * 460, i % cols * 300
        S[y:y + 460, x:x + 300] = col

        def put(p, yy, xx):
            h, w = p.shape[:2]
            a = p[..., 3:] / 255
            S[yy:yy + h, xx:xx + w] = np.clip(p[..., :3] * a + np.array(col) * (1 - a), 0, 255)
        k = min(284 / s.shape[1], 290 / s.shape[0])
        put(cv2.resize(s, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), y + 6, x + 8)
        a = np.pad(s, ((0, max(0, 50 - s.shape[0])), (0, max(0, 100 - s.shape[1])), (0, 0)))
        cx = max(0, min(a.shape[1] - 100, int(np.argmax(a[min(20, a.shape[0] - 1), :, 3] > 128)) - 30))
        put(cv2.resize(a[0:50, cx:cx + 100], (300, 150), interpolation=cv2.INTER_NEAREST), y + 306, x)
        cv2.putText(S, n, (x + 8, y + 300), 0, .6, (255, 255, 255), 2)
    save('work/check/proof.jpg', S, [cv2.IMWRITE_JPEG_QUALITY, 93])


if __name__ == '__main__':
    for d in (OUT, 'work/check', 'data'):
        os.makedirs(d, exist_ok=True)
    old = json.load(open('data/art.json', encoding='utf8')) if os.path.exists('data/art.json') else {}
    art, report = {k: v for k, v in old.items() if len(v) > 3}, []                     # pictures from a pack stay
    for s in json.load(open('pictures.json', encoding='utf8'))['sheets']:
        places(s, art) if s['kind'] == 'places' else items(s, art, report)
    json.dump(art, open('data/art.json', 'w'), indent=1)
    for nm, w, h, r in report:
        print(f'{nm:14} {w}x{h}  leftover edge colour {r}' + ('   <- look closely' if r > 8 else '') + ('   <- small: do not show it bigger than this' if h < 350 else ''))
    if report:
        proof([r[0] for r in report])
        print('Look at work/check/proof.jpg before going on.')
