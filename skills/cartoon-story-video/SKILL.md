---
name: "cartoon-story-video"
description: "Make 9:16 flat-2D Hinglish cartoon story shorts (MunafaBhaiJi channel, one book law per story) built with Remotion in the cloud workspace. Fully self-contained: includes the code kit."
---

# Cartoon story video (Hinglish, flat 2D, 9:16) — MunafaBhaiJi

This skill is the complete memory of the project, so a new chat or another account produces the same output without re-explaining. **It is self-contained: the whole Remotion code kit is in Appendix K at the end.** No other skill or zip is required (if the user attaches `cartoon-kit-v2.zip`, it holds the same code and may be used instead). The flow below was approved by the user ("yahi flow ab best hai"); do not redesign it, only improve it when he asks.

## 0. READ A15 AND A16 FIRST (newest rules win)
A15 (new series format, no book lessons) and A16 (3D toon pipeline, SFX planning, GitHub/Zapier flow, Ep 01 published) override the older 2D/book-lesson parts of this file wherever they conflict. The 2D kit in Appendix K is now only a fallback; the current look is 3D (source in the repo folder `kit3d/`).

## 0b. Start of every chat (checklist, older text; apply with A15/A16 on top)

1. Read this whole file, **especially A10 (episode log: which book laws are already made, so nothing repeats) and A11 (golden reference episode: the template every new video must match in look, marks and ending).** 2. Ask only for what is missing: the book/law (or his story idea), later the **ElevenLabs MP3 + SRT** and, if the logo is not already in the chat, his **logo PNG** (never redraw the logo). 3. Follow A3 to write the story, show it with tags and word count, wait for approval. 4. After approval he sends voice + SRT; then build exactly as A7, with the kit from Appendix K. 5. QA (section A8) before sending. 6. Deliver the MP4 with SendUserFile and one line of context.

## A1. The user and the channel

- The user is **Sahil**, a developer; he writes Hinglish in Roman letters. Reply in Hinglish, conversational, discussion-first: explain the idea before building and let him approve the story before any build. Honest limits, early drafts, and a **full video each time** (so versions can be compared).
- **Channel name: MunafaBhaiJi.** Tagline: **"Dhandhe ki baat, kahani ke saath"**. Logo: a round maroon-ringed badge, a smiling man with glasses and mustache in a maroon Nehru jacket giving a thumbs-up, an open book and a rising bar chart, the name "MunafaBhaiJi" and the tagline written inside. The earlier name "Sahil" is retired. The logo file goes to `public/brand/logo.png` (it has a white square background, so it is always shown inside a circular clip).
- **Spoken ending** (name first, then the tagline), Devanagari for the voice: "हर किताब का एक नियम, एक कहानी में, देखते रहो मुनाफ़ा भाई जी। धंधे की बात, कहानी के साथ!" (the name is written spaced as "मुनाफ़ा भाई जी" so the voice reads it well; captions and overlay write **MunafaBhaiJi**).
- **Concept:** every short teaches **one law of one book** through a small, real-life-style story. First book: Rich Dad Poor Dad (Lesson 1/2: asset vs liability). Later books use the same format.
- **Voice:** he makes it in ElevenLabs (his voice is "Sahil - Soft Podcast / Narration", a cloned voice, stability 60, similarity 75) and may change voices, so nothing may depend on one voice. The voice script is **Devanagari with ElevenLabs v3 tags** used sparingly: [sighing] [pause] [tired] [slowly] [excited] [playful]. Tags never go into captions or rows. Numbers are written as digits in the script (3, 16,000).
- The user's PC is modest (i5, 16 GB): everything renders in the cloud workspace. Never ask him to run anything.
- Reference channels, screenshots and transcripts he shares are **style references only**: never copy their names, characters, stories, watermark or catchphrases.
- **Quality bar:** v1 (simple puppets) was "best for first time but not professional"; v2 (bust shots, virtual camera, phone/notebook props, pill captions, lip-sync) and the MunafaBhaiJi car-EMI video were accepted as professional. Never fall below that.

## A2. Master rule: build every scene from real life

He corrected a rule-based habit ("gym hai to coach add karo"): do **not** apply remembered patterns, **observe** the place. For every scene imagine standing there with a phone camera and draw what it would see:
1. **Where exactly** (ordinary Indian setting): what is in the room/street, on the walls, in the light.
2. **Who is really there**: roles, ages, body types, clothes that fit that place and time, what they hold. People in one place differ from each other.
3. **What each person is doing** (natural actions, not everyone facing the camera).
4. **Real proportions** (A6).
5. **What the beat must make the viewer feel**, and which shot shows it best.
Examples of the *reasoning* (not a lookup table): a gym has a muscular trainer in a fitted tee, members in tees/tank tops, shorts or track pants and sports shoes, machines, mirrors, bottles; a bank has glass counters, a token display, officers in formal shirts, files, a guard; a street has shutters, hoardings, autos and bikes, poles and buildings several storeys tall; a home has a sofa, a fan, a wall calendar, tea cups. Main characters keep one fixed look all video; extras vary. When he says a scene "feels fake", the fix is more real-life observation.

## A3. Story craft (learned from his reference reels and approved by him)

His four reference transcripts are **194, 228, 230, 214 words**; write **190–230 words** (~70–90 s), never longer. Shared pattern:
1. **Hook in line one with a number** and a concrete complaint or loss ("गाड़ी इस महीने सिर्फ़ 3 बार निकली, और 16,000 निकल गए?"). No "ek baar ki baat hai".
2. **Small household stakes** (₹8,000 / ₹30,000), felt at home by the viewer.
3. **One ordinary person with one common flawed belief** ("ye to investment hai"), not a fool.
4. **An event or object forces the realisation** (a bank's "no", a spouse's question, a bill). **Never** a friend who "reads money books" and lectures (he found that odd). Realisation is self-realisation or a natural consult.
5. **One irony line** that flips the apparent benefit into a loss.
6. **The lesson sits mid-story**, 1–2 lines, in chapter format "<किताब> के दूसरे सबक की सीख है: ..." (the law must be named **and explained**; the first version was weak without that), plus one line on how most people get it wrong.
7. **Close the loop with a concrete final action, then the CTA.** He wanted the ending to show the decision actually happening: after Rohit hands Neha the phone, **Neha taps POST** (one extra short line, e.g. "नेहा ने ‘पोस्ट’ दबा दिया।"). Write this line into every new story's ending; the car-EMI video was voiced without it and was not re-made.
8. Short sentences, one picture per sentence, consistent numbers, spoken Hinglish in Devanagari.
Keep the lesson faithful to the book and say the example is our own application. Deliver the story in a code block with tags and the word count, then wait for approval.
Reference story (approved, ≈201 words, + the new ending line):
```
[sighing] "गाड़ी इस महीने सिर्फ़ 3 बार निकली, और 16,000 निकल गए?" नेहा ने रोहित से पूछा।
रोहित ने 8 महीने पहले नई कार ली थी, 11,000 की किस्त पर। "ये तो इन्वेस्टमेंट है, जब चाहे बेच देंगे।" किस्त के ऊपर पेट्रोल, पार्किंग और बीमा मिलाकर हर महीने 16,000 निकल जाते थे।
[pause] उसी हफ्ते रोहित को एक छोटा-सा मौका दिखा। 30,000 की मशीन से घर पर टी-शर्ट प्रिंट करके महीने के 8,000 कमाए जा सकते थे। उसने बैंक में लोन माँगा।
[tired] जवाब मिला, "आपकी किस्तें पहले से बहुत हैं।"
रोहित बैंक से निकलकर अपनी कार के पास खड़ा रहा। 8 महीने में इस कार ने एक रुपया नहीं कमाया था, और अब वो एक एसी मशीन भी रोक रही थी जो कमा सकती थी।
[slowly] "रिच डैड पुअर डैड" के दूसरे सबक की सीख है: जो चीज़ जेब में पैसा लाए, वो एसेट है, और जो जेब से पैसा निकाले, वो लायबिलिटी। ज़्यादातर लोग लायबिलिटी खरीदकर उसे एसेट समझ लेते हैं।
घर लौटकर रोहित ने कार का विज्ञापन लिखा, कीमत भरी, और "पोस्ट" दबाने से पहले रुक गया। नेहा ने बस इतना पूछा, "पहले मशीन?"
रोहित ने फोन उसकी तरफ बढ़ा दिया। नेहा ने “पोस्ट” दबा दिया।   <- new closing-the-loop line
[playful] हर किताब का एक नियम, एक कहानी में, देखते रहो मुनाफ़ा भाई जी। धंधे की बात, कहानी के साथ!
```

## A4. Rows, captions and timing (no Whisper)

Inputs: `public/voice.mp3`, `tools/voice.srt` (Devanagari, from ElevenLabs). **ElevenLabs SRT drops all digits** ("सिर्फ़ बार निकली"), so the script's numeric tokens are re-inserted by `patch_srt.py`.
1. Write `tools/rows.txt`: one caption per line `देवनागरी शब्द ||| Roman {key} words`, `\n` for a line break. 2–4 words per row, one {yellow key word}, each line ≤ ~20 chars. The Devanagari side is the script words in order (digits kept as digits, no tags); spelling must equal the SRT (nukta-insensitive; hyphenated words like टी-शर्ट stay one token). Break rows where the voice pauses. All Devanagari rows joined must equal the whole script.
2. `python3 -I tools/patch_srt.py tools/voice.srt tools/rows.txt tools/voice_fixed.srt`
3. `python3 -I tools/build_caps.py tools/voice_fixed.srt tools/rows.txt src/caps.json public/voice.mp3` (asserts every SRT word is matched, snaps starts out of silences, warns on long lines, prints rows with times).
4. `python3 tools/make_rms.py public/voice.mp3 src/rms.json` and `node gen-sfx.mjs`.
5. Edit `src/data.ts`: `END_ROW` (row where the logo end card starts), `LESSON`/`LESSON_SUB`, `SPEAK` windows per speaking character, `SFX` list (each effect on the word it belongs to). `TOTAL` = last caption end + 1.5 s.
Spot-check 3–4 captions against the audio.

**A4b. No SRT? Use `tools/align_whisper.py` (workspace-only alignment; tested on Ep 01).** Plain silence-based estimation was tried and is NOT good enough (median error 0.4–0.5 s, up to 2 s). The Hindi Whisper-small ONNX model downloads from GitHub releases (huggingface/pytorch/alphacephei are blocked; api.elevenlabs.io was unreachable when tested, so check reachability before assuming API voices). Setup: `pip install sherpa-onnx numpy soundfile --break-system-packages`, then `curl -sL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 && tar xjf w.tar.bz2` (640 MB; set `WDIR=<dir>/`). Run `WDIR=... python3 -I tools/align_whisper.py public/voice.mp3 tools/rows.txt src/caps.json` (replaces steps 2-3, no SRT, no digit problem). Result vs the SRT-based captions of Ep 01: median 0.10 s, 48/57 rows within 0.3 s, max 0.85 s (worst at the very start). Always spot-check 4 captions by ear, and prefer the ElevenLabs SRT path when an SRT exists. Dolphin-CTC multilingual gave garbage for Hindi; Whisper token timestamps are empty in sherpa-onnx; do not retry those.
```python
#!/usr/bin/env python3
"""align_whisper.py voice.mp3 rows.txt out_caps.json   (no SRT needed; cloud workspace only)
How: split the voice at real silences -> Whisper(hi) transcribes each short segment -> consonant-skeleton DP maps segments to script words -> words spread inside segment by letter weight."""
import sys, re, json, subprocess, difflib, unicodedata, functools, os, tempfile
import sherpa_onnx, soundfile as sf
voice, rows_f, out = sys.argv[1:4]
WDIR = os.environ.get('WDIR', 'sherpa-onnx-whisper-small/')
rows = [l.split('|||') for l in open(rows_f, encoding='utf8') if l.strip()]
dev = [r[0].strip() for r in rows]; rom = [(r[1].strip() if len(r) > 1 else '').replace('\\n', '\n') for r in rows]
words, rowof = [], []
for i, r in enumerate(dev):
    for w in r.split(): words.append(w); rowof.append(i)
wav = tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', voice, '-ar', '16000', '-ac', '1', wav], check=True)
x, sr = sf.read(wav, dtype='float32'); dur = len(x) / sr
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=WDIR + 'small-encoder.int8.onnx', decoder=WDIR + 'small-decoder.int8.onnx', tokens=WDIR + 'small-tokens.txt', language='hi', task='transcribe', num_threads=2)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', voice, '-af', 'silencedetect=noise=-35dB:d=0.22', '-f', 'null', '-'], capture_output=True, text=True).stderr
sil, st = [], None
for m in re.finditer(r'silence_(start|end): ([\d.]+)', log):
    if m[1] == 'start': st = float(m[2])
    elif st is not None: sil.append((st, float(m[2]))); st = None
speech, cur = [], 0.0
for s, e in sil:
    if s - cur > 0.08: speech.append((cur, s))
    cur = e
if dur - cur > 0.08: speech.append((cur, dur))
segs = []
for a, b in speech:
    if b - a < 0.25: continue
    s = rec.create_stream(); s.set_option('max_tokens_per_second', '25')
    s.accept_waveform(sr, x[int(max(0, a - 0.05) * sr):int((b + 0.05) * sr)]); rec.decode_stream(s)
    if s.result.text.strip(): segs.append((a, b, s.result.text))
MAP = {'द': 'ड', 'ट': 'त', 'थ': 'त', 'ध': 'ड', 'झ': 'ज', 'भ': 'ब', 'प': 'ब', 'फ': 'ब', 'व': 'ब', 'ख': 'क', 'ग': 'क', 'श': 'स', 'ष': 'स', 'ण': 'न', 'ञ': 'न', 'ङ': 'न', 'ह': '', 'य': '', 'ज़': 'ज', 'ड़': 'ड', 'ढ़': 'ढ', 'फ़': 'ब', 'क़': 'क', 'ख़': 'क', 'ग़': 'क'}
def sk(t):
    t = unicodedata.normalize('NFC', t); o = ''
    for ch in t:
        c = ord(ch)
        if ch.isdigit(): o += ch
        elif 0x0915 <= c <= 0x0939 or 0x0958 <= c <= 0x095F: o += MAP.get(ch, ch)
        elif c < 0x0900 and ch.isalnum(): o += ch.lower()
    return o
W = [sk(w) for w in words]; N = len(W); S = [sk(s[2]) for s in segs]; K = len(S)
@functools.lru_cache(None)
def cost(i, a, b): return 1 - difflib.SequenceMatcher(None, S[i], ''.join(W[a:b]), autojunk=False).ratio()
INF = 1e9; dp = [[INF] * (N + 1) for _ in range(K + 1)]; bp = [[0] * (N + 1) for _ in range(K + 1)]; dp[0][0] = 0
for i in range(1, K + 1):
    for b in range(1, N + 1):
        for a in range(max(0, b - 22), b):
            if dp[i - 1][a] < INF:
                c = dp[i - 1][a] + cost(i - 1, a, b)
                if c < dp[i][b]: dp[i][b] = c; bp[i][b] = a
B, b = [N], N
for i in range(K, 0, -1): b = bp[i][b]; B.append(b)
B = B[::-1]
ws, we = [None] * N, [None] * N
for i, (a, b, _) in enumerate(segs):
    idx = list(range(B[i], B[i + 1]))
    if not idx: continue
    lw = [len(W[k]) * (1.6 if re.search(r'\d', words[k]) else 1) + 1 for k in idx]; tot = sum(lw); c = 0
    for k, l in zip(idx, lw): ws[k] = a + (b - a) * c / tot; we[k] = a + (b - a) * (c + l) / tot; c += l
caps = []
for i in range(len(dev)):
    ks = [k for k in range(N) if rowof[k] == i and ws[k] is not None]
    caps.append({'n': i + 1, 's': round(ws[ks[0]], 2), 'e': round(we[ks[-1]], 2), 't': rom[i]})
for i in range(len(caps) - 1): caps[i]['e'] = round(min(max(caps[i]['e'], caps[i]['s'] + 0.3), caps[i + 1]['s'] - 0.02), 2)
json.dump(caps, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(segs), 'segments,', len(caps), 'rows'); [print(f"{c['s']:6.2f} {c['e']:6.2f} {c['t']!r}") for c in caps]
```

## A5. The visual system (v2 look)

1080x1920 @30 fps, design space 540x960 scaled 2x. Palette in `theme.ts` (maroon, mustard, cream, wood, ink). Inter 600–900 (+ a latin-ext face for ₹) and Lora serif for headings/handwriting. No ✓ ✗ ★ glyphs in Inter: draw shapes. The kit (Appendix K): `Bust` (shoulders-up character with moods, 4 mouth levels, gestures), full-body `Person` (walk, hair styles, holding), rooms (home, study, showroom, bank hall, street), props (phone UI, notebook, banner, panel, stamp, poster, calendar, car, heat press, tee, pocket, coins, lock, arrow, book), `Stage` (camera), pill `Caption`, `Overlay` (logo + name chip, LESSON tag, captions).
- **Shot language:** mix bust close-ups (face acting), wide/full-body shots and prop close-ups (phone, notebook, form, poster, stamp, numbers); a new picture every 1.5–3.5 s, cuts at pauses inside a sentence.
- **Virtual camera:** `cam={{ a:[x,y,zoom], b:[x,y,zoom] }}` eased across the scene, focused on what the line is about; keep zoom ≤ ~1.25. **Banners/headings go in `hud` (outside the camera).** A cut = 3% punch-in + 4-frame white flash + whoosh (Video.tsx does this).
- **Lip-sync:** `lip('name', t)` gives 0–3 from the smoothed RMS (thresholds 0.09/0.24/0.42) only inside that character's SPEAK windows; head bob while talking.
- Faces act first: mood changes 0.15–0.3 s before the body; hold poses ≥ 0.4 s; blink every 3–4 s. SFX on the word. Captions: dark rounded pill, white Inter 800, one yellow key word, at design y 690.
- **Branding:** top-left chip with the round logo and "MunafaBhaiJi" (hidden once the end card starts), top-right LESSON tag; **end card** = big circular logo popping in at the row where the name is spoken, held to the end.

## A6. Layout and scale rules

- Important art lives in design y **125–625**; the pill is at y ≈ 690. `BY(s) = 600 − 58·s` places a bust so the desk hides the lower torso; `FEET(ground, s) = ground − 223·s` puts a standing Person's shoes on a ground line.
- **px per metre ≈ 330·s** (a full Person is ~560·s design px for 1.7 m). Door 2.1 m, shutter 3 m, storey 3 m, desk 0.75 m, phone 0.15 m, car 4.2 m long and 1.5 m high. At s ≈ 0.4–0.5 a ground floor is ~400–500 px, so street scenes show only ground floors and tall buildings run off the top. **Street/walking scenes use small characters (s ≈ 0.4–0.5)**; the v2 street scene (s=0.8, low buildings) drew the complaint "human big, building small".
- Two busts side by side: s ≈ 1.0 at x ≈ 120 and 420 (torso half-width is 138·s, so larger values overlap). Keep x between 40 and 500.
- No text on flipped props; Poster item font `min(18,(w−84)/(len·0.56))`; stamp box factor 0.88·size; text/arrows must not sit in the pill zone (y 690–800); labels placed with zoom in mind (zoom crops edges).

## A7. Build and scene planning

1. Create the project from Appendix K (A9 below lists the commands). `npm install`, copy fonts, logo to `public/brand/logo.png`, voice to `public/voice.mp3`, do A4.
2. **Scene table first** (row range, place, time of day, 3 location clues, who is there and where, shot type, camera, prop, mood, sound) after the A2 reality pass, then code `src/scenes.tsx` (Appendix K has four sample scenes as a pattern: bust + prop, phone close-up, notebook reveal, logo end card). One `SCENES` entry per beat `{ r: firstRow, C: Scene }`.
3. **Location rules:** every new place opens with a ~1 s wide/semi-wide establishing shot with 3 clues (sign, typical props, time-of-day colour); backgrounds in three depth layers (far, middle, front overlap); same room design each time the story returns; feet on one ground line, farther figures higher and smaller; flip characters to face each other and keep each person on the same side through a conversation (shot-reverse-shot); extras smaller, offset, differently dressed, never covering faces or the pill zone.
4. Stills: `node tools/stills.mjs out/stills <seconds...>` then `python3 tools/sheet.py out/stills 12` (contact sheets `out/sheet0.png`...). Look at every sheet; fix; re-check the fixed scenes.
5. Render in the background: `nohup npx remotion render src/index.ts StoryVideo out/video.mp4 --concurrency 2 --browser-executable="$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)" > out/render.log 2>&1 &` (~7 min for 72–85 s), poll the log.
6. Share copy: `ffmpeg -i out/video.mp4 -c:v libx264 -crf 25 -preset veryfast -c:a aac -b:a 128k -movflags +faststart out/<name>.mp4` (≈14–18 MB). `ffprobe`: 1080x1920, 30 fps, audio, duration = voice + ~1.5 s. Send with SendUserFile.

## A8. QA checklist and mistakes already made

