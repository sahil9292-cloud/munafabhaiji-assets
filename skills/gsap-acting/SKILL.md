---
name: gsap-acting
description: Make kit2d characters act (body, hands, camera, face) with GSAP keyframes in the SVG renderer. Use when a shot has only mouth movement or zoom.
---
# GSAP acting (kit2d)
Status: EK close-up shot pe test hua (Ep 09 line 11). Poore episode pe nahi. Chehre ka hissa abhi PLAN hai.

## Setup aur test
    bash tools/setup_gsap.sh
    python3 ep09/test/act_render.py /tmp/act            # compare.mp4: purana | naya
    python3 ep09/test/act_render.py /tmp/act 1.9 2.75   # sirf stills

## Tareeka
1. Har cheez jo hilti hai wo ek number: pose object {rx,ry,ex,ey,b,z} (haath, kohni, shareer, camera).
2. GSAP timeline PAUSED banao, numbers pe keys lagao: to(kab, kitni der, ease, {value}).
3. Har frame: tl.seek(T,false) phir pose padho, SVG banao. GSAP khud kuch nahi chalata -- wahi T, wahi frame.
4. Muh: voice file ki har frame ki loudness se. Palak: alag chhota function.

## Pattern (ek emotion beat)
| Step | Kya | Ease | Der |
|---|---|---|---|
| Anticipation | ulti taraf chhota sa | sine.inOut | 0.2 s |
| Action | pose pe jao, thoda aage nikal ke | back.out(1.7) | 0.5 s |
| Hold | bahut dheema drift, kabhi poora ruka nahi | sine.inOut | line jitna |
| Wind-up | awaaz ke pause mein | power2.inOut | 0.5 s |
| Hit | tez | power4.in | 0.14 s |
| Freeze | contact pe sab ruke, muh bhi; shake + lines | -- | 0.14 s |
| Settle | wapas, halka uchhaal | back.out(3) | 0.4 s |
Pehle voice suno/naapo, tab keys ka time rakho: beat shabd aur pause pe girna chahiye.

## Rules
- Pose badalne ka reason ho (line ka matlab). Har shabd pe haath mat hilao.
- Har haath kandhe se shuru (armOn), floating forearm nahi.
- Value tabhi key karo jab wo drawing tak pahunchti ho. Check: value badal ke do still banao, farak dikhe.

## Chehra -- wahi pattern (PLAN, abhi bana nahi)
head() / headFront() aaj kya leta hai:
| Cheez | Aaj | Chahiye |
|---|---|---|
| Palak (blink) | 0..1, chalta hai | bas keys lagani |
| Aankh idhar-udhar (gl) | chalta hai | upar-neeche bhi |
| Bhaunh (brow) | ek number; par mood set ho to mood ise daba deta hai (ep04.js) | andar/bahar sira alag, mood ke upar bhi chale |
| Mood (warm, stern, sad...) | ek dum badalta hai | brow, lid, mouth ke numbers jinke beech ja sakein |
| Muh | talk 0.12 se upar = khula; sirf oonchai | chaudai, kone upar/neeche |
| Sir jhukana (tilt) | head() tak nahi pahunchta | head() mein rotate |
| Sir ghumana (turn) | who() hamesha turn:0 deta hai | who()/getChar se pass |
Chehre ka beat (order): aankh pehle (0.0 s) -> bhaunh (+0.08 s) -> sir (+0.15 s) -> muh. Gusse/sadme se pehle ek blink ya aankh neeche (anticipation), baad mein hold.
Character code badalne se pehle: ek hi chehre pe stills, Sahil ki OK, aur purane episodes ka render na badle (naye option ka default = aaj jaisa).

## License
GSAP: "no charge" Standard license, commercial use allowed bataya gaya hai; video rendering alag se likha nahi. Animation-builder tool banane mein mana. Library repo mein copy nahi karte.
Hindi text ko GSAP SplitText se todna test nahi hua (matra toot sakti hai).
