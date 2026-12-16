#!/usr/bin/env python3
"""
Rebuild web/data_bundle.js (and mirror JSON fallbacks into web/data/)
from the canonical Single Source of Truth JSON databases.

Usage:
  python3 scripts/build_data_bundle.py          # regenerate files
  python3 scripts/build_data_bundle.py --check  # exit 1 if out of sync (for CI)
"""
import argparse, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
D1 = ROOT / "03_Quests_And_Dialogues" / "dialogues_database.json"
D2 = ROOT / "03_Quests_And_Dialogues" / "dialogues_continents_complete.json"
NFTS = ROOT / "04_NFT_Memory_Crystals" / "nft_samples.json"
OUT_JS = ROOT / "web" / "data_bundle.js"
OUT_DATA = ROOT / "web" / "data"


def render_bundle() -> str:
    d1 = json.loads(D1.read_text(encoding="utf-8"))
    d2 = json.loads(D2.read_text(encoding="utf-8"))
    nfts = json.loads(NFTS.read_text(encoding="utf-8"))
    bundle = {"dialogues": d1["dialogues"] + d2["dialogues"], "nfts": nfts}
    return "window.CWO_DATA_BUNDLE = " + json.dumps(bundle, ensure_ascii=False) + ";\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="Verify web/data_bundle.js and web/data/* match canonical JSONs")
    args = ap.parse_args()

    expected_js = render_bundle()
    if args.check:
        ok = True
        if not OUT_JS.exists() or OUT_JS.read_text(encoding="utf-8") != expected_js:
            print("OUT OF SYNC: web/data_bundle.js", file=sys.stderr)
            ok = False
        for src in (D1, D2, NFTS):
            dst = OUT_DATA / src.name
            if not dst.exists() or dst.read_bytes() != src.read_bytes():
                print(f"OUT OF SYNC: web/data/{src.name}", file=sys.stderr)
                ok = False
        if not ok:
            raise SystemExit(1)
        print("OK: web/data_bundle.js and web/data/*.json match canonical JSONs.")
        return

    OUT_JS.write_text(expected_js, encoding="utf-8")
    OUT_DATA.mkdir(parents=True, exist_ok=True)
    for src in (D1, D2, NFTS):
        (OUT_DATA / src.name).write_bytes(src.read_bytes())
    print(f"Rebuilt {OUT_JS.relative_to(ROOT)} ({OUT_JS.stat().st_size} B) and mirrored 3 JSONs into web/data/.")


if __name__ == "__main__":
    main()
