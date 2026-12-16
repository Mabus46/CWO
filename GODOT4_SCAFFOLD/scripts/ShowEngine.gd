extends Node
# CyberWorldOne — Show CWO Broadcast Rating Engine (Godot 4.3+)
# Mirrors UE5 UCWOShowSubsystem and 05_Show_CWO_System/show_cwo_spec.md exactly.

const TRUTH_WEIGHTS := {
	"SHOW_RAW": 1.00,
	"ADD_CONTEXT": 1.25,
	"BLUR_IDENTITY": 0.95,
	"CUT": 0.00,
	"DRAMATIZE": 0.65
}

var recent_clip_tags: Array[String] = []

func evaluate_broadcast(slots: Array) -> Dictionary:
	var cwo_prev: int = GameState.current_cwo
	if slots.size() != 3:
		return {"cwo_prev": cwo_prev, "cwo_delta": 0, "cwo_after": cwo_prev, "threshold_50": cwo_prev >= 50}

	var base_impact: int = 0
	var truth_sum: float = 0.0
	var light_delta: int = 0
	var morok_delta: int = 0
	var cut_count: int = 0
	var dramatize_count: int = 0
	var repeat_count: int = 0
	var unique_tags := {}

	for slot in slots:
		base_impact += int(slot.get("base_impact", 0))
		var action: String = str(slot.get("edit_action", "SHOW_RAW"))
		truth_sum += float(TRUTH_WEIGHTS.get(action, 1.0))
		var tag: String = str(slot.get("clip_tag", slot.get("clip_id", "")))
		unique_tags[tag] = true
		if tag in recent_clip_tags:
			repeat_count += 1
		match action:
			"SHOW_RAW":
				light_delta += 2
			"ADD_CONTEXT":
				light_delta += 4
				morok_delta -= 2
			"BLUR_IDENTITY":
				light_delta += 1
			"CUT":
				light_delta -= 2
				morok_delta += 5
				cut_count += 1
			"DRAMATIZE":
				light_delta -= 5
				morok_delta += 8
				dramatize_count += 1

	var truth_avg: float = truth_sum / 3.0
	var novelty: float = 0.15 if unique_tags.size() == 3 else 0.0
	var cwo_delta: int = int(round(base_impact * truth_avg * (1.0 + novelty) + 6 * dramatize_count - 4 * cut_count - 3 * repeat_count))
	GameState.current_cwo = clampi(cwo_prev + cwo_delta, 0, 100)
	GameState.apply_perception_delta(light_delta, morok_delta)

	for slot in slots:
		recent_clip_tags.append(str(slot.get("clip_tag", slot.get("clip_id", ""))))
	while recent_clip_tags.size() > 6:
		recent_clip_tags.remove_at(0)

	var reactions := [
		{
			"persona": "citizen",
			"ru": "Подождите… на моей карте эта вышка тоже помечена как «неактивная».",
			"en": "Wait… my map marks that relay tower as 'offline' too."
		}
	]
	if GameState.current_cwo >= 50:
		reactions.append({
			"persona": "future_echo",
			"ru": "[АРХИВ 50 CWO]: Этот кадр сохранили как точку отсчёта.",
			"en": "[ARCHIVE 50 CWO]: This frame was saved as the starting point."
		})

	return {
		"cwo_prev": cwo_prev,
		"cwo_delta": cwo_delta,
		"cwo_after": GameState.current_cwo,
		"light_delta": light_delta,
		"morok_delta": morok_delta,
		"threshold_50": GameState.current_cwo >= 50,
		"reactions": reactions
	}
