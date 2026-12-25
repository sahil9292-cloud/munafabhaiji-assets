import subprocess,json
V='/home/claude/repo/voice/ep05/';W='/home/claude/ep/a/'
import os;os.makedirs(W,exist_ok=True)
ORDER="n01 n02 g01 n03 n04 m01_deepak n05 r01 n06 n07 a01 n08 g02 n09 r02 n10 n11 r03 n12 d01 n13 g03 n14 m02_deepak n15 n16 n17".split()
trim="silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
def kamp(d,p,f): return f"aresample=44100,asetrate=44100*{p},aresample=44100,vibrato=f={f}:d={d},tremolo=f={f}:d=0.15,lowpass=f=7000,"
FX={'m':kamp(0.38,0.88,5.6),'d':kamp(0.38,0.90,6)}
dur={}
for n in ORDER:
    subprocess.run(['ffmpeg','-v','error','-y','-i',V+n+'.mp3','-af',trim+','+FX.get(n[0],'')+('acompressor=threshold=-22dB:ratio=3,' if n[0]=='d' else '')+('loudnorm=I=-12:TP=-1.0,aresample=44100' if n[0]=='d' else 'loudnorm=I=-16:TP=-1.5,aresample=44100'),'-ac','1',W+n+'.wav'],check=True)
    dur[n]=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',W+n+'.wav']))
json.dump(dur,open(W+'dur.json','w'))
open(W+'gap.wav','wb').close()
subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t','0.35',W+'gap.wav'],check=True)
open(W+'l.txt','w').write(''.join(f"file {n}.wav\nfile gap.wav\n" for n in ORDER))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',W+'l.txt','-b:a','160k','/mnt/user-data/outputs/ep05_voice_poori.mp3'],check=True)
print(round(sum(dur.values())+.35*len(ORDER),1),{k:round(v,1) for k,v in dur.items()})
