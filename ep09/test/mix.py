"""usage: python3 ep09/test/mix.py silent.mp4 out.mp4   (silent.mp4 comes from render.py). Voice l10-12 + SFX, about -14 LUFS."""
import sys,os,subprocess,array,tempfile
H=os.path.dirname(os.path.abspath(__file__));V=H+'/../../voice/ep09';video,out=sys.argv[1],sys.argv[2]
tmp=tempfile.mktemp(suffix='.mp4')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',video,'-i',V+'/l10.mp3','-i',V+'/l11.mp3','-i',V+'/l12.mp3','-filter_complex',
 '[1]adelay=0:all=1[a];[2]adelay=3360:all=1[b];[3]adelay=7100:all=1[c];[a][b][c]amix=inputs=3:normalize=0,apad,atrim=0:11,loudnorm=I=-15:TP=-1.5,aresample=48000[v]',
 '-map','0:v','-map','[v]','-c:v','copy','-c:a','aac','-b:a','192k',tmp],check=True)
# (time where the sound PEAKS, file, gain)
CUES=[(1.75,'whoosh',.8),(1.90,'land',.8),(2.45,'hit',.6),(2.62,'pen',.9),(2.87,'sweep',.7),(3.36,'whoosh',.7),(7.1,'sweep',.5),(9.47,'sign',1.0)]
inp,fc,lab=[],[],''
for i,(t,f,g) in enumerate(CUES):
    p=f'{H}/sfx/{f}.wav'
    a=array.array('h',subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','48000','-f','s16le','-'],capture_output=True,check=True).stdout)
    k=max(range(len(a)),key=lambda j:abs(a[j]))
    inp+=['-i',p];fc.append(f'[{i+1}]aresample=48000,volume={g*.22/max(abs(a[k])/32768,.01):.3f},adelay={max(0,int((t-k/48000)*1000))}:all=1[s{i}]');lab+=f'[s{i}]'
fc.append(f'{lab}amix=inputs={len(CUES)}:normalize=0,apad,atrim=0:11[sfx];[0:a][sfx]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false,volume=1.8dB,alimiter=limit=0.82:level=false,aresample=48000[m]')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,*inp,'-filter_complex',';'.join(fc),'-map','0:v','-map','[m]','-c:v','copy','-c:a','aac','-b:a','192k',out],check=True)
os.remove(tmp)
