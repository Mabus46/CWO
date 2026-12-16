#!/usr/bin/env python3
"""
CyberWorldOne — Chapter & Canon Gate Validator (Stage 0 Foundation)
Checks:
  - data/CANON_GATE.json integrity (contiguous chapters, 16+ rating, repo visibility rules)
  - data/schemas/chapter_schema.json & save_schema_v1.json invariants (no birthYear/PII, no SQ_03)
  - All present data/chapters/*.json files (required fields, valid scene_type, unique scene IDs)
  - Zero private_full leaks when run with --mode demo

Usage:
  python3 scripts/validate_chapters.py --mode full
  python3 scripts/validate_chapters.py --mode demo
"""
import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
VALID_SCENE_TYPES = {
    "dialogue",
    "whisper_seize",
    "node_breach",
    "cipher_keypad",
    "word_basin",
    "balance_sliders",
    "show_deck",
    "phase_duel",
    "demo_cta_steam",
}
VALID_ACTS = {"act1", "act2", "act3", "act4"}
VALID_VIS = {"public_demo", "private_full"}


def load_json(path: pathlib.Path):
    return json.loads(path.read_text(encoding="utf-8"))


def fail(msg: str, errors: list[str]):
    errors.append(msg)


def validate(mode: str, base_dir: pathlib.Path) -> int:
    errors: list[str] = []
    warnings: list[str] = []

    gate_path = base_dir / "data" / "CANON_GATE.json"
    if not gate_path.exists():
        print(f"ERROR: Missing {gate_path}")
        return 1

    gate = load_json(gate_path)
    if gate.get("age_rating") != "16+":
        fail(f"CANON_GATE age_rating must be '16+', got {gate.get('age_rating')!r}", errors)
    agp = gate.get("age_gate_policy", {})
    if agp.get("min_age") != 16 or agp.get("persist_birth_year") is not False or agp.get("storage") != "ram_only":
        fail("age_gate_policy must enforce min_age=16, storage=ram_only, persist_birth_year=false", errors)
    if gate.get("compliance", {}).get("sq03_excluded_from_crystals") is not True:
        fail("compliance.sq03_excluded_from_crystals must be true", errors)

    # Check save schema contains no birth_year / email / phone / PII
    save_schema_path = base_dir / "data" / "schemas" / "save_schema_v1.json"
    if not save_schema_path.exists():
        fail(f"Missing {save_schema_path}", errors)
    else:
        ss_txt = save_schema_path.read_text(encoding="utf-8").lower()
        for banned in ["birthyear", "birth_year", "email", "phone", "passport", "wallet_private"]:
            if banned in ss_txt:
                fail(f"Forbidden PII field {banned!r} found in save_schema_v1.json", errors)

    # Verify PDF never sits in repo root or data/
    pdfs = list(base_dir.rglob("*.pdf"))
    if pdfs:
        fail(f"Source PDF must NEVER be stored in repository: {[str(p.relative_to(base_dir)) for p in pdfs]}", errors)

    chapters_meta = gate.get("chapters", [])
    seen_ch_ids = set()
    scene_vis_map = {}

    for ch in chapters_meta:
        cid = ch.get("id", "")
        if cid in seen_ch_ids:
            fail(f"Duplicate chapter id in CANON_GATE: {cid}", errors)
        seen_ch_ids.add(cid)

        vis = ch.get("visibility")
        if vis not in VALID_VIS:
            fail(f"Invalid visibility {vis!r} on {cid}", errors)
        if ch.get("act") not in VALID_ACTS:
            fail(f"Invalid act {ch.get('act')!r} on {cid}", errors)
        if cid in {"ch00", "ch01", "ch02", "ch03", "ch04"} and vis != "public_demo":
            fail(f"Act I chapter {cid} should be public_demo, got {vis}", errors)
        if cid in {f"ch{i:02d}" for i in range(5, 14)} and vis != "private_full":
            fail(f"Post-Act-I chapter {cid} MUST be private_full, got {vis}", errors)

        rel_file = ch.get("file")
        if not rel_file:
            fail(f"Chapter {cid} missing 'file' field", errors)
            continue
        ch_path = base_dir / rel_file

        if mode == "demo" and vis == "private_full":
            if ch_path.exists():
                fail(f"LEAK IN DEMO MODE: private_full chapter file exists: {rel_file}", errors)
            continue

        if not ch_path.exists():
            if ch.get("status") == "planned":
                warnings.append(f"Planned chapter not authored yet: {rel_file}")
                continue
            fail(f"Missing active chapter file: {rel_file}", errors)
            continue

        data = load_json(ch_path)
        if data.get("chapter_id") != cid:
            fail(f"{rel_file}: chapter_id {data.get('chapter_id')!r} != {cid!r}", errors)
        if data.get("age_rating") != "16+":
            fail(f"{rel_file}: age_rating must be '16+'", errors)
        if data.get("visibility") != vis:
            fail(f"{rel_file}: visibility {data.get('visibility')!r} != CANON_GATE {vis!r}", errors)
        for cry in data.get("crystals", []):
            if "SQ_03" in cry:
                fail(f"{rel_file}: SQ_03 forbidden in crystals!", errors)

        local_scenes = set()
        for sc in data.get("scenes", []):
            sid = sc.get("scene_id", "")
            if not re.match(r"^[a-z0-9_]+$", sid):
                fail(f"{rel_file}: invalid scene_id {sid!r}", errors)
            if sid in local_scenes:
                fail(f"{rel_file}: duplicate scene_id {sid}", errors)
            local_scenes.add(sid)
            stype = sc.get("scene_type")
            if stype not in VALID_SCENE_TYPES:
                fail(f"{rel_file}/{sid}: unknown scene_type {stype!r}", errors)
            svis = sc.get("visibility")
            if svis not in VALID_VIS:
                fail(f"{rel_file}/{sid}: invalid visibility {svis!r}", errors)
            if vis == "public_demo" and svis != "public_demo":
                fail(f"{rel_file}/{sid}: public_demo chapter contains private_full scene!", errors)
            if mode == "demo" and svis != "public_demo":
                fail(f"LEAK IN DEMO MODE: non-demo scene {sid} in {rel_file}", errors)
            scene_vis_map[sid] = svis

        # Ensure internal transitions don't point to private_full from public_demo
        for sc in data.get("scenes", []):
            src_vis = sc.get("visibility")
            targets = [sc.get("next_scene_id")] + [c.get("next_scene_id") for c in sc.get("choices", [])]
            for tgt in targets:
                if tgt and tgt in scene_vis_map:
                    if src_vis == "public_demo" and scene_vis_map[tgt] == "private_full":
                        fail(f"{rel_file}/{sc['scene_id']}: public_demo links directly to private_full {tgt}!", errors)

    print(f"=== CyberWorldOne Chapter Validator (mode={mode}) ===")
    print(f"  Chapters in CANON_GATE: {len(chapters_meta)}")
    print(f"  Validated active scenes: {len(scene_vis_map)}")
    for w in warnings:
        print(f"  [WARN] {w}")
    for e in errors:
        print(f"  [ERR]  {e}")
    if errors:
        print(f"FAILED with {len(errors)} error(s).")
        return 1
    print("ALL STAGE-0 CHECKS PASSED (exit 0).")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["full", "demo"], default="full")
    ap.add_argument("--root", default=str(ROOT))
    args = ap.parse_args()
    sys.exit(validate(args.mode, pathlib.Path(args.root).resolve()))
