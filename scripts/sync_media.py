#!/usr/bin/env python3
"""
Copy the single canonical media set from web/assets/ into
GODOT4_SCAFFOLD/assets/ and 11_Audio_VO_And_Music/ so the
repository stays compact on GitHub with zero duplicated blobs.
"""
import pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC_IMG = ROOT / "web" / "assets" / "images"
SRC_VO = ROOT / "web" / "assets" / "vo_ru"
SRC_MUS = ROOT / "web" / "assets" / "music"

TARGETS = [
    (SRC_IMG, ROOT / "GODOT4_SCAFFOLD" / "assets" / "images"),
    (SRC_VO,  ROOT / "GODOT4_SCAFFOLD" / "assets" / "vo_ru"),
    (SRC_MUS, ROOT / "GODOT4_SCAFFOLD" / "assets" / "music"),
    (SRC_VO,  ROOT / "11_Audio_VO_And_Music" / "vo_ru"),
    (SRC_MUS, ROOT / "11_Audio_VO_And_Music" / "music"),
]

for src, dst in TARGETS:
    if not src.exists():
        raise SystemExit(f"Missing source directory: {src}")
    dst.mkdir(parents=True, exist_ok=True)
    count = 0
    for f in src.iterdir():
        if f.is_file():
            shutil.copy2(f, dst / f.name)
            count += 1
    print(f"Synced {count:2d} files -> {dst.relative_to(ROOT)}")
print("DONE.")
