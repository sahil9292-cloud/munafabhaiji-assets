#!/usr/bin/env python3
"""Resumable render for time-limited shells: renders missing frames for ~270 s, then exits. Run until it prints DONE."""
import json,os,time,glob,shutil
from playwright.sync_api import sync_playwright
os.environ['KIT2D_SCALE']='1.5'
sc=json.load(open('full.json'));sc['caps']=json.load(open('../../'+sc['capsFile']))
os.makedirs('_frames_full',exist_ok=True);t0=time.time()
with sync_playwright() as p:
    exe=shutil.which('google-chrome') or shutil.which('chromium')
    b=p.chromium.launch(executable_path=exe,args=['--no-sandbox']);pg=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    pg.goto('file://'+os.path.abspath('runner.html'));pg.wait_for_function('window.ready===true')
    total=pg.evaluate('sc=>window.loadScene(sc)',sc)['total']
    for i in range(total):
        f=f'_frames_full/f{i:04d}.png'
        if os.path.exists(f): continue
        if time.time()-t0>270: break
        pg.evaluate('i=>window.frame(i)',i);pg.screenshot(path=f+'.tmp.png');os.rename(f+'.tmp.png',f)
    b.close()
n=len(glob.glob('_frames_full/f????.png'));print('DONE' if n==total else 'MORE',n,total)
