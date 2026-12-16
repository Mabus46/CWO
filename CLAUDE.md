# CLAUDE.md — CyberWorldOne

Перед любой работой прочитай и строго соблюдай **`AGENTS.md`**, **`docs/ТЗ.md`**, **`docs/mvp.md`**, **`docs/ROADMAP_TO_V1.md`** и **`docs/bugs.md`**.

Кратко:
- **Первоисточник:** роман Максима Белякова «CyberWorldOne» (серия «Король Ангамуа», 2023, <https://www.litres.ru/book/maksim-belyakov/cyberworldone-69470254/>).
- **Канон:** строго `CyberWorldOne.pdf`, стр. 1–10 (`02_Narrative_Bible/Narrative_Bible.md`). Не использовать стр. 11–187.
- **Обязательные детали:** 4-й континент — `NEWCONTINENT`; C2 клавиатура — `FAKe / LiFe / ?`; C3 слова в воде — `САМОПОЗНАНИЕ`, `чистота`, `достоинство`, `порядочность`, `совесть`, `честь`; счётчик — `100 парсов`; знак «Тени» на Луне в Frame 2.
- **Ограничения:** локальный Age Gate `18+` (zero PII), Offline Memory Mode по умолчанию (Non-P2W, без `SQ_03`, без обещаний дохода), без реальных брендов, без чужой мелодии, без реальных эксплойтов.
- **Запуск Web v0.5:** `python3 web/serve_game.py` (либо открыть через GitHub Pages из `web/`).
- **Проверка JS/Python:** `node --check web/campaign.js && node --check web/data_bundle.js && node --check web/game.js && python3 -m py_compile web/serve_game.py`.
- **Медиа для Godot:** `python3 scripts/sync_media.py`.
