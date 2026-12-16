# CyberWorldOne — Карта импорта медиа-ассетов в UE5.4+

> **Примечание по размеру пакета:** Внутри `CyberWorldOne_AgentBuildKit.zip` поставляются полноразмерные оптимизированные текстуры `JPEG q=90` (в `GODOT4_SCAFFOLD/assets/images/`, ~6.9 MB, разрешение 1024×1536 / 1536×1024 без даунскейла) и 10 MP3-реплик RU VO (`GODOT4_SCAFFOLD/assets/vo_ru/`, ~0.8 MB). В рабочем пространстве дополнительно хранятся исходные PNG-мастера (`08_Asset_Prompts/generated_images/`, ~58.6 MB) и исходные аудио (`11_Audio_VO_And_Music/vo_ru/`).

## 1. JSON-базы (16 файлов в `UE5_SCAFFOLD/Content/Data/`)
Запустите из корня репозитория:
```bash
python3 UE5_SCAFFOLD/Tools/import_cwo_data.py
```
Включает обе базы диалогов (`dialogues_database.json` для VS + `dialogues_continents_complete.json` для Континентов 1–4, Орлова и финала Джо Блэка), `generated_images_manifest.json` и `vo_manifest.json`.

## 2. Текстуры / концепты / 4 рамки памяти (28 шт. = 26/26 промптов + 2 бонуса)
- **Куда импортировать в UE5:** `/Game/Art/Concept/`, `/Game/UI/MemoryFrames/`, `/Game/UI/HUD/`
- **Настройки Texture2D:** Compression `Default (DXT1/BC1)` для концептов, `UserInterface2D (RGBA)` для 4 рамок в золотой раме и `ui_diegetic_hud`.
- **Ограничения комплаенса:** `frame_c2_fake_life_safe` НЕ содержит флаг США — использован нейтральный ромб «Тени». `prop_memory_crystal` не содержит знаков валют/криптомонет. `char_polina_davis` и `enm_lie_enforcer` — без реальных нашивок.

## 3. Русская озвучка (20 прототипных реплик MP3)
- **Куда импортировать в UE5:** `/Game/Audio/VO/RU/` (перед импортом рекомендуется конвертировать MP3 → 48 kHz 16-bit mono WAV для MetaSounds/Submixes).
- **DSP-рекомендации (`AST_AUD_VOICES_TRIO`):**
  - `voice-01` («Тень» / диктор «Эфир-7»): pre-delay whisper echo `110 ms`, мягкий bandpass.
  - `voice-02` (Джо Блэк): слой субгармоник `-12 st / -14 dB` в фазе монстра.
  - `voice-03` (Саманта, сейчас временно совмещена с Полиной Дэвис и Ниной): в релизе выделить отдельный телепатический хор из 4 слоёв.
- **Статус выбора голосов:** `voice-00`…`voice-03` назначены автоматически после пропуска голосования — для релиза замените на утверждённые актёрские записи (особенно для второстепенных NPC).

## 4. Музыка (оригинальный процедурный плейсхолдер)
- `11_Audio_VO_And_Music/music/mus_motif_dawn_ambient_proto.wav` (82 BPM, D major, `Dmaj9 - Bm11 - Gmaj7 - A6sus4`, ~23.4 s) — 100% оригинальная процедурная гармония без цитирования защищённых мелодий. Перед релизом замените на финальную студийную запись с проверкой музыковеда.
