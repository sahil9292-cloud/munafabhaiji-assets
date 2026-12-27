import json,os,sys,subprocess
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));K=H+'/../kit2d'
sc=json.load(open(H+'/scene.json'));N=int(sum(s['dur'] for s in sc['shots'])*30);k,n=int(sys.argv[1]),int(sys.argv[2])
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f'/tmp/part{k}.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+K+'/runner.html');g.wait_for_function('window.ready===true')
    g.add_script_tag(path=H+'/scenes.js');g.evaluate('s=>window.loadScene(s)',sc)
    for i in range(N*k//n,N*(k+1)//n):
        g.evaluate('i=>window.frame(i)',i);ff.stdin.write(g.screenshot(type='jpeg',quality=93))
    b.close()
ff.stdin.close();ff.wait();open(f'/tmp/part{k}.done','w').write('1');print('part',k,'ok')
