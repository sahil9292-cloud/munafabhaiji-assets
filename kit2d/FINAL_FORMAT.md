# FINAL FORMAT (Sahil, 27 Dec 2026): Ep 04 style + animation-director
> Poori reading list: repo ke root mein CLAUDE.md (paper inserts, SFX tools, hook check).
Har naye episode ka yahi format hai. Jahan purane docs takraayein, yeh file maani jaaye.

## Look
- Ep 04 style: kit2d characters, rooms, close-ups, inserts, paper border, pill captions (kit2d/src/ep04.js, ep04/). Top-down floor style band.
- 720x1280 scene, 1080x1920 render. Screen par episode number nahi, sirf channel name.
- kit2d/ANIMATION_RULES.md lagu: nayi cheez banao, chehra kabhi na chhupe, har shot mein kaam + camera move.

## Zaroori niyam (Ep 07 ke baad)
- **Har ~2 sec mein naya frame.**
- **Har cheez detail mein bane.** Kirdaar ke jod dekho: Ep 07 mein Maa ki kamar aur upper body ke beech gap dikha tha. Kamar, gardan, kandhe, haath, pair mein koi gap nahi.
- Kaam wali drawing asli lage (sabzi kharidna, seedhi chadhna): haath cheez ko pakde, pair zameen/step par tike.
- **Background mein bhi bharpur detail** (ghar, rasoi, dukaan, bazaar ka saaman, gehrai, roshni), khaali lakdi wali patti nahi jahan jagah dikhani ho.
- **SFX har episode mein banane hain:** har dikhne wali harkat ki apni awaaz, saaf sunai de. Ep 07 mein sirf ek feel hua.
- Render se pehle har shot bada karke dekho: gap, tairte pair, chhupa chehra.

## /animation-director (har episode mein use karna)
Frame banane se pehle direction sheet likho:
- Story: 3 se 5 beats with time, ek peak, peak se pehle shaant pal.
- Movement: ease, wind-up, overshoot aur settle, saans/palak.
- Light: ek source, zyada se zyada 3 rang.
- Camera: har beat par ek move, wajah ke saath.
- Sound: kaunsi harkat ki kaunsi awaaz, peak se pehle ~0.5 s khamoshi.

Phir stills -> Sahil OK -> voice -> caption align -> SFX mix -> Sahil by-ear OK -> full render -> upload sirf uske kehne par.

## Skills (kaam shuru karne se pehle padho)
- Hamesha: cartoon-story-video, animation-director.
- Script aur shots: short-form-video-script, scripting-and-storyboarding.
- Awaaz aur sound: ai-voiceover, ai-music-and-sound.
- Audience aur upload: audience-research, instagram-seo, hashtag-strategy, youtube-shorts. story-writer sirf IG/FB Stories ke liye.
- Quality check: disciplined-dev.

## Story aur ending
- Emotional / drama, clear kirdaar, ghar ka paison wala sankat, ek chhupi cheez jo sab palat de, aakhri line shuruaat ko ulta kare.
- Ek practical takeaway. Kitab ka naam nahi.
- End: "Sawaal: Aap kya karte? A / B comment karo", phir "Aisi aur kahaniyan sunne ke liye MunafaBhaiJi ko follow karein."

## Upload
- Hashtags: #hindistorytelling #hindistory #businesskahani #businessmindset #munafabhaiji
- Caption ke neeche Keywords line (animation, 2d animation, hindi story, ...). Aakhir mein @munafabhaiji.

## Growth notes
docs/SHORTS_GROWTH_NOTES.md

## Insights se niyam (27 Dec 2026, Ep 08 se)
Data sirf 2 reels ke retention ka hai (Ep 07 aur Ep 06 v2), isliye yeh test hain, pakka pattern nahi.

| | Ep 07 | Ep 06 v2 |
|---|---|---|
| Length | 1:21 | 1:16 |
| Avg watch | 33s (~41%) | 24s (~32%) |
| Skip rate | 26.8% | 34.7% |
| Shares / Saves / Follows | 8 / 3 / 0 | 2 / 0 / 0 |

