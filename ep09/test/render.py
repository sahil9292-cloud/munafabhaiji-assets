"""usage: python3 ep09/test/render.py [out_dir] [times... for stills]   -> frames -> silent.mp4"""
import sys,os,json,subprocess,array,math
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));E=H+'/..';R=E+'/..';out=sys.argv[1];os.makedirs(out,exist_ok=True);stills=[float(a) for a in sys.argv[2:]]
FPS=30;DUR=11.0;LINES=[(10,0.0),(11,3.36),(12,7.1)]
env=[0.0]*int(DUR*FPS+2)
for n,at in LINES:
    a=array.array('h',subprocess.run(['ffmpeg','-v','error','-i',f'{R}/voice/ep09/l{n}.mp3','-ac','1','-ar','12000','-f','s16le','-'],capture_output=True,check=True).stdout)
    for i in range(len(a)//400):
        c=a[i*400:(i+1)*400];k=int(at*FPS)+i
        if k<len(env): env[k]=min(1,math.sqrt(sum(v*v for v in c)/400)/6000)
caps=[{'n':1,'s':0.15,'e':1.0,'t':'सोनू हँसा,'},{'n':2,'s':3.5,'e':6.9,'t':'"भरोसा था, तभी छह महीने {चुप} रहा।"'},{'n':3,'s':7.25,'e':8.8,'t':'सोनू की हँसी {रुक} गई'},{'n':4,'s':9.25,'e':10.9,'t':'उसने {साइन} कर दिया'}]
sc={'fps':FPS,'edge':True,'edgeW':44,'capX':360,'capY':1010,'capScale':.82,'caps':caps,'endCard':False,'shots':[{'type':'e9t','dur':DUR}]}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.goto('file://'+R+'/kit2d/runner.html');g.wait_for_function('window.ready===true')
    g.evaluate('e=>window.VOENV=e',env)
    for s in (E+'/scenes.js',R+'/kit2d/paper/paper.js',H+'/test.js'): g.add_script_tag(path=s)
    info=g.evaluate('s=>window.loadScene(s)',sc)
    if stills:
        for t in stills: g.evaluate('i=>window.frame(i)',int(t*FPS));g.screenshot(path=f'{out}/s_{t}.png')
    else:
        ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-crf','19','-pix_fmt','yuv420p',out+'/silent.mp4'],stdin=subprocess.PIPE)
        for i in range(int(DUR*FPS)): g.evaluate('i=>window.frame(i)',i);ff.stdin.write(g.screenshot(type='png'))
        ff.stdin.close();ff.wait()
    b.close()
if errs: print('ERR',errs[:3]);sys.exit(1)
