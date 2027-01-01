"""usage: python3 ep09/build.py mix | render A B (0-780, 780-1540, 1540-2295) | join   (run from repo root)
needs: bash tools/setup_gsap.sh, pip install playwright numpy soundfile, earshot (tools/setup_sfx_tools.sh)"""
import sys,os,json,subprocess,array,math,re
H=os.path.dirname(os.path.abspath(__file__));R=H+'/..';W='/tmp/ep09';os.makedirs(W,exist_ok=True);FPS=30;GAP=.15;TAIL=1.2
J=json.load(open(R+'/tts_jobs/ep09.json'))['jobs']
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
J2={j['path']:j['transcript'] for j in json.load(open(R+'/tts_jobs/ep09b.json'))['jobs']}
L=[];VF=[];t=0
for i,j in enumerate(J):
    f=f'voice/ep09/l{i+1:02d}.mp3';v2=f'voice/ep09/v2/l{i+1:02d}.mp3';text=j['transcript']
    if os.path.exists(R+'/'+v2): f,text=v2,J2[v2]
    d=dur(R+'/'+f);L.append((t,t+d,text.replace('ई एम आई','EMI').replace('ई एम','EMI')));VF.append(f);t+=d+GAP
TOTAL=L[-1][1]+TAIL
def pauses(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',R+'/'+f,'-af','silencedetect=noise=-35dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
    return [float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)]
def at_pause(n,frac):
    """start of the phrase nearest to frac of line n, so cuts land on the words"""
    s,e,_=L[n-1];want=(e-s)*frac;p=[x for x in pauses(VF[n-1]) if x<e-s-.3]
    c=min(p,key=lambda x:abs(x-want)) if p and frac else want
    return s+(c if abs(c-want)<.45 else want)
# line -> [(kind,id,fraction of the line where it starts)]
MAP={1:[('c',1,0),('p','price',.55)],2:[('c',3,0),('c',24,.45)],3:[('c',22,0),('c',4,.46),('c',23,.74)],4:[('c',6,0)],5:[('c',7,0)],6:[('c',8,0)],7:[('c',9,0)],8:[('c',10,0)],9:[('p','terms',0)],
 10:[('c',12,0),('p','trust',.45)],11:[('c',13,0)],12:[('c',14,0),('s',15,.5)],13:[('c',16,0)],14:[('c',17,0),('c',18,.36)],15:[('c',19,0)],16:[('c',20,0)],17:[('c',25,0),('c',21,.55)]}
starts=[]
for n,(s,e,_) in enumerate(L,1):
    for k,i,f in MAP.get(n,[]): starts.append((at_pause(n,f),{'c':'cartoon','p':'paper','s':'sign'}[k],i))
starts[0]=(0,)+starts[0][1:]
plan=[{'kind':k,'n':i,'s':s,'e':starts[x+1][0] if x+1<len(starts) else TOTAL} for x,(s,k,i) in enumerate(starts)]
caps=[]
for s,e,text in L:
    words=text.split();ch=[[]]
    for w in words:
        if ch[-1] and (len(' '.join(ch[-1]+[w]))>24 or re.search(r'[।?."]$',ch[-1][-1])) : ch.append([])
        ch[-1].append(w)
    tot=sum(len(' '.join(c)) for c in ch);a=s
    for c in ch:
        x=' '.join(c);d=(e-s)*len(x)/tot;caps.append({'n':len(caps)+1,'s':a,'e':a+d,'t':x});a+=d
def quote(n,who,k=0):
    s,e,x=L[n-1];q=[m.span() for m in re.finditer(r'"[^"]*"',x)]
    a,b=q[k] if q else (0,len(x));return {'who':who,'s':s+(e-s)*a/len(x),'e':s+(e-s)*b/len(x)}
