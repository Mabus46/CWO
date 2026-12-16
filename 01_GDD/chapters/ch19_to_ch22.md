## Глава 19. Архитектура ИИ противников и боссов (Behavior Trees / Utility AI)

### 19.1. Общая структура UE5 AI (`AIController` + `Blackboard` + `AIPerception`)

Каждая сущность имеет **два контура восприятия**:
1. **Физический (`Sight / Hearing`):** дальность зрения, угол обзора, реакция на звук шагов/гранаты.
2. **Семантический (`SignalLink` к «Тени»):** при активной связи с вышкой враг мгновенно делится координатами Макса с патрулём; установка **Глушителя вышек** или взлом `Deep Trace` разрывает `SignalLink` (иконка разорванной цепи над головой).

| Враг / Босс | Blackboard Ключи | Приоритетные ветки Behavior Tree | Уязвимость / Counterplay |
|---|---|---|---|
| **`ENM_SERVANT_DRONE`** | `TargetActor`, `bSignalLinked`, `ScanCharge`, `bBlinded`, `BeaconTarget` | `If Blinded → HoverStun(3.5s)` → `If BeaconTarget → InvestigateDecoy` → `If LOS → EmitMorokBeam(+2/s)` → `PatrolSpline` | Глушитель, Световая граната, быстрый перехват |
| **`ENM_LIE_ENFORCER`** | `ShieldHP`, `bCanBlock`, `bAlerted`, `LastKnownPos` | `If StealthBehind → VulnerableToTakedown` → `If ShieldHP>0 & Frontal → AdvanceBlock` → `ComboMelee` → `ThrowFearGrenade(CD 18s)` | Обход за спину, «Зеркало правды» (мгновенно снимает щит) |
| **`ENM_PHANTOM_ECHO`** | `bVisibleToPlayer`, `MorokThreshold` | `SpawnIf(Morok>=60)` → `ApproachQuietly` → `DrainClarity(-12)` → `DieOnSolarRay()` | 1 применение «Солнечного луча» |
| **`BOSS_VS_HERALD_PRISM`** | `Phase(1..3)`, `FakeHP`, `RealHP`, `ActiveFuses`, `bLiveHackReady` | Phase 1: лазерные дуги + вызов 1 дрона → Phase 2: 3 голограммы (истинный стоит на чёрной плите, RealHP только на потолке!) → Phase 3: волны Морока + открыт терминал взлома | Фьюзы, «Зеркало правды», взлом `Ядра эфира` |
| **Саманта (Акт 3)** | `EyesOpenMask[5]`, `Trucescore`, `bTruceOffered` | Управление 5 глазами: закрытие каждого слоя меняет арену (тепло, иллюзии, звук, сеть, договор) | «Зеркало правды», аргументы из `SQ_05` |
| **Джо Блэк (Акт 4)** | `Phase(1..4)`, `TrueCopyIdx`, `LiveViewerSupport` | Фаза 1: трость/речь → Фаза 2: копии (у истинного вставной глаз!) → Фаза 3: пушки Спасителя → Фаза 4: 5-м демон (множитель урона = `0.5 + CWO/100`) | «Зеркало правды», отключение пушек, высокий `CWO` |

---

## Глава 20. Контракты Backend API, WebSocket и схема базы данных (Post-VS)

> **Принцип Zero-Trust и Offline-First:** игра никогда не требует обязательной авторизации для прохождения одиночной кампании.

### 20.1. REST / WebSocket эндпоинты (Go/Fastify)

| Метод / Протокол | Путь | Назначение | Rate Limit / Защита |
|---|---|---|---|
| `POST` | `/v1/sessions/anonymous` | Получение короткоживущего JWT без PII (только `age_gate_verified: true`) | 10 req/min/IP |
| `POST` | `/v1/cwo/episodes` | Отправка обезличенной сводки смонтированного выпуска (слоты, `edit_action`, `cwo_delta`) | 30 req/min; JSON Schema validate |
| `GET` | `/v1/cwo/stats/global` | Агрегированные проценты выборов сообщества (*«64% скрыли лицо»*) | Кэш Redis 60 с |
| `WSS` | `/v1/cwo/stream` | Подписка на живые события шоу-мета-режима (дельта, отмодерированные карточки) | Max 1 msg/s на клиента; heartbeat 30 с |
| `POST` | `/v1/nft/mock-export` | Генерация подписанного JSON для `testnet` (только при opt-in игрока) | 5 req/min; стоп-фильтр PII |

### 20.2. Схема PostgreSQL (упрощённый DDL)

```sql
CREATE TABLE cwo_episodes (
    episode_uuid   UUID PRIMARY KEY,
    anon_hash      CHAR(64) NOT NULL,           -- salted SHA-256, не связан с личностью
    quest_id       VARCHAR(48) NOT NULL,
    cwo_before     SMALLINT CHECK (cwo_before BETWEEN 0 AND 100),
    cwo_after      SMALLINT CHECK (cwo_after  BETWEEN 0 AND 100),
    slot_summary   JSONB NOT NULL,              -- [{slot, edit_action, clip_tag}]
    threshold_50   BOOLEAN NOT NULL DEFAULT FALSE,
    moderation_ok  BOOLEAN NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE choice_aggregates (
    quest_id       VARCHAR(48) NOT NULL,
    outcome_id     VARCHAR(64) NOT NULL,
    total_count    BIGINT NOT NULL DEFAULT 0,
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (quest_id, outcome_id)
);
```

