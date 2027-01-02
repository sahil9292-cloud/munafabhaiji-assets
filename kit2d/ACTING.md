# ACTING -- reusable "act" shot (kit2d/src/act.js). Read before any shot where a character talks or holds something.

## PEHLE YE PADHO: ye sirf SHURUAAT hai, isi par kaam mat chalao
- `act` mein abhi gine-chune haath ke gestures aur ek hi tarah ka shot hai. Har scene ko inhi mein mat ghusao, video ek jaisa aur kharab lagega.
- Pehle tay karo ki scene ko kya acting chahiye (ANIMATION_RULES section I). Kit mein nahi hai to KIT BADHAO (naya gesture, pose, prop, shot) ya custom draw karo. Scene ko kit ke hisaab se chhota mat karo.
- Aage banana baaki hai: khada hona aur chalna, side/teen-chauthai angle, do character aur cheez ka hand-off, ungliyon ke aur aakar, sir/kandhe/poore body ki acting, sleeve ke jod ki safai.
- Jo naya banao use yahin kit mein jodo, taaki agli baar kaam aaye.

## HAATH KA NIYAM (hand rules)
1. Cheez HAATH mein pakdi jaati hai. Bagal (armpit), pet ya body ke paas rakh kar haath khali chhodna GALAT hai.
2. Har prop ya to haath mein hai (`hold`) ya kisi satah par (`table`). Beech hawa mein ya body par chipka hua nahi.
3. Prop ki jagah kalai (wrist) se nikalti hai. Alag x,y mat do; haath hile to cheez saath hile.
4. Layer order: baanh -> ungliyan -> cheez -> angutha. Angutha sirf kinare/neeche, numbers aur naam kabhi mat dhako.
5. Har baanh kandhe se shuru ho. Kohni frame ke bahar ya alag hawa mein na nikle.
6. Khali haath table par aaraam se (`rest`), ulta ya latka hua nahi.
7. Purane/hand-written scenes (jaise ep09/scenes.js) par bhi yahi niyam. Naya acting shot banana ho to pehle `act` use karo.

## Use
```json
{"type":"act","dur":3.5,"char":"beta","place":"room:living","talk":[[0.2,3.2]],
 "hold":{"L":"parchi"}, "table":["notes"],
 "hands":{"R":[{"at":0.3,"do":"chest"},{"at":2.6,"do":"slam"}]}}
```
- `at` = seconds (shot ke andar), `do` = gesture. Baaki sab (spring, sir, palak, camera, blur background) apne aap.
- Gestures: rest, chest, raise, slam (freeze + shake), offer, show, count, point.
- L / R = screen ka left / right.
- Props: parchi (`"prop":{"title","big","small"}` se text), phone, notes, glass. Naya prop = `PROPS` mein ek entry.
- Naya gesture = `POSE` mein kalai (`w`) aur kohni (`el`) dono, phir still dekho.
- Extra: `env` (awaaz ka level per 30fps frame, `talk` ki jagah), `over`, `k`, `x`, `y`, `bgRaw`, `counter:false`.
- Word-by-word caption: scene JSON mein `"wordPop":true` (`capY` ~1130 rakho taaki table ki cheez na dhake).
- Demo: `cd kit2d && python3 render.py scenes/act_demo.json /tmp/act.mp4 15 84 150` (aakhri numbers = still frames).

## Check (zoom karke)
- Cheez ungliyon aur anguthe ke beech dikh rahi hai? Numbers poore padhe ja rahe hain?
- Dono baanh kandhe se judi hain? Koi haath frame se kata ya cheez par chadha to nahi?

## Abhi ki seema
Saamne se, table ke peeche wala medium shot, ek character. Khade/chalte character aur do logon ke beech cheez dena (hand-off) isme nahi hai.
