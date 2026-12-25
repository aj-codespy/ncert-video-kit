"""Joins the stills in work/stills into contact sheets with the time written on each: work/check/look_1.jpg ..."""
import glob, os, re, sys
import cv2, numpy as np

os.makedirs('work/check', exist_ok=True)
for f in glob.glob('work/check/look_*.jpg'):
    os.remove(f)
fs = sorted(glob.glob('work/stills/*.jpg'), key=lambda f: float(re.search(r'([\d.]+)\.jpg$', f)[1]))
cols, per = 3, 12
for p in range(0, len(fs), per):
    g = fs[p:p + per]
    S = np.zeros((-(-len(g) // cols) * 364, cols * 644, 3), np.uint8)
    for i, f in enumerate(g):
        im = cv2.resize(cv2.imread(f), (640, 360), interpolation=cv2.INTER_AREA)
        cv2.rectangle(im, (0, 0), (92, 26), (0, 0, 0), -1)
        cv2.putText(im, re.search(r'([\d.]+)\.jpg$', f)[1] + ' s', (5, 19), 0, .55, (255, 255, 255), 1, cv2.LINE_AA)
        y, x = i // cols * 364, i % cols * 644
        S[y:y + 360, x:x + 640] = im
    out = f'work/check/look_{p // per + 1}.jpg'
    cv2.imwrite(out, S, [cv2.IMWRITE_JPEG_QUALITY, 88])
    print(out)
