# SFX: earshot + real-sfx (tested on Ep 09, 31 Dec 2026)
Setup: `sh tools/setup_sfx_tools.sh` (about 410 MB, outside the repo).

## earshot -- makes the sounds
`earshot make "paper sheet swipe" -o sweep.wav`. Worked: paper/card, book/close (slip landing), kick/soft (hit), whoosh/soft, pen/ballpoint.
- It has no felt-pen stroke; it says so and returns pen/ballpoint. Check the "also / not understood" lines.
- Read its output, then listen. Claude cannot hear.

## real-sfx -- places the sounds
`setup.py init --library main=<folder>` -> `from_cues.py events.json --video v.mp4` -> `mix.py cues.json --voice-safe` -> `critique.py`.
- With only 6 files it mapped 4 of 8 events (critique lowest axis 4/10). It needs a bigger recorded library (Freesound CC0) to pay off.
- It warned "BAKED" although the render only had voice (false alarm).
- For now `ep09/test/mix.py` (ffmpeg, peak of the sound on the frame) is the method in use. From real-sfx keep the idea: cue list, then measure.
- No LICENSE file in that repo (README says scripts are MIT), so it is linked, not copied.

## Rule (Sahil, 31 Dec 2026)
ElevenLabs SFX and skill SFX (earshot) both help: use both, pick per moment. Reuse `sfx/` first (ElevenLabs costs credits).

## Other sources already in the project
`sfx/` (reuse first), `tools/sfx_palette.mjs` (synth accents, no credits), ElevenLabs connector.
