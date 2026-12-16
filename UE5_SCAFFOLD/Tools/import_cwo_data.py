#!/usr/bin/env python3
"""
CyberWorldOne — UE5 Data Importer & Pre-Import Validator
Copies canonical JSON databases, schemas, and localization tables into UE5_SCAFFOLD/Content/Data/.
Can be run standalone from shell OR inside Unreal Editor Python console.
"""
import pathlib, shutil, json, sys

REPO_ROOT = pathlib.Path(__file__).resolve().parents[2]
DEST = REPO_ROOT / "UE5_SCAFFOLD" / "Content" / "Data"
DEST.mkdir(parents=True, exist_ok=True)

SOURCES = [
    "03_Quests_And_Dialogues/quests_database.json",
    "03_Quests_And_Dialogues/quests_schema.json",
    "03_Quests_And_Dialogues/dialogues_database.json",
    "03_Quests_And_Dialogues/dialogues_continents_complete.json",
    "03_Quests_And_Dialogues/dialogues_schema.json",
    "04_NFT_Memory_Crystals/nft_crystal_schema.json",
    "04_NFT_Memory_Crystals/nft_samples.json",
    "05_Show_CWO_System/show_events_schema.json",
    "05_Show_CWO_System/show_simulation_samples.json",
    "07_Vertical_Slice/vertical_slice_backlog.json",
    "08_Asset_Prompts/asset_prompts.json",
    "08_Asset_Prompts/generated_images_manifest.json",
    "09_QA_And_Acceptance/test_cases.json",
    "10_Localization/glossary_ru_en.json",
    "10_Localization/string_table_sample.json",
    "11_Audio_VO_And_Music/vo_manifest.json",
]

for rel in SOURCES:
    src = REPO_ROOT / rel
    if not src.exists():
        print(f"MISSING: {src}", file=sys.stderr)
        sys.exit(1)
    # Sanity parse before copy
    json.loads(src.read_text(encoding="utf-8"))
    target = DEST / src.name
    shutil.copy2(src, target)
    print(f"COPIED: {rel} -> UE5_SCAFFOLD/Content/Data/{src.name}")

print(f"\nDONE: {len(SOURCES)} JSON files staged for Unreal Engine 5.")