- Pehla frame: seedha jhagda, nuksaan ya deadline. Intro/setup baad mein.
- Pehle 7 sec mein ek sawaal khula chhodo, jawab end ke paas.
- Length ki koi pabandi nahi (Sahil, 31 Dec 2026): kahani jitni maange.
- End: alag outro card nahi. Takeaway, Sawaal aur follow line aakhri scene ke upar hi, chhota rakho, phir video turant khatam.
- Family emotion wali kahaniyan (maa, papa, ghar ka paisa) 3+ baar test karo.
- Har comment ka jawab do aur ek follow-up sawaal poocho.
- Har reel ke retention aur skip rate note karo, agle episode se pehle compare karo.

## Profile (follow badhane ke liye)
- Name field: Munafa Bhai Ji | Hindi Kahani
- Bio: "Paise aur dhandhe ki cartoon kahaniyan 🎬 / Har kahani mein ek seekh 💡 / Nayi kahani ke liye follow karein 👇" (suggestion, Sahil ne abhi lagaya nahi)
- 3 best reels pin karo ("Maa ke 5 rupaye" wali zaroor).
- Har cover par bada, saaf title, taaki grid dekh kar kahani samajh aaye.

## Khud jaanch karo (Sahil, 28 Dec 2026) - SABSE ZAROORI
Kuch bhi dikhane se pehle KHUD kamzori nikalo, verify karo aur theek karo, taaki Sahil ko wahi sawaal dobara na poochna pade.
- Script: retention (sawaal kab khulta hai, jawab kab milta hai), kahani ke logic ke chhed (koi deadline ya cheez adhoori na rahe), asli length.
- Stills: har kirdaar wala shot zoom karke (kamar, kandhe, gardan), sirf Maa nahi, sab. Koi text ya chip chehra na dhake.
- Jo kamzori bach jaaye, woh saaf batao.

## Narrator voice (28 Dec 2026 se)
- Cartesia voice id: `4cd9f881-58f7-4969-876a-00983214c362` (har episode, dobara poochna nahi).
- tts_jobs mein har job par `voice_id` likho (tools/cartesia_tts.py ab ise maanta hai).
- Har line par emotion do (angry, sad, curious, calm, surprised, happy, scared, excited...).

## Audio levels (Ep 08 mein Sahil ne OK kiya)
- SFX aur peeche ka halka emotional music lagataar, par SFX bajte waqt music neeche (duck), dono saath confusion na karein.
- Ep 08 ke mix se shuru karo: music voice se kaafi neeche (udaas, phir mod par warm), bolne wale ki awaaz sabse upar.

## Indian look (Ep 08 mein pasand aaya)
- Chehra: gehua rang, badami aankhein, mahilaon mein kajal; Maa: bindi, sindoor, nose pin, jhumke, mangalsutra (kahani ke hisaab se).
- Kapde: halka Indian design (buti, gale ki kadhai). Beta: side-part desi hairstyle, patli moochh, kurta.
- Buzurg par tilak nahi.
- Gardan chhoti, gale par gol kaala shadow nahi, gaal aur chin ki chhaya bahut halki, maathe par safed lakeerein nahi.

## Caption style (Ep 07 jaisa)
Hook line + emoji, ek line jo jawab na khole, "आप क्या करते?" A/B, "ऐसी और कहानियाँ सुनने के लिए @munafabhaiji को फ़ॉलो करें।", Keywords line, hashtags, @munafabhaiji. YouTube title mein #Shorts, Instagram caption mein nahi. Caption pehle Sahil ko dikhao, wahi ka wahi post karo.

## Mixed style (Sahil OK, 31 Dec 2026) -- ab se har episode mein
- Cartoon = log, chehra, acting, lena-dena. Paper insert = jahan cheez ya number hi asli baat hai (parchi, sign, keemat, flashback tareekh), video ka lagbhag chauthai hissa.
- Style badalte waqt torn-sheet wipe; prop ka design dono mein same. Code: kit2d/paper/paper.js.
- SFX: ElevenLabs aur earshot (skill SFX) dono use karo, jiski awaaz scene pe behtar baithe. Dekho docs/toolbox/SFX.md.
