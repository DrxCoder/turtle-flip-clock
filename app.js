/* ============================================================================
   Turtle — Full-Screen Study Flip Clock Engine
   Zero dependencies · Offline-ready · Phone & PC optimized
   ============================================================================ */
(() => {
  'use strict';

  /* ---------- Catalog Data ---------- */
  const THEMES = [
    { id: 'obsidian',  name: 'Obsidian',        cat: 'Classic',    bg: '#1c1c22', fg: '#f0ede6', accent: '#f0a854', meta: '#0c0c0e', defaultFx: 'none' },
    { id: 'ivory',     name: 'Ivory Paper',     cat: 'Classic',    bg: '#f6f3ec', fg: '#1c1a17', accent: '#c85a2b', meta: '#eeebe4', defaultFx: 'none' },
    { id: 'oled',      name: 'OLED Black',      cat: 'Classic',    bg: '#000000', fg: '#d4d4d8', accent: '#7dd3fc', meta: '#000000', defaultFx: 'none' },
    { id: 'nordic',    name: 'Nordic Slate',    cat: 'Classic',    bg: '#242c36', fg: '#e6edf5', accent: '#88c0d0', meta: '#171c22', defaultFx: 'none' },
    { id: 'espresso',  name: 'Espresso Wood',   cat: 'Cozy',       bg: '#2f2015', fg: '#f6dfb9', accent: '#e9a959', meta: '#18110c', defaultFx: 'dust' },
    { id: 'matcha',    name: 'Matcha Studio',   cat: 'Cozy',       bg: '#1f3026', fg: '#e4f2e5', accent: '#9fd18b', meta: '#121c16', defaultFx: 'dust' },
    { id: 'sakura',    name: 'Sakura Dusk',     cat: 'Cozy',       bg: '#382131', fg: '#fde9f0', accent: '#f497b6', meta: '#1d121a', defaultFx: 'sakura' },
    { id: 'rainy',     name: 'Rainy Window',    cat: 'Cozy',       bg: '#1b2b3d', fg: '#e0ecf9', accent: '#6eb5ff', meta: '#0c141d', defaultFx: 'rain' },
    { id: 'braun',     name: 'Braun Dieter',    cat: 'Retro',      bg: '#222222', fg: '#f4f2ee', accent: '#eb5a11', meta: '#d9d6cf', defaultFx: 'none' },
    { id: 'amber',     name: 'Amber CRT',       cat: 'Retro',      bg: '#1a1106', fg: '#ffb648', accent: '#ff9d1f', meta: '#0b0804', defaultFx: 'none' },
    { id: 'departure', name: 'Departure Board', cat: 'Retro',      bg: '#1b1d20', fg: '#f9d648', accent: '#e53935', meta: '#111214', defaultFx: 'none' },
    { id: 'emerald',   name: 'Vintage Brass',   cat: 'Retro',      bg: '#113227', fg: '#f0cf7d', accent: '#e8c468', meta: '#081813', defaultFx: 'dust' },
    { id: 'aurora',    name: 'Midnight Aurora',  cat: 'Atmosphere',   bg: '#132138', fg: '#eefbf9', accent: '#5eead4', meta: '#070b14', defaultFx: 'aurora' },
    { id: 'sunset',    name: 'Lo-Fi Sunset',     cat: 'Atmosphere',   bg: '#3b1e39', fg: '#ffe9d6', accent: '#ff9a76', meta: '#170f21', defaultFx: 'stars' },
    { id: 'snowfall',  name: 'Winter Snowfall',  cat: 'Atmosphere',   bg: '#142a44', fg: '#f4f9ff', accent: '#91d4ff', meta: '#07111d', defaultFx: 'snow' },
    { id: 'buddy',     name: 'Study Buddy',      cat: 'Companion',    bg: '#2b2140', fg: '#fdf3e7', accent: '#ffae8d', meta: '#13101d', defaultFx: 'buddy' },
    { id: 'gridroom',  name: 'Cyber Grid',       cat: 'Atmosphere',   bg: '#0b1424', fg: '#eef6ff', accent: '#5ee7ff', meta: '#05080f', defaultFx: 'grid3d' },
    { id: 'sahara',    name: 'Sahara Hourglass', cat: 'Focus Worlds', bg: '#5a3114', fg: '#fde9c6', accent: '#f3ae54', meta: '#140c06', defaultFx: 'sand' },
    { id: 'grove',     name: 'Living Grove',     cat: 'Focus Worlds', bg: '#19382e', fg: '#eef9e8', accent: '#9de07a', meta: '#08120f', defaultFx: 'ecosystem' },
  ];

  const BUDDY_AVATARS = [
    { id: 'fox',     name: 'Rusty Fox' },
    { id: 'bunny',   name: 'Pippa Bunny' },
    { id: 'sloth',   name: 'Milo Sloth' },
    { id: 'lynx',    name: 'Lumi Lynx' },
    { id: 'cheetah', name: 'Sunny Cheetah' },
    { id: 'random',  name: 'Random' },
  ];

  const FOCUS_ONLY_THEMES = new Set(['sahara', 'grove']);
  const FOCUS_ONLY_FX = new Set(['sand', 'ecosystem']);

  const ANIMATIONS = [
    { id: 'ios',     name: 'iOS Morph',        desc: 'Silky fade, blur & realign like iOS' },
    { id: 'classic', name: 'Classic Flap',     desc: 'Crisp split-flap gravity drop' },
    { id: 'smooth',  name: 'Smooth Roll',      desc: 'Silky damped 3D fold' },
    { id: 'heavy',   name: 'Heavy Mechanical', desc: 'Snappy clack with overshoot' },
    { id: 'fade',    name: 'Fade Cross',       desc: 'Calm zero-distraction dissolve' },
    { id: 'slide',   name: 'Slide Curtain',    desc: 'Vertical shutter wipe' },
    { id: 'snap',    name: 'Instant Snap',     desc: 'Crisp zero-motion cut' },
  ];

  const FX_LIST = [
    { id: 'none',      name: 'None' },
    { id: 'grid3d',    name: '3D Grid Room' },
    { id: 'snow',      name: 'Winter Snowfall' },
    { id: 'buddy',     name: 'Study Buddy' },
    { id: 'sand',      name: '3D Sahara Sand' },
    { id: 'ecosystem', name: 'Living Grove' },
    { id: 'aurora',    name: 'Aurora Glow' },
    { id: 'rain',      name: 'Soft Rain' },
    { id: 'stars',     name: 'Starfield' },
    { id: 'sakura',    name: 'Sakura Petals' },
    { id: 'dust',      name: 'Floating Dust' },
    { id: 'grain',     name: 'Film Grain' },
  ];

  const FONTS = [
    { id: 'grotesk',   name: 'Modern' },
    { id: 'rounded',   name: 'Rounded' },
    { id: 'condensed', name: 'Station' },
    { id: 'mono',      name: 'Mono' },
    { id: 'editorial', name: 'Serif' },
  ];

  const AMBIENTS = [
    { id: 'off',     name: 'Off' },
    { id: 'rain',    name: 'Rain' },
    { id: 'brown',   name: 'Brown Noise' },
    { id: 'pink',    name: 'Pink Noise' },
    { id: 'library', name: 'Library Hum' },
  ];

  const POMO_PRESETS = [
    { label: '25 / 5',  focus: 25, short: 5,  long: 15, rounds: 4 },
    { label: '50 / 10', focus: 50, short: 10, long: 20, rounds: 4 },
    { label: '90 / 20', focus: 90, short: 20, long: 30, rounds: 3 },
    { label: '15 / 3',  focus: 15, short: 3,  long: 10, rounds: 4 },
  ];

  const CD_PRESETS = [
    { label: '5 min',  sec: 5 * 60 },
    { label: '15 min', sec: 15 * 60 },
    { label: '30 min', sec: 30 * 60 },
    { label: '45 min', sec: 45 * 60 },
    { label: '60 min', sec: 60 * 60 },
    { label: '2 hrs',  sec: 120 * 60 },
  ];

  const STORAGE_KEY = 'flipfocus_settings_v1';
  const STATS_KEY = 'flipfocus_stats_v1';

  /* ---------- Default State ---------- */
  const defaultSettings = {
    mode: 'clock',
    theme: 'obsidian',
    anim: 'classic',
    fx: 'none',
    font: 'grotesk',
    buddy: 'fox',
    speed: 620,
    dim: 0,
    scale: 100,
    showSeconds: true,
    is24Hour: false,
    showColons: true,
    showDate: true,
    showHinges: true,
    burnIn: true,
    orientation: 'auto', // 'auto' | 'horizontal' | 'vertical'
    stackPortrait: true,
    autoHide: true,
    showIntention: true,
    showProgress: true,
    autoBreak: false,
    autoFocus: false,
    tickSound: false,
    chimeSound: true,
    sfxVol: 55,
    ambient: 'off',
    ambVol: 40,
    masterMuted: false,
    focusMin: 25,
    shortMin: 5,
    longMin: 15,
    rounds: 4,
    cdTotalSec: 45 * 60,
    intention: '',
  };

  let settings = loadJSON(STORAGE_KEY, defaultSettings, true);
  let stats = loadStats();

  // Runtime timer state
  const runtime = {
    pomoPhase: 'focus', // 'focus' | 'short' | 'long'
    pomoRound: 1,
    pomoRemainingMs: settings.focusMin * 60 * 1000,
    pomoTotalMs: settings.focusMin * 60 * 1000,
    pomoRunning: false,
    pomoEndAt: 0,
    pomoLoggedCurrentPhase: 0, // ms already accounted for

    cdRemainingMs: settings.cdTotalSec * 1000,
    cdRunning: false,
    cdEndAt: 0,

    swElapsedMs: 0,
    swRunning: false,
    swStartedAt: 0,

    locked: false,
    drawerOpen: false,
    exitModalOpen: false,
    exitReason: 'quit',
    quittingIntentionally: false,
    wasFullscreen: false,
    pseudoFullscreen: false,
    wakeLock: null,
    wakeLockWanted: false,
    wakeLockPending: false,
    lastDisplayed: { a: '', b: '', c: '' },
    colonToggle: false,
    lastSecond: -1,
    burnStep: 0,
    worldPreview: -1, // -1 = live session progress, 0..1 = manual scrub
    worldClockStart: Date.now(),
    lastRegularTheme: 'obsidian',
    lastRegularFx: 'none',
    finaleType: null, // null | 'sand' | 'ecosystem'
    finaleStartMs: 0,
    finaleActive: false,
  };

  const TIMERS_KEY = 'flipfocus_timers_v1';
  const SAVED_TIMER_FIELDS = [
    'pomoPhase', 'pomoRound', 'pomoRemainingMs', 'pomoTotalMs', 'pomoRunning', 'pomoEndAt', 'pomoLoggedCurrentPhase',
    'cdRemainingMs', 'cdRunning', 'cdEndAt', 'swElapsedMs', 'swRunning', 'swStartedAt',
  ];

  function saveTimers() {
    const saved = { savedAt: Date.now() };
    SAVED_TIMER_FIELDS.forEach((k) => { saved[k] = runtime[k]; });
    try { localStorage.setItem(TIMERS_KEY, JSON.stringify(saved)); } catch {}
  }

  function restoreTimers() {
    const saved = loadJSON(TIMERS_KEY, {});
    if (!saved || !saved.savedAt) return;
    SAVED_TIMER_FIELDS.forEach((k) => {
      if (typeof saved[k] === typeof runtime[k]) runtime[k] = saved[k];
    });
    // Left running and forgotten: pause where it was instead of counting the whole absence
    if (Date.now() - saved.savedAt > 12 * 3600 * 1000) {
      if (runtime.pomoRunning) runtime.pomoRemainingMs = Math.max(1000, runtime.pomoEndAt - saved.savedAt);
      if (runtime.cdRunning) runtime.cdRemainingMs = Math.max(1000, runtime.cdEndAt - saved.savedAt);
      if (runtime.swRunning) runtime.swElapsedMs = Math.max(0, saved.savedAt - runtime.swStartedAt);
      runtime.pomoRunning = runtime.cdRunning = runtime.swRunning = false;
    }
  }

  const isAnyTimerRunning = () => runtime.pomoRunning || runtime.cdRunning || runtime.swRunning;

  /* ---------- DOM References ---------- */
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const body = document.body;

  const dom = {
    metaThemeColor: $('metaThemeColor'),
    flipClock: $('flipClock'),
    cardA: $('cardA'),
    cardB: $('cardB'),
    cardC: $('cardC'),
    ampmBadge: $('ampmBadge'),
    subLabelA: $('subLabelA'),
    subLabelB: $('subLabelB'),
    subLabelC: $('subLabelC'),
    dateDisplay: $('dateDisplay'),
    phaseBadge: $('phaseBadge'),
    pomoDots: $('pomoDots'),
    intentionBtn: $('intentionBtn'),
    intentionText: $('intentionText'),
    intentionInput: $('intentionInput'),
    progressTrack: $('progressTrack'),
    progressFill: $('progressFill'),
    burnInShift: $('burnInShift'),
    dimOverlay: $('dimOverlay'),
    timerControls: $('timerControls'),
    dockDivider: $('dockDivider'),
    playPauseBtn: $('playPauseBtn'),
    playPauseLabel: $('playPauseLabel'),
    resetBtn: $('resetBtn'),
    skipBtn: $('skipBtn'),
    quickSetBtn: $('quickSetBtn'),
    presetsPopover: $('presetsPopover'),
    presetsContent: $('presetsContent'),
    prevThemeBtn: $('prevThemeBtn'),
    nextThemeBtn: $('nextThemeBtn'),
    themeNameBtn: $('themeNameBtn'),
    currentThemeLabel: $('currentThemeLabel'),
    animCycleBtn: $('animCycleBtn'),
    currentAnimLabel: $('currentAnimLabel'),
    secondsToggleBtn: $('secondsToggleBtn'),
    statsChip: $('statsChip'),
    todayMinutes: $('todayMinutes'),
    wakeLockBtn: $('wakeLockBtn'),
    lockBtn: $('lockBtn'),
    unlockPill: $('unlockPill'),
    soundBtn: $('soundBtn'),
    rotateBtn: $('rotateBtn'),
    fullscreenBtn: $('fullscreenBtn'),
    settingsBtn: $('settingsBtn'),
    exitBtn: $('exitBtn'),
    exitModal: $('exitModal'),
    exitModalSub: $('exitModalSub'),
    continueFocusBtn: $('continueFocusBtn'),
    confirmQuitBtn: $('confirmQuitBtn'),
    leaveFsBtn: $('leaveFsBtn'),
    quitScreen: $('quitScreen'),
    quitScreenSub: $('quitScreenSub'),
    resumeAppBtn: $('resumeAppBtn'),
    closeDrawerBtn: $('closeDrawerBtn'),
    drawerBackdrop: $('drawerBackdrop'),
    settingsDrawer: $('settingsDrawer'),
    toast: $('toast'),
    fxCanvas: $('fxCanvas'),
    fxCanvasFront: $('fxCanvasFront'),
    worldGrowthBar: $('worldGrowthBar'),
    wgStageLabel: $('wgStageLabel'),
    wgPercent: $('wgPercent'),
    wgFill: $('wgFill'),
    finaleBanner: $('finaleBanner'),
    finaleKicker: $('finaleKicker'),
    finaleTitle: $('finaleTitle'),
    finaleBreakBtn: $('finaleBreakBtn'),
    finaleDismissBtn: $('finaleDismissBtn'),
  };

  /* ---------- Utility Helpers ---------- */
  function loadJSON(key, fallback, merge = false) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return { ...fallback };
      const parsed = JSON.parse(raw);
      return merge ? { ...fallback, ...parsed } : parsed;
    } catch {
      return { ...fallback };
    }
  }

  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch {}
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadStats() {
    const def = { date: todayKey(), focusSec: 0, sessions: 0, streak: 0, lastActiveDate: '' };
    const s = loadJSON(STATS_KEY, def, true);
    if (s.date !== todayKey()) {
      s.date = todayKey();
      s.focusSec = 0;
      s.sessions = 0;
      if (s.lastActiveDate !== yesterdayKey()) {
        s.streak = 0;
      }
      saveStats(s);
    }
    return s;
  }

  function saveStats(obj = stats) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(obj)); } catch {}
  }

  function recordFocusSeconds(sec, completedSession = false) {
    if (sec <= 0 && !completedSession) return;
    if (stats.date !== todayKey()) {
      stats = loadStats();
    }
    stats.focusSec += sec;
    if (completedSession) {
      stats.sessions += 1;
      if (stats.lastActiveDate !== todayKey()) {
        stats.streak = stats.lastActiveDate === yesterdayKey() ? stats.streak + 1 : 1;
        stats.lastActiveDate = todayKey();
      }
    }
    saveStats();
    renderStats();
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function formatMins(sec) {
    if (sec > 0 && sec < 60) return `${Math.floor(sec)}s`;
    const m = Math.floor(sec / 60);
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h}h`;
  }

  let toastTimer = null;
  function showToast(msg, ms = 1800) {
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), ms);
  }

  /* ============================================================================
     3D SPLIT-FLAP CARD CONTROLLER
     ============================================================================ */
  const cardTimers = new WeakMap();

  function setCardImmediate(card, value) {
    const prevTimer = cardTimers.get(card);
    if (prevTimer) {
      clearTimeout(prevTimer);
      cardTimers.delete(card);
    }
    card.classList.remove('is-flipping');
    card.dataset.value = value;
    card.querySelectorAll('.digit-text').forEach((el) => { el.textContent = value; });
  }

  function flipCardTo(card, newValue, playSound = true) {
    const oldValue = card.dataset.value || '00';
    if (oldValue === newValue) return;

    if (settings.anim === 'snap') {
      setCardImmediate(card, newValue);
      if (playSound && card !== dom.cardC) audioEngine.playFlipClack(0.7);
      return;
    }

    // Cancel any overlapping animation cleanly
    const prevTimer = cardTimers.get(card);
    if (prevTimer) {
      clearTimeout(prevTimer);
      cardTimers.delete(card);
    }

    const staticTop = card.querySelector('.card-top .digit-text');
    const staticBot = card.querySelector('.card-bottom .digit-text');
    const flapTop = card.querySelector('.flap-top .digit-text');
    const flapBot = card.querySelector('.flap-bottom .digit-text');
    const morphOld = card.querySelector('.morph-old .digit-text');
    const morphNew = card.querySelector('.morph-new .digit-text');

    // Cap per-card transition on ticking seconds card so it always completes before the next 1s tick
    const isSecondsCard =
      card === dom.cardC ||
      (settings.mode !== 'clock' && !dom.flipClock.classList.contains('show-seconds') && card === dom.cardB);
    const cardDur = isSecondsCard ? Math.min(settings.speed, 760) : settings.speed;
    card.style.setProperty('--card-dur', `${cardDur}ms`);

    const usesDoubleBuffer = settings.anim === 'ios' || settings.anim === 'fade' || settings.anim === 'slide';
    staticTop.textContent = newValue;
    staticBot.textContent = usesDoubleBuffer ? newValue : oldValue;
    flapTop.textContent = oldValue;
    flapBot.textContent = newValue;
    if (morphOld) morphOld.textContent = usesDoubleBuffer ? oldValue : '';
    if (morphNew) morphNew.textContent = usesDoubleBuffer ? newValue : '';
    card.dataset.value = newValue;

    // Force animation restart cleanly
    card.classList.remove('is-flipping');
    void card.offsetWidth;
    card.classList.add('is-flipping');

    if (playSound) {
      // Subtle softer clack on seconds card so it feels refined
      audioEngine.playFlipClack(isSecondsCard ? 0.35 : 0.85);
    }

    // Commit static bottom BEFORE clearing is-flipping on the next paint frame (zero 1-frame flash!)
    const waitMs = Math.max(220, cardDur + 24);
    const tid = setTimeout(() => {
      staticBot.textContent = newValue;
      requestAnimationFrame(() => {
        if (cardTimers.get(card) === tid) {
          card.classList.remove('is-flipping');
          cardTimers.delete(card);
        }
      });
    }, waitMs);
    cardTimers.set(card, tid);
  }

  function updateCards(a, b, c, forceImmediate = false) {
    const method = forceImmediate ? setCardImmediate : flipCardTo;
    if (forceImmediate || runtime.lastDisplayed.a !== a) {
      method(dom.cardA, a, !forceImmediate);
      runtime.lastDisplayed.a = a;
    }
    if (forceImmediate || runtime.lastDisplayed.b !== b) {
      method(dom.cardB, b, !forceImmediate);
      runtime.lastDisplayed.b = b;
    }
    if (forceImmediate || runtime.lastDisplayed.c !== c) {
      method(dom.cardC, c, !forceImmediate);
      runtime.lastDisplayed.c = c;
    }
  }

  function triggerTestFlip() {
    const a = dom.cardA.dataset.value;
    const b = dom.cardB.dataset.value;
    const c = dom.cardC.dataset.value;
    const fakeA = pad2((Number(a) + 1) % 24);
    const fakeB = pad2((Number(b) + 1) % 60);
    const fakeC = pad2((Number(c) + 1) % 60);
    flipCardTo(dom.cardA, fakeA, true);
    setTimeout(() => flipCardTo(dom.cardB, fakeB, true), 90);
    setTimeout(() => flipCardTo(dom.cardC, fakeC, true), 180);
    setTimeout(() => {
      flipCardTo(dom.cardA, runtime.lastDisplayed.a, false);
      flipCardTo(dom.cardB, runtime.lastDisplayed.b, false);
      flipCardTo(dom.cardC, runtime.lastDisplayed.c, false);
    }, Math.max(650, settings.speed + 240));
  }

  /* ============================================================================
     WEB AUDIO API — Mechanical Clack, Warm Chime & Offline Soundscapes
     ============================================================================ */
  const audioEngine = (() => {
    let ctx = null;
    let ambGain = null;
    let ambNodes = [];
    let currentAmb = 'off';

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playFlipClack(intensity = 0.8) {
      if (!settings.tickSound || settings.masterMuted) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const vol = (settings.sfxVol / 100) * 0.22 * intensity;
      if (vol <= 0.002) return;

      // Crisp short split-flap noise click
      const len = Math.floor(ac.sampleRate * 0.022);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      }
      const noise = ac.createBufferSource();
      noise.buffer = buf;

      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1250 + Math.random() * 280, now);
      bp.Q.setValueAtTime(2.6, now);

      const gain = ac.createGain();
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      noise.connect(bp).connect(gain).connect(ac.destination);
      noise.start(now);

      // Subtle plastic card settle tap
      const osc = ac.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.032);
      const og = ac.createGain();
      og.gain.setValueAtTime(vol * 0.45, now);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(og).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    function playChime(force = false) {
      if (!force && (!settings.chimeSound || settings.masterMuted)) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const baseVol = Math.max(0.05, (settings.sfxVol / 100) * 0.24);
      const notes = [523.25, 659.25, 783.99, 1046.5]; // Warm C major bell
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.11;
        const osc = ac.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(baseVol * (1 - idx * 0.14), start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 1.9);

        osc.connect(g).connect(ac.destination);
        osc.start(start);
        osc.stop(start + 2.0);
      });
    }

    function stopAmbient() {
      const nodes = ambNodes;
      const gain = ambGain;
      ambNodes = [];
      ambGain = null;
      currentAmb = 'off';
      if (!gain) return;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => {
        nodes.forEach((n) => {
          try { n.stop && n.stop(); } catch {}
          try { n.disconnect(); } catch {}
        });
        gain.disconnect();
      }, 300);
    }

    function createNoiseBuffer(ac, type) {
      const len = ac.sampleRate * 4;
      const fade = Math.floor(ac.sampleRate * 0.1);
      const total = len + fade;
      const buf = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const out = new Float32Array(total);
        if (type === 'brown') {
          let last = 0;
          for (let i = 0; i < total; i++) {
            const white = Math.random() * 2 - 1;
            out[i] = (last + 0.02 * white) / 1.02;
            last = out[i];
            out[i] *= 3.2;
          }
        } else {
          // Pink noise (Paul Kellet's refined filter)
          let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
          for (let i = 0; i < total; i++) {
            const w = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + w * 0.0555179;
            b1 = 0.99332 * b1 + w * 0.0750759;
            b2 = 0.96900 * b2 + w * 0.1538520;
            b3 = 0.86650 * b3 + w * 0.3104856;
            b4 = 0.55000 * b4 + w * 0.5329522;
            b5 = -0.7616 * b5 - w * 0.0168980;
            out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.08;
            b6 = w * 0.115926;
          }
        }
        // Blend the extra tail into the start so the loop point is inaudible
        for (let i = 0; i < fade; i++) {
          const k = i / fade;
          out[i] = out[i] * Math.sqrt(k) + out[len + i] * Math.sqrt(1 - k);
        }
        buf.copyToChannel(out.subarray(0, len), ch);
      }
      return buf;
    }

    function applyAmbient() {
      const target = settings.masterMuted ? 'off' : settings.ambient;
      if (target === currentAmb) {
        if (ambGain && ctx) {
          ambGain.gain.setTargetAtTime((settings.ambVol / 100) * 0.48, ctx.currentTime, 0.12);
        }
        return;
      }
      stopAmbient();
      if (target === 'off') return;
      const ac = ensureCtx();
      if (!ac) return;

      currentAmb = target;
      ambGain = ac.createGain();
      ambGain.gain.setValueAtTime(0.0001, ac.currentTime);
      ambGain.gain.linearRampToValueAtTime((settings.ambVol / 100) * 0.48, ac.currentTime + 0.6);
      ambGain.connect(ac.destination);

      const src = ac.createBufferSource();
      src.buffer = createNoiseBuffer(ac, target === 'brown' || target === 'library' ? 'brown' : 'pink');
      src.loop = true;

      let chain = src;
      if (target === 'rain') {
        const hp = ac.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 320;
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 3600;
        // Soft breathing modulation like gentle outdoor rain
        const lfo = ac.createOscillator();
        const lfoG = ac.createGain();
        lfo.frequency.value = 0.11;
        lfoG.gain.value = 500;
        lfo.connect(lfoG).connect(lp.frequency);
        lfo.start();
        ambNodes.push(lfo, lfoG, hp, lp);
        chain = src.connect(hp).connect(lp);
      } else if (target === 'brown') {
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 420;
        ambNodes.push(lp);
        chain = src.connect(lp);
      } else if (target === 'pink') {
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2600;
        ambNodes.push(lp);
        chain = src.connect(lp);
      } else if (target === 'library') {
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 210;
        const peak = ac.createBiquadFilter();
        peak.type = 'peaking';
        peak.frequency.value = 110;
        peak.gain.value = 4;
        ambNodes.push(lp, peak);
        chain = src.connect(lp).connect(peak);
      }

      chain.connect(ambGain);
      src.start();
      ambNodes.push(src);
    }

    function unlock() { ensureCtx(); }

    return { playFlipClack, playChime, applyAmbient, stopAmbient, unlock };
  })();

  /* ============================================================================
     DUAL-LAYER CANVAS AMBIENT & FOCUS-WORLD ENGINE
     (3D Sahara Falling Sand · Living Seed-to-Ecosystem · Rain · Stars · Sakura · Dust)
     ============================================================================ */
  function getWorldProgress(type) {
    if (runtime.finaleActive) return 1;
    if (runtime.worldPreview >= 0) return Math.min(1, Math.max(0, runtime.worldPreview));
    const m = settings.mode;
    if (m === 'pomodoro' && runtime.pomoTotalMs > 0) {
      return Math.min(1, Math.max(0, (runtime.pomoTotalMs - runtime.pomoRemainingMs) / runtime.pomoTotalMs));
    }
    if (m === 'countdown' && settings.cdTotalSec > 0) {
      const totalMs = settings.cdTotalSec * 1000;
      return Math.min(1, Math.max(0, (totalMs - runtime.cdRemainingMs) / totalMs));
    }
    if (m === 'stopwatch') {
      const elapsed = runtime.swRunning ? (Date.now() - runtime.swStartedAt) : runtime.swElapsedMs;
      return Math.min(1, elapsed / (45 * 60 * 1000));
    }
    // Live Clock mode gentle organic progression
    const elapsedSec = (Date.now() - runtime.worldClockStart) / 1000;
    if (type === 'sand') {
      return 0.24 + Math.min(0.46, elapsedSec / 900);
    }
    // Living Grove gracefully loops a peaceful growth cycle in Clock mode
    const cycle = (elapsedSec % 80) / 80;
    if (cycle < 0.78) return Math.min(1, 0.08 + (cycle / 0.78) * 0.92);
    return 1 - ((cycle - 0.78) / 0.22) * 0.12;
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const fxEngine = (() => {
    const canvas = dom.fxCanvas;
    const ctx = canvas.getContext('2d');
    const frontCanvas = dom.fxCanvasFront;
    const fctx = frontCanvas.getContext('2d');
    let rafId = null;
    let width = 0;
    let height = 0;
    let particles = [];
    let currentFx = 'none';
    let lastTs = 0;

    // Sahara Falling Sand Automata state (Janssen uniform flow + slipface lighting + quartz sparkle, no sandglass)
    let sandCell = 3;
    let gridW = 0;
    let gridH = 0;
    let sandGrid = new Uint8Array(0);
    let colTop = new Int16Array(0);
    let sandCount = 0;
    let sandOff = document.createElement('canvas');
    let sandOffCtx = sandOff.getContext('2d');
    let sandImg = null;
    let sandPixels = null;
    let scanParity = 0;
    let lastTargetProgress = -1;
    let sandGrains = []; // ambient far dust + near 3D bokeh parallax grains
    let impactSparks = [];
    let spawnCarry = 0;
    // Authentic natural quartz & desert mineral palette
    const SAND_PALETTE = [
      [0, 0, 0],
      [244, 226, 187], // pale quartz (#F4E2BB)
      [234, 206, 156], // sunlit feldspar
      [227, 200, 150], // light desert sand (#E3C896)
      [207, 169, 114], // warm golden ochre
      [186, 146, 94],  // deeper mineral grain
    ];

    // Living Grove deterministic ecosystem data
    let ecoData = null;
    let ecoLife = []; // butterflies, fireflies, birds, pollen, falling petals

    function resize() {
      // Cap DPR at 1.5 for crisp visuals with ~44% lower GPU/battery drain on Retina & phones
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCanvas.width = Math.floor(width * dpr);
      frontCanvas.height = Math.floor(height * dpr);
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedConePyramid(fillRatio) {
      sandGrid.fill(0);
      sandCount = 0;
      if (fillRatio <= 0.005 || gridW < 4 || gridH < 4) return;
      const cx = Math.floor(gridW * 0.5);
      // Center cone height obeying natural angle of repose (~1:1.35 slope in cell space)
      const peakH = Math.min(Math.floor(gridH * 0.42), Math.floor(gridH * (0.04 + fillRatio * 0.36)));
      const spread = Math.max(8, Math.floor(peakH * 1.48));
      const baseLayer = Math.floor(gridH * fillRatio * 0.09);

      for (let x = 0; x < gridW; x++) {
        const dx = Math.abs(x - cx);
        const coneH = Math.max(0, Math.round(peakH * (1 - dx / Math.max(1, spread))));
        const wave = Math.round(Math.sin(x * 0.09) * 1.5);
        // Subtle twin side mounds near higher fill ratios
        const sideWave = fillRatio > 0.25
          ? Math.round((Math.sin(x * 0.045 + 1.2) * 0.5 + 0.5) * gridH * fillRatio * 0.06)
          : 0;
        const colH = Math.min(gridH - 2, Math.max(0, baseLayer + coneH + sideWave + wave));
        for (let k = 0; k < colH; k++) {
          const y = gridH - 1 - k;
          sandGrid[y * gridW + x] = 1 + Math.floor(Math.random() * 5);
          sandCount++;
        }
      }
    }

    function initSand() {
      // Fine powdery quartz grains (2px desktop, 3px wide screens for smooth 60fps & realism)
      sandCell = width >= 1400 ? 3 : 2;
      gridW = Math.max(80, Math.ceil(width / sandCell));
      gridH = Math.max(80, Math.ceil(height / sandCell));
      sandGrid = new Uint8Array(gridW * gridH);
      colTop = new Int16Array(gridW);
      sandOff.width = gridW;
      sandOff.height = gridH;
      sandImg = sandOffCtx.createImageData(gridW, gridH);
      sandPixels = sandImg.data;
      sandCount = 0;
      spawnCarry = 0;
      impactSparks = [];
      lastTargetProgress = getWorldProgress('sand');
      seedConePyramid(lastTargetProgress);

      sandGrains = [];
      const area = width * height;
      const farCount = Math.min(85, Math.max(36, Math.floor(area / 17000)));
      const nearCount = Math.min(24, Math.max(10, Math.floor(area / 60000)));

      const makeGrain = (z) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        r: z === 0 ? 0.5 + Math.random() * 0.55 : 1.5 + Math.random() * 1.4,
        vy: z === 0 ? 28 + Math.random() * 22 : 145 + Math.random() * 95,
        vx: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        alpha: z === 0 ? 0.2 + Math.random() * 0.18 : 0.24 + Math.random() * 0.26,
      });

      for (let i = 0; i < farCount; i++) sandGrains.push(makeGrain(0));
      for (let i = 0; i < nearCount; i++) sandGrains.push(makeGrain(2));
    }

    function stepSandAutomata(gust, spawnCount, t = 0) {
      // Random, sinuous wavy golden sand strand pouring from above (no straight line, no sandglass!)
      const waveCenter = Math.floor(gridW * 0.5 + Math.sin(t * 0.9) * Math.min(18, gridW * 0.04) + Math.cos(t * 0.43) * Math.min(10, gridW * 0.025));
      for (let i = 0; i < spawnCount; i++) {
        const isThread = Math.random() < 0.7;
        let sx;
        if (isThread) {
          sx = waveCenter + Math.floor((Math.random() + Math.random() - 1) * 7);
        } else {
          sx = Math.floor(Math.random() * gridW);
        }
        if (sx >= 0 && sx < gridW && sandGrid[sx] === 0) {
          sandGrid[sx] = 1 + Math.floor(Math.random() * 5);
          sandCount++;
        }
      }

      // Falling Sand Cellular Automata (bottom-to-top, alternating horizontal scan)
      scanParity ^= 1;
      const windPushRight = gust > 0.28;
      for (let y = gridH - 2; y >= 0; y--) {
        const row = y * gridW;
        const below = (y + 1) * gridW;
        const goRight = (y + scanParity) % 2 === 0;
        const startX = goRight ? 0 : gridW - 1;
        const endX = goRight ? gridW : -1;
        const stepX = goRight ? 1 : -1;

        for (let x = startX; x !== endX; x += stepX) {
          const val = sandGrid[row + x];
          if (val === 0) continue;

          // 1. Check directly below
          if (sandGrid[below + x] === 0) {
            sandGrid[below + x] = val;
            sandGrid[row + x] = 0;
            continue;
          }

          // 2. Check diagonally down-left / down-right to form natural cone pile (angle of repose)
          const tryLeftFirst = Math.random() < 0.5;
          const x1 = tryLeftFirst ? x - 1 : x + 1;
          const x2 = tryLeftFirst ? x + 1 : x - 1;
          if (x1 >= 0 && x1 < gridW && sandGrid[below + x1] === 0) {
            sandGrid[below + x1] = val;
            sandGrid[row + x] = 0;
          } else if (x2 >= 0 && x2 < gridW && sandGrid[below + x2] === 0) {
            sandGrid[below + x2] = val;
            sandGrid[row + x] = 0;
          } else if (windPushRight && y > 0 && sandGrid[(y - 1) * gridW + x] === 0 && Math.random() < gust * 0.08) {
            // Subtle desert breeze skimming exposed surface grains across the crest
            const nx = x + 1;
            if (nx < gridW && sandGrid[row + nx] === 0) {
              sandGrid[row + nx] = val;
              sandGrid[row + x] = 0;
            }
          }
        }
      }
    }

    function renderSand(dt, t) {
      if (gridW === 0 || !sandImg) initSand();
      const progress = getWorldProgress('sand');
      const isLivePomo = settings.mode === 'pomodoro' && runtime.worldPreview < 0;
      const isPouring = runtime.worldPreview >= 0
        ? (!runtime.finaleActive && progress > 0 && progress < 1)
        : (isLivePomo ? (runtime.pomoRunning && !runtime.finaleActive) : !runtime.finaleActive);
      const finaleAmt = (runtime.finaleActive && runtime.finaleType === 'sand')
        ? Math.min(1, (Date.now() - runtime.finaleStartMs) / 2600)
        : 0;

      const gust = Math.max(0, Math.sin(t * 0.36) * 0.72 + Math.sin(t * 0.14 + 1.1) * 0.52) + finaleAmt * 0.45;
      const windX = 10 + gust * 82;

      // Reseed cone pyramid smoothly when user scrubs the preview slider or resets to 0%
      if (progress === 0 && sandCount > 0 && !runtime.finaleActive) {
        seedConePyramid(0);
      } else if (Math.abs(progress - lastTargetProgress) > 0.045 && !runtime.finaleActive) {
        seedConePyramid(progress);
      }
      lastTargetProgress = progress;

      // Constant steady flow rate (Janssen Effect — ONLY flows when timer is running!)
      let toSpawn = 0;
      if (isPouring) {
        const steadyRatePerSec = Math.max(18, Math.min(68, gridW * 0.14));
        spawnCarry += steadyRatePerSec * dt;
        toSpawn = Math.floor(spawnCarry);
        spawnCarry -= toSpawn;
      }

      // Prevent grid overflow over very long sessions by gently compressing deepest bottom row
      if (sandCount > gridW * gridH * 0.38) {
        for (let x = 0; x < gridW; x++) {
          const bot = (gridH - 1) * gridW + x;
          if (sandGrid[bot] !== 0) {
            sandGrid[bot] = 0;
            sandCount--;
          }
        }
      }

      // Run 2 vertical automata substeps so existing falling grains settle cleanly even when paused/ending
      stepSandAutomata(gust, toSpawn, t);
      stepSandAutomata(gust, 0, t);

      // Sunset sky wash during finale (indigo twilight -> rose coral -> glowing amber horizon)
      if (finaleAmt > 0.01) {
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, `rgba(26, 16, 42, ${(0.72 * finaleAmt).toFixed(3)})`);
        sky.addColorStop(0.45, `rgba(168, 72, 54, ${(0.52 * finaleAmt).toFixed(3)})`);
        sky.addColorStop(0.76, `rgba(246, 152, 74, ${(0.58 * finaleAmt).toFixed(3)})`);
        sky.addColorStop(1, `rgba(255, 206, 128, ${(0.28 * finaleAmt).toFixed(3)})`);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);

        // Luminous setting desert sun dipping gracefully toward the dune crest
        const sunY = height * (0.28 + finaleAmt * 0.28);
        const sunR = Math.min(width, height) * 0.14;
        const sunHalo = ctx.createRadialGradient(width * 0.5, sunY, sunR * 0.2, width * 0.5, sunY, sunR * 3.2);
        sunHalo.addColorStop(0, `rgba(255, 240, 194, ${(0.88 * finaleAmt).toFixed(3)})`);
        sunHalo.addColorStop(0.28, `rgba(255, 178, 96, ${(0.45 * finaleAmt).toFixed(3)})`);
        sunHalo.addColorStop(1, 'rgba(255, 120, 56, 0)');
        ctx.fillStyle = sunHalo;
        ctx.beginPath();
        ctx.arc(width * 0.5, sunY, sunR * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 232, 176, ${(0.92 * finaleAmt).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(width * 0.5, sunY, sunR * 0.65, 0, Math.PI * 2);
        ctx.fill();

        // Sweeping silhouette golden desert dune wave behind the quartz cone
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i <= 56; i++) {
          const u = i / 56;
          const x = u * width;
          const y = height - height * (0.20 + finaleAmt * 0.08)
            - Math.sin(u * Math.PI * 2.3 + t * 0.35) * 28 * finaleAmt
            - Math.cos(u * Math.PI * 4.5 - t * 0.2) * 10 * finaleAmt;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        const duneGrad = ctx.createLinearGradient(0, height * 0.58, 0, height);
        duneGrad.addColorStop(0, `rgba(232, 134, 62, ${(0.62 * finaleAmt).toFixed(3)})`);
        duneGrad.addColorStop(1, `rgba(68, 28, 12, ${(0.85 * finaleAmt).toFixed(3)})`);
        ctx.fillStyle = duneGrad;
        ctx.fill();
      }

      // 1. Warm backlit desert atmosphere + subtle golden-hour key glow (top-left light source)
      const glow = ctx.createRadialGradient(width * 0.42, height * 0.56, 10, width * 0.42, height * 0.56, Math.max(width, height) * 0.62);
      glow.addColorStop(0, 'rgba(255, 222, 166, 0.22)');
      glow.addColorStop(0.38, 'rgba(205, 134, 62, 0.10)');
      glow.addColorStop(1, 'rgba(14, 9, 5, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Random sinuous wavy golden sand strand pouring organically from above (no straight line!)
      const baseCx = width * 0.5 + Math.sin(t * 0.9) * Math.min(36, width * 0.032) + Math.cos(t * 0.43) * Math.min(20, width * 0.018);
      const apexRow = colTop[Math.floor(gridW * 0.5)] || gridH;
      const apexY = Math.min(height, apexRow * sandCell);
      if (isPouring) {
        const drawWaveStrand = (stroke, lineW, phaseShift, ampMul) => {
          ctx.beginPath();
          const steps = 28;
          for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const y = u * apexY;
            const sway = (Math.sin(y * 0.019 - t * 3.1 + phaseShift) * 9 + Math.cos(y * 0.044 + t * 2.0 + phaseShift) * 4.5) * ampMul * (0.35 + u * 0.85);
            const x = baseCx + sway;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lineW;
          ctx.lineCap = 'round';
          ctx.stroke();
        };

        const haloG = ctx.createLinearGradient(0, 0, 0, apexY + 8);
        haloG.addColorStop(0, 'rgba(255, 236, 194, 0.04)');
        haloG.addColorStop(0.25, 'rgba(255, 217, 163, 0.16)');
        haloG.addColorStop(0.9, 'rgba(244, 210, 152, 0.14)');
        haloG.addColorStop(1, 'rgba(255, 224, 168, 0.05)');
        drawWaveStrand(haloG, 9, 0, 1.0);

        const strandG = ctx.createLinearGradient(0, 0, 0, apexY);
        strandG.addColorStop(0, 'rgba(255, 244, 214, 0.14)');
        strandG.addColorStop(0.2, 'rgba(255, 236, 194, 0.36)');
        strandG.addColorStop(1, 'rgba(255, 220, 156, 0.28)');
        drawWaveStrand(strandG, 1.8, 0, 1.0);
        drawWaveStrand(strandG, 1.0, 1.9, 1.35);

        // Micro-bounce quartz sparkles scattering gently where wavy strand hits cone apex
        const landX = baseCx + (Math.sin(apexY * 0.019 - t * 3.1) * 9 + Math.cos(apexY * 0.044 + t * 2.0) * 4.5);
        if (Math.random() < 0.42 && impactSparks.length < 44 && apexY < height - 10) {
          impactSparks.push({
            x: landX + (Math.random() - 0.5) * 8,
            y: apexY - 1,
            vx: (Math.random() - 0.5) * 40 + windX * 0.2,
            vy: -16 - Math.random() * 26,
            life: 0.28 + Math.random() * 0.34,
            age: 0,
            r: 0.6 + Math.random() * 0.85,
          });
        }
      }

      // 3. Far ambient golden dust motes
      for (const g of sandGrains) {
        if (g.z !== 0) continue;
        g.x += (windX * 0.3 + g.vx + Math.sin(t * 1.1 + g.phase) * 7) * dt;
        g.y += g.vy * dt;
        if (g.y > height * 0.92 || g.x > width + 16 || g.x < -16) {
          g.x = Math.random() * (width + 120) - 60;
          g.y = -8 - Math.random() * 40;
        }
        ctx.globalAlpha = g.alpha;
        ctx.fillStyle = '#f4e2bb';
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 4. Compute top settled column heights for true slipface surface-normal lighting!
      for (let x = 0; x < gridW; x++) {
        let topY = gridH;
        for (let y = 0; y < gridH; y++) {
          if (sandGrid[y * gridW + x] !== 0) {
            // Skip sparse isolated falling air grains when finding pile crest
            if (y + 1 < gridH && sandGrid[(y + 1) * gridW + x] !== 0) {
              topY = y;
              break;
            }
          }
        }
        colTop[x] = topY;
      }

      // Blit cellular automata grid with slipface lighting, strata modulation, AO & sparkling quartz glints
      const len = gridW * gridH;
      for (let i = 0; i < len; i++) {
        const p = i * 4;
        const val = sandGrid[i];
        if (val === 0) {
          sandPixels[p + 3] = 0;
          continue;
        }
        const y = (i / gridW) | 0;
        const x = i - y * gridW;
        const base = SAND_PALETTE[val];

        const airAbove = y === 0 || sandGrid[i - gridW] === 0;
        const falling = y < gridH - 1 && sandGrid[i + gridW] === 0;

        // Real slope lighting: left windward slope bright golden, right leeward slipface velvety shadow
        const xl = x > 1 ? x - 2 : x;
        const xr = x < gridW - 2 ? x + 2 : x;
        const slope = colTop[xr] - colTop[xl]; // >0 = sloping down-right (faces top-left sun)
        const sunFace = Math.max(-0.22, Math.min(0.24, slope * 0.048));

        // Subtle wind-carved horizontal strata variation inside settled pile
        const depthFromCrest = Math.max(0, y - colTop[x]);
        const strata = Math.sin(depthFromCrest * 0.28 + Math.sin(x * 0.06) * 1.4) * 0.055;
        const ao = Math.min(0.42, depthFromCrest / Math.max(24, gridH * 0.34) * 0.42);

        let light = 0.96 + sunFace + strata - ao;
        if (airAbove && !falling) light += 0.20;
        if (falling) light += 0.14;

        // Two-layer panning noise intersection trick for sparse sparkling quartz crystal glints!
        let r = base[0] * light;
        let gr = base[1] * light;
        let b = base[2] * light;
        // Cooler desaturated shadow bias in deep ambient occlusion crevices
        if (ao > 0.16 && !falling) {
          r -= ao * 14;
          gr -= ao * 18;
          b -= ao * 8;
        }
        if ((airAbove || depthFromCrest < 3) && !falling) {
          const n1 = Math.sin(x * 12.7 + t * 2.4 + y * 5.3);
          const n2 = Math.cos(x * 7.1 - t * 3.1 + y * 11.9);
          if (n1 * n2 > 0.945) {
            r = 255;
            gr = 247;
            b = 224;
          }
        }

        sandPixels[p]     = r < 0 ? 0 : r > 255 ? 255 : r | 0;
        sandPixels[p + 1] = gr < 0 ? 0 : gr > 255 ? 255 : gr | 0;
        sandPixels[p + 2] = b < 0 ? 0 : b > 255 ? 255 : b | 0;
        sandPixels[p + 3] = falling ? 236 : 255;
      }
      sandOffCtx.putImageData(sandImg, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sandOff, 0, 0, width, height);
      ctx.restore();

      // Render micro-bounce quartz impact sparkles around the cone apex
      for (let i = impactSparks.length - 1; i >= 0; i--) {
        const s = impactSparks[i];
        s.age += dt;
        if (s.age >= s.life) {
          impactSparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 120 * dt;
        ctx.globalAlpha = (1 - s.age / s.life) * 0.85;
        ctx.fillStyle = '#fff2cf';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 5. Soft sunlit desert haze skimming across the cone during breeze gusts
      if (gust > 0.16) {
        const hazeY = height * (0.64 - progress * 0.16);
        const hGrad = ctx.createLinearGradient(0, hazeY - 35, 0, height);
        hGrad.addColorStop(0, 'rgba(244, 222, 178, 0)');
        hGrad.addColorStop(0.55, `rgba(244, 222, 178, ${(gust * 0.12).toFixed(3)})`);
        hGrad.addColorStop(1, 'rgba(244, 222, 178, 0)');
        ctx.fillStyle = hGrad;
        ctx.fillRect(0, hazeY - 35, width, height - hazeY + 35);
      }

      // 6. FRONT CANVAS (above flip cards!) — 3D near-camera bokeh quartz grains popping off screen
      for (const g of sandGrains) {
        if (g.z !== 2) continue;
        g.x += (windX * 1.1 + g.vx * 1.4 + Math.sin(t * 2.4 + g.phase) * (16 + gust * 26)) * dt;
        g.y += g.vy * (1 + gust * 0.22) * dt;
        if (g.y > height + 30 || g.x > width + 40) {
          g.x = Math.random() * (width + 180) - 100;
          g.y = -20 - Math.random() * 80;
        }
        const fg = fctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r * 2.2);
        fg.addColorStop(0, `rgba(255, 236, 192, ${g.alpha})`);
        fg.addColorStop(0.55, `rgba(227, 192, 134, ${g.alpha * 0.42})`);
        fg.addColorStop(1, 'rgba(227, 192, 134, 0)');
        fctx.fillStyle = fg;
        fctx.beginPath();
        fctx.arc(g.x, g.y, g.r * 2.2, 0, Math.PI * 2);
        fctx.fill();
      }
    }

    function initEcosystem() {
      const rand = mulberry32(42077);
      const grasses = [];
      const grassCount = 220;
      for (let i = 0; i < grassCount; i++) {
        const u = rand();
        const distFromCenter = Math.abs(u - 0.5) * 2; // 0 center -> 1 edges
        grasses.push({
          u,
          distFromCenter,
          h: 18 + rand() * 58 * (1 - distFromCenter * 0.22),
          lean: (rand() - 0.5) * 26,
          phase: rand() * Math.PI * 2,
          hue: rand(),
          w: 1.1 + rand() * 1.9,
        });
      }

      const flowers = [];
      const flowerColors = ['#fff5d6', '#ffd166', '#f4a2c0', '#c8b6ff', '#a8f0c6'];
      for (let i = 0; i < 28; i++) {
        const u = 0.06 + rand() * 0.88;
        flowers.push({
          u,
          dist: Math.abs(u - 0.5) * 2,
          stemH: 22 + rand() * 34,
          size: 3 + rand() * 3.6,
          color: flowerColors[Math.floor(rand() * flowerColors.length)],
          phase: rand() * Math.PI * 2,
          appearAt: 0.36 + rand() * 0.42,
        });
      }

      const mushrooms = [];
      for (let i = 0; i < 5; i++) {
        mushrooms.push({
          offsetX: (rand() - 0.5) * 160,
          scale: 0.7 + rand() * 0.7,
          appearAt: 0.52 + rand() * 0.22,
        });
      }

      const bgTrees = [];
      const treeSpots = [0.1, 0.2, 0.31, 0.69, 0.81, 0.91];
      treeSpots.forEach((u, idx) => {
        bgTrees.push({
          u,
          scale: 0.55 + rand() * 0.45,
          appearAt: 0.58 + (idx % 3) * 0.09,
          phase: rand() * Math.PI * 2,
        });
      });

      // Living creatures & pollen
      ecoLife = [];
      for (let i = 0; i < 24; i++) {
        ecoLife.push({ kind: 'pollen', x: rand(), y: rand(), r: 1 + rand() * 2, phase: rand() * 6.28, speed: 0.4 + rand() * 0.8 });
      }
      for (let i = 0; i < 16; i++) {
        ecoLife.push({ kind: 'firefly', x: rand(), y: 0.56 + rand() * 0.34, phase: rand() * 6.28, speed: 0.5 + rand() * 0.9 });
      }
      const bColors = ['#ffd88a', '#f7b2c4', '#a8e6ff', '#e4ffc4'];
      for (let i = 0; i < 4; i++) {
        ecoLife.push({
          kind: 'butterfly',
          x: 0.15 + rand() * 0.7,
          y: 0.42 + rand() * 0.36,
          vx: (rand() < 0.5 ? -1 : 1) * (18 + rand() * 14),
          phase: rand() * 6.28,
          color: bColors[i % bColors.length],
          appearAt: 0.5 + i * 0.1,
        });
      }
      for (let i = 0; i < 4; i++) {
        ecoLife.push({
          kind: 'bird',
          x: rand(),
          y: 0.14 + rand() * 0.24,
          speed: 22 + rand() * 16,
          phase: rand() * 6.28,
          size: 5 + rand() * 3.5,
          appearAt: 0.68 + i * 0.07,
        });
      }
      for (let i = 0; i < 18; i++) {
        ecoLife.push({
          kind: 'petal',
          x: rand(),
          y: rand(),
          vy: 14 + rand() * 18,
          vx: -10 - rand() * 12,
          phase: rand() * 6.28,
          color: i % 2 === 0 ? '#ffd8e6' : '#c6f0b0',
        });
      }

      ecoData = { grasses, flowers, mushrooms, bgTrees };
    }

    function groundYAt(x) {
      const u = x / Math.max(1, width);
      const hill = Math.sin(u * Math.PI) * Math.min(34, height * 0.045);
      return height - Math.max(46, height * 0.10) - hill;
    }

    function drawTreeBranch(c, x, y, len, angle, depth, thick, g, sway) {
      if (depth <= 0 || len < 5) return;
      const swayAmt = sway * (0.4 + (6 - depth) * 0.18);
      const endX = x + Math.sin(angle + swayAmt) * len;
      const endY = y - Math.cos(angle + swayAmt) * len;

      const ctrlX = (x + endX) * 0.5 + Math.cos(angle) * (len * 0.08);
      const ctrlY = (y + endY) * 0.5;

      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      c.strokeStyle = depth >= 4 ? '#4a3120' : '#5b3d28';
      c.lineWidth = thick;
      c.lineCap = 'round';
      c.stroke();

      // Sunlit warm bark highlight on right edge of main trunk
      if (depth >= 4) {
        c.beginPath();
        c.moveTo(x + thick * 0.24, y);
        c.quadraticCurveTo(ctrlX + thick * 0.2, ctrlY, endX + thick * 0.18, endY);
        c.strokeStyle = 'rgba(155, 118, 78, 0.36)';
        c.lineWidth = Math.max(1.2, thick * 0.2);
        c.stroke();
      }

      // Organic multi-lobe painterly leaf clusters (instead of flat spheres!)
      const leafProg = Math.min(1, Math.max(0, (g - (0.30 + (5 - depth) * 0.06)) / 0.34));
      if (depth <= 3 && leafProg > 0.01) {
        const scale = leafProg * Math.min(1.25, Math.max(0.75, Math.min(width, height) / 760));
        const leafCount = depth === 1 ? 7 : depth === 2 ? 6 : 4;
        const baseRad = (depth === 1 ? 9 : depth === 2 ? 12 : 14) * scale;
        const seed = Math.abs(Math.sin(x * 12.9898 + y * 78.233));

        c.save();
        for (let i = 0; i < leafCount; i++) {
          const ang = (i / leafCount) * Math.PI * 2 + seed * 6.28 + sway * 1.4;
          const dist = baseRad * (0.45 + ((i * 37) % 10) * 0.065);
          const lx = endX + Math.cos(ang) * dist;
          const ly = endY + Math.sin(ang) * dist * 0.72;
          const lw = baseRad * (0.78 + (i % 3) * 0.16);
          const lh = lw * 0.56;

          c.globalAlpha = (i === 0 ? 0.82 : 0.68) * leafProg;
          if (i < 2) {
            c.fillStyle = '#1b4a2c'; // deep canopy shadow
          } else if (i < leafCount - 2) {
            c.fillStyle = depth === 1 ? '#3d8b46' : '#2d6e39'; // rich mid emerald
          } else {
            c.fillStyle = depth === 1 ? '#8fda64' : '#65b856'; // sunlit golden-lime outer leaves
          }
          c.beginPath();
          c.ellipse(lx, ly, lw, lh, ang * 0.35 + (i % 2 ? 0.4 : -0.4), 0, Math.PI * 2);
          c.fill();
        }

        // Delicate full-sanctuary blossoms nestled across sunlit tips
        const blossomProg = Math.min(1, Math.max(0, (g - 0.78) / 0.22));
        if (depth === 1 && blossomProg > 0.05) {
          c.globalAlpha = 0.88 * blossomProg;
          c.fillStyle = (Math.floor(x + y) % 2 === 0) ? '#ffe8f0' : '#fff5c8';
          const bx = endX + Math.cos(seed * 6.28) * baseRad * 0.6;
          const by = endY + Math.sin(seed * 6.28) * baseRad * 0.45;
          for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2;
            c.beginPath();
            c.arc(bx + Math.cos(pa) * 2.4 * blossomProg, by + Math.sin(pa) * 2.4 * blossomProg, 1.8 * blossomProg, 0, Math.PI * 2);
            c.fill();
          }
          c.fillStyle = '#ffd166';
          c.beginPath();
          c.arc(bx, by, 1.3 * blossomProg, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }

      const subProg = Math.min(1, Math.max(0, (g - (0.18 + (6 - depth) * 0.085)) / 0.26));
      if (subProg > 0.02) {
        const spread = 0.44 + (depth === 5 ? 0.08 : 0);
        drawTreeBranch(c, endX, endY, len * 0.74 * subProg, angle - spread, depth - 1, thick * 0.68, g, sway);
        drawTreeBranch(c, endX, endY, len * 0.72 * subProg, angle + spread * 0.94, depth - 1, thick * 0.68, g, sway);
        if (depth >= 4 && subProg > 0.55) {
          drawTreeBranch(c, endX, endY, len * 0.62 * subProg, angle + 0.05, depth - 2, thick * 0.52, g, sway);
        }
      }
    }

    function renderEcosystem(dt, t) {
      if (!ecoData) initEcosystem();
      const g = getWorldProgress('ecosystem');
      const wind = Math.sin(t * 0.85) * 0.032 + Math.sin(t * 1.9) * 0.012;
      const finaleAmt = (runtime.finaleActive && runtime.finaleType === 'ecosystem')
        ? Math.min(1, (Date.now() - runtime.finaleStartMs) / 2800)
        : 0;

      // Golden-pink forest sunset wash during completion finale!
      if (finaleAmt > 0.01) {
        const sSky = ctx.createLinearGradient(0, 0, 0, height);
        sSky.addColorStop(0, `rgba(42, 22, 56, ${(0.68 * finaleAmt).toFixed(3)})`);
        sSky.addColorStop(0.42, `rgba(182, 86, 98, ${(0.5 * finaleAmt).toFixed(3)})`);
        sSky.addColorStop(0.75, `rgba(248, 168, 92, ${(0.52 * finaleAmt).toFixed(3)})`);
        sSky.addColorStop(1, `rgba(92, 68, 38, ${(0.3 * finaleAmt).toFixed(3)})`);
        ctx.fillStyle = sSky;
        ctx.fillRect(0, 0, width, height);

        const sSunY = height * (0.34 + finaleAmt * 0.22);
        const sSunR = Math.min(width, height) * 0.13;
        const sHalo = ctx.createRadialGradient(width * 0.5, sSunY, sSunR * 0.2, width * 0.5, sSunY, sSunR * 3.4);
        sHalo.addColorStop(0, `rgba(255, 240, 198, ${(0.88 * finaleAmt).toFixed(3)})`);
        sHalo.addColorStop(0.32, `rgba(255, 168, 118, ${(0.42 * finaleAmt).toFixed(3)})`);
        sHalo.addColorStop(1, 'rgba(255, 120, 96, 0)');
        ctx.fillStyle = sHalo;
        ctx.beginPath();
        ctx.arc(width * 0.5, sSunY, sSunR * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 1. Soft morning sun glow & volumetric sunbeams
      const sunX = width * 0.78;
      const sunY = height * 0.18;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, Math.max(width, height) * 0.62);
      sunGlow.addColorStop(0, `rgba(255, 240, 186, ${0.14 + g * 0.12})`);
      sunGlow.addColorStop(0.35, `rgba(140, 210, 150, ${0.06 + g * 0.06})`);
      sunGlow.addColorStop(1, 'rgba(8, 18, 15, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);

      // Diagonal god-rays
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const bx = width * (0.28 + i * 0.16) + Math.sin(t * 0.15 + i) * 18;
        const rayGrad = ctx.createLinearGradient(sunX, 0, bx, height);
        rayGrad.addColorStop(0, `rgba(245, 248, 200, ${0.055 + g * 0.035})`);
        rayGrad.addColorStop(1, 'rgba(245, 248, 200, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(sunX - 20 + i * 24, 0);
        ctx.lineTo(sunX + 40 + i * 24, 0);
        ctx.lineTo(bx + 110, height);
        ctx.lineTo(bx - 70, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Distant rolling misty hills
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const y = height * 0.78 - Math.sin(u * Math.PI * 1.8 + 0.4) * 42 - Math.cos(u * Math.PI * 3.5) * 14;
        ctx.lineTo(u * width, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = 'rgba(22, 52, 42, 0.58)';
      ctx.fill();

      // 3. Background secondary woodland trees (rise when g > 0.58)
      for (const bt of ecoData.bgTrees) {
        const p = Math.min(1, Math.max(0, (g - bt.appearAt) / 0.25));
        if (p <= 0.02) continue;
        const bx = bt.u * width;
        const by = groundYAt(bx) + 8;
        const th = Math.min(height * 0.24, 175) * bt.scale * p;
        ctx.save();
        ctx.globalAlpha = 0.48 * p;
        ctx.strokeStyle = '#203b2f';
        ctx.lineWidth = 4 * bt.scale * p;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.sin(t * 0.6 + bt.phase) * 4, by - th * 0.62);
        ctx.stroke();

        ctx.fillStyle = '#2d6346';
        ctx.beginPath();
        ctx.arc(bx + Math.sin(t * 0.6 + bt.phase) * 5, by - th * 0.72, th * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Central Hero Seed -> Sprout -> Full Branching Tree
      const treeX = width * 0.5;
      const treeGroundY = groundYAt(treeX);

      // Gentle glowing sanctuary aura around roots at high focus
      if (g > 0.85) {
        const auraP = (g - 0.85) / 0.15;
        const rg = ctx.createRadialGradient(treeX, treeGroundY - 20, 10, treeX, treeGroundY - 20, 220 * auraP);
        rg.addColorStop(0, `rgba(182, 245, 146, ${0.18 * auraP})`);
        rg.addColorStop(1, 'rgba(182, 245, 146, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(treeX, treeGroundY - 20, 220 * auraP, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate pale roots spreading inside the soil as tree grows
      if (g > 0.03) {
        const rp = Math.min(1, g / 0.45);
        ctx.save();
        ctx.strokeStyle = 'rgba(196, 168, 124, 0.55)';
        ctx.lineWidth = 1.6 + rp * 2;
        ctx.lineCap = 'round';
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo(treeX, treeGroundY + 2);
          ctx.quadraticCurveTo(treeX + i * 18 * rp, treeGroundY + 18 * rp, treeX + i * 38 * rp, treeGroundY + 26 * rp + Math.abs(i) * 4);
          ctx.stroke();
        }
        ctx.restore();
      }

      // The Golden Seed (visible at start & pulsing gently)
      if (g < 0.22) {
        const seedAlpha = g < 0.12 ? 1 : 1 - (g - 0.12) / 0.10;
        ctx.save();
        ctx.globalAlpha = seedAlpha;
        const pulse = 1 + Math.sin(t * 3.0) * 0.08;
        const sg = ctx.createRadialGradient(treeX, treeGroundY + 4, 2, treeX, treeGroundY + 4, 28 * pulse);
        sg.addColorStop(0, 'rgba(255, 224, 130, 0.6)');
        sg.addColorStop(1, 'rgba(255, 224, 130, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(treeX, treeGroundY + 4, 28 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#e7b96b';
        ctx.beginPath();
        ctx.ellipse(treeX, treeGroundY + 4, 8, 5.2, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Tender Sprout Shoot (g: 0.06 -> 0.24)
      if (g >= 0.05 && g < 0.30) {
        const sp = Math.min(1, (g - 0.05) / 0.18);
        const sh = 56 * sp;
        const topX = treeX + Math.sin(t * 1.4) * 5 * sp;
        const topY = treeGroundY - sh;
        ctx.beginPath();
        ctx.moveTo(treeX, treeGroundY + 2);
        ctx.quadraticCurveTo(treeX - 6 * sp, treeGroundY - sh * 0.5, topX, topY);
        ctx.strokeStyle = '#7ad462';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Two unfurling cotyledon leaves
        const lSize = 14 * sp;
        ctx.fillStyle = '#9be67c';
        ctx.beginPath();
        ctx.ellipse(topX - lSize * 0.7, topY - 2, lSize, lSize * 0.45, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(topX + lSize * 0.7, topY - 2, lSize, lSize * 0.45, 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Recursive Organic Tree (g >= 0.16)
      if (g >= 0.16) {
        const tp = Math.min(1, (g - 0.16) / 0.72);
        const trunkLen = Math.min(height * 0.25, 195) * (0.25 + 0.75 * tp);
        const trunkThick = Math.max(5, 19 * tp);
        drawTreeBranch(ctx, treeX, treeGroundY + 4, trunkLen, 0, 5, trunkThick, g, wind);
      }

      // 5. Rich Curved Earth Hillock Ground
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= 48; i++) {
        const x = (i / 48) * width;
        ctx.lineTo(x, groundYAt(x));
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const soilGrad = ctx.createLinearGradient(0, treeGroundY - 12, 0, height);
      soilGrad.addColorStop(0, '#2a4a2d');
      soilGrad.addColorStop(0.18, '#1e2c1e');
      soilGrad.addColorStop(0.55, '#19140e');
      soilGrad.addColorStop(1, '#0b0805');
      ctx.fillStyle = soilGrad;
      ctx.fill();

      // 6. Swaying Meadow Grasses spreading outward as focus deepens
      for (const gr of ecoData.grasses) {
        const appearAt = 0.08 + gr.distFromCenter * 0.56;
        const gp = Math.min(1, Math.max(0, (g - appearAt) / 0.22));
        if (gp <= 0.02) continue;
        const x = gr.u * width;
        const y = groundYAt(x) + 4;
        const sway = Math.sin(t * 1.6 + gr.phase + gr.u * 6) * (6 + gp * 7);
        const bh = gr.h * gp;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + (gr.lean + sway) * 0.45, y - bh * 0.55, x + gr.lean + sway, y - bh);
        ctx.strokeStyle = gr.hue > 0.5 ? '#5cb058' : '#3d8242';
        ctx.lineWidth = gr.w;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // 7. Tiny Forest Mushrooms near roots
      for (const m of ecoData.mushrooms) {
        const mp = Math.min(1, Math.max(0, (g - m.appearAt) / 0.16));
        if (mp <= 0.02) continue;
        const mx = treeX + m.offsetX;
        const my = groundYAt(mx) + 2;
        const s = m.scale * mp;
        ctx.fillStyle = '#e8dcc8';
        ctx.fillRect(mx - 2.2 * s, my - 9 * s, 4.4 * s, 9 * s);
        ctx.fillStyle = '#c85a4a';
        ctx.beginPath();
        ctx.arc(mx, my - 9 * s, 7.5 * s, Math.PI, 0);
        ctx.fill();
      }

      // 8. Blooming 5-Petal Wildflowers across the meadow
      for (const fl of ecoData.flowers) {
        const fp = Math.min(1, Math.max(0, (g - fl.appearAt) / 0.18));
        if (fp <= 0.02) continue;
        const fx = fl.u * width;
        const fy = groundYAt(fx) + 3;
        const sway = Math.sin(t * 1.4 + fl.phase) * 5;
        const sh = fl.stemH * fp;
        const topX = fx + sway;
        const topY = fy - sh;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(fx + sway * 0.5, fy - sh * 0.5, topX, topY);
        ctx.strokeStyle = '#68ba60';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const pr = fl.size * fp;
        ctx.fillStyle = fl.color;
        for (let p = 0; p < 5; p++) {
          const ang = (p / 5) * Math.PI * 2 + fl.phase;
          ctx.beginPath();
          ctx.ellipse(topX + Math.cos(ang) * pr * 0.72, topY + Math.sin(ang) * pr * 0.72, pr * 0.55, pr * 0.34, ang, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(topX, topY, pr * 0.36, 0, Math.PI * 2);
        ctx.fill();
      }

      // 8b. Extra Celebratory Forest Flowers Burst & Sunset Petal Shower during Finale!
      if (finaleAmt > 0.05) {
        const bloomColors = ['#ffe6f0', '#ffd166', '#f497b6', '#d8c4ff', '#fff5cc'];
        for (let i = 0; i < 34; i++) {
          const u = (i + 0.5) / 34;
          const wave = Math.min(1, Math.max(0, (finaleAmt * 1.4 - Math.abs(u - 0.5) * 0.9) * 1.4));
          if (wave <= 0.02) continue;
          const fx = u * width + Math.sin(i * 4.1) * 10;
          const fy = groundYAt(fx) + 2;
          const sh = (24 + (i % 4) * 9) * wave;
          const sway = Math.sin(t * 1.6 + i) * 5;
          const tx = fx + sway;
          const ty = fy - sh;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.quadraticCurveTo(fx + sway * 0.4, fy - sh * 0.5, tx, ty);
          ctx.strokeStyle = '#7ad46d';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          const pr = (4.5 + (i % 3) * 1.2) * wave;
          ctx.fillStyle = bloomColors[i % bloomColors.length];
          for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2 + t * 0.4 + i;
            ctx.beginPath();
            ctx.ellipse(tx + Math.cos(ang) * pr * 0.72, ty + Math.sin(ang) * pr * 0.72, pr * 0.56, pr * 0.34, ang, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#ffe066';
          ctx.beginPath();
          ctx.arc(tx, ty, pr * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }

        // Front drifting golden sunset flower petals
        for (let i = 0; i < 26; i++) {
          const px = ((i * 89.7 + t * (28 + (i % 5) * 6)) % (width + 60)) - 30;
          const py = ((i * 53.3 + t * (34 + (i % 4) * 7)) % (height + 40)) - 20;
          fctx.save();
          fctx.translate(px, py);
          fctx.rotate(t * 1.8 + i);
          fctx.globalAlpha = 0.78 * finaleAmt;
          fctx.fillStyle = bloomColors[i % bloomColors.length];
          fctx.beginPath();
          fctx.ellipse(0, 0, 5.2, 2.5, 0, 0, Math.PI * 2);
          fctx.fill();
          fctx.restore();
        }
        fctx.globalAlpha = 1;
      }

      // 9. FRONT CANVAS (above flip cards!) — Pollen, Butterflies, Birds, Fireflies & Falling Petals
      for (const life of ecoLife) {
        if (life.kind === 'pollen' && g > 0.30) {
          const a = Math.min(1, (g - 0.30) / 0.25) * 0.35;
          const px = ((life.x * width + t * 8 * life.speed + Math.sin(t + life.phase) * 18) % width + width) % width;
          const py = ((life.y * height - t * 6 * life.speed) % height + height) % height;
          fctx.globalAlpha = a * (0.55 + 0.45 * Math.sin(t * 1.8 + life.phase));
          fctx.fillStyle = '#fff3be';
          fctx.beginPath();
          fctx.arc(px, py, life.r, 0, Math.PI * 2);
          fctx.fill();
        } else if (life.kind === 'firefly' && g > 0.65) {
          const a = Math.min(1, (g - 0.65) / 0.25);
          const fx = life.x * width + Math.sin(t * 0.65 * life.speed + life.phase) * 34;
          const fy = life.y * height + Math.cos(t * 0.8 * life.speed + life.phase) * 20;
          const glowA = (0.3 + 0.7 * Math.pow(Math.max(0, Math.sin(t * 2.3 + life.phase)), 2)) * a;
          const fg = fctx.createRadialGradient(fx, fy, 0, fx, fy, 11);
          fg.addColorStop(0, `rgba(255, 245, 150, ${glowA})`);
          fg.addColorStop(1, 'rgba(255, 245, 150, 0)');
          fctx.fillStyle = fg;
          fctx.beginPath();
          fctx.arc(fx, fy, 11, 0, Math.PI * 2);
          fctx.fill();
        } else if (life.kind === 'butterfly' && g > life.appearAt) {
          life.x += (life.vx * dt) / Math.max(1, width);
          if (life.x > 1.06) life.x = -0.06;
          if (life.x < -0.06) life.x = 1.06;
          const bx = life.x * width;
          const by = life.y * height + Math.sin(t * 2.5 + life.phase) * 24;
          const flap = Math.abs(Math.sin(t * 10 + life.phase));
          fctx.save();
          fctx.translate(bx, by);
          fctx.globalAlpha = 0.85;
          fctx.fillStyle = life.color;
          fctx.beginPath();
          fctx.ellipse(-4 * flap, -2, 6 * Math.max(0.25, flap), 4, -0.3, 0, Math.PI * 2);
          fctx.ellipse(4 * flap, -2, 6 * Math.max(0.25, flap), 4, 0.3, 0, Math.PI * 2);
          fctx.fill();
          fctx.restore();
        } else if (life.kind === 'bird' && g > life.appearAt) {
          life.x += (life.speed * dt) / Math.max(1, width);
          if (life.x > 1.08) life.x = -0.08;
          const bx = life.x * width;
          const by = life.y * height + Math.sin(t * 1.1 + life.phase) * 14;
          const wing = Math.sin(t * 6.5 + life.phase) * life.size * 0.65;
          fctx.save();
          fctx.globalAlpha = 0.62;
          fctx.strokeStyle = '#dff2d8';
          fctx.lineWidth = 1.6;
          fctx.lineCap = 'round';
          fctx.beginPath();
          fctx.moveTo(bx - life.size, by + wing);
          fctx.quadraticCurveTo(bx - life.size * 0.4, by - 3, bx, by);
          fctx.quadraticCurveTo(bx + life.size * 0.4, by - 3, bx + life.size, by + wing);
          fctx.stroke();
          fctx.restore();
        } else if (life.kind === 'petal' && g > 0.82) {
          const a = Math.min(1, (g - 0.82) / 0.18) * 0.7;
          life.y += (life.vy * dt) / Math.max(1, height);
          life.x += ((life.vx + Math.sin(t * 1.4 + life.phase) * 18) * dt) / Math.max(1, width);
          if (life.y > 1.04) { life.y = -0.04; life.x = Math.random(); }
          if (life.x < -0.04) life.x = 1.04;
          fctx.save();
          fctx.translate(life.x * width, life.y * height);
          fctx.rotate(t * 1.4 + life.phase);
          fctx.globalAlpha = a;
          fctx.fillStyle = life.color;
          fctx.beginPath();
          fctx.ellipse(0, 0, 4.5, 2.2, 0, 0, Math.PI * 2);
          fctx.fill();
          fctx.restore();
        }
      }
      fctx.globalAlpha = 1;
    }

    function seedParticles(type) {
      particles = [];
      const area = width * height;
      if (type === 'rain') {
        const count = Math.min(130, Math.max(45, Math.floor(area / 11000)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            len: 12 + Math.random() * 20,
            speed: 380 + Math.random() * 290,
            alpha: 0.08 + Math.random() * 0.22,
          });
        }
      } else if (type === 'stars') {
        const count = Math.min(150, Math.max(55, Math.floor(area / 9500)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.6 + Math.random() * 1.6,
            phase: Math.random() * Math.PI * 2,
            speed: 0.5 + Math.random() * 1.6,
            base: 0.25 + Math.random() * 0.65,
          });
        }
      } else if (type === 'sakura') {
        const count = Math.min(42, Math.max(18, Math.floor(area / 32000)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: 5 + Math.random() * 6,
            vx: -14 - Math.random() * 22,
            vy: 24 + Math.random() * 26,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 1 + Math.random() * 1.2,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 1.6,
            alpha: 0.35 + Math.random() * 0.4,
          });
        }
      } else if (type === 'dust') {
        const count = Math.min(55, Math.max(22, Math.floor(area / 26000)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 1 + Math.random() * 2.2,
            vx: (Math.random() - 0.5) * 12,
            vy: -6 - Math.random() * 12,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.08 + Math.random() * 0.22,
          });
        }
      } else if (type === 'sand') {
        initSand();
      } else if (type === 'ecosystem') {
        initEcosystem();
      } else if (type === 'snow') {
        initSnow();
      } else if (type === 'buddy') {
        initBuddy();
      }
    }

    /* ---------- Winter Snowfall (Random Collecting Drifts) ---------- */
    const SNOW_BINS = 128;
    let snowBins = new Float32Array(SNOW_BINS);
    let snowFlakes = [];

    function initSnow() {
      snowBins = new Float32Array(SNOW_BINS);
      for (let i = 0; i < SNOW_BINS; i++) {
        snowBins[i] = 8 + Math.sin(i * 0.09) * 4 + Math.random() * 3;
      }
      snowFlakes = [];
      const area = width * height;
      const farN = Math.min(70, Math.max(28, Math.floor(area / 20000)));
      const midN = Math.min(90, Math.max(38, Math.floor(area / 14000)));
      const nearN = Math.min(18, Math.max(8, Math.floor(area / 70000)));
      // Classic gentle Christmas snowdrop: soft round flakes drifting peacefully
      const makeFlake = (z) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        r: z === 0 ? 0.9 + Math.random() * 1.0 : z === 1 ? 1.8 + Math.random() * 2.0 : 3.2 + Math.random() * 2.8,
        vy: z === 0 ? 18 + Math.random() * 14 : z === 1 ? 30 + Math.random() * 22 : 52 + Math.random() * 28,
        phase: Math.random() * 6.28,
        sway: z === 0 ? 7 : z === 1 ? 14 : 20,
        rot: 0,
        crystal: false,
        alpha: z === 0 ? 0.32 + Math.random() * 0.22 : z === 1 ? 0.72 + Math.random() * 0.26 : 0.42 + Math.random() * 0.26,
      });
      for (let i = 0; i < farN; i++) snowFlakes.push(makeFlake(0));
      for (let i = 0; i < midN; i++) snowFlakes.push(makeFlake(1));
      for (let i = 0; i < nearN; i++) snowFlakes.push(makeFlake(2));
    }

    function snowHeightAt(x) {
      const f = Math.min(SNOW_BINS - 1, Math.max(0, (x / Math.max(1, width)) * (SNOW_BINS - 1)));
      const i0 = Math.floor(f);
      const i1 = Math.min(SNOW_BINS - 1, i0 + 1);
      const frac = f - i0;
      return snowBins[i0] * (1 - frac) + snowBins[i1] * frac;
    }

    function renderSnow(dt, t) {
      const gust = Math.sin(t * 0.35) * 26 + Math.sin(t * 0.14 + 0.9) * 18;
      const maxSnowH = Math.min(height * 0.20, 145);

      // Soft arctic twilight glow near bottom horizon
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.92, 12, width * 0.5, height * 0.92, Math.max(width, height) * 0.62);
      glow.addColorStop(0, 'rgba(155, 206, 255, 0.18)');
      glow.addColorStop(0.45, 'rgba(92, 142, 204, 0.08)');
      glow.addColorStop(1, 'rgba(6, 13, 24, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Smooth pillowy relaxation across snowbank
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 1; i < SNOW_BINS - 1; i++) {
          const avg = (snowBins[i - 1] + snowBins[i + 1]) * 0.5;
          snowBins[i] += (avg - snowBins[i]) * 0.09;
        }
      }

      // Far falling flakes (behind drifts)
      for (const fl of snowFlakes) {
        if (fl.z !== 0) continue;
        fl.x += (gust * 0.35 + Math.sin(t * 0.8 + fl.phase) * fl.sway) * dt;
        fl.y += fl.vy * dt;
        if (fl.y > height) { fl.y = -10; fl.x = Math.random() * width; }
        if (fl.x > width + 20) fl.x = -20;
        if (fl.x < -20) fl.x = width + 20;
        ctx.globalAlpha = fl.alpha;
        ctx.fillStyle = '#e6f2ff';
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Distant soft snow hill
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        ctx.lineTo(u * width, height - (maxSnowH * 0.62 + Math.sin(u * Math.PI * 2.1 + 0.5) * 18));
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = 'rgba(130, 174, 218, 0.22)';
      ctx.fill();

      // Mid falling flakes & 6-point tiny crystals — land & randomly pile into snowBins!
      for (const fl of snowFlakes) {
        if (fl.z !== 1) continue;
        fl.x += (gust * 0.72 + Math.sin(t * 1.3 + fl.phase) * fl.sway) * dt;
        fl.y += fl.vy * dt;
        fl.rot += dt * 0.8;
        if (fl.x > width + 20) fl.x -= width + 40;
        if (fl.x < -20) fl.x += width + 40;

        const pileY = height - snowHeightAt(fl.x);
        if (fl.y >= pileY) {
          const b = Math.min(SNOW_BINS - 1, Math.max(0, Math.round((fl.x / Math.max(1, width)) * (SNOW_BINS - 1))));
          const add = 0.55 + Math.random() * 0.9;
          if (snowBins[b] < maxSnowH) snowBins[b] += add;
          else snowBins[b] = Math.max(maxSnowH * 0.65, snowBins[b] - 0.15);
          // Slightly spread sideways to mimic random fluffy accumulation
          if (b > 0 && snowBins[b - 1] < maxSnowH) snowBins[b - 1] += add * 0.45;
          if (b < SNOW_BINS - 1 && snowBins[b + 1] < maxSnowH) snowBins[b + 1] += add * 0.45;
          fl.y = -12 - Math.random() * 40;
          fl.x = Math.random() * width;
        }

        ctx.globalAlpha = fl.alpha;
        ctx.fillStyle = '#f6fbff';
        ctx.strokeStyle = '#f6fbff';
        if (fl.crystal) {
          ctx.save();
          ctx.translate(fl.x, fl.y);
          ctx.rotate(fl.rot);
          ctx.lineWidth = 1.1;
          for (let k = 0; k < 3; k++) {
            const a = (k * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(-Math.cos(a) * fl.r, -Math.sin(a) * fl.r);
            ctx.lineTo(Math.cos(a) * fl.r, Math.sin(a) * fl.r);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Pillowy foreground accumulated snowbank
      const drawSnowbank = (c, dropY, alpha) => {
        c.save();
        c.globalAlpha = alpha;
        c.beginPath();
        c.moveTo(0, height);
        for (let i = 0; i < SNOW_BINS; i++) {
          c.lineTo((i / (SNOW_BINS - 1)) * width, height - snowBins[i] + dropY);
        }
        c.lineTo(width, height);
        c.closePath();
        const sg = c.createLinearGradient(0, height - maxSnowH, 0, height);
        sg.addColorStop(0, '#f8fcff');
        sg.addColorStop(0.28, '#dcecff');
        sg.addColorStop(0.7, '#9ec0e6');
        sg.addColorStop(1, '#587ca8');
        c.fillStyle = sg;
        c.fill();

        // Crisp sparkling icy-white crest highlight
        c.beginPath();
        for (let i = 0; i < SNOW_BINS; i++) {
          const x = (i / (SNOW_BINS - 1)) * width;
          const y = height - snowBins[i] + dropY;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        c.lineWidth = 2;
        c.stroke();
        c.restore();
      };
      drawSnowbank(ctx, 0, 0.96);

      // FRONT CANVAS: large blurred 3D bokeh snowflakes + subtle front snow lip
      for (const fl of snowFlakes) {
        if (fl.z !== 2) continue;
        fl.x += (gust * 1.15 + Math.sin(t * 1.6 + fl.phase) * fl.sway) * dt;
        fl.y += fl.vy * dt;
        if (fl.y > height + 24) { fl.y = -24; fl.x = Math.random() * width; }
        if (fl.x > width + 30) fl.x = -30;
        if (fl.x < -30) fl.x = width + 30;
        const fg = fctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r * 1.7);
        fg.addColorStop(0, `rgba(255, 255, 255, ${fl.alpha})`);
        fg.addColorStop(0.55, `rgba(216, 236, 255, ${fl.alpha * 0.4})`);
        fg.addColorStop(1, 'rgba(216, 236, 255, 0)');
        fctx.fillStyle = fg;
        fctx.beginPath();
        fctx.arc(fl.x, fl.y, fl.r * 1.7, 0, Math.PI * 2);
        fctx.fill();
      }
      drawSnowbank(fctx, Math.max(14, maxSnowH * 0.45), 0.25);
    }

    /* ---------- 3D Vinyl Toy Study Buddies + Wooden Ladder Climbing ---------- */
    const buddyState = {
      activeKind: 'fox',
      phase: 'entering', // 'waiting'|'entering'|'waving'|'playing'|'carry_ladder'|'place_ladder'|'climb_up'|'on_clock'|'climb_down'|'pack_ladder'|'leaving'
      activity: 'sit',   // 'sit'|'jump'|'ball'|'nap'
      x: -90,
      y: 0,
      z: 1, // pseudo-3D depth (0.72 far .. 1.0 near .. 1.08 close)
      targetZ: 1,
      yaw: 0, // -1 looking left .. 0 facing camera .. +1 looking right
      targetX: 200,
      dir: 1,
      exitSide: 1,
      hopY: 0,
      hopVy: 0,
      timer: 0,
      waitDur: 2.5,
      blinkTimer: 2,
      isBlinking: false,
      climbProg: 0, // 0 floor .. 1 top of clock
      climbCardId: 'cardA',
      ladderSide: -1, // -1 left side of card, +1 right side of card
      ladderPlaced: false,
      ladderX: 0,
      ladderLean: 0,
      lastLadderAt: 0,
      ladderCooldownMs: 65000, // 1–2 times max per 2 minutes
      spinAngle: 0,
      spinTimer: 0,
      pokeCount: 0,
      cursorX: null,
      cursorY: null,
      ball: { x: 0, y: 0, vx: 0, vy: 0, color: '#ffae8d', active: false },
      pops: [],
    };

    window.addEventListener('pointermove', (e) => {
      buddyState.cursorX = e.clientX;
      buddyState.cursorY = e.clientY;
    }, { passive: true });

    const BUDDY_POOL = ['fox', 'bunny', 'sloth', 'lynx', 'cheetah'];

    function pickBuddyKind() {
      if (settings.buddy === 'random') {
        return BUDDY_POOL[Math.floor(Math.random() * BUDDY_POOL.length)];
      }
      return BUDDY_POOL.includes(settings.buddy) ? settings.buddy : 'fox';
    }

    function getClockTargetRect() {
      const ids = dom.flipClock.classList.contains('show-seconds') ? ['cardA', 'cardB', 'cardC'] : ['cardA', 'cardB'];
      const el = $(buddyState.climbCardId) || $(ids[0]) || dom.cardA;
      const r = el.getBoundingClientRect();
      return r.width > 20 ? r : { left: width * 0.25, right: width * 0.75, top: height * 0.3, bottom: height * 0.7, width: width * 0.5, height: height * 0.4 };
    }

    function startLadderAdventure() {
      const ids = dom.flipClock.classList.contains('show-seconds') ? ['cardA', 'cardB'] : ['cardA', 'cardB'];
      buddyState.climbCardId = ids[Math.floor(Math.random() * ids.length)];
      buddyState.ladderSide = buddyState.climbCardId === 'cardA' ? -1 : 1;
      const rect = getClockTargetRect();
      const targetX = buddyState.ladderSide === -1 ? Math.max(46, rect.left - 36) : Math.min(width - 46, rect.right + 36);
      buddyState.activeKind = buddyState.phase === 'waiting' ? pickBuddyKind() : buddyState.activeKind;
      if (buddyState.phase === 'waiting') {
        buddyState.x = buddyState.ladderSide === -1 ? -80 : width + 80;
      }
      buddyState.targetX = targetX;
      buddyState.ladderX = targetX;
      buddyState.phase = 'carry_ladder';
      buddyState.timer = 0;
      buddyState.climbProg = 0;
      buddyState.ladderPlaced = false;
      buddyState.lastLadderAt = Date.now();
      buddyState.ladderCooldownMs = (62 + Math.random() * 52) * 1000; // 62–114s (~1–2× per 2 min)
      buddyState.targetZ = 1.02;
      buddyState.ball.active = false;
    }

    function canTriggerRandomLadder() {
      return Date.now() - buddyState.lastLadderAt >= buddyState.ladderCooldownMs;
    }

    function spawnBuddyVisit() {
      buddyState.activeKind = pickBuddyKind();
      const fromLeft = Math.random() < 0.5;
      buddyState.dir = fromLeft ? 1 : -1;
      buddyState.x = fromLeft ? -110 : width + 110;
      buddyState.z = 0.88 + Math.random() * 0.16;
      buddyState.targetZ = 0.96 + Math.random() * 0.12;
      buddyState.targetX = width * (0.2 + Math.random() * 0.6);
      buddyState.exitSide = Math.random() < 0.5 ? -1 : 1;
      buddyState.hopY = 0;
      buddyState.hopVy = 0;
      buddyState.ball.active = false;
      buddyState.ladderPlaced = false;
      buddyState.spinTimer = 0;
      // Rare random ladder arrival ONLY after cooldown (1–2 times every 2 min)
      if (canTriggerRandomLadder() && Math.random() < 0.38) {
        startLadderAdventure();
        buddyState.x = buddyState.ladderSide === -1 ? -110 : width + 110;
      } else {
        buddyState.phase = 'entering';
        buddyState.timer = 0;
      }
    }

    function initBuddy() {
      buddyState.pops = [];
      // Delay first random ladder so it feels like a fun surprise (~65–95s in)
      buddyState.lastLadderAt = Date.now();
      buddyState.ladderCooldownMs = (62 + Math.random() * 38) * 1000;
      spawnBuddyVisit();
    }

    function pokeBuddy(px, py) {
      if (currentFx !== 'buddy' || buddyState.phase === 'waiting') return false;
      const dist = Math.hypot(px - buddyState.x, py - (buddyState.y - 54));
      if (dist < 106) {
        buddyState.pokeCount = (buddyState.pokeCount + 1) % 4;
        buddyState.hopVy = -305;
        const popY = buddyState.y - 122;
        if (buddyState.pokeCount === 1) {
          buddyState.pops.push({ x: buddyState.x, y: popY, kind: 'heart', life: 1.5, age: 0 });
          buddyState.pops.push({ x: buddyState.x + 24, y: popY + 10, kind: 'spark', life: 1.2, age: 0 });
        } else if (buddyState.pokeCount === 2) {
          buddyState.spinTimer = 0.65;
          buddyState.pops.push({ x: buddyState.x, y: popY, kind: 'whee', life: 1.4, age: 0 });
          buddyState.pops.push({ x: buddyState.x - 24, y: popY + 8, kind: 'spark', life: 1.1, age: 0 });
        } else if (buddyState.pokeCount === 3) {
          if (buddyState.phase !== 'on_clock') {
            buddyState.phase = 'playing';
            buddyState.activity = 'dance';
            buddyState.timer = 0;
          }
          buddyState.pops.push({ x: buddyState.x, y: popY, kind: 'note', life: 1.5, age: 0 });
        } else {
          if (buddyState.phase !== 'on_clock') {
            buddyState.phase = 'waving';
            buddyState.timer = 0;
          }
          buddyState.pops.push({ x: buddyState.x, y: popY, kind: 'yay', life: 1.6, age: 0 });
        }
        return true;
      }
      return false;
    }

    function drawWoodenLadder(c, footX, footY, topX, topY, alpha = 1) {
      const dx = topX - footX;
      const dy = topY - footY;
      const len = Math.hypot(dx, dy);
      if (len < 20) return;
      const ang = Math.atan2(dx, -dy);
      const halfW = 14;
      const rungs = Math.max(4, Math.round(len / 34));

      c.save();
      c.globalAlpha = alpha;
      c.translate(footX, footY);
      c.rotate(ang);

      // Soft ladder drop shadow
      c.strokeStyle = 'rgba(0, 0, 0, 0.25)';
      c.lineWidth = 7;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-halfW + 4, 2); c.lineTo(-halfW + 4, -len + 4);
      c.moveTo(halfW + 4, 2);  c.lineTo(halfW + 4, -len + 4);
      c.stroke();

      // Wooden rungs with warm sunlit top edge
      for (let i = 1; i < rungs; i++) {
        const ry = -(i / rungs) * len;
        c.strokeStyle = '#6f4726';
        c.lineWidth = 6;
        c.beginPath(); c.moveTo(-halfW, ry + 1); c.lineTo(halfW, ry + 1); c.stroke();
        c.strokeStyle = '#c88f54';
        c.lineWidth = 4;
        c.beginPath(); c.moveTo(-halfW, ry); c.lineTo(halfW, ry); c.stroke();
      }

      // Two 3D-shaded side rails
      [-halfW, halfW].forEach((rx) => {
        const rg = c.createLinearGradient(rx - 3, 0, rx + 3, 0);
        rg.addColorStop(0, '#d79e61');
        rg.addColorStop(0.55, '#a66d37');
        rg.addColorStop(1, '#5d391c');
        c.strokeStyle = rg;
        c.lineWidth = 6.5;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(rx, 0);
        c.lineTo(rx, -len);
        c.stroke();
      });

      c.restore();
    }

    // Helper for soft 3D vinyl gradient fills
    function vinylGrad(c, cx, cy, r, hi, mid, dark) {
      const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.32, r * 0.08, cx, cy, r * 1.15);
      g.addColorStop(0, hi);
      g.addColorStop(0.55, mid);
      g.addColorStop(1, dark);
      return g;
    }

    function drawBuddyAvatar(c, kind, x, y, opts) {
      const { dir, phase, activity, t, blinking, hopY, z, yaw, carryingLadder } = opts;
      const isSitting = phase === 'on_clock' || (phase === 'playing' && (activity === 'sit' || activity === 'nap'));
      const isWalking = phase === 'entering' || phase === 'leaving' || phase === 'carry_ladder' || phase === 'pack_ladder';
      const isClimbing = phase === 'climb_up' || phase === 'climb_down';
      const isWaving = phase === 'waving' || (phase === 'on_clock' && (Math.sin(t * 1.3) > 0.25));

      const stride = isWalking ? Math.sin(t * 11) : 0;
      const climbPhase = isClimbing ? Math.sin(t * 12) : 0;
      const bob = isWalking ? Math.abs(Math.sin(t * 11)) * 6 : (phase === 'on_clock' ? Math.sin(t * 2.2) * 1.5 : Math.sin(t * 2.6) * 2);
      const squash = hopY < -6 ? 1.08 : 1;
      const stretchX = 1 / Math.sqrt(squash);

      // Character palette & outfit colors (inspired by adorable 3D chibi vinyl figurines!)
      const palettes = {
        fox: {
          hi: '#ffb266', mid: '#f0782c', dark: '#a94216',
          muzzle: '#fff1de', innerEar: '#ffe6d4', pad: '#4a2b20',
          shirtHi: '#62ad4a', shirtMid: '#3f7f2e', shirtDark: '#234a1a',
          pants: '#283d28', accent: '#e03e36', badge: '#ffd166',
        },
        bunny: {
          hi: '#cdd3dc', mid: '#9aa2b0', dark: '#626978',
          muzzle: '#f5f7fa', innerEar: '#f7b2c4', pad: '#584c56',
          shirtHi: '#5b7aa8', shirtMid: '#37517a', shirtDark: '#21324d',
          pants: '#222b3d', accent: '#ffd166', badge: '#ffd166',
        },
        sloth: {
          hi: '#c4b19c', mid: '#94816d', dark: '#5e4f41',
          muzzle: '#ece3d8', innerEar: '#756352', pad: '#45392f',
          shirtHi: '#a7cde8', shirtMid: '#6da0c4', shirtDark: '#446b88',
          pants: '#a89368', accent: '#4f9c54', badge: '#ffffff',
        },
        lynx: {
          hi: '#d7dce3', mid: '#a3adb8', dark: '#656f7c',
          muzzle: '#f4f6f9', innerEar: '#f2cfd8', pad: '#4a4348',
          shirtHi: '#598a88', shirtMid: '#375e5c', shirtDark: '#203a39',
          pants: '#3a3b42', accent: '#e2f1ef', badge: '#8ecae6',
        },
        cheetah: {
          hi: '#ffd978', mid: '#f2ab35', dark: '#b36b14',
          muzzle: '#fff4da', innerEar: '#ffdfb0', pad: '#4d321c',
          shirtHi: '#52aa4e', shirtMid: '#2e7d32', shirtDark: '#1b4f1f',
          pants: '#46703c', accent: '#2e7d32', badge: '#ffd166',
        },
      };
      const pal = palettes[kind] || palettes.fox;

      const baseSize = Math.min(1.38, Math.max(1.02, Math.min(width, height) / 560));
      const scale = z * baseSize;
      const isDancing = phase === 'playing' && activity === 'dance';
      const isStretching = phase === 'playing' && activity === 'stretch';
      const spinScaleX = buddyState.spinTimer > 0 ? Math.cos((1 - buddyState.spinTimer / 0.65) * Math.PI * 2) : 1;
      const danceTilt = isDancing ? Math.sin(t * 9) * 0.1 : 0;

      c.save();
      c.translate(x, y);

      // Soft perspective ground shadow
      if (!isClimbing) {
        const shScale = Math.max(0.45, 1 + hopY / 180) * scale;
        c.fillStyle = 'rgba(0, 0, 0, 0.34)';
        c.beginPath();
        c.ellipse(0, 2, 24 * shScale, 6 * shScale, 0, 0, Math.PI * 2);
        c.fill();
      }

      c.translate(0, hopY - bob * scale);
      c.rotate(danceTilt);
      c.scale(stretchX * scale * (Math.abs(spinScaleX) < 0.18 ? Math.sign(spinScaleX || 1) * 0.18 : spinScaleX), squash * scale * (isStretching ? 1.07 : 1));

      const faceTurn = yaw * 6; // subtle pseudo-3D head turn!

      // ---- 1. Fluffy Tail (behind body) ----
      const tailWag = Math.sin(t * 4.2) * 0.16;
      if (kind === 'fox' || kind === 'cheetah' || kind === 'lynx') {
        c.save();
        c.translate(-14, -22);
        c.rotate(-0.45 + tailWag);
        c.fillStyle = vinylGrad(c, -12, -10, 22, pal.hi, pal.mid, pal.dark);
        c.beginPath();
        c.ellipse(-10, -8, kind === 'fox' ? 18 : 13, kind === 'fox' ? 9 : 6, -0.35, 0, Math.PI * 2);
        c.fill();
        if (kind === 'fox') {
          c.fillStyle = pal.muzzle;
          c.beginPath();
          c.ellipse(-22, -14, 7, 5, -0.4, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      } else if (kind === 'bunny') {
        c.fillStyle = '#f5f7fa';
        c.beginPath();
        c.arc(-15, -18, 7, 0, Math.PI * 2);
        c.fill();
      }

      // ---- 2. Articulated Legs & Feet (with dark paw pads when sitting!) ----
      const drawLeg = (side, hipX) => {
        c.save();
        c.translate(hipX, isSitting ? -16 : -22);
        if (isSitting) {
          // Cute dangling/forward vinyl legs showing paw pads (just like reference photo!)
          const kick = phase === 'on_clock' ? Math.sin(t * 3.8 + side * 1.6) * 0.16 : 0;
          c.rotate(kick);
          // Shorts/pants leg
          c.fillStyle = pal.pants;
          c.beginPath();
          c.roundRect(-7, -2, 14, 15, 6);
          c.fill();
          // Big rounded 3D foot facing forward showing cute dark paw pads
          c.fillStyle = vinylGrad(c, 0, 15, 13, pal.hi, pal.mid, pal.dark);
          c.beginPath();
          c.ellipse(side * 2, 16, 9.5, 11.5, 0, 0, Math.PI * 2);
          c.fill();
          // Cute paw pad bean prints!
          c.fillStyle = pal.pad;
          c.beginPath();
          c.ellipse(side * 2, 19.5, 4.4, 3.2, 0, 0, Math.PI * 2);
          c.fill();
          [-3.6, 0, 3.6].forEach((tx, idx) => {
            c.beginPath();
            c.arc(side * 2 + tx, idx === 1 ? 12.2 : 13.5, 1.8, 0, Math.PI * 2);
            c.fill();
          });
        } else if (isClimbing) {
          const stepY = side * climbPhase * 9;
          c.translate(0, stepY);
          c.fillStyle = pal.pants;
          c.beginPath();
          c.roundRect(-6, 0, 12, 16, 5);
          c.fill();
          c.fillStyle = vinylGrad(c, 0, 18, 10, pal.hi, pal.mid, pal.dark);
          c.beginPath();
          c.ellipse(side * 2, 18, 8.5, 5.5, 0, 0, Math.PI * 2);
          c.fill();
        } else {
          // Standing / Walking / Jumping articulated stride
          c.rotate(stride * side * 0.42);
          c.fillStyle = pal.pants;
          c.beginPath();
          c.roundRect(-6, 0, 12, 16, 5);
          c.fill();
          c.fillStyle = vinylGrad(c, 2, 18, 11, pal.hi, pal.mid, pal.dark);
          c.beginPath();
          c.ellipse(dir * 3, 18, 9.5, 5.8, 0, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      };
      drawLeg(-1, -10);
      drawLeg(1, 10);

      // ---- 3. Rounded 3D Torso & Outfit ----
      c.fillStyle = pal.pants;
      c.beginPath();
      c.roundRect(-16, -28, 32, 14, 7);
      c.fill();

      c.fillStyle = vinylGrad(c, 0, -34, 22, pal.shirtHi, pal.shirtMid, pal.shirtDark);
      c.beginPath();
      c.roundRect(-17, -46, 34, 24, 10);
      c.fill();

      // Cute belt & buckle
      c.fillStyle = '#1e1b20';
      c.fillRect(-16, -26, 32, 4);
      c.fillStyle = '#d8d8dc';
      c.fillRect(-4, -26.5, 8, 5);

      // Outfit collar / neckerchief / tie!
      if (kind === 'fox') {
        // Scout red neckerchief + golden ring + badge
        c.fillStyle = pal.accent;
        c.beginPath();
        c.moveTo(-14, -46); c.lineTo(14, -46); c.lineTo(0, -34); c.closePath();
        c.fill();
        c.beginPath();
        c.ellipse(0, -32, 4.2, 7.5, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = pal.badge;
        c.beginPath(); c.arc(0, -39, 3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(9, -37, 2.2, 0, Math.PI * 2); c.fill();
      } else if (kind === 'sloth') {
        c.fillStyle = pal.accent;
        c.beginPath(); c.moveTo(-3, -45); c.lineTo(3, -45); c.lineTo(4, -30); c.lineTo(0, -26); c.lineTo(-4, -30); c.closePath(); c.fill();
      } else if (kind === 'bunny') {
        c.fillStyle = pal.badge;
        c.beginPath(); c.roundRect(6, -39, 6, 7, 1.5); c.fill();
      } else if (kind === 'cheetah') {
        c.fillStyle = pal.badge;
        c.beginPath(); c.arc(-8, -37, 3, 0, Math.PI * 2); c.fill();
      }

      // ---- 4. Articulated Left & Right Arms + Hands ----
      const drawArm = (side, shX, isWaveArm) => {
        c.save();
        c.translate(shX, -42);
        let rot = -side * 0.25;
        if (carryingLadder) {
          rot = side === -1 ? 0.9 : 0.75;
        } else if (isClimbing) {
          rot = side === -1 ? (-2.2 + climbPhase * 0.55) : (-2.2 - climbPhase * 0.55);
        } else if (isStretching) {
          rot = side === -1 ? (-2.75 - Math.sin(t * 2) * 0.08) : (2.75 + Math.sin(t * 2) * 0.08);
        } else if (isDancing) {
          rot = side === -1 ? (-2.1 + Math.sin(t * 9) * 0.65) : (-2.1 - Math.sin(t * 9) * 0.65);
        } else if (isWaveArm && isWaving) {
          rot = -2.35 + Math.sin(t * 10) * 0.38;
        } else if (isWalking) {
          rot = -stride * side * 0.52;
        } else if (kind === 'sloth' && side === 1) {
          rot = -1.25; // holds coffee mug!
        } else if (isSitting) {
          rot = side * 0.48;
        }
        c.rotate(rot);

        // Sleeve
        c.fillStyle = vinylGrad(c, 0, 5, 10, pal.shirtHi, pal.shirtMid, pal.shirtDark);
        c.beginPath();
        c.roundRect(-5.5, -2, 11, 13, 5);
        c.fill();
        // Forearm + paw hand
        c.fillStyle = vinylGrad(c, 0, 16, 10, pal.hi, pal.mid, pal.dark);
        c.beginPath();
        c.roundRect(-4.8, 9, 9.6, 11, 4.5);
        c.fill();
        c.beginPath();
        c.arc(0, 21, 5.8, 0, Math.PI * 2);
        c.fill();

        // Tiny white coffee mug for Milo Sloth!
        if (kind === 'sloth' && side === 1 && !isClimbing && !carryingLadder) {
          c.save();
          c.translate(0, 22);
          c.rotate(1.25);
          c.fillStyle = '#f8f9fa';
          c.beginPath(); c.roundRect(-5, -6, 11, 12, 2); c.fill();
          c.strokeStyle = '#cfd4da'; c.lineWidth = 2;
          c.beginPath(); c.arc(6.5, 0, 3.2, -Math.PI * 0.5, Math.PI * 0.5); c.stroke();
          c.restore();
        }
        c.restore();
      };
      drawArm(-1, -17, false);
      drawArm(1, 17, true);

      // ---- 5. Big Chibi 3D Vinyl Head ----
      const headTilt = phase === 'waving' ? Math.sin(t * 3) * 0.08 : (isClimbing ? -0.06 : Math.sin(t * 2) * 0.04);
      c.save();
      c.translate(faceTurn * 0.35, -64);
      c.rotate(headTilt);

      // Ears behind head
      if (kind === 'bunny') {
        const earSwing = Math.sin(t * 4) * 0.06;
        [-11, 11].forEach((ex, i) => {
          c.save();
          c.translate(ex, -14);
          c.rotate((i === 0 ? -0.18 : 0.22) + (i === 0 ? -earSwing : earSwing));
          c.fillStyle = vinylGrad(c, 0, -18, 18, pal.hi, pal.mid, pal.dark);
          c.beginPath(); c.ellipse(0, -18, 7.5, 22, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = pal.innerEar;
          c.beginPath(); c.ellipse(0, -18, 4, 15, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        });
      } else if (kind === 'fox' || kind === 'lynx') {
        [-16, 16].forEach((ex, i) => {
          const s = i === 0 ? -1 : 1;
          c.fillStyle = vinylGrad(c, ex, -18, 18, pal.hi, pal.mid, pal.dark);
          c.beginPath();
          c.moveTo(ex - s * 4, -8); c.lineTo(ex + s * 10, -34); c.lineTo(ex + s * 14, -4); c.closePath();
          c.fill();
          c.fillStyle = pal.innerEar;
          c.beginPath();
          c.moveTo(ex, -8); c.lineTo(ex + s * 8, -26); c.lineTo(ex + s * 10, -7); c.closePath();
          c.fill();
          if (kind === 'lynx') {
            c.fillStyle = '#2d3138';
            c.beginPath();
            c.moveTo(ex + s * 8, -30); c.lineTo(ex + s * 12, -41); c.lineTo(ex + s * 13, -28); c.closePath();
            c.fill();
          }
        });
      } else if (kind === 'cheetah') {
        [-18, 18].forEach((ex) => {
          c.fillStyle = vinylGrad(c, ex, -14, 12, pal.hi, pal.mid, pal.dark);
          c.beginPath(); c.arc(ex, -14, 8, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#3b2416';
          c.beginPath(); c.arc(ex, -14, 3.8, 0, Math.PI * 2); c.fill();
        });
      }

      // Main 3D rounded head
      c.fillStyle = vinylGrad(c, 0, -2, 28, pal.hi, pal.mid, pal.dark);
      c.beginPath();
      c.ellipse(0, 0, kind === 'lynx' ? 28 : 25, 22, 0, 0, Math.PI * 2);
      c.fill();

      // Fluffy cheek tufts for fox & lynx
      if (kind === 'fox' || kind === 'lynx') {
        [-22, 22].forEach((cx, i) => {
          const s = i === 0 ? -1 : 1;
          c.fillStyle = kind === 'fox' ? pal.hi : pal.muzzle;
          c.beginPath();
          c.moveTo(cx * 0.72, 2); c.lineTo(cx + s * 9, 8); c.lineTo(cx * 0.7, 15); c.closePath();
          c.fill();
        });
      }

      // Soft cream spots for cheetah
      if (kind === 'cheetah') {
        c.fillStyle = '#4a2b16';
        [[-14, -10], [14, -10], [-18, 2], [18, 2], [-8, -14], [10, -14]].forEach(([sx, sy]) => {
          c.beginPath(); c.arc(sx, sy, 2.2, 0, Math.PI * 2); c.fill();
        });
      }

      // Dark eye masks for sloth
      if (kind === 'sloth') {
        c.fillStyle = '#524438';
        c.beginPath(); c.ellipse(-9 + faceTurn * 0.3, -2, 8.5, 6.2, -0.15, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(9 + faceTurn * 0.3, -2, 8.5, 6.2, 0.15, 0, Math.PI * 2); c.fill();
      }

      // Scout cap for fox & green cap for cheetah!
      if (kind === 'fox' || kind === 'cheetah') {
        c.fillStyle = vinylGrad(c, 0, -16, 22, '#69b852', '#3f7f2e', '#1f4917');
        c.beginPath();
        c.ellipse(0, -15, 22, 10.5, 0, Math.PI, 0);
        c.fill();
        c.fillStyle = '#2b5e21';
        c.beginPath();
        c.ellipse(faceTurn * 0.4, -14, 21, 5, 0, 0, Math.PI);
        c.fill();
        c.fillStyle = '#ffd166';
        c.beginPath(); c.arc(0, -21, 4.2, 0, Math.PI * 2); c.fill();
      }

      // Cream muzzle patch
      c.fillStyle = pal.muzzle;
      c.beginPath();
      c.ellipse(faceTurn * 0.45, 9, 14, 10.5, 0, 0, Math.PI * 2);
      c.fill();

      // Big glossy chibi eyes (with subtle 3D faceTurn)
      const eyeX = 9.5;
      const eyeY = -2;
      if (blinking || (phase === 'playing' && activity === 'nap')) {
        c.strokeStyle = '#221821';
        c.lineWidth = 2.6;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-eyeX - 5 + faceTurn * 0.4, eyeY); c.lineTo(-eyeX + 5 + faceTurn * 0.4, eyeY);
        c.moveTo(eyeX - 5 + faceTurn * 0.4, eyeY);  c.lineTo(eyeX + 5 + faceTurn * 0.4, eyeY);
        c.stroke();
      } else {
        [-eyeX, eyeX].forEach((ox) => {
          const ex = ox + faceTurn * 0.45;
          // White sclera
          c.fillStyle = '#ffffff';
          c.beginPath(); c.ellipse(ex, eyeY, 6.2, 7.2, 0, 0, Math.PI * 2); c.fill();
          // Colored iris
          const irisCol = kind === 'fox' ? '#3a8f49' : kind === 'bunny' ? '#8e62b5' : kind === 'lynx' ? '#b86c36' : '#3d2a20';
          c.fillStyle = irisCol;
          c.beginPath(); c.arc(ex + faceTurn * 0.15, eyeY + 0.5, 4.4, 0, Math.PI * 2); c.fill();
          // Pupil
          c.fillStyle = '#18141c';
          c.beginPath(); c.arc(ex + faceTurn * 0.15, eyeY + 0.5, 2.6, 0, Math.PI * 2); c.fill();
          // Double glossy toy highlight!
          c.fillStyle = '#ffffff';
          c.beginPath(); c.arc(ex - 1.8, eyeY - 2.3, 1.8, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(ex + 1.4, eyeY + 2.2, 0.9, 0, Math.PI * 2); c.fill();
        });
      }

      // Cute nose & happy smile
      c.fillStyle = kind === 'bunny' ? '#f497b6' : '#2d1c1d';
      c.beginPath(); c.ellipse(faceTurn * 0.5, 5.5, 4.5, 3.2, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#332224';
      c.lineWidth = 1.9;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(faceTurn * 0.5 - 3, 10.5, 3.6, 0.1, Math.PI - 0.1);
      c.moveTo(faceTurn * 0.5, 10.5);
      c.arc(faceTurn * 0.5 + 3, 10.5, 3.6, 0.1, Math.PI - 0.1);
      c.stroke();

      c.restore(); // head
      c.restore(); // avatar
    }

    function renderBuddy(dt, t) {
      // Soft cozy vinyl-studio ambient glow
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.85, 16, width * 0.5, height * 0.85, Math.max(width, height) * 0.58);
      glow.addColorStop(0, 'rgba(255, 190, 152, 0.16)');
      glow.addColorStop(0.5, 'rgba(134, 102, 178, 0.08)');
      glow.addColorStop(1, 'rgba(16, 12, 24, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const dockHidden = body.classList.contains('is-fullscreen') && !body.classList.contains('fs-ui-visible');
      const floorY = height - (dockHidden ? 20 : 76);

      // Smooth pseudo-3D depth interpolation & 360° spin decay
      buddyState.z += (buddyState.targetZ - buddyState.z) * Math.min(1, dt * 4);
      if (buddyState.spinTimer > 0) buddyState.spinTimer = Math.max(0, buddyState.spinTimer - dt);

      // Gentle cursor head/eye tracking while facing viewer
      const lookYaw = buddyState.cursorX !== null
        ? Math.max(-0.85, Math.min(0.85, (buddyState.cursorX - buddyState.x) / Math.max(120, width * 0.35)))
        : 0;

      // Blink rhythm
      buddyState.blinkTimer -= dt;
      if (buddyState.blinkTimer <= 0) {
        buddyState.isBlinking = !buddyState.isBlinking;
        buddyState.blinkTimer = buddyState.isBlinking ? 0.12 : (2.2 + Math.random() * 2.8);
      }

      // Gravity for jumps
      if (buddyState.hopY < 0 || buddyState.hopVy !== 0) {
        buddyState.hopY += buddyState.hopVy * dt;
        buddyState.hopVy += 780 * dt;
        if (buddyState.hopY >= 0) {
          buddyState.hopY = 0;
          buddyState.hopVy = 0;
        }
      }

      const rect = getClockTargetRect();
      const cardTopY = rect.top + 4;
      const ladFootX = buddyState.ladderSide === -1 ? Math.max(36, rect.left - 52) : Math.min(width - 36, rect.right + 52);
      const ladTopX = buddyState.ladderSide === -1 ? rect.left + 4 : rect.right - 4;
      const ladTopY = rect.top + 6;

      buddyState.timer += dt;
      let carryingLadder = false;

      if (buddyState.phase === 'waiting') {
        if (buddyState.timer >= buddyState.waitDur) spawnBuddyVisit();
        return;
      }

      if (buddyState.phase === 'entering') {
        buddyState.y = floorY;
        buddyState.yaw = buddyState.dir * 0.5;
        const dx = buddyState.targetX - buddyState.x;
        buddyState.dir = dx >= 0 ? 1 : -1;
        if (Math.abs(dx) < 8) {
          buddyState.phase = 'waving';
          buddyState.timer = 0;
          buddyState.pops.push({ x: buddyState.x, y: floorY - 94, kind: 'hi', life: 1.7, age: 0 });
        } else {
          buddyState.x += Math.sign(dx) * 100 * dt;
        }
      } else if (buddyState.phase === 'waving') {
        buddyState.y = floorY;
        buddyState.yaw += (lookYaw * 0.85 - buddyState.yaw) * Math.min(1, dt * 7);
        if (buddyState.timer > 2.5) {
          // Ladder animation ONLY triggers once or twice every 2 minutes!
          if (canTriggerRandomLadder() && Math.random() < 0.48) {
            startLadderAdventure();
          } else {
            const acts = ['sit', 'jump', 'ball', 'nap', 'dance', 'stretch', 'spin', 'peek'];
            buddyState.activity = acts[Math.floor(Math.random() * acts.length)];
            buddyState.phase = 'playing';
            buddyState.timer = 0;
            if (buddyState.activity === 'ball') {
              buddyState.ball = { x: buddyState.x + 42, y: floorY - 30, vx: (Math.random() < 0.5 ? 1 : -1) * 105, vy: -210, color: '#ffae8d', active: true };
            } else if (buddyState.activity === 'jump') {
              buddyState.hopVy = -305;
            } else if (buddyState.activity === 'spin') {
              buddyState.spinTimer = 0.65;
              buddyState.hopVy = -260;
              buddyState.pops.push({ x: buddyState.x, y: floorY - 120, kind: 'whee', life: 1.4, age: 0 });
            } else if (buddyState.activity === 'peek') {
              buddyState.targetX = Math.random() < 0.5 ? 28 : width - 28;
            }
          }
        }
      } else if (buddyState.phase === 'carry_ladder') {
        carryingLadder = true;
        buddyState.y = floorY;
        const dx = ladFootX - buddyState.x;
        buddyState.dir = dx >= 0 ? 1 : -1;
        buddyState.yaw = buddyState.dir * 0.6;
        if (Math.abs(dx) < 8) {
          buddyState.x = ladFootX;
          buddyState.phase = 'place_ladder';
          buddyState.timer = 0;
          buddyState.ladderPlaced = true;
          buddyState.ladderLean = 0;
        } else {
          buddyState.x += Math.sign(dx) * 105 * dt;
        }
      } else if (buddyState.phase === 'place_ladder') {
        buddyState.y = floorY;
        buddyState.ladderPlaced = true;
        buddyState.ladderLean = Math.min(1, buddyState.timer / 0.6);
        buddyState.yaw = -buddyState.ladderSide * 0.35;
        if (buddyState.timer >= 0.7) {
          buddyState.phase = 'climb_up';
          buddyState.timer = 0;
          buddyState.climbProg = 0;
        }
      } else if (buddyState.phase === 'climb_up') {
        buddyState.ladderPlaced = true;
        buddyState.ladderLean = 1;
        buddyState.climbProg = Math.min(1, buddyState.climbProg + dt * 0.42);
        const p = buddyState.climbProg;
        buddyState.x = ladFootX + (ladTopX - ladFootX) * p;
        buddyState.y = floorY + (ladTopY - floorY) * p;
        buddyState.yaw = -buddyState.ladderSide * 0.2;
        if (p >= 1) {
          buddyState.phase = 'on_clock';
          buddyState.timer = 0;
          buddyState.hopVy = -140;
          buddyState.targetX = buddyState.ladderSide === -1
            ? rect.left + Math.min(rect.width * 0.48, 120)
            : rect.right - Math.min(rect.width * 0.48, 120);
          buddyState.pops.push({ x: buddyState.targetX, y: cardTopY - 96, kind: 'hi', life: 1.8, age: 0 });
        }
      } else if (buddyState.phase === 'on_clock') {
        buddyState.ladderPlaced = true;
        buddyState.ladderLean = 1;
        buddyState.y = cardTopY;
        buddyState.x += (buddyState.targetX - buddyState.x) * Math.min(1, dt * 4.2);
        buddyState.yaw = Math.sin(t * 0.9) * 0.25;
        if (Math.random() < dt * 0.45) {
          buddyState.pops.push({ x: buddyState.x + 22, y: cardTopY - 82, kind: Math.random() < 0.5 ? 'heart' : 'note', life: 1.6, age: 0 });
        }
        if (buddyState.timer > 10.5) {
          buddyState.phase = 'climb_down';
          buddyState.timer = 0;
          buddyState.climbProg = 1;
        }
      } else if (buddyState.phase === 'climb_down') {
        buddyState.ladderPlaced = true;
        buddyState.ladderLean = 1;
        buddyState.climbProg = Math.max(0, buddyState.climbProg - dt * 0.44);
        const p = buddyState.climbProg;
        buddyState.x = ladFootX + (ladTopX - ladFootX) * p;
        buddyState.y = floorY + (ladTopY - floorY) * p;
        buddyState.yaw = -buddyState.ladderSide * 0.2;
        if (p <= 0) {
          buddyState.phase = 'pack_ladder';
          buddyState.timer = 0;
        }
      } else if (buddyState.phase === 'pack_ladder') {
        carryingLadder = true;
        buddyState.ladderPlaced = false;
        buddyState.y = floorY;
        buddyState.dir = buddyState.exitSide;
        buddyState.yaw = buddyState.dir * 0.6;
        buddyState.x += buddyState.exitSide * 102 * dt;
        if (buddyState.x < -100 || buddyState.x > width + 100) {
          buddyState.phase = 'waiting';
          buddyState.timer = 0;
          buddyState.waitDur = 3 + Math.random() * 4;
        }
      } else if (buddyState.phase === 'playing') {
        buddyState.y = floorY;
        buddyState.yaw += (lookYaw * 0.7 - buddyState.yaw) * Math.min(1, dt * 5);
        if (buddyState.activity === 'jump' && buddyState.hopY === 0 && Math.random() < dt * 1.35) {
          buddyState.hopVy = -295;
          buddyState.pops.push({ x: buddyState.x, y: floorY - 118, kind: 'spark', life: 0.9, age: 0 });
        } else if (buddyState.activity === 'dance' && Math.random() < dt * 0.85) {
          buddyState.pops.push({ x: buddyState.x + (Math.random() - 0.5) * 32, y: floorY - 112, kind: 'note', life: 1.5, age: 0 });
        } else if (buddyState.activity === 'stretch' && Math.random() < dt * 0.5) {
          buddyState.pops.push({ x: buddyState.x + 20, y: floorY - 118, kind: 'spark', life: 1.2, age: 0 });
        } else if (buddyState.activity === 'spin' && buddyState.spinTimer <= 0 && buddyState.hopY === 0 && Math.random() < dt * 0.9) {
          buddyState.spinTimer = 0.65;
          buddyState.hopVy = -255;
          buddyState.pops.push({ x: buddyState.x, y: floorY - 120, kind: 'spark', life: 1.0, age: 0 });
        } else if (buddyState.activity === 'peek') {
          const pdx = buddyState.targetX - buddyState.x;
          if (Math.abs(pdx) > 10) {
            buddyState.dir = pdx >= 0 ? 1 : -1;
            buddyState.x += Math.sign(pdx) * 86 * dt;
          } else if (Math.random() < dt * 0.45) {
            buddyState.pops.push({ x: buddyState.x, y: floorY - 114, kind: 'hi', life: 1.4, age: 0 });
          }
        } else if (buddyState.activity === 'sit' && Math.random() < dt * 0.45) {
          buddyState.pops.push({ x: buddyState.x + 26, y: floorY - 108, kind: 'note', life: 1.8, age: 0 });
        } else if (buddyState.activity === 'nap' && Math.random() < dt * 0.55) {
          buddyState.pops.push({ x: buddyState.x + 22, y: floorY - 104, kind: 'z', life: 2.0, age: 0 });
        } else if (buddyState.activity === 'ball' && buddyState.ball.active) {
          const b = buddyState.ball;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.vy += 520 * dt;
          if (b.y > floorY - 9) { b.y = floorY - 9; b.vy = -Math.abs(b.vy) * 0.78 - 60; }
          if (b.x < 30 || b.x > width - 30) b.vx *= -1;
          const toBall = b.x - buddyState.x;
          if (Math.abs(toBall) > 28) {
            buddyState.dir = toBall > 0 ? 1 : -1;
            buddyState.yaw = buddyState.dir * 0.5;
            buddyState.x += Math.sign(toBall) * 78 * dt;
          } else if (buddyState.hopY === 0 && Math.abs(b.y - floorY) < 42) {
            b.vy = -210;
            buddyState.hopVy = -180;
          }
          fctx.fillStyle = b.color;
          fctx.beginPath(); fctx.arc(b.x, b.y, 9, 0, Math.PI * 2); fctx.fill();
          fctx.fillStyle = 'rgba(255,255,255,0.45)';
          fctx.beginPath(); fctx.arc(b.x - 3, b.y - 3, 3, 0, Math.PI * 2); fctx.fill();
        }
        if (buddyState.timer > 9.5) {
          buddyState.ball.active = false;
          buddyState.phase = 'leaving';
          buddyState.timer = 0;
        }
      } else if (buddyState.phase === 'leaving') {
        buddyState.y = floorY;
        buddyState.dir = buddyState.exitSide;
        buddyState.yaw = buddyState.dir * 0.6;
        buddyState.x += buddyState.exitSide * 96 * dt;
        if (buddyState.x < -100 || buddyState.x > width + 100) {
          buddyState.phase = 'waiting';
          buddyState.timer = 0;
          buddyState.waitDur = 3 + Math.random() * 4;
        }
      }

      // Draw placed wooden ladder leaning up against the flip card!
      if (buddyState.ladderPlaced) {
        const curTopX = ladFootX + (ladTopX - ladFootX) * buddyState.ladderLean;
        const curTopY = floorY + (ladTopY - floorY) * buddyState.ladderLean;
        drawWoodenLadder(fctx, ladFootX, floorY, curTopX, curTopY, 1);
      }

      // Draw ladder carried horizontally in buddy's hands!
      if (carryingLadder) {
        drawWoodenLadder(fctx, buddyState.x - buddyState.dir * 42, buddyState.y - 24, buddyState.x + buddyState.dir * 46, buddyState.y - 44, 0.96);
      }

      drawBuddyAvatar(fctx, buddyState.activeKind, buddyState.x, buddyState.y, {
        dir: buddyState.dir,
        phase: buddyState.phase,
        activity: buddyState.activity,
        t,
        blinking: buddyState.isBlinking,
        hopY: buddyState.hopY,
        z: buddyState.z,
        yaw: buddyState.yaw,
        carryingLadder,
      });

      // Cute floating pop particles
      for (let i = buddyState.pops.length - 1; i >= 0; i--) {
        const p = buddyState.pops[i];
        p.age += dt;
        if (p.age >= p.life) { buddyState.pops.splice(i, 1); continue; }
        const a = 1 - p.age / p.life;
        const py = p.y - p.age * 28;
        fctx.save();
        fctx.globalAlpha = a;
        fctx.font = '700 13px system-ui, sans-serif';
        fctx.textAlign = 'center';
        if (p.kind === 'hi') { fctx.fillStyle = '#fff0e6'; fctx.fillText('hi! ♥', p.x, py); }
        else if (p.kind === 'whee') { fctx.fillStyle = '#ffd166'; fctx.fillText('whee! ✦', p.x, py); }
        else if (p.kind === 'yay') { fctx.fillStyle = '#ffae8d'; fctx.fillText('yay! ♥', p.x, py); }
        else if (p.kind === 'heart') { fctx.fillStyle = '#ff8fab'; fctx.fillText('♥', p.x, py); }
        else if (p.kind === 'note') { fctx.fillStyle = '#c8b6ff'; fctx.fillText('♪', p.x, py); }
        else if (p.kind === 'z') { fctx.fillStyle = '#d6e2ff'; fctx.fillText('z', p.x, py); }
        else { fctx.fillStyle = '#ffe599'; fctx.fillText('✦', p.x, py); }
        fctx.restore();
      }
    }

    /* ---------- 3D Perspective Wireframe Grid Room ---------- */
    const roomParallax = { tx: 0, ty: 0, cx: 0, cy: 0 };
    window.addEventListener('pointermove', (e) => {
      if (width > 0 && height > 0) {
        roomParallax.tx = (e.clientX / width - 0.5) * 2;
        roomParallax.ty = (e.clientY / height - 0.5) * 2;
      }
    }, { passive: true });

    function renderGridRoom(dt, t, subtleOnly = false) {
      // Pure OLED Black stays 100% pitch black for battery saving
      if (settings.theme === 'oled' && !subtleOnly) return;
      if (settings.theme === 'oled' && subtleOnly) return;

      // Smoothly ease vanishing point toward cursor (with gentle idle breathing)
      const idleX = Math.sin(t * 0.28) * 0.14;
      const idleY = Math.cos(t * 0.21) * 0.1;
      roomParallax.cx += ((roomParallax.tx + idleX) - roomParallax.cx) * Math.min(1, dt * 3.2);
      roomParallax.cy += ((roomParallax.ty + idleY) - roomParallax.cy) * Math.min(1, dt * 3.2);

      const accent = (getComputedStyle(root).getPropertyValue('--accent') || '#5ee7ff').trim();
      const vpX = width * 0.5 + roomParallax.cx * Math.min(48, width * 0.045);
      const vpY = height * 0.5 + roomParallax.cy * Math.min(34, height * 0.045);
      const scaleA = subtleOnly ? 0.34 : 1;

      // Room outer bounds & deep distant portal box (vast, expansive room!)
      const innerScale = subtleOnly ? 0.14 : 0.12;
      const inW = width * innerScale;
      const inH = height * innerScale;
      const inL = vpX - inW * 0.5;
      const inR = vpX + inW * 0.5;
      const inT = vpY - inH * 0.5;
      const inB = vpY + inH * 0.5;

      // Soft radial glow emerging from the deep center vanishing portal
      const portalGlow = ctx.createRadialGradient(vpX, vpY, 6, vpX, vpY, Math.max(width, height) * 0.54);
      portalGlow.addColorStop(0, accent + (subtleOnly ? '14' : '2c'));
      portalGlow.addColorStop(0.32, accent + (subtleOnly ? '08' : '10'));
      portalGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = portalGlow;
      ctx.fillRect(0, 0, width, height);

      // Large, wide-spaced receding depth frames (big architectural scale & calm)
      const depthRings = subtleOnly ? 2 : 4;
      const flowOffset = (t * (subtleOnly ? 0.05 : 0.08)) % 1;
      ctx.lineWidth = subtleOnly ? 0.9 : 1.1;
      for (let i = 0; i < depthRings; i++) {
        const u = (i + flowOffset) / depthRings;
        const p = Math.pow(u, 2.5);
        const l = inL + (0 - inL) * p;
        const r = inR + (width - inR) * p;
        const tp = inT + (0 - inT) * p;
        const bt = inB + (height - inB) * p;

        const alpha = ((0.05 + p * 0.34) * Math.min(1, u * 3.0)) * scaleA;
        ctx.strokeStyle = accent;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.rect(l, tp, r - l, bt - tp);
        ctx.stroke();

        // Crisp subtle vertex dots on foreground rings (Cyber Grid / full mode)
        if (!subtleOnly && p > 0.32) {
          ctx.globalAlpha = alpha * 1.15;
          ctx.fillStyle = accent;
          [[l, tp], [r, tp], [l, bt], [r, bt]].forEach(([vx, vy]) => {
            ctx.fillRect(vx - 1.5, vy - 1.5, 3, 3);
          });
        }
      }

      // Expansive, wide-spaced longitudinal room ribs (fewer, larger grid cells)
      const floorCols = subtleOnly ? 2 : 4;
      const wallRows = 2;
      const lineGrad = (x1, y1, x2, y2, peakAlpha) => {
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, 'rgba(255, 255, 255, 0)');
        g.addColorStop(0.22, accent);
        g.addColorStop(1, accent);
        ctx.globalAlpha = peakAlpha * scaleA;
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };

      ctx.lineWidth = subtleOnly ? 0.9 : 1.05;
      // Floor & Ceiling ribs (subtle mode draws clean outer architectural corner rails + center!)
      for (let i = 0; i <= floorCols; i++) {
        const u = i / floorCols;
        const alpha = i === 0 || i === floorCols ? 0.44 : 0.22;
        lineGrad(inL + (inR - inL) * u, inB, width * u, height, alpha);
        lineGrad(inL + (inR - inL) * u, inT, width * u, 0, alpha);
      }
      // Left & Right side wall ribs
      for (let i = 1; i < wallRows; i++) {
        const u = i / wallRows;
        lineGrad(inL, inT + (inB - inT) * u, 0, height * u, 0.2);
        lineGrad(inR, inT + (inB - inT) * u, width, height * u, 0.2);
      }

      // Gentle glowing signal pulse traveling along floor lines (full grid3d mode only)
      if (!subtleOnly) {
        const pulseU = (t * 0.28) % 1;
        const pp = Math.pow(pulseU, 2.2);
        const pulseIdx = Math.floor(t * 0.28) % (floorCols + 1);
        const pu = pulseIdx / floorCols;
        const px = (inL + (inR - inL) * pu) + (width * pu - (inL + (inR - inL) * pu)) * pp;
        const py = inB + (height - inB) * pp;
        const pGlow = ctx.createRadialGradient(px, py, 0, px, py, 14);
        ctx.globalAlpha = Math.sin(pulseU * Math.PI) * 0.78;
        pGlow.addColorStop(0, '#ffffff');
        pGlow.addColorStop(0.35, accent);
        pGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    let pausedByHidden = false;
    function step(ts) {
      // Stop RAF completely when tab is hidden for zero background battery drain
      if (document.hidden) {
        rafId = null;
        pausedByHidden = true;
        return;
      }

      // Adaptive battery-saver frame pacing:
      // 30fps for subtle calm themes, 60fps only for live physics worlds (sand, buddy, snow, ecosystem)
      const highFps = currentFx === 'sand' || currentFx === 'buddy' || currentFx === 'snow' || currentFx === 'ecosystem';
      const minInterval = highFps ? 16 : 33;
      if (lastTs && ts - lastTs < minInterval) {
        rafId = requestAnimationFrame(step);
        return;
      }

      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      ctx.clearRect(0, 0, width, height);
      fctx.clearRect(0, 0, width, height);

      // Subtle universal 3D architectural perspective room on ALL themes (except OLED Black)
      if (currentFx !== 'grid3d' && settings.theme !== 'oled') {
        renderGridRoom(dt, ts * 0.001, true);
      }

      if (currentFx === 'sand') {
        renderSand(dt, ts * 0.001);
      } else if (currentFx === 'ecosystem') {
        renderEcosystem(dt, ts * 0.001);
      } else if (currentFx === 'snow') {
        renderSnow(dt, ts * 0.001);
      } else if (currentFx === 'buddy') {
        renderBuddy(dt, ts * 0.001);
      } else if (currentFx === 'grid3d') {
        renderGridRoom(dt, ts * 0.001);
      } else if (currentFx === 'rain') {
        ctx.strokeStyle = 'rgba(195, 224, 255, 1)';
        ctx.lineWidth = 1.1;
        for (const p of particles) {
          p.x -= p.speed * 0.14 * dt;
          p.y += p.speed * dt;
          if (p.y > height + 30) { p.y = -30; p.x = Math.random() * (width + 120); }
          if (p.x < -40) p.x = width + 20;
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len * 0.14, p.y - p.len);
          ctx.stroke();
        }
      } else if (currentFx === 'stars') {
        const t = ts * 0.001;
        ctx.fillStyle = '#fff8eb';
        for (const p of particles) {
          const twinkle = 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
          ctx.globalAlpha = p.base * (0.4 + 0.6 * twinkle);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentFx === 'sakura') {
        for (const p of particles) {
          p.sway += p.swaySpeed * dt;
          p.x += (p.vx + Math.sin(p.sway) * 18) * dt;
          p.y += p.vy * dt;
          p.rot += p.rotSpeed * dt;
          if (p.y > height + 20) { p.y = -20; p.x = Math.random() * (width + 120); }
          if (p.x < -25) p.x = width + 25;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = '#f9b8cf';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (currentFx === 'dust') {
        const t = ts * 0.001;
        ctx.fillStyle = '#fde6c2';
        for (const p of particles) {
          p.x += (p.vx + Math.sin(t * 0.6 + p.phase) * 6) * dt;
          p.y += p.vy * dt;
          if (p.y < -15) { p.y = height + 15; p.x = Math.random() * width; }
          if (p.x < -15) p.x = width + 15;
          if (p.x > width + 15) p.x = -15;
          ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(t + p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      fctx.globalAlpha = 1;
      rafId = requestAnimationFrame(step);
    }

    // Restart only when the effect (or OLED's loop on/off state) actually changes,
    // so unrelated settings don't wipe the sand, snow drifts or buddy.
    const ANIMATED_FX = new Set(['rain', 'stars', 'sakura', 'dust', 'sand', 'ecosystem', 'snow', 'buddy', 'grid3d']);
    let activeKey = null;
    const effectKey = (type) => `${type}|${settings.theme === 'oled'}`;

    function syncEffect(type) {
      if (effectKey(type) !== activeKey) setEffect(type);
    }

    function setEffect(type) {
      activeKey = effectKey(type);
      currentFx = type;
      body.dataset.fx = type;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      pausedByHidden = false;
      resize();
      if (ANIMATED_FX.has(type)) {
        seedParticles(type);
        lastTs = 0;
        rafId = requestAnimationFrame(step);
      } else {
        drawStaticRoom();
      }
    }

    // With no canvas effect there is nothing to animate: paint the room once (not on OLED Black)
    function drawStaticRoom() {
      if (settings.theme === 'oled') return;
      ctx.clearRect(0, 0, width, height);
      roomParallax.cx = 0;
      roomParallax.cy = 0;
      renderGridRoom(0, 10, true); // dt 0 = centred; t 10 = depth rings evenly spaced
      ctx.globalAlpha = 1;
    }

    // Re-allocate the sand grid for a new viewport, keeping the pile (bottom-anchored, centred)
    function resizeSandGrid() {
      const cell = width >= 1400 ? 3 : 2;
      if (cell !== sandCell) { initSand(); return; }
      const newW = Math.max(80, Math.ceil(width / cell));
      const newH = Math.max(80, Math.ceil(height / cell));
      if (newW === gridW && newH === gridH) return;

      const next = new Uint8Array(newW * newH);
      const dx = Math.floor((newW - gridW) / 2);
      const dy = newH - gridH;
      sandCount = 0;
      for (let y = 0; y < gridH; y++) {
        const ny = y + dy;
        if (ny < 0) continue;
        for (let x = 0; x < gridW; x++) {
          const nx = x + dx;
          const val = sandGrid[y * gridW + x];
          if (val === 0 || nx < 0 || nx >= newW) continue;
          next[ny * newW + nx] = val;
          sandCount++;
        }
      }
      gridW = newW;
      gridH = newH;
      sandGrid = next;
      colTop = new Int16Array(gridW);
      sandOff.width = gridW;
      sandOff.height = gridH;
      sandImg = sandOffCtx.createImageData(gridW, gridH);
      sandPixels = sandImg.data;
    }

    function handleResize() {
      const oldW = width;
      const oldH = height;
      const oldDprW = canvas.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (window.innerWidth === oldW && window.innerHeight === oldH && Math.floor(oldW * dpr) === oldDprW) return;
      resize();
      // Resizing clears the canvas, so a static frame has to be painted again
      if (!ANIMATED_FX.has(currentFx)) { drawStaticRoom(); return; }
      if (!oldW || !oldH) return;

      // Move what's on screen into the new viewport instead of re-seeding it
      const sx = width / oldW;
      const sy = height / oldH;
      [particles, snowFlakes, sandGrains, impactSparks].forEach((list) => {
        list.forEach((p) => { p.x *= sx; p.y *= sy; });
      });
      buddyState.x *= sx;
      buddyState.targetX *= sx;
      buddyState.ladderX *= sx;
      buddyState.ball.x *= sx;

      if (currentFx === 'sand' && sandImg) resizeSandGrid();
      // Simple particle fields carry no progress: re-seed them if the area changed a lot
      const areaRatio = (width * height) / (oldW * oldH);
      if (['rain', 'stars', 'sakura', 'dust'].includes(currentFx) && (areaRatio > 1.3 || areaRatio < 0.7)) {
        seedParticles(currentFx);
      }
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(handleResize, 200);
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && pausedByHidden) {
        pausedByHidden = false;
        lastTs = 0;
        rafId = requestAnimationFrame(step);
      }
    });

    resize();
    return { setEffect, syncEffect, pokeBuddy, spawnBuddyVisit, startLadderAdventure };
  })();

  /* ============================================================================
     MODES: CLOCK / POMODORO / COUNTDOWN / STOPWATCH
     ============================================================================ */
  function syncClockDisplay(forceImmediate = false) {
    const mode = settings.mode;
    const now = new Date();

    if (mode === 'clock') {
      let h = now.getHours();
      const m = now.getMinutes();
      const s = now.getSeconds();
      if (!settings.is24Hour) {
        dom.ampmBadge.textContent = h >= 12 ? 'PM' : 'AM';
        dom.ampmBadge.classList.remove('hidden');
        h = h % 12 || 12;
      } else {
        dom.ampmBadge.classList.add('hidden');
      }
      dom.subLabelA.textContent = '';
      dom.subLabelB.textContent = '';
      dom.subLabelC.textContent = '';
      updateCards(pad2(h), pad2(m), pad2(s), forceImmediate);

      const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
      const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      dom.dateDisplay.textContent = `${dayNames[now.getDay()]} · ${monthNames[now.getMonth()]} ${now.getDate()}`;
      dom.progressTrack.classList.remove('visible');
      document.title = `${pad2(h)}:${pad2(m)} — Turtle`;
      return;
    }

    if (mode === 'pomodoro') {
      if (runtime.pomoRunning) {
        const rem = Math.max(0, runtime.pomoEndAt - Date.now());
        // Track elapsed focus time accurately in real time
        if (runtime.pomoPhase === 'focus') {
          const elapsed = runtime.pomoTotalMs - rem;
          const deltaSec = Math.floor((elapsed - runtime.pomoLoggedCurrentPhase) / 1000);
          if (deltaSec >= 5) {
            runtime.pomoLoggedCurrentPhase += deltaSec * 1000;
            recordFocusSeconds(deltaSec, false);
          }
        }
        runtime.pomoRemainingMs = rem;
        if (rem <= 0) {
          handlePomoComplete();
          return;
        }
      }
      const totalSec = Math.ceil(runtime.pomoRemainingMs / 1000);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      dom.ampmBadge.classList.add('hidden');

      if (hrs > 0) {
        dom.flipClock.classList.toggle('show-seconds', settings.showSeconds);
        dom.subLabelA.textContent = 'HR';
        dom.subLabelB.textContent = 'MIN';
        dom.subLabelC.textContent = 'SEC';
        updateCards(pad2(hrs), pad2(mins), pad2(secs), forceImmediate);
      } else {
        dom.flipClock.classList.remove('show-seconds');
        dom.subLabelA.textContent = 'MIN';
        dom.subLabelB.textContent = 'SEC';
        dom.subLabelC.textContent = '';
        updateCards(pad2(mins), pad2(secs), '00', forceImmediate);
      }

      const pct = runtime.pomoTotalMs > 0
        ? Math.min(100, Math.max(0, ((runtime.pomoTotalMs - runtime.pomoRemainingMs) / runtime.pomoTotalMs) * 100))
        : 0;
      dom.progressFill.style.width = `${pct}%`;
      dom.progressTrack.classList.toggle('visible', settings.showProgress);
      const phaseText = runtime.pomoPhase === 'focus' ? 'FOCUS' : runtime.pomoPhase === 'short' ? 'SHORT BREAK' : 'LONG BREAK';
      document.title = `${hrs > 0 ? pad2(hrs) + ':' : ''}${pad2(mins)}:${pad2(secs)} · ${phaseText} — Turtle`;
      return;
    }

    if (mode === 'countdown') {
      if (runtime.cdRunning) {
        const rem = Math.max(0, runtime.cdEndAt - Date.now());
        runtime.cdRemainingMs = rem;
        if (rem <= 0) handleCountdownComplete();
      }
      const totalSec = Math.ceil(runtime.cdRemainingMs / 1000);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      dom.ampmBadge.classList.add('hidden');
      // With seconds hidden, the last hour switches to MIN : SEC so the end stays visible
      if (hrs > 0 || (settings.cdTotalSec >= 3600 && settings.showSeconds)) {
        dom.flipClock.classList.toggle('show-seconds', settings.showSeconds);
        dom.subLabelA.textContent = 'HR';
        dom.subLabelB.textContent = 'MIN';
        dom.subLabelC.textContent = 'SEC';
        updateCards(pad2(hrs), pad2(mins), pad2(secs), forceImmediate);
      } else {
        dom.subLabelA.textContent = 'MIN';
        dom.subLabelB.textContent = 'SEC';
        dom.subLabelC.textContent = '';
        updateCards(pad2(mins), pad2(secs), '00', forceImmediate);
      }
      const totalMs = settings.cdTotalSec * 1000;
      const pct = totalMs > 0 ? Math.min(100, Math.max(0, ((totalMs - runtime.cdRemainingMs) / totalMs) * 100)) : 0;
      dom.progressFill.style.width = `${pct}%`;
      dom.progressTrack.classList.toggle('visible', settings.showProgress);
      document.title = `${hrs > 0 ? pad2(hrs) + ':' : ''}${pad2(mins)}:${pad2(secs)} — Turtle`;
      return;
    }

    if (mode === 'stopwatch') {
      const elapsed = runtime.swRunning ? (Date.now() - runtime.swStartedAt) : runtime.swElapsedMs;
      const totalSec = Math.floor(elapsed / 1000);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      dom.ampmBadge.classList.add('hidden');
      dom.subLabelA.textContent = 'HR';
      dom.subLabelB.textContent = 'MIN';
      dom.subLabelC.textContent = 'SEC';
      updateCards(pad2(hrs), pad2(mins), pad2(secs), forceImmediate);
      dom.progressTrack.classList.remove('visible');
      document.title = `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)} — Turtle`;
    }
  }

  function triggerWorldFinale(type) {
    runtime.finaleType = type;
    runtime.finaleStartMs = Date.now();
    runtime.finaleActive = true;
    const isSand = type === 'sand';
    dom.finaleKicker.textContent = 'FOCUS COMPLETE';
    dom.finaleTitle.textContent = isSand ? 'Golden Sunset Dunes' : 'Forest Flowers & Sunset';
    dom.finaleBreakBtn.classList.toggle('hidden', !isFinaleWaiting());
    dom.finaleBanner.classList.remove('hidden');
    clearTimeout(hideTimer);
    body.classList.remove('chrome-hidden');
    updateWorldGrowthBar();
  }

  function clearWorldFinale() {
    runtime.finaleActive = false;
    runtime.finaleType = null;
    if (dom.finaleBanner) dom.finaleBanner.classList.add('hidden');
    updateWorldGrowthBar();
  }

  function handleCountdownComplete() {
    runtime.cdRemainingMs = 0;
    runtime.cdRunning = false;
    updatePlayButton();
    audioEngine.playChime();
    showToast('Timer complete!', 6000);
  }

  // Timers keep going while another mode is on screen
  function finishBackgroundTimers() {
    const now = Date.now();
    if (settings.mode !== 'pomodoro' && runtime.pomoRunning && now >= runtime.pomoEndAt) handlePomoComplete();
    if (settings.mode !== 'countdown' && runtime.cdRunning && now >= runtime.cdEndAt) handleCountdownComplete();
  }

  function handlePomoComplete() {
    const completedFocus = runtime.pomoPhase === 'focus';
    if (completedFocus) {
      const leftover = Math.floor((runtime.pomoTotalMs - runtime.pomoLoggedCurrentPhase) / 1000);
      recordFocusSeconds(Math.max(0, leftover), true);
    }
    runtime.pomoRunning = false;
    runtime.pomoLoggedCurrentPhase = 0;
    audioEngine.playChime();

    // Play the breathtaking Sand Dune / Forest Flowers & Sunset finale before advancing!
    if (completedFocus && FOCUS_ONLY_THEMES.has(settings.theme)) {
      runtime.pomoRemainingMs = 0;
      updatePlayButton();
      triggerWorldFinale(settings.theme === 'sahara' ? 'sand' : 'ecosystem');
      syncClockDisplay(false);
      if (settings.autoBreak) {
        setTimeout(() => { if (isFinaleWaiting()) dom.finaleBreakBtn.click(); }, 8000);
      }
      return;
    }

    advancePomoPhase(false);
    if ((runtime.pomoPhase === 'focus' && settings.autoFocus) || (runtime.pomoPhase !== 'focus' && settings.autoBreak)) {
      startPauseTimer('pomodoro');
    }
  }

  // True only after a real session ends, not when the finale is previewed from Settings
  const isFinaleWaiting = () => runtime.finaleActive && runtime.pomoRemainingMs <= 0;

  function dismissFinale() {
    const sessionEnded = isFinaleWaiting();
    clearWorldFinale();
    if (sessionEnded) advancePomoPhase(false);
  }

  function advancePomoPhase(isSkip = false) {
    if (runtime.finaleActive) clearWorldFinale();
    const toastMs = isSkip ? 1800 : 5000;
    if (runtime.pomoPhase === 'focus') {
      if (runtime.pomoRound >= settings.rounds) {
        runtime.pomoPhase = 'long';
        runtime.pomoTotalMs = settings.longMin * 60 * 1000;
        showToast(isSkip ? 'Skipped to Long Break' : 'Round complete — take a Long Break!', toastMs);
      } else {
        runtime.pomoPhase = 'short';
        runtime.pomoTotalMs = settings.shortMin * 60 * 1000;
        showToast(isSkip ? 'Skipped to Short Break' : 'Focus done — take a Short Break!', toastMs);
      }
    } else {
      if (runtime.pomoPhase === 'long') {
        runtime.pomoRound = 1;
      } else {
        runtime.pomoRound += 1;
      }
      runtime.pomoPhase = 'focus';
      runtime.pomoTotalMs = settings.focusMin * 60 * 1000;
      showToast(isSkip ? 'Skipped to Focus' : 'Break over — ready to focus!', toastMs);
    }
    runtime.pomoRemainingMs = runtime.pomoTotalMs;
    runtime.pomoLoggedCurrentPhase = 0;
    runtime.pomoRunning = false;
    renderModeChrome();
    syncClockDisplay(false);
  }

  function startPauseTimer(m = settings.mode) {
    audioEngine.unlock();
    if (m === 'clock') return;

    if (m === 'pomodoro') {
      if (runtime.pomoRunning) {
        runtime.pomoRemainingMs = Math.max(0, runtime.pomoEndAt - Date.now());
        runtime.pomoRunning = false;
      } else {
        if (runtime.finaleActive) clearWorldFinale();
        if (runtime.pomoRemainingMs <= 0) {
          runtime.pomoRemainingMs = runtime.pomoTotalMs;
          runtime.pomoLoggedCurrentPhase = 0;
        }
        runtime.pomoEndAt = Date.now() + runtime.pomoRemainingMs;
        runtime.pomoRunning = true;
      }
    } else if (m === 'countdown') {
      if (runtime.cdRunning) {
        runtime.cdRemainingMs = Math.max(0, runtime.cdEndAt - Date.now());
        runtime.cdRunning = false;
      } else {
        if (runtime.cdRemainingMs <= 0) runtime.cdRemainingMs = settings.cdTotalSec * 1000;
        runtime.cdEndAt = Date.now() + runtime.cdRemainingMs;
        runtime.cdRunning = true;
      }
    } else if (m === 'stopwatch') {
      if (runtime.swRunning) {
        stopStopwatch();
      } else {
        runtime.swStartedAt = Date.now() - runtime.swElapsedMs;
        runtime.swRunning = true;
      }
    }
    updatePlayButton();
    syncClockDisplay(false);
  }

  // Pause the stopwatch and credit the new time to today's focus stats
  function stopStopwatch() {
    const elapsed = Date.now() - runtime.swStartedAt;
    const newSec = Math.floor(elapsed / 1000) - Math.floor(runtime.swElapsedMs / 1000);
    if (newSec > 0) recordFocusSeconds(newSec, false);
    runtime.swElapsedMs = elapsed;
    runtime.swRunning = false;
  }

  function resetTimer() {
    clearWorldFinale();
    const m = settings.mode;
    if (m === 'pomodoro') {
      runtime.pomoRunning = false;
      runtime.pomoLoggedCurrentPhase = 0;
      runtime.pomoTotalMs = (runtime.pomoPhase === 'focus' ? settings.focusMin : runtime.pomoPhase === 'short' ? settings.shortMin : settings.longMin) * 60 * 1000;
      runtime.pomoRemainingMs = runtime.pomoTotalMs;
    } else if (m === 'countdown') {
      runtime.cdRunning = false;
      runtime.cdRemainingMs = settings.cdTotalSec * 1000;
    } else if (m === 'stopwatch') {
      if (runtime.swRunning) stopStopwatch();
      runtime.swElapsedMs = 0;
    }
    updatePlayButton();
    syncClockDisplay(false);
    updateWorldGrowthBar();
    showToast('Timer reset');
  }

  function updatePlayButton() {
    const running = (settings.mode === 'pomodoro' && runtime.pomoRunning)
      || (settings.mode === 'countdown' && runtime.cdRunning)
      || (settings.mode === 'stopwatch' && runtime.swRunning);
    dom.playPauseBtn.classList.toggle('running', running);
    dom.playPauseLabel.textContent = running ? 'Pause' : 'Start';
    // A dot on the mode button shows a timer is still running behind another mode
    const active = { pomodoro: runtime.pomoRunning, countdown: runtime.cdRunning, stopwatch: runtime.swRunning };
    document.querySelectorAll('.pill-btn').forEach((btn) => btn.classList.toggle('is-running', Boolean(active[btn.dataset.mode])));
    saveTimers();
    // Start/pause/reset/mode changes move the next second boundary
    scheduleTick();
  }

  function getWorldStageLabel(type, p) {
    if (runtime.finaleActive) {
      return runtime.finaleType === 'sand' ? 'Golden Sunset Dunes' : 'Sunset Sanctuary';
    }
    if (type === 'sand') {
      if (p <= 0.005) return 'Ready to Pour';
      if (p < 0.14) return 'First Grains';
      if (p < 0.34) return 'Soft Drift';
      if (p < 0.56) return 'Rippling Waves';
      if (p < 0.78) return 'Rolling Dunes';
      if (p < 0.94) return 'Golden Horizon';
      return 'Full Desert Oasis';
    }
    if (p <= 0.005) return 'Ready to Sprout';
    if (p < 0.10) return 'Seed';
    if (p < 0.24) return 'Sprouting';
    if (p < 0.40) return 'Sapling';
    if (p < 0.58) return 'Meadow & Young Tree';
    if (p < 0.76) return 'Thriving Woodland';
    if (p < 0.92) return 'Living Ecosystem';
    return 'Full Sanctuary';
  }

  function updateWorldGrowthBar() {
    if (!dom.worldGrowthBar) return;
    const isFocusWorld = settings.mode === 'pomodoro' && FOCUS_ONLY_THEMES.has(settings.theme);
    dom.worldGrowthBar.classList.toggle('hidden', !isFocusWorld);
    if (!isFocusWorld) return;
    const type = settings.theme === 'sahara' ? 'sand' : 'ecosystem';
    const p = getWorldProgress(type);
    const pct = Math.round(p * 100);
    dom.wgStageLabel.textContent = getWorldStageLabel(type, p);
    dom.wgPercent.textContent = `${pct}%`;
    dom.wgFill.style.width = `${pct}%`;
  }

  function setCustomFocusDuration(hours, mins) {
    const h = Math.max(0, Math.min(6, Math.floor(Number(hours) || 0)));
    const m = Math.max(0, Math.min(59, Math.floor(Number(mins) || 0)));
    const totalMin = Math.max(1, Math.min(360, h * 60 + m));
    settings.focusMin = totalMin;
    saveSettings();
    runtime.pomoPhase = 'focus';
    runtime.pomoRunning = false;
    runtime.pomoLoggedCurrentPhase = 0;
    runtime.pomoTotalMs = totalMin * 60 * 1000;
    runtime.pomoRemainingMs = runtime.pomoTotalMs;
    if (settings.mode !== 'pomodoro') {
      setMode('pomodoro');
    } else {
      renderModeChrome();
      syncClockDisplay(true);
    }
    syncControlsToSettings();
    updateWorldGrowthBar();
    const label = totalMin >= 60
      ? `${Math.floor(totalMin / 60)}h ${totalMin % 60 ? (totalMin % 60) + 'm' : ''}`.trim()
      : `${totalMin}m`;
    showToast(`Focus timer set to ${label}`);
  }

  function setMode(mode) {
    if (mode !== 'pomodoro' && runtime.finaleActive) dismissFinale();
    const prevMode = settings.mode;
    settings.mode = mode;

    // Enforce Focus-exclusive worlds: restore regular theme when leaving Focus
    if (mode !== 'pomodoro' && FOCUS_ONLY_THEMES.has(settings.theme)) {
      settings.theme = runtime.lastRegularTheme || 'obsidian';
      settings.fx = runtime.lastRegularFx || 'none';
      root.dataset.theme = settings.theme;
      const th = THEMES.find((t) => t.id === settings.theme) || THEMES[0];
      dom.metaThemeColor.setAttribute('content', th.meta);
      dom.currentThemeLabel.textContent = th.name;
      fxEngine.setEffect(settings.fx);
      showToast(`Returned to ${th.name} (Focus Worlds are Focus-only)`);
    } else if (mode !== 'pomodoro' && FOCUS_ONLY_FX.has(settings.fx)) {
      settings.fx = runtime.lastRegularFx || 'none';
      fxEngine.setEffect(settings.fx);
    }

    if (prevMode !== 'pomodoro' && mode === 'pomodoro') {
      runtime.worldClockStart = Date.now();
    }

    saveSettings();
    document.querySelectorAll('.pill-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderModeChrome();
    syncClockDisplay(true);
    syncActiveChips();
    updateWorldGrowthBar();
    closePresets();
  }

  function renderModeChrome() {
    const m = settings.mode;
    const isTimer = m !== 'clock';
    dom.timerControls.classList.toggle('hidden', !isTimer);
    dom.dockDivider.classList.toggle('hidden', !isTimer);
    dom.skipBtn.classList.toggle('hidden', m !== 'pomodoro');
    dom.quickSetBtn.classList.toggle('hidden', m === 'stopwatch');

    if (m === 'pomodoro') {
      dom.quickSetBtn.textContent = `${settings.focusMin} / ${settings.shortMin}`;
      dom.phaseBadge.classList.remove('hidden');
      dom.phaseBadge.textContent = runtime.pomoPhase === 'focus' ? `FOCUS · ${runtime.pomoRound}/${settings.rounds}` : runtime.pomoPhase === 'short' ? 'SHORT BREAK' : 'LONG BREAK';
      dom.dateDisplay.classList.add('hidden');
      dom.pomoDots.classList.remove('hidden');
      renderPomoDots();
    } else if (m === 'countdown') {
      dom.quickSetBtn.textContent = formatMins(settings.cdTotalSec);
      dom.phaseBadge.classList.remove('hidden');
      dom.phaseBadge.textContent = 'COUNTDOWN';
      dom.dateDisplay.classList.add('hidden');
      dom.pomoDots.classList.add('hidden');
    } else if (m === 'stopwatch') {
      dom.phaseBadge.classList.remove('hidden');
      dom.phaseBadge.textContent = 'FLOWTIME';
      dom.dateDisplay.classList.add('hidden');
      dom.pomoDots.classList.add('hidden');
    } else {
      dom.phaseBadge.classList.add('hidden');
      dom.dateDisplay.classList.toggle('hidden', !settings.showDate);
      dom.pomoDots.classList.add('hidden');
    }

    // Decide whether the 3rd card (seconds) is visible
    const showSec =
      (m === 'clock' && settings.showSeconds) ||
      (m === 'stopwatch' && settings.showSeconds) ||
      (m === 'countdown' && settings.cdTotalSec >= 3600 && settings.showSeconds) ||
      (m === 'pomodoro' && runtime.pomoRemainingMs >= 3600000 && settings.showSeconds);
    dom.flipClock.classList.toggle('show-seconds', showSec);
    if (dom.secondsToggleBtn) {
      dom.secondsToggleBtn.classList.toggle('active', settings.showSeconds);
      dom.secondsToggleBtn.setAttribute('aria-pressed', String(settings.showSeconds));
    }
    if (m === 'clock') dom.dateDisplay.classList.toggle('hidden', !settings.showDate);
    updatePlayButton();
  }

  function renderPomoDots() {
    dom.pomoDots.innerHTML = '';
    for (let i = 1; i <= settings.rounds; i++) {
      const dot = document.createElement('span');
      dot.className = 'pomo-dot' + (i < runtime.pomoRound || (i === runtime.pomoRound && runtime.pomoPhase !== 'focus') ? ' filled' : '');
      dom.pomoDots.appendChild(dot);
    }
  }

  function renderStats() {
    const label = formatMins(stats.focusSec);
    dom.todayMinutes.textContent = label;
    $('statTodayMin').textContent = label;
    $('statSessions').textContent = String(stats.sessions);
    $('statStreak').textContent = `${stats.streak}d`;
  }

  /* ============================================================================
     APPLY VISUAL SETTINGS & THEME
     ============================================================================ */
  function applyTheme(themeId, adoptDefaultFx = false) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    // Focus-exclusive themes automatically enter Focus mode
    if (FOCUS_ONLY_THEMES.has(theme.id) && settings.mode !== 'pomodoro') {
      setMode('pomodoro');
      showToast(`Focus session — ${theme.name}`);
    }
    if (!FOCUS_ONLY_THEMES.has(theme.id)) {
      runtime.lastRegularTheme = theme.id;
      runtime.lastRegularFx = adoptDefaultFx ? theme.defaultFx : settings.fx;
    }

    settings.theme = theme.id;
    root.dataset.theme = theme.id;
    dom.metaThemeColor.setAttribute('content', theme.meta);
    dom.currentThemeLabel.textContent = theme.name;

    if (adoptDefaultFx) {
      settings.fx = theme.defaultFx;
      fxEngine.setEffect(settings.fx);
    }
    saveSettings();
    syncActiveChips();
    updateWorldGrowthBar();
  }

  function applyAllSettings() {
    root.dataset.theme = settings.theme;
    root.dataset.anim = settings.anim;
    root.dataset.font = settings.font;
    root.style.setProperty('--flip-duration', `${settings.speed}ms`);
    root.style.setProperty('--card-scale', (settings.scale / 100).toFixed(2));
    root.style.setProperty('--dim-amount', (settings.dim / 100).toFixed(2));

    const theme = THEMES.find((t) => t.id === settings.theme) || THEMES[0];
    dom.metaThemeColor.setAttribute('content', theme.meta);
    dom.currentThemeLabel.textContent = theme.name;

    const anim = ANIMATIONS.find((a) => a.id === settings.anim) || ANIMATIONS[0];
    dom.currentAnimLabel.textContent = anim.name;

    dom.flipClock.classList.toggle('show-colons', settings.showColons);
    dom.flipClock.classList.toggle('no-hinges', !settings.showHinges);
    if (!settings.burnIn) {
      applyBurnInOffset(0, 0);
    }
    body.classList.toggle('stack-portrait', settings.stackPortrait);
    applyOrientation(settings.orientation, false);
    dom.intentionBtn.classList.toggle('hidden', !settings.showIntention);
    dom.intentionText.textContent = settings.intention || 'Tap to set study focus…';

    dom.soundBtn.setAttribute('aria-pressed', String(!settings.masterMuted));
    dom.soundBtn.classList.toggle('active', !settings.masterMuted && (settings.tickSound || settings.ambient !== 'off'));

    fxEngine.syncEffect(settings.fx);
    document.querySelectorAll('.pill-btn').forEach((btn) => {
      const active = btn.dataset.mode === settings.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderModeChrome();
    renderStats();
    syncControlsToSettings();
    syncActiveChips();
  }

  function syncControlsToSettings() {
    $('dimSlider').value = settings.dim;
    $('dimValue').textContent = `${settings.dim}%`;
    $('scaleSlider').value = settings.scale;
    $('scaleValue').textContent = `${settings.scale}%`;
    $('speedSlider').value = settings.speed;
    $('speedValue').textContent = `${settings.speed}ms`;
    $('sfxVolSlider').value = settings.sfxVol;
    $('sfxVolVal').textContent = `${settings.sfxVol}%`;
    $('ambVolSlider').value = settings.ambVol;
    $('ambVolVal').textContent = `${settings.ambVol}%`;

    $('optShowSeconds').checked = settings.showSeconds;
    $('opt24Hour').checked = settings.is24Hour;
    $('optShowColons').checked = settings.showColons;
    $('optShowDate').checked = settings.showDate;
    $('optShowHinges').checked = settings.showHinges;
    $('optBurnIn').checked = settings.burnIn;
    $('optStackPortrait').checked = settings.stackPortrait;
    $('optAutoBreak').checked = settings.autoBreak;
    $('optAutoFocus').checked = settings.autoFocus;
    $('optAutoHide').checked = settings.autoHide;
    $('optShowIntention').checked = settings.showIntention;
    $('optShowProgress').checked = settings.showProgress;
    $('optTickSound').checked = settings.tickSound;
    $('optChimeSound').checked = settings.chimeSound;

    $('valFocusMin').textContent = settings.focusMin;
    $('valShortMin').textContent = settings.shortMin;
    $('valLongMin').textContent = settings.longMin;
    $('valRounds').textContent = settings.rounds;

    const cdH = Math.floor(settings.cdTotalSec / 3600);
    const cdM = Math.floor((settings.cdTotalSec % 3600) / 60);
    const cdS = settings.cdTotalSec % 60;
    $('cdHours').value = cdH;
    $('cdMins').value = cdM;
    $('cdSecs').value = cdS;

    const fh = $('focusHoursInput');
    const fm = $('focusMinsInput');
    if (fh && fm) {
      fh.value = Math.floor(settings.focusMin / 60);
      fm.value = settings.focusMin % 60;
    }
  }

  function syncActiveChips() {
    const inFocus = settings.mode === 'pomodoro';
    document.querySelectorAll('.theme-swatch').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === settings.theme);
      el.classList.toggle('focus-locked', FOCUS_ONLY_THEMES.has(el.dataset.id) && !inFocus);
    });
    document.querySelectorAll('[data-fx-id]').forEach((el) => el.classList.toggle('active', el.dataset.fxId === settings.fx));
    document.querySelectorAll('[data-font-id]').forEach((el) => el.classList.toggle('active', el.dataset.fontId === settings.font));
    document.querySelectorAll('[data-anim-id]').forEach((el) => el.classList.toggle('active', el.dataset.animId === settings.anim));
    document.querySelectorAll('[data-amb-id]').forEach((el) => el.classList.toggle('active', el.dataset.ambId === settings.ambient));
    document.querySelectorAll('[data-orient-id]').forEach((el) => el.classList.toggle('active', el.dataset.orientId === settings.orientation));
    document.querySelectorAll('[data-world-theme]').forEach((el) => el.classList.toggle('active', el.dataset.worldTheme === settings.theme));
    document.querySelectorAll('[data-buddy-id]').forEach((el) => el.classList.toggle('active', el.dataset.buddyId === settings.buddy));
    const buddyWrap = $('buddyPickerWrap');
    if (buddyWrap) {
      buddyWrap.classList.toggle('hidden', settings.theme !== 'buddy' && settings.fx !== 'buddy');
    }
  }

  /* ============================================================================
     BUILD DYNAMIC DRAWER GRIDS
     ============================================================================ */
  function buildDrawerContent() {
    const themeGrid = $('themeGrid');
    themeGrid.innerHTML = THEMES.map((t) => `
      <button class="theme-swatch" data-id="${t.id}">
        <span class="swatch-preview" style="background:${t.bg}; color:${t.fg}; border-color:${t.accent}66;">09</span>
        <span class="swatch-info">
          <div class="swatch-name">${t.name}${FOCUS_ONLY_THEMES.has(t.id) ? '<span class="swatch-lock">FOCUS</span>' : ''}</div>
          <div class="swatch-cat">${t.cat}</div>
        </span>
      </button>
    `).join('');
    themeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.theme-swatch');
      if (!btn) return;
      applyTheme(btn.dataset.id, true);
      showToast(`Theme: ${THEMES.find((t) => t.id === btn.dataset.id).name}`);
    });

    const fxGrid = $('fxGrid');
    fxGrid.innerHTML = FX_LIST.map((f) => `<button class="choice-chip" data-fx-id="${f.id}">${f.name}</button>`).join('');
    fxGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fx-id]');
      if (!btn) return;
      settings.fx = btn.dataset.fxId;
      fxEngine.setEffect(settings.fx);
      saveSettings();
      syncActiveChips();
    });

    const buddyGrid = $('buddyGrid');
    if (buddyGrid) {
      buddyGrid.innerHTML = BUDDY_AVATARS.map((b) => `<button class="choice-chip" data-buddy-id="${b.id}">${b.name}</button>`).join('');
      buddyGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-buddy-id]');
        if (!btn) return;
        settings.buddy = btn.dataset.buddyId;
        saveSettings();
        syncActiveChips();
        fxEngine.spawnBuddyVisit();
        showToast(`Buddy: ${btn.textContent}`);
      });
    }

    const buddyClimbBtn = $('buddyClimbBtn');
    if (buddyClimbBtn) {
      buddyClimbBtn.addEventListener('click', () => {
        if (settings.fx !== 'buddy') {
          applyTheme('buddy', true);
        }
        closeDrawer();
        fxEngine.startLadderAdventure();
        showToast('Bringing the ladder!');
      });
    }

    const fontGrid = $('fontGrid');
    fontGrid.innerHTML = FONTS.map((f) => `<button class="choice-chip" data-font-id="${f.id}">${f.name}</button>`).join('');
    fontGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-font-id]');
      if (!btn) return;
      settings.font = btn.dataset.fontId;
      root.dataset.font = settings.font;
      saveSettings();
      syncActiveChips();
    });

    const animGrid = $('animGrid');
    animGrid.innerHTML = ANIMATIONS.map((a) => `
      <button class="anim-card" data-anim-id="${a.id}">
        <div class="anim-title">${a.name}</div>
        <div class="anim-desc">${a.desc}</div>
      </button>
    `).join('');
    animGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-anim-id]');
      if (!btn) return;
      settings.anim = btn.dataset.animId;
      root.dataset.anim = settings.anim;
      dom.currentAnimLabel.textContent = ANIMATIONS.find((a) => a.id === settings.anim).name;
      saveSettings();
      syncActiveChips();
      triggerTestFlip();
    });

    const ambGrid = $('ambientGrid');
    ambGrid.innerHTML = AMBIENTS.map((a) => `<button class="choice-chip" data-amb-id="${a.id}">${a.name}</button>`).join('');
    ambGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-amb-id]');
      if (!btn) return;
      settings.ambient = btn.dataset.ambId;
      if (settings.ambient !== 'off') settings.masterMuted = false;
      saveSettings();
      audioEngine.applyAmbient();
      applyAllSettings();
      if (settings.ambient !== 'off') showToast(`Soundscape: ${btn.textContent}`);
    });
  }

  /* ============================================================================
     AUTO-HIDE CHROME, FULLSCREEN, WAKE LOCK & BURN-IN PROTECTION
     ============================================================================ */
  let hideTimer = null;

  function revealChrome() {
    if (runtime.locked) return;
    // In fullscreen mode, top & bottom bars stay strictly controlled by double-tap
    if (body.classList.contains('is-fullscreen')) {
      clearTimeout(hideTimer);
      return;
    }
    body.classList.remove('chrome-hidden');
    clearTimeout(hideTimer);
    if (settings.autoHide && !runtime.drawerOpen && dom.presetsPopover.classList.contains('hidden')) {
      hideTimer = setTimeout(() => {
        if (settings.autoHide && !runtime.drawerOpen && dom.presetsPopover.classList.contains('hidden') && !body.classList.contains('is-fullscreen')) {
          body.classList.add('chrome-hidden');
        }
      }, 3200);
    }
  }

  function setFullscreenUiVisible(visible) {
    body.classList.toggle('fs-ui-visible', visible);
    body.classList.toggle('chrome-hidden', !visible);
    if (!visible) {
      closePresets();
    }
  }

  function applyBurnInOffset(dx, dy) {
    if (body.classList.contains('css-rotated')) {
      dom.burnInShift.style.transform = `rotate(90deg) translate3d(${dx}px, ${dy}px, 0)`;
    } else {
      dom.burnInShift.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
  }

  function updateCssRotation() {
    const isPhysicallyPortrait = window.innerHeight > window.innerWidth;
    const shouldRotate = settings.orientation === 'horizontal' && isPhysicallyPortrait;
    if (shouldRotate === body.classList.contains('css-rotated')) return;
    dom.burnInShift.style.transition = 'none';
    body.classList.toggle('css-rotated', shouldRotate);
    applyBurnInOffset(0, 0);
    void dom.burnInShift.offsetWidth;
    dom.burnInShift.style.transition = '';
  }

  function applyOrientation(mode, announce = false) {
    settings.orientation = mode;
    body.dataset.orient = mode;
    saveSettings();

    if (androidApp) {
      try { androidApp.setOrientation(mode); } catch {}
    }
    if (screen.orientation) {
      if (mode === 'horizontal' && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      } else if (mode === 'vertical' && screen.orientation.lock) {
        screen.orientation.lock('portrait').catch(() => {});
      } else if (mode === 'auto' && screen.orientation.unlock) {
        try { screen.orientation.unlock(); } catch {}
      }
    }

    if (dom.rotateBtn) {
      dom.rotateBtn.classList.toggle('active', mode !== 'auto');
      const labels = { auto: 'Rotate: Auto', horizontal: 'Rotate: Horizontal', vertical: 'Rotate: Vertical' };
      dom.rotateBtn.title = `${labels[mode]} (O)`;
    }

    updateCssRotation();
    syncActiveChips();
    if (announce) {
      const msg = mode === 'auto' ? 'Auto-rotate enabled' : mode === 'horizontal' ? 'Horizontal full-screen clock' : 'Vertical stacked clock';
      showToast(msg);
    }
  }

  function cycleOrientation() {
    const order = ['auto', 'horizontal', 'vertical'];
    const next = order[(order.indexOf(settings.orientation) + 1) % order.length];
    applyOrientation(next, true);
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement || runtime.pseudoFullscreen);
  }

  function enterPseudoFullscreen() {
    if (runtime.pseudoFullscreen) return;
    runtime.pseudoFullscreen = true;
    runtime.wasFullscreen = true;
    body.classList.add('is-fullscreen');
    clearTimeout(hideTimer);
    setFullscreenUiVisible(false);
    showToast('Double-tap outside clock for controls', 2200);
  }

  function exitPseudoFullscreen() {
    runtime.pseudoFullscreen = false;
    runtime.wasFullscreen = false;
    body.classList.remove('is-fullscreen', 'fs-ui-visible');
    revealChrome();
  }

  function enterFullscreen() {
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) {
      let settled = false;
      const fallbackTimer = setTimeout(() => {
        if (settled) return;
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          enterPseudoFullscreen();
        }
      }, 150);

      try {
        Promise.resolve(req.call(el)).then(() => {
          settled = true;
          clearTimeout(fallbackTimer);
          const nativeFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
          if (nativeFs) {
            runtime.pseudoFullscreen = false;
            if (settings.orientation === 'horizontal' && screen.orientation?.lock) {
              screen.orientation.lock('landscape').catch(() => {});
            } else if (settings.orientation === 'vertical' && screen.orientation?.lock) {
              screen.orientation.lock('portrait').catch(() => {});
            }
          } else {
            enterPseudoFullscreen();
          }
        }).catch(() => {
          settled = true;
          clearTimeout(fallbackTimer);
          enterPseudoFullscreen();
        });
      } catch {
        settled = true;
        clearTimeout(fallbackTimer);
        enterPseudoFullscreen();
      }
    } else {
      enterPseudoFullscreen();
    }
  }

  function leaveFullscreen() {
    runtime.wasFullscreen = false; // tells syncFullscreenState this exit was intended
    if (runtime.pseudoFullscreen) { exitPseudoFullscreen(); return; }
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if ((document.fullscreenElement || document.webkitFullscreenElement) && exit) {
      Promise.resolve(exit.call(document)).catch(() => {});
    }
  }

  function toggleFullscreen() {
    if (!isFullscreenActive()) {
      enterFullscreen();
    } else if (!isAnyTimerRunning()) {
      leaveFullscreen();
    } else {
      openExitModal('fullscreen');
    }
  }

  // Set only inside the Windows (Tauri) app, where HTML fullscreen fills just the
  // web view and window.close() is ignored, so the native window is driven directly.
  const desktopWindow = window.__TAURI__?.window.getCurrentWindow() ?? null;
  // Set only inside the Android (Turtle APK) WebView wrapper.
  const androidApp = window.TurtleAndroid ?? null;

  function syncFullscreenState() {
    const nativeFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    desktopWindow?.setFullscreen(nativeFs).catch(() => {});
    if (nativeFs) runtime.pseudoFullscreen = false;
    const isFs = nativeFs || runtime.pseudoFullscreen;
    const enteredFs = !runtime.wasFullscreen && isFs;
    const exitedUnexpectedly = runtime.wasFullscreen && !isFs && !runtime.quittingIntentionally && !runtime.exitModalOpen;
    runtime.wasFullscreen = isFs;
    body.classList.toggle('is-fullscreen', isFs);

    if (enteredFs) {
      clearTimeout(hideTimer);
      setFullscreenUiVisible(false);
      showToast('Double-tap outside clock for controls', 2200);
    } else if (!isFs) {
      body.classList.remove('fs-ui-visible');
      if (exitedUnexpectedly && isAnyTimerRunning()) {
        openExitModal('fullscreen');
      } else {
        revealChrome();
      }
    }
  }

  function buildExitSubtext() {
    if (settings.mode === 'pomodoro' && runtime.pomoPhase === 'focus') {
      const minsLeft = Math.ceil(runtime.pomoRemainingMs / 60000);
      return `You still have ${minsLeft}m left in this focus round. Stay locked in?`;
    }
    if (settings.mode === 'countdown' && runtime.cdRemainingMs > 0 && runtime.cdRunning) {
      const minsLeft = Math.ceil(runtime.cdRemainingMs / 60000);
      return `Your countdown still has ${minsLeft}m remaining. Stay on the app?`;
    }
    const todayLabel = formatMins(stats.focusSec);
    if (stats.focusSec >= 60) {
      return `You've focused ${todayLabel} today — keep the momentum going?`;
    }
    return 'Stay locked in a little longer — your focus session is waiting.';
  }

  function openExitModal(reason = 'quit') {
    runtime.exitReason = reason;
    runtime.exitModalOpen = true;
    dom.exitModalSub.textContent = buildExitSubtext();
    dom.leaveFsBtn.classList.toggle('hidden', reason !== 'fullscreen');
    dom.exitModal.classList.remove('hidden');
    dom.continueFocusBtn.focus();
    clearTimeout(hideTimer);
    body.classList.remove('chrome-hidden');
  }

  function closeExitModal() {
    runtime.exitModalOpen = false;
    dom.exitModal.classList.add('hidden');
    if (runtime.exitReason === 'back') {
      try { history.pushState({ flipfocus: true }, ''); } catch {}
    }
    revealChrome();
  }

  function continueFocus() {
    const reason = runtime.exitReason;
    closeExitModal();
    if (reason === 'fullscreen') {
      enterFullscreen();
    }
    showToast('Welcome back — stay focused!');
  }

  function confirmQuit() {
    runtime.quittingIntentionally = true;
    runtime.exitModalOpen = false;
    dom.exitModal.classList.add('hidden');

    // Pause any running timers cleanly
    if (runtime.pomoRunning) {
      runtime.pomoRemainingMs = Math.max(0, runtime.pomoEndAt - Date.now());
      runtime.pomoRunning = false;
    }
    if (runtime.cdRunning) {
      runtime.cdRemainingMs = Math.max(0, runtime.cdEndAt - Date.now());
      runtime.cdRunning = false;
    }
    if (runtime.swRunning) {
      stopStopwatch();
    }
    updatePlayButton();
    audioEngine.stopAmbient();

    if (runtime.wakeLock) {
      runtime.wakeLockWanted = false;
      runtime.wakeLock.release().catch(() => {});
      runtime.wakeLock = null;
    }
    if (screen.orientation?.unlock) {
      try { screen.orientation.unlock(); } catch {}
    }

    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if ((document.fullscreenElement || document.webkitFullscreenElement) && exit) {
      exit.call(document).catch(() => {});
    }
    if (runtime.pseudoFullscreen) {
      exitPseudoFullscreen();
    }

    const todayLabel = formatMins(stats.focusSec);
    dom.quitScreenSub.textContent = stats.focusSec >= 60
      ? `You focused ${todayLabel} today. You can safely close this tab.`
      : 'Great work showing up today. You can safely close this tab.';
    dom.quitScreen.classList.remove('hidden');

    // Attempt to close window (succeeds for PWAs/launched windows; regular tabs show quitScreen)
    if (androidApp) {
      try { androidApp.exitApp(); return; } catch {}
    }
    if (desktopWindow) desktopWindow.destroy().catch(() => {});
    else try { window.close(); } catch {}
  }

  window.__turtleBack = () => {
    if (runtime.exitModalOpen) { continueFocus(); return true; }
    if (!dom.quitScreen.classList.contains('hidden')) return false;
    if (runtime.drawerOpen) { closeDrawer(); return true; }
    if (!dom.presetsPopover.classList.contains('hidden')) { closePresets(); return true; }
    if (runtime.locked) { toggleZenLock(false); return true; }
    openExitModal('back');
    return true;
  };

  function resumeFromQuitScreen() {
    runtime.quittingIntentionally = false;
    dom.quitScreen.classList.add('hidden');
    try { history.pushState({ flipfocus: true }, ''); } catch {}
    audioEngine.applyAmbient();
    revealChrome();
  }

  function renderWakeLockButton(on) {
    dom.wakeLockBtn.classList.toggle('active', on);
    dom.wakeLockBtn.setAttribute('aria-pressed', String(on));
  }

  async function toggleWakeLock() {
    if (androidApp) {
      runtime.wakeLockWanted = !runtime.wakeLockWanted;
      androidApp.setKeepScreenOn(runtime.wakeLockWanted);
      renderWakeLockButton(runtime.wakeLockWanted);
      showToast(runtime.wakeLockWanted ? 'Screen will stay awake while studying' : 'Screen sleep allowed');
      return;
    }
    if (!('wakeLock' in navigator)) {
      showToast('Wake Lock not supported in this browser');
      return;
    }
    if (runtime.wakeLock) {
      runtime.wakeLockWanted = false;
      try { await runtime.wakeLock.release(); } catch {}
      runtime.wakeLock = null;
      dom.wakeLockBtn.classList.remove('active');
      dom.wakeLockBtn.setAttribute('aria-pressed', 'false');
      showToast('Screen sleep allowed');
      return;
    }
    runtime.wakeLockWanted = true;
    await requestWakeLock(true);
  }

  async function requestWakeLock(announce = false) {
    if (androidApp) { renderWakeLockButton(runtime.wakeLockWanted); return; }
    if (!('wakeLock' in navigator) || !runtime.wakeLockWanted || runtime.wakeLock || runtime.wakeLockPending) return;
    runtime.wakeLockPending = true;
    try {
      runtime.wakeLock = await navigator.wakeLock.request('screen');
      dom.wakeLockBtn.classList.add('active');
      dom.wakeLockBtn.setAttribute('aria-pressed', 'true');
      runtime.wakeLock.addEventListener('release', () => {
        runtime.wakeLock = null;
        if (!runtime.wakeLockWanted) {
          dom.wakeLockBtn.classList.remove('active');
          dom.wakeLockBtn.setAttribute('aria-pressed', 'false');
        }
      });
      if (announce) showToast('Screen will stay awake while studying');
    } catch {
      if (announce) showToast('Could not enable screen wake lock');
    } finally {
      runtime.wakeLockPending = false;
    }
  }

  function toggleZenLock(forceState) {
    runtime.locked = typeof forceState === 'boolean' ? forceState : !runtime.locked;
    body.classList.toggle('locked', runtime.locked);
    dom.lockBtn.setAttribute('aria-pressed', String(runtime.locked));
    dom.unlockPill.classList.toggle('hidden', !runtime.locked);
    if (runtime.locked) {
      closeDrawer();
      closePresets();
      showToast('Controls locked for uninterrupted study');
    } else {
      revealChrome();
      showToast('Controls unlocked');
    }
  }

  // Subtle OLED anti-burn-in pixel shift every 90s
  setInterval(() => {
    if (!settings.burnIn) {
      applyBurnInOffset(0, 0);
      return;
    }
    const offsets = [[0, 0], [3, -2], [4, 3], [-2, 4], [-4, 1], [-3, -3], [2, -4]];
    runtime.burnStep = (runtime.burnStep + 1) % offsets.length;
    const [dx, dy] = offsets[runtime.burnStep];
    applyBurnInOffset(dx, dy);
  }, 90000);

  /* ============================================================================
     DRAWER & PRESETS POPOVER
     ============================================================================ */
  function openDrawer(tab) {
    runtime.drawerOpen = true;
    dom.settingsDrawer.classList.add('open');
    dom.drawerBackdrop.classList.add('open');
    dom.settingsDrawer.setAttribute('aria-hidden', 'false');
    closePresets();
    clearTimeout(hideTimer);
    body.classList.remove('chrome-hidden');
    if (tab) switchDrawerTab(tab);
  }

  function closeDrawer() {
    runtime.drawerOpen = false;
    dom.settingsDrawer.classList.remove('open');
    dom.drawerBackdrop.classList.remove('open');
    dom.settingsDrawer.setAttribute('aria-hidden', 'true');
    revealChrome();
  }

  function switchDrawerTab(tab) {
    document.querySelectorAll('.dtab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === tab));
  }

  function togglePresets() {
    const isHidden = dom.presetsPopover.classList.contains('hidden');
    if (!isHidden) {
      closePresets();
      return;
    }
    const content = dom.presetsContent;
    if (settings.mode === 'pomodoro') {
      const fh = Math.floor(settings.focusMin / 60);
      const fm = settings.focusMin % 60;
      content.innerHTML = `
        <div class="preset-list">${
          POMO_PRESETS.map((p, i) => `<button class="preset-btn" data-pomo-idx="${i}">${p.label} · ${p.rounds}r</button>`).join('')
        }</div>
        <div class="custom-focus-row" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--chrome-border);">
          <label>H <input id="popFocusH" type="number" min="0" max="6" value="${fh}" /></label>
          <label>M <input id="popFocusM" type="number" min="0" max="59" value="${fm}" /></label>
          <button id="popFocusSetBtn" class="secondary-btn">Set</button>
        </div>
      `;
      content.onclick = (e) => {
        if (e.target.id === 'popFocusSetBtn') {
          setCustomFocusDuration($('popFocusH').value, $('popFocusM').value);
          closePresets();
          return;
        }
        const b = e.target.closest('[data-pomo-idx]');
        if (!b) return;
        const p = POMO_PRESETS[Number(b.dataset.pomoIdx)];
        settings.focusMin = p.focus;
        settings.shortMin = p.short;
        settings.longMin = p.long;
        settings.rounds = p.rounds;
        saveSettings();
        runtime.pomoPhase = 'focus';
        runtime.pomoRound = 1;
        resetTimer();
        renderModeChrome();
        syncControlsToSettings();
        updateWorldGrowthBar();
        closePresets();
        showToast(`Pomodoro set: ${p.label}`);
      };
    } else if (settings.mode === 'countdown') {
      content.innerHTML = `<div class="preset-list">${
        CD_PRESETS.map((p, i) => `<button class="preset-btn" data-cd-idx="${i}">${p.label}</button>`).join('')
      }</div>`;
      content.onclick = (e) => {
        const b = e.target.closest('[data-cd-idx]');
        if (!b) return;
        const p = CD_PRESETS[Number(b.dataset.cdIdx)];
        settings.cdTotalSec = p.sec;
        saveSettings();
        resetTimer();
        renderModeChrome();
        syncControlsToSettings();
        closePresets();
        showToast(`Timer set: ${p.label}`);
      };
    }
    dom.presetsPopover.classList.remove('hidden');
    clearTimeout(hideTimer);
  }

  function closePresets() {
    dom.presetsPopover.classList.add('hidden');
  }

  function cycleTheme(dir = 1) {
    const allowed = settings.mode === 'pomodoro'
      ? THEMES
      : THEMES.filter((t) => !FOCUS_ONLY_THEMES.has(t.id));
    const idx = Math.max(0, allowed.findIndex((t) => t.id === settings.theme));
    const next = allowed[(idx + dir + allowed.length) % allowed.length];
    applyTheme(next.id, true);
    showToast(next.name);
  }

  function toggleSeconds() {
    settings.showSeconds = !settings.showSeconds;
    saveSettings();
    applyAllSettings();
    syncClockDisplay(true);
    const shortTimer =
      (settings.mode === 'pomodoro' && runtime.pomoRemainingMs < 3600000) ||
      (settings.mode === 'countdown' && settings.cdTotalSec < 3600);
    if (shortTimer) {
      showToast(settings.showSeconds ? 'Seconds enabled (Clock & 1h+ timers)' : 'Seconds hidden (Clock & 1h+ timers)');
    } else {
      showToast(settings.showSeconds ? 'Seconds shown' : 'Seconds hidden');
    }
  }

  function cycleAnimation() {
    const idx = ANIMATIONS.findIndex((a) => a.id === settings.anim);
    const next = ANIMATIONS[(idx + 1) % ANIMATIONS.length];
    settings.anim = next.id;
    root.dataset.anim = next.id;
    dom.currentAnimLabel.textContent = next.name;
    saveSettings();
    syncActiveChips();
    triggerTestFlip();
    showToast(`Animation: ${next.name}`);
  }

  /* ============================================================================
     EVENT LISTENERS
     ============================================================================ */
  function bindEvents() {
    // Mode tabs
    document.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Top bar actions
    dom.wakeLockBtn.addEventListener('click', toggleWakeLock);
    dom.lockBtn.addEventListener('click', () => toggleZenLock());
    dom.unlockPill.addEventListener('click', () => toggleZenLock(false));
    dom.rotateBtn.addEventListener('click', cycleOrientation);
    dom.fullscreenBtn.addEventListener('click', toggleFullscreen);
    dom.settingsBtn.addEventListener('click', () => openDrawer());
    dom.exitBtn.addEventListener('click', () => openExitModal('quit'));
    dom.continueFocusBtn.addEventListener('click', continueFocus);
    dom.confirmQuitBtn.addEventListener('click', confirmQuit);
    dom.leaveFsBtn.addEventListener('click', () => { closeExitModal(); leaveFullscreen(); });
    dom.resumeAppBtn.addEventListener('click', resumeFromQuitScreen);
    dom.closeDrawerBtn.addEventListener('click', closeDrawer);
    dom.drawerBackdrop.addEventListener('click', closeDrawer);

    // Orientation selector inside Settings -> Motion
    const orientGrid = $('orientGrid');
    if (orientGrid) {
      orientGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-orient-id]');
        if (!btn) return;
        applyOrientation(btn.dataset.orientId, true);
      });
    }

    // Focus World theme cards & live growth/sand preview slider inside Settings -> Study
    document.querySelectorAll('[data-world-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const themeId = btn.dataset.worldTheme;
        applyTheme(themeId, true);
        runtime.worldClockStart = Date.now();
        updateWorldGrowthBar();
        showToast(themeId === 'sahara' ? 'Focus World: Sahara Hourglass' : 'Focus World: Living Grove');
      });
    });

    const applyFocusBtn = $('applyFocusBtn');
    if (applyFocusBtn) {
      applyFocusBtn.addEventListener('click', () => {
        setCustomFocusDuration($('focusHoursInput').value, $('focusMinsInput').value);
      });
    }

    const previewFinaleBtn = $('previewFinaleBtn');
    if (previewFinaleBtn) {
      previewFinaleBtn.addEventListener('click', () => {
        if (!FOCUS_ONLY_THEMES.has(settings.theme)) {
          applyTheme('grove', true);
        }
        closeDrawer();
        audioEngine.unlock();
        audioEngine.playChime();
        triggerWorldFinale(settings.theme === 'sahara' ? 'sand' : 'ecosystem');
      });
    }

    dom.finaleBreakBtn.addEventListener('click', () => {
      clearWorldFinale();
      advancePomoPhase(false);
      startPauseTimer();
    });

    dom.finaleDismissBtn.addEventListener('click', dismissFinale);

    const worldSlider = $('worldPreviewSlider');
    const worldVal = $('worldPreviewVal');
    if (worldSlider && worldVal) {
      worldSlider.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        if (v < 0) {
          runtime.worldPreview = -1;
          worldVal.textContent = 'Live';
        } else {
          runtime.worldPreview = v / 100;
          worldVal.textContent = `${v}%`;
        }
        updateWorldGrowthBar();
      });
    }

    // Re-evaluate CSS 90° rotation whenever viewport flips
    window.addEventListener('resize', updateCssRotation);
    window.addEventListener('orientationchange', () => setTimeout(updateCssRotation, 120));

    dom.soundBtn.addEventListener('click', () => {
      audioEngine.unlock();
      settings.masterMuted = !settings.masterMuted;
      saveSettings();
      audioEngine.applyAmbient();
      applyAllSettings();
      showToast(settings.masterMuted ? 'Audio muted' : 'Audio enabled');
    });

    // Dock controls
    dom.playPauseBtn.addEventListener('click', () => startPauseTimer());
    dom.resetBtn.addEventListener('click', resetTimer);
    dom.skipBtn.addEventListener('click', () => advancePomoPhase(true));
    dom.quickSetBtn.addEventListener('click', togglePresets);
    dom.prevThemeBtn.addEventListener('click', () => cycleTheme(-1));
    dom.nextThemeBtn.addEventListener('click', () => cycleTheme(1));
    dom.themeNameBtn.addEventListener('click', () => openDrawer('themes'));
    dom.animCycleBtn.addEventListener('click', cycleAnimation);
    dom.secondsToggleBtn.addEventListener('click', toggleSeconds);
    dom.statsChip.addEventListener('click', () => openDrawer('study'));

    // Drawer tabs
    document.querySelectorAll('.dtab').forEach((tab) => {
      tab.addEventListener('click', () => switchDrawerTab(tab.dataset.tab));
    });

    // Sliders
    $('dimSlider').addEventListener('input', (e) => {
      settings.dim = Number(e.target.value);
      $('dimValue').textContent = `${settings.dim}%`;
      root.style.setProperty('--dim-amount', (settings.dim / 100).toFixed(2));
      saveSettings();
    });

    $('scaleSlider').addEventListener('input', (e) => {
      settings.scale = Number(e.target.value);
      $('scaleValue').textContent = `${settings.scale}%`;
      root.style.setProperty('--card-scale', (settings.scale / 100).toFixed(2));
      saveSettings();
    });

    $('speedSlider').addEventListener('input', (e) => {
      settings.speed = Number(e.target.value);
      $('speedValue').textContent = `${settings.speed}ms`;
      root.style.setProperty('--flip-duration', `${settings.speed}ms`);
      saveSettings();
    });

    $('sfxVolSlider').addEventListener('input', (e) => {
      settings.sfxVol = Number(e.target.value);
      $('sfxVolVal').textContent = `${settings.sfxVol}%`;
      saveSettings();
    });

    $('ambVolSlider').addEventListener('input', (e) => {
      settings.ambVol = Number(e.target.value);
      $('ambVolVal').textContent = `${settings.ambVol}%`;
      saveSettings();
      audioEngine.applyAmbient();
    });

    // Checkboxes
    const bindToggle = (id, key, onChange) => {
      $(id).addEventListener('change', (e) => {
        settings[key] = e.target.checked;
        saveSettings();
        if (onChange) onChange(settings[key]);
        applyAllSettings();
      });
    };
    bindToggle('optShowSeconds', 'showSeconds');
    bindToggle('opt24Hour', 'is24Hour', () => syncClockDisplay(true));
    bindToggle('optShowColons', 'showColons');
    bindToggle('optShowDate', 'showDate');
    bindToggle('optShowHinges', 'showHinges');
    bindToggle('optBurnIn', 'burnIn');
    bindToggle('optStackPortrait', 'stackPortrait');
    bindToggle('optAutoBreak', 'autoBreak');
    bindToggle('optAutoFocus', 'autoFocus');
    bindToggle('optAutoHide', 'autoHide', (on) => {
      if (!on) { clearTimeout(hideTimer); body.classList.remove('chrome-hidden'); }
      else revealChrome();
    });
    bindToggle('optShowIntention', 'showIntention');
    bindToggle('optShowProgress', 'showProgress');
    bindToggle('optTickSound', 'tickSound', (on) => {
      if (on) { settings.masterMuted = false; audioEngine.unlock(); audioEngine.playFlipClack(0.9); }
    });
    bindToggle('optChimeSound', 'chimeSound');

    // Buttons inside drawer
    $('previewFlipBtn').addEventListener('click', () => { audioEngine.unlock(); triggerTestFlip(); });
    $('testChimeBtn').addEventListener('click', () => { audioEngine.unlock(); audioEngine.playChime(true); });

    // Pomodoro steppers
    document.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const keyMap = { focus: ['focusMin', 1, 180], short: ['shortMin', 1, 60], long: ['longMin', 1, 90], rounds: ['rounds', 1, 12] };
        const [prop, min, max] = keyMap[btn.dataset.step];
        const dir = Number(btn.dataset.dir);
        const isCurrentPhase = btn.dataset.step === runtime.pomoPhase;
        const untouched = !runtime.pomoRunning && runtime.pomoRemainingMs === runtime.pomoTotalMs;
        settings[prop] = Math.min(max, Math.max(min, settings[prop] + dir));
        saveSettings();
        syncControlsToSettings();
        // Never throw away a session in progress because a length was changed
        if (isCurrentPhase && untouched) {
          runtime.pomoTotalMs = runtime.pomoRemainingMs = settings[prop] * 60 * 1000;
        } else if (isCurrentPhase) {
          showToast('New length starts next round, or after Reset');
        }
        renderModeChrome();
        syncClockDisplay(true);
      });

      // Press and hold to change quickly
      let holdTimer = null;
      const stopHold = () => clearTimeout(holdTimer);
      const repeat = () => { btn.click(); holdTimer = setTimeout(repeat, 90); };
      btn.addEventListener('pointerdown', () => { stopHold(); holdTimer = setTimeout(repeat, 450); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((evt) => btn.addEventListener(evt, stopHold));
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });

    // Custom countdown apply
    $('applyCdBtn').addEventListener('click', () => {
      const h = Math.max(0, Math.min(23, Number($('cdHours').value) || 0));
      const m = Math.max(0, Math.min(59, Number($('cdMins').value) || 0));
      const s = Math.max(0, Math.min(59, Number($('cdSecs').value) || 0));
      const total = Math.max(10, h * 3600 + m * 60 + s);
      settings.cdTotalSec = total;
      saveSettings();
      setMode('countdown');
      resetTimer();
      showToast(`Countdown set to ${pad2(total / 3600)}:${pad2((total % 3600) / 60)}:${pad2(total % 60)}`);
    });

    let resetArmedUntil = 0;
    $('resetStatsBtn').addEventListener('click', () => {
      if (Date.now() > resetArmedUntil) {
        resetArmedUntil = Date.now() + 4000;
        showToast("Tap again to clear today's stats", 4000);
        return;
      }
      resetArmedUntil = 0;
      stats.focusSec = 0;
      stats.sessions = 0;
      saveStats();
      renderStats();
      showToast("Today's stats cleared");
    });

    // Focus intention inline editing
    dom.intentionBtn.addEventListener('click', () => {
      if (runtime.locked) return;
      dom.intentionBtn.classList.add('hidden');
      dom.intentionInput.value = settings.intention;
      dom.intentionInput.classList.remove('hidden');
      dom.intentionInput.focus();
      clearTimeout(hideTimer);
    });

    const finishIntention = () => {
      settings.intention = dom.intentionInput.value.trim();
      saveSettings();
      dom.intentionInput.classList.add('hidden');
      if (settings.showIntention) dom.intentionBtn.classList.remove('hidden');
      dom.intentionText.textContent = settings.intention || 'Tap to set study focus…';
      revealChrome();
    };
    dom.intentionInput.addEventListener('blur', finishIntention);
    dom.intentionInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); dom.intentionInput.blur(); }
      if (e.key === 'Escape') { dom.intentionInput.value = settings.intention; dom.intentionInput.blur(); }
    });

    // Double-click / double-tap handler:
    // - Outside fullscreen: double-tap outside controls enters fullscreen.
    // - Inside fullscreen:
    //     * When bars are HIDDEN: double-tap anywhere OUTSIDE the clock shows them.
    //     * When bars are VISIBLE: double-tap anywhere (outside buttons/drawers/modals) hides them.
    let lastTap = 0;
    let lastTouchTime = 0;
    const handleDoubleTap = (target) => {
      if (runtime.locked || runtime.drawerOpen || runtime.exitModalOpen) return;
      if (target.closest('button, input, .settings-drawer, .popover, .modal-backdrop, .ui-chrome')) return;

      const inFs = body.classList.contains('is-fullscreen');
      if (inFs) {
        const uiVisible = body.classList.contains('fs-ui-visible');
        if (!uiVisible) {
          // Only reveal when double-tapped OUTSIDE the clock itself
          if (target.closest('#flipClock')) return;
          setFullscreenUiVisible(true);
        } else {
          // Hide again when double-tapped anywhere (including on the clock)
          setFullscreenUiVisible(false);
        }
      } else {
        if (target.closest('#flipClock')) return;
        toggleFullscreen();
      }
    };

    document.addEventListener('dblclick', (e) => {
      if (Date.now() - lastTouchTime < 600) return;
      handleDoubleTap(e.target);
    });
    document.addEventListener('touchend', (e) => {
      const now = Date.now();
      lastTouchTime = now;
      if (e.target.closest('button, input, .settings-drawer, .popover, .modal-backdrop, .ui-chrome')) {
        lastTap = 0;
        return;
      }
      if (now - lastTap < 330) {
        lastTap = 0;
        handleDoubleTap(e.target);
      } else {
        lastTap = now;
      }
    }, { passive: true });

    // Close popover when clicking outside, or poke Study Buddy!
    document.addEventListener('pointerdown', (e) => {
      if (!dom.presetsPopover.classList.contains('hidden') && !e.target.closest('#presetsPopover, #quickSetBtn')) {
        closePresets();
      }
      if (!e.target.closest('button, input, .settings-drawer, .popover, .modal-backdrop, .ui-chrome')) {
        fxEngine.pokeBuddy(e.clientX, e.clientY);
      }
    });

    // A tap that lands where a hidden button is should only bring the controls back
    let tapStartedHidden = false;
    window.addEventListener('pointerdown', () => { tapStartedHidden = body.classList.contains('chrome-hidden'); }, true);
    window.addEventListener('click', (e) => {
      if (tapStartedHidden && e.detail > 0 && e.target.closest('.ui-chrome')) {
        e.preventDefault();
        e.stopPropagation();
      }
      tapStartedHidden = false;
    }, true);

    // Browsers block sound until the first interaction, so a saved soundscape starts then
    let ambientStarted = false;

    // Reveal chrome on movement/tap (and show cursor temporarily when moved in fullscreen)
    let fsCursorTimer = null;
    window.addEventListener('pointermove', () => {
      if (body.classList.contains('is-fullscreen')) {
        body.classList.add('fs-cursor-active');
        clearTimeout(fsCursorTimer);
        fsCursorTimer = setTimeout(() => {
          body.classList.remove('fs-cursor-active');
        }, 2200);
      }
      if (!runtime.locked) revealChrome();
    }, { passive: true });

    ['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, () => {
        if (!runtime.locked) revealChrome();
        if (!ambientStarted) {
          ambientStarted = true;
          audioEngine.applyAmbient();
        }
        // Auto-retry wake lock on first user gesture for mobile/desktop browsers that require it
        if (runtime.wakeLockWanted && !runtime.wakeLock) {
          requestWakeLock(false);
        }
      }, { passive: true });
    });

    // Re-acquire Wake Lock & resync time after returning to tab/phone unlock
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        requestWakeLock(false);
        syncClockDisplay(true);
        tick();
      } else {
        saveTimers();
      }
    });
    window.addEventListener('pagehide', saveTimers);

    document.addEventListener('fullscreenchange', syncFullscreenState);
    document.addEventListener('webkitfullscreenchange', syncFullscreenState);

    // Guard browser back button so leaving shows the Break Focus modal
    try { history.pushState({ flipfocus: true }, ''); } catch {}
    window.addEventListener('popstate', () => {
      if (runtime.quittingIntentionally || runtime.exitModalOpen) return;
      if (runtime.drawerOpen || runtime.locked || !dom.presetsPopover.classList.contains('hidden')) {
        window.__turtleBack();
        try { history.pushState({ flipfocus: true }, ''); } catch {}
        return;
      }
      openExitModal('back');
    });

    // Guard accidental tab close / refresh during active timer or fullscreen
    window.addEventListener('beforeunload', (e) => {
      const activeTimer = runtime.pomoRunning || runtime.cdRunning || runtime.swRunning;
      const inFs = isFullscreenActive();
      if (!runtime.quittingIntentionally && (activeTimer || inFs)) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // PC Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; // leave browser and system shortcuts alone
      if (!dom.quitScreen.classList.contains('hidden') || e.target === dom.intentionInput) return;
      if (e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
      if (e.repeat && !e.key.startsWith('Arrow')) return;
      if (e.key === 'Escape') {
        if (runtime.exitModalOpen) continueFocus();
        else if (runtime.drawerOpen) closeDrawer();
        else if (!dom.presetsPopover.classList.contains('hidden')) closePresets();
        else if (runtime.locked) toggleZenLock(false);
        else if (runtime.pseudoFullscreen) toggleFullscreen();
        return;
      }
      if (runtime.exitModalOpen) return;
      // Inside a panel, keys belong to the panel's own buttons (S still closes Settings)
      if (runtime.drawerOpen && e.key.toLowerCase() !== 's') return;
      if (e.target.closest?.('#presetsPopover')) return;
      if (e.key.toLowerCase() === 'l') { toggleZenLock(); return; }
      if (runtime.locked) return;

      switch (e.key) {
        case ' ':
          if (settings.mode !== 'clock') { e.preventDefault(); startPauseTimer(); }
          break;
        case 'r':
        case 'R':
          if (settings.mode !== 'clock') resetTimer();
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'o':
        case 'O':
          cycleOrientation();
          break;
        case 'q':
        case 'Q':
          openExitModal('quit');
          break;
        case 's':
        case 'S':
          runtime.drawerOpen ? closeDrawer() : openDrawer();
          break;
        case 'm':
        case 'M':
          dom.soundBtn.click();
          break;
        case 'a':
        case 'A':
          cycleAnimation();
          break;
        case 'c':
        case 'C':
          toggleSeconds();
          break;
        case 'ArrowRight':
        case 't':
        case 'T':
          cycleTheme(1);
          break;
        case 'ArrowLeft':
          cycleTheme(-1);
          break;
        case '1': setMode('clock'); break;
        case '2': setMode('pomodoro'); break;
        case '3': setMode('countdown'); break;
        case '4': setMode('stopwatch'); break;
      }
    });
  }

  /* ============================================================================
     MAIN TICK LOOP & BOOTSTRAP
     ============================================================================ */
  // Wake only when something on screen can change: the next wall-clock second,
  // or the next second of a running timer (which is offset from the wall clock).
  let tickTimer = null;

  function msUntilNextTick() {
    const now = Date.now();
    let wait = 1000 - (now % 1000);
    let timerWait = 0;
    if (settings.mode === 'pomodoro' && runtime.pomoRunning) {
      timerWait = (runtime.pomoEndAt - now) % 1000;
    } else if (settings.mode === 'countdown' && runtime.cdRunning) {
      timerWait = (runtime.cdEndAt - now) % 1000;
    } else if (settings.mode === 'stopwatch' && runtime.swRunning) {
      timerWait = 1000 - ((now - runtime.swStartedAt) % 1000);
    }
    if (timerWait > 0) wait = Math.min(wait, timerWait);
    return wait + 5; // land just after the boundary
  }

  function scheduleTick() {
    clearTimeout(tickTimer);
    tickTimer = setTimeout(tick, msUntilNextTick());
  }

  function tick() {
    const sec = new Date().getSeconds();
    if (sec !== runtime.lastSecond) {
      runtime.lastSecond = sec;
      if (settings.showColons) {
        dom.flipClock.classList.add('pulse-colons');
        dom.flipClock.querySelectorAll('.sep-dot').forEach((d) => d.classList.toggle('dim', sec % 2 === 1));
      }
    }
    if (stats.date !== todayKey()) {
      stats = loadStats();
      renderStats();
    }
    finishBackgroundTimers();
    syncClockDisplay(false);
    updateWorldGrowthBar();
    scheduleTick();
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    restoreTimers();
    buildDrawerContent();
    applyAllSettings();
    bindEvents();
    syncClockDisplay(true);
    scheduleTick();
    revealChrome();
    registerServiceWorker();
    // Keep screen awake automatically while clock is open (toggleable via Wake Lock icon)
    runtime.wakeLockWanted = true;
    requestWakeLock(false);
  }

  init();
})();
