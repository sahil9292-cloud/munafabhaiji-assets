#!/usr/bin/env python3
"""mux2d: silent kit2d mp4 + voice + sfx + overlay -> final mp4. ffmpeg+PIL only. usage: mux2d.py job.json silent.mp4 out.mp4
job: {"audio":{"voice":["ep03/voice/l01.mp3",..],"gap":0.25,"tempo":1.15,"sfx":[{"file":"sfx/door_chime.mp3","at":1.0,"db":-14}],"bed":{"file":"sfx/street_amb.mp3","db":-24},
 "hits":[{"t":4.95,"label":"price","sfx":"coins","opts":{"gain":0.45}}],"hits_db":0},
      "overlay":{"ep":"03","label":"Munafa Bhai Ji"}}"""
import json,sys,subprocess,os
from PIL import Image,ImageDraw,ImageFont
job=json.load(open(sys.argv[1]));src,out=sys.argv[2],sys.argv[3];A=job.get('audio',{});O=job.get('overlay')
def run(*a):subprocess.run(['ffmpeg','-y','-loglevel','error',*a],check=True)
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
os.makedirs('work',exist_ok=True);vd=dur(src)
# overlay png (EP chip top-right, safe area)
ovl=None
if O:
    im=Image.new('RGBA',(720,1280),(0,0,0,0));d=ImageDraw.Draw(im)
    try:f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',28)
    except Exception:f=ImageFont.load_default()
    t='EP '+str(O.get('ep',''));w=d.textlength(t,font=f)+36
    d.rounded_rectangle((690-w,70,690,118),radius=24,fill=(31,42,56,230));d.text((690-w+18,76),t,font=f,fill=(250,240,220,255))
    try:
        _vw,_vh=map(int,subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0:s=x',sys.argv[2]],capture_output=True,text=True).stdout.strip().split('x'))
        if (_vw,_vh)!=(720,1280):im=im.resize((_vw,_vh),Image.LANCZOS)   # keep the chip in the same place at 1080x1920
    except Exception:pass
    ovl='work/ovl.png';im.save(ovl)
# voice: tempo + gap, concatenated
ins=[];fc=[];n=1;starts=[]
t=0.0
vo=[] if A.get('final_audio') else A.get('voice',[]);tempo=A.get('tempo',1.15);gap=A.get('gap',0.25)
for i,v in enumerate(vo):
    fc.append(f'[{n}:a]atempo={tempo},aresample=44100,aformat=channel_layouts=mono,apad=pad_dur={gap}[v{i}]');ins+=['-i',v];n+=1
    starts.append(t);t+=dur(v)/tempo+gap
labels=[]
if A.get('final_audio'):  # an approved, already-mixed audio file is used as-is (no re-mix)
    ins+=['-i',A['final_audio']];fc.append(f'[{n}:a]aresample=44100,aformat=channel_layouts=mono[fa]');labels.append('[fa]');n+=1;A={k:v for k,v in A.items() if k not in('sfx','hits','bed')}
if vo:
    fc.append(''.join(f'[v{i}]' for i in range(len(vo)))+f'concat=n={len(vo)}:v=0:a=1[voice]');labels.append('[voice]')
for j,s in enumerate(A.get('sfx',[])):
    ins+=['-i',s['file']];at=int(s['at']*1000)
    fc.append(f'[{n}:a]aresample=44100,aformat=channel_layouts=mono,volume={s.get("db",-14)}dB,adelay={at}[s{j}]');labels.append(f'[s{j}]');n+=1
if A.get('hits'):  # palette accents (pop, whoosh, bell, swell, coins...) synthesized by tools/sfx_palette.mjs
    json.dump(A['hits'],open('work/hits.json','w'))
    subprocess.run(['node',os.path.join(os.path.dirname(os.path.abspath(__file__)),'sfx_palette.mjs'),'work/hits.json',str(vd),'work/palette.wav'],check=True)
    ins+=['-i','work/palette.wav']
    fc.append(f'[{n}:a]aresample=44100,aformat=channel_layouts=mono,volume={A.get("hits_db",0)}dB[pal]');labels.append('[pal]');n+=1
if A.get('bed'):
    b=A['bed'];ins+=['-stream_loop','-1','-i',b['file']]
    fc.append(f'[{n}:a]aresample=44100,aformat=channel_layouts=mono,volume={b.get("db",-24)}dB,atrim=0:{vd}[bed]');labels.append('[bed]');n+=1
cmd=['-i',src]+ins
if ovl:cmd+=['-i',ovl]
vf=''
if ovl:
    vf=f'[0:v][{n}:v]overlay=0:0[vout]'
fcs=';'.join(fc)
if labels:
    fcs+=(';' if fcs else '')+''.join(labels)+f'amix=inputs={len(labels)}:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:{vd},apad=whole_dur={vd}[aout]'
if vf:fcs+=(';' if fcs else '')+vf
m=['-map','[vout]' if ovl else '0:v']
if labels:m+=['-map','[aout]']
run(*cmd,'-filter_complex',fcs,*m,'-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',*(['-c:a','aac','-b:a','160k'] if labels else []),'-t',str(vd),out)
print('ok',out,'voice_total',round(t,1),'video',round(vd,1))
