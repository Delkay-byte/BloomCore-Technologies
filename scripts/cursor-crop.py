"""Crop the Cursor Aura evidence shots at the recorded pointer position.

Reads `cursor-qa.json` written by `scripts/cursor-shots.mjs` and cuts a
620×460 crop centred on the exact mouse coordinates out of each full-viewport
capture in `cursor/_raw/`. Running the crop from the saved viewport image keeps
the fixed cursor layers composited exactly where they were at capture time.

    python scripts/cursor-crop.py docs/report-assets/forest-signal-final/cursor
"""
import json
import sys
import os
from PIL import Image

out = sys.argv[1] if len(sys.argv) > 1 else "docs/report-assets/forest-signal-final/cursor"
W, H = 620, 460

with open(os.path.join(out, "cursor-qa.json"), encoding="utf8") as fh:
    report = json.load(fh)

for entry in report:
    raw = os.path.join(out, "_raw", entry["file"])
    if not os.path.exists(raw):
        print("missing", raw)
        continue
    im = Image.open(raw)
    vw, vh = im.size
    x, y = entry["point"]["x"], entry["point"]["y"]
    left = max(0, min(vw - W, round(x - W / 2)))
    top = max(0, min(vh - H, round(y - H / 2)))
    crop = im.crop((left, top, left + W, top + H))
    crop.save(os.path.join(out, entry["file"]))
    print(f"{entry['file']:34s} pointer=({x:.0f},{y:.0f}) crop=({left},{top}) {crop.size}")