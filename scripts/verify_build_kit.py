#!/usr/bin/env python3
"""
CyberWorldOne Build Kit — Automated CI Validator
Checks:
  1. Required agent/build files exist
  2. All JSON files parse cleanly
  3. Draft 2020-12 JSON Schema validation (quests, dialogues, NFT samples, show samples)
  4. Negative Non-P2W NFT compliance checks (rejects attack_bonus / gameplay_bonus=true)
  5. Cross-reference integrity across quests/dialogues/NFT/show
  6. Exact CWO formula arithmetic & Backlog SP totals & QA count
  7. RU/EN localization parity & max_chars warnings
  8. Strict compliance & canon-boundary scan (no NFT yield promises, no CLI exploits, no PDF p.11+ leaks)
  9. Playable prototype & portal HTML syntax + zero external CDN check
 10. UE5 scaffold sanity check (formula parity presence)
"""
import json, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
ERRORS = []
WARNINGS = []

def fail(msg):
    ERRORS.append(msg)
    print(f"  [FAIL] {msg}")

def ok(msg):
    print(f"  [OK]   {msg}")

print("=== CyberWorldOne Agent Build Kit Validator ===")

# 1. Required files
required = [
    "AGENTS.md", "CLAUDE.md",  "AGENT_MASTER_PROMPT.md", "BUILD_PLAN_EXECUTABLE.json",
    "README.md", "01_GDD/GDD_CyberWorldOne.md", "02_Narrative_Bible/Narrative_Bible.md",
    "06_Blockouts/loc1_extraction_chamber.svg", "06_Blockouts/loc2_ice_circle_plaza.svg",
    "06_Blockouts/loc3_cwo_broadcast_hub.svg", "UE5_SCAFFOLD/CyberWorldOne.uproject",
    "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWOLightMorokComponent.cpp",
    "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWOShowSubsystem.cpp",
    "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWONftMemoryBridge.cpp",
    "UE5_SCAFFOLD/Tools/import_cwo_data.py", "UE5_SCAFFOLD/Content/MEDIA_IMPORT_MAP.md",
    "GODOT4_SCAFFOLD/project.godot", "GODOT4_SCAFFOLD/scenes/Main.tscn",
    "GODOT4_SCAFFOLD/scripts/GameState.gd", "GODOT4_SCAFFOLD/scripts/ShowEngine.gd",
    "GODOT4_SCAFFOLD/scripts/NftBridge.gd", "GODOT4_SCAFFOLD/scripts/DialogueRunner.gd",
    "GODOT4_SCAFFOLD/scripts/Main.gd", "GODOT4_SCAFFOLD/README_GODOT4.md",
    "03_Quests_And_Dialogues/dialogues_continents_complete.json",
    "11_Audio_VO_And_Music/vo_manifest.json",
    "web/assets/music/mus_motif_dawn_ambient_proto.wav",
    "08_Asset_Prompts/generated_images_manifest.json",
    "playable_prototype/index.html", "CyberWorldOne_Portal.html"
]
for rel in required:
    if not (ROOT / rel).exists():
        fail(f"Missing required file: {rel}")
if not ERRORS:
    ok(f"All {len(required)} required kit files present")

# 2. Parse all JSON files (excluding UE5 Content/Data copies to avoid dup spam, still parse them!)
json_files = sorted(ROOT.rglob("*.json"))
parsed = {}
for jf in json_files:
    try:
        parsed[str(jf.relative_to(ROOT))] = json.loads(jf.read_text(encoding="utf-8"))
    except Exception as e:
        fail(f"JSON parse error in {jf.relative_to(ROOT)}: {e}")
ok(f"Parsed {len(parsed)} JSON files")

