import sys,base64,subprocess,pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']); pg=b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(pathlib.Path('i.html').resolve().as_uri()); 
    if errs: sys.exit(errs[0])
    pg.evaluate('window.ready')
    get=lambda t: base64.b64decode(pg.evaluate(f'frame({t})').split(',')[1])
    if sys.argv[1]=='stills':
        for i,t in enumerate(map(float,sys.argv[2:])): open(f's{i:02d}.jpg','wb').write(get(t))
    else:
        a,z=int(sys.argv[2]),int(sys.argv[3])
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','15','-preset','medium','-maxrate','20M','-bufsize','30M','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-pix_fmt','yuv420p',sys.argv[4]],stdin=subprocess.PIPE)
        for f in range(a,z): ff.stdin.write(get(f/30))
        ff.stdin.close();ff.wait()
