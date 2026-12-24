# Ep 05 "Mama ka ulta dabba" -- final script (updated Dec 24 2026) + premium 2D look

## Idea (locked by Sahil)
Title: **Mama ka ulta dabba**
Logline: Sale gir rahi hai. Mama 40 ghar mein ek-ek khaali dabba bhejte hain. Agli subah 32 dabbe ulte milte hain. Raaz: deewar par 300 ghar ka chalk hisaab.
Law: **Purana graahak hi asli asset hai. Order dena aasaan, lautna pakka (ulta dabba = low-effort signal).**
No mall manager scene, no copy -- the **chalk deewar** is the notebook now.

## Characters
- Mama ji (60s, kirana shop, white kurta, specs, sad + smiling/laughing moods)
- Padosi aunty (saree, bun, bindi, jhumka)
- Mall shoppers (cold silhouettes), delivery bag (doodh / atta 5 kg)

## Rows (12)
1. HOOK: sale girti hai, 40 ghar mein ek-ek khaali dabba | dukaan + dabbe shot
2. Flashback: 3,000 logon wala mall khula, padosi bole dukaan band | mall vs chhoti dukaan
3. Mama chup, deewar par 300 ghar ke chalk nishaan, kiska atta kab khatam | chalk wall + Mama
4. 40 ghar khaali dabba + chitthi: "Kuch khatam ho, to dabba darwaze par ulta rakh dena." | parchi insert
5. Mall mein sab kuch, par koi nahi puchhta "Beta, atta khatam to nahi?" | mall aisle
6. Agli subah 32 dabbe ulte mile | dawn lane, houses + ulte dabbe
7. Kya chahiye puchhna bhi nahi pada, deewar ne bata diya | morning chalk wall, 32 ticked + circled
8. 3 mahine baad sale double, wahi padosi "ek dabba humein bhi do!" | SALE x2 + aunty + Mama
9. Mama ji hanse: "Mall ko pata hai tum kya khareedte ho..." | Mama laugh closeup
10. Graahak ke liye order dena jitna aasaan, uska lautna utna pakka | doorstep ulta dabba + delivery bag
11. Is hafte 5 purane graahakon ko message, comment mein batao | phone chat + 5 houses
12. Sign-off + end card | premium end card

## Visual system (premium 2D, "painted paper cinema")
- Files: `kit2d/src/mb05p.js` (helpers + shot 1 p5_dukaan + shot 4 p5_mall), `kit2d/src/mb05q.js` (all other shots), runner `kit2d/runner_mb05p.html`, scene builder `ep05b/build_full.py` -> `ep05b/premium_full.json`, renderer `ep05b/render_p.py`.
- No cartoon outlines, warm/cool light, grain, vignette, parallax, dust/steam/mist.
- **Platform safe area**: canvas 720x1280, content composed in x 0..612, y 150..1030. The runner paints the rest plain black (top 150 = status/header, right 108 = Reels/Shorts icon column, bottom 250 = caption/username/nav). No border frame. Credits (logo pill + EP badge + caption pill) shifted +34px down into the safe area.
- Captions: `ep05/caps_raw.json` (37 pills), timing from `build_full.py` (78.43 s, 13 shots, 30 fps, 2353 frames).

## Next steps
- Voice: silent video approved first; `ep05/voice.txt` is updated to the new script (Hindi) for TTS later.
- Push new files only after Sahil says yes.
