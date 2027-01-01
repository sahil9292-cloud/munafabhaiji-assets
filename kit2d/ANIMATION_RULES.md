# kit2d -- ANIMATION RULES (har episode ke scene se pehle padho)
> Poori reading list: repo ke root mein CLAUDE.md (paper inserts, SFX tools, hook check).
Maqsad: "do log baat kar rahe hain" nahi, **zinda duniya** -- har shot mein emotion, harkat, detail aur camera. (Ep 03 ke review se, Dec 2026.)

## 0. SABSE PEHLA NIYAM: kit2d sirf template nahi, CREATE karne ki jagah hai
- Pehle socho scene **kaisa dikhna chahiye** (kahani, emotion, jagah, kaam), phir kit2d mein usse banao. "Template mein jo hai wahi lagao" kabhi nahi.
- Jo kit2d mein nahi hai (nayi prop, nayi dukaan/jagah, nayi pose ya gesture, naya chehra/emotion, naya shot type, naya camera move, nayi animation) -- wo **BANAO**. "Kit mein nahi hai, rehne do / kaam chalao" **mana hai**. Limitation bahana nahi hai, banane ka kaam hai.
- Templates (T1 se T5) sirf shuruaat ya reference ke liye. Episode ki zaroorat badi ho to nayi cheez code mein likho: `kit2d/src/` mein reusable (agle episodes ke liye) ya episode-specific ho to alag file.
- Focus **quality aur creation** par: har shot dekhne mein behtar hona chahiye, sirf "ban gaya" nahi. Agar stills flat ya boring lagen to shot dobara design karo, sasta samjhauta nahi.
- Kuch naya banane se pehle 2 line mein likho: kya banana hai, kaisa dikhega, kaise hilega. Phir banao, stills dikhao.

## A. Chhe niyam jo kabhi nahi tootne chahiye
1. **Chehra kabhi nahi chhupna.** Board, foreground prop, chip, counter, caption -- koi bhi cheez kirdaar ke sir/chehre par nahi aani chahiye. Pehle har shot ka "face box" socho; board/prop/overlay us box se door. Foreground blur-prop sirf frame ke kinare se guzre.
2. **Mukhya kirdaar kabhi khada-sthir nahi.** Har waqt halki zindagi: saans (chhati upar-neeche), palak jhapakna, sir ka halka jhukna/ghoomna, vazan badalna. Bolte waqt haath/sir ka gesture. Koi shot "khada hai aur bol raha hai" nahi.
3. **Har shot mein ek kaam (verb).** silai karna, andar aana, kursi khinchna, paisa gina, line mein lagna, naap lena. Sirf baat karte chehre ke shots kam; kaam wale shots zyada.
4. **Har shot mein camera move.** push-in, pull-out, pan, parallax, follow-the-walker, whip. Ek hi type baar baar nahi.
5. **Koi andar aaye to camera bhi andar jaaye.** Bahar ka shot (door/footpath) -> cut ya dolly -> andar ka shot jahan customer andar aata hai, aur dukaan ke andar ka reaction/dealing dikhe. Customer ko sirf bahar khada mat chhodo.
6. **Har 2 se 3 second mein nayi visual cheez** (naya angle, naya kaam, nayi prop, text pop). 16 second ka static card nahi.

## B. Shot ki bhasha (har line ke liye 2 se 3 shots)
- Establishing (wide/bahar) -> Medium (kaam + kirdaar) -> Close/Insert (haath, sikka, needle, face reaction) -> Reaction (doosre ka chehra).
- Emotion har beat par likho: hairat, shak, garv, thakaan, khushi. Chehre + sharir dono se dikhao; emotion wale beats par closeup.
- Hook ka pehla frame: takraav ya hairani (payoff-first), mute par bhi samajh aaye.
- Ending loop: aakhri shot = pehle frame jaisa.

## C. Parallax aur camera
- Layers: door/wall (kam hile) < kirdaar (medium) < counter/board (zyada) < foreground (sabse zyada, blur, sirf kinare). Pan 120 px se zyada nahi (board/plate kat jaate hain). Dolly-in 6 se 12%.
- Foreground prop kirdaar ke chehre ke raaste mein na aaye: shuru mein kinare par, phir bahar.
- Roshni ki patti, zameen ki chhaya, halka dhool/dhaaga -- chhoti cheezein depth deti hain.

## D. Detail aur real feel
- Har jagah ka apna background-activity: passersby, latakta board hilta hua, ghadi, machine ka needle/wheel, kapda swing.
- Secondary motion: kapde/dupatta/tape hilein jab kirdaar hile. Prop ke saath interaction (sikka girke uchhale, kursi ghise).
- Awaaz harkat se bandhi ho (SFX = jo dikhta hai wahi). SFX loud rakho, har awaaz sunai de.

