extends Control
# CyberWorldOne — Bootstrap Scene (Age Gate 18+ + Quick System Check)

@onready var status_label: Label = $VBox/StatusLabel
@onready var birth_input: SpinBox = $VBox/BirthYearBox/SpinBox
@onready var lang_btn: Button = $VBox/LangRow/LangBtn
@onready var verify_btn: Button = $VBox/VerifyBtn
@onready var test_show_btn: Button = $VBox/TestShowBtn

func _ready() -> void:
	lang_btn.pressed.connect(_on_toggle_lang)
	verify_btn.pressed.connect(_on_verify)
	test_show_btn.pressed.connect(_on_test_show)
	_refresh()

func _on_toggle_lang() -> void:
	GameState.set_language("en" if GameState.lang == "ru" else "ru")
	_refresh()

func _on_verify() -> void:
	var current_year: int = Time.get_date_dict_from_system().get("year", 2026)
	var ok := GameState.verify_birth_year_local(int(birth_input.value), current_year)
	status_label.text = ("18+ OK | Dialogues: %d | Offline Memory: ON" % DialogueRunner.get_dialogue_ids().size()) if ok else "Access denied (18+ only)"
	test_show_btn.disabled = not ok

func _on_test_show() -> void:
	var res := ShowEngine.evaluate_broadcast([
		{"clip_id": "CLIP_VS_01_SOLAR_DRAWING", "clip_tag": "solar", "base_impact": 6, "edit_action": "SHOW_RAW"},
		{"clip_id": "CLIP_VS_03_SPARK_TESTIMONY", "clip_tag": "spark", "base_impact": 7, "edit_action": "BLUR_IDENTITY"},
		{"clip_id": "CLIP_VS_06_HERALD_BROKEN", "clip_tag": "boss", "base_impact": 9, "edit_action": "ADD_CONTEXT"}
	])
	status_label.text = "CWO: %d -> %d (50+: %s) | CI: %.1f" % [
		res["cwo_prev"], res["cwo_after"], str(res["threshold_50"]), GameState.get_clarity_index()
	]

func _refresh() -> void:
	var ru := GameState.lang == "ru"
	verify_btn.text = "Подтвердить 18+ (локально)" if ru else "Verify 18+ (local only)"
	test_show_btn.text = "Тест выпуска 50 CWO" if ru else "Run 50 CWO Broadcast Test"
	lang_btn.text = "EN" if ru else "RU"
	status_label.text = ("Загружено диалогов: %d | Offline Memory: ON" % DialogueRunner.get_dialogue_ids().size()) if ru else ("Dialogues loaded: %d | Offline Memory: ON" % DialogueRunner.get_dialogue_ids().size())
