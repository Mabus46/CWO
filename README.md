# CyberWorldOne — Indie Narrative RPG (v0.5)

> Стилизованная 2D/2.5D инди-нарративная RPG **по мотивам романа Максима Белякова [«CyberWorldOne»](https://www.litres.ru/book/maksim-belyakov/cyberworldone-69470254/)** (серия «Король Ангамуа», книга 1 из 5, 2023, ISBN `978-5-532-90787-4`).  
> Полная играбельная дуга **Акт 0 → Ледяной круг → Студия `50 CWO` → C1–C4 → Орлов → финал Джо Блэка** + каркасы **Godot 4.3+** и **UE 5.4+** + система документации для мультиагентной разработки.

---

## ▶ Запустить игру за 1 минуту

### Вариант A — онлайн через GitHub Pages (уже работает!)
**[▶ Играть онлайн: https://mabus46.github.io/CWO/](https://mabus46.github.io/CWO/)**  
*(Автоматически обновляется через `.github/workflows/pages.yml` при каждом `push` в `main`.)*

### Вариант B — локально на компьютере
```bash
python3 web/serve_game.py
```
Откройте в браузере `http://127.0.0.1:8080/`.  
*(Работает даже на обычном статическом сервере, так как все 13 диалогов и 5 кристаллов памяти уже встроены в `web/data_bundle.js`.)*

---

## 🗂 Структура репозитория

| Путь | Назначение |
|---|---|
| `AGENTS.md` | **Устав проекта** для ИИ-агентов (Astra 6 / Codex / субагентов): стек, 6 ролей, команды, DoD, канон |
| `llms.txt` / `agent-manifest.json` | Машиночитаемые точки входа для ИИ-агентов (прямые raw-ссылки, структура, хэши, ограничения) |
| `CLAUDE.md` | Краткая памятка, ссылающаяся на `AGENTS.md` |
| `docs/ТЗ.md` | Сводное техническое задание (канон PDF стр. 1–10, механики, формулы, UI, аудио, ограничения) |
| `docs/mvp.md` | Состав среза **v0.5**, план дальнейших итераций и разбивка задач по 1–2 часа |
| `docs/ROADMAP_TO_V1.md` | Реалистичный план **от v0.5 до инди-релиза v1.0** и питч-билда под АА/ААА («Агент vs Человек») |
| `docs/bugs.md` | Журнал QA: исправленные дефекты и открытый чек-лист проверок |
| `docs/agents/` | Готовые инструкции для 6 ролей (Оркестратор, Геймдизайнер, Программист, QA, Художник, Звук) |
| `web/` | **Самодостаточная игра v0.5** (HTML/CSS/JS + 28 иллюстраций JPG + 20 RU VO MP3 + процедурный эмбиент WAV) |
| `.github/workflows/pages.yml` | Автодеплой папки `web/` на GitHub Pages при каждом `push` в `main` |
| `.github/workflows/ci.yml` | Автопроверка JS/Python, синхронизации `data_bundle.js` и канона (`verify_build_kit.py`) |
| `01_GDD/` … `10_Localization/` | Полный GDD, библия мира, JSON-БД диалогов/квестов/NFT/шоу, блокауты, локализация RU/EN |
| `08_Asset_Prompts/`, `11_Audio_VO_And_Music/` | Промпты и манифесты медиа (сами файлы лежат в единой папке `web/assets/`, без дублирования) |
| `GODOT4_SCAFFOLD/` | Каркас Godot 4.3+ (сцены, GDScript, JSON). Медиа копируется командой `python3 scripts/sync_media.py` |
| `UE5_SCAFFOLD/` | Каркас Unreal Engine 5.4+ (C++ ядро, `Config/`, `Tools/import_cwo_data.py`) |
| `playable_prototype/` | Компактный эталонный Vertical Slice (3 локации, single-file HTML) |
| `scripts/` | Утилиты: `sync_media.py`, `verify_build_kit.py`, `synth_dawn_motif.py` |

---

## 🛠 Команды разработчика

```bash
# Проверка синтаксиса Web v0.5 и Python-скриптов
node --check web/campaign.js && node --check web/data_bundle.js && node --check web/game.js
python3 -m py_compile web/serve_game.py scripts/sync_media.py

# Пересобрать / проверить синхронизацию web/data_bundle.js с каноническими JSON
python3 scripts/build_data_bundle.py
python3 scripts/build_data_bundle.py --check

# Скопировать медиа из web/assets/ в GODOT4_SCAFFOLD/assets/ и 11_Audio_VO_And_Music/
python3 scripts/sync_media.py

# Запустить валидатор канона и JSON-схем
python3 scripts/verify_build_kit.py
```

---

## 🤖 Быстрый старт для Astra 6 / Codex / любого ИИ-агента
Скопируйте и отправьте агенту:
```text
Подключись к репозиторию https://github.com/Mabus46/CWO (живая сборка: https://mabus46.github.io/CWO/).
Сначала прочитай llms.txt, agent-manifest.json, AGENTS.md, docs/ТЗ.md, docs/mvp.md и docs/bugs.md.
Работай по схеме «Оркестратор → Программист → QA-аудитор» маленькими коммитами.
Перед сдачей каждой задачи запускай scripts/build_data_bundle.py --check и scripts/verify_build_kit.py.
```

---

## ⚖️ Литературная основа, канон и ограничения
- **Первоисточник:** роман **Максима Белякова «CyberWorldOne»** (серия «Король Ангамуа», 2023, 190 стр., ISBN `978-5-532-90787-4`) — [читать на Литрес](https://www.litres.ru/book/maksim-belyakov/cyberworldone-69470254/). Возрастной рейтинг книги на Литрес — `16+`; в игре используется более строгий локальный гейт `18+`.
- **Канон прототипа:** только стр. 1–10 исходного PDF (`02_Narrative_Bible/Narrative_Bible.md`). Сам PDF и папка `uploads/` исключены из репозитория через `.gitignore`.
- **Безопасность:** локальный `18+ Age Gate` (год рождения не сохраняется и никуда не отправляется), `Reduced Veil`, `Offline Memory Mode` по умолчанию (Non-P2W, без данных `SQ_03`, без обещаний доходности), нет реальных брендов и защищённой музыки.
- **Прозрачность медиа:** реплики `vo_01…vo_20` (RU) сгенерированы с автоматически назначенными голосами прототипа (`voice-00…voice-03`); фоновый трек `mus_motif_dawn_ambient_proto.wav` (23.4 с, D major, 82 BPM) — оригинальный процедурный эмбиент.
- **Примечание для Windows / Linux:** чтобы заново собрать сырые 4K-арты, используйте промпты в `08_Asset_Prompts/asset_prompts.md`. В репозитории хранятся сжатые игровые JPG90 (~10 МБ суммарно), чтобы проект быстро клонировался и укладывался в лимиты GitHub.