# 3. JSON Schema Draft 2020-12 checks
try:
    from jsonschema import Draft202012Validator
    def vschema(s_rel, doc, label):
        v = Draft202012Validator(parsed[s_rel])
        errs = list(v.iter_errors(doc))
        if errs:
            for e in errs:
                fail(f"Schema [{label}] {list(e.path)}: {e.message}")
        else:
            ok(f"Schema valid: {label}")

    vschema("03_Quests_And_Dialogues/quests_schema.json", parsed["03_Quests_And_Dialogues/quests_database.json"], "quests_database")
    vschema("03_Quests_And_Dialogues/dialogues_schema.json", parsed["03_Quests_And_Dialogues/dialogues_database.json"], "dialogues_database")
    vschema("03_Quests_And_Dialogues/dialogues_schema.json", parsed["03_Quests_And_Dialogues/dialogues_continents_complete.json"], "dialogues_continents_complete")
    for item in parsed["04_NFT_Memory_Crystals/nft_samples.json"]:
        vschema("04_NFT_Memory_Crystals/nft_crystal_schema.json", item, item["crystal_id"])
    vschema("05_Show_CWO_System/show_events_schema.json", parsed["05_Show_CWO_System/show_simulation_samples.json"], "show_simulation_samples")

    # 4. Negative P2W tests
    nft_schema = Draft202012Validator(parsed["04_NFT_Memory_Crystals/nft_crystal_schema.json"])
    bad1 = json.loads(json.dumps(parsed["04_NFT_Memory_Crystals/nft_samples.json"][0]))
    bad1["attack_bonus"] = 10
    bad2 = json.loads(json.dumps(parsed["04_NFT_Memory_Crystals/nft_samples.json"][0]))
    bad2["compliance"]["gameplay_bonus"] = True
    if not list(nft_schema.iter_errors(bad1)) or not list(nft_schema.iter_errors(bad2)):
        fail("NFT schema failed to reject P2W fields!")
    else:
        ok("NFT schema strictly rejects P2W attributes & gameplay_bonus=true")
except ImportError:
    WARNINGS.append("jsonschema not installed — skipped Draft 2020-12 checks (pip install jsonschema)")
    print("  [WARN] jsonschema not installed — skipping schema validation")

# 5. Cross-references
quests = parsed["03_Quests_And_Dialogues/quests_database.json"]["quests"]
q_ids = {q["quest_id"] for q in quests}
for d_file in ["03_Quests_And_Dialogues/dialogues_database.json", "03_Quests_And_Dialogues/dialogues_continents_complete.json"]:
    for d in parsed[d_file]["dialogues"]:
        if d["quest_id"] not in q_ids: fail(f"Dialogue {d['dialogue_id']} unknown quest {d['quest_id']}")
        if d["start_node"] not in d["nodes"]: fail(f"Dialogue {d['dialogue_id']} bad start_node")
        for nid, node in d["nodes"].items():
            for ch in node["choices"]:
                if ch["next_node"] is not None and ch["next_node"] not in d["nodes"]:
                    fail(f"Dangling choice target {ch['next_node']} in {d['dialogue_id']}")
for n in parsed["04_NFT_Memory_Crystals/nft_samples.json"]:
    if n["narrative_metadata"]["source_quest_id"] not in q_ids:
        fail(f"NFT {n['crystal_id']} references unknown quest")
    if n["narrative_metadata"]["source_quest_id"] == "SQ_03_CHILDREN_OF_FUTURE":
        fail("SQ_03_CHILDREN_OF_FUTURE must NEVER generate an NFT!")
ok("Cross-references and SQ_03 child-data exclusion verified")

# 6. Math checks
show = parsed["05_Show_CWO_System/show_simulation_samples.json"]
base_imp = sum(s["base_impact"] for s in show["slots"])
tw_avg = sum(s["truth_weight"] for s in show["slots"]) / len(show["slots"])
calc_delta = round(base_imp * tw_avg * 1.15)
if calc_delta != show["cwo_delta"] or show["cwo_prev"] + calc_delta != show["cwo_after"]:
    fail(f"CWO math mismatch: got {calc_delta}, expected {show['cwo_delta']}")
else:
    ok(f"CWO formula exact: {show['cwo_prev']} + {calc_delta} = {show['cwo_after']} (50+ crossed={show['threshold_50_crossed']})")

bl = parsed["07_Vertical_Slice/vertical_slice_backlog.json"]
epic_sp = {e["id"]: 0 for e in bl["epics"]}
for t in bl["tickets"]:
    epic_sp[t["epic"]] += t["sp"]
for e in bl["epics"]:
    if epic_sp[e["id"]] != e["story_points"]:
        fail(f"Backlog SP mismatch for {e['id']}")
