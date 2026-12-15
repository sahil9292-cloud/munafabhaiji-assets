import numpy as np, soundfile as sf, subprocess, json
SR=44100; T=json.load(open('timing.json')); st=T['starts']; du=T['durs']; total=T['total']
def load(n):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/home/claude/munafabhaiji-assets/sfx/{n}.mp3','-ar',str(SR),'-ac','1','tmp.wav'],check=True)
    x,_=sf.read('tmp.wav'); return x
def shape(x,vol,fi=0.05,fo=0.3,length=None):
    if length: x=x[:int(length*SR)]
    x=x*vol; a=int(fi*SR); b=int(fo*SR)
    if a>0: x[:a]*=np.linspace(0,1,min(a,len(x)))[:len(x[:a])]
    if b>0 and len(x)>b: x[-b:]*=np.linspace(1,0,b)
    return x
voice,_=sf.read('voice_only_fast.wav'); N=int(total*SR)
mix=np.zeros(N); mix[:len(voice)]+=voice[:N]
def put(x,t):
    s=int(t*SR); e=min(N,s+len(x))
    if s<N: mix[s:e]+=x[:e-s]
at=lambda i,f=0.0: st[i]+f*du[i]
# ambience beds (long, soft, faded)
put(shape(load('birds_morning'),0.55,0.8,2.0),0.0)                      # opening morning
put(shape(load('street_amb'),0.38,1.5,1.5),at(1,0.0))                   # street while he is mocked / dumped
put(shape(load('street_amb'),0.38,1.5,2.5),at(1,0.0)+25)                # extend
put(shape(load('wind_soft'),0.5,1.0,1.5),at(4,0.0))                    # rooftop
put(shape(load('crowd_murmur'),0.45,1.0,2.0),at(6,0.3))                 # sceptics
put(shape(load('temple_bell_far'),0.75,0.05,2.5,length=9),0.2)          # far bell at opening
# action sounds, only where the picture shows them
put(shape(load('footsteps_dirt'),0.9,0.2,1.0,length=5),0.6)
put(shape(load('flowers_rustle'),1.5,0.05,0.4),at(0,0.55))
put(shape(load('men_laugh'),1.1,0.05,0.8),at(1,0.02))
put(shape(load('bag_drop'),1.8,0.01,0.4),at(2,0.52))
put(shape(load('petals_spread'),1.2,0.05,0.5),at(4,0.05))
put(shape(load('scooter_pass'),1.0,0.2,1.0),at(4,0.55))
put(shape(load('notes_count'),1.5,0.05,0.5),at(5,0.28))
mix/=max(1,np.abs(mix).max()/0.95); sf.write('mix6.wav',mix,SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix6.wav','-af','loudnorm=I=-14:TP=-1.5','-b:a','160k','ep01_voice_sfx_v6.mp3'],check=True)
print('ok',round(total,1))
