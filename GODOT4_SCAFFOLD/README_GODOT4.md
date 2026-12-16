# GODOT4_SCAFFOLD — Стартовый проект CyberWorldOne (Godot 4.3+)

## Что внутри
- `project.godot` — конфигурация Godot 4.3+ (1280×720, fallback `ru`, 4 autoload-синглтона).
- `scenes/Main.tscn` + `scripts/Main.gd` — бутстрап с локальным **Age Gate 18+** (год рождения не сохраняется и никуда не отправляется), переключателем RU/EN и тестом формулы `28 → 55 CWO (50+ OK)`.
- `scripts/GameState.gd` — `CI = Clamp(Light - 0.85 * Morok + SafeZoneBonus)`, пороги `25/50/75/90`, `100` парсов, `Offline Memory Mode = true` по умолчанию.
- `scripts/ShowEngine.gd` — формула выпуска шоу (точные веса `1.00 / 1.25 / 0.95 / 0.00 / 0.65`, бонус новизны `+15%`, 2 архетипа симулированных зрителей).
- `scripts/NftBridge.gd` — опциональный Non-P2W мост (жёсткий блок `SQ_03_CHILDREN_OF_FUTURE`, нулевой `gameplay_bonus`).
- `scripts/DialogueRunner.gd` — загрузчик **обеих** баз диалогов (`dialogues_database.json` + `dialogues_continents_complete.json`, итого 13 диалогов: VS + Континенты 1–4 + Орлов + финал Джо Блэка).
- `data/` — **16 JSON-файлов**, синхронизированных 1:1 с `UE5_SCAFFOLD/Content/Data/`.
- `assets/images/` — **28 полноразмерных иллюстраций** (`JPEG q=90`, ~10 MB: **26/26** визуальных промптов ТЗ + 2 бонуса: Орлов и нексус `NEWCONTINENT`).
- `assets/vo_ru/` — **20 прототипных реплик RU озвучки** (`MP3`, ~1.5 MB; голоса `voice-00`…`voice-03` назначены автоматически после пропуска выбора).
- `assets/music/` — **1 оригинальный процедурный эмбиент-прототип** `mus_motif_dawn_ambient_proto.wav` (82 BPM, ре мажор, 0 заимствованных мелодий).

## Быстрый старт
1. Откройте `GODOT4_SCAFFOLD/project.godot` в **Godot 4.3+**.
2. Дождитесь первого импорта текстур и MP3.
3. Нажмите **F5 (Run Project)**, введите год рождения (18+) и нажмите тест выпуска **50 CWO**.

## Честное ограничение
Проект прошёл **статическую проверку** (формулы, JSON-схемы, ссылки, наличие ассетов) через `python3 ../scripts/verify_build_kit.py`, но **не запускался** в самом движке Godot (движок не установлен в sandbox).