talk=[quote(14,'vik'),quote(17,'vik'),quote(5,'ree',0),quote(5,'vik',1),quote(6,'son'),quote(9,'vik'),quote(10,'son'),quote(11,'vik'),quote(13,'son'),quote(16,'ree')]
env=[0.0]*int(TOTAL*FPS+3)
for n,(s,e,_) in enumerate(L,1):
    a=array.array('h',subprocess.run(['ffmpeg','-v','error','-i',R+'/'+VF[n-1],'-ac','1','-ar','12000','-f','s16le','-'],capture_output=True,check=True).stdout)
    for i in range(len(a)//400):
        c=a[i*400:(i+1)*400];k=int(s*FPS)+i
        if k<len(env): env[k]=min(1,math.sqrt(sum(v*v for v in c)/400)/6000)
NF=int(TOTAL*FPS)
def render(a,b,stills=None):
    from playwright.sync_api import sync_playwright
    sc={'fps':FPS,'edge':True,'edgeW':44,'capX':360,'capY':1010,'capScale':.82,'caps':caps,'endCard':False,'shots':[{'type':'e9a','dur':TOTAL}]}
    with sync_playwright() as p:
        br=p.chromium.launch(args=['--no-sandbox']);g=br.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
        errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.goto('file://'+os.path.abspath(R)+'/kit2d/runner.html');g.wait_for_function('window.ready===true')
        g.evaluate('([e,p,t])=>{window.VOENV=e;window.PLAN=p;window.TALK=t}',[env,plan,talk])
        for s in (H+'/scenes.js',R+'/tools/vendor/gsap.min.js',H+'/test/face.js',R+'/kit2d/paper/paper.js',H+'/acting.js',H+'/anim.js'): g.add_script_tag(path=s)
        g.evaluate('s=>window.loadScene(s)',sc)
        if stills:
            for n,i in enumerate(stills): g.evaluate('i=>window.frame(i)',i);g.screenshot(path=f'{W}/q{n:02d}.jpg',quality=80,type='jpeg')
        else:
            ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f'{W}/seg{a:05d}.mp4'],stdin=subprocess.PIPE)
            for i in range(a,min(b,NF)):
                g.evaluate('i=>window.frame(i)',i);ff.stdin.write(g.screenshot(type='jpeg',quality=93))
            ff.stdin.close();ff.wait()
        br.close()
    if errs: print('ERR',errs[:3]);sys.exit(1)
