#!/usr/bin/env bash
# Rebuilds src/fonts/inter.ts: Inter (OFL) as MSDF atlases for uikit, with Latin-1, Latin
# Extended-A and common punctuation (uikit's bundled Inter has 104 glyphs: no é, ã, €, ’, –, ·).
# Needs: python3, network for pip/npm once. Works in ./.scratch (gitignored).
#   INTER_TTF=/path/to/InterVariable.ttf scripts/build-font.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${INTER_TTF:?set INTER_TTF to InterVariable.ttf from https://github.com/rsms/inter}"
W=.scratch/fontgen
mkdir -p "$W" src/fonts
[ -d "$W/venv" ] || python3 -m venv "$W/venv"
"$W/venv/bin/pip" install -q fonttools pillow
[ -x "$W/node_modules/.bin/msdf-bmfont" ] || (cd "$W" && npm init -y >/dev/null && npm i -s msdf-bmfont-xml@2.8.0)
"$W/venv/bin/python" scripts/font-charset.py "$SRC" "$W/charset.txt"
for w in medium:500 semi-bold:600 bold:700; do
  n=${w%%:*}; v=${w##*:}
  "$W/venv/bin/fonttools" varLib.instancer "$SRC" wght=$v opsz=14 -o "$W/inter-$n.ttf" -q
  (cd "$W" && ./node_modules/.bin/msdf-bmfont -f json -s 40 -r 4 -p 2 -m 1024,1024 --smart-size --pot -i charset.txt -o inter-$n inter-$n.ttf >/dev/null)
done
"$W/venv/bin/python" scripts/font-module.py "$W" src/fonts/inter.ts
