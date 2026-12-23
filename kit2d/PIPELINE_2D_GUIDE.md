# MunafaBhaiJi -- 2D EPISODE PIPELINE GUIDE (tested end-to-end)
Ye guide naye account / naye Claude chat ke liye hai. Repo: `sahil9292-cloud/munafabhaiji-assets`. Pehle `kit2d/MINDMAP.md` aur `kit2d/GUIDE.md` padho, phir ye.

## 0. Naye chat ko ye bolo (copy-paste)
> "Repo sahil9292-cloud/munafabhaiji-assets attach karo. kit2d/PIPELINE_2D_GUIDE.md padho aur usi process se ye episode banao: <topic>. kit2d ke source code mein koi change nahi karna (sirf scenes/templates/job files). Pehle PNG stills dikhao, phir video."
Connectors ON rakho: GitHub (push), ElevenLabs (SFX). Zapier (YouTube/Instagram upload). Cartesia keys GitHub Secrets mein hain.

## 1. Kya TEST hua (sab real, GitHub par)
| Step | Kaun karta hai | Status |
|---|---|---|
| Voice (Cartesia TTS) | GitHub Action `tts.yml`, trigger: `tts_jobs/*.json` push | PASS (ep01-ep03 use hua) |
| SFX (ElevenLabs) | Claude connector se generate -> `sfx_jobs/*.json` -> `fetch_sfx.yml` download | PASS |
| 2D render (kit2d) | `render2d.yml`: playwright+chromium, `kit2d/render.py`; 10.5 s scene ~106 s | PASS |
| Audio mix + EP overlay | `tools/mux2d.py` (ffmpeg+PIL): voice tempo/gap, SFX at second, bed, loudnorm -14 LUFS | PASS (-14.3 dB) |
| MP4 repo mein commit | bot, `video2d/<name>.mp4` + `logs/render2d_<name>.txt` | PASS |
| YouTube / Instagram upload | Zapier | PASS (2D video ke saath bhi test ho gaya) |
Bug jo mila aur fix hua: bot commit mein "unstaged changes" -> `git pull --rebase --autostash`.
3D pipeline (Remotion, `render.yml`) alag hai; dono ek dusre ko trigger nahi karte (alag job folders).

## 2. Ek episode ka process (2D)
1. **Story/script** (Claude): hook -> beats -> lines. Har line = ek shot. Approval Sahil se.
2. **Voice job**: `tts_jobs/epNN.json` -> `{"jobs":[{"path":"epNN/voice/l01.mp3","transcript":"<emotion value=\"calm\"/>...","language":"hi"}]}` push -> `tts.yml` mp3 commit kar deta hai. (4 keys rotate, har key 17,000 credits/month.)
3. **SFX**: ElevenLabs connector se sounds banao (episode ~136 credits, free plan 10,000), phir `sfx_jobs/epNN.json` `{"items":[{"path":"sfx/x.mp3","url":"..."}]}` push -> `fetch_sfx.yml` download. Pehle `sfx/` mein purani sounds dekho (door_chime, street_amb, footsteps_tile... ) -- reuse karo, naya tabhi banao jab zaroori ho.
4. **Scene JSON** (kit2d): `kit2d/templates/` se nearest template copy karo (T1 chai gossip, T2 group walk, T3 rooms tour, T4 home+street, T5 places: bank/hotel/hospital/station/mandir/police/court/car/village/phone chat). Har shot: `type, place/char/crew, dur, text(subtitle)`. har shot pe `"line": N` likho aur job mein `"fit": true` do: `tools/fit_scene.py` dur khud set karta hai (neeche UPDATE 2).
5. **PNG stills pehle**: `python3 kit2d/render.py scene.json out.mp4 30 90 150` (frame numbers) -> PNG -> Sahil check. Sahil PNG se samajhta hai; video tab jab PNG OK.
6. **Job file** push: `render2d_jobs/<name>.json`:
```json
{"scene":"kit2d/scenes/ep04.json","name":"ep04",
 "audio":{"voice":["ep04/voice/l01.mp3","ep04/voice/l02.mp3"],"gap":0.25,"tempo":1.15,
   "sfx":[{"file":"sfx/door_chime.mp3","at":0.5,"db":-14}],
   "hits":[{"t":4.95,"label":"price","sfx":"coins","opts":{"gain":0.45}}],
   "bed":{"file":"sfx/street_amb.mp3","db":-24}},
 "overlay":{"ep":"04"}}
```
   Push hote hi `render2d.yml` chalta hai -> `video2d/ep04.mp4` repo mein aata hai. Claude ko bas kabhi-kabhi status dekhna hai (`gh run list --workflow render2d.yml -L 1`; GraphQL band hai, `gh workflow run` nahi chalta -> job file touch/push karke trigger karo).