def assets():
    """binary files that are not in git are rebuilt here"""
    font=f'{R}/kit2d/fonts/noto-serif-devanagari-devanagari-800-normal.woff2'
    if not os.path.exists(font):
        subprocess.run('npm pack @fontsource/noto-serif-devanagari@5.3.1 -q && tar xzf *.tgz',shell=True,cwd=W,check=True)
        os.replace(f'{W}/package/files/'+os.path.basename(font),font)
    for n,prompt in (('drawer','a wooden drawer closing'),('paperslide','a sheet of paper sliding on a wooden table'),('notify','a phone notification'),('stepsx','footsteps on concrete, 2 seconds')):
        out=f'{R}/sfx/ep09_es_{n}.mp3'
        if not os.path.exists(out):
            subprocess.run(['earshot','make',prompt,'-o',f'{W}/{n}.wav'],check=True)
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{W}/{n}.wav',out],check=True)
def mix():
    assets()
    for f in ('hit','land','pen','sign','sweep','whoosh'): subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{H}/test/sfx/{f}.wav',f'{R}/sfx/ep09_{f}.mp3'],check=True)
    at={(p['kind'],p['n']):p for p in plan}
    hits=[];add=lambda key,off,sfx,tag,**k:hits.append(dict(t=max(0,at[key]['s']+off),sfx=sfx,tag=tag,**k))
    C=lambda n:('cartoon',n)
    # one sound per thing you can see happen, nothing else
    for p in plan:
        if p['kind']=='paper': add((p['kind'],p['n']),-.1,'ep09_whoosh','paper wipe',gain=-4)
    add(C(1),.25,'ep09_es_notify','status pops up')
    add(C(24),.02,'ep09_gasp','Vikas shock',trim=[0,1.0],fo=.2)
    add(C(4),.5,'notes_count','money given',trim=[0,1.3],fo=.3,gain=11)
    D=lambda n:at[C(n)]['e']-at[C(n)]['s']
    # motion sounds: each on the contact frame of its movement (ep09/acting.js)
    add(C(8),.05,'ep09_es_stepsx','Sonu walks in',trim=[0,1.25],fo=.2,gain=-3)
    add(C(10),.62,'ep09_es_drawer','slam on counter')
    add(C(12),D(12)*.35+.2,'ep09_es_paperslide','slip pushed')
    add(C(13),min(2.75,D(13)-.6),'board_thud','hand hits counter',trim=[0,.6],fo=.15,gain=-9)
    add(C(21),.75,'steel_glass_water','chai glasses meet',trim=[0,.7],fo=.2,gain=-5)
    add(('sign',15),.35,'ep09_sign','signature')
    add(C(16),.15,'ep09_es_notify','message arrives')
    add(C(19),.25,'ep09_pay','first 1000 received',trim=[0,1.2],fo=.3)
    add(C(19),D(19)*.55,'ep09_pay','second 1000 received',trim=[0,1.2],fo=.3)
    bed=lambda a,b,sfx,tier,g=0:{'t':a,'sfx':sfx,'dur':b-a,'tier':tier,'gain':g,'tag':sfx}
    beds=[];t=0
    for a,b,sfx,tier in ((0,L[3][0],'ep04_tension_drone','tens'),(L[3][0],L[5][0],'ep04_sad_piano','pad'),(L[5][0],L[11][1],'ep04_tension_drone','tens'),(L[12][0],L[14][0],'ep04_tension_drone','tens')):
        t=a
        while t<b-1: beds.append(bed(t,min(t+7,b),sfx,tier));t+=6.5
    for h in hits: h['gain']=h.get('gain',0)+10   # louder effects (+5 dB: the mixer halves action gain)
    json.dump([{'s':s,'e':e} for s,e,_ in L],open(W+'/rows.json','w'))
    os.makedirs(R+'/mix_jobs',exist_ok=True)
    json.dump({'ep':'ep09','caps':os.path.relpath(W+'/rows.json',R),'tail':TAIL,'out':'audio/ep09','voice':{'clips':VF,'atempo':1.0,'gap':GAP},
        'hits':hits,'beds':beds,'loops':[]},open(R+'/mix_jobs/ep09.json','w'),ensure_ascii=False,indent=1)
    subprocess.run([sys.executable,R+'/tools/mix_episode.py',R+'/mix_jobs/ep09.json'],check=True)
    # louder master than the mixer's -14 LUFS, peaks held by a limiter (asked for on 1 Jan 2027)
    out=R+'/audio/ep09'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',out+'/mix.flac','-af','volume=3.5dB,alimiter=limit=0.84:level=false','-ar','48000',out+'/loud.flac'],check=True)
    os.replace(out+'/loud.flac',out+'/mix.flac')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',out+'/mix.flac','-b:a','192k',out+'/mix.mp3'],check=True)
def join():
    segs=sorted(f for f in os.listdir(W) if f.startswith('seg'));open(W+'/list.txt','w').write(''.join(f"file '{W}/{f}'\n" for f in segs))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',W+'/list.txt','-i',R+'/audio/ep09/mix.flac','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',W+'/ep09_preview.mp4'],check=True)
cmd=sys.argv[1]
if cmd=='plan': print(round(TOTAL,2),NF,len(caps));[print(p['kind'],p['n'],round(p['s'],2),round(p['e']-p['s'],2)) for p in plan]
elif cmd=='render': render(int(sys.argv[2]),int(sys.argv[3]))
elif cmd=='qa': render(0,0,[int((p['s']+(p['e']-p['s'])*.75)*FPS) for p in plan])
elif cmd=='mix': mix()
elif cmd=='join': join()