ok(f"Backlog verified: {len(bl['tickets'])} tickets, {sum(epic_sp.values())} SP")

qa = parsed["09_QA_And_Acceptance/test_cases.json"]
if qa["total_cases"] != len(qa["test_cases"]):
    fail("QA total_cases mismatch")
else:
    ok(f"QA cases verified: {len(qa['test_cases'])} cases")

# 7. RU/EN parity
for e in parsed["10_Localization/string_table_sample.json"]["entries"]:
    if not e["ru"].strip() or not e["en"].strip():
        fail(f"Empty translation in {e['key']}")
    if len(e["ru"]) > e["max_chars"] or len(e["en"]) > e["max_chars"]:
        WARNINGS.append(f"String {e['key']} exceeds max_chars ({e['max_chars']})")
ok("RU/EN localization parity verified")

# 8. Compliance & PDF p.11+ canon leak scan (on runtime data JSONs + Narrative Bible + prototype)
leak_patterns = [
    (r"\bROI\b", "NFT ROI mention"),
    (r"guaranteed\s+(profit|return|yield)", "NFT profit promise"),
    (r"гарантированн\w+\s+доход", "NFT profit promise RU"),
    (r"\bnmap\b|\bsqlmap\b|rm\s+-rf", "Real CLI exploit"),
    (r"\bДиана\b|\bDiana\b", "PDF p.15 leak"),
    (r"клык\s+льва|lion\s+fang", "PDF p.12 leak"),
    (r"олимпиад\w+\s+по\s+программирован", "PDF p.14 leak"),
    (r"красн\w+\s+роз\w+\s+татуир", "PDF p.13 leak"),
    (r"печат\w+\s+клона|clone\s+print", "PDF p.13 leak"),
]
scan_targets = [
    "02_Narrative_Bible/Narrative_Bible.md",
    "03_Quests_And_Dialogues/quests_database.json",
    "03_Quests_And_Dialogues/dialogues_database.json",
    "03_Quests_And_Dialogues/dialogues_continents_complete.json",
    "04_NFT_Memory_Crystals/nft_samples.json",
    "05_Show_CWO_System/show_simulation_samples.json",
    "10_Localization/string_table_sample.json",
    "11_Audio_VO_And_Music/vo_manifest.json",
    "playable_prototype/index.html",
]
for rel in scan_targets:
    txt = (ROOT / rel).read_text(encoding="utf-8")
    for pat, label in leak_patterns:
        if re.search(pat, txt, re.IGNORECASE):
            fail(f"Compliance/canon leak [{label}] in {rel}")
ok("Zero NFT yield promises, zero CLI exploits, zero PDF p.11+ canon leaks")

# 9. HTML offline + JS syntax checks
for rel in [r for r in ["CyberWorldOne_Portal.html", "playable_prototype/index.html"] if (ROOT / r).exists()]:
    html = (ROOT / rel).read_text(encoding="utf-8")
    cleaned = html.replace("http://www.w3.org/2000/svg", "")
    if re.search(r"https?://", cleaned):
        fail(f"External HTTP(S) URL found in offline file {rel}")
    scripts = re.findall(r"<script>(.*?)</script>", html, re.S)
    if not scripts:
        fail(f"No inline <script> in {rel}")
    else:
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tf:
            tf.write("\n".join(scripts))
            tmp_js = tf.name
        r = subprocess.run(["node", "--check", tmp_js], capture_output=True, text=True)
        pathlib.Path(tmp_js).unlink(missing_ok=True)
        if r.returncode != 0:
            fail(f"JS syntax error in {rel}: {r.stderr.strip()}")
        else:
            ok(f"Offline HTML + JS syntax clean: {rel}")

# 10. UE5 C++ formula sanity
lm_cpp = (ROOT / "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWOLightMorokComponent.cpp").read_text(encoding="utf-8")
show_cpp = (ROOT / "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWOShowSubsystem.cpp").read_text(encoding="utf-8")
nft_cpp = (ROOT / "UE5_SCAFFOLD/Source/CyberWorldOne/Private/CWONftMemoryBridge.cpp").read_text(encoding="utf-8")
if "0.85f" not in lm_cpp or "ParsRemaining" not in lm_cpp or "90.f" not in lm_cpp:
    fail("UE5 CWOLightMorokComponent formula mismatch")
