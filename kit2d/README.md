> START WITH GUIDE.md (style, camera grammar, token-saving workflow, templates/).

# kit2d — MunafaBhaiJi 2D scene library

Flat-2D, one-point-perspective Indian-home/street look. Episode = one short scene JSON; no new drawing code.

## Run
    python3 render.py scenes/demo.json out.mp4            # full video (720x1280, 30fps, no audio)
    python3 render.py scenes/demo.json out.mp4 20 100     # only still frames 20, 100

## Scene script (scenes/*.json)
    {"fps":30,"shots":[
      {"type":"closeup","char":"munafa","room":"chai","dur":2.5,"prop":"kulhad","say":"subtitle text"},
      {"type":"wide_room","char":"maa","room":"living","dur":2.5,"say":"..."},
      {"type":"walk_street","char":"munafa","pal":"dusk","dur":3,"say":"..."}]}

## Library
- characters (PRESETS): munafa, maa, beta, dada, bachchi, dukaandar, chacha, dadi, seth, teacher, bhabhi, yuva, chhotu, delivery, boss. Override: "over":{...}
- rooms (ROOMS): living, kitchen, bedroom, chai, puja, gareeb, bachcha, dukaan, school, office, hall
- street sets ("set" in walk_street): default, bazaar, colony, food (+ "time": dusk|day|night)
- props: kulhad, phone
- street palettes: dusk, day, night
- shots (src/shots.js): closeup, wide_room, walk_street

## Add new
- Character: add entry in PRESETS (colors, hair, outfit).
- Room: add preset in ROOMS using item list (window, clock, frame, sofa, bed, rug, lamp...).
- Shot type: add function in shots.js and register in buildScene.

Sample scenes: scenes/demo.json, scenes/demo2.json (all new rooms/characters). Subtitle field is "text", set "talk":true for mouth movement, "prop":"kulhad|phone".
Plan/preflight notes: ../docs/PLAN_skill2_preflight_and_workflow.md

## Known to improve
subtitle/feet overlap at end of walk, hanging boards flat, hand shapes, wide_room character small, side-view walk, phone chat-screen insert.

## Multi-character (added)
- `crew` list in walk_street / wide_room: several characters, each `{char,x,z,talk,t0,t1,toff}`; drawn far->near.
- `gossip` shot (scenes/demo4_gossip.json): main character walks past while friends sit on a chai-stall bench and talk about him; `tshift` continues time across cuts, `zoom/fx/fy` for the closer cut.
- `seatedBody` (sitting pose), `chaiStall`, `benchSVG`.
