"""Write a static Shortlist preview to stdout. Save it next to docs/recruiting/index.html."""

import argparse
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SELECTOR = ROOT / "skills/not-slop-ui-builder/scripts/choose_direction.py"
PLAN = ROOT / "examples/shortlist-directions.json"
SOURCE = ROOT / "docs/recruiting/index.html"

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seed", type=int)
    args = parser.parse_args()
    command = [sys.executable, str(SELECTOR), str(PLAN)]
    if args.seed is not None:
        command.extend(["--seed", str(args.seed)])
    result = json.loads(subprocess.check_output(command, text=True))
    html = SOURCE.read_text(encoding="utf-8")
    if result["direction"] == "editorial-spread":
        if html.count("<body>") != 1:
            raise ValueError("Expected one body element in the source page")
        html = html.replace("<body>", '<body class="editorial-spread">', 1)
    elif result["direction"] != "workspace-split":
        raise ValueError("No implementation for " + result["direction"])
    print(f'Seed {result["seed"]}: {result["direction"]}', file=sys.stderr)
    sys.stdout.buffer.write(html.encode("utf-8"))

if __name__ == "__main__":
    main()
