extends Node
# CyberWorldOne — Optional Non-P2W Offline Memory Crystal Bridge (Godot 4.3+)

var local_journal: Array[Dictionary] = []

func record_crystal(crystal_id: String, source_quest_id: String, sector: String, choice_code: String, rarity: String) -> Dictionary:
	# Hard block: SQ_03_CHILDREN_OF_FUTURE must NEVER generate an NFT!
	if source_quest_id == "SQ_03_CHILDREN_OF_FUTURE":
		return {}

	var payload := {
		"schema_version": "1.0.0",
		"crystal_id": crystal_id,
		"network_mode": "offline_local" if GameState.offline_memory_mode else "mock_vs",
		"compliance": {
			"gameplay_bonus": false,
			"content_gating": false,
			"yield_promise": false,
			"contains_real_person_pii": false,
			"contains_child_data": false,
			"age_gate_verified": GameState.age_18_verified,
			"kyc_aml_required_for_live_market": true
		},
		"narrative_metadata": {
			"source_quest_id": source_quest_id,
			"sector": sector,
			"choice_code": choice_code,
			"narrative_rarity": rarity
		}
	}
	local_journal.append(payload)
	return payload

func export_mock_json(payload: Dictionary) -> String:
	if payload.is_empty():
		return ""
	var dir_path := "user://MemoryCrystals"
	DirAccess.make_dir_recursive_absolute(dir_path)
	var out_path := "%s/%s.json" % [dir_path, str(payload.get("crystal_id", "crystal"))]
	var f := FileAccess.open(out_path, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(payload, "  "))
		f.close()
		return out_path
	return ""
