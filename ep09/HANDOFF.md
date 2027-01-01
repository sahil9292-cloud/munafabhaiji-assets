# Ep 09 handoff (31 Dec 2026) -- yahan se aage

## Kahan tak hua
- Test SAFAL (Sahil): cartoon + torn sheet + paper parchi insert + SFX. File: ep09/test/ep09_test_l10-12.mp4 (11 s, 1080x1920, -14.4 LUFS).
- 21 shots ki final-art stills: ep09/scenes.js (abhi static).
- Rule ban gaya: kit2d/FINAL_FORMAT.md "Mixed style".

## Script badli hai -- awaaz baad mein dobara
voice/ep09/l01-l18, ep09/stills.py ke captions aur test ki timing PURANI script ke hain.
Nayi script aane ke baad: voice dobara, captions voice se, shot timing aur SFX cue dobara. Nayi script abhi repo mein nahi mili -- Sahil se lo.
(SFX bhi nayi script ke hisaab se dobara.) Video length koi dikkat nahi.

## Kamzor hisse (theek karne hain)
1. Acting: Vikas close-up (3.4 s) mein sirf muh aur halka zoom. Har shot mein haath/sir/shareer ka kaam chahiye.
2. Haath: scenes.js ke shot 12, 13, 14 mein forearm abhi bhi frame ke kone se aata hai. Theek sirf ep09/test/test.js (armOn) mein hua, aur wahan bhi pose akda hua hai.
3. Sirf 3 voice lines (10-12) animate hui; baaki shots static.
4. Motion blur, depth blur, asli cut-out photo: nahi lage.
5. Red pen cross parchi ki rakam ke upar se jaata hai -- jahan number padhna zaroori ho wahan cross chhota rakho.
6. SFX: earshot ke paas felt-pen awaaz nahi (ballpoint use hui). real-sfx ko badi recorded library chahiye (6 files mein 8 mein se 4 hi lage).
7. Paper insert ka Hindi font machine ke system font pe hai; kit mein Devanagari font jodna chahiye, warna dusri machine pe look badal sakta hai.
8. ep09/test/test.js aur mix.py mein timing haath se likhi hai; poore episode ke liye voice se apne aap nikalni chahiye.
9. Awaaz Claude ne suni nahi, sirf levels naape.

## Acting test (1 Jan 2027) -- kamzor hisse
Code: ep09/test/act.js, act_render.py; tareeka: skills/gsap-acting/SKILL.md.
1. Sir nahi hilta: tilt/turn drawing tak pahunchte hi nahi (pehle galti se bola gaya tha ki sir hilta hai).
2. Chehra: bhaunh/mood ek dum badalta hai; muh sirf khulta-band, dheemi line pe bhi zyada khulta hai.
3. Aasteen pipe jaisi, haath saade; kohni frame ke kinare chali jaati hai, isliye baanh tooti-si dikhti hai.
4. Beat ka time voice ke pause se andaaze se rakha; awaaz suni nahi.
5. Sirf ek shot (line 11).

Note: voice/ep09/v2/ mein line 9, 14, 17 dobara record ho chuki hain -- upar wali "awaaz baad mein" baat un teen ke liye purani hai; baaki check karo.

## Face test (1 Jan 2027)
ep09/test/face.js + face_render.py, stills face_4_stills.png. characters.js NAHI badla. Implement + kamzori: skills/gsap-acting/SKILL.md. Sahil review baaki.

## Test dobara chalana
    python3 ep09/test/render.py /tmp/ep09     # playwright + chromium + ffmpeg
    python3 ep09/test/mix.py /tmp/ep09/silent.mp4 /tmp/ep09/test.mp4

## Aage ka kram
nayi script -> hook check -> shot plan (ANIMATION_RULES I) -> Sahil OK -> stills -> voice -> animation -> SFX -> Sahil by ear -> render.