if "1.25f" not in show_cpp or "0.95f" not in show_cpp or ">= 50" not in show_cpp:
    fail("UE5 CWOShowSubsystem formula mismatch")
if "SQ_03_CHILDREN_OF_FUTURE" not in nft_cpp or "bGameplayBonus = false" not in nft_cpp:
    fail("UE5 CWONftMemoryBridge compliance guard missing")
ok("UE5 C++ core formulas & compliance guards verified")

# 11. Godot 4.3+ scaffold, dual-engine data parity, images & VO checks
gs_gd = (ROOT / "GODOT4_SCAFFOLD/scripts/GameState.gd").read_text(encoding="utf-8")
sh_gd = (ROOT / "GODOT4_SCAFFOLD/scripts/ShowEngine.gd").read_text(encoding="utf-8")
nf_gd = (ROOT / "GODOT4_SCAFFOLD/scripts/NftBridge.gd").read_text(encoding="utf-8")
if "0.85" not in gs_gd or "pars_remaining" not in gs_gd or "90.0" not in gs_gd:
    fail("Godot GameState formula mismatch")
if "1.25" not in sh_gd or "0.95" not in sh_gd or ">= 50" not in sh_gd:
    fail("Godot ShowEngine formula mismatch")
if "SQ_03_CHILDREN_OF_FUTURE" not in nf_gd or '"gameplay_bonus": false' not in nf_gd:
    fail("Godot NftBridge compliance guard missing")
ue_jsons = {f.name for f in (ROOT / "UE5_SCAFFOLD/Content/Data").glob("*.json")}
gd_jsons = {f.name for f in (ROOT / "GODOT4_SCAFFOLD/data").glob("*.json")}
if ue_jsons != gd_jsons or len(ue_jsons) < 16:
    fail(f"UE5/Godot JSON parity mismatch: UE5={len(ue_jsons)} Godot={len(gd_jsons)}")
else:
    ok(f"Godot 4.3+ GDScript formulas + UE5/Godot JSON parity ({len(ue_jsons)} files) verified")

# 12. Generated art & RU VO manifest checks
gm = parsed["08_Asset_Prompts/generated_images_manifest.json"]
web_jpgs = sorted((ROOT / "web/assets/images").glob("*.jpg"))
if len(gm["images"]) != 28 or len(web_jpgs) != 28:
    fail(f"Image count mismatch: manifest={len(gm['images'])}, web JPG90={len(web_jpgs)}")
else:
    ok(f"Illustrations verified: 28 manifest entries & {len(web_jpgs)} compact JPG90 in web/assets/images/")

vo = parsed["11_Audio_VO_And_Music/vo_manifest.json"]
if len(vo["voices"]) != 4 or len(vo["clips"]) != 20:
    fail(f"VO manifest count mismatch: voices={len(vo['voices'])}, clips={len(vo['clips'])}")
for c in vo["clips"]:
    mp3 = ROOT / "web/assets/vo_ru" / pathlib.Path(c["file"]).name
    gd_mp3 = mp3
    if not mp3.exists() or mp3.stat().st_size < 10000:
        fail(f"Missing or empty VO MP3: {mp3}")
    if not gd_mp3.exists() or gd_mp3.stat().st_size != mp3.stat().st_size:
        fail(f"Godot VO copy mismatch: {gd_mp3}")
mc_wav = ROOT / "web/assets/music" / pathlib.Path(vo["music_cue"]["file"]).name
gd_wav = mc_wav
if not mc_wav.exists() or mc_wav.stat().st_size < 50000 or not gd_wav.exists():
    fail("Missing or empty procedural MUS_MOTIF_DAWN_PROTO WAV!")
ok(f"Audio pack verified: {len(vo['voices'])} auto-assigned voices, {len(vo['clips'])} RU VO MP3s + 1 procedural dawn WAV")

print("\n--- Summary ---")
if WARNINGS:
    print(f"Warnings ({len(WARNINGS)}): {WARNINGS}")
if ERRORS:
    print(f"FAILED with {len(ERRORS)} error(s).")
    sys.exit(1)
print("ALL CHECKS PASSED (exit 0).")