Checklist: reality pass done per scene; scale per A6; captions spelled as in rows, none overlapping; faces visible and the right way round; mouths move only on that person's lines; nothing under the pill; no banner cropped by zoom; no text overflow or mirrored text; ₹ renders; characters identical across scenes; no scene > ~4 s without change; final frames compared with the audio at 3–4 points. Never describe a frame you did not look at.
Mistakes made before: ghost captions (caption length must be `max(4, T(e+0.03)−T(s))` and fade over 2 frames); feet in the caption zone; sign/calendar over heads; missing ₹ ✓ ★; torn banner bottom edge (needs the descending `bot()` path); banners cropped by camera zoom (use hud); poster/stamp text overflow; mirrored text on flipped phone; review text breaking mid-word; arrow or label hidden under the pill (e.g. stamp at y 655); overlapping busts at s>1.1; bank sign under the LESSON tag; ElevenLabs SRT without digits; weak law explanation; unnatural "friend reads books" realisation; rule-based instead of observed scenes; street scale; logo PNG with a white square (clip it to a circle).

## A9. Bootstrap commands (new project)

```
mkdir -p story/src story/tools story/public/{fonts,sfx,brand} && cd story
# write every file of Appendix K to the paths shown (exact content)
npm install
for w in 600 700 800 900; do cp node_modules/@fontsource/inter/files/inter-latin-$w-normal.woff2 node_modules/@fontsource/inter/files/inter-latin-ext-$w-normal.woff2 public/fonts/; done
cp node_modules/@fontsource/lora/files/lora-latin-{600,700}-normal.woff2 node_modules/@fontsource/lora/files/lora-latin-600-italic.woff2 public/fonts/
pip install numpy pillow --break-system-packages   # if missing
node gen-sfx.mjs
npx tsc --noEmit
```
The kit compiles as shipped (checked); `src/caps.json` and `src/rms.json` are created by the A4 tools (create `[]` placeholders before the first `tsc` if needed). Use `python3 -I` for scripts that read untrusted files.

## A10. Episode log (side note: what is already made; update after every delivery)

**Rule:** before proposing any topic, read this table. Never repeat a (book, law) already marked DONE; pick the next unmade lesson of the same book (or a new book) and say which one you chose. After the user approves the finished video, add a row here with `propose_skills` (edits) and update memory. Two numbers exist and must not be confused: **Ep** = channel episode number, shown on the video as the top-right tag `LESSON 0<Ep>` (data.ts `LESSON`); **Book lesson** = the book's own lesson number, spoken in the story line "<किताब> के <N>वें सबक की सीख है…" (Hindi ordinals: पहले, दूसरे, तीसरे, चौथे, पाँचवें, छठे).

| Ep | Book | Book lesson | Law (tag sub-line) | Story | Status |
|---|---|---|---|---|---|
| test | Rich Dad Poor Dad | 2 | Asset vs Liability | gym-membership scheme (v1, v2) | test only, superseded, do not reuse |
| 01 | Rich Dad Poor Dad | 2 | Asset vs Liability | Rohit & Neha, car EMI 16,000/month blocks a ₹30,000 T-shirt printing machine; ends with Neha tapping POST on the car ad | DONE, approved by Sahil (Nov 2026) |

Rich Dad Poor Dad's six lessons (the book's own list) for choosing the next episodes: 1 The rich don't work for money · 2 Why teach financial literacy (assets vs liabilities) **DONE** · 3 Mind your own business (build assets, not only a salary) · 4 History of taxes and power of corporations · 5 The rich invent money (spot opportunity, not just save) · 6 Work to learn, don't work for money (skills over salary). Suggested next: 3, then 1, then 5 (small-business-style stories fit the channel). New books are fine: same format, new row in the table. Keep one cast per episode (Rohit/Neha may return as a recurring couple, with the same fixed looks).

## A11. Golden reference episode (Ep 01): the base every new video must match

When unsure about style, copy this episode's structure, not its story. Its scene code is in Appendix K (`scenes.tsx` samples) and the same file list in section A7 reproduces it.

**Fixed marks on every episode (do not change):**
- Top-left chip: round logo + `MunafaBhaiJi` (hidden when the end card starts). Top-right: maroon pill `LESSON 0<Ep>` with a cream sub-line (the law, e.g. `Asset vs Liability`). Dark pill captions at design y 690 with one yellow key word. Soft procedural pad + whoosh on cuts + stamps/pops on beats. Cut = 3% punch-in + white flash.
- Mid-story lesson (about 55–60% in): a torn-paper banner in `hud` naming the book and the law, then two or three one-line scenes that explain it (asset = money comes in, liability = money goes out, people buy liabilities and call them assets).
- Ending order: concrete final action (character does the decision, e.g. taps POST) → 1 short scene "every book, one rule, one story" → big circular logo pops in as the name is spoken → tagline "धंधे की बात, कहानी के साथ!" while the logo holds to the end. Total ≈ 70–85 s, 55–60 caption rows, ~25 scenes.

**Scene map of Ep 01 (57 rows, 72.8 s, 25 scenes), the pacing to copy:**
1 rows 1-2 home, Neha asks, wall calendar with 3 trips · 2 row 3 phone close-up, 3 trips, 16,000 · 3 row 4 two-shot at home · 4 rows 5-6 showroom, new car 8 months ago · 5 row 7 EMI paper, approved stamp · 6 rows 8-9 bust, "ye to investment hai" · 7 rows 10-13 notebook, real monthly cost adds up to 16,000 · 8 rows 14-15 the opportunity · 9 rows 16-17 heat-press machine ₹30,000 · 10 rows 18-19 earns ₹8,000 a month · 11 row 20 bank hall wide, asks for loan · 12 rows 21-23 officer says no (busts, REJECTED stamp) · 13 rows 24-26 street outside bank, Rohit by his car (small scale s≈0.45) · 14 rows 27-28 8 months, zero earned · 15 rows 29-31 car blocks the machine (split picture) · 16 rows 32-33 lesson banner: book + "दूसरा सबक" · 17 rows 34-36 asset = money comes in · 18 rows 37-39 liability = money goes out · 19 rows 40-42 people buy liabilities and call them assets · 20 rows 43-44 back home, writing the car ad · 21 rows 45-47 price filled, finger hovers over POST · 22 rows 48-49 Neha: "पहले मशीन?" · 23 rows 50-51 Rohit hands her the phone (then she taps POST) · 24 rows 52-54 every book, one rule, one story · 25 rows 55-57 logo end card + tagline.

**Cast of Ep 01 (keep as a style example):** ROHIT blue shirt; NEHA teal kurta, bun, cream scarf; OFFICER white shirt, glasses. Mouths only in their own SPEAK windows (Neha rows 1-3 and 49, Rohit rows 8-9, officer rows 21-23).

**Sample rows.txt lines (format to copy):**
```
गाड़ी इस महीने ||| gaadi is {mahine}
सिर्फ़ 3 बार निकली ||| sirf {3 baar}\nnikli
रिच डैड पुअर डैड ||| {Rich Dad}\nPoor Dad
के दूसरे सबक की सीख है ||| ke {doosre sabak}\nki seekh hai
मुनाफ़ा भाई जी ||| {MunafaBhaiJi}
धंधे की बात ||| {dhandhe} ki baat
```

**Template for a new episode in one line:** hook with a number → small household stakes → one flawed belief → an event forces the realisation (no lecturing friend) → one irony line → lesson line "<book> के <N>वें सबक की सीख है…" with the law named and explained → decision shown as a concrete action (the POST rule) → "हर किताब का एक नियम, एक कहानी में, देखते रहो मुनाफ़ा भाई जी। धंधे की बात, कहानी के साथ!"

## A12. Full automation flow (tested end to end, Nov 2026; free Claude + free ElevenLabs plans)

The workspace network is an allowlist (GitHub reachable, nearly everything else blocked), and MCP/connector tool results reach Claude only as text, never as files. So files travel through a **public GitHub repo** (`sahil9292-cloud/munafabhaiji-assets`, branch `main`, keep only audio/video there) and connectors do the rest. Do NOT try curl/browser/tunnel tricks to blocked hosts, S3, Drive or elevenlabsusercontent.com: they are refused and bypassing is not allowed.

**Needed once per account/chat (check each, tell the user what is missing):**
1. Zapier connector with: ElevenLabs, GitHub (Zapier connection), YouTube (his channel), Webhooks code actions. Claude's own ElevenLabs connector. Claude GitHub connector linked **and the Claude GitHub App installed on the repo** (otherwise `git push` returns 403 "Claude doesn't have GitHub access"). `add_repo` with access push, clone once (`git clone --depth 1`), register_repo_root.
2. A short-lived fine-grained GitHub token (only that repo, Contents read/write, 7 days) given by the user for the Zapier code action; never write it into files or memory; ask him to revoke it after use.
3. If the Zapier code actions are missing, recreate them with `write_code_action` on `WebHookCLIAPI`: `commit_binary_to_github` (inputs source_url, gh_token, repo, path, message, branch; GETs source as raw bytes, base64-encodes, PUTs to api.github.com contents API, never returns the token) and `probe_url_bytes`. Code by Zapier (`CodeCLIAPI`) is NOT usable via MCP. Zapier's GitHub `create_file` CORRUPTS binary files (text decode): never use it for MP3/MP4.

