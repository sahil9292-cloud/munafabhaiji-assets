# kit2d MIND MAP (1 page: kya kahan hai, kaise use karna hai)
> Poora tested pipeline: PIPELINE_2D_GUIDE.md (voice -> sfx -> render -> mix -> repo).

```mermaid
mindmap
  root((kit2d<br/>MunafaBhaiJi))
    Style
      flat 2D vector, warm Indian look
      one-point perspective, grain, paper edge
      slow push-in, minimal animation
      NO: full side profile, dark shadow tint, front-view everywhere
    Episode workflow (token save)
      1 story -> shot list
      2 scene JSON likho (sirf data)
      3 PNG stills render, Sahil check
      4 OK -> MP4 render
      5 publish (4 PM / Zapier)
    Shot types
      closeup (zoom, prop in hand)
      walk_street (crew 1-4 log)
      wide_room (crew, sit:true)
      gossip / sb_wide / sb_main (chai reverse-shot)
      phone_chat (WhatsApp style)
    Library src/
      core.js  helpers, palette, subtitle
      characters.js  15 presets, 3/4 head turn
      street.js  bazaar / colony / food, chai stall
      rooms.js  living kitchen bedroom chai puja gareeb bachcha dukaan school office hall
      places.js  bank hotel hospital station mandir police court car village
      side.js  small side figures only
      shots.js  shot types + dispatcher
    Templates/
      T1 chai gossip reverse-shot
      T2 group walk + chai talk
      T3 rooms and people tour
      T4 home + street basic
      T5 places tour (bank..village, phone chat)
    To improve later
      haath / kulhad visibility
      wide-room character size
      bank token board, car driver, village props
      Skill 2 preflight
```

## IMPORTANT: ye sab SAMPLE templates hain
- Ye base/sample hain, final detail nahi. Har episode ke hisaab se details (props, rang, extra items, character poses) badhani padegi.
- Naya detail = ROOMS / ITEMX mein data add karna, poora code dobara nahi likhna. Isi se token bachte hain.
- Naya place chahiye: `ROOMS` entry + zaroorat ho to `ITEMX` item. Naya character: `PRESETS` entry.
- Hamesha pehle PNG still, phir video.
