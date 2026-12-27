import numpy as np,subprocess,json,os
H=os.path.dirname(os.path.abspath(__file__));R=H+'/..';SR=44100
def load(p): 
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).copy()
def trim(a,th=0.02):
    i=np.where(np.abs(a)>th*np.abs(a).max())[0]; return a[max(0,i[0]-400):i[-1]+2000]
rms=lambda a:np.sqrt(np.mean(a[np.abs(a)>0.01*np.abs(a).max()]**2))
db=lambda d:10**(d/20)
V=[trim(load(f'{R}/voice/ep08/l{i:02d}.mp3')) for i in range(1,18)]
V=[v*db(-17)/rms(v) for v in V]
GAP=[.25,.2,.55,.15,.3,.55,.25,.3,.7,.2,.2,.45,.15,.2,.3,.2,.6]
t=.2;caps=[];starts=[]
for v,g in zip(V,GAP):
    d=len(v)/SR; starts.append(t); caps.append((round(t,2),round(t+d+g*.8,2))); t+=d+g
N=int((t+1.2)*SR);voice=np.zeros(N,np.float32);sfx=voice.copy();bed=voice.copy()
def put(buf,a,at):
    i=int(at*SR);a=a[:max(0,N-i)];buf[i:i+len(a)]+=a
for v,s in zip(V,starts): put(voice,v,s)
def fade(a,i=.02,o=.25):
    a=a.copy();x=int(i*SR);y=min(len(a),int(o*SR));a[:x]*=np.linspace(0,1,x);a[-y:]*=np.linspace(1,0,y);return a
# (line, offset, file, seconds, level dB)
HITS=[(1,1.55,'bag_drop',.9,-17),(1,2.0,'steel_glass_water',.9,-21),(2,.1,'wall_clock_tick',1.8,-24),(3,.0,'steel_glass_water',1.0,-20),(3,2.2,'temple_bell_far',1.4,-22),
(4,.0,'footsteps_dirt',1.2,-21),(4,.7,'door_chime',1.2,-22),(5,.0,'chair_pull',.8,-25),(7,.3,'tawa_sizzle',3.0,-24),(9,.0,'ep04_heartbeat',2.2,-19),
(10,.2,'ep04_phone_tap',.6,-18),(10,1.6,'ep04_page_flip',1.0,-20),(11,.1,'pen_scribble',1.6,-21),(12,.1,'notes_count',1.4,-21),(14,.0,'ep04_gasp',.8,-19),
(15,1.4,'tawa_sizzle',1.6,-22),(16,.0,'door_chime',.9,-24),(17,.0,'ep04_phone_tap',.6,-20)]
for ln,off,f,dur,lv in HITS:
    a=fade(trim(load(f'{R}/sfx/{f}.mp3'),.08)[:int(dur*SR)]);put(sfx,a*db(lv-4)/rms(a),starts[ln-1]+off)
# lagataar halka emotional music: sad -> warm
def loop(f,a0,a1,lv):
    a=load(f'{R}/sfx/{f}.mp3');a=trim(a,.05);x=int(.8*SR);need=int((a1-a0)*SR);out=a.copy()
    while len(out)<need:
        r=np.linspace(0,1,x);out=np.concatenate([out[:-x],out[-x:]*(1-r)+a[:x]*r,a[x:]])
    out=fade(out[:need],1.0,1.2);put(bed,out*db(lv)/rms(out),a0)
turn=starts[9]
loop('ep04_sad_piano',0,turn+.8,-36);loop('ep04_warm_pad',turn-.4,N/SR,-35)
w=int(.25*SR);env=np.convolve((np.abs(sfx)>0.004).astype(np.float32),np.ones(w)/w,'same')
bed*=1-0.6*np.clip(env*3,0,1)
mix=voice*db(1.5)+sfx+bed
p=np.abs(mix).max();mix*=min(1,0.97/p)
open('/tmp/m.f32','wb').write(mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/m.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','44100','-b:a','192k',H+'/ep08_mix.mp3'],check=True)
json.dump({'caps':caps,'total':N/SR},open(H+'/timing.json','w'))
print('total',round(N/SR,1),[round(len(v)/SR,1) for v in V])
