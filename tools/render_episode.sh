#!/usr/bin/env bash
# Render one episode end to end from repo files. usage (repo root): bash tools/render_episode.sh 02
# optional env: FRAMES="0-59" (test render), BROWSER=/path/to/chrome-headless-shell, CONC=N, CRF=26
set -euo pipefail
EP="${1:?episode number like 02}"
ROOT="$PWD"; W="$ROOT/work"; S="$W/story"
rm -rf "$W"; mkdir -p "$W"
cp -r kit3d "$S"
cd "$S"
if [ -n "${NODE_MODULES_LINK:-}" ]; then ln -s "$NODE_MODULES_LINK" node_modules; else npm install --no-audit --no-fund 2>&1 | tail -2; fi
mkdir -p public/fonts out
F=node_modules/@fontsource
cp $F/inter/files/inter-latin-{600,700,800,900}-normal.woff2 $F/inter/files/inter-latin-ext-{600,700,800,900}-normal.woff2 $F/lora/files/lora-latin-{600,700}-normal.woff2 $F/lora/files/lora-latin-600-italic.woff2 public/fonts/
cd "$ROOT"
python3 "ep$EP/apply_kit_patch.py" "$S"
python3 "ep$EP/build_audio.py" "$S"
cp "ep$EP/caps_raw.json" "$S/src/caps.json"
cd "$S"
ARGS=(--gl=swangle --concurrency="${CONC:-$(nproc)}" --crf="${CRF:-26}" --codec=h264)
[ -n "${FRAMES:-}" ] && ARGS+=(--frames="$FRAMES")
[ -n "${BROWSER:-}" ] && ARGS+=(--browser-executable="$BROWSER")
npx remotion render src/index.ts StoryVideo out/ep.mp4 "${ARGS[@]}"
cd "$ROOT"; mkdir -p video
if [ -n "${FRAMES:-}" ]; then cp "$S/out/ep.mp4" "$W/test.mp4"; else cp "$S/out/ep.mp4" "video/ep$EP.mp4"; fi
ls -la video work/test.mp4 2>/dev/null || true
echo "render done: ep$EP"
