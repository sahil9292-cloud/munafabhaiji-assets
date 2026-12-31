#!/bin/sh
# earshot (MIT) makes SFX; Clipwing real-sfx places them. Installed outside the repo, pinned to the tested commits.
set -e
D=${1:-$HOME/sfx-tools}; mkdir -p "$D"
python3 -m venv "$D/venv"
"$D/venv/bin/pip" -q install "earshot @ git+https://github.com/Leonxlnx/earshot@613c867"
git clone -q https://github.com/Clipwing/skills "$D/clipwing" && git -C "$D/clipwing" checkout -q edbefcb
echo "earshot: $D/venv/bin/earshot   real-sfx: $D/clipwing/skills/real-sfx"
