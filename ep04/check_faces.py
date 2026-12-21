#!/usr/bin/env python3
"""Face-box checker: renders every 0.2s of an Ep 04 scene and reports frames where a chip, caption pill or logo/badge covers a face.
usage: python3 ep04/check_faces.py scene.json   (run from repo root)"""
import sys,os,json,shutil
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));KIT=os.path.join(HERE,'..','kit2d')
sc=json.load(open(sys.argv[1]))
if sc.get('capsFile'): sc['caps']=json.load(open(os.path.join(HERE,'..',sc['capsFile'])))
def hit(rect,f,pad=0.55):  # rect=(x0,y0,x1,y1) vs circle f (shrunk by pad so only real face overlap counts)
    cx=min(max(f['x'],rect[0]),rect[2]);cy=min(max(f['y'],rect[1]),rect[3]);r=f['r']*pad
    return (cx-f['x'])**2+(cy-f['y'])**2<r*r
exe=shutil.which('google-chrome') or shutil.which('chromium')
bad={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=exe,args=['--no-sandbox']) if exe else p.chromium.launch(args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':720,'height':1280});pg.goto('file://'+os.path.join(KIT,'runner.html'));pg.wait_for_function('window.ready===true')
    info=pg.evaluate('sc=>window.loadScene(sc)',sc);fps=info['fps'];f0=0
    for si,s in enumerate(sc['shots']):
        n=round(s['dur']*fps)
        if s['type'] in('e4_room','e4_close'):
            for k in range(0,n,6):
                pg.evaluate('i=>window.frame(i)',f0+k)
                r=pg.evaluate("""()=>{const q=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.x+b.width,b.y+b.height]};
                  const chips=[...document.getElementById('ov').children].map(q);
                  const cap=[...document.getElementById('cr').querySelectorAll('rect')].filter(e=>(e.getAttribute('fill')||'').startsWith('rgba(43,29,20')).map(q);
                  return {faces:window.E4FACES||[],bodies:window.E4BODIES||[],chips,cap}}""")
                for bx in r['bodies']:
                    for ch in r['chips']:
                        if not(ch[2]<bx['x0']+20 or ch[0]>bx['x1']-20 or ch[3]<bx['y0']+10 or ch[1]>bx['y1']): bad.setdefault((si,s['type'],'chip covers a character body'),[]).append(round(k/fps,1))
                for f in r['faces']:
                    for nm,rects in (('chip',r['chips']),('caption',r['cap']),('logo/badge',[(62,139,300,243)])):
                        if any(hit(rc,f) for rc in rects): bad.setdefault((si,s['type'],nm),[]).append(round(k/fps,1))
        f0+=n
    b.close()
if not bad: print('face check: OK, no overlaps')
for (si,ty,nm),ts in sorted(bad.items()): print(f'shot #{si} {ty}: {nm} at t={ts[0]}..{ts[-1]}s ({len(ts)} samples)')
