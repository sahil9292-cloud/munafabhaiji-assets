#!/usr/bin/env python3
"""Render full.json on all cores, then mux the mix. usage (from ep06/v2): python3 render_par.py"""
import json,subprocess,os,shutil
n=os.cpu_count() or 2
total=sum(round(x['dur']*30) for x in json.load(open('full.json'))['shots'])
shutil.rmtree('_frames_full',ignore_errors=True)
P=[subprocess.Popen(['python3','render.py','full.json','full.mp4']+[str(i) for i in range(k,total,n)],env=dict(os.environ,KIT2D_SCALE='1.5')) for k in range(n)]
assert all(p.wait()==0 for p in P)
assert len(os.listdir('_frames_full'))==total,'frames missing'
subprocess.run(['ffmpeg','-loglevel','error','-y','-framerate','30','-i','_frames_full/f%04d.png','-i','mix/mix.flac','-af',"volume=enable='between(t,48.30,48.80)':volume=0.08",'-c:v','libx264','-crf','20','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','ep06_v2.mp4'],check=True)
shutil.rmtree('_frames_full');print('ok',total)
