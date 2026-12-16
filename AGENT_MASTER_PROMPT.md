# AGENT_MASTER_PROMPT.md — Готовые промпты для запуска агента сборки

Скопируй нужный блок ниже и отправь агенту (Cursor, Claude Code, Codex, Windsurf, Cline, UE5 AI Assistant или веб-агенту), **предварительно распаковав архив `CyberWorldOne_AgentBuildKit.zip` в рабочую папку**.

---

## Вариант А — Универсальный промпт (Сборка Vertical Slice на Unreal Engine 5.4+)

```text
Ты — ведущий разработчик Unreal Engine 5.4+, технический геймдизайнер и QA-инженер проекта CyberWorldOne.
В рабочей директории лежит полный предпродакшн-пакет CyberWorldOne_AgentBuildKit.

1. Сначала прочитай AGENTS.md, BUILD_PLAN_EXECUTABLE.json, 01_GDD/GDD_CyberWorldOne.md, 02_Narrative_Bible/Narrative_Bible.md и запусти `python3 scripts/verify_build_kit.py`, чтобы убедиться, что исходный кит валиден.
2. Запусти `python3 UE5_SCAFFOLD/Tools/import_cwo_data.py`, чтобы разложить JSON-данные, локализацию и схемы в `UE5_SCAFFOLD/Content/Data/`.
3. Поэтапно выполни фазы P0 → P4 из `BUILD_PLAN_EXECUTABLE.json`:
   - Скомпилируй C++ модуль из `UE5_SCAFFOLD/` (исправь любые несовместимости API своей установленной версии UE 5.4/5.5 и зафиксируй дифф).
   - Собери 3 локации Vertical Slice строго по SVG-чертежам из `06_Blockouts/`:
     1) `LOC_00_EXTRACTION_LAB` (+ `LOC_00_MEMORY_ROOM`)
     2) `LOC_01_ICE_CIRCLE_PLAZA`
     3) `LOC_02_CWO_BROADCAST_HUB` (коридор `FAKE/LIFE`, купольная арена `Ø 28м` с потолочным кольцом реального HP, аппаратная монтажа `50 CWO`).
   - Ориентируйся на эталонный геймплей и UI-поток в `playable_prototype/index.html` (переключение RU/EN, Age Gate 18+, Смягчённый морок, «Солнечный луч» [Q], «Зеркало правды» [E], 3 режима взлома с ложным прогресс-баром, диалог Нины с 3 тактиками и печатью лжи, 3-фазный босс `BOSS_VS_HERALD_PRISM`, 3-слотовый монтаж CWO с порогом 50, опциональный локальный NFT-мок `NFT_VS_01_FIRST_RAY`).
   - Собери все DataTables/StringTables RU/EN без хардкода строк в Blueprints/C++.
   - Замени флаг на Луне (Frame 2) на нейтральный знак «Тени».
   - Подключи только оригинальный лейтмотив `MUS_MOTIF_DAWN` (не используй защищённую мелодию песни!).
4. Строго соблюдай запреты из AGENTS.md: никаких боевых бонусов от NFT, никаких обещаний доходности, никаких данных детей/PII, никакого канона с PDF стр. 11+.
5. В конце каждой фазы запускай `python3 scripts/verify_build_kit.py` и отчитывайся списком закрытых тикетов `CWO-*`, принятых `[ПРЕДЛОЖЕНИЕ]`, рисков и результатов сборки.
```

---

## Вариант Б — Если агент должен собрать **сразу работающий standalone Web / Godot / Unity билд** (без установленного UE5)

```text
Прочитай AGENTS.md, BUILD_PLAN_EXECUTABLE.json и изучи эталонный прототип `playable_prototype/index.html`.
Перенеси и расширь Vertical Slice CyberWorldOne на целевой движок [Web (Three.js/React/Phaser) / Godot 4 / Unity 6], строго сохранив:
- Все JSON-базы из `03_Quests_And_Dialogues/`, `04_NFT_Memory_Crystals/`, `05_Show_CWO_System/`, `08_Asset_Prompts/`, `10_Localization/` без изменения схем.
- Все 3 локации из `06_Blockouts/*.svg`, 2 типа врагов (`ENM_SERVANT_DRONE`, `ENM_LIE_ENFORCER`), 3-фазного босса `BOSS_VS_HERALD_PRISM`, 3 уровня взлома (`Quick / Deep / Shadow Breach FAKE/LIFE`), 4 тактики диалога с «печатями лжи», 3-слотовый монтаж `50 CWO` и `Offline Memory Mode` NFT-мок.
- Age Gate 18+ (локально), переключатель RU/EN и режим доступности «Смягчённый морок».
- Автотест `python3 scripts/verify_build_kit.py` должен проходить с кодом 0.
После сборки выведи точную команду запуска и прохождения всех 36 тест-кейсов из `09_QA_And_Acceptance/test_cases.json`.
```

---

## Вариант В — Короткий промпт по фазам (для экономии контекста агента)

- **Шаг 1 (Foundation):** *«Прочитай AGENTS.md. Выполни только фазу P1 из BUILD_PLAN_EXECUTABLE.json (тикеты CWO-101..105 + импорт JSON в Content/Data + Age Gate 18+ + Offline Memory Mode + RU/EN StringTables). Прогони verify_build_kit.py.»*
- **Шаг 2 (Perception & Combat):** *«Выполни фазу P2 (CWO-201..205, CWO-301..305): Light/Morok, ClarityIndex, Солнечный луч, дроны, оперативники, гаджеты, социальный стелс.»*
- **Шаг 3 (Hacking, Dialogues & Boss):** *«Выполни фазу P3 (CWO-401..405, CWO-306): JSON-диалоги, 4 типа Lie Seals, 3 режима взлома (ложный бар + FAKE/LIFE), 3-фазный BOSS_VS_HERALD_PRISM.»*
- **Шаг 4 (Show CWO, NFT Mock & QA):** *«Выполни фазу P4 (CWO-501..504, CWO-601..606): монтаж 50 CWO, FLocalMockExporter для NFT_VS_01_FIRST_RAY, профайлинг 60 FPS / ≤15 с, прогон TC_*.»*
