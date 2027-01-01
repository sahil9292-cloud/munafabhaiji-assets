#!/usr/bin/env bash
# GSAP 3.15.1 ko tools/vendor/ mein laata hai (repo mein commit nahi karte). License: https://gsap.com/standard-license
set -e
D="$(cd "$(dirname "$0")" && pwd)/vendor"; T="$(mktemp -d)"; mkdir -p "$D"
(cd "$T" && npm pack gsap@3.15.1 --silent >/dev/null && tar xzf gsap-3.15.1.tgz)
cp "$T/package/dist/gsap.min.js" "$D/"; rm -rf "$T"
echo "OK: $D/gsap.min.js"
