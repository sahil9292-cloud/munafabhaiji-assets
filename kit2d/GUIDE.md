# kit2d GUIDE — idea + style + how to animate (read this first, saves tokens)
> Pehle MINDMAP.md dekho (ek page overview). Saare templates SAMPLE hain -- details har episode mein badhani hongi.

Goal: every MunafaBhaiJi episode = short shot list -> one scene JSON -> render. No new drawing code unless a NEW kind of scene is needed.

## 1. Look (never change)
Flat 2D vector, warm Indian homes/streets, one-point perspective, grain + deckled paper edge, dark rounded subtitle pill, slow push-ins, minimal animation (blink, breathe, mouth, small gestures). 720x1280, 30fps, no audio yet.
World scale: person 1.7 m, door 2.1 m, shopfront 3 m+. Shorts safe zone: key content y<896, subtitle y~840 (use `subY` ~230 when feet/props are there).

## 2. Camera grammar (the idea that makes scenes read well)
- Main views are FRONT views (our characters are best this way). Do NOT draw everything front: stall faces the road, people sit on the footpath, never a stall in the middle of the road.
- Show a "side" with 3/4 heads (`"over":{"turn":-1..1}`), NOT full profile (profile heads looked bad). Turn toward the person they look at (eyeline match). Shoulders turn automatically.
- Two groups linked by SHOT / REVERSE SHOT: group A (front) looks LEFT -> cut -> group B appears coming from the left. Keep movement direction the same across cuts (180 degree rule): main walks left->right in side/wide shots.
- Wide (where/who) -> medium (talker, gesture) -> closeup (face). Change view every 2-3 s. Passing figures in wide shots may be small full-profile (`sideChar`), never large.
- No dark "shadow" tint on characters (looked fake). Depth = size + background only.

## 3. Shot types (scene JSON, `shots` list)
| type | use | key fields |
|---|---|---|
| closeup | face/torso + room or street backdrop | char, place (room:xxx / street), prop (kulhad/phone), text, talk, over{turn} |
| wide_room | person(s) in a room | place, char or crew[], text |
| walk_street | person(s) walking toward camera | char or crew[], time(day/dusk/night), set(food/bazaar/colony), text |
| gossip | friends seated at chai stall (front) | friends[], pan, noWalker |
| sb_wide | camera on the road facing sidewalk: stall + seated friends (front) + main passing (small profile) | friends[], wx (main x), stallX, benchX, zoom/fx/fy, noExtras |
| sb_main | camera looking down the street: main walks to camera, seated friends on left sidewalk (3/4) | wz, glance, friends[], subY |
| shadow, side_street | experimental, avoid |
Common: dur, text, subY, tshift (continue time across cuts), zoom/fx/fy (push-in), crew[] [{char,x,z,talk,t0,t1,toff,over}], friends[] [{char,over{turn},talk,t0,t1,toff,hold(kulhad),gest}].

## 4. Library
Characters (15): munafa maa beta dada bachchi dukaandar chacha dadi seth teacher bhabhi yuva chhotu delivery boss. Override any field via "over".
Rooms (11): living kitchen bedroom chai puja gareeb bachcha dukaan school office hall.
Streets: sets default/bazaar/colony/food x time day/dusk/night. Props: kulhad, phone (held in hand, hand always visible).
Poses: stand, walk, sit(seatedBody), hold cup, gesture, 3/4 head turn.

## 5. Token-saving workflow per episode
1. Read ONLY: this GUIDE + the matching template in `templates/`.
2. Write the shot list as bullets (who, where, what is said, which view) — use the social-media plugin skill `scripting-and-storyboarding` idea: two columns Audio | Visual.
3. Copy a template JSON, edit chars/places/text (no code).
4. Render 4-6 still frames first: `python3 render.py scenes/ep.json out.mp4 15 45 75` and look at them.
5. Full render only after stills are OK; never publish unchecked video (frames + subtitle spelling).
6. If a scene needs something new: add ONE function (new item in rooms.js ROOMS, PRESETS in characters.js, or shot in shots.js), add it to this GUIDE, push.

## 6. Templates (copy + edit)
- T1_gossip_at_chai_stall: friends gossip at chai stall while main walks to work (reverse-shot pattern).
- T2_group_walk_and_chai_talk: 3 friends walk to camera, then chai talk with speaker closeups.
- T3_rooms_and_people_tour: every room + character preset in one file (pick from here).
- T4_home_street_basic: home closeups + wide room + street walk.

## 7. Known weak points (improve when needed)
Hands are simple; held kulhad small; full profile characters weak; wide-room person small; no bank/hotel/station/hospital/village rooms yet; no phone chat-screen shot; side walk only as small passing figure.
## 8. Next templates to add when a story needs them
bank, hotel/restaurant, hospital/clinic, railway station/bus stop, village/field, mandir, police station, vehicle interior, phone chat screen, table (eating/meeting).

## NEW PLACES (places.js) -- data-only, no new code per episode
Rooms: `room:bank hotel hospital station mandir police court car village` (+ earlier living kitchen bedroom chai puja gareeb bachcha dukaan school office hall).
- Use as `{"type":"wide_room","place":"room:bank","crew":[{char,x,z,talk,sit}]}`. `sit:true` = seated (needs a `table`/`bench` item in front layer, hotel already has one).
- Item types added (ITEMX): sign table chair bench bars counterwin tokenboard cot door train tree hut well. New room = one ROOMS entry using these.
- Outdoor presets (`village`, `car`) use `outdoor(t)` + optional `outdoorFront(t)` instead of walls.
- Phone chat shot: `{"type":"phone_chat","dur":4,"who":"Maa","bg":"room:bedroom","msgs":[{"from":"in|out","text":"..","at":sec}]}` (bubbles pop in at `at`).
- Sample: templates/T5_places_tour_bank_hotel_hospital_etc.json (one shot per place).
Known rough spots: tokenboard partly hidden at left, car driver seat is simple, village has few props -- polish when an episode needs it.
