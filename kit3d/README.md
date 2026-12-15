# kit3d: Remotion 3D toon kit (Ep 01 source)
Code only, no secrets. Needs: `npm install` then render with
`npx remotion render src/index.ts StoryVideo out/X.mp4 --gl=swangle --concurrency 2 --browser-executable="$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)"`
Files: t3d.tsx (Char), w3d.tsx (sets/props/textures/camera), shots3d.tsx + shots3d2.tsx (Ep 01 shots, copy the PATTERN), scenes.tsx (SCENES list), Video.tsx/chrome.tsx (8% bottom strip, logo, captions), data.ts (+caps.json, rms.json of Ep 01: replace per episode).
Put voice at public/voice.mp3 (mix with SFX already inside), logo at public/brand/logo.png.