7. **Final check** (Claude): ek-do frame + volume (`mean ~ -14 dB`), duration = voice end + ~1 s. Tab hi upload.
8. **Publish**: YouTube `publishAt` 4 PM / Zapier. `madeForKids` sach set karo. Kabhi unchecked video publish nahi.

## 3. Token kaise bachte hain
- Render + mix + commit GitHub par: Claude token 0 (public repo free).
- Episode = chhota scene JSON + job JSON (data), code dobara nahi likhna.
- Claude token sirf: story, scene JSON, job JSON, status check.
- Naya place/character = `ROOMS`/`ITEMX`/`PRESETS` mein data entry (kit2d ke naye features sirf Sahil kit2d mein add karta hai; episode chat mein source mat badlo).

## 4. Rules / sawdhaniyan
- **kit2d ka source (`src/`, `render.py`) mat chhedo** episode chat mein. Zaroorat ho to Sahil se pucho.
- Style: flat 2D, warm Indian, one-point perspective, 3/4 head. NO full profile, NO dark shadow tint on characters, stall road ke beech nahi (footpath pe), har shot front-view nahi.
- Output 720x1280, 30 fps. Subtitle y~840 (feet/props chhupte hon to `subY`).
- Templates SAMPLE hain; episode ke hisaab se details badhani padengi.
- Claude beech mein bina bataye ruke nahi; ruke to bataye kyun aur "resume" se kahan se chalega.
- Zapier Pro trial 11 Jan 2027 ko khatam; Instagram token ~60 din; free Cartesia/ElevenLabs ka commercial licence nahi -- paisa kamane se pehle paid plan.
- Secrets (Cartesia keys) kabhi chat/file mein mat likho. GitHub token ki zaroorat nahi (add_repo se push hota hai; workflow khud built-in token use karta hai).

## 5. Abhi baaki / known gaps
- 2D mein logo pill, safe-area overlays abhi sirf "EP NN" chip + "MunafaBhaiJi" mark.
- Resolution 720x1280 (1080x1920 chahiye to baad mein).
- Test sample: `video2d/test2d.mp4` (T4 scene + ep03 voice/SFX/bed + EP overlay).

## 6. File map
`kit2d/` (library, templates, GUIDE, MINDMAP) | `tools/mux2d.py` (mix+overlay) | `tools/cartesia_tts.py` | `.github/workflows/{render2d,tts,fetch_sfx,render}.yml` | `render2d_jobs/` `tts_jobs/` `sfx_jobs/` | `sfx/` (reuse library) | `video2d/` (output) | `logs/`

## UPDATE 2026-12-20 -- palette accents + cleanup
- **Palette accents ab 2D pipeline mein hain.** `tools/mux2d.py` job file ki `audio.hits` list padhta hai aur `tools/sfx_palette.mjs` se accents synthesize karke mix mein jodta hai (credits 0). Sounds: pop click tick thud whoosh riser swell crash sub impact bell coins blip tok boing type. `node tools/sfx_palette.mjs --list` se poori list.
- Job format: `"hits":[{"t":4.95,"label":"price","sfx":"coins","opts":{"gain":0.45}}]`, volume `"hits_db":0`. `riser`/`swell` hit pe KHATAM hote hain, `whoosh` hit pe peak karta hai.
- `mux2d` sirf `sfx/` ki files tak band nahi tha: job mein repo ka koi bhi audio path chalta hai (sfx, music bed, kuch bhi). Music ke liye `bed` use karo.
- Fix: `work/` folder git se hata diya (`.gitignore`). Wahi "unstaged changes" error ki jad thi.
- Test: `test2d.json` mein 4 accents (pop, whoosh, coins, bell) ke saath mix -14.3 LUFS, max -0.1 dB (GitHub par bhi run kiya).

