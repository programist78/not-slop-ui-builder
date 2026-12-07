"""Choose one complete, brief-compatible art direction before generating a site."""

import argparse
import hashlib
import json
from pathlib import Path
import secrets


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path, help="JSON with a brief_id and a directions object")
    parser.add_argument("--seed", type=int, help="Replay an unsigned 32-bit seed")
    args = parser.parse_args()
    seed = args.seed if args.seed is not None else secrets.randbits(32)
    if not 0 <= seed < 2**32:
        parser.error("--seed must be between 0 and 4294967295")
    try:
        plan = json.loads(args.plan.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, ValueError) as error:
        parser.error(str(error))
    if not isinstance(plan, dict) or not isinstance(plan.get("brief_id"), str) or not plan["brief_id"].strip():
        parser.error("provide a nonempty brief_id")
    directions = plan.get("directions")
    if not isinstance(directions, dict) or not directions:
        parser.error("provide a nonempty directions object")
    if any(not key.strip() or not isinstance(value, str) or not value.strip() for key, value in directions.items()):
        parser.error("each direction needs an identifier and a nonempty description")

    ids = sorted(directions)
    offset = int.from_bytes(hashlib.sha256(plan["brief_id"].encode()).digest()[:8], "big")
    chosen = ids[(offset + seed) % len(ids)]
    canonical = json.dumps(plan, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    result = {
        "algorithm": "brief-rotation-v1",
        "plan_sha256": hashlib.sha256(canonical.encode()).hexdigest(),
        "brief_id": plan["brief_id"],
        "seed": seed,
        "direction": chosen,
        "instruction": directions[chosen],
    }
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
