// CyberWorldOne v0.5 — Web-First Indie Narrative RPG Engine
// Exact parity with UE5.4+ & Godot 4.3+: CI = Light - 0.85*Morok, 28 -> 55 CWO, Offline Memory Mode ON, SQ_03 excluded.

(() => {
  const SAVE_KEY = 'cwo_indie_v05_save';
  const TRUTH_WEIGHTS = { SHOW_RAW: 1.0, ADD_CONTEXT: 1.25, BLUR_IDENTITY: 0.95, CUT: 0.0, DRAMATIZE: 0.65 };

  const I18N = {
    ru: {
      hudLight: 'СВЕТ', hudMorok: 'МОРОК', hudPars: 'ПАРСЫ',
      titleKicker: 'INDIE NARRATIVE RPG · VERTICAL CUT v0.5 · OFFLINE-FIRST',
      titleSub: 'Контраст детского рисунка в золотой раме и холодной кибер-цитадели. 28 иллюстраций, 20 реплик RU озвучки, полная дуга от Акта 0 до финала с Джо Блэком.',
      btnNew: 'Начать кампанию', btnContinue: 'Продолжить сохранение', btnChapters: 'Карта глав',
      titleAuthor: 'По роману Максима Белякова «CyberWorldOne» (серия «Король Ангамуа», 2023)',
      titleBookLink: 'Литрес ↗',
      titleFoot: 'Канон: CyberWorldOne.pdf (стр. 1–10). Озвучка voice-00…03 назначена автоматически для прототипа. Музыка: оригинальный процедурный эмбиент.',
      gateTitle: 'Проверка возраста (18+)',
      gateDesc: 'Психологический киберпанк-триллер: темы манипуляции, принуждения и угроз, без откровенного контента, инструкций по взлому или реальных наркотиков. Год рождения проверяется строго локально в памяти браузера и никуда не отправляется и не сохраняется.',
      gateYearLabel: 'Год рождения:', gateReducedLabel: 'Включить щадящий режим восприятия (Reduced Veil)',
      gateConfirm: 'Подтвердить 18+ и войти', gateBad: 'Доступ разрешён только пользователям 18+.',
      whisperTitle: 'ПЕРЕХВАТ ШЁПОТА (МОРОК ≥ 90)',
      whisperDesc: '«Тень» давит на восприятие. Нажми 4 раза «Вспомнить Солнце», чтобы вернуть ясность (отказ: -2 парса).',
      whisperTap: '☀ Вспомнить Солнце', whisperSkip: 'Отпустить (-2 парса)',
      crystalsTitle: '💎 Архив Кристаллов Памяти (Offline · Non-P2W)',
      crystalsSub: 'Offline Memory Mode ВКЛ по умолчанию. Кристаллы не дают боевых преимуществ, не запирают контент, не обещают доход и не содержат данных SQ_03 (детей).',
      btnExportJson: 'Скачать журнал JSON', btnResetSave: 'Сбросить сохранение',
      mapTitle: '🗺 Карта глав кампании (Акт 0 → Финал)',
      mapSub: 'Можно пройти линейно либо перейти к любой главе для плейтеста и проверки сцен.',
      states: { CLARITY: 'ЯСНОСТЬ', HAZE: 'ДЫМКА', DISTORTION: 'ИСКАЖЕНИЕ', DEEP_VEIL: 'ГЛУБОКИЙ МОРОК', WHISPER_SEIZE: 'ПЕРЕХВАТ' },
      tactics: { believe: 'Доверие', doubt: 'Сомнение', expose: 'Разоблачить', record_show: 'В эфир', neutral: 'Далее' },
      lieSealed: 'ПЕЧАТЬ ЛЖИ ОБНАРУЖЕНА', lieRevealed: 'ЗЕРКАЛО ПРАВДЫ: ПЕЧАТЬ СЛОМАНА', mirrorBtn: '🪞 Зеркало правды (M)',
      voPlay: '▶ Озвучка RU', voStop: '■ Стоп', contBtn: 'Продолжить →',
    },
    en: {
      hudLight: 'LIGHT', hudMorok: 'VEIL', hudPars: 'PARSES',
      titleKicker: 'INDIE NARRATIVE RPG · VERTICAL CUT v0.5 · OFFLINE-FIRST',
      titleSub: 'Naive gilded-frame memory art versus a cold cyber-citadel. 28 illustrations, 20 RU voiceover clips, full arc from Act 0 to Joe Black finale.',
      btnNew: 'Start Campaign', btnContinue: 'Continue Save', btnChapters: 'Chapter Map',
      titleAuthor: 'Based on the novel “CyberWorldOne” by Maxim Belyakov (series “Korol Angamua”, 2023)',
      titleBookLink: 'LitRes ↗',
      titleFoot: 'Canon: CyberWorldOne.pdf (pp. 1–10). Voices voice-00…03 auto-assigned for prototype. Music: original procedural ambient cue.',
      gateTitle: 'Age Gate (18+)',
      gateDesc: 'Psychological cyberpunk thriller covering manipulation, coercion, and threats — zero explicit content, hacking exploits, or drug instructions. Your birth year is checked locally in RAM and never stored or transmitted.',
      gateYearLabel: 'Birth year:', gateReducedLabel: 'Enable Reduced Veil accessibility mode',
      gateConfirm: 'Confirm 18+ & Enter', gateBad: 'Access is restricted to ages 18+.',
      whisperTitle: 'WHISPER SEIZE (VEIL ≥ 90)',
      whisperDesc: 'Shadow overwhelms your perception. Tap "Remember the Sun" 4 times to regain clarity (skip: -2 parses).',
      whisperTap: '☀ Remember the Sun', whisperSkip: 'Let go (-2 parses)',
      crystalsTitle: '💎 Memory Crystals Archive (Offline · Non-P2W)',
      crystalsSub: 'Offline Memory Mode ON by default. Zero combat bonuses, zero content gating, zero yield promises, zero SQ_03 child data.',
      btnExportJson: 'Export JSON Journal', btnResetSave: 'Reset Save',
      mapTitle: '🗺 Campaign Chapter Map (Act 0 → Finale)',
      mapSub: 'Play linearly or jump straight to any chapter for review & playtesting.',
      states: { CLARITY: 'CLARITY', HAZE: 'HAZE', DISTORTION: 'DISTORTION', DEEP_VEIL: 'DEEP VEIL', WHISPER_SEIZE: 'SEIZE' },
      tactics: { believe: 'Trust', doubt: 'Doubt', expose: 'Expose', record_show: 'Air Clip', neutral: 'Next' },
      lieSealed: 'SEAL OF LIE DETECTED', lieRevealed: 'MIRROR OF TRUTH: SEAL SHATTERED', mirrorBtn: '🪞 Mirror of Truth (M)',
      voPlay: '▶ Play RU VO', voStop: '■ Stop', contBtn: 'Continue →',
    },
  };

  let DB = { dialogues: {}, nfts: [], showSample: null };
  let activeBgLayer = 0;
  let whisperTaps = 0;
  let currentVoUrl = null;
  let currentLieRevealed = false;
  let bossState = null;

  const state = {
    lang: 'ru',
    ageOk: false,
    reducedVeil: false,
    voiceAuto: true,
    musicOn: false,
    stepId: 'act0_lab',
    dlgNode: null,
    light: 15,
    morok: 20,
    cwo: 28,
    pars: 100,
    flags: {},
    crystals: [],
    visitedSteps: ['act0_lab'],
    recentClipTags: [],
    liesBroken: 0,
    showCrossed50: false,
  };

  const $ = id => document.getElementById(id);
  const t = () => I18N[state.lang];
  const loc = obj => (obj && typeof obj === 'object' ? (obj[state.lang] || obj.ru || obj.en || '') : String(obj || ''));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function perceptionState() {
    if (state.morok >= 90) return 'WHISPER_SEIZE';
    if (state.morok >= 75) return 'DEEP_VEIL';
    if (state.morok >= 50) return 'DISTORTION';
    if (state.morok >= 25) return 'HAZE';
    return 'CLARITY';
  }
  function clarityIndex() {
    return clamp(state.light - 0.85 * state.morok, -100, 100);
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function saveGame() {
    try {
      const payload = { ...state, ageOk: undefined };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) { return null; }
  }

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t()[key]) el.textContent = t()[key];
    });
    const nextLang = state.lang === 'ru' ? 'EN' : 'RU';
    ['btnLang', 'btnTitleLang', 'btnGateLang'].forEach(id => { if ($(id)) $(id).textContent = nextLang; });
  }

  function updateHUD() {
    const pState = perceptionState();
    document.body.className = `state-${pState.toLowerCase()}${state.reducedVeil ? ' reduced-veil' : ''}`;
    $('hudLightVal').textContent = Math.round(state.light);
    $('hudLightBar').style.width = `${clamp(state.light, 0, 100)}%`;
    $('hudMorokVal').textContent = Math.round(state.morok);
    $('hudMorokBar').style.width = `${clamp(state.morok, 0, 100)}%`;
    $('hudStateTag').textContent = t().states[pState];
    $('hudCwoVal').textContent = state.cwo;
    $('hudCwoBadge').classList.toggle('hidden', state.cwo < 50);
    $('hudCwoPill').classList.toggle('crossed', state.cwo >= 50);
    $('hudParsVal').textContent = state.pars;
    $('hudCrystalCount').textContent = state.crystals.length;
    $('btnReducedVeil').classList.toggle('active', state.reducedVeil);
    $('btnVoiceToggle').classList.toggle('active', state.voiceAuto);
    $('btnMusic').classList.toggle('active', state.musicOn);
    applyStaticI18n();
  }

  function applyDelta(ld = 0, md = 0, cd = 0, pd = 0) {
    state.light = clamp(state.light + ld, 0, 100);
    state.morok = clamp(state.morok + md, 0, 100);
    state.cwo = clamp(state.cwo + cd, 0, 100);
    state.pars = clamp(state.pars + pd, 0, 100);
    if (state.cwo >= 50) state.showCrossed50 = true;
    updateHUD();
    if (state.morok >= 90 && state.stepId !== 'ending') openWhisperSeize();
    saveGame();
  }

  function unlockCrystal(crystalId) {
    if (!crystalId || state.crystals.includes(crystalId)) return;
    // Strict SQ_03 guard
    const meta = DB.nfts.find(x => x.crystal_id === crystalId);
    if (meta && meta.narrative_metadata && meta.narrative_metadata.source_quest_id === 'SQ_03_CHILDREN_OF_FUTURE') return;
    state.crystals.push(crystalId);
    updateHUD();
    saveGame();
    showToast(state.lang === 'ru'
      ? `💎 Кристалл памяти сохранён (offline): ${meta ? loc(meta.name) : crystalId}`
      : `💎 Memory Crystal archived (offline): ${meta ? loc(meta.name) : crystalId}`);
  }

  function setBackground(filename) {
    const url = `url("assets/images/${filename}")`;
    const nextIdx = activeBgLayer === 0 ? 1 : 0;
    const layers = [$('bgLayerA'), $('bgLayerB')];
    if (layers[activeBgLayer].style.backgroundImage === url) return;
    layers[nextIdx].style.backgroundImage = url;
    layers[nextIdx].classList.add('active');
    layers[activeBgLayer].classList.remove('active');
    activeBgLayer = nextIdx;
  }

  function setSideMedia(portrait, artifact) {
    const pCard = $('portraitCard'), aCard = $('artifactCard');
    if (portrait && portrait.img) {
      $('portraitImg').src = `assets/images/${portrait.img}`;
      $('portraitCaption').textContent = loc(portrait);
      pCard.classList.remove('hidden');
    } else {
      pCard.classList.add('hidden');
    }
    if (artifact && artifact.img) {
      $('artifactImg').src = `assets/images/${artifact.img}`;
      $('artifactCaption').textContent = loc(artifact);
      aCard.classList.remove('hidden');
      aCard.onclick = () => {
        $('zoomImg').src = `assets/images/${artifact.img}`;
        $('zoomCaption').textContent = loc(artifact);
        $('zoomModal').classList.remove('hidden');
      };
    } else {
      aCard.classList.add('hidden');
    }
  }

  function playVoice(filename, auto = false) {
    const vp = $('voicePlayer');
    if (!filename) { vp.pause(); currentVoUrl = null; return; }
    const url = `assets/vo_ru/${filename}`;
    currentVoUrl = url;
    if (auto && !state.voiceAuto) return;
    vp.src = url;
    vp.currentTime = 0;
    vp.play().catch(() => {});
    const btn = document.querySelector('.vo-btn');
    if (btn) { btn.classList.add('playing'); btn.textContent = t().voStop; }
  }

  function stopVoice() {
    const vp = $('voicePlayer');
    vp.pause();
    const btn = document.querySelector('.vo-btn');
    if (btn) { btn.classList.remove('playing'); btn.textContent = t().voPlay; }
  }

  function openWhisperSeize() {
    whisperTaps = 0;
    $('whisperProgress').style.width = '0%';
    $('btnWhisperTap').textContent = `${t().whisperTap} (0/4)`;
    $('whisperModal').classList.remove('hidden');
  }

  function getStep(id) {
    return window.CWO_CAMPAIGN.steps.find(s => s.id === id) || window.CWO_CAMPAIGN.steps[0];
  }

  function goToStep(stepId, resetDlg = true) {
    const step = getStep(stepId);
    state.stepId = step.id;
    if (!state.visitedSteps.includes(step.id)) state.visitedSteps.push(step.id);
    if (resetDlg) state.dlgNode = null;
    currentLieRevealed = false;
    bossState = null;
    stopVoice();
    saveGame();
    renderCurrentStep();
  }

  function renderCurrentStep() {
    const steps = window.CWO_CAMPAIGN.steps;
    const idx = steps.findIndex(s => s.id === state.stepId);
    const step = steps[idx] || steps[0];
    $('chapterTag').textContent = step.chapterTag;
    $('chapterTitle').textContent = loc(step.title);
    $('chapterStep').textContent = `${idx + 1} / ${steps.length}`;
    setBackground(step.bg);
    updateHUD();

    const container = $('sceneContent');
    container.innerHTML = '';

    if (step.type === 'dialogue') {
      renderDialogueStep(step, container);
    } else if (step.type === 'story') {
      setSideMedia(step.portrait, step.artifact);
      renderStoryStep(step, container);
    } else if (step.type === 'minigame_solar') {
      setSideMedia(step.portrait, step.artifact);
      renderSolarMiniGame(step, container);
    } else if (step.type === 'minigame_breach') {
      setSideMedia(step.portrait, step.artifact);
      renderBreachMiniGame(step, container);
    } else if (step.type === 'minigame_show') {
      setSideMedia(step.portrait, step.artifact);
      renderShowDeck(step, container);
    } else if (step.type === 'minigame_keypad') {
      setSideMedia(step.portrait, step.artifact);
      renderKeypadMiniGame(step, container);
    } else if (step.type === 'minigame_water') {
      setSideMedia(step.portrait, step.artifact);
      renderWaterMiniGame(step, container);
    } else if (step.type === 'minigame_pipes') {
      setSideMedia(step.portrait, step.artifact);
      renderPipesMiniGame(step, container);
    } else if (step.type === 'boss_duel') {
      setSideMedia(step.portrait, step.artifact);
      renderBossDuel(step, container);
    } else if (step.type === 'ending') {
      setSideMedia(step.portrait, null);
      renderEnding(step, container);
    }
  }

  function renderDialogueStep(step, root) {
    const dlg = DB.dialogues[step.dialogueId];
    if (!dlg) {
      root.innerHTML = `<p>Dialogue missing: ${step.dialogueId}</p><button class="btn-primary" onclick="location.reload()">Reload</button>`;
      return;
    }
    if (!state.dlgNode || !dlg.nodes[state.dlgNode]) state.dlgNode = dlg.start_node;
    const node = dlg.nodes[state.dlgNode];
    const spMeta = window.CWO_CAMPAIGN.speakerMeta[node.speaker_id] || { ru: node.speaker_id, en: node.speaker_id, portrait: 'char_max_gora.jpg' };
    setSideMedia(step.portrait || { img: spMeta.portrait, ru: spMeta.ru, en: spMeta.en }, step.artifact);

    const voRefKey = `${step.dialogueId}:${state.dlgNode}`;
    const voFile = window.CWO_CAMPAIGN.voByRef[voRefKey] || null;
    const statusCls = `canon-${dlg.canon_status || 'proposal'}`;
    const statusTxt = dlg.canon_status === 'canon' ? (state.lang === 'ru' ? 'КАНОН' : 'CANON') : (state.lang === 'ru' ? 'ПРЕДЛОЖЕНИЕ' : 'PROPOSAL');

    let lieHtml = '';
    if (node.lie_seal) {
      const canAutoReveal = currentLieRevealed || state.light >= (node.lie_seal.reveal_light_min || 99);
      lieHtml = `<div class="lie-box ${canAutoReveal ? 'revealed' : ''}" id="lieBox">
        <div>
          <div class="lie-title">${canAutoReveal ? t().lieRevealed : `${t().lieSealed} · ${node.lie_seal.type.toUpperCase()}`}</div>
          ${canAutoReveal ? `<div class="lie-hint">${loc(node.lie_seal.hint)}</div>` : ''}
        </div>
        ${!canAutoReveal ? `<button class="btn-secondary" id="btnMirrorReveal">${t().mirrorBtn}</button>` : ''}
      </div>`;
    }

    const choicesHtml = node.choices.map((ch, i) => {
      const flagOk = !ch.requires_flag || Boolean(state.flags[ch.requires_flag]);
      const lightOk = !ch.requires_light_min || state.light >= ch.requires_light_min || currentLieRevealed;
      const locked = !flagOk;
      const cls = `choice-btn t-${ch.tactic} ${ch.is_shadow_spoof ? 'spoofed' : ''}`;
      const reqNote = !flagOk
        ? ` [${state.lang === 'ru' ? 'нужен флаг: ' : 'req: '}${ch.requires_flag}]`
        : (!lightOk ? ` [☀ ${ch.requires_light_min}+]` : '');
      return `<button class="${cls}" data-ci="${i}" ${locked ? 'disabled' : ''}>
        <span class="ch-key">${i + 1}</span>
        <span>${loc(ch.text)}${reqNote}</span>
        <span class="ch-tag">${t().tactics[ch.tactic] || ch.tactic}</span>
      </button>`;
    }).join('');

    root.innerHTML = `
      <div class="speaker-row">
        <span class="speaker-name">${loc(spMeta)}</span>
        ${node.emotion ? `<span class="emotion-tag">${node.emotion}</span>` : ''}
        <span class="canon-tag ${statusCls}">${statusTxt}</span>
        ${voFile ? `<button class="vo-btn" id="btnVoPlay">${t().voPlay}</button>` : ''}
      </div>
      <div class="dialogue-text">${loc(node.line)}</div>
      ${lieHtml}
      <div class="choices">${choicesHtml}</div>
      ${dlg.content_note && state.dlgNode === dlg.start_node ? `<details style="margin-top:12px;font-size:11px;color:#7c8aad"><summary style="cursor:pointer">ℹ ${state.lang === 'ru' ? 'Заметка по канону / комплаенсу' : 'Canon / compliance note'}</summary><div style="margin-top:5px">${dlg.content_note}</div></details>` : ''}`;

    if (voFile) {
      $('btnVoPlay').onclick = () => {
        if (!$('voicePlayer').paused && currentVoUrl === `assets/vo_ru/${voFile}`) stopVoice();
        else playVoice(voFile, false);
      };
      playVoice(voFile, true);
    }

    const mir = $('btnMirrorReveal');
    if (mir) mir.onclick = () => {
      currentLieRevealed = true;
      state.liesBroken++;
      applyDelta(3, -3, 0, 0);
      showToast(state.lang === 'ru' ? '🪞 Зеркало правды раскрыло печать лжи!' : '🪞 Mirror of Truth shattered the lie seal!');
      renderCurrentStep();
    };

    root.querySelectorAll('.choice-btn').forEach(btn => {
      btn.onclick = () => {
        const ch = node.choices[Number(btn.dataset.ci)];
        const eff = ch.effects || {};
        if (eff.set_flags) eff.set_flags.forEach(f => state.flags[f] = true);
        applyDelta(eff.light_delta || 0, eff.morok_delta || 0, eff.cwo_delta || 0, 0);
        if (ch.next_node && dlg.nodes[ch.next_node]) {
          state.dlgNode = ch.next_node;
          currentLieRevealed = false;
          renderCurrentStep();
        } else {
          if (step.crystalId) unlockCrystal(step.crystalId);
          goToStep(step.next);
        }
      };
    });
  }

  function renderStoryStep(step, root) {
    root.innerHTML = `
      <div class="speaker-row">
        <span class="speaker-name">${loc(step.speaker)}</span>
        <span class="canon-tag canon-${step.canon || 'canon'}">${state.lang === 'ru' ? 'КАНОН' : 'CANON'}</span>
      </div>
      <div class="dialogue-text">${loc(step.text)}</div>
      <div class="choices">
        ${step.choices.map((c, i) => `<button class="choice-btn" data-si="${i}"><span class="ch-key">${i + 1}</span><span>${loc(c)}</span></button>`).join('')}
      </div>`;
    root.querySelectorAll('.choice-btn').forEach(b => {
      b.onclick = () => {
        const c = step.choices[Number(b.dataset.si)];
        applyDelta(c.light || 0, c.morok || 0, 0, 0);
        goToStep(c.next);
      };
    });
  }

  // MINI-GAME 1: Draw the Solar Circle (PDF p.10)
  function renderSolarMiniGame(step, root) {
    root.innerHTML = `
      <div class="speaker-row">
        <span class="speaker-name">${state.lang === 'ru' ? 'Макс Гора · Детская комната' : 'Max Gora · Memory Room'}</span>
        <span class="canon-tag canon-canon">${state.lang === 'ru' ? 'КАНОН PDF p.10' : 'CANON PDF p.10'}</span>
        <button class="vo-btn" id="btnVoPlay">${t().voPlay}</button>
      </div>
      <div class="dialogue-text">${state.lang === 'ru'
        ? '«Нарисовал солнечный круг и небо вокруг.» Проведи мышкой (или пальцем) по белому листу, чтобы нарисовать золотое солнце — единственный якорь, до которого «Тень» не дотянулась.'
        : '"I drew a solar circle and sky all around." Draw a warm golden circle across the blank sheet to anchor the one memory Shadow could not erase.'}</div>
      <div class="mini-card">
        <canvas id="solarCanvas" width="440" height="220"></canvas>
        <div class="mini-sub" style="text-align:center" id="solarStatus">${state.lang === 'ru' ? 'Нарисовано: 0% (проведи круг)' : 'Progress: 0% (sketch the sun)'}</div>
        <div class="title-btns">
          <button class="btn-primary" id="btnSolarDone" disabled>${state.lang === 'ru' ? '☀ Закрепить воспоминание (+10 Свет)' : '☀ Anchor Memory (+10 Light)'}</button>
        </div>
      </div>`;
    const voFile = window.CWO_CAMPAIGN.voByRef[step.voRef];
    $('btnVoPlay').onclick = () => playVoice(voFile, false);
    playVoice(voFile, true);

    const cv = $('solarCanvas');
    const ctx = cv.getContext('2d');
    ctx.strokeStyle = 'rgba(255,183,3,.28)';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(220, 110, 62, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    let drawing = false, strokes = 0;
    const drawAt = e => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) * (cv.width / r.width);
      const y = (e.clientY - r.top) * (cv.height / r.height);
      const grad = ctx.createRadialGradient(x, y, 2, x, y, 18);
      grad.addColorStop(0, 'rgba(255,183,3,0.92)');
      grad.addColorStop(1, 'rgba(255,136,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fill();
      strokes++;
      const pct = Math.min(100, Math.round(strokes * 3.5));
      $('solarStatus').textContent = state.lang === 'ru' ? `Нарисовано: ${pct}%` : `Progress: ${pct}%`;
      if (pct >= 100) $('btnSolarDone').disabled = false;
    };
    cv.onpointerdown = e => { drawing = true; drawAt(e); };
    cv.onpointermove = e => { if (drawing) drawAt(e); };
    window.addEventListener('pointerup', () => { drawing = false; }, { once: false });

    $('btnSolarDone').onclick = () => {
      state.flags.childhood_light_anchored = true;
      applyDelta(10, -6, 0, 0);
      unlockCrystal(step.crystalId);
      goToStep(step.next);
    };
  }

  // MINI-GAME 2: Abstract Shadow Breach (zero real CLI exploits!)
  function renderBreachMiniGame(step, root) {
    const done = { A: false, B: false, C: false };
    root.innerHTML = `
      <div class="mini-card">
        <div class="mini-title">${state.lang === 'ru' ? '⚡ Абстрактный обход вышки (Shadow Breach)' : '⚡ Abstract Relay Bypass (Shadow Breach)'}</div>
        <div class="mini-sub">${state.lang === 'ru'
          ? 'Отключи 3 узла ретрансляции в порядке A → B → C (чисто символическая механика, без реальных команд взлома). Осторожно: узел «Сервис-фейк» наводит Морок.'
          : 'Disconnect the 3 relay nodes in order A → B → C (purely symbolic puzzle, zero real exploits). Beware the spoofed trap node.'}</div>
        <div class="breach-row">
          <button class="node-btn" id="bnA">${state.lang === 'ru' ? 'Узел A · Питание' : 'Node A · Power'}</button>
          <button class="node-btn spoof" id="bnTrap">${state.lang === 'ru' ? '⚠ Сервис-фейк' : '⚠ Spoof Trap'}</button>
          <button class="node-btn" id="bnB">${state.lang === 'ru' ? 'Узел B · Эфир' : 'Node B · Signal'}</button>
          <button class="node-btn" id="bnC">${state.lang === 'ru' ? 'Узел C · Частота' : 'Node C · Carrier'}</button>
        </div>
        <div id="breachMsg" class="mini-sub" style="text-align:center"></div>
        <div class="title-btns"><button class="btn-primary" id="btnBreachGo" disabled>${t().contBtn}</button></div>
      </div>`;
    const check = () => { if (done.A && done.B && done.C) { $('btnBreachGo').disabled = false; $('breachMsg').textContent = state.lang === 'ru' ? 'Вышка очищена! Переходим к студии CWO-01.' : 'Relay cleared! Entering Studio CWO-01.'; } };
    $('bnA').onclick = () => { done.A = true; $('bnA').classList.add('done'); applyDelta(2, -1, 0, 0); check(); };
    $('bnB').onclick = () => { if (!done.A) return showToast(state.lang === 'ru' ? 'Сначала узел A!' : 'Clear Node A first!'); done.B = true; $('bnB').classList.add('done'); applyDelta(2, -1, 0, 0); check(); };
    $('bnC').onclick = () => { if (!done.B) return showToast(state.lang === 'ru' ? 'Сначала узел B!' : 'Clear Node B first!'); done.C = true; $('bnC').classList.add('done'); applyDelta(3, -2, 4, 0); check(); };
    $('bnTrap').onclick = () => { applyDelta(-2, 10, 0, 0); $('breachMsg').textContent = state.lang === 'ru' ? 'Ловушка «Тени»! +10 Морок.' : 'Shadow spoof trap! +10 Veil.'; };
    $('btnBreachGo').onclick = () => { state.flags.tower_hacked = true; goToStep(step.next); };
  }

  // MINI-GAME 3: Exact CWO 50+ Broadcast Editing Deck (28 + 27 = 55)
  function renderShowDeck(step, root) {
    const clips = [
      { id: 'CLIP_VS_01', tag: 'solar', impact: 6, ru: 'Солнечный рисунок (6)', en: 'Solar Drawing (6)' },
      { id: 'CLIP_VS_03', tag: 'spark', impact: 7, ru: 'Свидетельство Нины (7)', en: "Nina's Testimony (7)" },
      { id: 'CLIP_VS_06', tag: 'boss',  impact: 9, ru: 'Крах «Призмы» (9)', en: 'Prism Broken (9)' },
    ];
    const actions = [
      ['SHOW_RAW', 'SHOW_RAW (×1.00)'],
      ['BLUR_IDENTITY', 'BLUR_IDENTITY (×0.95)'],
      ['ADD_CONTEXT', 'ADD_CONTEXT (×1.25)'],
      ['DRAMATIZE', 'DRAMATIZE (×0.65, +Морок)'],
      ['CUT', 'CUT (×0.00)'],
    ];
    root.innerHTML = `
      <div class="mini-card">
        <div class="mini-title">${state.lang === 'ru' ? '📡 Монтажный стол шоу CyberWorldOne (порог 50 CWO)' : '📡 CyberWorldOne Editing Deck (50 CWO Gate)'}</div>
        <div class="mini-sub">${state.lang === 'ru'
          ? 'Точная формула из UE5 и Godot 4. Совет: SHOW_RAW + BLUR_IDENTITY + ADD_CONTEXT даёт +27 → 55 CWO (если старт 28).'
          : 'Exact formula from UE5 & Godot 4. Tip: SHOW_RAW + BLUR_IDENTITY + ADD_CONTEXT gives +27 → 55 CWO (from 28).'}</div>
        <div class="slot-grid">
          ${clips.map((c, i) => `<div class="slot-box">
            <strong>${loc(c)}</strong>
            <select id="slotAct${i}">${actions.map(([v, l], ai) => `<option value="${v}" ${ai === i ? 'selected' : ''}>${l}</option>`).join('')}</select>
          </div>`).join('')}
        </div>
        <div class="title-btns">
          <button class="btn-primary" id="btnAirShow">${state.lang === 'ru' ? '● ВЫПУСТИТЬ В ЭФИР' : '● AIR BROADCAST'}</button>
          <button class="btn-ghost hidden" id="btnShowNext">${t().contBtn}</button>
        </div>
        <div id="showResult" class="rx-feed"></div>
      </div>`;
    $('btnAirShow').onclick = () => {
      let baseImp = 0, twSum = 0, dram = 0, cut = 0, ld = 0, md = 0;
      clips.forEach((c, i) => {
        const act = $(`slotAct${i}`).value;
        baseImp += c.impact;
        twSum += TRUTH_WEIGHTS[act];
        if (act === 'SHOW_RAW') ld += 2;
        if (act === 'ADD_CONTEXT') { ld += 4; md -= 2; }
        if (act === 'BLUR_IDENTITY') ld += 1;
        if (act === 'CUT') { ld -= 2; md += 5; cut++; }
        if (act === 'DRAMATIZE') { ld -= 5; md += 8; dram++; }
      });
      const delta = Math.round(baseImp * (twSum / 3) * 1.15 + 6 * dram - 4 * cut);
      const prev = state.cwo;
      applyDelta(ld, md, delta, 0);
      const crossed = state.cwo >= 50;
      $('showResult').innerHTML = `
        <div class="rx-item future_echo"><strong>CWO: ${prev} ${delta >= 0 ? '+' : ''}${delta} = ${state.cwo} ${crossed ? '★ 50+ UNLOCKED!' : ''}</strong></div>
        <div class="rx-item"><strong>Citizen:</strong> ${state.lang === 'ru' ? 'Подождите… на моей карте эта вышка тоже отмечена как «неактивная»!' : 'Wait… my map marks that relay tower as offline too!'}</div>
        <div class="rx-item shadow_bot"><strong>Shadow Bot:</strong> ${state.lang === 'ru' ? '[АВТО-МЕТКА]: Оптическое искажение. Вернитесь в канал спокойствия.' : '[AUTO-TAG]: Optical glitch. Return to serenity feed.'}</div>
        ${crossed ? `<div class="rx-item future_echo"><strong>Future Echo [50 CWO]:</strong> ${state.lang === 'ru' ? 'Этот кадр сохранили как точку отсчёта.' : 'This frame was saved as the starting point.'}</div>` : ''}`;
      $('btnAirShow').disabled = true;
      $('btnShowNext').classList.remove('hidden');
      showToast(crossed ? '★ 50 CWO!' : `CWO = ${state.cwo}`);
    };
    $('btnShowNext').onclick = () => goToStep(step.next);
  }

  // MINI-GAME 4: Continent 2 FAKE / LIFE / ? Keypad
  function renderKeypadMiniGame(step, root) {
    let mode = 'FAKE';
    let qOpen = false;
    const draw = () => {
      root.innerHTML = `
        <div class="mini-card">
          <div class="mini-title">${state.lang === 'ru' ? '🎛 Клавиатура Континента 2: FAKe / LiFe / ?' : '🎛 Continent 2 Keypad: FAKe / LiFe / ?'}</div>
          <div class="mini-sub">${state.lang === 'ru'
            ? 'По мотивам обложки PDF стр. 1 Frame 2 (флаг на Луне заменён нейтральным ромбом «Тени»). Переключи питание с FAKE на LIFE и открой скрытую клавишу «?».'
            : 'From PDF p.1 Frame 2 (Moon flag replaced with neutral Shadow glyph). Switch from FAKE to LIFE and unlock the hidden "?" key.'}</div>
          <div class="keypad-grid">
            <button class="kp-col ${mode === 'FAKE' ? 'active-fake' : ''}" id="kpFake">
              <div class="kp-letter">FAKe</div><small>${state.lang === 'ru' ? 'Иллюзия комфорта' : 'Comfort illusion'}</small>
            </button>
            <button class="kp-col ${mode === 'LIFE' ? 'active-life' : ''}" id="kpLife">
              <div class="kp-letter">LiFe</div><small>${state.lang === 'ru' ? 'Живое сердце' : 'Living heart'}</small>
            </button>
            <button class="kp-col ${qOpen ? 'active-q' : ''}" id="kpQ">
              <div class="kp-letter">?</div><small>${state.lang === 'ru' ? 'Право сомневаться' : 'Right to doubt'}</small>
            </button>
          </div>
          <div id="kpStatus" class="mini-sub" style="text-align:center">${mode === 'FAKE' ? (state.lang === 'ru' ? 'Активна колонка FAKe (красный мегафон бьёт по радуге)' : 'FAKe active (megaphone hitting rainbow)') : (qOpen ? (state.lang === 'ru' ? '✓ Открыт ключ «?»!' : '✓ "?" key unlocked!') : (state.lang === 'ru' ? 'LiFe активна — нажми «?»' : 'LiFe active — tap "?"'))}</div>
          <div class="title-btns"><button class="btn-primary" id="btnKpDone" ${qOpen ? '' : 'disabled'}>${t().contBtn}</button></div>
        </div>`;
      $('kpFake').onclick = () => { mode = 'FAKE'; qOpen = false; applyDelta(-2, 6, 0, 0); draw(); };
      $('kpLife').onclick = () => { mode = 'LIFE'; applyDelta(5, -3, 0, 0); draw(); };
      $('kpQ').onclick = () => {
        if (mode !== 'LIFE') return showToast(state.lang === 'ru' ? 'Сначала переключи питание на LiFe!' : 'Switch to LiFe first!');
        qOpen = true; state.flags.c2_chose_life = true; applyDelta(7, -4, 4, 0); draw();
      };
      $('btnKpDone').onclick = () => { unlockCrystal(step.crystalId); goToStep(step.next); };
    };
    draw();
  }

  // MINI-GAME 5: Continent 3 Six Canonical Water Words
  function renderWaterMiniGame(step, root) {
    const words = [
      { ru: 'САМОПОЗНАНИЕ', en: 'SELF-KNOWLEDGE' },
      { ru: 'чистота', en: 'purity' },
      { ru: 'достоинство', en: 'dignity' },
      { ru: 'порядочность', en: 'integrity' },
      { ru: 'совесть', en: 'conscience' },
      { ru: 'честь', en: 'honor' },
    ];
    let lit = false;
    const collected = new Set();
    const draw = () => {
      root.innerHTML = `
        <div class="mini-card">
          <div class="mini-title">${state.lang === 'ru' ? '💧 Шесть слов в воде под Деревом (PDF p.1 Frame 3)' : '💧 Six Words in Water Beneath the Tree'}</div>
          <div class="mini-sub">${state.lang === 'ru'
            ? 'Посвети «Солнечным лучом» на воду и собери все 6 канонических слов, чтобы зарядить молнию-«3».'
            : 'Shine Solar Ray onto the basin and collect all 6 canon words to channel lightning-"3".'}</div>
          <div class="title-btns"><button class="btn-secondary" id="btnShine" ${lit ? 'disabled' : ''}>${state.lang === 'ru' ? '☀ Посветить Солнечным лучом' : '☀ Shine Solar Ray'}</button></div>
          <div class="water-basin">
            ${words.map((w, i) => `<button class="word-chip ${lit ? 'lit' : ''} ${collected.has(i) ? 'collected' : ''}" data-wi="${i}" ${lit ? '' : 'disabled'}>${loc(w)}</button>`).join('')}
          </div>
          <div class="mini-sub" style="text-align:center">${collected.size} / 6</div>
          <div class="title-btns"><button class="btn-primary" id="btnWaterGo" ${collected.size === 6 ? '' : 'disabled'}>${t().contBtn}</button></div>
        </div>`;
      $('btnShine').onclick = () => { lit = true; draw(); };
      root.querySelectorAll('.word-chip').forEach(b => b.onclick = () => {
        const idx = Number(b.dataset.wi);
        if (!collected.has(idx)) { collected.add(idx); applyDelta(2, -1, 0, 0); draw(); }
      });
      $('btnWaterGo').onclick = () => { state.flags.c3_six_words_aired = true; unlockCrystal(step.crystalId); goToStep(step.next); };
    };
    draw();
  }

  // MINI-GAME 6: Continent 4 Four Colored Pipes vs START Trap
  function renderPipesMiniGame(step, root) {
    const vals = [25, 35, 70, 80];
    const colors = ['#facc15', '#38bdf8', '#4ade80', '#fb7185'];
    const labels = ['Y', 'B', 'G', 'R'];
    let trapped = false;
    const draw = () => {
      const ok = vals.every(v => v >= 45 && v <= 55);
      root.innerHTML = `
        <div class="mini-card">
          <div class="mini-title">${state.lang === 'ru' ? '🔧 Балансировка 4 труб NEWCONTINENT (цель: 50)' : '🔧 NEWCONTINENT 4 Pipes Balance (target: 50)'}</div>
          <div class="mini-sub">${state.lang === 'ru'
            ? 'Установи все 4 цветные трубы в коридор 45–55 (отсылка к 50 CWO на обложке Frame 4) — и не нажимай ловушку START!'
            : 'Align all 4 colored pipes to 45–55 (Frame 4 50 CWO motif) — and avoid the cyan START trap!'}</div>
          <div class="pipes-grid">
            ${vals.map((v, i) => `<div class="pipe-box">
              <strong>${labels[i]} · <span id="pv${i}">${v}</span></strong>
              <div class="pipe-col"><div class="pipe-fill" id="pf${i}" style="height:${v}%;background:${colors[i]}"></div></div>
              <input type="range" min="10" max="90" value="${v}" data-pi="${i}">
            </div>`).join('')}
          </div>
          <div class="title-btns">
            <button class="btn-danger-ghost" id="btnTrapStart">▶ START (${state.lang === 'ru' ? 'ловушка!' : 'trap!'})</button>
            <button class="btn-primary" id="btnPipesOk" ${ok ? '' : 'disabled'}>${state.lang === 'ru' ? '🔓 Снять оранжевый замок' : '🔓 Unlock Orange Padlock'}</button>
          </div>
          ${trapped ? `<div class="gate-error" style="text-align:center">${state.lang === 'ru' ? 'Оранжевый замок затянулся! (+10 Морок)' : 'Orange padlock tightened! (+10 Veil)'}</div>` : ''}
        </div>`;
      root.querySelectorAll('input[type=range]').forEach(r => r.oninput = e => {
        const i = Number(e.target.dataset.pi);
        vals[i] = Number(e.target.value);
        $(`pv${i}`).textContent = vals[i];
        $(`pf${i}`).style.height = `${vals[i]}%`;
        $('btnPipesOk').disabled = !vals.every(v => v >= 45 && v <= 55);
      });
      $('btnTrapStart').onclick = () => { trapped = true; applyDelta(-4, 10, 0, 0); draw(); };
      $('btnPipesOk').onclick = () => { state.flags.c4_refused_start = true; applyDelta(8, -5, 6, 0); unlockCrystal(step.crystalId); goToStep(step.next); };
    };
    draw();
  }

  // BOSS DUEL (VS Prism Herald + 4-Phase Joe Black Finale!)
  function renderBossDuel(step, root) {
    const isJoe = step.bossId === 'joe_black';
    if (!bossState) {
      bossState = {
        hp: 100,
        maxHp: 100,
        phase: 1,
        log: state.lang === 'ru'
          ? (isJoe ? 'Парад планет! Фаза 1/4: Маска Джо Блэка и трость с пуделем.' : 'Призма Вестника проецирует ложный золотой ореол!')
          : (isJoe ? 'Planetary parade! Phase 1/4: Joe Black disguise & poodle cane.' : 'Prism Herald projects a deceptive false-gold halo!'),
      };
    }
    const phaseInfo = isJoe ? {
      1: { ru: 'Фаза 1: Человеческая маска', en: 'Phase 1: Human Disguise', img: 'char_joe_black_human.jpg' },
      2: { ru: 'Фаза 2: Двойник-иллюзия (нужно Зеркало!)', en: 'Phase 2: Illusion Double (use Mirror!)', img: 'char_joe_black_human.jpg' },
      3: { ru: 'Фаза 3: Перегрузка эфира (50 CWO!)', en: 'Phase 3: Broadcast Overload (50 CWO!)', img: 'boss_herald_prism.jpg' },
      4: { ru: 'Фаза 4: ИСТИННАЯ ФОРМА', en: 'Phase 4: TRUE MONSTROUS FORM', img: 'char_joe_black_true.jpg' },
    }[bossState.phase] : null;
    if (isJoe && phaseInfo) setSideMedia({ img: phaseInfo.img, ru: phaseInfo.ru, en: phaseInfo.en }, step.artifact);

    root.innerHTML = `
      <div class="mini-card">
        <div class="boss-hud">
          <strong style="color:#fda4af">${isJoe ? (state.lang === 'ru' ? 'ДЖО БЛЭК · ' + phaseInfo.ru : 'JOE BLACK · ' + phaseInfo.en) : (state.lang === 'ru' ? 'ПРИЗМА ВЕСТНИКА' : 'PRISM HERALD')}</strong>
          <div class="boss-hp"><div class="bar"><div class="bar-fill bar-boss" style="width:${clamp(bossState.hp, 0, 100)}%"></div></div></div>
          <strong>${Math.max(0, bossState.hp)}%</strong>
        </div>
        <div class="narrative-note">${bossState.log}</div>
        <div class="tactic-row">
          <button class="btn-primary" id="btSolar">☀ ${state.lang === 'ru' ? 'Солнечный луч' : 'Solar Pulse'}</button>
          <button class="btn-secondary" id="btMirror">🪞 ${state.lang === 'ru' ? 'Зеркало правды' : 'Mirror Reflect'}</button>
          <button class="btn-ghost" id="btShield">◈ ${state.lang === 'ru' ? 'Заслон ясности' : 'Clarity Guard'}</button>
        </div>
        ${bossState.hp <= 0 ? `<div class="title-btns"><button class="btn-primary" id="btnBossWin">${t().contBtn}</button></div>` : ''}
      </div>`;

    const hit = (dmg, lDelta, mDelta, cDelta, msgRu, msgEn) => {
      if (bossState.hp <= 0) return;
      bossState.hp = Math.max(0, bossState.hp - dmg);
      if (isJoe) {
        if (bossState.hp <= 25) bossState.phase = 4;
        else if (bossState.hp <= 50) bossState.phase = 3;
        else if (bossState.hp <= 75) bossState.phase = 2;
      }
      bossState.log = state.lang === 'ru' ? msgRu : msgEn;
      applyDelta(lDelta, mDelta, cDelta, 0);
      renderBossDuel(step, root);
    };
    $('btSolar').onclick = () => {
      if (bossState.phase === 2 && isJoe) hit(12, 2, 7, 0, 'Луч прошёл сквозь иллюзию! Попробуй Зеркало правды.', 'Beam hit the illusion! Try Mirror Reflect.');
      else hit(26, 4, 2, 4, 'Золотой импульс пробивает голограмму!', 'Golden pulse shatters the hologram!');
    };
    $('btMirror').onclick = () => hit(bossState.phase === 2 || !isJoe ? 32 : 20, 5, -6, 3, 'Зеркало отражает вставной глаз — ложь вскрыта!', 'Mirror exposes the prosthetic eye — illusion broken!');
    $('btShield').onclick = () => hit(10, 6, -12, 0, 'Свет выровнял восприятие (-12 Морок)!', 'Light steadied perception (-12 Veil)!');
    if ($('btnBossWin')) $('btnBossWin').onclick = () => goToStep(step.next);
  }

  // 3 DISTINCT ENDINGS
  function renderEnding(step, root) {
    let ending;
    if (state.flags.finale_dark_host || state.pars <= 0) {
      ending = {
        tag: state.lang === 'ru' ? 'КОНЦОВКА C · НОВЫЙ ВЕДУЩИЙ' : 'ENDING C · NEW HOST',
        color: '#c084fc',
        ru: 'Ты занял красное кресло и запустил CyberWorldOne Season 2. Рейтинги растут — но на рисунке в памяти гаснет солнце. До тех пор, пока кто-то снова не задаст вопрос «?».',
        en: 'You took the crimson armchair and launched CyberWorldOne Season 2. Ratings soar — yet the sun fades inside your memory sheet, waiting for someone else to press "?".',
      };
    } else if (state.cwo >= 50 && state.light >= 60) {
      ending = {
        tag: state.lang === 'ru' ? 'КОНЦОВКА A · ЗОЛОТОЙ РАССВЕТ (ИСТИННАЯ)' : 'ENDING A · GOLDEN DAWN (TRUE)',
        color: '#ffb703',
        ru: 'Парад планет прошёл мимо без жертв. Прямой эфир с памятью поколений, шестью словами из воды и разоблачённым договором Джо Блэка разорвал купол «Тени». На белом листе сияет нарисованный солнечный круг — и мир просыпается.',
        en: 'The planetary parade passes safely. Your global broadcast of human memory, the six water words, and Joe Black’s exposed pact shatters Shadow’s dome. On the white sheet glows the solar circle — and the world wakes up.',
      };
    } else {
      ending = {
        tag: state.lang === 'ru' ? 'КОНЦОВКА B · ТИХАЯ ИСКРА' : 'ENDING B · QUIET SPARK',
        color: '#38bdf8',
        ru: 'Пушки остановлены, Джо Блэк отступил — но сигнал не дотянул до полного охвата. Это не провал: подполье сохранило архив и готовит новый выпуск.',
        en: 'The cannons are silenced and Joe Black retreats — though the signal fell short of full reach. Not defeat: the underground archives your tape and prepares the next broadcast.',
      };
    }
    const voFile = window.CWO_CAMPAIGN.voByRef.PDF_P10_CLOSING;
    root.innerHTML = `
      <div class="speaker-row">
        <span class="speaker-name" style="color:${ending.color}">${ending.tag}</span>
        <button class="vo-btn" id="btnVoPlay">${t().voPlay}</button>
      </div>
      <div class="dialogue-text">${loc(ending)}</div>
      <div class="ending-stats">
        <div class="stat-tile"><strong>${Math.round(state.light)}</strong><span>${t().hudLight}</span></div>
        <div class="stat-tile"><strong>${Math.round(state.morok)}</strong><span>${t().hudMorok}</span></div>
        <div class="stat-tile"><strong>${state.cwo}</strong><span>CWO</span></div>
        <div class="stat-tile"><strong>${state.pars}</strong><span>${t().hudPars}</span></div>
        <div class="stat-tile"><strong>${state.crystals.length} / 5</strong><span>💎</span></div>
        <div class="stat-tile"><strong>${state.liesBroken}</strong><span>🪞</span></div>
      </div>
      <div class="narrative-note">${state.lang === 'ru'
        ? 'Спасибо за прохождение среза CyberWorldOne v0.5! Все 28 артов, 20 RU VO-клипов и процедурный эмбиент загружены локально без внешних URL.'
        : 'Thanks for playing CyberWorldOne v0.5 Vertical Cut! All 28 artworks, 20 RU VO clips, and ambient cue ran locally with zero external URLs.'}</div>
      <div class="title-btns">
        <button class="btn-primary" id="btnPlayAgain">${state.lang === 'ru' ? '↺ Пройти заново' : '↺ Play Again'}</button>
        <button class="btn-secondary" id="btnEndCrystals">${state.lang === 'ru' ? '💎 Открыть кристаллы' : '💎 Open Crystals'}</button>
      </div>`;
    $('btnVoPlay').onclick = () => playVoice(voFile, false);
    playVoice(voFile, true);
    $('btnPlayAgain').onclick = () => startNewCampaign();
    $('btnEndCrystals').onclick = () => openCrystalsModal();
  }

  function openCrystalsModal() {
    const grid = $('crystalsGrid');
    const imgMap = {
      NFT_VS_01_FIRST_RAY: 'prop_memory_crystal.jpg',
      NFT_ART_C1_GREED: 'frame_c1_greed.jpg',
      NFT_ART_C2_FAKE_LIFE: 'frame_c2_fake_life_safe.jpg',
      NFT_ART_C3_WATER_TRUTH: 'frame_c3_tree.jpg',
      NFT_ART_C4_NEWCONTINENT: 'frame_c4_newcontinent.jpg',
    };
    grid.innerHTML = DB.nfts.map(item => {
      const unlocked = state.crystals.includes(item.crystal_id);
      return `<div class="cry-item" style="opacity:${unlocked ? 1 : 0.42}">
        <img src="assets/images/${imgMap[item.crystal_id] || 'prop_memory_crystal.jpg'}" alt="${item.crystal_id}">
        <strong>${loc(item.name)}</strong>
        <div class="mini-sub" style="margin:4px 0 0">${unlocked ? (state.lang === 'ru' ? '✓ В журнале (offline)' : '✓ Archived (offline)') : (state.lang === 'ru' ? 'Не найдено' : 'Locked')}</div>
      </div>`;
    }).join('');
    $('crystalsModal').classList.remove('hidden');
  }

  function openMapModal() {
    const grid = $('chaptersGrid');
    grid.innerHTML = window.CWO_CAMPAIGN.steps.map((s, i) => `
      <button class="chap-item ${s.id === state.stepId ? 'current' : ''}" data-go="${s.id}">
        <div style="font-size:10px;color:var(--gold);font-weight:700">${i + 1}. ${s.chapterTag}</div>
        <div style="font-weight:600;margin-top:3px">${loc(s.title)}</div>
      </button>`).join('');
    grid.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      $('mapModal').classList.add('hidden');
      $('titleScreen').classList.add('hidden');
      $('hud').classList.remove('hidden');
      $('chapterBar').classList.remove('hidden');
      $('gameStage').classList.remove('hidden');
      goToStep(b.dataset.go);
    });
    $('mapModal').classList.remove('hidden');
  }

  function startNewCampaign() {
    Object.assign(state, {
      stepId: 'act0_lab', dlgNode: null, light: 15, morok: 20, cwo: 28, pars: 100,
      flags: {}, crystals: [], visitedSteps: ['act0_lab'], liesBroken: 0, showCrossed50: false,
    });
    $('titleScreen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    $('chapterBar').classList.remove('hidden');
    $('gameStage').classList.remove('hidden');
    tryMusicStart();
    goToStep('act0_lab');
  }

  function tryMusicStart() {
    const mp = $('musicPlayer');
    mp.volume = 0.22;
    mp.play().then(() => { state.musicOn = true; updateHUD(); }).catch(() => {});
  }

  // Subtle ambient golden dust motes canvas
  function startFxCanvas() {
    const cv = $('fxCanvas');
    const ctx = cv.getContext('2d');
    const resize = () => { cv.width = window.innerWidth; cv.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: 34 }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: 0.8 + Math.random() * 2.1, vx: (Math.random() - 0.5) * 0.25, vy: -0.15 - Math.random() * 0.35,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const isVeil = state.morok >= 50 && !state.reducedVeil;
      ctx.fillStyle = isVeil ? 'rgba(167,139,250,0.42)' : 'rgba(255,214,102,0.42)';
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -6) { p.y = cv.height + 6; p.x = Math.random() * cv.width; }
        if (p.x < -6) p.x = cv.width + 6;
        if (p.x > cv.width + 6) p.x = -6;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function showDiag(msg) {
    const el = $('gateDiag');
    if (el) { el.textContent = String(msg); el.classList.remove('hidden'); }
  }
  window.addEventListener('error', e => showDiag(`JS Error: ${e.message}`));
  window.addEventListener('unhandledrejection', e => showDiag(`Promise Error: ${e.reason}`));

  function confirmAgeGate() {
    const raw = ($('birthYear').value || '').trim();
    const yr = parseInt(raw, 10);
    const nowYr = new Date().getFullYear() || 2026;
    const age = nowYr - yr;
    if (!yr || Number.isNaN(age) || age < 18 || age > 120) {
      $('gateError').textContent = t().gateBad;
      $('gateError').classList.remove('hidden');
      return;
    }
    $('gateError').classList.add('hidden');
    state.ageOk = true;
    state.reducedVeil = Boolean($('gateReduced').checked);
    // Birth year is strictly discarded in RAM — never stored or sent!
    $('ageGate').classList.add('hidden');
    $('titleScreen').classList.remove('hidden');
    try { updateHUD(); } catch (err) { showDiag(`HUD Error: ${err.message}`); }
  }

  function boot() {
    // 1. Load bundled canonical JSONs synchronously (zero fetch() blocking!)
    if (window.CWO_DATA_BUNDLE && Array.isArray(window.CWO_DATA_BUNDLE.dialogues)) {
      window.CWO_DATA_BUNDLE.dialogues.forEach(d => { DB.dialogues[d.dialogue_id] = d; });
      DB.nfts = window.CWO_DATA_BUNDLE.nfts || [];
    } else {
      Promise.all([
        fetch('data/dialogues_database.json').then(r => r.json()),
        fetch('data/dialogues_continents_complete.json').then(r => r.json()),
        fetch('data/nft_samples.json').then(r => r.json()),
      ]).then(([d1, d2, nfts]) => {
        [...d1.dialogues, ...d2.dialogues].forEach(d => { DB.dialogues[d.dialogue_id] = d; });
        DB.nfts = nfts;
      }).catch(() => showToast('JSON load fallback failed — run via serve_game.py!'));
    }

    // 2. Wire ALL interactive handlers IMMEDIATELY before canvas/media setup
    const saved = loadSave();
    if (saved && saved.stepId) $('btnContinueGame').classList.remove('hidden');

    const toggleLang = () => {
      state.lang = state.lang === 'ru' ? 'en' : 'ru';
      applyStaticI18n();
      updateHUD();
      if (!$('gameStage').classList.contains('hidden')) renderCurrentStep();
    };
    ['btnLang', 'btnTitleLang', 'btnGateLang'].forEach(id => {
      if ($(id)) $(id).addEventListener('click', toggleLang);
    });

    $('btnGateConfirm').addEventListener('click', confirmAgeGate);
    $('birthYear').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); confirmAgeGate(); } });

    $('btnNewGame').onclick = startNewCampaign;
    $('btnContinueGame').onclick = () => {
      const s = loadSave();
      if (s) Object.assign(state, s, { ageOk: true });
      $('titleScreen').classList.add('hidden');
      $('hud').classList.remove('hidden');
      $('chapterBar').classList.remove('hidden');
      $('gameStage').classList.remove('hidden');
      tryMusicStart();
      goToStep(state.stepId, false);
    };
    $('btnTitleChapters').onclick = openMapModal;
    $('btnMap').onclick = openMapModal;
    $('btnCrystals').onclick = openCrystalsModal;

    $('btnMusic').onclick = () => {
      const mp = $('musicPlayer');
      if (mp.paused) { mp.volume = 0.22; mp.play().catch(() => {}); state.musicOn = true; }
      else { mp.pause(); state.musicOn = false; }
      updateHUD();
    };
    $('btnVoiceToggle').onclick = () => { state.voiceAuto = !state.voiceAuto; if (!state.voiceAuto) stopVoice(); updateHUD(); };
    $('btnReducedVeil').onclick = () => { state.reducedVeil = !state.reducedVeil; updateHUD(); saveGame(); };

    $('voicePlayer').onended = () => stopVoice();

    $('btnWhisperTap').onclick = () => {
      whisperTaps++;
      $('whisperProgress').style.width = `${whisperTaps * 25}%`;
      $('btnWhisperTap').textContent = `${t().whisperTap} (${whisperTaps}/4)`;
      if (whisperTaps >= 4) {
        $('whisperModal').classList.add('hidden');
        state.morok = Math.min(state.morok, 65);
        updateHUD();
        saveGame();
        showToast(state.lang === 'ru' ? '☀ Ясность возвращена!' : '☀ Clarity restored!');
      }
    };
    $('btnWhisperGiveUp').onclick = () => {
      $('whisperModal').classList.add('hidden');
      state.morok = 50;
      state.pars = Math.max(0, state.pars - 2);
      updateHUD();
      saveGame();
      showToast(state.lang === 'ru' ? '-2 парса…' : '-2 parses…');
    };

    $('btnExportCrystals').onclick = () => {
      const list = DB.nfts.filter(x => state.crystals.includes(x.crystal_id));
      const blob = new Blob([JSON.stringify({ mode: 'offline_local', gameplay_bonus: false, crystals: list }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'cyberworldone_memory_crystals.json';
      a.click();
    };
    $('btnResetSave').onclick = () => {
      try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
      $('crystalsModal').classList.add('hidden');
      startNewCampaign();
    };

    document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => $(b.dataset.close).classList.add('hidden'));

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') document.querySelectorAll('.modal').forEach(m => { if (m.id !== 'whisperModal') m.classList.add('hidden'); });
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) return;
      if (e.key.toLowerCase() === 'l') toggleLang();
      if (e.key.toLowerCase() === 'm' && $('btnMirrorReveal')) $('btnMirrorReveal').click();
      if (e.key.toLowerCase() === 'r' && $('btnVoPlay')) $('btnVoPlay').click();
      if (/^[1-4]$/.test(e.key)) {
        const btns = document.querySelectorAll('#sceneContent .choice-btn');
        const btn = btns[Number(e.key) - 1];
        if (btn && !btn.disabled) btn.click();
      }
    });

    applyStaticI18n();

    // 3. Visual atmosphere (non-blocking, safely wrapped)
    try { setBackground('env_memory_room.jpg'); } catch (_) {}
    try { startFxCanvas(); } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
