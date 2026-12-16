#!/usr/bin/env python3
"""
CyberWorldOne — Locale Parity & Chapter Reference Validator
Supports validating one or more chapter/locale packs.
Ensures every title_key, summary_key, content_note_key, scene body/choice text_key
exists with non-empty values in BOTH RU and EN locale files.
Also flags forbidden tokens (SQ_03, rarible.com, birthYear, 18+).
"""
import argparse
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
DEFAULT_PACKS = [
    (["data/chapters/ch01.json", "data/chapters/ch02.json"], "data/locale/strings_ru_ch01_ch02.json", "data/locale/strings_en_ch01_ch02.json"),
    (["data/chapters/ch03.json", "data/chapters/ch04.json"], "data/locale/strings_ru_ch03_ch04.json", "data/locale/strings_en_ch03_ch04.json"),
]


def check_pack(chapters: list[str], ru_file: str, en_file: str, root: pathlib.Path) -> int:
    ru = json.loads((root / ru_file).read_text(encoding="utf-8"))
    en = json.loads((root / en_file).read_text(encoding="utf-8"))
    errors = []

    ru_keys, en_keys = set(ru.keys()), set(en.keys())
    if ru_keys != en_keys:
        if ru_keys - en_keys:
            errors.append(f"Missing in EN: {sorted(ru_keys - en_keys)}")
        if en_keys - ru_keys:
            errors.append(f"Missing in RU: {sorted(en_keys - ru_keys)}")

    for k in sorted(ru_keys & en_keys):
        if not str(ru[k]).strip() or not str(en[k]).strip():
            errors.append(f"Empty translation value for key: {k}")
        combined = f"{ru[k]} {en[k]}".lower()
        for bad in ["sq_03", "rarible.com", "birthyear", "18+"]:
            if bad in combined:
                errors.append(f"Forbidden token {bad!r} in locale key {k}")

    required_keys = set()
    for rel in chapters:
        ch = json.loads((root / rel).read_text(encoding="utf-8"))
        for fld in ("title_key", "summary_key"):
            if ch.get(fld):
                required_keys.add(ch[fld])
        for sc in ch.get("scenes", []):
            required_keys.add(sc["title_key"])
            if sc.get("content_note_key"):
                required_keys.add(sc["content_note_key"])
            body_key = sc["title_key"].replace(".title", ".body")
            required_keys.add(body_key)
            for c in sc.get("choices", []):
                required_keys.add(c["text_key"])

    missing_ru = sorted(k for k in required_keys if k not in ru)
    missing_en = sorted(k for k in required_keys if k not in en)
    if missing_ru:
        errors.append(f"Chapter keys missing in RU: {missing_ru}")
    if missing_en:
        errors.append(f"Chapter keys missing in EN: {missing_en}")

    print(f"=== Locale Parity Validator ({ru_file} <-> {en_file}) ===")
    print(f"  RU keys: {len(ru)} | EN keys: {len(en)} | Required chapter keys: {len(required_keys)}")
    for e in errors:
        print(f"  [ERR] {e}")
    if errors:
        return 1
    print("LOCALE PARITY OK (exit 0).")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(ROOT))
    args = ap.parse_args()
    root = pathlib.Path(args.root).resolve()

    checked = 0
    for chapters, ru_file, en_file in DEFAULT_PACKS:
        if all((root / p).exists() for p in [*chapters, ru_file, en_file]):
            rc = check_pack(chapters, ru_file, en_file, root)
            if rc != 0:
                return rc
            checked += 1
    if checked == 0:
        print("No locale packs found to validate.")
        return 1
    print(f"ALL {checked} LOCALE PACK(S) PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
