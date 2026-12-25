"""Puts re-rendered parts into the finished film without encoding the rest again, then checks that no frame is lost."""
import json, os, shutil, subprocess, sys

name, parts = sys.argv[1], {int(a): float(b) for a, b in (p.split('-') for p in sys.argv[2:])}
D = json.load(open('data/timing.json', encoding='utf8'))['length']
base, tmp = f'out/{name}.mp4', 'work/parts/'
ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
def frames(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return int(r.stdout.split()[0].strip(','))


t, L = 0, []
while t < D - .01:
    if t in parts:
        b, f = min(parts[t], D), f'{tmp}{t}.mp4'
    else:
        b, f = min([k for k in parts if k > t] + [D]), f'{tmp}keep{t}.mp4'
        ff('-ss', str(t), '-i', base, '-frames:v', str(round((b - t) * 60)), '-c', 'copy', '-an', '-bsf:v', 'h264_mp4toannexb', '-f', 'mpegts', f + '.ts')
        ff('-i', f + '.ts', '-c', 'copy', '-an', f)
    if frames(f) != round((b - t) * 60):
        raise SystemExit(f'The piece {t}-{b} s has {frames(f)} frames, not {round((b - t) * 60)}. The film was not changed: render it whole instead.')
    L.append(f"file '{os.path.abspath(f)}'\nduration {b - t:.6f}\n")
    t = int(b) if b < D else D
open(tmp + 'list.txt', 'w').writelines(L)
ff('-f', 'concat', '-safe', '0', '-i', tmp + 'list.txt', '-i', 'public/audio/mix.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-video_track_timescale', '90000', '-movflags', '+faststart', tmp + 'new.mp4')
if frames(tmp + 'new.mp4') != round(D * 60):
    raise SystemExit('Frames went missing while joining. The film was not changed: render it whole instead.')
os.replace(tmp + 'new.mp4', base)
shutil.rmtree(tmp)
print('✓', base)
