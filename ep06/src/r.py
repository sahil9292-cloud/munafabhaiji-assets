import sys,os,base64,subprocess,json
from playwright.sync_api import sync_playwright
from PIL import Image
FPS=24
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files']);pg=b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('file://'+os.path.abspath('anim.html'));pg.evaluate('window.ready')
    get=lambda t:base64.b64decode(pg.evaluate(f'shot({t})'))
    if sys.argv[1]=='stills':
        ts=[float(x) for x in sys.argv[2].split(',')]
        S=Image.new('RGB',(2160,640*((len(ts)+5)//6)),'white')
        import io
        for i,t in enumerate(ts): S.paste(Image.open(io.BytesIO(get(t))).resize((360,640)),((i%6)*360,(i//6)*640))
        S.save('qa.png')
    else:
        a,z=int(sys.argv[2]),int(sys.argv[3])
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',f'part_{a:05d}.mp4'],stdin=subprocess.PIPE)
        import time;t0=time.time();f=a
        while f<z and time.time()-t0<270: ff.stdin.write(get(f/FPS));f+=1
        ff.stdin.close();ff.wait()
        if f<z: os.rename(f'part_{a:05d}.mp4',f'part_{a:05d}.mp4')
        print('next',f,'of',z)
    print(errs[:3]);b.close()
