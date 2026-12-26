#!/usr/bin/env python3
"""kit2d renderer.  usage: python3 render.py scenes/demo.json out.mp4 [frame numbers for stills]
Needs: playwright (chromium or google-chrome) + ffmpeg.  No network, no audio (add audio separately). Scene key "scale" (or env KIT2D_SCALE): 1.5 gives 1080x1920."""
import sys, os, json, subprocess, shutil
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
scene_path, out = sys.argv[1], sys.argv[2]
stills = [int(a) for a in sys.argv[3:]]
sc = json.load(open(scene_path))
if sc.get('capsFile'): sc['caps'] = json.load(open(os.path.join(HERE, '..', '..', sc['capsFile'])))  # captions (Whisper-aligned rows) inlined
SCALE = float(os.environ.get('KIT2D_SCALE') or sc.get('scale', 1))  # 1 = 720x1280, 1.5 = 1080x1920 (all drawing is SVG, so it stays sharp)
tmp = os.path.join(os.path.dirname(os.path.abspath(out)), "_frames_" + os.path.basename(out).split('.')[0])
os.makedirs(tmp, exist_ok=True)
exe = shutil.which("google-chrome") or shutil.which("chromium")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--no-sandbox"]) if exe else p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 720, "height": 1280}, device_scale_factor=SCALE)
    pg.on("pageerror", lambda e: print("pageerror:", e))
    pg.on("console", lambda m: print("console:", m.text) if m.type == "error" else None)
    pg.goto("file://" + os.path.join(HERE, "runner.html"))
    pg.wait_for_function("window.ready===true")
    info = pg.evaluate("sc=>window.loadScene(sc)", sc)
    total, fps = info["total"], info["fps"]
    frames = stills or list(range(total))
    for i in frames:
        pg.evaluate("i=>window.frame(i)", i)
        pg.screenshot(path=os.path.join(tmp, f"f{i:04d}.png"))
    b.close()
if not stills:
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(fps), "-i", os.path.join(tmp, "f%04d.png"),
                    "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", out], check=True)
    shutil.rmtree(tmp)
    print("ok", out, total, "frames")
else:
    print("stills in", tmp)
