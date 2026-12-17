# Ep 02 "Pehla customer" - SFX sheet (planned with the script, A16.5)

Note: this is the PLAN. What was actually mixed (levels, exact times) is in mix/ep02/mix_ep02.py and mix/ep02/hits_and_timing.json.

Rule: sound only where the picture shows or implies it. Voice always on top. Levels follow Ep 01 v6 (mix/mix6.py): beds 0.38-0.55, action 0.9-1.8 (raw files are quiet), palette hits gain 0.35-0.5, short fades on every sound, ambience ducked about -6 dB under voice.
Times are filled from the aligned word times (align_whisper.py) after the voice exists. Rows = voice lines l01-l14 (ep02/voice/lNN.mp3).

## Library sounds reused (no new generation)
street_amb, crowd_murmur, men_laugh, scooter_pass, footsteps_dirt (not needed here), wind_soft (not needed)

## NEW sounds to generate (ElevenLabs sound effects v3, ~17 credits each, 8 sounds ~136 credits; needs the user's OK for the GitHub relay)
| file | length | prompt (one clear sound, name the space) |
|---|---|---|
| rest_empty_room.mp3 | 20 s | Quiet empty restaurant hall room tone, slow ceiling fan hum, very faint distant kitchen clink |
| rest_busy_amb.mp3 | 25 s | Moderately busy Indian restaurant ambience, soft murmuring diners, cutlery on plates, distant kitchen clatter |
| door_chime.mp3 | 3 s | Small shop door bell chime as a glass door opens, one customer entering |
| chair_pull.mp3 | 3 s | Wooden restaurant chair pulled out and a person sitting down, close-mic |
| cutlery_eat.mp3 | 6 s | Spoon and fork on a steel plate, one person eating a meal calmly, close-mic |
| tawa_sizzle.mp3 | 8 s | Kitchen tawa sizzling with food being stirred, distant restaurant kitchen |
| steel_glass_water.mp3 | 3 s | Water poured into a steel glass and placed on a table, close-mic |
| footsteps_tile.mp3 | 8 s | Several people walking in on a tiled restaurant floor, soft shoes, a child's quick steps |

## Scene by scene
| row | what the picture shows | sound | source | tier |
|---|---|---|---|---|
| l01 | Dinesh at the window seat, eating, evening light; hook | quiet restaurant bed under the voice, spoon on plate on "khana khata hai", coins on "paanch sau rupaye" | rest_empty_room (bed 0.40), cutlery_eat (1.2), palette coins (gain 0.45) | bed / action / hit |
| l02 | street, people laughing at him | street murmur, men laughing on "hanste the", pop on the mocking question | street_amb (0.38), men_laugh (1.1), palette pop (0.4) | bed / action / hit |
| l03 | Gupta ji's new restaurant from outside, then the empty hall | cut from street to the hollow room tone; one distant kitchen clink; fan hum | rest_empty_room (0.50), tawa_sizzle far (0.35) | bed |
| l04 | passers-by peek in, see empty chairs, walk on | footsteps passing on road, scooter passes once, room tone stays | street_amb (0.30), scooter_pass (1.0), rest_empty_room (0.40) | bed / action |
| l05 | Dinesh talks to Gupta ji at the counter | counter-top murmur only, very soft | rest_empty_room (0.40) | bed |
| l06 | Gupta ji laughs, Dinesh answers calmly | small laugh from Gupta ji is in the voice; add nothing loud; whoosh on the bet line "dekh lijiye" | palette whoosh (gain 0.35) | hit |
| l07 | 7 o'clock, Dinesh sits, orders, eats | door chime as he enters (before the line), chair pull on "baitha", water glass, spoon on plate | door_chime (1.4), chair_pull (1.5), steel_glass_water (1.3), cutlery_eat (1.2) | action |
| l08 | family walks in, two friends, a couple, hall fills | swell/riser ending ON "ek parivaar"; door chime x3 (one per group); footsteps tile; the bed crossfades from empty to busy | palette swell (0.35), door_chime (1.2), footsteps_tile (1.0), rest_empty_room fades out, rest_busy_amb fades in (0.45) | hit / action / bed |
| l09 | Gupta ji surprised, behind him a full hall | busy restaurant bed stays | rest_busy_amb (0.45), tawa_sizzle (0.4) | bed |
| l10 | Dinesh explains, smiling; wide of the full hall | bed lower under the explanation (-6 dB duck); soft bell on "bheed dekhte hain" | rest_busy_amb (0.38), palette bell pitch G5 gain 0.4 | bed / hit |
| l11 | other owners come to his table | small crowd murmur, one door chime | crowd_murmur (0.40), door_chime (1.0) | bed / action |
| l12 | 6 restaurants, a weekly list, he writes a note ("chai thandi thi") | quick page flick, coins feel on "chhah", short click | notes_count short (1.0), palette tick, coins (0.4) | action / hit |
| l13 | takeaway line over a still, wide shot of the two halls side by side (empty then full) | bed fades almost to silence; one bell on "pehla kadam" | palette bell pitch C6 gain 0.45 verb 0.4 len 2.0 | hit |
| l14 | logo end card | bell + sub on "MunafaBhaiJi" | palette bell+sub pitch G5 gain 0.4 len 1.5 | hit |

## Rules for the mix
- Do the mix in numpy like mix/mix6.py (copy it to mix/mix_ep02.py), using timing.json from the aligned voice.
- Check: loudness -14 LUFS TP -1.5, no SFX covers a word, the swell lands exactly on "ek parivaar", the bed switch empty -> busy happens on l08 and is clearly audible.
- Send the audio-only mix (.mp3) to the user for approval BEFORE the long render.
- Licence note (once): free-plan ElevenLabs SFX and Cartesia voice have no commercial licence; regenerate on paid plans before monetising.
