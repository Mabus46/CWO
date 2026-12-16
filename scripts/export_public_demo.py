#!/usr/bin/env python3
"""
CyberWorldOne — Export Public Act I Demo (Mabus46/cyberworldone -> Mabus46/CWO)
Copies ONLY public_demo chapters, locale packs, schemas, scripts, manifests, and built web/.
Strictly refuses to copy *.pdf, private_full chapters (ch05..ch13), raw PNGs, zip archives, uploads/.
"""
import argparse
import json
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
ALWAYS_COPY_FILES = [
    "data/CANON_GATE.json",
    "data/schemas/chapter_schema.json",
    "data/schemas/save_schema_v1.json",
    "data/manifests/crystals_catalog.json",
    "data/manifests/act1_ch01_ch02_new_assets.json",
    "data/manifests/act1_ch03_ch04_new_assets.json",
    "data/locale/strings_ru_ch01_ch02.json",
    "data/locale/strings_en_ch01_ch02.json",
    "data/locale/strings_ru_ch03_ch04.json",
    "data/locale/strings_en_ch03_ch04.json",
    "scripts/validate_chapters.py",
    "scripts/validate_locale_parity.py",
    "scripts/build_act1_bundle.py",
    "bible/MASTER_ARCHITECTURE.md",
    "bible/chapters/ch01_blueprint.md",
    "bible/chapters/ch02_blueprint.md",
    "bible/chapters/ch03_blueprint.md",
    "bible/chapters/ch04_blueprint.md",
]
ALWAYS_COPY_DIRS = ["web"]
FORBIDDEN_SUFFIXES = {".pdf", ".zip"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(ROOT))
    ap.add_argument("--out", required=True)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    src_root = pathlib.Path(args.root).resolve()
    out_root = pathlib.Path(args.out).resolve()
    gate = json.loads((src_root / "data" / "CANON_GATE.json").read_text(encoding="utf-8"))

    to_copy = [rel for rel in ALWAYS_COPY_FILES if (src_root / rel).exists()]
    skipped_private = []
    for ch in gate.get("chapters", []):
        rel = ch.get("file", "")
        if ch.get("visibility") == "public_demo":
            if (src_root / rel).exists():
                to_copy.append(rel)
        else:
            skipped_private.append(ch["id"])

    for d in ALWAYS_COPY_DIRS:
        dp = src_root / d
        if dp.exists():
            for fp in sorted(dp.rglob("*")):
                if fp.is_file() and "__pycache__" not in fp.parts:
                    rel = str(fp.relative_to(src_root))
                    if fp.suffix.lower() not in FORBIDDEN_SUFFIXES:
                        to_copy.append(rel)

    for rel in to_copy:
        if pathlib.Path(rel).suffix.lower() in FORBIDDEN_SUFFIXES or rel.startswith("uploads"):
            print(f"ABORT: forbidden path {rel}")
            return 1

    print(f"=== Export Public Demo (dry_run={args.dry_run}) ===")
    print(f"  Total public_demo files: {len(to_copy)}")
    print(f"  Excluded private_full chapters ({len(skipped_private)}): {skipped_private}")
    if args.dry_run:
        return 0

    if out_root.exists():
        shutil.rmtree(out_root)
    for rel in to_copy:
        dst = out_root / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src_root / rel, dst)
    print(f"DONE: exported {len(to_copy)} file(s) to {out_root}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
