"""Acting test (Ep 09, voice line 11): old (mouth+zoom) vs new (GSAP keys). Run tools/setup_gsap.sh first.
usage: python3 ep09/test/act_render.py OUTDIR [still_seconds ...]"""
import sys,os,subprocess,array,math
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));O=os.path.abspath(sys.argv[1]);os.makedirs(O,exist_ok=True)
GSAP=os.path.join(R,'tools','vendor','gsap.min.js')
if not os.path.exists(GSAP): sys.exit('GSAP nahi mila: bash tools/setup_gsap.sh chalao')
FPS=30;DUR=3.55;stills=[float(x) for x in sys.argv[2:]];VOICE=R+'/voice/ep09/l11.mp3'
a=array.array('h',subprocess.run(['ffmpeg','-v','error','-i',VOICE,'-ac','1','-ar','12000','-f','s16le','-'],capture_output=True,check=True).stdout)
env=[min(1,math.sqrt(sum(v*v for v in a[i*400:(i+1)*400])/400)/6000) for i in range(len(a)//400)]+[0]*5
cap=[{'n':1,'s':.1,'e':3.5,'t':'"भरोसा था, तभी छह महीने {चुप} रहा।"'}]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox'])
    for name in ('old','neu'):
        g=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1);errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto('file://'+R+'/kit2d/runner.html');g.wait_for_function('window.ready===true');g.evaluate('e=>window.VOENV=e',env)
        for s in (R+'/ep09/scenes.js',GSAP,R+'/ep09/test/act.js'): g.add_script_tag(path=s)
        g.evaluate('s=>window.loadScene(s)',{'fps':FPS,'edge':True,'edgeW':44,'capX':360,'capY':1135,'capScale':.82,'caps':cap,'endCard':False,'shots':[{'type':name,'dur':DUR}]})
        if stills:
            for t in stills: g.evaluate('i=>window.frame(i)',int(round(t*FPS)));g.screenshot(path=f'{O}/{name}_{t}.png')
        else:
            ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-crf','19','-pix_fmt','yuv420p',f'{O}/{name}.mp4'],stdin=subprocess.PIPE)
            for i in range(int(DUR*FPS)): g.evaluate('i=>window.frame(i)',i);ff.stdin.write(g.screenshot(type='png'))
            ff.stdin.close();assert ff.wait()==0
        assert not errs,errs[:3]
        g.close()
    b.close()
if not stills:
    # left = old, right = new; voice line 11 + hit sound on the slam
    subprocess.run(['ffmpeg','-v','error','-y','-i',O+'/old.mp4','-i',O+'/neu.mp4','-i',VOICE,'-i',R+'/ep09/test/sfx/hit.wav','-filter_complex',
      '[0:v][1:v]hstack[v];[3:a]adelay=2750:all=1[h];[2:a][h]amix=inputs=2:duration=longest:normalize=0[a]','-map','[v]','-map','[a]','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-t',str(DUR),O+'/compare.mp4'],check=True)
