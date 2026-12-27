# python3 render.py <part> <parts>  |  python3 render.py mix
import json,os,sys,subprocess,glob
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));R=H+'/..';sc=json.load(open(H+'/scene.json'));fps=30
starts=[];a=0
for s in sc['shots']: starts.append(a);a+=s['dur']
N=int(a*fps)
if sys.argv[1]=='mix':
    caps=json.load(open(H+'/caps.json'))
    ins=['-i',None];args=[];fl=[];lab=[]
    def add(path,at,vol,extra=''):
        i=len(lab);args.extend(['-i',path]);ms=int(max(0,at)*1000)
        fl.append(f'[{i}:a]aresample=44100,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms}[a{i}]');lab.append(f'[a{i}]')
    for c in caps: add(f"{R}/voice/ep07/l{c['n']:02d}.mp3",c['s'],1.6)
    KIND={'salary':['ep04_phone_tap','notes_count'],'sabzi':['street_amb'],'shutter':['shutter_up'],'days':['ep04_page_flip','wall_clock_tick'],'balance':['ep04_heartbeat'],'call':['ep04_phone_tap'],
      'keys':['shop_door_bell'],'dabba':['steel_glass_water'],'passbook':['ep04_page_flip','ep04_gasp'],'coins':['steel_glass_water'],'years':['wall_clock_tick'],'stairs':['ladder_creak'],'knee':['ep04_sniffle'],'open':['shutter_up','shop_door_bell'],'lesson':['ep04_book_grab'],'ab':['ep04_phone_tap'],'follow':['door_chime']}
    for s,st in zip(sc['shots'],starts):
        for j,n in enumerate(KIND.get(s.get('kind'),[])):
            p=f'{R}/sfx/{n}.mp3'
            if os.path.exists(p): add(p,st+j*.35,.45,f"atrim=0:{s['dur']:.2f},")
            else: print('missing',n)
    peak=caps[12]['s']-0.45
    add(f'{R}/sfx/ep04_sad_piano.mp3',caps[4]['s'],.16,f"aloop=loop=-1:size=2e9,atrim=0:{peak-caps[4]['s']:.2f},afade=t=out:st={peak-caps[4]['s']-.3:.2f}:d=0.3,")
    add(f'{R}/sfx/ep04_warm_pad.mp3',caps[13]['s'],.16,f"aloop=loop=-1:size=2e9,atrim=0:{a-caps[13]['s']:.2f},")
    fl.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0,alimiter=limit=0.9,apad,atrim=0:{a:.2f}[o]')
    subprocess.run(['ffmpeg','-y','-v','error',*args,'-filter_complex',';'.join(fl),'-map','[o]',H+'/mix.wav'],check=True);sys.exit()
part,parts=int(sys.argv[1]),int(sys.argv[2]);f0,f1=N*part//parts,N*(part+1)//parts
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(fps),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f'{H}/part{part}.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    g.goto('file://'+R+'/kit2d/runner.html');g.wait_for_function('window.ready===true');g.add_script_tag(path=H+'/scenes.js');g.evaluate('s=>window.loadScene(s)',sc)
    for i in range(f0,f1):
        g.evaluate('i=>window.frame(i)',i);ff.stdin.write(g.screenshot(type='jpeg',quality=93))
    b.close()
ff.stdin.close();ff.wait();print(part,f1-f0)
