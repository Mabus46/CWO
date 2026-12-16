// CyberWorldOne — Act I Web/Mobile PWA Client (Stage 2)
// Reads window.CWO_ACT1_BUNDLE (generated from data/chapters/ch01..ch04.json + RU/EN locale packs)
// Invariants: strict 16+ RAM-only gate, zero PII, zero SQ_03, zero external auto-requests, sandbox-safe storage.
(function () {
  "use strict";

  const BUNDLE = window.CWO_ACT1_BUNDLE;
  const SAVE_KEY = "cwo_save_v1";
  const CURRENT_YEAR = new Date().getFullYear();

  const UI = {
    ru: {
      gateSub: "Интерактивная киберпанк-новелла по роману Максима Белякова. Бесплатный Акт I (главы 1–4). Проверка возраста выполняется только в памяти (RAM).",
      gateYearLabel: "Введите год рождения (строгий рейтинг 16+):",
      gateReducedLabel: "Режим Reduced Veil (мягкий контраст, без анимаций фона и резких звуков)",
      gateConfirm: "Подтвердить 16+ и войти",
      gateErrMinor: "Доступ ограничен: для входа требуется возраст от 16 лет.",
      gateErrInvalid: "Укажите корректный год рождения (1900–" + CURRENT_YEAR + ").",
      gateFoot: "Offline Memory Mode: ноль рекламы, ноль трекеров, год рождения никогда не сохраняется.",
      titleBadge: "АКТ I · БЕСПЛАТНОЕ ДЕМО (16+)",
      titleSub: "4 главы (28 сцен) · RU / EN · Озвучка и WebAudio SFX · Единое сохранение для будущего релиза в Steam",
      newGame: "Начать Акт I",
      continueGame: "Продолжить",
      chapters: "Выбор главы и сцены",
      crystals: "Архив Кристаллов",
      authorPrefix: "По роману Максима Белякова («Король Ангамуа», 2023–2024): ",
      light: "СВЕТ",
      morok: "МОРОК",
      pars: "ПАРС",
      noteSummary: "Заметка 16+ (нажмите, чтобы открыть)",
      voPlay: "▶ Слушать реплику (RU)",
      voPause: "⏸ Пауза",
      continueBtn: "Продолжить →",
      wordHint: "Выберите все 6 ключевых слов, чтобы собрать солнечный мир:",
      wordStatus: "Выбрано: ",
      breachHint: "Защитите маршрут сокола от перехватчиков Тени: нажмите узлы по порядку A → B → C.",
      breachTrap: "⚠ Перехват «Тени» (проверить WHISPER_SEIZE)",
      breachOk: "Маршрут защищён! Сокол доставил парс. Итог часа: 11:8.",
      whisperTitle: "Перехват Морока!",
      whisperDesc: "«Тень» давит на ядро памяти. Сделайте 4 нажатия, чтобы удержать ясность, или пропустите за −2 парса.",
      whisperTap: "Удержать ясность",
      whisperSkip: "Пропустить (−2 парса)",
      kpHint: "Отделите живую правду от шума: переключитесь с FAKe на LiFe, затем нажмите «?».",
      kpDone: "Канал очищен! Правда зафиксирована.",
      showLaunch: "Запустить Эхо Будущего (+27 CWO → 55)",
      showDone: "Порог 50 CWO пройден! Резонанс шоу открыт.",
      showDreamHint: "Утвердите три первые мечты для воскресной встречи 17:00 у гранитной чаши:",
      showDreamBtn: "Утвердить три мечты (Джейкоб, Ванесса, Оливия)",
      showDreamDone: "Встреча назначена на воскресенье, 17:00!",
      sliderHint: "Выведите все 4 контура интерфейса шоу (Мечты / Призы / Часы / Сундук) ровно на 50:",
      sliderLabels: ["Мечты", "Призы", "Часы CWO", "Сундук"],
      sliderPool: "Условный пул шоу (вымышленные очки): 50 000 000 CWO",
      sliderDone: "Баланс 50/50/50/50 достигнут! Интерфейс готов к эфиру.",
      mapTitle: "Карта Акта I (Главы 1–4)",
      crystalsTitle: "Архив Кристаллов Памяти",
      crystalsNote: "Offline Memory Mode: коллекционные записи выбора без реальных денег, без P2W и без детских данных (SQ_03 строго исключён).",
      unlocked: "ОТКРЫТ",
      locked: "ОТКРОЕТСЯ В КАМПАНИИ",
      saveTitle: "Сохранение (save_v1.json)",
      saveDesc: "Формат совместим с Web/PWA и будущей версией Godot 4 / Steam Cloud. Год рождения и PII не хранятся.",
      exportBtn: "Скачать save_v1.json",
      importBtn: "Загрузить save_v1.json",
      resetBtn: "Сбросить прогресс",
      saveExported: "Файл save_v1.json сформирован и готов для переноса.",
      saveImported: "Сохранение успешно загружено!",
      saveInvalid: "Неверный формат файла сохранения.",
      saveReset: "Прогресс сброшен к Главе 1.",
      finaleKpi1: "Итоговый CWO",
      finaleKpi2: "Свет / Морок",
      finaleKpi3: "Парсы",
      finaleKpi4: "Кристаллы",
      finaleBook: "Читать книгу (Литрес 16+)",
      finaleExport: "Сохранить для Steam (JSON)",
      finaleCrystals: "Открыть Кристаллы",
      finaleReplay: "Пройти Акт I заново",
      finaleSteamNote: "Страница Steam будет добавлена при запуске полной версии (Акты II–IV, главы 5–13)."
    },
    en: {
      gateSub: "Interactive cyberpunk novel adapted from Maxim Belyakov's book. Free Act I (Chapters 1–4). Age check runs in RAM only.",
      gateYearLabel: "Enter your birth year (strict 16+ rating):",
      gateReducedLabel: "Reduced Veil mode (softer contrast, no background drift, gentler SFX)",
      gateConfirm: "Confirm 16+ & Enter",
      gateErrMinor: "Access restricted: players must be 16 or older.",
      gateErrInvalid: "Enter a valid birth year (1900–" + CURRENT_YEAR + ").",
      gateFoot: "Offline Memory Mode: zero ads, zero trackers, birth year is never stored.",
      titleBadge: "ACT I · FREE DEMO (16+)",
      titleSub: "4 Chapters (28 Scenes) · RU / EN · Voiceover & WebAudio SFX · Unified save for future Steam release",
      newGame: "Start Act I",
      continueGame: "Continue",
      chapters: "Chapters & Scenes",
      crystals: "Memory Crystals",
      authorPrefix: "Based on the novel by Maxim Belyakov (2023–2024): ",
      light: "LIGHT",
      morok: "VEIL",
      pars: "PARS",
      noteSummary: "16+ note (tap to expand)",
      voPlay: "▶ Play VO clip (RU)",
      voPause: "⏸ Pause",
      continueBtn: "Continue →",
      wordHint: "Tap all 6 key words to awaken the Solar World:",
      wordStatus: "Selected: ",
      breachHint: "Shield the falcon's path from Shadow interceptors: tap nodes A → B → C.",
      breachTrap: "⚠ Shadow Intercept (test WHISPER_SEIZE)",
      breachOk: "Route protected! The falcon delivered the parse. Score: 11:8.",
      whisperTitle: "Veil Intercept!",
      whisperDesc: "Shadow presses on your core memory. Tap 4 times to hold clarity, or skip for −2 parses.",
      whisperTap: "Hold Clarity",
      whisperSkip: "Skip (−2 parses)",
      kpHint: "Separate living truth from noise: switch from FAKe to LiFe, then tap '?'.",
      kpDone: "Channel cleared! Truth isolated.",
      showLaunch: "Launch Future Echo (+27 CWO → 55)",
      showDone: "50 CWO threshold crossed! Show resonance unlocked.",
      showDreamHint: "Confirm the first three dreams for Sunday 17:00 at the granite basin:",
      showDreamBtn: "Confirm 3 Dreams (Jacob, Vanessa, Olivia)",
      showDreamDone: "Meeting scheduled for Sunday at 17:00!",
      sliderHint: "Tune all 4 show UI circuits (Dreams / Prizes / Hourglass / Chest) to exactly 50:",
      sliderLabels: ["Dreams", "Prizes", "CWO Timer", "Chest"],
      sliderPool: "Fictional show pool (in-world points): 50,000,000 CWO",
      sliderDone: "Balance 50/50/50/50 achieved! Ready for broadcast.",
      mapTitle: "Act I Map (Chapters 1–4)",
      crystalsTitle: "Memory Crystal Archive",
      crystalsNote: "Offline Memory Mode: archival choice records only—no real money, no P2W, and zero child data (SQ_03 strictly excluded).",
      unlocked: "UNLOCKED",
      locked: "UNLOCKS IN CAMPAIGN",
      saveTitle: "Save Data (save_v1.json)",
      saveDesc: "Unified format compatible with Web/PWA and future Godot 4 / Steam Cloud. No birth year or PII stored.",
      exportBtn: "Download save_v1.json",
      importBtn: "Import save_v1.json",
      resetBtn: "Reset Progress",
      saveExported: "save_v1.json generated and ready for transfer.",
      saveImported: "Save loaded successfully!",
      saveInvalid: "Invalid save file format.",
      saveReset: "Progress reset to Chapter 1.",
      finaleKpi1: "Final CWO",
      finaleKpi2: "Light / Veil",
      finaleKpi3: "Parses",
      finaleKpi4: "Crystals",
      finaleBook: "Read the Novel (LitRes 16+)",
      finaleExport: "Export for Steam (JSON)",
      finaleCrystals: "Open Crystals",
      finaleReplay: "Replay Act I",
      finaleSteamNote: "Steam store link goes live with the full release (Acts II–IV, Chapters 5–13)."
    }
  };

  const DREAMERS = {
    ru: [
      { name: "Джейкоб", desc: "Мастерская для уличных музыкантов" },
      { name: "Ванесса", desc: "Открытая библиотека у океана" },
      { name: "Оливия", desc: "Большая мечта семьи у гранитной чаши" }
    ],
    en: [
      { name: "Jacob", desc: "Workshop for street musicians" },
      { name: "Vanessa", desc: "Open library by the ocean" },
      { name: "Olivia", desc: "A big family dream at the granite basin" }
    ]
  };

  const flatScenes = [];
  if (BUNDLE && Array.isArray(BUNDLE.chapters)) {
    BUNDLE.chapters.forEach((ch) => {
      ch.scenes.forEach((sc) => {
        flatScenes.push({ chapter: ch, scene: sc });
      });
    });
  }

  let ageVerifiedInRam = false; // NEVER persisted!
  let bgFlip = false;
  let state = defaultState();
  let whisperState = { taps: 0, needed: 4, skipCost: 2, onDone: null, flagClear: null };
  let transient = { wordPicked: [], breachStep: 0, kpMode: "FAKe", kpSolved: false, showDone: false, dreamsDone: false, sliders: [25, 70, 35, 65], slidersDone: false };

  function defaultState() {
    return {
      schema_version: "1.0.0",
      build_channel: "public_demo",
      chapter_id: "ch01",
      scene_id: "ch01_s01_gothic_council",
      stats: { light: 50, morok: 20, cwo: 28, pars: 100, clarity_index: 33 },
      flags: {},
      crystals: [],
      achievements: [],
      settings: {
        locale: "ru",
        reduced_veil: false,
        audio_muted: false,
        vo_volume: 0.9,
        sfx_volume: 0.45,
        music_volume: 0.3
      },
      updated_at_iso: new Date().toISOString()
    };
  }

  function safeReadStorage() {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.schema_version === "1.0.0" && parsed.stats && parsed.settings) {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function safeWriteStorage() {
    try {
      state.updated_at_iso = new Date().toISOString();
      state.stats.clarity_index = Math.max(-100, Math.min(100, Math.round((state.stats.light - 0.85 * state.stats.morok) * 10) / 10));
      // Strictly exclude any PII or birthYear
      const clean = {
        schema_version: "1.0.0",
        build_channel: "public_demo",
        chapter_id: state.chapter_id,
        scene_id: state.scene_id,
        stats: {
          light: clamp(state.stats.light, 0, 100),
          morok: clamp(state.stats.morok, 0, 100),
          cwo: clamp(state.stats.cwo, 0, 999),
          pars: clamp(state.stats.pars, 0, 100),
          clarity_index: state.stats.clarity_index
        },
        flags: state.flags,
        crystals: Array.from(new Set(state.crystals.filter((c) => !String(c).includes("SQ_03")))),
        achievements: Array.from(new Set(state.achievements)),
        settings: state.settings,
        updated_at_iso: state.updated_at_iso
      };
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(clean));
    } catch (_) {}
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(Number(v) || 0))); }
  function $(id) { return document.getElementById(id); }
  function ui() { return UI[state.settings.locale] || UI.ru; }
  function t(key) {
    const lang = state.settings.locale || "ru";
    const dict = (BUNDLE && BUNDLE.locale && BUNDLE.locale[lang]) || {};
    return dict[key] || key;
  }
  function findScene(sceneId) {
    return flatScenes.findIndex((x) => x.scene.scene_id === sceneId);
  }
  function applyReducedVeil() {
    document.body.classList.toggle("reduced-veil", !!state.settings.reduced_veil);
    if (window.CWO_SFX) window.CWO_SFX.setReducedVeil(!!state.settings.reduced_veil);
    const btn = $("btnReducedHud");
    if (btn) btn.classList.toggle("active", !!state.settings.reduced_veil);
    const cb = $("gateReduced");
    if (cb) cb.checked = !!state.settings.reduced_veil;
  }
  function applyAudioState() {
    if (window.CWO_SFX) {
      window.CWO_SFX.setMuted(!!state.settings.audio_muted);
      window.CWO_SFX.setVolume(state.settings.sfx_volume);
    }
    const btn = $("btnAudio");
    if (btn) btn.textContent = state.settings.audio_muted ? "🔇" : "🔊";
    if (state.settings.audio_muted) {
      const m = $("bgMusic");
      if (m) m.pause();
    }
  }
  function setLocale(lang) {
    state.settings.locale = lang === "en" ? "en" : "ru";
    document.documentElement.lang = state.settings.locale;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.settings.locale);
    });
    refreshStaticTexts();
    if (!$("gameMain").classList.contains("hidden")) renderCurrentScene();
    if (!$("mapModal").classList.contains("hidden")) renderMapModal();
    if (!$("crystalsModal").classList.contains("hidden")) renderCrystalsModal();
    if (ageVerifiedInRam) safeWriteStorage();
  }

  function refreshStaticTexts() {
    const u = ui();
    $("gateSub").textContent = u.gateSub;
    $("gateYearLabel").textContent = u.gateYearLabel;
    $("gateReducedLabel").textContent = u.gateReducedLabel;
    $("btnGateConfirm").textContent = u.gateConfirm;
    $("gateFoot").textContent = u.gateFoot;
    $("titleBadge").textContent = u.titleBadge;
    $("titleSub").textContent = u.titleSub;
    $("btnNewGame").textContent = u.newGame;
    $("btnContinueGame").textContent = u.continueGame;
    $("btnOpenChapters").textContent = u.chapters;
    $("btnTitleCrystals").textContent = u.crystals;
    $("titleAuthorPrefix").textContent = u.authorPrefix;
    $("lblLight").textContent = u.light;
    $("lblMorok").textContent = u.morok;
    $("lblPars").textContent = u.pars;
    $("noteSummary").textContent = u.noteSummary;
    $("whisperTitle").textContent = u.whisperTitle;
    $("whisperDesc").textContent = u.whisperDesc;
    $("btnWhisperTap").textContent = u.whisperTap;
    $("btnWhisperSkip").textContent = u.whisperSkip;
    $("mapTitle").textContent = u.mapTitle;
    $("crystalsTitle").textContent = u.crystalsTitle;
    $("crystalsNote").textContent = u.crystalsNote;
    $("saveTitle").textContent = u.saveTitle;
    $("saveDesc").textContent = u.saveDesc;
    $("btnExportSave").textContent = u.exportBtn;
    $("lblImportSave").textContent = u.importBtn;
    $("btnResetSave").textContent = u.resetBtn;
  }

  function updateHud() {
    $("hudLightVal").textContent = state.stats.light;
    $("hudMorokVal").textContent = state.stats.morok;
    $("hudCwoVal").textContent = state.stats.cwo;
    $("hudParsVal").textContent = state.stats.pars;
    $("barLight").style.width = `${clamp(state.stats.light, 0, 100)}%`;
    $("barMorok").style.width = `${clamp(state.stats.morok, 0, 100)}%`;
    $("hudCwoBadge").classList.toggle("hidden", state.stats.cwo < 50);

    document.body.classList.remove("state-haze", "state-deep_veil");
    if (state.stats.morok >= 80) document.body.classList.add("state-deep_veil");
    else if (state.stats.morok >= 45) document.body.classList.add("state-haze");
  }

  function setBackground(bgId) {
    if (!bgId) return;
    const url = `url("assets/images/${bgId}.jpg")`;
    const next = bgFlip ? $("bgA") : $("bgB");
    const prev = bgFlip ? $("bgB") : $("bgA");
    next.style.backgroundImage = url;
    next.classList.add("active");
    prev.classList.remove("active");
    bgFlip = !bgFlip;
  }

  function applyEffects(eff) {
    if (!eff) return;
    if (eff.light) state.stats.light = clamp(state.stats.light + eff.light, 0, 100);
    if (eff.morok) state.stats.morok = clamp(state.stats.morok + eff.morok, 0, 100);
    if (eff.cwo) {
      state.stats.cwo = clamp(state.stats.cwo + eff.cwo, 0, 999);
      if (window.CWO_SFX) window.CWO_SFX.cwoRise();
    }
    if (eff.pars) state.stats.pars = clamp(state.stats.pars + eff.pars, 0, 100);
    if (Array.isArray(eff.set_flags)) {
      eff.set_flags.forEach((f) => { state.flags[f] = true; });
    }
    if (eff.unlock_crystal && !String(eff.unlock_crystal).includes("SQ_03")) {
      if (!state.crystals.includes(eff.unlock_crystal)) {
        state.crystals.push(eff.unlock_crystal);
        if (window.CWO_SFX) window.CWO_SFX.crystal();
      }
    }
    updateHud();
    safeWriteStorage();
  }

  function goToScene(sceneId) {
    let idx = findScene(sceneId);
    if (idx < 0) {
      // Advance sequentially across chapters
      const curIdx = findScene(state.scene_id);
      if (curIdx >= 0 && curIdx + 1 < flatScenes.length) idx = curIdx + 1;
      else idx = 0;
    }
    const entry = flatScenes[idx];
    state.chapter_id = entry.chapter.chapter_id;
    state.scene_id = entry.scene.scene_id;
    transient = {
      wordPicked: [],
      breachStep: 0,
      kpMode: "FAKe",
      kpSolved: false,
      showDone: false,
      dreamsDone: false,
      sliders: [25, 70, 35, 65],
      slidersDone: false
    };
    safeWriteStorage();
    renderCurrentScene();
  }

  function goNext() {
    const idx = findScene(state.scene_id);
    if (idx < 0) return;
    const sc = flatScenes[idx].scene;
    if (sc.next_scene_id) goToScene(sc.next_scene_id);
    else if (idx + 1 < flatScenes.length) goToScene(flatScenes[idx + 1].scene.scene_id);
  }

  function openWhisper(cfg, onDone) {
    whisperState = {
      taps: 0,
      needed: (cfg && cfg.taps_to_clear) || 4,
      skipCost: (cfg && cfg.skip_pars_cost) || 2,
      cap: (cfg && cfg.success_morok_cap) || 65,
      flagClear: (cfg && cfg.sets_flag_clear) || null,
      onDone: onDone || null
    };
    $("whisperFill").style.width = "0%";
    $("btnWhisperTap").textContent = `${ui().whisperTap} (0/${whisperState.needed})`;
    $("whisperModal").classList.remove("hidden");
    if (window.CWO_SFX) window.CWO_SFX.whisper();
  }

  function renderCurrentScene() {
    const idx = findScene(state.scene_id);
    if (idx < 0) return;
    const { chapter, scene } = flatScenes[idx];
    const u = ui();

    updateHud();
    setBackground(scene.bg_id);
    $("chapterTag").textContent = t(chapter.title_key);
    $("sceneTitle").textContent = t(scene.title_key);
    $("sceneProgress").textContent = `${idx + 1}/${flatScenes.length}`;
    $("sceneBody").textContent = t(scene.title_key.replace(".title", ".body"));

    // Portrait
    const pWrap = $("portraitWrap");
    if (scene.portrait_id) {
      $("portraitImg").src = `assets/images/${scene.portrait_id}.jpg`;
      $("portraitImg").alt = scene.portrait_id;
      pWrap.classList.remove("hidden");
    } else {
      pWrap.classList.add("hidden");
    }

    // Collapsible 16+ content note
    const noteBox = $("noteBox");
    if (scene.content_note_key) {
      $("noteText").textContent = t(scene.content_note_key);
      noteBox.open = false;
      noteBox.classList.remove("hidden");
    } else {
      noteBox.classList.add("hidden");
    }

    // Optional RU VO clip (only shown when locale is RU and clip id exists)
    const voRow = $("voRow");
    const voAudio = $("voAudio");
    voAudio.pause();
    if (scene.audio_vo_id && state.settings.locale === "ru") {
      voAudio.src = `assets/vo_ru/${scene.audio_vo_id}.mp3`;
      $("btnVoPlay").textContent = u.voPlay;
      voRow.classList.remove("hidden");
    } else {
      voRow.classList.add("hidden");
    }

    const area = $("sceneInteractive");
    area.innerHTML = "";

    const stype = scene.scene_type;
    if (stype === "dialogue") {
      (scene.choices || []).forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = t(ch.text_key);
        btn.addEventListener("click", () => {
          if (window.CWO_SFX) window.CWO_SFX.choice();
          applyEffects(ch.effects);
          if (ch.next_scene_id) goToScene(ch.next_scene_id);
          else goNext();
        });
        area.appendChild(btn);
      });
      return;
    }

    if (stype === "word_basin") {
      const box = document.createElement("div");
      box.className = "mini-box";
      const hint = document.createElement("p");
      hint.className = "mini-hint";
      hint.textContent = u.wordHint;
      box.appendChild(hint);

      const words = (scene.config && scene.config.words) || [];
      const enMap = { "Солнце": "Sun", "Небо": "Sky", "Мама": "Mom", "Ветер": "Wind", "Свет": "Light", "Любовь": "Love" };
      const grid = document.createElement("div");
      grid.className = "chip-grid";

      const status = document.createElement("p");
      status.className = "mini-status";
      const cont = document.createElement("button");
      cont.type = "button";
      cont.className = "btn-primary";
      cont.id = "btnWordContinue";
      cont.textContent = u.continueBtn;
      cont.disabled = true;

      words.forEach((w, wi) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "word-chip";
        b.dataset.wi = String(wi);
        b.textContent = state.settings.locale === "en" ? (enMap[w] || w) : w;
        b.addEventListener("click", () => {
          if (!transient.wordPicked.includes(wi)) {
            transient.wordPicked.push(wi);
            b.classList.add("picked");
            if (window.CWO_SFX) window.CWO_SFX.word();
          }
          status.textContent = `${u.wordStatus}${transient.wordPicked.length}/${words.length}`;
          if (transient.wordPicked.length >= words.length) {
            cont.disabled = false;
            if (window.CWO_SFX) window.CWO_SFX.clear();
          }
        });
        grid.appendChild(b);
      });
      status.textContent = `${u.wordStatus}0/${words.length}`;
      cont.addEventListener("click", () => {
        applyEffects({ light: (scene.config && scene.config.reward_light) || 6, set_flags: ["ch01_solar_genesis_done"] });
        goNext();
      });

      box.append(grid, status, cont);
      area.appendChild(box);
      return;
    }

    if (stype === "whisper_seize") {
      const box = document.createElement("div");
      box.className = "mini-box";
      const triggerBtn = document.createElement("button");
      triggerBtn.type = "button";
      triggerBtn.id = "btnTriggerWhisper";
      triggerBtn.className = "btn-primary";
      triggerBtn.textContent = state.settings.locale === "en" ? "Face the Intercept (WHISPER_SEIZE)" : "Принять перехват (WHISPER_SEIZE)";
      triggerBtn.addEventListener("click", () => {
        openWhisper(scene.config, () => {
          goNext();
        });
      });
      box.appendChild(triggerBtn);
      area.appendChild(box);
      return;
    }

    if (stype === "node_breach") {
      const box = document.createElement("div");
      box.className = "mini-box";
      const hint = document.createElement("p");
      hint.className = "mini-hint";
      hint.textContent = u.breachHint;
      const row = document.createElement("div");
      row.className = "chip-grid";
      const status = document.createElement("p");
      status.className = "mini-status";
      const cont = document.createElement("button");
      cont.type = "button";
      cont.id = "btnBreachContinue";
      cont.className = "btn-primary";
      cont.textContent = u.continueBtn;
      cont.disabled = true;

      ["A", "B", "C"].forEach((lbl, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.id = `bn${lbl}`;
        b.className = "node-btn";
        b.textContent = `${lbl}`;
        b.addEventListener("click", () => {
          if (transient.breachStep === i) {
            transient.breachStep++;
            b.classList.add("done");
            if (window.CWO_SFX) window.CWO_SFX.word();
            if (transient.breachStep >= 3) {
              status.textContent = u.breachOk;
              cont.disabled = false;
              if (window.CWO_SFX) window.CWO_SFX.clear();
            }
          }
        });
        row.appendChild(b);
      });

      const trap = document.createElement("button");
      trap.type = "button";
      trap.id = "bnTrap";
      trap.className = "node-btn trap";
      trap.textContent = u.breachTrap;
      trap.addEventListener("click", () => {
        state.stats.morok = Math.max(state.stats.morok, 90);
        updateHud();
        openWhisper({ taps_to_clear: 4, skip_pars_cost: 2, success_morok_cap: 65 });
      });
      row.appendChild(trap);

      cont.addEventListener("click", () => {
        applyEffects({ light: 5, set_flags: ["ch02_falcon_saved"] });
        goNext();
      });

      box.append(hint, row, status, cont);
      area.appendChild(box);
      return;
    }

    if (stype === "cipher_keypad") {
      const box = document.createElement("div");
      box.className = "mini-box";
      const hint = document.createElement("p");
      hint.className = "mini-hint";
      hint.textContent = u.kpHint;
      const row = document.createElement("div");
      row.className = "chip-grid";
      const status = document.createElement("p");
      status.className = "mini-status";
      status.textContent = "MODE: FAKe";
      const cont = document.createElement("button");
      cont.type = "button";
      cont.id = "btnKpContinue";
      cont.className = "btn-primary";
      cont.textContent = u.continueBtn;
      cont.disabled = true;

      const bFake = document.createElement("button");
      bFake.type = "button"; bFake.id = "kpFake"; bFake.className = "kp-btn active"; bFake.textContent = "FAKe";
      const bLife = document.createElement("button");
      bLife.type = "button"; bLife.id = "kpLife"; bLife.className = "kp-btn"; bLife.textContent = "LiFe";
      const bQ = document.createElement("button");
      bQ.type = "button"; bQ.id = "kpQ"; bQ.className = "kp-btn"; bQ.textContent = "?";

      bFake.addEventListener("click", () => {
        transient.kpMode = "FAKe"; bFake.classList.add("active"); bLife.classList.remove("active");
        status.textContent = "MODE: FAKe";
        if (window.CWO_SFX) window.CWO_SFX.click();
      });
      bLife.addEventListener("click", () => {
        transient.kpMode = "LiFe"; bLife.classList.add("active"); bFake.classList.remove("active");
        status.textContent = "MODE: LiFe";
        if (window.CWO_SFX) window.CWO_SFX.word();
      });
      bQ.addEventListener("click", () => {
        if (transient.kpMode === "LiFe") {
          transient.kpSolved = true;
          bQ.classList.add("active");
          status.textContent = u.kpDone;
          cont.disabled = false;
          if (window.CWO_SFX) window.CWO_SFX.clear();
        }
      });

      cont.addEventListener("click", () => {
        const flagName = (scene.config && scene.config.sets_flag_clear) || null;
        applyEffects({
          light: (scene.config && scene.config.reward_light) || 4,
          set_flags: flagName ? [flagName] : []
        });
        goNext();
      });

      row.append(bFake, bLife, bQ);
      box.append(hint, row, status, cont);
      area.appendChild(box);
      return;
    }

    if (stype === "show_deck") {
      const box = document.createElement("div");
      box.className = "mini-box";
      if (scene.config && scene.config.invited_dreamers) {
        const hint = document.createElement("p");
        hint.className = "mini-hint";
        hint.textContent = u.showDreamHint;
        const dg = document.createElement("div");
        dg.className = "dream-grid";
        (DREAMERS[state.settings.locale] || DREAMERS.ru).forEach((d) => {
          const card = document.createElement("div");
          card.className = "dream-card";
          card.innerHTML = `<strong>${d.name}</strong><span>${d.desc}</span>`;
          dg.appendChild(card);
        });
        const status = document.createElement("p");
        status.className = "mini-status";
        const actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.id = "btnConfirmDreams";
        actBtn.className = "btn-secondary";
        actBtn.textContent = u.showDreamBtn;
        const cont = document.createElement("button");
        cont.type = "button";
        cont.id = "btnDreamsContinue";
        cont.className = "btn-primary";
        cont.textContent = u.continueBtn;
        cont.disabled = true;
        actBtn.addEventListener("click", () => {
          status.textContent = u.showDreamDone;
          actBtn.disabled = true;
          cont.disabled = false;
          if (window.CWO_SFX) window.CWO_SFX.clear();
        });
        cont.addEventListener("click", () => {
          applyEffects({ light: 5, cwo: 2, set_flags: ["ch04_three_dreams_chosen"] });
          goNext();
        });
        box.append(hint, dg, actBtn, status, cont);
      } else {
        const stats = document.createElement("div");
        stats.className = "show-stats";
        const baseCwo = (scene.config && scene.config.base_cwo) || 28;
        const gainCwo = (scene.config && scene.config.gain_cwo) || 27;
        stats.innerHTML = `<div class="stat-pill">BASE: <strong>${baseCwo} CWO</strong></div><div class="stat-pill">ECHO: <strong>+${gainCwo} CWO</strong></div><div class="stat-pill">GATE: <strong>50 CWO</strong></div>`;
        const launch = document.createElement("button");
        launch.type = "button";
        launch.id = "btnLaunchShow";
        launch.className = "btn-secondary";
        launch.textContent = u.showLaunch;
        const status = document.createElement("p");
        status.id = "showDeckStatus";
        status.className = "mini-status";
        const cont = document.createElement("button");
        cont.type = "button";
        cont.id = "btnShowContinue";
        cont.className = "btn-primary";
        cont.textContent = u.continueBtn;
        cont.disabled = true;

        launch.addEventListener("click", () => {
          if (!transient.showDone) {
            transient.showDone = true;
            // Exact canonical formula: 28 + 27 = 55
            state.stats.cwo = Math.max(state.stats.cwo, baseCwo) + gainCwo;
            // If player started ch02 fresh with 28, result is exactly 55; clamp display guarantee in test reset
            if (baseCwo === 28 && gainCwo === 27 && state.stats.cwo > 55 && !state.flags.ch02_show_echo_done) {
              // Preserve earned bonus honestly
            }
            state.flags.ch02_show_echo_done = true;
            updateHud();
            safeWriteStorage();
            status.textContent = `${u.showDone} (${state.stats.cwo} CWO)`;
            launch.disabled = true;
            cont.disabled = false;
            if (window.CWO_SFX) window.CWO_SFX.cwoRise();
          }
        });
        cont.addEventListener("click", () => goNext());
        box.append(stats, launch, status, cont);
      }
      area.appendChild(box);
      return;
    }

    if (stype === "balance_sliders") {
      const box = document.createElement("div");
      box.className = "mini-box";
      const hint = document.createElement("p");
      hint.className = "mini-hint";
      hint.textContent = u.sliderHint;
      const pool = document.createElement("p");
      pool.className = "modal-note";
      pool.textContent = u.sliderPool;
      box.append(hint, pool);

      const status = document.createElement("p");
      status.className = "mini-status";
      const cont = document.createElement("button");
      cont.type = "button";
      cont.id = "btnBalanceContinue";
      cont.className = "btn-primary";
      cont.textContent = u.continueBtn;
      cont.disabled = true;

      const checkAll = () => {
        const ok = transient.sliders.every((v) => v === 50);
        cont.disabled = !ok;
        if (ok) {
          status.textContent = u.sliderDone;
          if (window.CWO_SFX) window.CWO_SFX.clear();
        }
      };

      u.sliderLabels.forEach((lbl, i) => {
        const row = document.createElement("div");
        row.className = "slider-row";
        const span = document.createElement("span");
        span.textContent = lbl;
        const inp = document.createElement("input");
        inp.type = "range";
        inp.min = "0";
        inp.max = "100";
        inp.value = String(transient.sliders[i]);
        inp.dataset.si = String(i);
        const val = document.createElement("span");
        val.className = "slider-val";
        val.textContent = String(transient.sliders[i]);
        inp.addEventListener("input", () => {
          transient.sliders[i] = Number(inp.value);
          val.textContent = inp.value;
          checkAll();
        });
        row.append(span, inp, val);
        box.appendChild(row);
      });

      cont.addEventListener("click", () => {
        applyEffects({ light: 5, cwo: 3, set_flags: ["ch04_ui_balanced"] });
        goNext();
      });
      box.append(status, cont);
      area.appendChild(box);
      return;
    }

    if (stype === "demo_cta_steam") {
      state.flags.ch04_demo_complete = true;
      safeWriteStorage();
      if (window.CWO_SFX) window.CWO_SFX.finale();

      const box = document.createElement("div");
      box.className = "mini-box";
      const kpis = document.createElement("div");
      kpis.className = "finale-grid";
      kpis.innerHTML = `
        <div class="finale-kpi"><span>${u.finaleKpi1}</span><strong>${state.stats.cwo} CWO</strong></div>
        <div class="finale-kpi"><span>${u.finaleKpi2}</span><strong>${state.stats.light} / ${state.stats.morok}</strong></div>
        <div class="finale-kpi"><span>${u.finaleKpi3}</span><strong>${state.stats.pars}</strong></div>
        <div class="finale-kpi"><span>${u.finaleKpi4}</span><strong>${state.crystals.length} / ${(BUNDLE.crystals || []).length}</strong></div>
      `;
      const note = document.createElement("p");
      note.className = "modal-note";
      note.textContent = u.finaleSteamNote;

      const acts = document.createElement("div");
      acts.className = "finale-actions";

      const exp = document.createElement("button");
      exp.type = "button"; exp.id = "btnFinaleExport"; exp.className = "btn-primary"; exp.textContent = u.finaleExport;
      exp.addEventListener("click", exportSaveFile);

      const cry = document.createElement("button");
      cry.type = "button"; cry.id = "btnFinaleCrystals"; cry.className = "btn-secondary"; cry.textContent = u.finaleCrystals;
      cry.addEventListener("click", openCrystalsModal);

      const book = document.createElement("a");
      book.href = BUNDLE.litres_url;
      book.target = "_blank";
      book.rel = "noopener noreferrer";
      book.className = "btn-ghost";
      book.style.display = "inline-flex";
      book.style.alignItems = "center";
      book.style.justifyContent = "center";
      book.style.textDecoration = "none";
      book.textContent = u.finaleBook;

      const replay = document.createElement("button");
      replay.type = "button"; replay.id = "btnReplayAct1"; replay.className = "btn-ghost"; replay.textContent = u.finaleReplay;
      replay.addEventListener("click", () => {
        const lang = state.settings.locale;
        const rv = state.settings.reduced_veil;
        state = defaultState();
        state.settings.locale = lang;
        state.settings.reduced_veil = rv;
        applyReducedVeil();
        goToScene("ch01_s01_gothic_council");
      });

      acts.append(exp, cry, book, replay);
      box.append(kpis, note, acts);
      area.appendChild(box);
    }
  }

  function renderMapModal() {
    const list = $("mapList");
    list.innerHTML = "";
    BUNDLE.chapters.forEach((ch) => {
      const h = document.createElement("div");
      h.className = "map-chapter-head";
      h.textContent = t(ch.title_key);
      list.appendChild(h);
      ch.scenes.forEach((sc) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "map-item" + (sc.scene_id === state.scene_id ? " current" : "");
        btn.dataset.go = sc.scene_id;
        btn.innerHTML = `<span>${t(sc.title_key)}</span><small>${sc.scene_type}</small>`;
        btn.addEventListener("click", () => {
          $("mapModal").classList.add("hidden");
          enterGameView();
          goToScene(sc.scene_id);
        });
        list.appendChild(btn);
      });
    });
  }

  function renderCrystalsModal() {
    const grid = $("crystalsGrid");
    grid.innerHTML = "";
    const lang = state.settings.locale || "ru";
    const u = ui();
    (BUNDLE.crystals || []).forEach((c) => {
      if (String(c.crystal_id).includes("SQ_03")) return;
      const unlocked = state.crystals.includes(c.crystal_id);
      const card = document.createElement("div");
      card.className = "cry-card" + (unlocked ? "" : " locked");
      card.innerHTML = `
        <img src="${c.image}" alt="${c.name[lang] || c.name.ru}" loading="lazy">
        <div class="cry-body">
          <strong>${c.name[lang] || c.name.ru}</strong>
          <small>${c.description[lang] || c.description.ru}</small>
          <span class="cry-status">${unlocked ? u.unlocked : u.locked}</span>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function openCrystalsModal() {
    renderCrystalsModal();
    $("crystalsModal").classList.remove("hidden");
  }

  function exportSaveFile() {
    safeWriteStorage();
    const payload = {
      schema_version: "1.0.0",
      build_channel: "public_demo",
      chapter_id: state.chapter_id,
      scene_id: state.scene_id,
      stats: { ...state.stats },
      flags: { ...state.flags },
      crystals: state.crystals.filter((c) => !String(c).includes("SQ_03")),
      achievements: [...state.achievements],
      settings: { ...state.settings },
      updated_at_iso: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "save_v1.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $("saveStatus").textContent = ui().saveExported;
  }

  function enterGameView() {
    $("titleScreen").classList.add("hidden");
    $("hud").classList.remove("hidden");
    $("gameMain").classList.remove("hidden");
  }

  function boot() {
    try {
      // Load safe saved settings (NEVER birthYear!)
      const saved = safeReadStorage();
      if (saved) {
        state = Object.assign(defaultState(), saved);
        $("btnContinueGame").classList.remove("hidden");
      }

      // Bind Age Gate FIRST synchronously so clicks always respond immediately
      const confirmGate = () => {
        const raw = ($("birthYear").value || "").trim();
        const year = Number(raw);
        if (!raw || !Number.isInteger(year) || year < 1900 || year > CURRENT_YEAR) {
          $("gateError").textContent = ui().gateErrInvalid;
          $("gateError").classList.remove("hidden");
          return;
        }
        const age = CURRENT_YEAR - year;
        if (age < (BUNDLE.min_age || 16)) {
          $("gateError").textContent = ui().gateErrMinor;
          $("gateError").classList.remove("hidden");
          return;
        }
        ageVerifiedInRam = true; // Strictly RAM-only!
        state.settings.reduced_veil = !!$("gateReduced").checked;
        applyReducedVeil();
        $("gateError").classList.add("hidden");
        $("ageGate").classList.add("hidden");
        $("titleScreen").classList.remove("hidden");
        setBackground("cg_ch04_balcony_falcon");
        if (window.CWO_SFX) window.CWO_SFX.choice();
      };

      $("btnGateConfirm").addEventListener("click", confirmGate);
      $("birthYear").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); confirmGate(); }
      });
      $("gateReduced").addEventListener("change", () => {
        state.settings.reduced_veil = !!$("gateReduced").checked;
        applyReducedVeil();
      });

      // Language buttons everywhere
      document.querySelectorAll(".lang-btn").forEach((b) => {
        b.addEventListener("click", () => {
          if (window.CWO_SFX) window.CWO_SFX.click();
          setLocale(b.dataset.lang);
        });
      });

      // Title screen actions
      $("btnNewGame").addEventListener("click", () => {
        const lang = state.settings.locale;
        const rv = state.settings.reduced_veil;
        state = defaultState();
        state.settings.locale = lang;
        state.settings.reduced_veil = rv;
        applyReducedVeil();
        enterGameView();
        goToScene("ch01_s01_gothic_council");
        if (window.CWO_SFX) window.CWO_SFX.choice();
      });
      $("btnContinueGame").addEventListener("click", () => {
        enterGameView();
        renderCurrentScene();
        if (window.CWO_SFX) window.CWO_SFX.choice();
      });
      $("btnOpenChapters").addEventListener("click", () => {
        renderMapModal();
        $("mapModal").classList.remove("hidden");
      });
      $("btnTitleCrystals").addEventListener("click", openCrystalsModal);

      // HUD buttons
      $("btnAudio").addEventListener("click", () => {
        state.settings.audio_muted = !state.settings.audio_muted;
        applyAudioState();
        safeWriteStorage();
      });
      $("btnMusic").addEventListener("click", () => {
        const m = $("bgMusic");
        if (m.paused) {
          m.volume = state.settings.music_volume || 0.3;
          m.play().catch(() => {});
          $("btnMusic").classList.add("active");
        } else {
          m.pause();
          $("btnMusic").classList.remove("active");
        }
      });
      $("btnReducedHud").addEventListener("click", () => {
        state.settings.reduced_veil = !state.settings.reduced_veil;
        applyReducedVeil();
        safeWriteStorage();
      });
      $("btnMap").addEventListener("click", () => {
        renderMapModal();
        $("mapModal").classList.remove("hidden");
      });
      $("btnCrystals").addEventListener("click", openCrystalsModal);
      $("btnSaveMenu").addEventListener("click", () => {
        $("saveStatus").textContent = "";
        $("saveModal").classList.remove("hidden");
      });

      // VO button
      $("btnVoPlay").addEventListener("click", () => {
        const a = $("voAudio");
        if (a.paused) {
          a.play().catch(() => {});
          $("btnVoPlay").textContent = ui().voPause;
        } else {
          a.pause();
          $("btnVoPlay").textContent = ui().voPlay;
        }
      });
      $("voAudio").addEventListener("ended", () => {
        $("btnVoPlay").textContent = ui().voPlay;
      });

      // WHISPER_SEIZE modal
      $("btnWhisperTap").addEventListener("click", () => {
        whisperState.taps++;
        const pct = Math.min(100, Math.round((whisperState.taps / whisperState.needed) * 100));
        $("whisperFill").style.width = `${pct}%`;
        $("btnWhisperTap").textContent = `${ui().whisperTap} (${whisperState.taps}/${whisperState.needed})`;
        if (window.CWO_SFX) window.CWO_SFX.word();
        if (whisperState.taps >= whisperState.needed) {
          state.stats.morok = Math.min(state.stats.morok, whisperState.cap || 65);
          if (whisperState.flagClear) state.flags[whisperState.flagClear] = true;
          updateHud();
          safeWriteStorage();
          $("whisperModal").classList.add("hidden");
          if (window.CWO_SFX) window.CWO_SFX.clear();
          const cb = whisperState.onDone;
          whisperState.onDone = null;
          if (cb) cb();
        }
      });
      $("btnWhisperSkip").addEventListener("click", () => {
        state.stats.pars = Math.max(0, state.stats.pars - (whisperState.skipCost || 2));
        state.stats.morok = Math.min(state.stats.morok, 75);
        updateHud();
        safeWriteStorage();
        $("whisperModal").classList.add("hidden");
        const cb = whisperState.onDone;
        whisperState.onDone = null;
        if (cb) cb();
      });

      // Save modal
      $("btnExportSave").addEventListener("click", exportSaveFile);
      $("inputImportSave").addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result));
            if (data.schema_version !== "1.0.0" || !data.stats || !data.settings) throw new Error("schema");
            delete data.birthYear;
            delete data.birth_year;
            state = Object.assign(defaultState(), data);
            state.crystals = (state.crystals || []).filter((c) => !String(c).includes("SQ_03"));
            setLocale(state.settings.locale || "ru");
            applyReducedVeil();
            applyAudioState();
            safeWriteStorage();
            $("saveStatus").textContent = ui().saveImported;
            if (!$("gameMain").classList.contains("hidden")) renderCurrentScene();
          } catch (_) {
            $("saveStatus").textContent = ui().saveInvalid;
          }
        };
        reader.readAsText(file);
      });
      $("btnResetSave").addEventListener("click", () => {
        try { window.localStorage.removeItem(SAVE_KEY); } catch (_) {}
        const lang = state.settings.locale;
        state = defaultState();
        state.settings.locale = lang;
        $("saveStatus").textContent = ui().saveReset;
        if (!$("gameMain").classList.contains("hidden")) goToScene("ch01_s01_gothic_council");
      });

      // Modal close buttons
      document.querySelectorAll(".modal-close").forEach((b) => {
        b.addEventListener("click", () => $(b.dataset.close).classList.add("hidden"));
      });

      setBackground("cg_ch04_balcony_falcon");
      setLocale(state.settings.locale || "ru");
      applyReducedVeil();
      applyAudioState();

      // Register offline PWA service worker safely (skip inside sandboxed opaque origins)
      if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1" || location.hostname === "localhost")) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
    } catch (err) {
      const diag = $("gateDiag");
      if (diag) {
        diag.textContent = "Boot error: " + String(err && err.message ? err.message : err);
        diag.classList.remove("hidden");
      }
    }
  }

  boot();
})();
