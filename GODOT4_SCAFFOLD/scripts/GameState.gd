extends Node
# CyberWorldOne — Global GameState Singleton (Godot 4.3+)
# Mirrors UE5 UCWOLightMorokComponent + UCWOAgeGateSubsystem formulas exactly.

signal perception_changed(light: float, morok: float, state_name: String)
signal pars_changed(pars_remaining: int)
signal language_changed(lang: String)

var lang: String = "ru"
var age_18_verified: bool = false
var reduced_veil_mode: bool = false
var offline_memory_mode: bool = true # ON by default per compliance
var telemetry_opt_in: bool = false

var light: float = 15.0
var morok: float = 20.0
var safe_zone_bonus: float = 0.0
var pars_remaining: int = 100 # Canon PDF p.6: "сто парсов"
var current_cwo: int = 28

var world_flags: Dictionary = {}
var collected_clips: Array[String] = []

func verify_birth_year_local(birth_year: int, current_year: int) -> bool:
	# Purely local check; birth_year is discarded immediately (zero PII!)
	var approx_age := current_year - birth_year
	age_18_verified = approx_age >= 18 and approx_age <= 120
	return age_18_verified

func get_clarity_index() -> float:
	return clampf(light - 0.85 * morok + safe_zone_bonus, -100.0, 100.0)

func get_perception_state() -> String:
	if morok >= 90.0:
		return "WHISPER_SEIZE"
	elif morok >= 75.0:
		return "DEEP_VEIL"
	elif morok >= 50.0:
		return "DISTORTION"
	elif morok >= 25.0:
		return "HAZE"
	return "CLARITY"

func apply_perception_delta(light_delta: float, morok_delta: float) -> void:
	light = clampf(light + light_delta, 0.0, 100.0)
	morok = clampf(morok + morok_delta, 0.0, 100.0)
	emit_signal("perception_changed", light, morok, get_perception_state())

func resolve_whisper_seize(success: bool) -> void:
	if success:
		morok = minf(morok, 65.0)
	else:
		morok = 50.0
		pars_remaining = maxi(0, pars_remaining - 2)
		emit_signal("pars_changed", pars_remaining)
	emit_signal("perception_changed", light, morok, get_perception_state())

func set_language(new_lang: String) -> void:
	if new_lang in ["ru", "en"]:
		lang = new_lang
		emit_signal("language_changed", lang)