### 20.3. Политика хранения данных и безопасности
- **Zero PII Policy:** запрещены поля `email`, `phone`, `real_name`, `birth_date` (возраст проверяется на клиенте локально!), `child_data`, `device_serial`.
- **Логи:** хранение агрегированных логов безопасности — не более 30 дней; ротация ключей подписи JWT каждые 24 часа.
- **Отказоустойчивость:** при недоступности API клиент за `≤ 1.5 с` переключается в `offline_sim` без всплывающего блокирующего окна.

---

## Глава 21. Стандарты продакшена Unreal Engine 5 и пайплайн

### 21.1. Соглашение об именовании ассетов UE5

| Тип ассета | Префикс | Пример |
|---|---|---|
| Static Mesh | `SM_` | `SM_Prop_GildedFrame_C1` |
| Skeletal Mesh | `SK_` | `SK_Char_JoeBlack_Human` |
| Material / Instance | `M_` / `MI_` | `MI_VFX_VeilGlitch_HUD` |
| Texture | `T_` (`_D/_N/_ORM/_E`) | `T_Frame_C3_Tree_D` |
| Niagara System | `NS_` | `NS_SolarRay_Pulse` |
| Blueprint / Widget | `BP_` / `WBP_` | `WBP_CWO_EditBooth` |
| StringTable | `ST_` | `ST_CWO_CORE_VS` |
| Sound / MetaSound | `SW_` / `MS_` | `MS_Adaptive_DawnVeil` |

### 21.2. Архитектура материалов «Свет против Морока»
- Единая **Material Parameter Collection (`MPC_Perception`)** с глобальными скалярами: `LightLevel`, `MorokLevel`, `ClarityIndex`, `ReducedVeilAccessibility`.
- Любой диегетический экран, маркер и стена Цитадели подписываются на `MPC_Perception` → плавное перетекание из холодного неоново-фиолетового в тёплый золотой контур при срабатывании «Солнечного луча» без пересборки сцены!
- Для 4 «карт памяти» — специальный шейдер **unlit paper emission** внутри освещённой **PBR золочёной рамы**, чтобы рисунки визуально «светились правдой» даже в самых тёмных залах.

### 21.3. CI/CD и автоматические ворота качества (Quality Gates)
1. **Commit check (< 3 мин):** JSON Schema Draft 2020-12 для всех баз данных + линтер стоп-слов + проверка паритета ключей `RU/EN`.
2. **Nightly build:** упаковка Win64 Development + автоматический прогон `TC_CORE_01/04/07`, `TC_SHOW_01/04/05`, `TC_NFT_02/03/04`, `TC_PERF_02` (тайминг загрузки локаций).
3. **Milestone Release Candidate:** ручное прохождение `Age Gate 18+`, аудит музыковеда, проверка флагов/брендов на скриншотах, внешний плейтест ≥ 15 чел.

---

## Глава 22. Полная матрица трассируемости требований ТЗ

| Раздел ТЗ | Требование | Покрытие в документах и JSON | Проверка QA |
|---|---|---|---|
| §1 | 20–30ч сюжет / 40+ с побочными, UE5, PC→консоли, RU/EN, 18+ | GDD гл. 1, 3, 10; `quests_database.json`; `localization_plan_ru_en.md` | `TC_LOC_01/02`, `TC_SAFE_01` |
| §2 | 5 столпов (Свет/Морок, Правда, Шоу, Континенты, NFT как память) | GDD гл. 1.3, 4–6, 13 | `TC_CORE_01..08`, `TC_NFT_01` |
| §3 | Ограничения 18+, без секса/ядов/брендов/политики/песни/ROI | GDD гл. 2.2–2.3; `asset_prompts.json` negative prompt; `nft_spec.md` | `TC_SAFE_01..05`, `TC_NFT_03` |
| §4 | Лор Ледяного круга, пророчество, Джо Блэк, Саманта, Солнцев, Орлов, Дэвис, 4 рисунка | `Narrative_Bible.md` (полный аудит PDF стр. 1–10!) | `TC_CANON_01..03` |
| §5 | Акты 0–4, 4 континента, Солнечный город, финал шоу | GDD гл. 3.2, 5.3–5.4, 8, 13; `quests_database.json` | `TC_CORE_06`, `TC_CANON_02` |
| §6–8 | Core loop, Свет/Морок, 3 уровня взлома, Lie Seals, бой/стелс, шоу `50 CWO`, NFT | GDD гл. 4–6, 14, 16–19; `04_NFT_*`; `05_Show_*` | `TC_HACK_01..05`, `TC_SHOW_01..05` |
| §9 | 8 основных квестов + 7 побочных линий | `quests_database.json` (15 квестов с RU/EN) | Schema check + `TC_CANON_03` |
| §10–11 | Визуальный стиль, диегетический HUD, IP-безопасный лейтмотив | GDD гл. 9, 21.2; `asset_prompts.json` | `TC_SAFE_02..04` |
| §12 | UE5, Go/Node + PostgreSQL + Redis + WS, Age Gate, zero-PII телеметрия, 60/30 FPS, ≤15 с | GDD гл. 10, 20–21 | `TC_PERF_01/02`, `TC_SEC_01/02` |
| §13 | 10 обязательных артефактов + assumptions/risks/acceptance | Весь репозиторий `/home/user/cyberworldone/` + `README.md` | Автоматический валидатор |
| §14–15 | Vertical slice 30–45 мин, 3 локи, 2 врага, 1 босс, взлом, шоу, NFT-мок, риски | `06_Blockouts/`, `07_Vertical_Slice/`, GDD гл. 11.2 | Все `TC_*` |
