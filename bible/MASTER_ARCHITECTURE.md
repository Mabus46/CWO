# Единая архитектура CyberWorldOne (Dual-Repo + Web/Mobile PWA + Godot 4.3+ / Steam)

## 1. Два репозитория — один источник истины

| Репозиторий | Доступ | Содержимое | Сборка |
|---|---|---|---|
| **`Mabus46/cyberworldone`** | **Приватный** | Вся игра: `ch00` (каркас `v0.5`) + **главы 1–13 (Акты I–IV)**, полные ассеты, локализация RU/EN, `godot/` (Godot 4.3+), подготовка Steam | Полная игра (PC / Steam Deck / Android / iOS / Web) |
| **`Mabus46/CWO`** | **Публичный** | Только **`public_demo` = Акт I (`ch00` + `ch01–ch04`)** + движок + CI/Playwright | Бесплатное демо на [GitHub Pages](https://mabus46.github.io/CWO/) + ссылка на будущую страницу Steam / книгу на Литрес |

> **Жёсткое правило:** исходный `CyberWorldOne.pdf` **никогда не коммитится** ни в один репозиторий (только `.gitignore` на локальном ПК).

## 2. Единый контракт данных и ассетов
```text
cyberworldone/                 # приватный репозиторий Mabus46/cyberworldone
├── bible/                     # сюжетная библия, паспорта глав ch01–ch13, art_bible.md
├── data/
│   ├── CANON_GATE.json        # единый реестр глав, видимости (public_demo / private_full) и рейтинга 16+
│   ├── schemas/               # chapter_schema.json, save_schema_v1.json (+ старые схемы)
│   ├── chapters/              # ch00_prologue_v05_bridge.json, ch01.json … ch13.json
│   ├── locale/                # strings_ru.json, strings_en.json -> экспорт в CSV для Godot
│   └── manifests/             # реестр изображений, VO, музыки и SFX
├── assets/                    # ОДНА каноническая папка (JPG/WebP, MP3/OGG)
├── web/                       # тонкий браузерно-мобильный клиент (PWA, 390×844 / 1280×720)
├── godot/                     # Godot 4.3+ (Steam / Windows / Linux / Steam Deck / Android / Web)
├── tests/                     # Playwright E2E + валидаторы схем, локали и утечек public_demo
└── scripts/                   # validate_chapters.py, export_public_demo.py, build_data_bundle.py, verify_build_kit.py
```

## 3. Возрастной рейтинг и политика безопасности: **строгий `16+`**
- Решение утверждено для совпадения с официальным рейтингом книги на Литрес (`16+`, ISBN `978-5-532-90787-4`).
- Рабочий PDF для сверки глав: издание Ridero 2024, 186 с. (188 стр. PDF), ISBN `978-5-0062-2171-0`.
- **Инварианты безопасности (не нарушаются при переходе `18+ → 16+`):**
  1. Проверка возраста (`>= 16`) работает **строго в RAM**, год рождения никогда не попадает в `localStorage` или `save_v1.json`.
  2. Режим **`Reduced Veil`** (снижение контраста, вспышек и триггерного давления) остаётся обязательным.
  3. **`Offline Memory Mode`**: ноль реальных платежей, ноль криптообещаний, ноль P2W, `SQ_03` строго исключён из Архива Кристаллов.
  4. Контентный фильтр `16+`: никаких откровенных сексуальных сцен, натуралистичного насилия, реальных политических/коммерческих брендов и инструкций к самоповреждению.

## 4. Как `v0.5` вплетается в новую кампанию
- Существующие **16 сцен** пролога, площади, `WHISPER_SEIZE`, монтажного стола (`28 → 55 CWO`) и континентов `C1–C4` переносятся в **`ch00_prologue_v05_bridge.json`** (`public_demo`) как **играбельный каркас Акта I**.
- Финальные сцены `v0.5` (`act3_*`, `act4_*`, концовки A/B/C) остаются в `private_full` как референс механики **до завершения глав 8–13**.

## 5. План доводки Godot 4.3+ под Steam и Mobile
При переходе к Этапу 4 в `godot/project.godot` делаем:
1. Рендерер: `Compatibility` (единый билд для PC / Steam Deck / Android / iOS / Web).
2. Дисплей: `1280×720` (база), `stretch/mode="canvas_items"`, `stretch/aspect="expand"`, safe-area для `390×844` и `1280×800` (Steam Deck).
3. Сохранения: единый JSON по `data/schemas/save_schema_v1.json` → `user://save_v1.json` (готово к **Steam Cloud Auto-Cloud**).
4. Локализация: автогенерация `godot/data/locale.csv` из `data/locale/strings_{ru,en}.json`.
5. Аудио: `OGG` для петель музыки и Steam/Godot VO, `MP3` для максимальной совместимости Web/iOS Safari.
6. Экспорт-скрипт `scripts/export_public_demo.py`: автоматически формирует чистую папку для **`Mabus46/CWO`** без единого файла из `ch05–ch13` и без `*.pdf`.

## 6. Порядок этапов
- **Этап 0 (выполнен этим пакетом):** `CANON_GATE.json`, схемы `chapter_schema.json` и `save_schema_v1.json`, `ch00` мост `v0.5`, карта всех 13 глав, валидатор `validate_chapters.py`, экспортер `export_public_demo.py`, `.gitignore.recommended`.
- **Этап 1:** детальные паспорта глав **Акта I (`ch01–ch04`)** → затем `ch05–ch07`, `ch08–ch10`, `ch11–ch13`.
- **Этап 2:** миграция `web/` на JSON-главы, переключение гейта на **`16+`**, закрытие `CWO-G02` (WebAudio SFX), `CWO-G03` (RU/EN), `CWO-G05` (`390×844`), добавление PWA и единого сохранения `save_v1.json`. → **Публикация идеального бесплатного Акта I на `Mabus46/CWO`.**
- **Этап 3:** наполнение глав `ch05–ch13` в приватном `Mabus46/cyberworldone` (тексты RU/EN, арты, VO, автотесты проходимости).
- **Этап 4:** сборка полноценного клиента Godot 4.3+ (`godot/`) с 8 типами сцен (`dialogue` + 7 мини-игр).
- **Этап 5:** релизный пакет для Steam / Steam Deck / Mobile (пресеты экспорта, страница магазина, ачивки, Steam Cloud).
