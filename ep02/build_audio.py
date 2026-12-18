"""Build the approved Ep 02 audio from repo files. usage (repo root): python3 ep02/build_audio.py <story_dir>
 voice lines -> atempo 1.15 + 0.25 s gaps -> timing; palette hits; beds/actions mix; loudnorm -14 LUFS -> <story>/public/voice.mp3 ; mouth loudness -> <story>/src/rms.json"""
import numpy as np, soundfile as sf, subprocess, json, sys, os
ROOT = os.getcwd(); STORY = sys.argv[1]; SR = 44100; END = 84.2
W = os.path.join(ROOT, 'work'); os.makedirs(W, exist_ok=True)
SFX = os.path.join(ROOT, 'sfx') + '/'
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def load(path):
    ff('-i', path, '-ar', str(SR), '-ac', '1', W + '/tmp.wav'); x, _ = sf.read(W + '/tmp.wav'); return x.copy()
# ---- 1) voice: join the 14 Cartesia lines
gap = 0.25; parts = []; starts = []; durs = []; t = 0.0
for i in range(1, 15):
    x = load(f'ep02/voice/l{i:02d}.mp3'.replace('mp3', 'mp3'))
    # load() already resampled to mono 44.1k; apply atempo separately
    ff('-i', f'ep02/voice/l{i:02d}.mp3', '-af', 'atempo=1.15,aresample=44100', '-ac', '1', W + '/tmp.wav')
    x, _ = sf.read(W + '/tmp.wav')
    starts.append(round(t, 3)); durs.append(round(len(x) / SR, 3)); parts.append(x); parts.append(np.zeros(int(gap * SR))); t += len(x) / SR + gap
v = np.concatenate(parts[:-1]); total = len(v) / SR
sf.write(W + '/voice_only_fast.wav', v, SR)
json.dump({'starts': starts, 'durs': durs, 'total': round(total, 3)}, open(W + '/timing.json', 'w'))
print('voice total', round(total, 2), 's')
# mouth loudness for the cartoon lip sync
subprocess.run(['python3', 'kit3d/tools/make_rms.py', W + '/voice_only_fast.wav', os.path.join(STORY, 'src', 'rms.json')], check=True)
# ---- 2) palette hits (coins, pop, whoosh, swell, bells)
hits = json.load(open('mix/ep02/hits_and_timing.json'))['hits']
json.dump(hits, open(W + '/hits.json', 'w'))
subprocess.run(['node', 'tools/sfx_palette.mjs', W + '/hits.json', str(END), W + '/palette.wav'], check=True)
# ---- 3) mix (same recipe Sahil approved)
st = starts; du = durs
N = int(END * SR)
V = np.zeros(N); V[:len(v)] = v[:N]
fr = int(0.05 * SR); nfr = len(V) // fr
fr_rms = np.sqrt(np.mean(V[:nfr * fr].reshape(nfr, fr) ** 2, axis=1))
act = fr_rms > 0.02; vrms = np.sqrt(np.mean(fr_rms[act] ** 2)); vpeak = np.abs(V).max()
m = np.repeat(np.clip((fr_rms - 0.015) / 0.03, 0, 1), fr); m = np.pad(m, (0, N - len(m)))
k = int(0.25 * SR); m = np.convolve(m, np.ones(k) / k, mode='same'); duck = 1 - 0.5 * m
def rms_scale(x, rel_db): r = np.sqrt(np.mean(x ** 2)); return x * (vrms * 10 ** (rel_db / 20) / max(r, 1e-9))
def peak_scale(x, rel_db): return x * (vpeak * 10 ** (rel_db / 20) / max(np.abs(x).max(), 1e-9))
def shape(x, fi=0.05, fo=0.3, length=None):
    if length: x = x[:int(length * SR)]
    x = x.copy(); a = int(fi * SR); b = int(fo * SR)
    if a > 0: x[:a] *= np.linspace(0, 1, min(a, len(x)))[:len(x[:a])]
    if b > 0 and len(x) > b: x[-b:] *= np.linspace(1, 0, b)
    return x
