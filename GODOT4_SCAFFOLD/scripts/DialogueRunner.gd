extends Node
# CyberWorldOne — JSON Dialogue Runner (Godot 4.3+)
# Loads VS + Continents 1-4 dialogue databases from res://data/.

var dialogues_by_id: Dictionary = {}

func _ready() -> void:
	load_file("res://data/dialogues_database.json")
	load_file("res://data/dialogues_continents_complete.json")

func load_file(res_path: String) -> bool:
	if not FileAccess.file_exists(res_path):
		return false
	var raw := FileAccess.get_file_as_string(res_path)
	var parsed = JSON.parse_string(raw)
	if typeof(parsed) != TYPE_DICTIONARY or not parsed.has("dialogues"):
		return false
	for dlg in parsed["dialogues"]:
		dialogues_by_id[str(dlg["dialogue_id"])] = dlg
	return true

func get_line(dialogue_id: String, node_id: String) -> String:
	if not dialogues_by_id.has(dialogue_id):
		return ""
	var nodes: Dictionary = dialogues_by_id[dialogue_id].get("nodes", {})
	if not nodes.has(node_id):
		return ""
	var line_dict: Dictionary = nodes[node_id].get("line", {})
	return str(line_dict.get(GameState.lang, line_dict.get("ru", "")))

func get_dialogue_ids() -> Array:
	return dialogues_by_id.keys()