**Per episode:**
1. Story (A3, check A10 log, user approves).
2. Voice: ElevenLabs connector `creative_generate_speech` with voice_id `FRNsKysalzYkXq9gjX2X` ("Sahil - Soft Podcast & Narration"), model `eleven_v3` (tags work), `generations_count: 1`, Devanagari script with tags. Never call it twice to retry (charges again). Cost: about 175 credits per 13 s, so about 900-1,000 per 70 s story; free tier 10,000/month (check `account_get_usage`). Zapier's own ElevenLabs action fails for this voice (library voice, free plan API); use the connector.
3. Get a fresh signed URL with `creative_get_flow_run_status` (flow_id + session_ids from step 2; no credits) and copy the `media[0].url` (mp3).
4. Commit it to GitHub with the Zapier code action: `execute_zapier_write_action(selected_api WebHookCLIAPI, action code_action_webhookcliapi__commit_binary_to_github, params source_url, gh_token, repo, path voice/epNN.mp3, message, branch main)`.
5. In the workspace: `curl -sL -o public/voice.mp3 https://raw.githubusercontent.com/sahil9292-cloud/munafabhaiji-assets/main/voice/epNN.mp3` (or pull the clone); verify with ffprobe.
6. Timing without SRT: A4b `align_whisper.py` (Whisper-small hi via sherpa-onnx; model from GitHub releases). Then A4 step 4-5 and build/QA/render as A7-A8.
7. Upload: copy the final share MP4 (crf 25, 10-20 MB) into the repo clone at `video/epNN.mp4`, `git add`, commit, `git -c push.negotiate=true push origin HEAD:main`. Then Zapier YouTube `upload_video` (selected_api YouTubeV4CLIAPI, tool youtube_upload_video) with `video` = `https://raw.githubusercontent.com/sahil9292-cloud/munafabhaiji-assets/main/video/epNN.mp4`, title (<60 chars, ends with #shorts), description (1-2 Hinglish sentences + 3-5 hashtags + the tagline), tags (5), `category_id` (22 People & Blogs was the default seen; Education 27 is better), `privacy_status` public (use private first for a new setup), `made_for_kids` false. Verified: a private test upload (3.8 s test video, 219 KB) succeeded and returned id + URL. NOTE: the connected YouTube channel reports channelTitle "Sahil Garg" (id UCxDarpxLNCzqvl5dP4ScDqg). The user confirmed (Nov 2026) this IS his channel: he only changed the username because the name MunafaBhaiJi was not available quickly; the channel name stays as is for now and he will rename it later. Do not ask again; just keep using the video branding "MunafaBhaiJi".
8. Log: add the episode row to A10 (propose_skills edit, user approves) and a log line in the repo (`log/published.md`: date, Ep, book, lesson, title, YouTube link). Report title + link + anything fixed in QA. If any step fails, say which one and why; never publish an unchecked video.

**A12b. Setup guide for a NEW chat / second account (do these in order, test each, tell the user plainly what is missing):**
1. claude.ai Settings > Connectors: add **Zapier**, **ElevenLabs** (official connector; it generates his voice and shows credits), **GitHub** (and install the Claude GitHub App on the repo: https://github.com/apps/claude/installations/select_target; without it `git push` returns 403).
2. In Zapier (use `get_configuration_url` for the MCP config page): connect **ElevenLabs** (API key from ElevenLabs), **GitHub** (the account that owns the repo), **YouTube** (the channel's Google account; the upload goes to the account that is connected), optionally Google Drive. Then enable the apps/actions in the MCP server (`discover_zapier_actions` then `enable_zapier_action`: ElevenLabs, GitHub, YouTube, Webhooks by Zapier). Check with `inspect_zapier_actions` and `list_zapier_connections` (each app shows its default connection and account; pass `connection_id` when more than one).
3. GitHub: create a PUBLIC repo (he uses `munafabhaiji-assets`; only audio/video/log files go there, never scripts or secrets) with a README, folders `voice/`, `video/`, `log/`. Public is required so the workspace can read raw files without an attached private repo.
4. Create the two Zapier code actions on `WebHookCLIAPI` if missing (A12 step list), then ask the user for a short-lived fine-grained token (repo-only, Contents read/write, 7 days). Revoke after use.
5. In the workspace: `add_repo` (access push) then `git clone --depth 1` then `register_repo_root`. First time a push may be refused until the Claude GitHub App is installed.
6. Smoke test before real work (about 5 minutes, no public output): generate a short line with the ElevenLabs connector (30 words, 1 take), commit it with the code action, curl the raw URL and ffprobe it, run `align_whisper.py`, make a 3 s test MP4 with ffmpeg, push it, upload it with `privacy_status: private`, then ask the user to delete the test video.
7. Free-plan limits to remember: no Claude scheduled tasks and no browser/computer control; Whisper model and `align_whisper.py` need the GitHub-release download; ElevenLabs free = 10,000 credits per month (about 8 videos).

**Several ElevenLabs accounts (he has 4, 10k credits each):** Zapier can hold several ElevenLabs connections (`manage_zapier_connections` to add, `list_zapier_connections`, pass `connection_id`), but the Zapier ElevenLabs action cannot use his library voice (free-plan API limit), so it is only useful for premade voices. His voice "Sahil - Soft Podcast & Narration" (id FRNsKysalzYkXq9gjX2X) works through Claude's ElevenLabs connector, which uses ONE account at a time: to switch accounts he reconnects the connector in claude.ai Settings > Connectors, and the voice must exist in that account's library. Rotating free accounts for credits is untested here and may conflict with ElevenLabs terms (free tier has no commercial licence); remind him to check before monetising. Check credits with `account_get_usage` before each episode (one episode is about 900-1,000 credits).

**Scheduling:** Zapier's Schedule app is only a trigger for Zaps, it cannot start a Claude session or the Remotion render, and this Zapier MCP has no create-Zap tool. Real scheduling needs a Claude scheduled task (paid plan). On the free plan the user starts each episode by typing "next episode"; a Zapier reminder message is the only optional helper.

Scheduled-task prompt (free plan has no scheduled tasks; paid plan only): start with "Read the cartoon-story-video skill fully, especially A10, A11, A12", then run Per episode steps 1-8; because voice and upload are now automatic the only human gate is story approval, so the task should message the story + title and wait for approval (or, if the user switches to unattended mode, pick the next unmade lesson from A10).

## A13. Style study: continuous-flow office story (Nov 2026; the user loves this feel, so copy the method, never the content)

Source: a 102 s, 720x1280, 30 fps reel from another channel (Lesson 12, an office story). Studied from 30 evenly spaced frames, a 6 fps strip of the blackboard moment and a Whisper transcript. Motion between sampled frames is inferred, not seen. Use it as a style and flow reference only: our own characters, names, channel mark and stories (originality rule in section 0).

**A13.1 Story shape that worked**
Hook line (someone says the sharp line first) -> flashback with a small paper label "Pichhle hafte" -> the same idea said again today by someone else and praised -> proof (notebook page with last week's date and the same words) -> calm confrontation ("Aisa kyun?") -> boundary line -> lesson card -> small twist (board writing + notebook callback) -> one-line outro with Follow pill. About 30 shots in 100 s, average 3.4 s per shot.

**A13.2 Continuous flow (the thing that makes it feel like one film)**
- ONE set for the whole story (a meeting room). Same window, clock, picture, plant, rug and whiteboard in every wide shot, in the same positions.
- Shot ladder, repeated: WIDE (all seated, manager standing) -> MEDIUM two-shot -> SINGLE on the speaker -> REACTION single of the listener -> INSERT (hands, notebook, board) -> back to WIDE. Wide returns at every time jump or scene change so the viewer re-orients.
- Each line gets the speaker on screen. The reaction shot comes on the pause, not on the word.
- Props are objects of the plot, not decoration: notebook, marker, mug, pen. State persists: whatever is written on the board or notebook stays visible in every later shot of that object (build with a shared `boardText` / `notebookPage` state that every scene reads).
- Same cast, same clothes, same seats in all shots. Camera = slow push or small zoom on every shot; cuts every 2 to 4 s.

**A13.3 Character design (how the humans are drawn)**
- Flat vector, almost no outline: soft shading on face and clothes, a faint darker tone for folds. (Ep 01 uses thick outlines; the new look can be tried as v3 only if the user asks.)
- Realistic Indian skin tones, varied from light brown to deep brown. Slightly long, natural proportions, not chibi. Round head, small ears, simple nose, visible neck and collar.
- Eyes: white sclera with a brown iris; thin dark brows. The acting is in the eyes and brows: calm closed eyes (composed), eyes sliding sideways (doubt), eyes wide (shock), small smile. Mouth opens only while that person speaks.
- Hands are shown with fingers (resting on the table, holding a pen, flat on a notebook). Hands do a lot of the acting.
- One identity per person: one hair shape, one solid kurta colour, one accessory. Examples of the pattern: long straight hair + teal kurta + ID lanyard; short hair + mustard kurta; curly hair + blue kurta; hair bun + green kurta; the authority figure: maroon kurta, glasses, small moustache, marker in hand, standing.
- Cast sits behind a table in a row; the table edge crops the lower body, so only torso, arms and hands are drawn.

**A13.4 How the blackboard writing is staged (shot by shot)**
1. MEDIUM FRONT of the writer, standing near the board, marker in hand (line: "X ne board par likha,").
2. CUT to BACK VIEW: head of dark hair and the back of the kurta fill the lower-left, the camera is pushed in so the whiteboard fills the frame, the right arm is raised with the marker at the top of the board. Hold about 1.5 s. This shot needs a back-view figure (new drawing: back of head, ear, collar, kurta back, raised arm). The current `Person` has none, so draw `PersonBack` in the same flat style.
3. The text appears as a block within about 0.2 to 0.3 s (not typed letter by letter); at the same moment the arm drops to the end of the written line, as if it just finished writing. The text is plain dark-navy sans, 2 lines, centred high on the board, 8 to 10 words.
4. Hold the text about 1.5 s, then CUT to the WIDE shot: the same words now sit small on the board in the background (persistent state).
5. Later FRONT shots of the writer show the same text on the board behind him.
6. To make it feel hand-written, add a tiny 4 to 6 frame wipe from left to right under the pop, or draw the text with a `clip-path` reveal over 0.5 s. Both are fine; the reference pops it in.
- Empty board before writing has one faint squiggle as a 'glare' mark; remove it when the text appears.

**A13.5 Notebook insert (callback shot)**
Top-down on a wooden desk: an open notebook, two arms entering from the bottom, one holding a pen. Left page printed with an older date and small bullets, right page has the key sentence in a handwriting font, underlined. Used twice: once as flashback proof (dated last week), once to pay off the twist. Two pages with two different dates is the proof device.

**A13.6 Time and emotion devices**
- Flashback: a small paper-style label ("Pichhle hafte") at the top-left under the channel mark, kept on for the whole flashback.
- Laughter or ridicule: a crumpled-edge paper frame inset on a solid maroon background (hold about 1.5 s).
- Lesson card: a torn-paper banner drops from the top over a wide shot (small "LESSON NN", title, author line) and stays about 3 shots. For us: `LESSON NN` = channel episode number, the book law title, the book name.
- Outro: one spoken line, a Follow pill with the channel name appears at top.

**A13.7 Captions in that reel**
Dark rounded pill, white bold sans text, one key word in mustard yellow, centred at about 60 to 65 percent height, 2 to 4 words, updates every beat. We keep our own caption style (A5/A11); the pill is an allowed alternative if the user picks it.

**A13.8 Checklist when writing a new episode in this style**
- One room, one cast of 4 to 6, one object that carries the plot.
- Write rows so that every 2 to 4 s has a new shot type from the ladder in A13.2.
- Plan the evidence insert (notebook, phone, receipt) and the board or screen line in the script rows, with `\n` for line breaks.
- Add a back-view figure and a persistent-state board before building scenes that need them, and show the user a still of that shot first.

## A13b. Second style study: home-drama story (Nov 2026; same channel family as A13, 110 s, 720x1280)

Studied the same way as A13 (30 frames + Whisper transcript, motion between frames inferred). Style and method only; never copy the characters, names, lines or channel mark.

**A13b.1 What is new compared with A13**
- **Letterboxed layout:** the animation fills only the top ~69 percent of the 9:16 frame (about y 0 to 880 of 1280), ending in a hand-torn paper edge; the bottom ~31 percent is plain cream paper. Captions sit INSIDE the animation, just above the torn edge. A13's office reel was full-bleed. Offer the user both layouts; the letterbox keeps art clear of the Shorts and Reels buttons.
- **Warm paper look:** cream paper texture over the whole frame, rugs and banners with torn, uneven edges and a thin gold line, muted palette (slate-blue sofa, mustard cushion, maroon, teal, cream).
- **Tight crops on purpose:** the legs are cut by the torn edge in medium shots, so each frame is torso, face and hands. Wide shots show the full room with small figures.
- **Concept illustration inside the lesson card:** the lesson card is a torn-paper picture frame on top (a simple diagram of the idea, here a person inside a gold oval 'personal space' bubble, the other person with a heart above her head) and a maroon banner below ("LESSON NN", book law title, author). The diagram animates over 4 beats while the narrator explains: bubble draws in, heart pops, a small sticky note ("Pehle poochho.") lands, then the sticky goes. This turns the book idea into one picture.

**A13b.2 Story shape (home drama, about 110 s)**
Child states the line in the first 2 s ("Mummy, Bua aayengi toh namaste kar dungi, par iss baar gaal nahi khinchwaungi") -> parent laughs it off -> doorbell -> relative enters with affection -> hand reaches for the cheek -> child steps back and says the boundary calmly -> relative guilt-trips ("ab pyaar bhi nahi kar sakti?") -> parent scolds the child -> child explains in one calm sentence ("namaste ki, bas gaal khinchne se mana kiya") -> long silence beat -> relative: "bachpan se aise hi pyaar karti aayi hoon" -> child: "pehle bhi achha nahi lagta tha, bas bolti nahi thi" -> parent to relative: "mujhe bhi lagta tha ki sharma rahi hai, maine hi dhyan nahi diya" -> LESSON CARD with the concept diagram -> resolution: relative makes space, "achha, gaal nahi khinchungi" -> warm ending that flips the opening trope (a dance reel, hands held, "mujhe bhi nachayegi?" "haan! har baar aap hi meri khichai karti ho, aaj meri baari!").
Pattern to reuse: wrong behaviour from someone who loves -> calm boundary -> pushback and guilt -> one honest sentence -> the pushing person realises -> the lesson card names it -> a happier version of the same situation at the end. The lesson card lands at about 60 to 65 percent of the runtime.

**A13b.3 Acting and camera details seen**
- The reaching hand (arm extended toward the cheek) and the step-back lean are the key beats; give both an 8 to 12 frame ease (`eio`) instead of a cut.
- Each speaker gets a single; the listener's reaction single comes on the pause. Two-shots on the sofa for the friendly final scene, sitting figures with arms in the lap, a hand gesture while talking.
- Insert objects as set dressing and plot: a side table with cups and a tray when tea arrives, cushions, a framed picture; the same objects at the same places in every shot of that room.
- Smile shows by mouth and eyes (half-closed, relaxed) in the closing shots; serious moments use a flat mouth and open eyes.
- The silence beat is a held reaction shot (about 1.5 s) with a small blink and a slight look-down.

**A13b.4 Character design (same family as A13.3)**
No outline, flat fills with soft shading; realistic brown skin tones; round head, long neck, small ears, simple nose, white eyes with brown iris and thin brows; hair is one clear shape per person (ponytail with a hair tie, low bun); one outfit per person (teal tee + dark trousers for the child, mustard kurta + cream dupatta for the parent, maroon kurta + cream dupatta for the relative). Children are shorter, with a slightly larger head; adults carry the dupatta as a flat cream shape over the shoulder.

**A13b.5 Checklist for our next episode if we choose this look**
1. Decide the layout with the user: full-bleed (A13) or letterboxed (A13b). If letterboxed, set the stage to 1080x1320 at the top and fill the rest with the paper texture; captions at the lower edge of the art.
2. Draw the torn edge once as an SVG path and reuse it for the frame bottom, banners and the paper frame of the lesson card.
3. Build the lesson card as a component: paper frame + diagram slot + maroon banner; one diagram per episode, animated in 4 beats.
4. Keep one house or office per story, with 3 to 5 camera positions and persistent props.
5. Show the user a still of the lesson card and of one single shot before building all scenes.

## A14. Methods borrowed from GitHub repos (studied Dec 2026; ideas ported to Remotion, no code copied unless noted)

Most of these repos are HyperFrames/GSAP (HTML) projects, our kit is Remotion, so take the METHOD and re-implement it with `useCurrentFrame`. If GSAP is ever used inside Remotion, drive a PAUSED timeline from the current frame (never let it run on requestAnimationFrame).

**A14.1 Handwriting for notebook and blackboard text: `gkurt/tegaki` (MIT, `npm install tegaki`, `tegaki/react`, has a Remotion example)**
- Turns a font into animated handwriting. Bundled fonts include Caveat, Italianno, Tangerine, Parisienne (Latin) and Tillana (Devanagari + Latin). Other fonts need its studio to make a custom bundle.
- Use for: the notebook page (A13.5) with Caveat, and the board text (A13.4) if we want letter-by-letter writing instead of a pop-in. Only the Latin fonts matter for Roman Hinglish captions.
- Status: TESTED in this workspace (Dec 2026). `npm install tegaki remotion@4 @remotion/cli@4 react react-dom` works. Remotion integration: `import {TegakiRenderer} from 'tegaki/react'; import caveat from 'tegaki/fonts/caveat';` then `<TegakiRenderer font={caveat} time={seconds} style={{fontSize: 96, color: '#1d2b53'}}>text</TegakiRenderer>` with `time = Math.max(0, frame / fps - startSeconds)`. The `time` prop is controlled time in seconds, so stills render the exact stroke at any frame (verified at frames 20, 45, 75, 110, correct and deterministic). Default speed is slow (about 'Pehle do' in 3.7 s): multiply the time (`t * 2.5`) or use its `timing` option to fit the narration. Place it inside the notebook or board with an absolutely positioned div, fixed width so it wraps. A still check at 1080x1920 takes about 20 s per frame.
- Fallback without the library: hand-reveal with one progress value `p = seg(t, a, b)` that drives BOTH the stroke dash offset and the pen position (sample the path at `p`, subtract the pen-tip offset). Draw outlines first, then fade in fills, and lift the pen between separate strokes (idea from the open-design whiteboard-animation skill, MIT).

**A14.2 Sound from motion: `AgentsORG/design-engineering` (MIT)**
- Make sound a cue sheet, not a pile of effects. Each animation event gets a row: `frame, role, x, y, size`. Roles: click (stepped reveal, 10 to 20 dB under the bed), thud (a big object settles), dropout (bed ducks about 0.5 s before a key reveal), whoosh (cut or camera move).
- Mapping: size sets pitch (big = low), x sets stereo pan, y sets brightness (higher = brighter).
- Add to `gen-sfx.mjs`/`SFX` data: build the `SFX` array from the same event list the scenes use, so a retimed scene moves its sounds automatically. Keep the pad bed quiet and duck it under thuds.

**A14.3 Variety audit before building: `tugrawork-creator/saas-motion-kit` `tools/variety_audit.py` (MIT)**
Before building a new episode, write the shot ledger as a markdown table (`#, start, dur, shot_type, transition_out, entrance, ease, direction, notes`) and check by hand or with a small script that mirrors these rules:
- Same non-motif transition on two cuts in a row: warn. Any transition used more than 2 times in a film under 60 s (3 times if longer): warn.
- Same entrance or same direction on 3 rows in a row: warn. Fewer than 3 distinct eases, or one ease on more than half the rows: warn.
- Shot lengths: if more than 60 percent of shots (rounded to 0.25 s) sit within 0.25 s of the most common length: warn (monotone rhythm).
- A film over 15 s needs at least one marked surprise row (`surprise:` in notes), and no gap between surprises longer than 18 s.
- Prefix a deliberate repeat with `motif:` to exempt it.
- Compare with the last 3 episodes (use the A10 episode log): do not reuse the same new prop or entrance.

**A14.4 Diagram draw-on for the lesson card: `omkamal/animated-diagrams-skill` (Apache-2.0)**
Use its five-act order for the concept diagram on the lesson card (A13b.1): Establish (empty frame, label), Build (nodes enter staggered), Connect (edges draw on), Flow (one pulse travels along an edge), Resolve (hold, one accent). In Remotion draw edges with `@remotion/paths` (`evolvePath`) or stroke-dashoffset driven by frame. Do not import its GSAP code.

**A14.5 Per-beat QA and cue checks: `AbubakrChan/product-launch-motion` (MIT)**
Add to the A8 QA: one frame per beat (at the start time of each caption row) into a contact sheet, then fix; check loudness with ffmpeg (`loudnorm` measure, target about -14 LUFS for Shorts); each sound effect sits on the start of the word it belongs to; springs only with a tiny overshoot.

**A14.6 Studied and not needed now**
`gongnyang/reelforge` (cinematic typography fragments, no cartoon art), `alchaincyf/huashu-design` (HTML design skill; no camera-rig details found), `nateherkai/hyperframes-student-kit` (footage editing, silence cutting; our voice is TTS), `nutllwhy/hyperframes-motion-library` (data and chart cards; possibly the myth-correction card idea), `openai/plugins` (page could not be read). `remotion-dev/skills` is the official Remotion rule set (Series, TransitionSeries overlays); read it when a Remotion API question comes up.

## A12c. Zapier workflows can now be created from the workspace (tested Dec 2026)

The Zapier MCP now has workflow tools (`create_workflow`, `create_workflow_draft`, `update_workflow_draft`, `run_workflow_draft`, `publish_workflow_draft`, `enable_workflow`, ...). Read `skill://zapier/build-workflows/SKILL.md` (via `get_zapier_skill`) before building. So the daily upload no longer needs a hand-built Zap. Tested: a private workflow `MunafaBhaiJi daily queue check (dry run)` (id 01a23167-b2cc-7881-abb8-59ec2ad72767), trigger Schedule by Zapier `everyDay` at 9:00 AM Asia/Kolkata, one step that reads `queue/queue.json` from the assets repo through the GitHub connection. The draft test run finished and returned the first pending item. It was published DISABLED (dry run only, no upload).
- Queue file: `queue/queue.json` in `sahil9292-cloud/munafabhaiji-assets`, shape `{"items":[{"id","status":"pending|done","video":"<raw github url of the mp4>","title","tags":[],"privacy":"private|public"}]}`. A test item with status `test` is in it now: remove it before going live.
- To go live: add a step that runs the YouTube `upload_video` action (connection id in the memory note) with `video` = the item's raw URL, then a step that sets that item's status to `done` in `queue.json` (read the file SHA first, then Create or Update File). Test with `privacy: private`, then enable the workflow.
- Still true: the Zapier workflow only uploads. Making the episodes (story, voice, render) still happens in a Claude session; Zapier cannot start Claude. Make episodes in batches, push the MP4s to the repo and append to `queue.json`.
- Live runs of an enabled workflow use Zapier tasks (draft test runs do not). Check the account's task limit before enabling a daily workflow.
- Zapier plan facts (zapier.com/pricing, Dec 2026): Free = $0, 100 tasks/month, 2-step Zaps and MCP only. Webhooks, Premium apps and multi-step Zaps need Professional (from $19.99/month). Zapier MCP calls are free until 5 Jan 2027 (noon ET), after that each successful call uses 1 task. The user decided: Zapier is kept ONLY for the YouTube upload (1 video = 1 task, 100 tasks/month is plenty), and everything else moves to GitHub. So the upload Zap must fit the plan: with the Free plan use a 2-step Zap (schedule trigger, then YouTube upload) and let GitHub Actions or Claude mark the queue item done; the 3-step version above needs Professional.

## A12d. Voice via Cartesia (tested Dec 2026; replaces ElevenLabs as the planned voice)

The user chose Cartesia (play.cartesia.ai) over ElevenLabs: free plan 20,000 credits per month, API usable on the free plan with his own custom voice, no library-voice paywall seen so far. The ElevenLabs flow in A12 still works as a fallback.

**A12d.1 Facts**
- Voice: his own private Hindi voice, name `Ppod8`, id `d5e1b323-d22f-4c9d-832f-13a647e2fa19` (language hi, accent standard-hindi, owner = the user, not a Pro clone). He says it speaks Hindi and English words well in the Cartesia playground.
- API: `POST https://api.cartesia.ai/tts/bytes`, headers `Authorization: Bearer <key>` (keys start `sk_car_`), `Cartesia-Version: 2026-08-14`, JSON body `{model_id:"sonic-3.6", transcript, voice:{mode:"id", id}, language:"hi", generation_config:{speed, emotion}, output_format:{container:"mp3", sample_rate:44100, bit_rate:128000}}`. Response is the mp3 bytes.
- The workspace cannot reach `api.cartesia.ai` (proxy 403, do not try to bypass). Since Dec 2026 the voice is made by a GitHub Action (see A12e), which needs no Zapier task. The Zapier code actions below are the old fallback (they work, but after 5 Jan 2027 every Zapier MCP call uses 1 task).
- Zapier has NO Cartesia app. Use the Webhooks code actions (selected_api `WebHookCLIAPI`), created in the user's Zapier account:
  - `code_action_webhookcliapi__cartesia_tts_to_github`: params `cartesia_key, voice_id, transcript, language, model_id, speed, emotion, gh_token, repo, path, branch, message`. POSTs to Cartesia, then commits the mp3 to the GitHub repo through the Contents API. Returns `tts_status, byte_length, transcript chars, github_status, committed_path, content_sha` (never the audio). On 401/402/429 it flags a quota or auth error. Run with `execute_zapier_write_action`.
  - `code_action_webhookcliapi__cartesia_get_voice`: params `cartesia_key, voice_id` (one voice) or `cartesia_key, search` (list). Zero credits. Use it to verify a voice id.
- After the commit, the workspace pulls `https://raw.githubusercontent.com/sahil9292-cloud/munafabhaiji-assets/main/<path>` (the repo is public, so only audio, video and logs go in it) and continues with `align_whisper.py` (A4b) exactly as in the ElevenLabs flow. No SRT exists from Cartesia.
- Check the audio before sending: ffprobe the duration, run Whisper-small as a rough word check (it is weak on Hinglish, treat it as a hint, the user's ear decides).

**A12d.2 Credits (measured)**
- 1 credit per character. Measured on a 33-word Hinglish line: Roman script 184 chars for 10.8 s = about 1,030 credits per minute, so 20k credits is about 19.5 minutes. Devanagari with English words in Roman: 161 chars for 10.5 s = about 920 credits per minute, about 21.8 minutes. Cartesia's page says 750 to 800 per minute, that is for English; Hindi cost more.
- A 70 s episode costs about 1,100 to 1,200 credits, so one free account gives about 16 to 18 episodes per month. Count the transcript characters of every request and keep a running total in the episode log. Whether `<break/>` tags cost credits is not known: measure once.
- Retries cost credits again, so generate the whole script once, listen, then regenerate only the rows that failed.
- Free plan has NO commercial licence. Before monetising, the user needs Pro ($5 per month, 100K credits, about 85 episodes, commercial licence). Rotating several free accounts may break Cartesia's terms: tell the user, do not assume it is allowed.

**A12d.3 Direction inside the voice (user decision: use emotion AND speed, break and SFX)**
- Emotion: `generation_config.emotion` or the inline tag `<emotion value="sad"/>`. Documented as beta and ENGLISH ONLY, best on 'Emotive' voices, tag must match the text. Whether Ppod8 reacts to it in Hindi is NOT confirmed (the user said he will test in the playground). Safe values first: neutral, calm, sad, angry, scared, content, then frustrated, surprised, proud, anxious. Always pair emotion with the next two tools so the line still works if emotion does nothing.
- Speed: `generation_config.speed` 0.6 to 1.5 or inline `<speed ratio="0.8"/>`. Treat it as guidance, use big steps (0.8 rather than 0.95). Slower for suspense and the lesson line, faster for panic.
- Pause: `<break time="500ms"/>` (up to 30 s). Put breaks at the pauses already marked as caption rows, before a reveal, and after a question.
- Sound: the mood is also carried by the SFX cue sheet (A14.2) and the pad: duck the pad under the narration, add a thud on a shock line, a whoosh on a cut.
- Do NOT put the tags into the caption script (`script.txt`). Keep two files: `script.txt` (captions, A3) and `voice.txt` (the text sent to Cartesia, with tags). The two must have the same number of sentence rows so `align_whisper.py` can map them.

**A12d.4 Script language for the voice (DECIDED by the user, Dec 2026: option C2)**
He listened to both test clips and chose `test/cartesia_test2_devanagari.mp3` because the pronunciation was correct. Rule: `voice.txt` (the text sent to Cartesia) is Hindi in Devanagari with English words (car, investment, EMI, loan) in Roman. The captions in `script.txt` stay Roman Hinglish. Both files must have the same number of sentence rows. Devanagari is also cheaper per minute (about 920 credits/min vs 1,030).

**A12d.5 Keys and tokens (lessons)**
- Keys given in chat are pasted in plain text: never write them to a file, the skill, memory or the repo. Pass them only as parameters of one call, and tell the user to revoke them after the session. The user revoked the Cartesia key and the GitHub tokens at the end of the Dec 2026 test, so a new session needs fresh ones.
- GitHub fine-grained token for the repo must have Repository access 'Only select repositories' = `munafabhaiji-assets` and Repository permissions **Contents = Read and write** (not Actions, not Metadata). Wrong permission gives 403 'Resource not accessible by personal access token'. The Dec 2026 debugging cost four tokens because the 'Contents' permission was missing each time; a token with only 'Actions' fails the same way. A cheap check: run the code action with the 8-character transcript 'Namaste.' (about 8 credits) before a real line.
- Do not debug with the full script: each failed attempt can burn credits.

**A12d.6 Multiple accounts and keys (BUILT, see A12e)**
Keys live in GitHub Secrets (`CARTESIA_KEY_1`, `_2`, `_3`), never in chat, files, memory or the repo, and Claude never needs to see them. Rotation is done by `tools/cartesia_tts.py`: first key under about 17,000 credits for the month, switch on 401/402/429, retry only the failed row, counts kept in `tts_usage.json`. The earlier Zapier Storage vault was a test only and is retired (its UUID was pasted in chat, so the user should delete that Zap/secret). Do not ask the user to paste keys again.

## A12e. Voice via GitHub Actions (built and tested Dec 2026; this is the CURRENT voice flow)

Why: the workspace cannot reach Cartesia, and Zapier costs tasks and (Webhooks) a paid plan. GitHub is reachable, `git push` works from the workspace, and a GitHub Actions runner has open internet. Public repo = free minutes. Zero Zapier tasks.

**Repo files** (`sahil9292-cloud/munafabhaiji-assets`, public, main):
- `tools/cartesia_tts.py`: reads `tts_jobs/*.json`, makes every missing mp3, rotates keys (budget `KEY_BUDGET` default 17000 credits per key per month, counts characters), writes `tts_usage.json` (month + used per key). Keys only from env `CARTESIA_KEY_1..9`, never printed.
- `.github/workflows/tts.yml`: runs on push to `tts_jobs/**` or manually, passes `secrets.CARTESIA_KEY_1/2/3`, then commits the new mp3s and `tts_usage.json` back (permissions contents: write). Keys 1 to 4 are already wired in `env:`; for a 5th key add its line to the `env:` block and its voice id to `VOICE_IDS` in `tools/cartesia_tts.py`.
- Job file `tts_jobs/<name>.json`: `{"jobs":[{"path":"voice/ep02/l01.mp3","transcript":"...","language":"hi","speed":0.9,"emotion":"sad"}]}` (speed, emotion, model_id optional; do NOT set voice_id: each Cartesia account has its OWN copy of the voice, so the script picks the voice id that belongs to the key it uses, see the map in A12f). An existing mp3 is skipped, so to redo a line delete its mp3 or change its path. `tts_jobs/_check.json` is the 8-credit smoke test ('Namaste.').

**Flow per episode:**
1. Story approved, then `voice.txt` per A12d.4 (Devanagari + Roman English words, tags per A12d.3).
2. Write one job per sentence row (so one bad line is redone alone) into `tts_jobs/epNN.json`, commit and `git -c push.negotiate=true push origin HEAD:main` (clone is at `/home/claude/munafabhaiji-assets`; if the checkout is old, `git fetch --depth=1 origin main && git reset --hard origin/main` first, and always fetch again after Actions commits).
3. Wait about 1 to 2 minutes for the Action, fetch, check each mp3 with ffprobe and a Whisper hint, concatenate with the planned pauses, then `align_whisper.py` (A4b) and build as A7.
4. If the Action fails: the user can open the Actions tab; common causes are a missing Secret name, an expired or exhausted key (401/402/429, the script moves to the next key), or no key left ('All keys exhausted').

**One-time setup for the user** (directly on GitHub, never in chat): repo Settings > Secrets and variables > Actions > New repository secret, names `CARTESIA_KEY_1`, `CARTESIA_KEY_2`, `CARTESIA_KEY_3`. Direct link: github.com/sahil9292-cloud/munafabhaiji-assets/settings/secrets/actions (needs the repo-owner account and desktop view). Secrets are write-only (nobody, including the owner, can read them back), masked in logs, and not given to fork PRs. Do not add collaborators. Tested: `test/actions_check.mp3` was made through the Secret, usage showed `CARTESIA_KEY_1: 8`, no Zapier task used.

**Credits and licence:** same as A12d.2. Free plan has no commercial licence (Pro $5/month before monetising).

## A12f. SETUP GUIDE for a new chat or a new Claude account (so nothing has to be re-explained)

Everything below is written so a fresh chat can rebuild the whole pipeline. The user (Sahil) writes Hinglish in Roman letters, wants discussion before building, and answers in Hinglish.

**What lives where**
- Skill (this file): all rules, code kit and the facts below. Memory note `/areas/cartoon-story-video.md`: short project history.
- Public repo `sahil9292-cloud/munafabhaiji-assets` (main): `tools/cartesia_tts.py`, `.github/workflows/tts.yml`, `tts_jobs/`, `tts_usage.json`, `queue/queue.json`, `voice/`, `video/`, `test/`, `log/`. Only audio, video, logs and code go there. NEVER keys, tokens or scripts with secrets.
- Keys: GitHub Secrets of that repo (`CARTESIA_KEY_1` to `_4`). Claude can never read them and never needs to. Never ask the user to paste a key or token in chat; if he does, tell him to revoke it.
- Zapier: used ONLY for the YouTube upload (and the daily queue Zap, see A12c). Everything else is GitHub.

**Cartesia accounts and voice ids** (voice ids are not secrets; each works only with its own account's key)
| Secret name | Voice id |
|---|---|
| CARTESIA_KEY_1 | d5e1b323-d22f-4c9d-832f-13a647e2fa19 |
| CARTESIA_KEY_2 | 6195b30f-3ce3-40b1-91f4-cf223baca2ad |
| CARTESIA_KEY_3 | c621f587-e97b-4304-91e9-f21acf10d3c0 |
| CARTESIA_KEY_4 | 51288c30-7b1c-43a6-b514-f436bdff6ead |
The same table is `VOICE_IDS` in `tools/cartesia_tts.py` (pushed Dec 2026). Keys 2 to 4 and their voices are not yet tested: the first time a key is used, run the 8-credit 'Namaste.' check. Free credits are 20,000 per account per month; the script switches key after about 17,000 characters.

**Setup order for a NEW chat on the same account (about 5 minutes)**
1. Read A0, A10, A11, A12d, A12e, this section. Connectors needed in claude.ai: Zapier (for the YouTube upload only) and GitHub (Claude GitHub App on the repo so `git push` works: https://github.com/apps/claude/installations/select_target).
2. `add_repo` (owner sahil9292-cloud, repo munafabhaiji-assets, access push). Clone (`git clone --depth 1`) or, if it exists, `git fetch --depth=1 origin main && git reset --hard origin/main`. Always fetch again after the Action commits audio. Register with `register_repo_root`.
3. Smoke test (8 credits): `tts_jobs/_check.json` with 'Namaste.', push, wait 1 to 2 minutes, fetch, check `test/actions_check.mp3` with ffprobe and that `tts_usage.json` counts the characters. Delete the mp3 first if it exists, because existing files are skipped.
4. Whisper model for `align_whisper.py` (A4b): download from GitHub releases (sherpa-onnx-whisper-small). Remotion kit and Chromium come from the skill folder (A9).

**Setup for a NEW account or NEW repo (the user's job, tell him step by step in Hinglish)**
1. Create a PUBLIC GitHub repo and copy the files above (ask Claude to push them). In the repo: Settings > Secrets and variables > Actions > New repository secret: `CARTESIA_KEY_1` etc. Direct link pattern: github.com/<owner>/<repo>/settings/secrets/actions (owner account, desktop view). Also Settings > Actions > General: workflow permissions can stay default because the workflow sets `contents: write`.
2. In each Cartesia account (play.cartesia.ai): create the voice (his own Hindi voice), copy its voice id into `VOICE_IDS`, create an API key (Playground > API keys, starts `sk_car_`), paste it ONLY into GitHub Secrets.
3. Zapier: connect GitHub, YouTube (the channel's Google account) and enable `upload_video`. Zapier Free = 100 tasks, 2-step Zaps; Webhooks and multi-step Zaps need Professional (A12c). Check zapier.com/pricing, it changes.
4. Run the smoke test above.

**Known limits and honest warnings**
- Cartesia free plan has no commercial licence: before monetising, Pro ($5/month, 100K credits) is recommended; rotating several free accounts may break Cartesia's terms, so tell the user and do not help hide it.
- Emotion in Hindi is unconfirmed (beta, English documented); always pair with speed and break.
- The workspace cannot reach api.cartesia.ai, Hugging Face, Drive or S3, and bypassing the allowlist is not allowed. The Action is the relay.
- Claude cannot start a session by itself: the user types 'next episode'. Make episodes in batches and let the upload Zap publish daily.
- Revoke any token or key ever pasted in chat. Retired and obsolete: the Zapier Storage vault and the Zapier Cartesia code actions (fallback only).

## A15. NEW SERIES FORMAT (decided Dec 13 2026; overrides the book-lesson idea in A1/A10 for all new episodes)

**The user restarted the channel from Ep 01 in a new style.** The old Rich Dad Poor Dad car-EMI video is archived: do not count it in the new episode log and do not continue the book lessons. New rules:
- **No book, no 'lesson number', no 'sabak' wording** anywhere (story, voice, captions, title, description). The takeaway is one plain line from the story itself.
- Style source: three reference reels the user shared (audio only, Dec 2026): an odd 'people call him crazy' hustler spots a business gap in something others treat as waste or friction (burnt cooking oil to biodiesel; a land-assembly broker with no land; remembering names as a trade). Shape: hook that raises a question ('sab use pagal kehte the'), a taunting line, the gap explained step by step with simple example numbers, a turn where the sceptics now come to him, the takeaway line, then the channel sign-off. 60 to 90 s. **Copy the shape only; story, names, lines and numbers are always new.** Example numbers are framed 'maan lo' unless a source is cited. Recurring protagonist idea: a small-time hustler everyone mocks.
- Closing: 'Main hu MunafaBhaiJi. Dhandhe ki baat, kahani ke saath.'
- Layout default: letterbox (animation in the top ~69%, A13b) unless the user says full-bleed.
- Upload only through Zapier (A12c), 1 video = 1 task. Titles: hook question + emoji + `#shorts` (under 60 characters). Description: 1 to 2 Hinglish lines then hashtags. **Standing hashtag set (the user's rule): `#shorts #animation #hindistory #businessideas #sidehustle #hinglish #dhandha #MunafaBhaiJi`**; tags: business idea hindi, side hustle india, hinglish kahani, MunafaBhaiJi plus one topic tag.

**New episode log (restart):**
| Ep | Story | Status |
|---|---|---|
| 01 | Kishan collects the temple's wilted marigolds that the mandir pays to dump, sells them dried to an agarbatti maker, then the sceptics bring him ten temples. Takeaway: 'Jo cheez aapko kachra lagti hai, kisi aur ke liye wo kaccha maal hoti hai.' Story approved by the user Dec 13 2026. | DONE and PUBLIC on YouTube (id 64wlRL2VmFA, uploaded private then made public on Dec 15 2026). 3D toon version, voice+SFX mix v6, 75.8 s, 23 scenes. |
Story script and voice files live in the repo: `ep01/voice.txt`, `tts_jobs/ep01_v2.json`, `ep01/voice2/lNN.mp3`.

**Voice recipe that the user liked the direction of (v2/v3/v4, Dec 2026):**
- One job per sentence row, inline tags before each phrase: `<emotion value="calm|frustrated|surprised|proud|content|neutral"/>`, `<speed ratio="0.8-1.1"/>`, `<volume ratio="0.85-1.2"/>`, `<break time="250-700ms"/>`; an ellipsis for a human hesitation. Do not also set generation_config speed.
- Tags make the track slow (86 s vs 67 s plain). The user found it too slow: after generating, speed the lines up with ffmpeg `atempo=1.15` (pitch is kept, costs no credits) and use 0.25 s gaps. Prefer fewer or shorter breaks next time.
- Cartesia credits for tags are unknown (the script counts tag characters too, so its counter over-counts at worst). Ask the user for the dashboard balance once to learn the real cost, then note it here.
- Emotion effect in Hindi is still unconfirmed; the user judges by ear.

**SFX: use the motion-reel palette (tested Dec 2026).** `tools/sfx_palette.mjs` in the assets repo is `sfx.mjs` from the motion-reel plugin, changed to read a hits file: `node tools/sfx_palette.mjs hits.json DURATION out.wav` (`--list` shows the palette: pop, click, tick, thud, whoosh, riser, swell, crash, sub, impact, bell, coins, blip, tok, boing, type). `hits.json` = `[{"t":seconds,"label":"...","sfx":"bell","opts":{"gain":0.4,"pitch":"G5","len":2,"verb":0.4}}]`; combine with `+`; riser and swell end ON the hit, whoosh peaks on it. Then mix: `ffmpeg -i voice.wav -i sfx.wav -filter_complex "[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.4[s];[v][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5"`. Take cue times from `align_whisper.py` word times, not from guesses. The motion-reel plugin itself (product showreels from a URL, canvas film) is NOT used for these cartoons; only this SFX idea is reused (hit list as one source of truth, sound on the word).

## A16. 3D TOON PIPELINE, SFX PLANNING, GITHUB/ZAPIER FLOW (Dec 2026; Ep 01 shipped with this)

**A16.0 Why 3D:** the 2D look felt childish and merged into one picture. User feedback in order: smaller watermark (8% bottom strip is OK), art must fill the 9:16 frame, richer details, every face/design must differ, one idea per shot (never temple + shop + flowers in one picture), real camera movement (not front view), then 'convert the rich 2D scenes to 3D'. He approved a 3D test, then the full 3D Ep 01 ('okey hai dal doo upload pr'). Quality bar: depth, textures, props, real camera moves, varied cast. Time is not a problem for him; quality is.

**A16.1 Source code lives in the public repo `sahil9292-cloud/munafabhaiji-assets`, folder `kit3d/`** (Remotion project: `src/t3d.tsx` Char, `w3d.tsx` sets/props/textures/camera, `shots3d.tsx` + `shots3d2.tsx` Ep 01 shots, `scenes.tsx` SCENES list, `Video.tsx`, `chrome.tsx`, `data.ts`, `tools/`, `package.json`). Also `mix/mix6.py` + `timing.json` + `hits.json` (the approved voice+SFX mix recipe) and `sfx/` (12-sound library). Start a new episode by cloning the repo, copying `kit3d/` to a work folder, `npm install` (needs three@0.170, @react-three/fiber@9, @remotion/three, @types/three, use-sync-external-store), replacing `caps.json`/`rms.json`/`data.ts` and writing new shots. Copy the PATTERN of the shots, never the story.

**A16.2 Stack and render:** three + @react-three/fiber + @remotion/three, one `ThreeCanvas` per shot, `MeshToonMaterial` with inverted-hull black outlines, canvas-generated textures (brick, rust tin, paving, road, Devanagari signboard, sky gradients, sun glow), fog, instanced petals, real camera moves (dolly, orbit, crane) so parallax is real, HTML overlays for speech bubbles and Rs panels. Render with software WebGL: `npx remotion render src/index.ts StoryVideo out/X.mp4 --gl=swangle --concurrency 2 --browser-executable="$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)"`. A whole 75 s video (2273 frames) took about 17 min; run in the background and poll. Stills for QA: `npx remotion still ... --frame=N --gl=swangle`; a range: `--frames=a-b`. To fix one shot, re-render only that range and re-join.

**A16.3 Layout:** clip container 1080x1766 with the scene full-bleed, torn-paper edge + cream strip at the bottom (about 154 px = 8%) holding the small logo (108 px), 'MunafaBhaiJi' and the tagline. Overlay: top-left logo pill, top 'EP 01' chip with sub-tag (e.g. 'Kachra = Kaccha maal'), captions at design top 640 (height 76). One `<Audio src=staticFile('voice.mp3')/>` (the mix already contains the SFX). Lip sync: `lip(name,t)` from `rms.json` inside `SPEAK` windows, `talk = lip*0.2` on the 3D Char.

**A16.4 Hard-won 3D rules**
- Portrait framing: at fov 34 on 9:16, visible width is about 0.34 x camera distance. Two-shots need camera distance 9 to 11 with the people at x +-0.95; closer cuts them off. Check a still of EVERY shot (contact sheet) before the full render; most fixes were camera distance, character x and overlay top.
- One idea per shot, camera always moving (push, orbit, crane, tracking). Wide shot when the place changes.
- Cast must look different: head shape (long, wide, round), hair (short, bald, shikha, pagdi, topi, curly), beard/mustache/glasses/scarf/tilak, body width and height, colours. The `Char` props are skin, shirt, pants, hair, hs, hat, head, bw, h, mustache, beard, glasses, scarf, walk, blink, mood (neutral|happy|laugh|shock|worried), talk, look, carry, basket, gest (talk|point|up), tilak. Characters walk with leg swing AND travel through the set (never walk in place).
- Signboards: draw text into a canvas texture; check alignment from a still (pull camera back, put the overlay lower).
- Errors seen: missing `use-sync-external-store`; `require` in tsx (use import); mood names must exist in the union; run `npx tsc --noEmit` before rendering.
- Not yet done for Ep 01 (do next time): frame-by-frame review of the final MP4, measuring loudness of the final mix.

**A16.5 SFX: plan it WHEN THE SCRIPT IS WRITTEN (user instruction, Dec 15 2026)**
1. As soon as the story is approved, add an SFX sheet under the script: a table `row/time | what the picture shows | sound | source (library file or palette sfx or new) | volume tier`. Sound only where the picture shows or implies it (footsteps when walking, rustle when flowers move, bag thud when dropped, notes counting at the money line). Plus one ambience bed per place (birds morning, street, wind rooftop, crowd murmur) and 1 to 3 palette hits for emphasis (bell on the lesson line, coins on the money line, whoosh/swell on turns).
2. Reuse the library first (`sfx/` in the repo, see `sfx/README.md`: footsteps_dirt, flowers_rustle, bag_drop, birds_morning, temple_bell_far, street_amb, scooter_pass, notes_count, wind_soft, crowd_murmur, men_laugh, petals_spread). Generate only what is missing: ElevenLabs sound effects v3 (`eleven_text_to_sound_v3`, one clear sound, short, concrete, name the space e.g. 'distant', 'close-mic', about 17 credits each). The workspace cannot download elevenlabsusercontent.com, so the signed URLs go into `sfx_jobs/<name>.json` as `{"items":[{"path":"sfx/x.mp3","url":"..."}]}` and the GitHub Action `fetch_sfx.yml` downloads them into the repo; ask the user for explicit approval before this relay, then `git fetch` and use. Add every new sound to `sfx/README.md` with its prompt.
3. Palette sounds (`tools/sfx_palette.mjs hits.json DURATION out.wav`, `--list` shows pop, click, tick, thud, whoosh, riser, swell, crash, sub, impact, bell, coins, blip, tok, boing, type): take hit times from the aligned word times (`caps.json` / `align_whisper.py`), never guesses.
4. **VOLUME (user asked to keep this under control):** the voice always dominates. Use the Ep 01 v6 levels in `mix/mix6.py` as the approved baseline: ambience beds about 0.38 to 0.55, action sounds about 0.9 to 1.8 (they are raw files that are quiet), far bell 0.75, palette hits gain 0.35 to 0.5, short fades on every sound. No sound may cover a spoken word. After mixing: measure with ffmpeg `loudnorm` (target -14 LUFS, TP -1.5), compare a loud SFX second against the voice, and send the user the audio-only mix (`.mp3`) to approve BEFORE the long render. Also a gentle duck (-6 dB) of ambience under voice is welcome. If the user says a sound is too loud or too quiet, change that one tier and keep a note here.
5. Licence: the ElevenLabs free-plan SFX and Cartesia free-plan voice have no commercial licence; before monetising regenerate on paid plans (say this once, not every time).

**A16.6 GitHub and Zapier: what connects how, and what Zapier counts**
- GitHub is the relay for everything heavy: the Claude GitHub App must be installed on the repo (https://github.com/apps/claude/installations/select_target) so `git push` works; always `git fetch --depth=1 origin main && git reset --hard origin/main` before changes and push with `git -c push.negotiate=true push origin HEAD:main`. GitHub Actions (`tts.yml` for Cartesia voice, `fetch_sfx.yml` for SFX downloads) run on the runner with open internet and use GitHub Secrets (`CARTESIA_KEY_1..4`; only KEY_1 set so far). None of this touches Zapier, so it never counts a task or a step.
- The repo is PUBLIC, so only audio, video, code and logs go in. Raw links: `https://raw.githubusercontent.com/sahil9292-cloud/munafabhaiji-assets/main/<path>`; check with `curl -sI` (HTTP 200) before upload.
- Zapier is used ONLY for the YouTube side: `youtube_upload_video` (1 successful call = 1 task) and `youtube_make_api_mutating_request` (PUT `https://www.googleapis.com/youtube/v3/videos`, querystring `part=status`, body `{"id":"<id>","status":{"privacyStatus":"public","selfDeclaredMadeForKids":false,"embeddable":true,"publicStatsViewable":true}}`) to publish. Zapier MCP calls are free until 5 Jan 2027 (noon ET); after that each successful call is 1 task. Free plan = 100 tasks per month, so 1 video = 1 task if uploaded straight as public (use private first only for the first video of a setup or when unsure; private then public costs 2 tasks). Failed calls (billingTasksUsed 0) were not charged. The MCP has no step limit problem because no multi-step Zap is used.
- A 429 'Too Many Requests' from `youtube_upload_video` is a rate limit, not a connection problem: wait 4 to 5 minutes and retry once, never loop. It failed twice and worked on the third try after a longer wait; no duplicate video was created.
- Upload fields used for Ep 01: title 'Mandir ke kachre se kamai? 😳 #shorts' (hook question + emoji + #shorts, under 60 chars); description = 2 Hinglish lines + 'Main hu MunafaBhaiJi. Dhandhe ki baat, kahani ke saath.' + '(Kahani me sab naam aur aankde sirf udaharan hain.)' + the standing hashtags; tags = the 8 standing hashtags without '#'; `made_for_kids` false. After upload mark the item in `queue/queue.json` (`status: done`, `youtube_id`) and commit.
- Record of Ep 01: private id 64wlRL2VmFA, made PUBLIC on Dec 15 2026. Old test videos qtb0KpMiOEo and wtpYOToOOSc should be deleted by the user in YouTube Studio. The old Zapier vault Zap/secret (UUID b801aa85...) was pasted in chat and is considered burned: the user should delete it. The 3-step queue Zap 01a23167-b2cc-7881-abb8-59ec2ad72767 is disabled (Free plan only allows 2-step Zaps).

**A16.7 Per-episode checklist (new series)**
1. Check A15 log, propose a new story in the same shape (hook, mocked hustler, gap, sceptics come to him, takeaway, sign-off), user approves. 2. Write voice.txt (A12d.4, A15 voice recipe) AND the SFX sheet (A16.5) together. 3. Voice via GitHub Action, align with Whisper (A4b), build `caps.json`/`rms.json`. 4. Mix voice+SFX per A16.5, send the audio for approval. 5. Plan shots (one idea per shot, varied cast, camera move per shot), write shots in kit3d style, stills contact sheet, fix framing. 6. Full render, QA (spelling of captions, mouths only on own lines, loudness), share copy (crf 25) to the user. 7. After approval: re-encode crf 23 faststart, push to `video/epNN.mp4`, queue item, Zapier upload, publish, commit queue status, tell the user the link. 8. Update the episode log in A15 and the memory note.

**A16.8 New chat or new account**
The user will continue in other chats/accounts. Needed there: connectors Zapier (YouTube action enabled with the channel's Google account), GitHub (Claude GitHub App on the repo); the repo already holds code, SFX, voice recipe and this skill points to it. Secrets for Cartesia live only in GitHub (user adds `CARTESIA_KEY_n` himself). Never ask the user to paste keys in chat. Reply to him in Hinglish, discussion first.

## A17. FIRST REAL-WORLD FEEDBACK ON EP 01 (Dec 15 2026) + CHANNEL SETUP; these OVERRIDE A16.3 where they conflict

**A17.1 Result:** Ep 01 (public, id 64wlRL2VmFA) got about 711 views and 9 likes in its first hours. The user thinks YouTube Shorts reach is low and wants to also post on Reels, but Reels does not pay him. Decision rule: YouTube is the money channel (YouTube Partner Programme), so keep uploading there; post the SAME finished MP4 to Instagram Reels and Facebook too for reach (no extra work). YPP routes (verify on YouTube's official page, numbers change): early access about 500 subscribers + 3 public uploads in 90 days + 3M Shorts views in 90 days (or 3,000 watch hours); full programme 1,000 subscribers + 10M Shorts views in 90 days (or 4,000 watch hours). Do not promise income. To diagnose reach: YouTube Studio > Analytics > Engagement > 'Viewed vs swiped away' (high swipe-away = weak first 1 to 2 seconds). Claude can pull numbers with the Zapier YouTube API request tools (GET, scope youtube.readonly / analytics) if the user asks.

**A17.2 PROBLEM FOUND IN THE LIVE SHORTS PLAYER (screenshot from the user's phone, 720x1600):** the YouTube Shorts UI covers the video. Measured on that screenshot:
- TOP about 10% (back arrow, search, menu): our logo pill, 'EP 01' chip and sub-tag sat under them; the sub-tag text 'Kachra = Kaccha maal' was hidden behind the search icon.
- BOTTOM about 30% (channel name, title, 'Share your video' bar, nav): the 8% bottom watermark strip (logo + name + tagline) was fully covered, so it is useless in Shorts.
- RIGHT about 15% (like, comment, save, share, remix column) must stay clear.
- Captions at about 63% of the height were fine (just above the title text at about 70%).
- Several 3D shots were too close (a face filled the screen), which the user feels as 'zoomed, glued to the edges, no gap'.
**New layout rules for every new episode (replace the 8% strip idea):** keep all overlays between about 10% and 68% of the height and out of the right 15%; move the logo pill, EP chip and sub-tag down to start at about y 200 px of 1920 (the logo pill left, the chip right but inside the 15% margin); the bottom 30% holds only set floor and, at about 63%, the caption; no text, logo or key prop in the bottom 30%; the bottom strip is either removed (scene full-bleed) or an unlettered colour band. Pull every 3D camera back about 15% and keep headroom above the head and ground below the feet so a gap shows at the top and bottom edges. In QA, composite the real Shorts UI on a still: draw boxes top 10%, bottom 30%, right 15% on every contact-sheet image and check nothing important sits inside them.
- Open item: this fix is NOT yet applied in the `kit3d/` code. The user was asked (and had not yet answered) whether to (a) leave Ep 01 as it is and apply the fix from Ep 02 (recommended: YouTube cannot replace a video file, a re-upload resets the 711 views) or (b) fix and re-upload Ep 01 (render about 17 min). Ask once, then act.

**A17.3 Channel branding (done Dec 15 2026)**
- Channel id UCxDarpxLNCzqvl5dP4ScDqg; channel title is still 'Sahil Garg' (the user changes it himself later; the handle is @MunafaBhaiJi). The API cannot change the channel name or upload a banner image; only Studio can (Customization > Basic info / Branding).
- Description was set by Claude with Zapier: first GET `https://www.googleapis.com/youtube/v3/channels` (`part=id,snippet,brandingSettings&mine=true`) then PUT the same URL with `part=brandingSettings` and a body `{id, brandingSettings:{channel:{title:<keep the current title>, description:<text>}}}` (PUT replaces unsent fields, so always resend the title). The text is the user's own: 'Welcome to MunafaBhaiJi... Dhandhe ki baat, kahani ke saath!' with a list (business mistakes, profit and loss, marketing and sales, money management and cash flow, business failures), the fictional-characters note and hashtags #MunafaBhaiJi #BusinessStories #HindiAnimation #BusinessLessons. It says '2D animated' and 'books ke business concepts', which no longer match the 3D, no-book series; Claude suggested changing both and the user had not answered yet.
- Banner: the user made his own (cartoon man, bulb, 'MunafaBhaiJi', tagline, 'New Shorts Every Week'). Claude made `banner_final.png` (2560x1440): art scaled to 2142 px wide, centred, soft blurred extension around it, with the wordmark and tagline inside the 1546x423 mobile safe area. Upload is manual in Studio. Method for any art: YouTube needs at least 2048x1152 (best 2560x1440), the text must sit in the central 1546x423.

**A17.4 Reply style reminder:** Sahil writes Hinglish in Roman letters and wants Claude to answer in Hinglish, discussion first, with honest limits and one clear question when a decision is needed.

## B. Generic principles kept from the older merged skill

- Scenes are pure functions of local time (`useCurrentFrame` only; no `Date.now`, no unseeded random, no CSS animations). Animate parameters (arm angle, brow, mouth, look, lean, y, scale); do not swap drawings. Easing helpers in `theme.ts`: `eo` slides, `eio` camera, `eob` pop-ins (overshoot).
- Faces do the acting; write for the ear; numbers as spoken; sound on the word; procedural sound only, no copyrighted music.
- Facts for true-story or science explainers must be verified by web search; numbers are real or clearly an example.
- Honest limits: flat code-drawn art, simpler than hand-animated channels; Remotion is source-available with its own licence and the voice tool's licence is separate (check before monetising); word timing is spread inside SRT cues, good enough but verify by ear.

# Appendix K: the code kit (write each file exactly; paths relative to the project root)

#### FILE package.json
```json
{
  "name": "story-video",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "@fontsource/inter": "^5.3.0",
    "@fontsource/lora": "^5.3.0",
    "@remotion/cli": "^4.0.539",
    "@types/react": "^19.3.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "remotion": "^4.0.539",
    "typescript": "^7.0.2"
  }
}
```

#### FILE tsconfig.json
```json
{"compilerOptions":{"target":"ES2020","module":"ESNext","moduleResolution":"Bundler","jsx":"react-jsx","strict":false,"esModuleInterop":true,"resolveJsonModule":true,"skipLibCheck":true,"noEmit":true},"include":["src"]}
```

#### FILE src/index.ts
```ts
import { registerRoot } from 'remotion';
import { Root } from './Root';
registerRoot(Root);
```

#### FILE src/Root.tsx
```tsx
import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';
import { FPS, T } from './theme';
import { TOTAL } from './data';
export const Root: React.FC = () => (
  <>
  <Composition id="StoryVideo" component={Video} durationInFrames={T(TOTAL)} fps={FPS} width={1080} height={1920} />
  </>
);
```

#### FILE src/Video.tsx
```tsx
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { T } from './theme';
import { TOTAL, SFX, R } from './data';
import { Overlay, useFonts } from './chrome';
import { SCENES } from './scenes';

const starts = SCENES.map((s, i) => (i === 0 ? 0 : R(s.r)));
export const Video: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#DDCFB7' }}>
      {SCENES.map(({ C: Comp }, i) => {
        const s = starts[i], e = i + 1 < SCENES.length ? starts[i + 1] : TOTAL;
        return (
          <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)}>
            <Comp t0={s} dur={T(e) - T(s)} />
          </Sequence>
        );
      })}
      <Overlay />
      <Audio src={staticFile('voice.mp3')} volume={1} />
      <Audio src={staticFile('sfx/pad.wav')} volume={0.07} />
      {starts.slice(1).map((s, i) => (
        <Sequence key={`k${i}`} from={Math.max(0, T(s) - 2)}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.1} />
        </Sequence>
      ))}
      {SFX.map(([n, s, v], i) => (
        <Sequence key={`x${i}`} from={T(s)}>
          <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
```

#### FILE src/brand.ts
```ts
export const PAGE_NAME: string = 'MunafaBhaiJi';
```

#### FILE src/theme.ts
```ts
export const FPS = 30;
export const P = { maroon: '#6B2234', maroonDk: '#4a1623', mustard: '#C9973A', cream: '#EADFC8', cream2: '#E0D3B8', wood: '#A9744A', woodDk: '#8a5a38', slate: '#6E8FB0', sage: '#7C9A7E', ink: '#2B1D14', paper: '#F3EBDD' };
export const C = {
  cream: '#E6DDCB', beige: '#DDCFB7', ink: '#2B1D14', red: '#C8451E', card: '#F6EFE8',
  night: '#1C1917', navy: '#22284A', maroon: '#3B1B22', teal: '#2C483B', outline: '#2A1A12',
  paper: '#F6EBD9', tan: '#B9A07C',
};
export const T = (s: number) => Math.round(s * FPS);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const SPRING = { damping: 14, stiffness: 150, mass: 0.8 };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const eo = (t: number) => 1 - (1 - t) ** 3;
export const eio = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const eob = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; };
```

#### FILE src/kit.tsx
```tsx
import { spring, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T } from './theme';

export type SP = { t0: number; dur: number };
/** t = absolute seconds in the video, f = local frame, lf(sec) = local frame relative to absolute second `sec` */
export const useT = (t0: number) => {
  const f = useCurrentFrame();
  return { f, t: t0 + f / FPS, lf: (s: number) => f - T(s - t0) };
};
export const sp = (frame: number, cfg = SPRING) => spring({ frame, fps: FPS, config: cfg });
export const breathe = (f: number, a = 1.5, p = 22) => Math.sin(f / p) * a;
export const blinkAt = (f: number) => f % 105 < 4;
```

#### FILE src/data.ts  (story-specific values: replace SPEAK, SFX, END_ROW, LESSON for each story)
```ts
import rms from './rms.json';
import caps from './caps.json';
export const RMS: number[] = rms as number[];
export type Cap = { n: number; s: number; e: number; t: string };
export const CAPS: Cap[] = caps as Cap[];
/** start second of caption row n (1-based) */
export const R = (n: number) => CAPS[n - 1].s;
/** end second of caption row n */
export const RE = (n: number) => CAPS[n - 1].e;
/** caption row where the logo end card begins (the small logo overlay hides from here) */
export const END_ROW = 55;
export const LESSON: string = 'LESSON 01';
export const LESSON_SUB = 'Asset vs Liability';
export const TOTAL = CAPS[CAPS.length - 1].e + 1.5;
/** per character: time windows (seconds) in which that character's mouth may move; names are used by lip('name', t) */
export const SPEAK: Record<string, [number, number][]> = {
  neha: [[R(1), R(3) - 0.1], [R(49), RE(49)]],
  rohit: [[R(8), RE(9)]],
  officer: [[R(21), RE(23)]],
};
export const SCENE_TAGS: { s: number; e: number; tag: string }[] = [];
/** [sound file in public/sfx without .wav, second, volume]; put each on the start of the word it belongs to */
export const SFX: [string, number, number][] = [
  ['stamp', R(7) + 0.5, 0.5], ['coin', R(18), 0.4], ['buzz', R(23) + 0.2, 0.45], ['stamp', R(23) + 0.3, 0.55],
  ['ding', R(36), 0.45], ['buzz', R(39), 0.4], ['pop', R(2), 0.3], ['ding', R(55), 0.45],
];
```

#### FILE src/chrome.tsx
```tsx
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Img, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { C, P, FPS, SPRING, T, clamp, eio } from './theme';
import { CAPS, Cap, LESSON, LESSON_SUB, R, END_ROW } from './data';
import { PAGE_NAME } from './brand';

type FontDef = [string, string, string, string?, string?];
const FONTS: FontDef[] = [
  ...(['600', '700', '800', '900'].flatMap((w) => [
    ['Inter', w, `inter-latin-${w}-normal.woff2`],
    ['Inter', w, `inter-latin-ext-${w}-normal.woff2`, 'normal', 'U+20A0-20C0'],
  ]) as FontDef[]),
  ['Lora', '600', 'lora-latin-600-normal.woff2'],
  ['Lora', '700', 'lora-latin-700-normal.woff2'],
  ['Lora', '600', 'lora-latin-600-italic.woff2', 'italic'],
];
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(([f, w, u, st, ur]) => new FontFace(f, `url(${staticFile('fonts/' + u)})`, { weight: w, style: st ?? 'normal', ...(ur ? { unicodeRange: ur } : {}) }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

export type Cam = { a: [number, number, number]; b: [number, number, number] };
/** 540x960 design space scaled 2x. Virtual camera: focus point (x,y) and zoom z, eased from a to b over the scene. */
export const Stage: React.FC<{ dur: number; push?: number; cam?: Cam; hud?: React.ReactNode; children: React.ReactNode; bg?: string }> = ({ dur, push = 0.05, cam, hud, children, bg }) => {
  const f = useCurrentFrame();
  const cm: Cam = cam ?? { a: [270, 480, 1], b: [270, 480, 1 + push] };
  const k = eio(Math.min(1, f / Math.max(1, dur)));
  const cx = cm.a[0] + (cm.b[0] - cm.a[0]) * k, cy = cm.a[1] + (cm.b[1] - cm.a[1]) * k, cz = cm.a[2] + (cm.b[2] - cm.a[2]) * k;
  const punch = 1 + 0.03 * (1 - Math.min(1, f / 4));
  const op = interpolate(f, [0, 4], [0.55, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bg ?? P.cream, opacity: op }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${punch})`, transformOrigin: '50% 50%' }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden' }}>
          <svg width={540} height={960} viewBox="0 0 540 960" style={{ position: 'absolute', left: 0, top: 0 }}>
            <g transform={`translate(270,480) scale(${cz}) translate(${-cx},${-cy})`}>{children}</g>
            {hud}
          </svg>
        </div>
      </div>
      {f < 4 && <AbsoluteFill style={{ background: '#fff', opacity: 0.3 * (1 - f / 4) }} />}
    </AbsoluteFill>
  );
};

const parse = (t: string) =>
  t.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\{[^}]+\})/).map((p, j) =>
        p.startsWith('{') ? <span key={j} style={{ color: '#F5C84B' }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>
      )}
    </div>
  ));

// Caption pill: dark rounded box, white text, ONE yellow {key word}, 2-4 words, lower part of the frame.
const Caption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const sp = spring({ frame: f, fps: FPS, config: { damping: 14, stiffness: 260, mass: 0.5 } });
  const out = interpolate(f, [len - 2, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 690, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, sp * 1.6) * out, transform: `scale(${0.9 + 0.1 * Math.min(1.05, sp)})` }}>
      <div style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 29, lineHeight: 1.18, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap', background: 'rgba(43,29,20,0.93)', padding: '9px 22px 10px', borderRadius: 14, boxShadow: '0 4px 10px rgba(0,0,0,0.28)' }}>
        {parse(cap.t)}
      </div>
    </div>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && t < R(END_ROW) - 0.1 && (
            <div style={{ position: 'absolute', left: 18, top: 54, display: 'flex', alignItems: 'center', gap: 7, background: '#f3ebddd9', padding: '3px 12px 3px 3px', borderRadius: 24, boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}>
              <Img src={staticFile('brand/logo.png')} style={{ width: 38, height: 38, borderRadius: 19 }} />
              <div style={{ fontFamily: 'Lora', fontWeight: 700, fontSize: 17, color: P.maroon, whiteSpace: 'nowrap' }}>{PAGE_NAME}</div>
            </div>
          )}
          {LESSON !== '' && (
            <div style={{ position: 'absolute', right: 24, top: 62, textAlign: 'center' }}>
              <div style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 18, background: P.maroon, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 13, letterSpacing: 1.6 }}>{LESSON}</div>
              <div style={{ marginTop: 4, padding: '2px 10px', borderRadius: 10, background: '#f3ebddd9', fontFamily: 'Inter', fontWeight: 600, fontSize: 11.5, color: P.ink }}>{LESSON_SUB}</div>
            </div>
          )}
          {CAPS.map((c, i) => {
            const len = Math.max(4, T(c.e + 0.03) - T(c.s));
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                <Caption cap={c} len={len} />
              </Sequence>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(30,15,5,0.22) 100%)', pointerEvents: 'none' }} />
      <AbsoluteFill style={{ opacity: 0.1, mixBlendMode: 'multiply', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};
```

#### FILE src/chars.tsx
```tsx
import React from 'react';
import { RMS, SPEAK, R } from './data';

const O = '#2B1D14';

/** Mouth openness 0..3 for a character, from the real voice loudness, only inside that character's dialogue windows. */
export const lip = (who: string, t: number): 0 | 1 | 2 | 3 => {
  const win = SPEAK[who];
  if (!win || !win.some(([a, b]) => t >= a && t <= b)) return 0;
  const i = Math.floor(t * 30);
  const r = ((RMS[i - 1] ?? 0) + (RMS[i] ?? 0) * 2 + (RMS[i + 1] ?? 0)) / 4;
  return r < 0.09 ? 0 : r < 0.24 ? 1 : r < 0.42 ? 2 : 3;
};

export type Look = { skin: string; shade: string; shirt: string; shirtDk: string; hair: string; style?: 'short' | 'side' | 'bun'; mustache?: boolean; glasses?: boolean; earring?: boolean; scarf?: string };
/** example looks; make one distinct Look per main character of the story */
export const LK = {
  sanjay: { skin: '#A8693B', shade: '#8a5530', shirt: '#C8451E', shirtDk: '#9c3216', hair: '#15110e', style: 'short', mustache: true } as Look,
  neeraj: { skin: '#B5764A', shade: '#955f3a', shirt: '#5F9D7A', shirtDk: '#467a5c', hair: '#1b140f', style: 'side' } as Look,
  vikas: { skin: '#9A6339', shade: '#7d4d2b', shirt: '#D9A93A', shirtDk: '#b4871f', hair: '#15110e', style: 'short', glasses: true } as Look,
  priya: { skin: '#B5764A', shade: '#955f3a', shirt: '#9B3A56', shirtDk: '#7a2a42', hair: '#1b140f', style: 'bun', earring: true, scarf: '#F1E8D6' } as Look,
};

export type Mood = 'neutral' | 'happy' | 'shock' | 'worried' | 'angry' | 'sad' | 'smug';
export type BustP = {
  x: number; y: number; s?: number; flip?: boolean; look: Look; mood?: Mood; lv?: 0 | 1 | 2 | 3; eye?: [number, number]; blink?: boolean;
  gesture?: 'rest' | 'talk' | 'point' | 'phone' | 'book'; f?: number; children?: React.ReactNode;
};

/** Shoulders-up character. Origin = centre of the shoulder line; head centre about y=-120. Draw the desk over its lower edge. */
export const Bust: React.FC<BustP> = ({ x, y, s = 1, flip, look: L, mood = 'neutral', lv = 0, eye = [0, 0], blink, gesture = 'rest', f = 0, children }) => {
  const sk = L.skin, sh = L.shade;
  const bob = Math.sin(f / 22) * 1.6;
  const tilt = lv > 0 ? Math.sin(f / 4.5) * 1.4 : Math.sin(f / 40) * 0.6;
  const px = Math.max(-4, Math.min(4, eye[0])), py = Math.max(-3, Math.min(3, eye[1]));
  const browL: Record<Mood, string> = {
    neutral: 'M-33 -148 Q-21 -153 -9 -149', happy: 'M-33 -150 Q-21 -158 -9 -151', shock: 'M-33 -156 Q-21 -164 -9 -157', worried: 'M-33 -143 Q-21 -151 -9 -154',
    angry: 'M-34 -153 L-9 -143', sad: 'M-33 -144 Q-21 -150 -9 -154', smug: 'M-33 -149 Q-21 -153 -9 -147',
  };
  const browR: Record<Mood, string> = {
    neutral: 'M9 -149 Q21 -153 33 -148', happy: 'M9 -151 Q21 -158 33 -150', shock: 'M9 -157 Q21 -164 33 -156', worried: 'M9 -154 Q21 -151 33 -143',
    angry: 'M9 -143 L34 -153', sad: 'M9 -154 Q21 -150 33 -144', smug: 'M9 -153 Q21 -160 33 -153',
  };
  const eyeH = mood === 'shock' ? 10.5 : mood === 'angry' || mood === 'smug' ? 6.2 : 8.4;
  const eyes = ([-20, 20] as number[]).map((ex, i) => (
    <g key={i}>
      {blink ? (
        <path d={`M${ex - 11} -121 Q${ex} -117 ${ex + 11} -121`} stroke={O} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx={ex} cy={-122} rx={11.5} ry={eyeH} fill="#fff" stroke={O} strokeWidth={2.2} />
          <circle cx={ex + px} cy={-122 + py} r={5.3} fill="#1a100b" />
          <circle cx={ex + px + 1.8} cy={-124 + py} r={1.7} fill="#fff" />
          <path d={`M${ex - 12} ${-122 - eyeH + 1} Q${ex} ${-122 - eyeH - 3} ${ex + 12} ${-122 - eyeH + 1}`} stroke={O} strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  ));
  const lip0: Record<Mood, React.ReactNode> = {
    neutral: <path d="M-10 -78 Q0 -75 10 -78" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    happy: <path d="M-15 -82 Q0 -64 15 -82" stroke={O} strokeWidth={3.4} fill="#fff" strokeLinecap="round" strokeLinejoin="round" />,
    shock: <ellipse cx={0} cy={-76} rx={8} ry={11} fill="#3b1a14" stroke={O} strokeWidth={2.5} />,
    worried: <path d="M-12 -73 Q0 -83 12 -73" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    angry: <path d="M-13 -73 Q0 -80 13 -73" stroke={O} strokeWidth={3.6} fill="none" strokeLinecap="round" />,
    sad: <path d="M-12 -72 Q0 -83 12 -72" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    smug: <path d="M-12 -79 Q4 -72 16 -83" stroke={O} strokeWidth={3.4} fill="none" strokeLinecap="round" />,
  };
  const mrx = [0, 8, 11, 13][lv], mry = [0, 3.5, 7.5, 11.5][lv];
  const mouth = lv > 0 ? (
    <g>
      <ellipse cx={0} cy={-77} rx={mrx} ry={mry} fill="#3b1a14" stroke={O} strokeWidth={2.4} />
      {lv >= 2 && <rect x={-mrx + 3} y={-77 - mry + 1.2} width={mrx * 2 - 6} height={3.4} rx={1.5} fill="#fff" />}
      {lv >= 2 && <ellipse cx={0} cy={-77 + mry - 3} rx={mrx * 0.55} ry={2.6} fill="#d9645a" />}
    </g>
  ) : lip0[mood];
  const armCol = L.shirt;
  const hand = (hx: number, hy: number, r = 16) => (
    <g>
      <circle cx={hx} cy={hy} r={r} fill={sk} stroke={O} strokeWidth={3.5} />
      <path d={`M${hx - r * 0.5} ${hy - r * 0.7} q${r * 0.5} ${-r * 0.5} ${r} 0`} stroke={sh} strokeWidth={2.5} fill="none" />
    </g>
  );
  let arm: React.ReactNode = null;
  if (gesture === 'talk') {
    const w = Math.sin(f / 5) * (lv > 0 ? 6 : 1.5);
    arm = (
      <g>
        <polyline points={`96,40 128,-4 ${122 + w},-58`} stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`96,40 128,-4 ${122 + w},-58`} stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {hand(122 + w, -72 + w * 0.3, 17)}
      </g>
    );
  } else if (gesture === 'point') {
    arm = (
      <g>
        <polyline points="92,34 150,6 214,-14" stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="92,34 150,6 214,-14" stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {hand(226, -18, 15)}
        <path d="M236 -22 L262 -30" stroke={O} strokeWidth={11} strokeLinecap="round" /><path d="M236 -22 L262 -30" stroke={sk} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  } else if (gesture === 'phone' || gesture === 'book') {
    arm = (
      <g>
        <polyline points="96,44 120,-4 104,-44" stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="96,44 120,-4 104,-44" stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {gesture === 'phone' ? (
          <g transform="translate(96,-70) rotate(-8)">
            <rect x={-20} y={-36} width={40} height={72} rx={7} fill="#1f1b19" stroke={O} strokeWidth={3} />
            <rect x={-16} y={-31} width={32} height={62} rx={3} fill="#F3EBDD" />
            <rect x={-12} y={-12} width={24} height={9} rx={3} fill="#e7b3a6" />
            <rect x={-12} y={4} width={24} height={4} rx={2} fill="#ddd0b8" /><rect x={-12} y={13} width={18} height={4} rx={2} fill="#ddd0b8" />
          </g>
        ) : (
          <g transform="translate(92,-66) rotate(-10)">
            <rect x={-34} y={-46} width={68} height={92} rx={5} fill="#22284A" stroke={O} strokeWidth={3.5} />
            <rect x={-34} y={-46} width={10} height={92} rx={3} fill="#00000030" />
            <rect x={-18} y={-30} width={44} height={5} rx={2} fill="#F5C84B" /><rect x={-18} y={-18} width={34} height={5} rx={2} fill="#F5C84B" />
          </g>
        )}
        {hand(112, -34, 14)}
      </g>
    );
  }
  const hairBack = L.style === 'bun' ? <circle cx={0} cy={-206} r={24} fill={L.hair} stroke={O} strokeWidth={3.5} /> : null;
  const hairFront =
    L.style === 'side' ? (
      <path d="M-56 -128 Q-62 -200 2 -204 Q62 -200 56 -128 Q52 -156 36 -164 Q14 -148 -26 -158 Q-46 -154 -56 -128 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    ) : L.style === 'bun' ? (
      <path d="M-56 -122 Q-62 -200 0 -202 Q62 -200 56 -122 Q50 -166 0 -172 Q-50 -166 -56 -122 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    ) : (
      <path d="M-57 -130 Q-64 -204 0 -206 Q64 -204 57 -130 Q54 -160 32 -168 Q0 -178 -30 -168 Q-52 -160 -57 -130 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    );
  return (
    <g transform={`translate(${x},${y + bob}) scale(${flip ? -s : s},${s})`}>
      {/* torso */}
      <path d="M-138 110 L-138 52 Q-132 -24 -64 -36 L64 -36 Q132 -24 138 52 L138 110 Z" fill={L.shirt} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M44 -34 Q124 -22 134 52 L134 110 L70 110 Q92 20 44 -34 Z" fill="#000" opacity={0.13} />
      {L.scarf && <path d="M-60 -34 Q-20 30 40 -34 L136 40 L136 110 L70 110 L10 20 L-30 20 Z" fill={L.scarf} stroke={O} strokeWidth={3.5} opacity={0.95} />}
      {!L.scarf && (
        <>
          <path d="M-34 -36 L0 16 L-6 -36 Z" fill={L.shirtDk} stroke={O} strokeWidth={3} strokeLinejoin="round" />
          <path d="M34 -36 L0 16 L6 -36 Z" fill={L.shirtDk} stroke={O} strokeWidth={3} strokeLinejoin="round" />
          <path d="M0 16 L0 110" stroke={O} strokeWidth={2.5} opacity={0.5} />
          {[40, 74].map((by) => <circle key={by} cx={0} cy={by} r={3.4} fill="#e9dfc6" stroke={O} strokeWidth={1.5} />)}
        </>
      )}
      {/* neck */}
      <path d="M-18 -66 L-18 -34 Q0 -22 18 -34 L18 -66 Z" fill={sk} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M-17 -64 L17 -64 L17 -48 Q0 -38 -17 -48 Z" fill={sh} opacity={0.55} />
      {arm}
      {/* head */}
      <g transform={`rotate(${tilt},0,-62)`}>
        {hairBack}
        <ellipse cx={-54} cy={-116} rx={9.5} ry={14} fill={sk} stroke={O} strokeWidth={3.5} />
        <ellipse cx={54} cy={-116} rx={9.5} ry={14} fill={sk} stroke={O} strokeWidth={3.5} />
        {L.earring && <circle cx={-54} cy={-98} r={4} fill="#F5C84B" stroke={O} strokeWidth={2} />}
        <path d="M-54 -132 Q-56 -186 0 -188 Q56 -186 54 -132 Q52 -62 0 -56 Q-52 -62 -54 -132 Z" fill={sk} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M30 -176 Q56 -150 52 -112 Q46 -72 8 -58 Q40 -92 34 -138 Q34 -160 30 -176 Z" fill={sh} opacity={0.4} />
        {hairFront}
        {(mood === 'happy' || mood === 'smug') && (<><circle cx={-32} cy={-96} r={9} fill="#e0695a" opacity={0.3} /><circle cx={32} cy={-96} r={9} fill="#e0695a" opacity={0.3} /></>)}
        {eyes}
        <path d={browL[mood]} stroke={L.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={browR[mood]} stroke={L.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
        {L.glasses && (
          <g stroke="#2a1a12" strokeWidth={3.6} fill="#ffffff26">
            <circle cx={-20} cy={-122} r={16.5} /><circle cx={20} cy={-122} r={16.5} />
            <path d="M-3.5 -123 Q0 -127 3.5 -123 M-36 -124 L-54 -128 M36 -124 L54 -128" fill="none" />
          </g>
        )}
        <path d="M2 -118 Q-8 -98 4 -93" stroke="#6e3f22" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        <path d="M-6 -90 Q2 -86 9 -91" stroke={sh} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
        {L.mustache && <path d="M-24 -90 Q-11 -99 0 -91 Q11 -99 24 -90 Q11 -83 0 -86 Q-11 -83 -24 -90 Z" fill={L.hair} stroke={O} strokeWidth={2} />}
        {mouth}
        {mood === 'worried' && <path d="M60 -168 Q49 -152 60 -145 Q71 -152 60 -168 Z" fill="#9fd8f2" stroke={O} strokeWidth={2.2} />}
        {mood === 'sad' && <path d="M-30 -106 Q-37 -94 -30 -87 Q-23 -94 -30 -106 Z" fill="#9fd8f2" stroke={O} strokeWidth={2.2} />}
      </g>
      {children}
    </g>
  );
};
```

#### FILE src/figures.tsx  (full-body Person; used for walking, standing, crowds)
```tsx
import React from 'react';
import { C } from './theme';

const O = C.outline;

export type Mood = 'neutral' | 'happy' | 'shock' | 'worried' | 'angry' | 'sad' | 'laugh' | 'smug';
export type HairStyle = 'short' | 'bob' | 'long' | 'bun' | 'braid';

export type PersonP = {
  x: number; y: number; s?: number; flip?: boolean; pose?: 'sit' | 'stand';
  skin: string; ear: string; shirt: string; pants: string; hair: string;
  long?: boolean; lungi?: string; glasses?: boolean; mustache?: string;
  mouth?: boolean; smile?: boolean; sad?: boolean; blink?: boolean;
  hand?: [number, number]; elbow?: [number, number]; arm?: 'rest' | 'raise';
  mood?: Mood;               // eyebrows + mouth + eyes (+ sweat / tear / blush)
  hairStyle?: HairStyle;     // default 'short'
  lashes?: boolean; earring?: boolean; scarf?: string;   // scarf = neck-wrap colour
  kid?: boolean;             // smaller body, bigger head
  walk?: number;             // walking phase in radians, e.g. f / 5 (standing, trousers only)
  wave?: number;             // frame counter, e.g. f: raises the arm and waves
  lv?: 0 | 1 | 2 | 3;        // mouth openness from the voice (0 closed .. 3 wide); overrides `mouth`
  look?: [number, number];   // pupil offset in px from the default gaze: [-6,0] looks back, [3,0] far forward, [0,-5] up, [0,5] down
  holding?: (x: number, y: number) => React.ReactNode;   // a prop drawn AT the hand; it follows the arm (it mirrors with `flip`, so avoid text)
};

const BROW: Record<Mood, string> = {
  neutral: 'M26 -300 Q38 -308 50 -300',
  happy: 'M26 -304 Q38 -314 50 -304',
  shock: 'M26 -318 Q38 -328 50 -318',
  worried: 'M24 -296 L50 -310',
  sad: 'M24 -296 L50 -310',
  angry: 'M22 -308 L52 -292',
  laugh: 'M26 -306 Q38 -316 50 -306',
  smug: 'M26 -296 Q38 -312 50 -306',
};

export const Person: React.FC<PersonP> = (p) => {
  const { x, y, s = 1, flip, pose = 'sit', skin, ear, shirt, pants, hair, long, lungi, glasses, mustache, mouth, lv, smile, sad, blink, arm = 'rest', mood, hairStyle = 'short', lashes, earring, scarf, kid, walk, wave, look, holding } = p;
  const sit = pose === 'sit';
  const walking = !sit && !lungi && walk !== undefined;
  let hand: [number, number] = p.hand ?? (sit ? [128, -126] : arm === 'raise' ? [120, -150] : [18, -30]);
  let elbow: [number, number] = p.elbow ?? (sit ? [62, -96] : arm === 'raise' ? [64, -112] : [10, -90]);
  if (!p.hand && wave !== undefined) {
    elbow = [64, -112];
    hand = [112 + Math.sin(wave / 3) * 20, -158 + Math.cos(wave / 3) * 6];
  } else if (!p.hand && walking) {
    const a = -Math.sin(walk!) * 0.55;                       // swing opposite to the front leg
    elbow = [Math.sin(a) * 71, -160 + Math.cos(a) * 71];
    hand = [elbow[0] + Math.sin(a + 0.45) * 60, elbow[1] + Math.cos(a + 0.45) * 60];
  }
  const armPts = `0,-160 ${elbow[0]},${elbow[1]} ${hand[0]},${hand[1]}`;
  const torsoH = long && !sit ? 300 : 200;
  const swing = walking ? Math.sin(walk!) * 24 : 0;
  // legs swung away from vertical are shorter: drop the whole body by that amount so the shoes stay on the ground
  const bob = walking ? 205 * (1 - Math.cos((swing * Math.PI) / 180)) : 0;
  const m: Mood | undefined = mood;
  const closed = (blink && m !== 'shock') || m === 'laugh';
  const eyeR = m === 'shock' ? 16 : 13;
  const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const pupX = 36 + cl(4 + (look ? look[0] : 0), -7, 7);   // default gaze (look omitted) = the original pupil position
  const pupY = -278 + cl(look ? look[1] : 0, -6, 6);
  const talking = lv !== undefined ? lv > 0 : !!mouth && m !== 'shock' && m !== 'laugh';
  const mrx = lv !== undefined ? [0, 6, 8, 10][lv] : 8, mry = lv !== undefined ? [0, 5, 9, 14][lv] : 11;
  const backHair =
    hairStyle === 'long' ? 'M-52 -272 Q-74 -190 -44 -128 L34 -128 Q66 -190 62 -272 Z'
    : hairStyle === 'bob' ? 'M-54 -280 Q-66 -228 -44 -214 L52 -214 Q72 -234 66 -285 Z'
    : '';
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <g transform={`${kid ? 'scale(0.8) ' : ''}translate(0,${bob})`}>
        {sit ? (
          <>
            <rect x={-45} y={-30} width={190} height={60} rx={28} fill={pants} stroke={O} strokeWidth={4} />
            <rect x={98} y={-8} width={54} height={190} rx={26} fill={pants} stroke={O} strokeWidth={4} />
            <ellipse cx={132} cy={184} rx={48} ry={17} fill="#1f1a17" stroke={O} strokeWidth={3} />
          </>
        ) : lungi ? (
          <>
            <rect x={-46} y={-30} width={104} height={238} rx={22} fill={lungi} stroke={O} strokeWidth={4} />
            <path d="M-46 60 H58 M-46 130 H58 M-10 -30 V208 M24 -30 V208" stroke="#00000030" strokeWidth={3} />
            <ellipse cx={14} cy={214} rx={44} ry={13} fill="#6b4a32" stroke={O} strokeWidth={3} />
          </>
        ) : walking ? (
          <>
            <g transform={`rotate(${swing} -12 10)`}>
              <rect x={-34} y={0} width={44} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} opacity={0.92} />
              <ellipse cx={-10} cy={208} rx={40} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
            </g>
            <g transform={`rotate(${-swing} 14 10)`}>
              <rect x={-10} y={0} width={46} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} />
              <ellipse cx={18} cy={208} rx={42} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
            </g>
          </>
        ) : (
          <>
            <rect x={-34} y={0} width={44} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} opacity={0.92} />
            <rect x={-10} y={0} width={46} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} />
            <ellipse cx={14} cy={208} rx={46} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
          </>
        )}
        <g>
          {backHair && <path d={backHair} fill={hair} stroke={O} strokeWidth={3} />}
          {hairStyle === 'braid' && (
            <>
              <polyline points="-48,-262 -62,-200 -52,-130" fill="none" stroke={O} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="-48,-262 -62,-200 -52,-130" fill="none" stroke={hair} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          <rect x={-45} y={-195} width={92} height={torsoH} rx={38} fill={shirt} stroke={O} strokeWidth={4} />
          <g transform={kid ? 'translate(0,-228) scale(1.22) translate(0,228)' : undefined}>
            <rect x={-14} y={-228} width={30} height={40} rx={10} fill={skin} stroke={O} strokeWidth={4} />
            {scarf && <rect x={-22} y={-222} width={52} height={20} rx={10} fill={scarf} stroke={O} strokeWidth={3} />}
            <circle cx={6} cy={-272} r={62} fill={skin} stroke={O} strokeWidth={4} />
            <ellipse cx={-16} cy={-262} rx={13} ry={19} fill={ear} stroke={O} strokeWidth={3} />
            {earring && <circle cx={-16} cy={-238} r={5} fill="#E3B23C" stroke={O} strokeWidth={2} />}
            <path d="M-58 -282 Q-46 -346 14 -340 Q68 -334 70 -284 Q40 -308 -12 -300 Z" fill={hair} stroke={O} strokeWidth={3} />
            {hairStyle === 'bun' && <circle cx={4} cy={-348} r={26} fill={hair} stroke={O} strokeWidth={3} />}
            {closed ? (
              <path d={m === 'laugh' ? 'M24 -272 Q36 -290 48 -272' : 'M24 -278 Q36 -272 48 -278'} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <circle cx={36} cy={-278} r={eyeR} fill="#fff" stroke={O} strokeWidth={3} />
                <circle cx={m === 'shock' && !look ? 38 : pupX} cy={pupY} r={m === 'shock' ? 4 : 6} fill={O} />
                {m === 'angry' && (
                  <>
                    <path d="M21 -295 H52 V-272 Z" fill={skin} />
                    <path d="M22 -291 L50 -275" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
                  </>
                )}
                {m === 'smug' && (
                  <>
                    <path d="M22 -293 H50 V-282 H22 Z" fill={skin} />
                    <path d="M23 -282 H49" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
                  </>
                )}
              </>
            )}
            {lashes && <path d="M44 -286 L52 -292 M41 -290 L46 -298 M47 -280 L56 -283" stroke={O} strokeWidth={3} strokeLinecap="round" />}
            {m ? (
              <path d={BROW[m]} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : sad ? (
              <path d="M24 -296 L50 -306" stroke={O} strokeWidth={4} strokeLinecap="round" />
            ) : (
              <path d="M26 -300 Q38 -308 50 -300" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
            {glasses && (
              <>
                <circle cx={38} cy={-278} r={21} fill="#ffffff22" stroke={O} strokeWidth={3} />
                <path d="M17 -280 L-8 -286" stroke={O} strokeWidth={3} />
              </>
            )}
            {mustache && <path d="M48 -256 Q62 -266 76 -256 Q62 -250 48 -256 Z" fill={mustache} stroke={O} strokeWidth={2} />}
            {(m === 'happy' || m === 'laugh' || m === 'smug') && <circle cx={50} cy={-256} r={9} fill="#e0695a" opacity={0.35} />}
            {m === 'worried' && <path d="M68 -334 Q57 -318 68 -311 Q79 -318 68 -334 Z" fill="#9fd8f2" stroke={O} strokeWidth={2} />}
            {m === 'sad' && <path d="M44 -262 Q37 -251 44 -244 Q51 -251 44 -262 Z" fill="#9fd8f2" stroke={O} strokeWidth={2} />}
            {talking ? (
              <ellipse cx={60} cy={-240} rx={mrx} ry={mry} fill="#3b1a14" />
            ) : m === 'shock' ? (
              <ellipse cx={52} cy={-236} rx={9} ry={13} fill="#3b1a14" stroke={O} strokeWidth={3} />
            ) : m === 'laugh' ? (
              <>
                <path d="M34 -248 Q50 -214 66 -248 Z" fill="#3b1a14" stroke={O} strokeWidth={3} strokeLinejoin="round" />
                <path d="M42 -231 Q50 -223 59 -232 Q51 -237 42 -231 Z" fill="#d9645a" />
              </>
            ) : m === 'happy' ? (
              <path d="M44 -242 Q58 -226 72 -244" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'smug' ? (
              <path d="M46 -240 Q60 -232 74 -250" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'worried' ? (
              <path d="M46 -238 Q52 -244 58 -238 Q64 -232 70 -238" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'angry' ? (
              <path d="M46 -234 Q58 -248 70 -234" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'sad' ? (
              <path d="M48 -236 Q58 -246 68 -236" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : smile ? (
              <path d="M44 -242 Q58 -226 72 -244" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : sad ? (
              <path d="M48 -236 Q58 -246 68 -236" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <path d="M48 -242 Q58 -237 66 -243" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
          </g>
          <polyline points={armPts} fill="none" stroke={O} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={armPts} fill="none" stroke={shirt} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={hand[0]} cy={hand[1]} r={23} fill={skin} stroke={O} strokeWidth={4} />
          {holding && holding(hand[0], hand[1])}
        </g>
      </g>
    </g>
  );
};
```

#### FILE src/world2.tsx  (rooms, desks, props, icons)
```tsx
import React from 'react';
import { P, C } from './theme';
const F = 'Inter';

export const O = '#2B1D14';
export const SERIF = 'Lora';
export const SANS = 'Inter';
export const T: React.FC<{ x: number; y: number; s: number; fill?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; serif?: boolean; italic?: boolean; o?: number; ls?: number; children: React.ReactNode }> = ({ x, y, s, fill = O, w = 800, anchor = 'middle', serif, italic, o = 1, ls = 0, children }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? SERIF : SANS} fontWeight={serif ? (w > 650 ? 700 : 600) : w} fontStyle={italic ? 'italic' : 'normal'} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);

/** progress 0..1 of a left-to-right reveal (clip) */
export const Reveal: React.FC<{ id: string; x: number; y: number; w: number; h: number; p: number; children: React.ReactNode }> = ({ id, x, y, w, h, p, children }) => (
  <g>
    <clipPath id={id}><rect x={x} y={y} width={Math.max(0.01, w * Math.min(1, Math.max(0, p)))} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

// ---------------------------------------------------------------- rooms (behind the characters)
const Wall: React.FC<{ fill?: string }> = ({ fill = P.cream }) => (
  <>
    <rect width={540} height={960} fill={fill} />
    <rect y={560} width={540} height={60} fill="#000" opacity={0.04} />
  </>
);
export const RoomHome: React.FC = () => (
  <>
    <Wall fill="#E6DAC2" />
    <g transform="translate(70,150)"><rect x={-8} y={-8} width={176} height={136} fill="#7a4e30" /><rect width={160} height={120} fill="#F3EBDD" /><rect y={70} width={160} height={50} fill="#7C9A7E" /><path d="M0 85 Q40 55 80 80 T160 70 V120 H0Z" fill="#5f7d61" /><circle cx={110} cy={36} r={16} fill={P.mustard} /></g>
    <g transform="translate(300,290)"><rect x={0} y={20} width={230} height={10} rx={3} fill="#7a4e30" /><path d="M60 20 Q50 -10 74 -30 Q80 0 90 20 M60 20 Q80 -20 100 -40 Q96 0 100 20" fill="#6f9a6f" stroke={O} strokeWidth={2.5} /><rect x={50} y={-6} width={46} height={26} rx={4} fill={P.wood} stroke={O} strokeWidth={2.5} /><rect x={140} y={-30} width={22} height={50} fill={P.maroon} stroke={O} strokeWidth={2.5} /><rect x={166} y={-18} width={20} height={38} fill={P.slate} stroke={O} strokeWidth={2.5} /><rect x={190} y={-8} width={18} height={28} fill={P.mustard} stroke={O} strokeWidth={2.5} /></g>
  </>
);
export const RoomStudy: React.FC = () => (
  <>
    <Wall fill="#E4D8C0" />
    <g transform="translate(250,130)">
      <rect width={280} height={430} rx={4} fill="#8c6a4f" stroke={O} strokeWidth={4} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={10} y={12 + r * 104} width={260} height={94} fill="#6B4A32" />
          {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={18 + i * 28} y={22 + r * 104 + (i % 3) * 5} width={21} height={84 - (i % 3) * 5} rx={2.5} fill={['#C8451E', '#2C483B', '#D9A93A', '#22284A', '#B5543A', '#5F9D7A', '#6B2234'][(i + r * 3) % 7]} stroke={O} strokeWidth={2} />)}
        </g>
      ))}
    </g>
    <g transform="translate(60,200)"><rect x={-8} y={-8} width={136} height={156} fill="#F4EDDC" stroke="#d6c9ac" strokeWidth={2} /><rect width={120} height={140} fill="#C9D8DE" /><rect x={57} width={6} height={140} fill="#F4EDDC" /><path d="M10 140 Q30 90 50 140 M70 140 Q90 80 112 140" fill="#7C9A7E" stroke={O} strokeWidth={2.5} /></g>
  </>
);
// ---------------------------------------------------------------- foreground desks
export const Desk: React.FC<{ top?: number; children?: React.ReactNode }> = ({ top = 600, children }) => (
  <g>
    <rect x={-10} y={top} width={560} height={960 - top + 10} fill={P.maroon} />
    <rect x={-10} y={top} width={560} height={22} fill={P.maroonDk} opacity={0.55} />
    <rect x={-10} y={top - 4} width={560} height={9} fill={P.mustard} />
    <path d={`M-10 ${top + 40} H560 M-10 ${top + 120} H560`} stroke="#000" strokeWidth={2} opacity={0.08} />
    {children}
  </g>
);
export const WoodTable: React.FC<{ top?: number }> = ({ top = 600 }) => (
  <g>
    <rect x={-10} y={top} width={560} height={960 - top + 10} fill={P.wood} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-10 ${top + 30 + i * 40} H560`} stroke={P.woodDk} strokeWidth={2.4} opacity={0.45} />)}
    <rect x={-10} y={top - 4} width={560} height={8} fill={P.woodDk} />
  </g>
);

// ---------------------------------------------------------------- props
export const PhoneUI: React.FC<{ x: number; y: number; k?: number; rot?: number; title?: string; sub?: string; children?: React.ReactNode }> = ({ x, y, k = 1, rot = 0, title = '', sub = '', children }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-112} y={-228} width={224} height={456} rx={34} fill="#1d1a19" stroke={O} strokeWidth={4} />
    <rect x={-100} y={-216} width={200} height={432} rx={24} fill="#EFE7DA" />
    <circle cx={0} cy={-203} r={5} fill="#1d1a19" />
    {title && <g><circle cx={-76} cy={-172} r={13} fill="#cfc3ae" /><T x={-54} y={-174} s={13} anchor="start" w={800}>{title}</T><T x={-54} y={-159} s={10} anchor="start" w={600} fill="#7a6a58">{sub}</T><path d="M-88 -145 H88" stroke="#d4c8b2" strokeWidth={1.5} /></g>}
    <g transform="translate(-88,-130)">{children}</g>
  </g>
);
export const Notebook: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w = 440, h = 600, rot = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={6} fill="#000" opacity={0.18} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={P.paper} stroke="#cdbfa6" strokeWidth={2} />
    {Array.from({ length: Math.floor(h / 34) - 1 }).map((_, i) => <path key={i} d={`M${-w / 2 + 6} ${-h / 2 + 62 + i * 34} H${w / 2 - 6}`} stroke="#b9c7d4" strokeWidth={1.6} />)}
    <path d={`M${-w / 2 + 52} ${-h / 2} V${h / 2}`} stroke="#d9a0a0" strokeWidth={1.8} />
    {Array.from({ length: Math.floor(w / 28) }).map((_, i) => <g key={i}><circle cx={-w / 2 + 22 + i * 28} cy={-h / 2 + 4} r={5} fill="#8a8680" stroke={O} strokeWidth={1.5} /><rect x={-w / 2 + 19 + i * 28} y={-h / 2 - 12} width={6} height={22} rx={3} fill="#9a9690" stroke={O} strokeWidth={1.5} /></g>)}
    <g transform={`translate(${-w / 2},${-h / 2})`}>{children}</g>
  </g>
);
const jag = (x0: number, x1: number, y: number, amp: number, seed: number) => {
  let d = '';
  for (let x = x0; x <= x1; x += 16) d += ` L${x} ${(y + Math.sin(x * 0.37 + seed) * amp + Math.cos(x * 0.11 + seed * 2) * amp * 0.6).toFixed(1)}`;
  return d;
};
const bot = (y: number) => { const pts: string[] = []; for (let x = 550; x >= -10; x -= 16) pts.push(` L${x} ${(y + Math.sin(x * 0.29 + 4) * 3 + Math.cos(x * 0.13 + 8) * 2).toFixed(1)}`); return pts.join(''); };
/** torn-paper heading strip: maroon with italic serif text. Put it in the Stage `hud` layer. */
export const Banner: React.FC<{ y: number; text: string; k?: number; fill?: string; fs?: number }> = ({ y, text, k = 1, fill = P.maroon, fs = 40 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(0,${(1 - kk) * -60})`} opacity={Math.min(1, kk * 2)}>
      <path d={`M-10 ${y - 36}${jag(-10, 550, y - 36, 3, 1)} L550 ${y + 36}${bot(y + 36)} Z`} fill={fill} />
      <T x={270} y={y + 14} s={fs} fill="#fff" serif italic>{text}</T>
    </g>
  );
};
/** paper poster pinned on a wall; items = [text, progress 0..1] */
export const Poster: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title: string; items?: [string, number][]; k?: number; id?: string; tick?: boolean }> = ({ x, y, w = 260, h = 340, rot = -1.5, title, items = [], k = 1, id = 'pz', tick = true }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y + (1 - kk) * 30}) rotate(${rot}) scale(${0.88 + 0.12 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} fill="#000" opacity={0.16} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFF6D6" stroke="#d8c68e" strokeWidth={2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={54} fill={P.maroon} />
      <T x={0} y={-h / 2 + 36} s={24} fill="#fff" serif>{title}</T>
      {items.map(([t, p], i) => (
        <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(0,${(1 - Math.min(1, p)) * 10})`}>
          <rect x={-w / 2 + 16} y={-h / 2 + 70 + i * 58} width={w - 32} height={46} rx={10} fill="#fff" stroke={O} strokeWidth={2.5} />
          {tick && <path d={`M${-w / 2 + 28} ${-h / 2 + 94 + i * 58} l7 8 l14 -16`} stroke="#2c8a63" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <T x={-w / 2 + 56} y={-h / 2 + 100 + i * 58} s={Math.min(18, (w - 84) / (t.length * 0.56))} anchor="start" w={800}>{t}</T>
        </g>
      ))}
      <rect x={-34} y={-h / 2 - 12} width={68} height={22} fill="#C9973A" opacity={0.85} transform="rotate(-3)" />
    </g>
  );
};
export const WallCalendar: React.FC<{ x: number; y: number; month: string; day?: number; k?: number; w?: number }> = ({ x, y, month, day = 1, k = 1, w = 130 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y}) scale(${0.8 + 0.2 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 4} y={-w * 0.55 + 6} width={w} height={w * 1.1} rx={8} fill="#000" opacity={0.15} />
      <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 1.1} rx={8} fill={P.paper} stroke={O} strokeWidth={3} />
      <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 0.3} rx={8} fill={P.maroon} />
      <rect x={-w / 2} y={-w * 0.4} width={w} height={w * 0.15} fill={P.maroon} />
      <T x={0} y={-w * 0.33} s={w * 0.17} fill="#fff" w={800} ls={2}>{month}</T>
      <T x={0} y={w * 0.25} s={w * 0.48} fill={P.maroon} serif>{String(day)}</T>
    </g>
  );
};
/** infographic card with soft shadow */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; k?: number; fill?: string; children?: React.ReactNode }> = ({ x, y, w, h, k = 1, fill = P.paper, children }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y + (1 - kk) * 26}) scale(${0.9 + 0.1 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 4} y={-h / 2 + 8} width={w} height={h} rx={18} fill="#000" opacity={0.14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={fill} stroke="#cdbfa6" strokeWidth={2.5} />
      {children}
    </g>
  );
};
export const StampMark: React.FC<{ x: number; y: number; text: string; k: number; color?: string; rot?: number; size?: number }> = ({ x, y, text, k, color = '#B3301C', rot = -9, size = 44 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${2.2 - 1.2 * kk})`} opacity={Math.min(0.92, kk * 1.5)}>
      <rect x={-text.length * size * 0.44 - 16} y={-size * 0.82} width={text.length * size * 0.88 + 32} height={size * 1.5} rx={8} fill="none" stroke={color} strokeWidth={6} />
      <rect x={-text.length * size * 0.44 - 8} y={-size * 0.74} width={text.length * size * 0.88 + 16} height={size * 1.34} rx={5} fill="none" stroke={color} strokeWidth={2} />
      <T x={0} y={size * 0.3} s={size} fill={color} w={900} ls={2}>{text}</T>
    </g>
  );
};

// ---------------------------------------------------------------- small icons
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 16, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#F2B632" stroke={O} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke="#C98A12" strokeWidth={2.5} />
    <text x={x} y={y + r * 0.34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={r * 0.95} fill="#8a5a08">$</text>
  </g>
);
export const Wallet: React.FC<{ x: number; y: number; k?: number; color?: string }> = ({ x, y, k = 1, color = '#7a4a2e' }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-70} y={-48} width={140} height={96} rx={16} fill={color} stroke={O} strokeWidth={5} />
    <path d="M-70 -20 H70" stroke={O} strokeWidth={4} />
    <rect x={30} y={-6} width={54} height={36} rx={12} fill="#a9744a" stroke={O} strokeWidth={5} />
    <circle cx={52} cy={12} r={6} fill="#F2B632" stroke={O} strokeWidth={3} />
  </g>
);
export const Check: React.FC<{ x: number; y: number; r?: number; color?: string; sw?: number }> = ({ x, y, r = 14, color = C.teal, sw = 6 }) => (
  <path d={`M${x - r} ${y} l${r * 0.7} ${r * 0.8} l${r * 1.3} ${-r * 1.6}`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
export const Cross: React.FC<{ x: number; y: number; r?: number; color?: string; sw?: number }> = ({ x, y, r = 14, color = C.red, sw = 7 }) => (
  <path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={color} strokeWidth={sw} strokeLinecap="round" />
);
export const Lock: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <path d="M-34 -30 V-60 a34 34 0 0 1 68 0 V-30" fill="none" stroke={O} strokeWidth={16} strokeLinecap="round" />
    <path d="M-34 -30 V-60 a34 34 0 0 1 68 0 V-30" fill="none" stroke="#9aa0a6" strokeWidth={8} strokeLinecap="round" />
    <rect x={-56} y={-34} width={112} height={92} rx={16} fill="#F2B632" stroke={O} strokeWidth={5} />
    <circle cx={0} cy={4} r={11} fill={O} /><rect x={-4} y={8} width={8} height={26} rx={3} fill={O} />
  </g>
);
/** arrow, direction 'up' | 'down' | 'right' | 'left' */
export const Arrow: React.FC<{ x: number; y: number; dir: 'up' | 'down' | 'right' | 'left'; len?: number; color?: string; o?: number }> = ({ x, y, dir, len = 80, color = C.teal, o = 1 }) => {
  const rot = { up: 0, right: 90, down: 180, left: 270 }[dir];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <path d={`M0 ${len / 2} V${-len / 2 + 12}`} stroke={O} strokeWidth={22} strokeLinecap="round" />
      <path d={`M-26 ${-len / 2 + 30} L0 ${-len / 2} L26 ${-len / 2 + 30}`} stroke={O} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M0 ${len / 2} V${-len / 2 + 12}`} stroke={color} strokeWidth={12} strokeLinecap="round" />
      <path d={`M-26 ${-len / 2 + 30} L0 ${-len / 2} L26 ${-len / 2 + 30}`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
export const Book: React.FC<{ x: number; y: number; k?: number; color?: string; title?: string; rot?: number }> = ({ x, y, k = 1, color = '#2C483B', title, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-44} y={-62} width={88} height={124} rx={6} fill={color} stroke={O} strokeWidth={4} />
    <rect x={-44} y={-62} width={14} height={124} rx={4} fill="#00000030" />
    {title && title.split('\n').map((l, i) => <text key={i} x={6} y={-12 + i * 20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={15} fill="#FFD43B">{l}</text>)}
  </g>
);
```

#### FILE src/world3.tsx  (story props and places: car, heat press, tee, showroom, bank hall, street, pocket)
```tsx
import React from 'react';
import { P } from './theme';
import { T, O } from './world2';

/** side-view flat car. origin = centre of the ground contact line. ~220 units long at k=1 (use k to scale) */
export const Car: React.FC<{ x: number; y: number; k?: number; color?: string; flip?: boolean; grey?: boolean }> = ({ x, y, k = 1, color = '#C8451E', flip, grey }) => {
  const c = grey ? '#9aa0a6' : color;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`}>
      <ellipse cx={0} cy={2} rx={112} ry={9} fill="#000" opacity={0.18} />
      <path d="M-104 -8 L-104 -34 Q-104 -46 -88 -48 L-62 -52 Q-44 -80 -12 -82 L40 -82 Q66 -80 82 -54 L98 -48 Q108 -44 108 -32 L108 -8 Z" fill={c} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-50 -54 Q-38 -74 -12 -76 L10 -76 L10 -54 Z" fill="#BFD9E4" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <path d="M18 -76 L40 -76 Q58 -74 70 -54 L18 -54 Z" fill="#BFD9E4" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-104 -30 H108" stroke="#000" strokeWidth={2} opacity={0.18} />
      <rect x={98} y={-38} width={12} height={9} rx={3} fill="#FFE9A8" stroke={O} strokeWidth={2.5} />
      <rect x={-107} y={-38} width={9} height={9} rx={3} fill="#E04A3A" stroke={O} strokeWidth={2.5} />
      <rect x={4} y={-46} width={14} height={4} rx={2} fill="#000" opacity={0.3} />
      {[-62, 62].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-10} r={22} fill="#2b2b30" stroke={O} strokeWidth={4} />
          <circle cx={wx} cy={-10} r={10} fill="#c8ccd2" stroke={O} strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
};

/** T-shirt heat-press printing machine on a table, with printed tee */
export const HeatPress: React.FC<{ x: number; y: number; k?: number; open?: number; dim?: boolean }> = ({ x, y, k = 1, open = 0, dim }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={dim ? 0.55 : 1}>
    <rect x={-92} y={-70} width={184} height={72} rx={6} fill="#7a4e30" stroke={O} strokeWidth={4} />
    <rect x={-80} y={-6} width={14} height={60} fill="#5a3b28" stroke={O} strokeWidth={3} />
    <rect x={66} y={-6} width={14} height={60} fill="#5a3b28" stroke={O} strokeWidth={3} />
    <rect x={-58} y={-96} width={116} height={30} rx={5} fill="#3b3b3f" stroke={O} strokeWidth={4} />
    <rect x={-48} y={-90} width={86} height={14} rx={3} fill="#EADFC8" />
    <g transform={`rotate(${-open * 38} 60 -112)`}>
      <rect x={-64} y={-136} width={128} height={30} rx={6} fill="#6E8FB0" stroke={O} strokeWidth={4} />
      <rect x={54} y={-148} width={20} height={42} rx={5} fill="#3b3b3f" stroke={O} strokeWidth={3} />
      <path d="M-30 -106 V-136 M30 -106 V-136" stroke="#00000030" strokeWidth={3} />
    </g>
    <circle cx={74} cy={-128} r={7} fill="#E04A3A" stroke={O} strokeWidth={2.5} />
  </g>
);
export const Tee: React.FC<{ x: number; y: number; k?: number; color?: string; print?: string; rot?: number }> = ({ x, y, k = 1, color = '#F3EBDD', print, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-26 -34 L-48 -22 L-38 -4 L-26 -10 L-26 30 L26 30 L26 -10 L38 -4 L48 -22 L26 -34 Q0 -22 -26 -34 Z" fill={color} stroke={O} strokeWidth={3} strokeLinejoin="round" />
    {print && <T x={0} y={8} s={13} fill={P.maroon} w={900}>{print}</T>}
  </g>
);

/** car showroom backdrop: big glass front, balloons */
export const Showroom: React.FC = () => (
  <>
    <rect width={540} height={960} fill="#E6E2D6" />
    <rect x={20} y={150} width={500} height={300} rx={6} fill="#CFE0E6" stroke="#8d9aa0" strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 150} 450 L${120 + i * 150} 160`} stroke="#fff" strokeWidth={18} opacity={0.3} />)}
    <rect x={150} y={106} width={240} height={46} rx={8} fill="#22284A" stroke={O} strokeWidth={4} />
    <T x={270} y={138} s={22} fill="#fff" w={800} ls={3}>NEW CARS</T>
    <rect y={450} width={540} height={510} fill="#D8D2C2" />
    <rect y={450} width={540} height={10} fill="#a89f88" />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 50} H540`} stroke="#b9b09a" strokeWidth={2} opacity={0.5} />)}
    {[[40, 330, '#E04A3A'], [72, 300, '#F5C84B'], [468, 310, '#5F9D7A'], [500, 345, '#E04A3A']].map(([bx, by, c], i) => (
      <g key={i}><path d={`M${bx} ${by} Q${(bx as number) + 6} ${(by as number) + 60} ${bx} 440`} stroke="#7a6a58" strokeWidth={2} fill="none" /><ellipse cx={bx as number} cy={by as number} rx={17} ry={21} fill={c as string} stroke={O} strokeWidth={3} /></g>
    ))}
  </>
);

/** bank interior wide with a counter; people go in front (sign kept left so it never sits under the LESSON tag) */
export const BankHall: React.FC = () => (
  <>
    <rect width={540} height={960} fill="#DCE0DA" />
    <rect x={90} y={118} width={240} height={52} rx={10} fill="#22284A" stroke={O} strokeWidth={4} /><T x={210} y={154} s={28} fill="#fff" w={800} ls={4}>BANK</T>
    <rect y={430} width={540} height={530} fill="#C9C4B4" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${450 + i * 46} H540`} stroke="#aaa592" strokeWidth={2} opacity={0.5} />)}
    <g transform="translate(40,200)"><rect width={110} height={60} rx={6} fill="#14100a" stroke={O} strokeWidth={4} /><T x={55} y={26} s={12} fill="#F5C84B" w={800}>TOKEN</T><T x={55} y={52} s={26} fill="#fff" w={900}>47</T></g>
    <rect x={0} y={420} width={540} height={34} fill="#8a6a4a" stroke={O} strokeWidth={4} />
    <rect x={0} y={300} width={540} height={120} fill="#BFD9E4" opacity={0.45} />
  </>
);

/** street with a tall bank building: ground floor ~3 m = ~395 px so a person at s~0.42 (224 px) is about 0.57 of it */
export const StreetBank: React.FC<{ shift?: number }> = ({ shift = 0 }) => (
  <>
    <rect width={540} height={960} fill="#CFE0E6" />
    <path d="M0 300 L60 230 L120 280 L190 190 L270 270 L350 210 L430 280 L540 220 V470 H0Z" fill="#B9C9CE" opacity={0.8} />
    <rect x={-20} y={-60} width={340} height={600} fill="#D9CBAA" stroke="#8c7a5e" strokeWidth={5} />
    {[0, 1, 2].map((c) => <g key={c}><rect x={10 + c * 100} y={-20} width={76} height={120} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} /><path d={`M${18 + c * 100} 92 L${38 + c * 100} -8`} stroke="#fff" strokeWidth={9} opacity={0.4} /></g>)}
    <rect x={-20} y={120} width={340} height={400} fill="#E4D9BD" stroke="#8c7a5e" strokeWidth={5} />
    <rect x={30} y={140} width={250} height={54} rx={8} fill="#22284A" stroke={O} strokeWidth={4} /><T x={155} y={178} s={32} fill="#fff" w={800} ls={5}>BANK</T>
    <rect x={30} y={236} width={118} height={284} fill="#BFD9E4" stroke="#6e6a5a" strokeWidth={5} /><rect x={162} y={236} width={118} height={284} fill="#BFD9E4" stroke="#6e6a5a" strokeWidth={5} />
    <path d="M44 520 L100 250 M176 520 L232 250" stroke="#fff" strokeWidth={14} opacity={0.3} />
    <rect x={324} y={170} width={240} height={350} fill="#C3B393" stroke="#8c7a5e" strokeWidth={5} />
    <rect x={340} y={330} width={208} height={190} fill="#5F9D7A" stroke={O} strokeWidth={4} /><rect x={340} y={330} width={208} height={18} fill="#00000022" />
    <rect x={352} y={196} width={74} height={80} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} /><rect x={446} y={196} width={74} height={80} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} />
    <rect y={520} width={540} height={36} fill="#B9AD96" /><rect y={556} width={540} height={404} fill="#8f8f94" />
    <path d="M0 700 H540" stroke="#d9d4c4" strokeWidth={6} strokeDasharray="38 30" opacity={0.7} />
    <rect x={506} y={150} width={9} height={380} fill="#4a4036" stroke={O} strokeWidth={2} /><path d="M446 182 H540" stroke="#4a4036" strokeWidth={5} />
  </>
);

/** a shirt pocket outline for the asset/liability visual; coins pass through */
export const Pocket: React.FC<{ x: number; y: number; k?: number; color?: string }> = ({ x, y, k = 1, color = '#4d6aa0' }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-120} y={-150} width={240} height={290} rx={20} fill={color} stroke={O} strokeWidth={5} />
    <path d="M-120 -150 H120 V-88 Q0 -50 -120 -88 Z" fill="#00000026" />
    <path d="M-88 -130 Q0 -104 88 -130" stroke="#ffffff55" strokeWidth={3} fill="none" />
  </g>
);
```

#### FILE src/scenes.tsx  (sample scenes as a pattern; replace with the new story's scenes)
```tsx
import React from 'react';
import { Img, staticFile } from 'remotion';
import { P, seg, eo, eob } from './theme';
import { Stage } from './chrome';
import * as K from './kit';
import { R } from './data';
import { Bust, lip, Look } from './chars';
import * as W from './world2';
import { Car } from './world3';
const { useT, sp, blinkAt } = K;
const { T, Reveal, RoomHome, WoodTable, PhoneUI, Notebook, Panel } = W;
const O = W.O;
type SP = K.SP;
const POP = { damping: 12, stiffness: 200, mass: 0.7 };
const k1 = (v: number) => Math.min(1, v);
const A = (n: number) => R(n);          // start second of caption row n
const DESK_TOP = 600;
const BY = (s: number) => DESK_TOP - 58 * s;        // bust origin so the desk hides the lower torso
const FEET = (ground: number, s: number) => ground - 223 * s; // Person origin y so the shoes touch `ground`

const NEHA: Look = { skin: '#B5764A', shade: '#955f3a', shirt: '#2F8A83', shirtDk: '#226b66', hair: '#1b140f', style: 'bun', earring: true, scarf: '#F1E8D6' };

const Torn: React.FC = () => (
  <g transform="translate(270,470) rotate(-2.5)">
    <rect x={-210} y={-330} width={420} height={660} fill={P.maroon} />
    <rect x={-234} y={220} width={90} height={34} fill={P.mustard} opacity={0.95} transform="rotate(-4)" />
  </g>
);

// rows 1-2: bust close-up + prop (calendar) popping in on the words
export const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, lf } = useT(t0);
  const k = k1(sp(lf(A(1) + 0.2), POP));
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const used = [4, 13, 22];
  return (
    <Stage dur={dur} cam={{ a: [270, 470, 1], b: [230, 440, 1.12] }}>
      <RoomHome />
      <Panel x={400} y={300} w={200} h={200} k={k} fill="#FFFDF4">
        <T x={0} y={-72} s={17} fill={P.maroon} w={900} ls={2}>NOV</T>
        {days.map((d, i) => {
          const cx = -78 + (i % 7) * 26, cy = -44 + Math.floor(i / 7) * 28;
          const u = used.indexOf(d);
          const pk = u >= 0 ? eob(k1(seg(t, A(2) - 0.1 + u * 0.28, A(2) + 0.3 + u * 0.28))) : 0;
          return <g key={d}><rect x={cx - 11} y={cy - 11} width={22} height={22} rx={4} fill="#EFE7D6" />{u >= 0 && <g transform={`translate(${cx},${cy}) scale(${pk})`}><circle r={13} fill="#5F9D7A" stroke={O} strokeWidth={2} /><Car x={0} y={5} k={0.075} color="#fff" /></g>}</g>;
        })}
      </Panel>
      <Bust x={165} y={BY(1.35)} s={1.35} look={NEHA} mood="worried" lv={lip('neha', t)} eye={[3, 0]} blink={blinkAt(f)} gesture="phone" f={f} />
      <WoodTable top={DESK_TOP} />
    </Stage>
  );
};
// row 3: phone close-up on a torn maroon backdrop, items appear on the words, big number pops
export const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, lf } = useT(t0);
  const trips = [0, 0.25, 0.5];
  const big = eob(k1(seg(t, A(3) + 0.55, A(3) + 0.95)));
  return (
    <Stage dur={dur} bg={P.cream} cam={{ a: [270, 440, 1], b: [270, 420, 1.14] }}>
      <rect width={540} height={960} fill={P.cream} /><Torn />
      <PhoneUI x={270} y={440} k={1.0} title="Gaadi kharcha" sub="Is mahine">
        {trips.map((d, i) => { const kk = k1(sp(lf(A(3) + d), POP)); return <g key={i} opacity={kk} transform={`translate(0,${i * 44 + (1 - kk) * 12})`}><rect width={176} height={36} rx={9} fill="#fff" stroke="#d9cdb6" strokeWidth={1.5} /><T x={12} y={23} s={13} anchor="start" w={800}>Trip {i + 1}</T></g>; })}
        <g transform={`translate(88,230) scale(${big})`} opacity={big}><T x={0} y={0} s={36} fill="#B3301C" w={900}>₹16,000</T><T x={0} y={24} s={12} w={700} fill="#7a6a58">is mahine nikle</T></g>
      </PhoneUI>
    </Stage>
  );
};
// rows 10-13: handwritten notebook list revealing line by line, total circled
export const S7: React.FC<SP> = ({ t0, dur }) => {
  const { t } = useT(t0);
  const line = (id: string, y: number, label: string, val: string, at: number) => (
    <Reveal id={id} x={0} y={y - 30} w={420} h={44} p={eo(k1(seg(t, at, at + 0.35)))}>
      <T x={70} y={y} s={26} anchor="start" serif w={700} fill="#2b2f4a">{label}</T><T x={400} y={y} s={26} anchor="end" serif w={700} fill="#2b2f4a">{val}</T>
    </Reveal>
  );
  const tot = eob(k1(seg(t, A(13), A(13) + 0.4)));
  return (
    <Stage dur={dur} bg={P.cream} cam={{ a: [270, 400, 1], b: [270, 380, 1.12] }}>
      <rect width={540} height={960} fill={P.cream} /><Torn />
      <Notebook x={270} y={390} w={420} h={520} rot={-1}>
        <T x={210} y={78} s={30} serif fill={P.maroon}>Gaadi ka kharcha</T>
        {line('n1', 150, 'Kist (EMI)', '₹11,000', A(10))}
        {line('n2', 212, 'Petrol', '₹3,000', A(11))}
        {line('n3', 274, 'Parking', '₹1,200', A(11) + 0.5)}
        {line('n4', 336, 'Bima', '₹800', A(11) + 0.95)}
        <path d="M70 366 H400" stroke="#2b2f4a" strokeWidth={3} opacity={k1(seg(t, A(12), A(12) + 0.3))} />
        <g transform={`translate(210,438) scale(${tot})`} opacity={tot}>
          <T x={0} y={0} s={46} fill="#B3301C" serif>= ₹16,000</T>
          <ellipse cx={0} cy={-14} rx={140} ry={38} fill="none" stroke="#B3301C" strokeWidth={4} />
        </g>
      </Notebook>
    </Stage>
  );
};
// end card: circular logo pops in on the row where the channel name is spoken
export const S25: React.FC<SP> = ({ t0, dur }) => {
  const { f, lf } = useT(t0);
  const k = sp(lf(A(55)), { damping: 11, stiffness: 140, mass: 0.9 });
  const bob = Math.sin(f / 14) * 3;
  return (
    <Stage dur={dur} bg={P.cream} cam={{ a: [270, 470, 1], b: [270, 460, 1.06] }}>
      <rect width={540} height={960} fill="#F3E7CF" />
      <circle cx={270} cy={360} r={250} fill="#F5C84B" opacity={0.25} />
      <g transform={`translate(270,${350 + bob}) scale(${0.5 + 0.5 * k1(k)})`} opacity={k1(k * 2)}>
        <foreignObject x={-190} y={-190} width={380} height={380}><div style={{ width: 380, height: 380, borderRadius: 190, overflow: 'hidden', boxShadow: '0 6px 18px rgba(0,0,0,0.25)' }}><Img src={staticFile('brand/logo.png')} style={{ width: 392, height: 392, margin: -6 }} /></div></foreignObject>
      </g>
    </Stage>
  );
};

/** r = caption row at which each scene starts (scene 1 always starts at 0 s) */
export const SCENES: { r: number; C: React.FC<SP> }[] = [
  { r: 1, C: S1 }, { r: 3, C: S2 }, { r: 10, C: S7 }, { r: 55, C: S25 },
];
```

#### FILE tools/build_caps.py
```python
#!/usr/bin/env python3
"""build_caps.py voice.srt rows.txt out.json [voice.mp3] -> caps [{n,s,e,t}] from SRT word timing (words spread inside each cue by letter weight)"""
import re, sys, json, unicodedata, pathlib, subprocess
srt, rows, out = sys.argv[1:4]
voice = sys.argv[4] if len(sys.argv) > 4 else None
def ts(x): h, m, s = x.replace(',', '.').split(':'); return int(h)*3600+int(m)*60+float(s)
norm = lambda w: re.sub(r'[^\w]', '', unicodedata.normalize('NFD', w).replace('़', ''))
blocks = re.findall(r'(\d+:\d+:\d+[,.]\d+)\s*-->\s*(\d+:\d+:\d+[,.]\d+)\s*\n(.+?)(?:\n\n|\Z)', pathlib.Path(srt).read_text()+'\n\n', re.S)
words = []  # (norm, start, end)
for a, b, txt in blocks:
    ws = txt.split(); a, b = ts(a), ts(b)
    wt = [(len(norm(w))*1.6 if re.search(r'\d', w) else len(norm(w))) + 2.5 for w in ws]; tot = sum(wt); c = a
    for w, x in zip(ws, wt):
        d = (b - a) * x / tot; words.append((norm(w), c, c + d)); c += d
sil = []
if voice:   # snap row starts that fall inside a real pause to the moment speech resumes
    log = subprocess.run(['ffmpeg','-hide_banner','-i',voice,'-af','silencedetect=noise=-35dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
    st = None
    for m in re.finditer(r'silence_(start|end): ([\d.]+)', log):
        if m[1]=='start': st=float(m[2])
        elif st is not None: sil.append((st,float(m[2]))); st=None
R = [l.split('|||') for l in pathlib.Path(rows).read_text().splitlines() if l.strip()]
i, caps = 0, []
for n, (dev, rom) in enumerate(R, 1):
    dw = dev.split(); first = i
    for w in dw:
        assert i < len(words) and words[i][0] == norm(w), f'row {n}: "{w}" vs SRT "{words[i][0] if i < len(words) else None}" (word {i})'
        i += 1
    st0 = words[first][1]
    for a, b in sil:
        if a < st0 < b - 0.05: st0 = b - 0.03
    caps.append({'n': n, 's': round(st0, 2), 'we': round(words[i-1][2], 2), 't': rom.strip().replace('\\n', '\n')})
assert i == len(words), f'{len(words)-i} SRT words unused'
for k, c in enumerate(caps):
    nxt = caps[k+1]['s'] if k+1 < len(caps) else c['we']
    c['e'] = round(min(max(c['we'], c['s'] + 0.5), nxt - 0.02) if k+1 < len(caps) else c['we'] + 0.3, 2)
    del c['we']
    for l in c['t'].replace('{', '').replace('}', '').split('\n'):
        if len(l) > 20: print('WARN long line', c['n'], repr(l))
pathlib.Path(out).write_text(json.dumps(caps, ensure_ascii=False, indent=1))
print(len(caps), 'rows; last end', caps[-1]['e'])
for c in caps: print(c['n'], c['s'], c['e'], c['t'].replace('\n', ' / '))
```

#### FILE tools/patch_srt.py
```python
#!/usr/bin/env python3
"""patch_srt.py voice.srt rows.txt out.srt : ElevenLabs SRT drops digits; re-insert the script's numeric tokens into the right cue."""
import re, sys, unicodedata, pathlib
srt, rows, out = sys.argv[1:4]
norm = lambda w: re.sub(r'[^\w]', '', unicodedata.normalize('NFD', w).replace('़', ''))
script = [w for l in pathlib.Path(rows).read_text().splitlines() if l.strip() for w in l.split('|||')[0].split()]
blocks = re.findall(r'(\d+:\d+:\d+[,.]\d+ --> \d+:\d+:\d+[,.]\d+)\s*\n(.+?)(?:\n\n|\Z)', pathlib.Path(srt).read_text() + '\n\n', re.S)
cues = [[t, b.split()] for t, b in blocks]
i = 0
for ci, (t, ws) in enumerate(cues):
    k = 0
    while k < len(ws):
        while i < len(script) and norm(script[i]) != norm(ws[k]):
            assert re.search(r'\d', script[i]), f'cue {ci+1}: script "{script[i]}" vs srt "{ws[k]}"'
            if k == 0 and ci > 0: cues[ci-1][1].append(script[i])
            else: ws.insert(k, script[i]); k += 1
            i += 1
        i += 1; k += 1
assert i == len(script) or all(re.search(r'\d', s) for s in script[i:]), 'script words left'
while i < len(script): cues[-1][1].append(script[i]); i += 1
pathlib.Path(out).write_text('\n'.join(f'{n}\n{t}\n{" ".join(ws)}\n' for n, (t, ws) in enumerate(cues, 1)))
print(len(cues), 'cues patched')
```

#### FILE tools/make_rms.py
```python
# usage: python3 tools/make_rms.py public/voice.mp3 src/rms.json   (needs numpy: pip install numpy --break-system-packages)
import subprocess, sys, json, numpy as np
src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','30000','-f','f32le','-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.float32)
n = len(a)//1000
r = np.array([np.sqrt(np.mean(a[i*1000:(i+1)*1000]**2)) for i in range(n)])
r = r / max(r.max(), 1e-9)
json.dump([round(float(x),3) for x in r], open(out,'w'))
print(n, 'frames written to', out)
```

#### FILE tools/stills.mjs
```js
// node tools/stills.mjs out/stills 3.5 10 20 ...   (seconds) -> PNGs at 1/2 scale
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs'; import { execSync } from 'child_process';
const [outDir, ...secs] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
const browserExecutable = execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1").toString().trim();
const serveUrl = await bundle({ entryPoint: 'src/index.ts' });
const comp = await selectComposition({ serveUrl, id: process.env.COMP || 'StoryVideo', browserExecutable });
for (const s of secs) {
  await renderStill({  serveUrl, composition: comp, frame: Math.round(Number(s) * 30), output: `${outDir}/s_${String(s).padStart(6, '0')}.png`, browserExecutable, scale: 0.5 });
  console.log('done', s);
}
```

#### FILE tools/sheet.py
```python
import sys, glob, re
from PIL import Image, ImageDraw
d = sys.argv[1]; per = int(sys.argv[2]) if len(sys.argv) > 2 else 12
fs = sorted(glob.glob(d + '/s_*.png'), key=lambda f: float(re.search(r's_([\d.]+)\.png', f).group(1)))
def sheet(files, name, cols=6, start=1):
    w, h = Image.open(files[0]).size; w2, h2 = int(w * .5), int(h * .5)
    S = Image.new('RGB', (cols * w2, ((len(files) + cols - 1) // cols) * h2), 'white')
    for i, f in enumerate(files):
        im = Image.open(f).convert('RGB').resize((w2, h2)); ImageDraw.Draw(im).text((6, 6), f'{start+i} @{re.search(r"s_([\d.]+)", f).group(1).lstrip("0")}', fill=(255, 0, 0)); S.paste(im, ((i % cols) * w2, (i // cols) * h2))
    S.save(name)
for k in range(0, len(fs), per): sheet(fs[k:k + per], f'{d}/../sheet{k//per}.png', start=k + 1)
print(len(fs))
```

#### FILE gen-sfx.mjs
```js
import fs from 'fs';
fs.mkdirSync('public/sfx',{recursive:true});
const SR=44100;
function wav(name,samples){const n=samples.length;const b=Buffer.alloc(44+n*2);
 b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
 b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
 for(let i=0;i<n;i++){b.writeInt16LE(Math.max(-1,Math.min(1,samples[i]))*32767|0,44+i*2);} fs.writeFileSync('public/sfx/'+name+'.wav',b);}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647*2-1;};
// tick: short soft blip
{const n=SR*0.07|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;s[i]=Math.sin(2*Math.PI*1400*t)*Math.exp(-t*60)*0.5;}wav('tick',s);}
// pop: pitch drop
{const n=SR*0.18|0;const s=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;const f=520*Math.exp(-t*14)+120;ph+=2*Math.PI*f/SR;s[i]=Math.sin(ph)*Math.exp(-t*22)*0.7;}wav('pop',s);}
// stamp: thud + click
{const n=SR*0.5|0;const s=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;const f=95*Math.exp(-t*6)+45;ph+=2*Math.PI*f/SR;s[i]=Math.sin(ph)*Math.exp(-t*9)*0.9+rnd()*Math.exp(-t*90)*0.5;}wav('stamp',s);}
// printer: rapid noise bursts
{const n=SR*1.3|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;const g=(Math.floor(t*38)%2===0)?1:0.25;const env=Math.min(1,t*20)*Math.min(1,(1.3-t)*12);s[i]=rnd()*0.35*g*env+Math.sin(2*Math.PI*(900+60*Math.sin(t*38*6.28))*t)*0.06*env;}wav('printer',s);}
// whoosh: filtered noise swell
{const n=SR*0.35|0;const s=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/SR;const a=0.05+0.4*Math.sin(Math.PI*t/0.35);lp+=a*(rnd()-lp);s[i]=lp*Math.sin(Math.PI*t/0.35)*1.2;}wav('whoosh',s);}
// pad: warm ambient, 90 s (must be longer than the video)
{const dur=90;const n=SR*dur|0;const s=new Float32Array(n);const notes=[110,164.81,220,277.18];for(let i=0;i<n;i++){const t=i/SR;let v=0;notes.forEach((f,k)=>{v+=Math.sin(2*Math.PI*f*t+Math.sin(t*0.3+k))*0.12+Math.sin(2*Math.PI*f*1.003*t)*0.08;});const lfo=0.75+0.25*Math.sin(2*Math.PI*t/9);const fade=Math.min(1,t/3)*Math.min(1,(dur-t)/3);s[i]=v*lfo*fade*0.5;}wav('pad',s);}
// coin: bright double ping
{const n=SR*0.35|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;s[i]=(Math.sin(2*Math.PI*1318*t)*0.5+Math.sin(2*Math.PI*1975*Math.max(0,t-0.07))*0.5*(t>0.07?1:0))*Math.exp(-t*11)*0.6;}wav('coin',s);}
// ding: soft bell
{const n=SR*0.6|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;s[i]=(Math.sin(2*Math.PI*880*t)+0.4*Math.sin(2*Math.PI*1760*t))*Math.exp(-t*6)*0.4;}wav('ding',s);}
// buzz: wrong answer
{const n=SR*0.35|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;s[i]=Math.sign(Math.sin(2*Math.PI*110*t))*0.25*Math.exp(-t*5);}wav('buzz',s);}
```