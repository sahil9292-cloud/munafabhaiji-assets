# MunafaBhaiJi — Plan notes (Skill 2 preflight + workflow)
Saved from our discussion. Skill 1 (`cartoon-story-video`) is NOT to be touched by Skill 2.

## 1. Skill 2 = Preflight / Setup-check (separate skill, not built yet)
Goal: check everything ONCE at the start, ask the user for everything in one go, then run fully automatic. No "resume" / "next bolo" needed.
Checks at start:
- Connectors/tools present: YouTube, Zapier, ElevenLabs, GitHub repo access (`add_repo`), memory.
- Tokens/permissions valid (YouTube upload scope, Zapier actions, Instagram Professional account).
- Repo `sahil9292-cloud/munafabhaiji-assets` reachable + push works (git pull --rebase before push).
- Render tools: ffmpeg, Chrome/Playwright (kit2d), fonts.
- Episode inputs ready: story/book law, script, title, description, tags.
Output: one single message with "yeh yeh chahiye" list. After user answers -> no more questions.
Do NOT check machine power (user said ignore).

## 2. Publish rule (4 PM target)
Order of attempts:
- A) YouTube upload with `publishAt` (scheduled public) at 4 PM.
- B) If A fails: Zapier delay/schedule to publish at 4 PM.
- C) Else: publish public directly.
Never publish an unchecked video (check frames + audio first). Episodes go public directly (no private/unlisted step).

## 3. Hard rules for Claude in this workflow
- Do not stop mid-task unless it truly needs the user. If it must stop: say clearly WHY it stopped and HOW to resume (exact words).
- Save tokens: ask all questions together at the start; use the template library, not new drawing code.
- Instructions the user states -> write to memory.
- Do not put Skill 2 into memory in a way that causes mistakes (user wording: skill ko memory pr nahi daalte).

## 4. Skill 1 mind map (short, carried into Skill 2)
story/book law -> script (Hinglish) -> scenes list (shot types) -> kit2d scene JSON -> render -> frame check -> audio (later) -> upload/schedule -> memory/log.

## 5. Animation decisions
- Style target: flat 2D vector, warm Indian-home backgrounds, subtitle dark rounded pill, deckled paper edge, grain, slow push-ins, minimal animation (blink, breathe, mouth).
- References are style samples only; stories also have outdoor/walking scenes.
- Real world scale (person 1.7 m, door 2.1 m, shops 3 m+), one-point perspective.
- Shorts safe zone: keep key content y<896; subtitle ~y840.
- 9:16, 720x1280, 30 fps. No audio for now.
- Approved look: perspective street demo (walk toward camera).

## 6. Known weak points (to improve)
subtitle/feet overlap at walk end, hanging boards flat, hands/fingers, face detail, wide-room character small, side-view walk, phone chat-screen insert shot, more props (what a character holds must be clearly visible).

## 7. Real-work details to watch
- Each episode: write scene JSON (see kit2d/README.md), render stills first (few frames), then full render.
- Check: character scale vs room, subtitle not hiding face/hand/prop, prop clearly visible, text spelling.
- Repo hygiene: commit kit changes, episode JSON in `episodes/`.
