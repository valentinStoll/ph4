#!/usr/bin/env bash
# pH4 photo workflow (round 11, block 66). Runs on Valentin's Mac only (sips).
#
#   npm run fotos        (or: tools/fotos.sh)
#
# Processes every photo in incoming/fotos/ whose edited version in
# src/assets/photos/ is missing or older. The file name is the target name on
# the site: incoming/fotos/valentin.HEIC -> src/assets/photos/valentin.jpg.
#   1. HEIC -> JPG with sips (intermediate file); a JPG is used as it is.
#   2. .venv/bin/python tools/photo_look.py <jpg> src/assets/photos/<name>.jpg
#      --width 1600 --strength 0.6
#   3. Prints what was processed.
# Never crops: crop the photo before putting it into incoming/fotos/.
# Works with spaces in file names (every path is quoted).

set -euo pipefail
shopt -s nullglob

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
INBOX="$ROOT/incoming/fotos"
OUTBOX="$ROOT/src/assets/photos"
WORK="$INBOX/.zwischen"
PYTHON="$ROOT/.venv/bin/python"
LOOK="$ROOT/tools/photo_look.py"

fail() {
  printf 'fotos: %s\n' "$1" >&2
  exit 1
}

[ -x "$PYTHON" ] || fail "$(printf '%s\n%s\n  %s' \
  ".venv is missing (Python with numpy and Pillow for tools/photo_look.py)." \
  "Create it once, in the project folder:" \
  "python3 -m venv .venv && .venv/bin/pip install numpy pillow")"
"$PYTHON" -c 'import numpy, PIL' 2>/dev/null || fail "$(printf '%s\n  %s' \
  ".venv exists, but numpy or Pillow is missing. Install them:" \
  ".venv/bin/pip install numpy pillow")"
command -v sips >/dev/null || fail "sips not found (this script runs on macOS only)."
[ -d "$INBOX" ] || fail "folder missing: incoming/fotos/"
mkdir -p "$OUTBOX" "$WORK"

# Prints the path to use: the file itself when it is upright, else an
# upright copy (EXIF rotation applied; no crop, no colour change).
UPRIGHT_PY='
import sys
from PIL import Image, ImageOps
source, target = sys.argv[1], sys.argv[2]
image = Image.open(source)
if image.getexif().get(0x0112, 1) == 1:
    print(source)
else:
    ImageOps.exif_transpose(image).convert("RGB").save(target, quality=95)
    print(target)
'

processed=()
skipped=()
ignored=()
failed=()

for source in "$INBOX"/*; do
  [ -f "$source" ] || continue
  file="$(basename "$source")"
  name="${file%.*}"
  extension="$(printf '%s' "${file##*.}" | tr '[:upper:]' '[:lower:]')"
  case "$extension" in
    heic | jpg | jpeg) ;;
    *)
      ignored+=("$file")
      continue
      ;;
  esac
  target="$OUTBOX/$name.jpg"
  if [ -e "$target" ] && [ ! "$source" -nt "$target" ]; then
    skipped+=("$file")
    continue
  fi

  # 1. HEIC -> JPG (intermediate file), JPG as it is.
  jpg="$source"
  if [ "$extension" = heic ]; then
    jpg="$WORK/$name.jpg"
    if ! sips -s format jpeg -s formatOptions best "$source" --out "$jpg" >/dev/null; then
      failed+=("$file (sips)")
      continue
    fi
  fi
  # photo_look.py ignores the EXIF rotation tag, so a portrait phone photo
  # would come out sideways: turn it upright first (rotation only).
  if ! upright="$("$PYTHON" -c "$UPRIGHT_PY" "$jpg" "$WORK/$name.upright.jpg")"; then
    failed+=("$file (rotation)")
    continue
  fi

  # 2. The pH4 look, 1600px wide, no crop.
  if "$PYTHON" "$LOOK" "$upright" "$target" --width 1600 --strength 0.6; then
    processed+=("$file -> src/assets/photos/$name.jpg")
  else
    failed+=("$file (photo_look.py)")
  fi
done

rm -rf "$WORK"

# 3. What happened.
print_list() {
  local title="$1"
  shift
  [ "$#" -gt 0 ] || return 0
  printf '%s\n' "$title"
  printf '  %s\n' "$@"
}
if [ "${#processed[@]}" -eq 0 ] && [ "${#failed[@]}" -eq 0 ]; then
  echo "Nothing to do: every photo in incoming/fotos/ is already processed."
fi
print_list "Processed:" ${processed[@]+"${processed[@]}"}
print_list "Up to date (skipped):" ${skipped[@]+"${skipped[@]}"}
print_list "Ignored (not HEIC/JPG):" ${ignored[@]+"${ignored[@]}"}
print_list "Failed:" ${failed[@]+"${failed[@]}"}
[ "${#failed[@]}" -eq 0 ]
