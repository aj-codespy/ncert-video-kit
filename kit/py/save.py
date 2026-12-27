"""Writes a picture and makes sure that it is really there. cv2.imwrite only returns False when the disk is full, and nobody notices until much later."""
import os, shutil
import cv2


def save(path, image, options=()):
    ok, data = cv2.imencode(os.path.splitext(path)[1], image, list(options))
    if not ok:
        raise SystemExit(f'{path} could not be made from this picture.')
    try:
        with open(path, 'wb') as f:
            f.write(data.tobytes())
            f.flush()
            os.fsync(f.fileno())
    except OSError as e:
        try:
            os.remove(path)                                                     # half a picture is worse than none
        except OSError:
            pass
        free = shutil.disk_usage(os.path.dirname(os.path.abspath(path))).free / 1e6
        raise SystemExit(f'{path} could not be written: {e.strerror}. This disk has {free:.0f} MB free. '
                         'Make room (npm run film -- tidy), then run this step again. The sheets in work/sheets are safe.')