## UPDATE 2026-12-20 (2) -- voice timing helper (fit_scene)
- `tools/fit_scene.py` ab scene ki `dur` voice timing se khud set karta hai (hand se nahi). Job mein `"fit": true` do.
- Scene ke har shot mein `"line": N` (voice line number, 1 se) likho; ek line ke multiple shots ho to `"w"` weight (default 1) se lambai batti hai. `dur` likhna zaroori nahi.
- sfx/hits mein `"at"`/`"t"` ki jagah `{"line":N,"off":sec}` likho: sound us voice line ke shuru se `off` second baad lagegi.
- Aakhri shot mein `audio.tail` (default 1.0 s) jud jata hai. Line ki lambai = mp3 length / tempo + gap.
- Workflow ab latest *badli hui* job file uthata hai (alphabet ka aakhri nahi), to `z_` naam ki trick ki zaroorat nahi.
- Demo: `render2d_jobs/fitdemo.json` + `kit2d/scenes/fit_demo.json`.


## UPDATE 2026-12-20 (3) -- 1080x1920, logo end card, approved audio, SFX loudness, ep2d helper
- **1080x1920**: scene JSON mein `"scale": 1.5` (ya env `KIT2D_SCALE=1.5`). Sab drawing SVG hai, to text/logo sharp rehte hain. Render ~2x slow (~30 min), file ~2x badi. `mux2d.py` ka EP chip video ke size ke hisaab se khud scale hota hai. Spec mein `'scale':1.5` likho.
- **Approved audio as-is**: job `audio.final_audio` = repo mein mp3 (jo Sahil ne sunke approve kiya). mux2d tab voice/sfx/bed dobara mix nahi karta, sirf loudnorm. Binary mp3 git push se jaata hai (connector se nahi).
- **SFX loudness**: library sounds bahut dhimi hain (machine mean -31 dB, pen -34 dB, voice -13 dB). `db` seedha gain hai, to -17 dB likhne se awaaz gayab ho jaati hai. `tools/ep2d.py` ab har file ko voice ke hisaab se (relative) gain deta hai, peak -3 dBFS se upar nahi.
- **Logo end card**: scene `"endCard": true` -> `endRow` se logo (kit3d/public/brand/logo.png, jisme naam + tagline hai) pop-in hota hai. Credits layer (logo pill, EP badge, captions with 1 peela word) kit2d/src/ov.js mein hai; captions `capsFile` (Whisper rows) se aate hain.
- **tools/ep2d.py**: spec (ep03/spec.py jaisa) se scene + job banata hai; shot/overlay/SFX sab caption row number se bandhe hain. Naya shot types: `shop` (andar), `facade` (bahar, customer footpath par), `split`, `plain`; overlays: chip/card/counter/title/box.
- Upload order jo chala: render -> frames check -> YouTube (notify off) -> Instagram (pehli 1-2 koshish par "still processing" aata hai, 3-4 min baad dobara).

- **ANIMATION RULES**: scene banane se pehle `kit2d/ANIMATION_RULES.md` padho (chehra na chhupe, kirdaar zinda, har shot mein kaam + camera, andar aane par camera andar, border `edgeW` 44).

## AUDIO (SFX/voice levels) -- Dec 2026 update
- Har episode ke mix se pehle `AUDIO_LEVELS.md` padho. SFX kabhi fixed gain par mat lagao: raw sounds mein 30+ LUFS ka farak hota hai (Ep 04: phone_tap -49 LUFS, warm_pad -16 LUFS).
- Naye SFX naapo: `python3 tools/loudness_report.py report sfx/epNN_*.mp3`; final mix check: `python3 tools/loudness_report.py check final.mp4` (target -14 LUFS, true peak <= -1.5 dBTP).
- Mix template: `ep04/mix04.py` (action hits peak-normalised, beds/pads RMS-normalised + ducked, emotion beds tension/sharm/udaasi/garmi, audibility table). Ep 04 ka poora build: `ep04/STORYBOARD.md`, `ep04/spec04.py`, `ep04/build_scene.py`, `ep04/check_faces.py`.
- Kit2d ka Ep 04 kaam `kit2d/src/ep04.js` mein hai (Rule 0: naya banana allowed); caption layout keys `capX/capY/capScale` scene mein set hote hain.
- Push: GitHub connector (push_files) text files ke liye bina token ke chalta hai; mp4/binary ke liye Claude GitHub App ya token chahiye.
