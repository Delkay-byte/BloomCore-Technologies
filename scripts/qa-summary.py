"""Summarise a shoot.mjs QA report: per-page heights, headings, overflow, errors."""
import json
import os
import pathlib
import sys

name = sys.argv[1] if len(sys.argv) > 1 else "qa3.json"
path = pathlib.Path(os.environ.get("TEMP", ".")) / name
raw = path.read_text(encoding="utf-8")
data = json.loads(raw[raw.index("{") :])

print(f"{'page':50s} {'width':>6} {'height':>7} {'h2':>3}  {'h1 size':>9}  flags")
print("-" * 100)
problems = 0
for page, widths in data["pages"].items():
    for width, qa in widths.items():
        flags = []
        if qa["horizontalOverflow"]:
            flags.append(f"OVERFLOW {qa['scrollWidth']}>{qa['viewport']}")
        if qa["brokenImages"]:
            flags.append(f"IMG {qa['brokenImages']}")
        if not qa["h1"]:
            flags.append("NO-H1")
        if not qa["fontsLoaded"]:
            flags.append("NO-FONTS")
        errs = [e for e in qa.get("consoleErrors", []) if "__nextjs_font" not in e]
        if errs:
            # the 404 page legitimately logs its own 404
            if not (page == "this-page-does-not-exist" and all("404" in e for e in errs)):
                flags.append(f"CONSOLE {errs[:1]}")
        if flags:
            problems += 1
        print(
            f"{page:50s} {width:>6} {qa['pageHeight']:>7} {qa['h2Count']:>3}  "
            f"{(qa['h1']['size'] if qa['h1'] else '-'):>9}  {' '.join(flags)}"
        )
print("\nrows with problems:", problems)
