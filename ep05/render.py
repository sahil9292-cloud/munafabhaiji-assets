#!/usr/bin/env python3
"""Ep 05 premium renderer (kit2d/runner_mb05p.html).
usage:
  stills: python3 ep05/render.py stills <scene.json> <outdir> <f1,f2,...> [scale]
  video : python3 ep05/render.py video  <scene.json> <out.mp4> [scale] [chunk] [from to]
"""
import sys, os, json, subprocess, shutil, time
from playwright.sync_api import sync_playwright

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KIT = os.path.join(REPO, 'kit2d')
RUNNER = os.path.join(KIT, 'runner_mb05p.html')
FFMPEG = os.environ.get('FFMPEG', shutil.which('ffmpeg') or 'ffmpeg')
mode, scene_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
SCALE = (float(sys.argv[5]) if len(sys.argv) > 5 else 1.0) if mode == 'stills' else (float(sys.argv[4]) if len(sys.argv) > 4 else 1.0)
sc = json.load(open(scene_path))
if sc.get('capsFile'):
    sc['caps'] = json.load(open(os.path.join(REPO, sc['capsFile'])))

def launch(p):
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 720, 'height': 1280}, device_scale_factor=SCALE)
    pg.on('pageerror', lambda e: print('pageerror:', e, flush=True))
    pg.goto('file://' + RUNNER)
    pg.wait_for_function('window.ready===true')
    info = pg.evaluate('sc=>window.loadScene(sc)', sc)
    return b, pg, info['total'], info['fps']

with sync_playwright() as p:
    if mode == 'stills':
        outdir = out
        frames = [int(x) for x in sys.argv[4].split(',')]
        os.makedirs(outdir, exist_ok=True)
        b, pg, total, fps = launch(p)
        for i in frames:
            pg.evaluate('i=>window.frame(i)', i)
            dst = os.path.join(outdir, 'f%04d.png' % i)
            pg.screenshot(path=dst)
            print('still', dst, 'of', total, flush=True)
        b.close()
        sys.exit(0)
    CHUNK = int(sys.argv[5]) if len(sys.argv) > 5 else 150
    FR0 = int(sys.argv[6]) if len(sys.argv) > 6 else 0
    FR1 = int(sys.argv[7]) if len(sys.argv) > 7 else None
    tmp = os.path.join(os.path.dirname(os.path.abspath(out)), '_chunk_' + os.path.basename(out).split('.')[0])
    os.makedirs(tmp, exist_ok=True)
    b, pg, total, fps = launch(p)
    fr1 = total if FR1 is None else min(FR1, total)
    print('total frames', total, 'fps', fps, 'scale', SCALE, 'range', FR0, fr1, flush=True)
    parts = []; t0 = time.time(); done = 0
    for f0 in range(FR0, fr1, CHUNK):
        n = min(CHUNK, fr1 - f0)
        part = os.path.join(tmp, 'part_%05d.mp4' % f0)
        if os.path.exists(part) and os.path.getsize(part) > 1000:
            parts.append(part); done += n; print('chunk %d-%d skip' % (f0, f0 + n - 1), flush=True); continue
        cd = os.path.join(tmp, 'c%05d' % f0)
        if os.path.isdir(cd): shutil.rmtree(cd)
        os.makedirs(cd)
        for i in range(f0, f0 + n):
            pg.evaluate('i=>window.frame(i)', i)
            pg.screenshot(path=os.path.join(cd, 'f%04d.png' % (i - f0)))
        subprocess.run([FFMPEG, '-loglevel', 'error', '-y', '-framerate', str(fps), '-start_number', '0',
                        '-i', os.path.join(cd, 'f%04d.png'), '-frames:v', str(n), '-c:v', 'libx264',
                        '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', part], check=True)
        for f in os.listdir(cd): os.remove(os.path.join(cd, f))
        os.rmdir(cd)
        parts.append(part); done += n; el = time.time() - t0
        print('chunk %d-%d done | %d/%d | %.1fs | %.2f s/frame' % (f0, f0 + n - 1, done, fr1 - FR0, el, el / done), flush=True)
    b.close()
with open(os.path.join(tmp, 'list.txt'), 'w') as f:
    for part in parts: f.write("file '%s'\n" % os.path.abspath(part))
subprocess.run([FFMPEG, '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(tmp, 'list.txt'),
                '-c', 'copy', '-movflags', '+faststart', out], check=True)
shutil.rmtree(tmp)
print('ok', out, total, 'frames', flush=True)
