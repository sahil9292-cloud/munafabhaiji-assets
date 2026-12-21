# Ep 04 "Papa ki laal diary" -- status (Dec 21 2026)
Story approved by Sahil. Voice script: ep04/voice.txt (12 rows, 212 words), captions: ep04/script.txt. VOICE NOT GENERATED YET (Sahil: scenes first).
Characters: Papa (Sharma ji, retired clerk, specs, cream kurta), main/narrator (26, sales, blue shirt), Didi (Neha, shaadi), Bade Chacha (maroon kurta), Chhoti Bua (teal saree).
Law: reciprocity. Takeaway row 11. No book / "sabak" wording (skill A15).
Built in kit2d (Rule 0): src/ep04.js = presets papa/main26/didi/bchacha/bua, moods (shy sad shock worry warm stern smug, tear + sweat drop), ROOMS.sharma (door, toran, shaadi card, fan, diary on table), hand props (diary/lifafa/phone), shots e4_room / e4_close / e4_diary / e4_split / e4_card.
characters.js patched: both-hands gesture (o.both/o.bend/o.spread), carry prop while walking (o.holdFn). shots.js closeup: s.dy / s.rot (head dip).
Preview scene: kit2d/scenes/ep04_preview.json. Stills v1 approved?  -> see chat.
Storyboard rows: 1 split hook (phone 5,000 vs diary 31) + wide family laughs | 2 narrator phone + shaadi card chip "2 lakh kam" | 3 Chacha shrug "haath tang", Bua looks away | 4 narrator grabs diary, insert "Bade Chacha 2009 21,000" pen writes | 5 Chacha shame, silence wide | 6 Papa takes diary, calm closeup | 7 insert 1998 Bua 50,000 (wapsi blank), Bua tears | 8 Papa closeup, narrator realises | 9 morning, Chacha enters with lifafa (door), 9 more relatives, cash counter 2,30,000 | 10 split 5,000 vs 31, Papa hand on shoulder | 11 takeaway cards + comment box | 12 diary closes (loop), logo end card.
TODO: remaining shots, narrator/Didi poses, capsFile rows after voice, SFX sheet, face-box checker, ep04/spec.py for tools/ep2d.py.

## Build status (Dec 21 2026, later)
- ep04/rows: voice.txt + script.txt now 32 caption rows (same text as approved script). caps_est.json = ESTIMATED timings (replace with Whisper-aligned caps after voice; keep the same row numbers).
- ep04/spec04.py = 21 shots keyed to rows; ep04/build_scene.py -> scene JSON (python3 ep04/build_scene.py out.json; E4CAPS=<caps file> for real caps). Render with kit2d/render.py; kit2d scene keys capX/capY/capScale set captions centred, lower, smaller.
- ep04/check_faces.py scene.json = face/body-box checker (chips, caption, logo must not cover faces or bodies). Chips live in the top-right band.
- Silent preview video done (71 s). NOT DONE: voice (Cartesia via GitHub Action), SFX sheet + mix, caps alignment, final render with audio.
