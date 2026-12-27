"""Pictures with a pixel grid on them, to read exact positions from: heads (where the drawn faces go) and backgrounds (where things stand)."""
import json, os, re
import cv2, numpy as np
from save import save

os.makedirs('work/check', exist_ok=True)
heads = []
for s in json.load(open('pictures.json', encoding='utf8'))['sheets']:
    for it in s['items']:
        n = it['name']
        if s['kind'] == 'people':
            p = cv2.imread(f'public/art/{n}.webp', -1).astype(np.float32)
            a = p[..., 3:] / 255
            c = (p[..., :3] * a + np.array([90, 60, 40]) * (1 - a)).astype(np.uint8)[:max(420, int(p.shape[0] * .36))]
            k = 1.6
            c = cv2.resize(c, None, fx=k, fy=k)
            for v in range(0, max(p.shape[:2]), 20):
                col, q = (255, 255, 255) if v % 100 == 0 else (150, 150, 150), int(v * k)
                cv2.line(c, (q, 0), (q, c.shape[0]), col, 1)
                cv2.line(c, (0, q), (c.shape[1], q), col, 1)
                if v % 100 == 0:
                    cv2.putText(c, str(v), (q + 2, 12), 0, .45, (0, 255, 255), 1)
                    cv2.putText(c, str(v), (2, q - 2), 0, .45, (0, 255, 255), 1)
            cv2.putText(c, n, (8, c.shape[0] - 10), 0, .9, (0, 255, 255), 2)
            heads.append(c)
        elif s['kind'] == 'places':                                               # as <Wide id=...> shows it on the 1920x1080 screen
            c = cv2.resize(cv2.imread(f'public/art/{n}.jpg'), (2112, 1188), interpolation=cv2.INTER_AREA)[54:1134, 96:2016].copy()
            for x in range(0, 1920, 100):
                cv2.line(c, (x, 0), (x, 1080), (255, 255, 255) if x % 500 == 0 else (190, 190, 190), 1)
                cv2.putText(c, str(x), (x + 3, 18), 0, .55, (0, 255, 255), 2)
            for y in range(0, 1080, 100):
                cv2.line(c, (0, y), (1920, y), (255, 255, 255) if y % 500 == 0 else (190, 190, 190), 1)
                cv2.putText(c, str(y), (3, y - 4), 0, .55, (0, 255, 255), 2)
            save(f'work/check/place_{n}.jpg', cv2.resize(c, (1280, 720)), [cv2.IMWRITE_JPEG_QUALITY, 88])
            print(f'work/check/place_{n}.jpg')
if heads:
    h = max(c.shape[0] for c in heads)
    save('work/check/heads.jpg', np.hstack([cv2.copyMakeBorder(c, 0, h - c.shape[0], 0, 8, cv2.BORDER_CONSTANT) for c in heads]), [cv2.IMWRITE_JPEG_QUALITY, 90])
    print('work/check/heads.jpg')
