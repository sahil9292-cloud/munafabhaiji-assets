#!/usr/bin/env python3
"""fit_scene: voice timing -> scene shot durations + sfx/hit times. kit2d source untouched.
usage: fit_scene.py job.json scene_out.json job_out.json
Scene shots carry "line": N (1-based voice line) and optional "w" (weight, default 1); shots of one line share that line's length.
Shots without "line" keep their own "dur". Last shot gets +tail seconds (audio.tail, default 1.0).
sfx / hits can use {"line":N,"off":sec} instead of "at"/"t" (off = seconds after that voice line starts; default 0).
Line length = ffprobe(mp3)/tempo + gap (same maths as mux2d)."""
import json,sys,subprocess
job=json.load(open(sys.argv[1]));A=job.get('audio',{})
sc=json.load(open(job['scene']))
tempo=A.get('tempo',1.15);gap=A.get('gap',0.25)
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
L=[dur(v)/tempo+gap for v in A.get('voice',[])];S=[sum(L[:i]) for i in range(len(L))]
by={}
for sh in sc['shots']:
    if 'line' in sh:by.setdefault(sh['line'],[]).append(sh)
for k,shs in by.items():
    if k<1 or k>len(L):sys.exit(f'shot refers to line {k} but only {len(L)} voice lines')
    W=sum(s.get('w',1) for s in shs)
    for s in shs:s['dur']=round(L[k-1]*s.get('w',1)/W,3)
sc['shots'][-1]['dur']=round(sc['shots'][-1]['dur']+A.get('tail',1.0),3)
def at(x,key):
    if 'line' in x:x[key]=round(S[x['line']-1]+x.get('off',0),3)
for x in A.get('sfx',[]):at(x,'at')
for x in A.get('hits',[]):at(x,'t')
tot=sum(s['dur'] for s in sc['shots'])
json.dump(sc,open(sys.argv[2],'w'),ensure_ascii=False,indent=1);json.dump(job,open(sys.argv[3],'w'),ensure_ascii=False)
print(f'fit ok: {len(sc["shots"])} shots, scene {tot:.1f}s, voice {sum(L):.1f}s')
