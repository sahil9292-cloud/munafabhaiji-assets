# Ep 02 "Pehla customer" (MunafaBhaiJi) - state and how to continue

Read skill cartoon-story-video first (A15/A16/A17 are current). Sahil writes Hinglish in Roman letters.

## Done
- Story approved. Voice: Cartesia via tts_jobs/ep02.json -> ep02/voice/l01..l14.mp3 (14 lines, 82.7 s after atempo 1.15 + 0.25 s gaps).
- 8 new SFX (ElevenLabs sfx v3) in sfx/: rest_empty_room, rest_busy_amb, door_chime, chair_pull, cutlery_eat, tawa_sizzle, steel_glass_water, footsteps_tile. Prompts: sfx_jobs/ep02.json has only URLs; prompts were e.g. "Quiet empty restaurant hall room tone, slow ceiling fan hum ..." (one clear sound, name the space, ~17 credits each).
- Voice+SFX mix approved by Sahil by ear: recipe mix/ep02/mix_ep02.py (needs mix/ep02/timing.json + palette.wav from tools/sfx_palette.mjs using hits). Data for both is in mix/ep02/hits_and_timing.json (split into timing.json and hits_ep02.json). Loudnorm -14 LUFS.
- Captions: aligned with Whisper small (kit3d/tools/align_whisper.py) -> ep02/caps_raw.json (copy to kit3d/src/caps.json). rms.json = python3 kit3d/tools/make_rms.py on the sped-up voice-only wav.
- 3D: ep02/kit3d/src/ep2.tsx (14 shots, SCENES2) and world4.tsx (restaurant props). Copy both into kit3d/src/ and apply the kit patch below.
- Rendered once in the chat sandbox (1 core, ~3 s/frame): ep02_pehla_customer.mp4, 1080x1920, 30 fps, 84.17 s, 2525 frames, audio = approved mix. Sahil has the file; it is NOT in the repo yet (binary, 61 MB).

## Kit patch (apply in kit3d/src, from repo root)
```python
def sub(p,a,b):
    s=open(p).read(); assert a in s,(p,a[:40]); open(p,'w').write(s.replace(a,b,1))
K='kit3d/src/'
sub(K+'t3d.tsx',"tilak?: boolean };","tilak?: boolean; sit?: boolean };")
sub(K+'t3d.tsx',"rotation={[sw * s, 0, 0]}>","rotation={[p.sit ? -1.5 : sw * s, 0, 0]}>")
sub(K+'chrome.tsx',"top: 640, height: 76","top: 572, height: 76")
sub(K+'chrome.tsx',"left: 0, right: 0, top: 572","left: 0, right: 80, top: 572")
sub(K+'chrome.tsx',"fontSize: 29","fontSize: 26")
sub(K+'chrome.tsx',"left: 18, top: 40, display","left: 18, top: 104, display")
sub(K+'chrome.tsx',"right: 24, top: 44, textAlign: 'center'","left: 18, top: 152, textAlign: 'left'")
sub(K+'scenes.tsx','A(44)','A(43)')
```
Also by hand: data.ts -> END_ROW = 43, LESSON = 'EP 02', LESSON_SUB = 'Pehla customer', SPEAK = { dinesh: [[R(15),RE(16)],[R(20),RE(20)],[R(30),RE(34)]], gupta: [[R(18),RE(18)],[R(29),RE(29)]], mock: [[R(5),RE(6)]], owner: [[R(36),RE(36)]] }. Video.tsx -> import { SCENES2 as SCENES } from './ep2'; delete the EDGE/torn-paper svg and the bottom logo strip; the animation container is height 1920 (A17.2: Shorts UI covers top 10%, bottom 30%, right 15%).

## To do
1. Put ep02_pehla_customer.mp4 in the repo (e.g. ep02/) and upload via Zapier YouTube as in the skill, after Sahil approves title and description.
2. Changes Sahil may ask for after watching. Known weak spots: E8 (hall filling) has foreground tables covering the lower part and the guests are small; E11 (owners) is a tight crop; mouths, walks and SFX timing were checked only on stills and numbers, not in motion.
3. Render only changed frame ranges with kit3d/tools/rng.mjs style chunks (see ep02/kit3d/tools in the Claude Code workspace, or use the skill's nohup render with concurrency 2+). Parts must be contiguous; concat with ffmpeg and mux voice.mp3 with -c:v copy -c:a aac -shortest.

## Cost log
Cartesia chars used this month after Ep 02: 6172 (CARTESIA_KEY_1). ElevenLabs credits for Ep 02 SFX: 136. Zapier tasks used for GitHub commits: 2 (job files) + 6 (this handoff). Free-plan Cartesia/ElevenLabs assets have no commercial licence: regenerate on paid plans before monetising.

## Not in the repo (only in the chat workspace, lost on reset)
rows.txt (Devanagari caption phrases for alignment), voice.txt (plain voice script, derivable from tts_jobs/ep02.json), sfx_sheet.md (scene by scene sound plan), rms.json, final mix mp3, the 29 render parts.
