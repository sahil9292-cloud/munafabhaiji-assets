# Paper-documentary INSERT (our notes on the VOX-like paper look; status: APPROVED by Sahil 31 Dec 2026 after the Ep 09 test, use from now on)
Use only for moments where an object or a number is the point (slip, signature, price, flashback date). People and acting stay cartoon.
Keep it to about a quarter of the video.

Glue between the two styles: same prop design in both, same captions and watermark, torn-sheet wipe on the style change.

- Page warm grey #D2CEC4 with grain and one slanted shadow. Ink #2B2826, red #B3211B, marker yellow #DDD23A, deep red #A02428.
- Torn cream/grey/deep-red sheets with a white edge. Darker corners.
- The object lands from 20% too big. Camera always drifts.
- One big word, about 2x the others; marker wipes behind it; word starts just before it is spoken.
- Red pen crosses out on the word that says no (about 0.16 s per stroke).
- Sound per move: paper, land, one low hit on the big word, pen.
- Never a claim the voice does not make. No real documents, no AI pictures of real people. No "Vox" name, logo or fonts.

Code: `paper.js` -> `paperInsert(t,{object,words,crossAt,cx,cy})`, `tornWipe(k)`. Example: `ep09/test/test.js`.
Not done yet (in the original idea): depth blur, motion blur, real cut-out photos.