## E. Frame aur border (YouTube/Instagram side se thoda crop karte hain)
- Canvas 720x1280 (scale 1.5 = 1080x1920). Paper border `edgeW` 44 (default naye episodes mein). Important cheezein left/right se kam se kam 60 px andar.
- Safe area: upar 10% (128 px) khali, neeche 30% sirf caption, right 15% khali. Mukhya action y 130 se 760.
- Credits: logo pill/EP badge border ke andar (x = edgeW + 18). Caption ek line 22 characters se zyada ho to 2 line.

## F. Render se pehle QA (stills dekhke)
Har shot ka shuru, beech aur aakhir frame: (1) chehra dikh raha? (2) kuch hil raha hai? (3) text/board kat to nahi raha (kinare)? (4) caption chehre par to nahi? (5) pichhle shot se alag lag raha hai? Tabhi render.

## G. Ep 03 mein jo galtiyan hui (dobara nahi)
- Hanging board se chehra chhup gaya; foreground shirt chehre par aaya.
- Mukhya kirdaar khada raha, koi harkat/emotion nahi.
- Customer ke andar aane par camera andar nahi gaya.
- Aakhri 16 second static cards. Video 80 second (lamba).
- Side crop: border patla tha.

## H. Jo kit2d mein abhi nahi hai wo BANANA hai (kaam chalao nahi)
Gesture/emotion presets (hairat, shak, garv, thakaan), haath ke props (needle, notebook, sikka, kainchi), "enter" shot (door cut + dolly), camera presets (push/pan/whip/follow) har shot type par, face-box overlap checker, nayi jagahein/props jo kahani maange. Episode mein inki zaroorat padte hi pehle inhe banao, phir scene.

## I. DIRECTION (FINAL, 31 Dec 2026) -- drawing se PEHLE
Maqsad: script ko film director ki tarah socho (asli shoot hoti to camera kahan hota), phir drawing. Look 2D hi rahega, real 3D nahi.
**DIRECTION sabse zaroori hai.** Asli sawaal drawing ya animation ka nahi, ye hai ki kahani ko PRESENT kaise karna hai taaki samne wale ko logically samajh aaye: pehle kya dikhe, kiski nazar se, aur usse kya samjhe. Achhi drawing galat direction ko nahi bachati. Dekhne wale ko kahani pata nahi hai aur wo samajhne ke liye rukega nahi.
Takraav ho to ye section baaki sections (A se H) se upar hai, jaise A4: camera sirf wajah se hilega.

### I.1 Har line par pehle 4 sawaal
1. Abhi kiski kahani hai?
2. Kiski nazar se dekh rahe hain?
3. Darshak ko is shot se kya NAYA pata chalega? (kuch naya nahi to shot mat banao)
4. Pichhle shot se kaise juda hai? (nazar, haath, cheez, awaaz)

### I.2 Shot plan table (likhna zaroori)
`# | line | shot size | camera kahan | kya hota hai | agle shot se jod`

### I.3 Film ke niyam
- Nayi jagah = pehle establishing shot, phir paas.
- Line of action: do log apni side nahi badalte (A baayein, B daayein), har angle mein.
- Koi kisi cheez ko dekhe to agla shot wahi cheez (eyeline). Uske baad uske chehre ka asar.
- Pehle wajah, phir reaction. Close-up sirf mod wale pal par.
- Shot sizes badlo: wide / medium / over-shoulder / insert / close. Lagataar do ek jaise nahi.
- Camera sirf wajah se hile. Sthir camera theek hai; jaan kirdaar ke kaam se.
- Ek shot mein ek hi baat. Kahani samajhne ke liye padhna na pade.
- Flashback alag rang se pehchana jaye.

### I.4 Kaam ka kram
Shot plan -> rough sketch (seedhi lines, bina caption) -> Sahil pass/fail -> tabhi final drawing -> stills -> voice/video.

### I.5 Ep 09 sketch se seekh
- Akela chehra mat dikhao; saath mein wo cheez ho jis par reaction hai (phone, parchi, paisa).
- Flashback sirf rang se nahi: frame border, alag samay ke nishaan (kam saamaan, udte calendar panne).
- Number, tick/cross ke dabbe scene ki jagah nahi le sakte; aadmi ko kaam karte dikhao.
- Ek hi din mein do ghatna ho to din/raat khidki se dikhao.

### I.6 Jagah ka naksha aur POV (31 Dec 2026)
- Shot se PEHLE jagah ka naksha: kaun andar, kaun bahar, counter/darwaza kahan. Grahak bahar, dukaandaar andar.
- Andar-bahar dikhana ho to counter side se dikhao (saamne se dono andar lagte hain).
- Har shot mein likho "kiski aankh se". Kisi ka POV = uske haath + jo wo dekh raha hai; agla shot ulta angle (uska chehra, cheez ki peeth).
- Frame 4 aur 21 jaise len-den / chai wale shots: final mein animation (haath, cheez ka safar) par alag se kaam.

## J. ACTING (1 Jan 2027) -- section I ke neeche
- Bolne wale close-up mein sirf muh + zoom kaafi nahi: haath/shareer ka ek beat ho (anticipation -> action -> hold -> settle).
- Beat voice ke shabd/pause pe. Tareeka: skills/gsap-acting/SKILL.md.