beds = np.zeros(N); acts = np.zeros(N)
def put(arr, x, t):
    s = int(t * SR); e = min(N, s + len(x))
    if 0 <= s < N: arr[s:e] += x[:e - s]
at = lambda i, f=0.0: st[i] + f * du[i]
empty = load(SFX + 'rest_empty_room.mp3'); busy = load(SFX + 'rest_busy_amb.mp3'); street = load(SFX + 'street_amb.mp3'); crowd = load(SFX + 'crowd_murmur.mp3')
put(beds, shape(rms_scale(empty, -18), 0.8, 0.8, length=6.4), 0.0)
put(beds, shape(rms_scale(street, -19), 0.6, 0.8, length=4.4), at(1, -0.02))
put(beds, shape(rms_scale(empty, -17), 1.0, 2.0), at(2, -0.04))
put(beds, shape(rms_scale(empty, -17), 2.0, 2.0), at(2, -0.04) + 18)
put(beds, shape(rms_scale(street, -23), 0.5, 1.0, length=4.4), at(3, 0.0))
put(beds, shape(rms_scale(busy, -17), 3.0, 3.0), at(7, 0.45))
put(beds, shape(rms_scale(busy, -17), 3.0, 2.5), at(7, 0.45) + 22)
put(beds, shape(rms_scale(crowd, -21), 1.0, 1.5, length=6.0), at(10, 0.0))
e0 = int(44.0 * SR); e1 = int(46.5 * SR); beds[e0:e1] *= 0
chime = load(SFX + 'door_chime.mp3'); chair = load(SFX + 'chair_pull.mp3'); cut = load(SFX + 'cutlery_eat.mp3')
tawa = load(SFX + 'tawa_sizzle.mp3'); glass = load(SFX + 'steel_glass_water.mp3'); foot = load(SFX + 'footsteps_tile.mp3')
laugh = load(SFX + 'men_laugh.mp3'); scoot = load(SFX + 'scooter_pass.mp3')
put(acts, shape(peak_scale(cut, -17), 0.1, 0.5, length=3.4), 1.7)
put(acts, shape(peak_scale(laugh, -13), 0.05, 0.6, length=3.0), at(1, 0.02))
put(acts, shape(peak_scale(tawa, -24), 0.5, 1.2, length=6.0), 12.0)
put(acts, shape(peak_scale(scoot, -16), 0.2, 0.8), 17.4)
put(acts, shape(peak_scale(chime, -15), 0.02, 0.8, length=2.2), 35.45)
put(acts, shape(peak_scale(chair, -14), 0.02, 0.4, length=2.4), 36.30)
put(acts, shape(peak_scale(glass, -16), 0.02, 0.4, length=2.4), 37.65)
put(acts, shape(peak_scale(cut, -18), 0.3, 0.6, length=3.8), 39.35)
for tt, g in [(41.95, -16), (43.15, -17), (44.40, -18)]:
    put(acts, shape(peak_scale(chime, g), 0.02, 0.8, length=1.8), tt)
put(acts, shape(peak_scale(foot, -19), 0.2, 0.8, length=5.0), 42.0)
put(acts, shape(peak_scale(chime, -18), 0.02, 0.8, length=1.6), 62.6)
mix = V + beds * duck + acts
pal = load(W + '/palette.wav'); pal = np.pad(pal, (0, max(0, N - len(pal))))[:N]; mix += pal * 0.5
mix /= max(1, np.abs(mix).max() / 0.95)
sf.write(W + '/mix_ep02.wav', mix, SR)
os.makedirs(os.path.join(STORY, 'public'), exist_ok=True)
ff('-i', W + '/mix_ep02.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-b:a', '160k', os.path.join(STORY, 'public', 'voice.mp3'))
print('audio built')
