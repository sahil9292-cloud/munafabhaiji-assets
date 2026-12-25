import json,subprocess
R='/home/claude/munafabhaiji-assets'
def d(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
C="""Har mahine {30,000} pakke
Badle mein bas ek {board utaarna} tha
Par us board par meri {maa ka naam} tha
{Shanti Store}
Maa ko gaye {4 saal} ho gaye
Par Papa aaj bhi|dukaan kholne se pehle {board pochhte} hain
Phir ek din ek {badi company} aayi
Apna board {utaaro}, hamara lagao
Ghar ki {haalat} mujhe pata thi
Kamai {aadhi} ho chuki thi
Aur chhoti behen ki|college {fees baaki} thi
Maine keh diya, Papa,|naam se pet {nahi bharta}
Papa der tak {chup} rahe
Phir bole, {theek hai} beta, laga do
Na koi jhagda, na koi {shikayat}
Us raat meri aankh khuli,|to Papa ghar par {nahi the}
Main {dukaan} pahuncha
Raat ke 2 baje, wo seedhi par|chadhe {board pochh} rahe the
Aur {dheere se} keh rahe the
{Maaf karna} Shanti...|chhoti ko padhana hai
Subah company wale {naya board} le aaye
Papa ne kagaz aur pen|{mere haath} mein rakh diye
{Tu hi} kar de beta...|mujhse nahi hoga""".split('\n')
t=0.15;caps=[];atempo=1.04
for i in range(1,29):
    n=d(f'{R}/voice/ep06e/l{i:02d}.mp3')/atempo
    caps.append({'s':round(t,3),'e':round(t+n,3),'t':C[i-1] if i<=len(C) else ''})
    t+=n+(0.55 if i in(3,4,12,13,15,19,20) else 0.9 if i==23 else 0.22)
json.dump(caps,open(f'{R}/ep06/caps.json','w'),indent=1)
open('caps.js','w').write('const CAP='+json.dumps(caps)+';')
# voice with the planned pauses
ins=[];fc=''
for i in range(28):
    ins+=['-i',f'{R}/voice/ep06e/l{i+1:02d}.mp3'];fc+=f"[{i}:a]atempo={atempo},aformat=sample_rates=44100:channel_layouts=mono,adelay={int(caps[i]['s']*1000)}[a{i}];"
subprocess.run(['ffmpeg','-y','-loglevel','error']+ins+['-filter_complex',fc+''.join(f'[a{i}]' for i in range(28))+'amix=inputs=28:normalize=0[o]','-map','[o]','voice.wav'],check=True)
H=lambda row,off,sfx,gain=0,dur=None,tag=None,gate=True:dict(row=row,off=off,sfx=sfx,gain=gain,tag=tag or sfx,gate=gate,**({'trim':[0,dur],'fo':0.3} if dur else {}))
job={"ep":"ep06","caps":"ep06/caps.json","tail":3.0,"out":"audio/ep06",
 "voice":{"clips":["ep06/voice_timed.flac"],"atempo":1.0,"gap":0},
 "hits":[H(1,0.1,'notes_count',2,1.8),H(3,0.2,'flowers_rustle',0,1.6,'cloth on board'),H(5,0.3,'flowers_rustle',-1,1.8,'cloth'),H(6,1.4,'flowers_rustle',0,1.8,'cloth'),
  H(7,0.0,'footsteps_tile',-2,2.0,'company walks in',False),H(8,0.9,'bag_drop',1,1.2,'new board lands'),H(10,0.2,'pen_scribble',1,1.3,'khaata'),H(11,1.0,'ep04_page_flip',0,1.2,'fees slip'),
  H(12,0.0,'chair_pull',-2,1.2),H(13,0.1,'steel_glass_water',0,1.4,'glass set down'),H(16,0.2,'ep04_gasp',-2,1.2),H(16,1.6,'footsteps_tile',-2,1.6,'looks for Papa',False),
  H(17,0.0,'footsteps_dirt',-1,1.3,'walk to shop',False),H(18,1.6,'flowers_rustle',0,2.0,'cloth at night'),H(20,0.1,'ep04_sniffle',-1,1.5),
  H(21,0.1,'shutter_up',0,1.8),H(22,0.8,'ep04_page_flip',0,1.0,'kagaz'),H(23,1.6,'ep04_heartbeat',2,2.4),H(24,0.0,'door_chime',-2,1.4,'sawaal')],
 "loops":[{"sfx":"street_amb","tier":"amb","gain":-3,"from":{"row":1},"to":{"row":12}},{"sfx":"wall_clock_tick","tier":"amb","gain":-2,"from":{"row":12},"to":{"row":16,"at":"e"}},
  {"sfx":"wind_soft","tier":"amb","from":{"row":17},"to":{"row":20,"at":"e"}},{"sfx":"birds_morning","tier":"amb","from":{"row":21},"to":{"row":22,"at":"e"}}],
 "beds":[{"sfx":"ep04_sad_piano","tier":"pad","row":3,"dur":12,"gain":-1},{"sfx":"ep04_tension_drone","tier":"tens","row":9,"dur":9},{"sfx":"ep04_sad_piano","tier":"pad","row":18,"dur":14},{"sfx":"ep04_warm_pad","tier":"pad","row":24,"dur":14}]}
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice.wav',f'{R}/ep06/voice_timed.flac'],check=True)
import numpy as np
for h in job['hits']:
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f"{R}/sfx/{h['sfx']}.mp3",'-ac','1','-ar','8000','-f','f32le','-']),np.float32)
    on=max(0,np.argmax(np.abs(x)>0.3*np.abs(x).max())/8000-0.05)
    h['trim']=[round(float(on),2),h.get('trim',[0,2.0])[1]]; h['fo']=0.3
    h['gain']=10
    if h['tag'] in('company walks in','looks for Papa','walk to shop'): h['gain']=4
json.dump(job,open(f'{R}/mix_jobs/ep06.json','w'),indent=1)
print(caps[-1]['e']+3)
