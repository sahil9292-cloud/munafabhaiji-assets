# Ep 06 "Shanti Store" v2 -- handoff (26 Dec 2026)

## Decisions (Sahil)
- Old Ep 06 (top-down style) archived. Rebuild in **Ep 04 style** (kit2d characters) with animation-director direction.
- Keep the SAME script and the SAME voice: `ep06/voice_timed.flac` (74.4 s), captions `ep06/caps.json` (28 rows; rows 24-28 are the A/B card, text empty), lines `ep06/voice.txt`.
- Watermark: channel name only, NO episode number (all new videos).
- Extra SFX may be generated if needed. Old mix sheet: `mix_jobs/ep06.json`.
- Stills first; full video only after Sahil's OK. No upload without his go-ahead.

## Done
- 4 test stills (`shanti_store_stills.png`): hook (caption row 1), night ladder (row 18), close-up (row 20), pen (row 23).
- Fixed: Papa bigger in night shot, company man has a tie, captions raised (capY 935).
- kit2d source NOT changed. New code only in `ep06/v2/`.

## Run (from ep06/v2)
    python3 make_scene.py && python3 render.py stills.json out.mp4 45 135 225 315
Frames land in `_frames_out/`.

## Waiting for Sahil
- OK on the fixed stills.

## Remaining
1. Shot list for all 28 caption rows (real timings, not the 3 s test shots in make_scene.py).
2. Missing scenes: Maa memory (garland photo / Papa wiping by day), fees/half income, Papa silent at home, son wakes up + walks to shop, morning board arrives, A/B card, follow card.
3. Movement: wind-up, overshoot, settle, blink/breathing; quiet ~0.5 s before "Maaf karna Shanti" (check against voice gap).
4. Night shot: ladder feet sit behind the caption; board is partly covered by Papa -- check in motion.
5. SFX: real cloth wipe, ladder creak, board thud (current mix uses flower rustle for cloth).
6. Mix (tools/mix_episode.py), render, loudness check, Sahil by-ear approval.

## Direction sheet
| Time | Beat | Camera / light |
|---|---|---|
| 0-9 s | company man offers board + 30,000, Papa | push to Papa, warm |
| 9-26 s | Maa, Papa wipes board; company, money trouble | slow push, light fades |
| 26-38 s | "naam se pet nahi bharta", Papa silent | still camera |
| 38-52 s | PEAK: 2 AM ladder, "Maaf karna Shanti" | one yellow bulb, blue night |
| 52-74 s | pen in son's hand, A/B card | morning light, pen close-up |

## Progress 26 Dec (later) -- full scene list done
- All 22 shots keyed to the 28 caption rows: `make_scene.py` -> `full.json`; contact sheet `all_shots.png`.
- Render: `python3 make_scene.py && python3 render.py full.json full.mp4` (run from ep06/v2).
- Next: audio mix (reuse mix_jobs/ep06.json rows), full render, check, push.
- Audio mix done, gate PASS (-14.4 LUFS): `python3 tools/mix_episode.py ep06/v2/mix.json` -> `ep06/v2/mix/` (needs numpy, soundfile).
- Full 1080x1920 render: `cd ep06/v2 && python3 make_scene.py && python3 render_par.py` -> `ep06_v2.mp4`.
- DONE: `ep06/v2/ep06_v2.mp4` (1080x1920, 76.4 s, with voice + SFX). Waiting for Sahil's review and audio by-ear approval. NOT uploaded.
- Open points: extra SFX (real cloth wipe, ladder creak, board thud) not generated; movement is basic (breathing, push-ins, wipe, board slide); no dedicated quiet gap before "Maaf karna" beyond the voice's own pause.

## Progress 26 Dec (acting + SFX pass)
- Done in `scenes.js`: company board wind-up/overshoot/landing shake, Papa slumps; uneven wipe strokes with cloth lag; close-up hand stops and head droops; pen reach/hesitate/tremble; sad face head drop.
- New SFX: `sfx/cloth_wipe.mp3`, `sfx/ladder_creak.mp3` (ElevenLabs, via `sfx_jobs/ep06.json`), `sfx/board_thud.mp3` (file Sahil uploaded). In `mix.json`; gate PASS -14.5 LUFS. Quiet dip 48.30-48.80 s added in `render_par.py`.
- Stills: `ep06/v2/acting_stills.png`.
- **`ep06_v2.mp4` is still the OLD render** (no new movement/SFX). After Sahil OKs the stills: `cd ep06/v2 && python3 make_scene.py && python3 render_par.py` (render in frame chunks if a command has a time limit).
- Still open: row 23 "Tu hi kar de beta" shows the home room though the story is at the shop in the morning; night ladder framing (feet behind caption, board partly covered); Sahil's by-ear audio check.
