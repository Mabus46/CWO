# UE5_SCAFFOLD — Стартовый каркас CyberWorldOne (Unreal Engine 5.4+)

> Данная папка готова к открытию в Unreal Engine 5.4+ (или 5.5 с минимальной подгонкой `IncludeOrderVersion`).

## Быстрый старт (для инженера или ИИ-агента)
1. **Проверить данные и схемы:**
   ```bash
   python3 ../scripts/verify_build_kit.py
   ```
2. **Разложить валидированные JSON в `Content/Data/`:**
   ```bash
   python3 Tools/import_cwo_data.py
   ```
3. **Сгенерировать файлы проекта (Windows/Linux):**
   - Windows: ПКМ по `CyberWorldOne.uproject` → *Generate Visual Studio project files* → открыть `.sln` → Build `Development Editor`.
   - CLI:
     ```bash
     UnrealBuildTool CyberWorldOneEditor Win64 Development -Project="$(pwd)/CyberWorldOne.uproject" -WaitMutex
     ```
4. **Создать 3 карты Vertical Slice** по чертежам `../06_Blockouts/*.svg`:
   - `/Game/Maps/L_AgeGate_Bootstrap` (виджет `WBP_AgeGate` поверх `UCWOAgeGateSubsystem`)
   - `/Game/Maps/L_LOC_00_ExtractionLab`
   - `/Game/Maps/L_LOC_01_IceCirclePlaza`
   - `/Game/Maps/L_LOC_02_CWO_BroadcastHub`
5. **Сверить поведение с эталоном:** открыть `../playable_prototype/index.html` — все формулы (`ClarityIndex`, `CWO_Delta`, `50 CWO`, `WhisperSeize`), тайминги `Solar Ray`, ложный бар взлома и фазы `BOSS_VS_HERALD_PRISM` должны совпадать 1:1.

## Реализованные C++ подсистемы
- `CWOTypes.h` — енамы и структуры (`ECWOPerceptionState`, `ECWOEditAction`, `ECWOLieSealType`, `FCWOShowSlot`, `FCWOMemoryCrystalRecord`).
- `CWOLightMorokComponent` — независимые `Light` / `Morok`, `ClarityIndex`, `ParsRemaining = 100`, `Solar Ray` (5–10 с / 14 с КД), `WHISPER_SEIZE` при `Morok >= 90`.
- `CWOShowSubsystem` — расчёт `CWO_Delta`, 5 директив монтажа, порог `50 CWO`, офлайн-фолбэк реплик аудитории.
- `CWONftMemoryBridge` — `Offline Memory Mode = ON` по умолчанию, защита от привязки к `SQ_03_CHILDREN_OF_FUTURE`, жёсткие `false`-флаги комплаенса, экспорт JSON-мока в `Saved/MemoryCrystals/`.
- `CWOAgeGateSubsystem` — локальная проверка 18+ без отправки года рождения, `bReducedVeilMode`, `bTelemetryOptIn = false`.
- `CWODialogueSubsystem` — загрузчик `Content/Data/dialogues_database.json` с RU/EN фолбэком.
- `CWOSaveGame` — сериализация всех ключевых переменных кампании без привязки к блокчейну.
