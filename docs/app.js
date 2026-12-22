(() => {
  // 1. Light / Dark Theme Toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('ios-kb-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.setAttribute('data-theme', 'dark');
  }
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('ios-kb-theme', next);
  });

  // 2. Synthesized Apple 3-Tone Key Click Audio (Web Audio API)
  let audioCtx = null;
  let soundEnabled = true;

  function playTone(kind) {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      filter.type = 'bandpass';
      if (kind === 'del') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.038);
        filter.frequency.value = 620;
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      } else if (kind === 'mod') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.032);
        filter.frequency.value = 920;
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(530, now);
        osc.frequency.exponentialRampToValueAtTime(188, now + 0.025);
        filter.frequency.value = 1480;
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      }
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch (_) {}
  }

  // Interactive Floating Hero Keycaps & Gesture Strip
  document.querySelectorAll('.float-key, .gesture-chip').forEach((el) => {
    el.addEventListener('click', () => {
      playTone(el.dataset.tone || 'letter');
      el.classList.add('depressed');
      setTimeout(() => el.classList.remove('depressed'), 140);
    });
  });

  // 3. Acoustic 3-Tone Keycap Lab
  document.querySelectorAll('.lab-key-card').forEach((card) => {
    card.addEventListener('click', () => {
      const tone = card.dataset.labTone || 'letter';
      const prevSound = soundEnabled;
      soundEnabled = true;
      playTone(tone);
      soundEnabled = prevSound;
      card.classList.remove('ringing');
      void card.offsetWidth;
      card.classList.add('ringing');
      clearTimeout(card._ringTimer);
      card._ringTimer = setTimeout(() => card.classList.remove('ringing'), 460);
    });
  });

  // 4. Interactive Liquid Glass Switches
  const miniKb = document.getElementById('miniKb');
  const swLgStyle = document.getElementById('swLgStyle');
  const swSound = document.getElementById('swSound');
  const swDarkKb = document.getElementById('swDarkKb');

  function pulseSwitch(btn) {
    btn.classList.add('glass-active');
    clearTimeout(btn._pulseTimer);
    btn._pulseTimer = setTimeout(() => btn.classList.remove('glass-active'), 320);
  }

  function bindSwitch(rowSelector, btn, onChange) {
    if (!btn) return;
    const row = btn.closest(rowSelector);
    const toggle = () => {
      const next = !btn.classList.contains('on');
      btn.classList.toggle('on', next);
      btn.setAttribute('aria-checked', String(next));
      pulseSwitch(btn);
      playTone('mod');
      onChange(next);
    };
    btn.addEventListener('pointerdown', () => btn.classList.add('glass-active'));
    btn.addEventListener('pointerup', () => setTimeout(() => btn.classList.remove('glass-active'), 240));
    btn.addEventListener('pointerleave', () => btn.classList.remove('glass-active'));
    row?.addEventListener('click', (e) => {
      e.preventDefault();
      toggle();
    });
  }

  bindSwitch('.demo-setting-row', swLgStyle, (on) => miniKb?.classList.toggle('is-lg', on));
  bindSwitch('.demo-setting-row', swSound, (on) => { soundEnabled = on; });
  bindSwitch('.demo-setting-row', swDarkKb, (on) => miniKb?.classList.toggle('kb-dark', on));

  // 5. Interactive Multi-Layout iOS 26 Keyboard + Physical Keyboard Sync + Trackpad Cursor
  const demoOutput = document.getElementById('demoOutput');
  const demoClear = document.getElementById('demoClear');
  const miniCands = document.getElementById('miniCands');
  const paneQwerty = document.getElementById('paneQwerty');
  const paneT9 = document.getElementById('paneT9');
  const paneEmoji = document.getElementById('paneEmoji');
  const spaceMark = document.getElementById('spaceMark');
  const chinModePill = document.getElementById('chinModePill');
  const chinGlobe = document.getElementById('chinGlobe');
  const trackpadBanner = document.getElementById('trackpadBanner');
  const layoutSegBtns = document.querySelectorAll('.seg-btn');

  let layoutMode = 'pinyin26'; // 'pinyin26' | 'pinyin9' | 'english'
  let emojiOpen = false;
  let chars = Array.from('苹果液态玻璃键盘，打字超丝滑！');
  let cursor = chars.length;
  let composing = '';
  let t9Digits = '';

  const MINI_DICT = {
    ni: ['你', '拟', '尼'],
    nihao: ['你好', '你好呀'],
    pingguo: ['苹果', '苹果键盘', '苹果手机'],
    shurufa: ['输入法', '输入方式'],
    yetai: ['液态', '液态玻璃'],
    yetaiboli: ['液态玻璃', '液态玻璃质感'],
    jianpan: ['键盘', '键盘手感'],
    anzhuo: ['安卓', '安卓手机'],
    jintian: ['今天', '今天天气'],
    haoyong: ['好用', '好用的'],
    sihua: ['丝滑', '丝滑顺手'],
    kafei: ['咖啡', '喝杯咖啡'],
    ganxie: ['感谢', '感谢支持'],
    xihuan: ['喜欢', '喜欢这个'],
    feichang: ['非常', '非常好用'],
    shijie: ['世界', '你好世界'],
    beiwanglu: ['备忘录'],
    wudi: ['无敌', '无敌丝滑'],
    zhenxiang: ['真香'],
    bang: ['棒', '真棒'],
    wo: ['我', '我们'],
    zhe: ['这', '这个'],
    na: ['那', '那个'],
    hao: ['好', '好看', '好用'],
    ios: ['iOS', 'iOS 26', 'iOS 键盘'],
  };

  const T9_DICT = {
    '6': ['你', '那', '哦'],
    '64': ['你', '呢', '拟'],
    '644': ['你好', '你好呀'],
    '64426': ['你好', '你好呀'],
    '74': ['苹', '拼', '起'],
    '746': ['苹果', '拼音'],
    '7464486': ['苹果', '苹果键盘'],
    '93': ['液', '也', '在'],
    '93824': ['液态', '液态玻璃'],
    '54': ['键', '今', '就'],
    '5426726': ['键盘'],
    '42': ['好', '哈', '还'],
    '426': ['好用', '好看'],
  };

  const EN_DICT = ['Hello', 'iPhone', 'Liquid', 'Glass', 'Keyboard', 'Android', 'Awesome', 'Smooth', "I'm", 'The'];
  const DEFAULT_CN = ['我', '你', '苹果', '液态玻璃', '丝滑', '真香', '好用'];

  function updateKeyLabels() {
    paneQwerty?.querySelectorAll('.k[data-k]').forEach((b) => {
      const ch = b.dataset.k;
      b.textContent = layoutMode === 'english' ? ch.toLowerCase() : ch;
    });
    if (spaceMark) spaceMark.textContent = layoutMode === 'english' ? 'EN' : '拼';
    if (chinModePill) {
      chinModePill.textContent =
        layoutMode === 'pinyin26' ? '简体拼音 - 全键盘' :
        layoutMode === 'pinyin9' ? '简体拼音 - 九宫格' : 'English (US)';
    }
    layoutSegBtns.forEach((b) => b.classList.toggle('active', b.dataset.layout === layoutMode));
    if (paneQwerty) paneQwerty.hidden = emojiOpen || layoutMode === 'pinyin9';
    if (paneT9) paneT9.hidden = emojiOpen || layoutMode !== 'pinyin9';
    if (paneEmoji) paneEmoji.hidden = !emojiOpen;
  }

  function switchLayout(next) {
    commitComposing();
    layoutMode = next;
    emojiOpen = false;
    miniKb?.setAttribute('data-mode', next);
    updateKeyLabels();
    renderOutput();
  }

  layoutSegBtns.forEach((b) => {
    b.addEventListener('click', () => {
      playTone('mod');
      switchLayout(b.dataset.layout);
    });
  });

  chinGlobe?.addEventListener('click', () => {
    playTone('mod');
    const order = ['pinyin26', 'pinyin9', 'english'];
    switchLayout(order[(order.indexOf(layoutMode) + 1) % order.length]);
  });

  function insertAtCursor(str) {
    const arr = Array.from(str);
    chars.splice(cursor, 0, ...arr);
    cursor += arr.length;
  }

  function deleteBeforeCursor() {
    if (cursor > 0) {
      chars.splice(cursor - 1, 1);
      cursor -= 1;
    }
  }

  function getCurrentCandidates() {
    if (layoutMode === 'english') {
      if (!composing) return ['I', 'The', "I'm"];
      const low = composing.toLowerCase();
      const hits = EN_DICT.filter((w) => w.toLowerCase().startsWith(low));
      return [composing, ...(hits.length ? hits : ['Liquid', 'Glass'])].slice(0, 3);
    }
    if (layoutMode === 'pinyin9') {
      if (!t9Digits) return DEFAULT_CN;
      if (T9_DICT[t9Digits]) return [...T9_DICT[t9Digits], t9Digits];
      const hits = Object.entries(T9_DICT)
        .filter(([k]) => k.startsWith(t9Digits))
        .flatMap(([, v]) => v);
      return hits.length ? [...new Set(hits), t9Digits] : ['你好', '苹果', '液态玻璃', t9Digits];
    }
    if (!composing) return DEFAULT_CN;
    const low = composing.toLowerCase();
    if (MINI_DICT[low]) return [...MINI_DICT[low], low];
    const hits = Object.entries(MINI_DICT)
      .filter(([k]) => k.startsWith(low))
      .flatMap(([, v]) => v);
    return hits.length ? [...new Set(hits), low] : [low, '苹果', '液态玻璃'];
  }

  function commitComposing() {
    if (layoutMode === 'pinyin9' && t9Digits) {
      const cands = getCurrentCandidates();
      insertAtCursor(cands[0] || t9Digits);
      t9Digits = '';
    } else if (composing) {
      const cands = getCurrentCandidates();
      insertAtCursor(cands[0] || composing);
      composing = '';
    }
  }

  function renderOutput() {
    if (!demoOutput) return;
    const activeComp = layoutMode === 'pinyin9' ? t9Digits : composing;
    if (!chars.length && !activeComp) {
      demoOutput.innerHTML = '<span class="pg-placeholder">点下方键帽或直接敲电脑键盘试打（如输入 pingguo / nihao）…</span>';
    } else {
      demoOutput.innerHTML = '';
      const before = chars.slice(0, cursor).join('');
      const after = chars.slice(cursor).join('');
      if (before) demoOutput.appendChild(document.createTextNode(before));
      if (activeComp) {
        const span = document.createElement('span');
        span.style.textDecoration = 'underline';
        span.style.color = 'var(--blue)';
        span.textContent = activeComp;
        demoOutput.appendChild(span);
      }
      const caret = document.createElement('span');
      caret.className = 'pg-caret';
      demoOutput.appendChild(caret);
      if (after) demoOutput.appendChild(document.createTextNode(after));
    }

    if (!miniCands) return;
    const list = getCurrentCandidates();
    miniCands.classList.toggle('en-bar', layoutMode === 'english');
    miniCands.innerHTML = list
      .slice(0, 7)
      .map((w) => `<button type="button" data-word="${w}">${w}</button>`)
      .join('');
  }

  miniCands?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-word]');
    if (!btn) return;
    playTone('letter');
    insertAtCursor(btn.dataset.word + (layoutMode === 'english' ? ' ' : ''));
    composing = '';
    t9Digits = '';
    renderOutput();
  });

  demoClear?.addEventListener('click', () => {
    playTone('del');
    chars = [];
    cursor = 0;
    composing = '';
    t9Digits = '';
    renderOutput();
  });

  function showLens(keyBtn, label) {
    if (!keyBtn || !label) return;
    const old = keyBtn.querySelector('.k-lens');
    if (old) old.remove();
    const lens = document.createElement('span');
    lens.className = 'k-lens';
    lens.textContent = label;
    keyBtn.appendChild(lens);
    setTimeout(() => lens.remove(), 175);
  }

  function triggerVirtualKey(btn) {
    const k = btn.dataset.k;
    const t9 = btn.dataset.t9;
    const punc = btn.dataset.punc;
    const act = btn.dataset.act;
    if (k) {
      composing += layoutMode === 'english' ? k.toLowerCase() : k.toLowerCase();
    } else if (t9) {
      if (t9 === '1') t9Digits += "'";
      else t9Digits += t9;
    } else if (punc) {
      commitComposing();
      insertAtCursor(punc);
    } else if (act === 'del') {
      if (layoutMode === 'pinyin9' && t9Digits) t9Digits = t9Digits.slice(0, -1);
      else if (composing) composing = composing.slice(0, -1);
      else deleteBeforeCursor();
    } else if (act === 'space') {
      if ((layoutMode === 'pinyin9' && t9Digits) || composing) {
        commitComposing();
        if (layoutMode === 'english') insertAtCursor(' ');
      } else {
        insertAtCursor(' ');
      }
    } else if (act === 'emoji') {
      emojiOpen = !emojiOpen;
      updateKeyLabels();
    } else if (act === 'closeEmoji') {
      emojiOpen = false;
      updateKeyLabels();
    } else if (act === 'ret') {
      if ((layoutMode === 'pinyin9' && t9Digits) || composing) {
        insertAtCursor(layoutMode === 'pinyin9' ? t9Digits : composing);
        composing = '';
        t9Digits = '';
      } else {
        insertAtCursor(' ');
      }
    } else if (act === 'sym') {
      commitComposing();
      insertAtCursor('2026');
    }
    renderOutput();
  }

  // Spacebar Long-Press Trackpad Cursor Controller
  let trackpadTimer = null;
  let trackpadActive = false;
  let trackpadStartX = 0;
  let trackpadStartCursor = 0;

  function startTrackpadHold(e) {
    clearTimeout(trackpadTimer);
    trackpadActive = false;
    trackpadStartX = e.clientX;
    trackpadStartCursor = cursor;
    trackpadTimer = setTimeout(() => {
      trackpadActive = true;
      miniKb?.classList.add('trackpad-on');
      if (trackpadBanner) trackpadBanner.hidden = false;
      playTone('mod');
    }, 310);
  }

  function moveTrackpad(e) {
    if (!trackpadActive) return;
    const dx = e.clientX - trackpadStartX;
    const step = Math.round(dx / 18);
    const nextCursor = Math.max(0, Math.min(chars.length, trackpadStartCursor + step));
    if (nextCursor !== cursor) {
      cursor = nextCursor;
      playTone('letter');
      renderOutput();
    }
  }

  function endTrackpad() {
    clearTimeout(trackpadTimer);
    if (trackpadActive) {
      trackpadActive = false;
      miniKb?.classList.remove('trackpad-on');
      if (trackpadBanner) trackpadBanner.hidden = true;
      return true;
    }
    return false;
  }

  document.addEventListener('pointermove', moveTrackpad);
  document.addEventListener('pointerup', () => endTrackpad());

  miniKb?.querySelectorAll('.k').forEach((btn) => {
    const isSpace = btn.dataset.act === 'space';
    btn.addEventListener('pointerdown', (e) => {
      btn.classList.add('pressed');
      if (isSpace) startTrackpadHold(e);
      if (btn.dataset.k) {
        playTone('letter');
        showLens(btn, layoutMode === 'english' ? btn.dataset.k.toLowerCase() : btn.dataset.k);
      } else if (btn.dataset.t9 || btn.dataset.punc) {
        playTone('letter');
      } else if (btn.dataset.act === 'del') {
        playTone('del');
      } else {
        playTone('mod');
      }
    });
    const release = () => btn.classList.remove('pressed');
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('click', () => {
      if (isSpace && trackpadActive) return;
      if (isSpace) {
        const wasTp = endTrackpad();
        if (wasTp) return;
      }
      triggerVirtualKey(btn);
    });
  });

  document.getElementById('emojiGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-emo]');
    if (!btn) return;
    playTone('letter');
    commitComposing();
    insertAtCursor(btn.dataset.emo);
    renderOutput();
  });

  // Real Physical Computer Keyboard Sync!
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (!document.getElementById('lightbox')?.hidden) return;

    const kUpper = e.key.toUpperCase();
    let btn = null;
    if (/^[A-Z]$/.test(kUpper) && !emojiOpen && layoutMode !== 'pinyin9') {
      btn = paneQwerty?.querySelector(`.k[data-k="${kUpper}"]`);
      if (btn) {
        e.preventDefault();
        playTone('letter');
        btn.classList.add('pressed');
        showLens(btn, layoutMode === 'english' ? kUpper.toLowerCase() : kUpper);
        setTimeout(() => btn.classList.remove('pressed'), 130);
        triggerVirtualKey(btn);
      }
    } else if (e.key === 'Backspace') {
      btn = miniKb?.querySelector('.k-del');
      if (btn) {
        e.preventDefault();
        playTone('del');
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 130);
        triggerVirtualKey(btn);
      }
    } else if (e.key === ' ' && (composing || t9Digits || document.activeElement === demoOutput)) {
      btn = document.getElementById('spaceKey');
      if (btn) {
        e.preventDefault();
        playTone('mod');
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 130);
        triggerVirtualKey(btn);
      }
    } else if (e.key === 'Enter' && (composing || t9Digits || document.activeElement === demoOutput)) {
      btn = miniKb?.querySelector('.k-ret');
      if (btn) {
        e.preventDefault();
        playTone('mod');
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 130);
        triggerVirtualKey(btn);
      }
    }
  });

  updateKeyLabels();
  renderOutput();

  // 6. Before / After Style Comparison Slider
  const compareRange = document.getElementById('compareRange');
  const compareOverlay = document.getElementById('compareOverlay');
  const compareDivider = document.getElementById('compareDivider');
  function updateCompare(val) {
    if (!compareOverlay || !compareDivider) return;
    const pct = Number(val);
    compareOverlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
  }
  compareRange?.addEventListener('input', (e) => updateCompare(e.target.value));
  updateCompare(compareRange?.value || 56);

  // 7. Gallery Filter + Fullscreen Lightbox
  const filterTabs = document.querySelectorAll('.filter-tab');
  const shotCards = Array.from(document.querySelectorAll('.shot-card'));
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const f = tab.dataset.filter;
      shotCards.forEach((card) => {
        card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  let visibleCards = shotCards;
  let lbIndex = 0;

  function openLb(index) {
    visibleCards = shotCards.filter((c) => !c.classList.contains('hidden'));
    lbIndex = ((index % visibleCards.length) + visibleCards.length) % visibleCards.length;
    const card = visibleCards[lbIndex];
    const img = card.querySelector('img');
    const title = card.querySelector('strong')?.textContent || '';
    const sub = card.querySelector('span')?.textContent || '';
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = sub ? `${title} — ${sub}` : title;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  shotCards.forEach((card) => {
    card.addEventListener('click', () => {
      const vis = shotCards.filter((c) => !c.classList.contains('hidden'));
      openLb(vis.indexOf(card));
    });
  });

  document.getElementById('lbClose')?.addEventListener('click', closeLb);
  document.getElementById('lbPrev')?.addEventListener('click', () => openLb(lbIndex - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => openLb(lbIndex + 1));
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (lightbox?.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
    if (e.key === 'ArrowRight') openLb(lbIndex + 1);
  });

  // 8. High-Speed Domestic Mirror Dropdown & Auto-Speed Probe (matching Atlas Maps)
  const mirrorDropdown = document.getElementById('mirror-dropdown');
  const mirrorToggle = document.getElementById('mirror-toggle');
  if (mirrorDropdown && mirrorToggle) {
    mirrorToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = mirrorDropdown.classList.toggle('open');
      mirrorToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!mirrorDropdown.contains(e.target)) {
        mirrorDropdown.classList.remove('open');
        mirrorToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const mirrorItems = Array.from(document.querySelectorAll('.mirror-item'));
  const mirrorChips = Array.from(document.querySelectorAll('.dl-mirror-chip'));
  const primaryLinks = document.querySelectorAll('.js-dl-primary');
  const mirrorStatusSpan = document.querySelector('#mirror-status span');
  const mirrorBtnLabel = document.getElementById('mirror-btn-label');
  const dlMirrorNote = document.getElementById('dl-mirror-note');

  const MIRROR_PROBES = [
    { idx: 0, name: '高速线路 1', ping: 'https://gh-proxy.org/' },
    { idx: 1, name: '高速线路 2', ping: 'https://gh-proxy.com/' },
    { idx: 2, name: '高速线路 3', ping: 'https://gh.ddlc.top/' },
    { idx: 3, name: '高速线路 4', ping: 'https://git.yylx.win/' },
    { idx: 4, name: '高速线路 5', ping: 'https://hk.gh-proxy.org/' },
  ];

  function pickMirror(idx, statusMsg, shortName) {
    const item = mirrorItems[idx];
    if (!item) return;
    mirrorItems.forEach((l) => l.classList.remove('active'));
    item.classList.add('active');
    mirrorChips.forEach((c) => c.classList.toggle('active', Number(c.dataset.mirrorChip) === idx));
    const url = item.getAttribute('href');
    if (url) primaryLinks.forEach((a) => a.setAttribute('href', url));
    if (mirrorStatusSpan && statusMsg) mirrorStatusSpan.textContent = statusMsg;
    if (mirrorBtnLabel && shortName) mirrorBtnLabel.textContent = shortName;
    if (dlMirrorNote && shortName) dlMirrorNote.textContent = `当前主链：${shortName}`;
  }

  mirrorItems.forEach((item) => {
    item.addEventListener('click', () => {
      const idx = Number(item.dataset.mirror);
      const label = item.querySelector('span')?.textContent || '高速线路';
      const ms = item.querySelector('.ms-val')?.textContent || '';
      const suffix = ms && ms !== '测速中' ? ` (${ms})` : '';
      pickMirror(idx, `已切换节点：${label}${suffix} · 44.2 MB · 零广告免登录`, label);
      mirrorDropdown?.classList.remove('open');
      mirrorToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  mirrorChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const idx = Number(chip.dataset.mirrorChip);
      const label = chip.querySelector('span')?.textContent || '高速线路';
      const ms = chip.querySelector('.ms-val')?.textContent || '';
      const suffix = ms && ms !== '测速中' ? ` (${ms})` : '';
      pickMirror(idx, `已切换节点：${label}${suffix} · 44.2 MB · 零广告免登录`, label);
    });
  });

  let pickedFastest = false;
  MIRROR_PROBES.forEach((m) => {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const tm = setTimeout(() => ctrl.abort(), 3200);
    fetch(m.ping, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(() => {
        clearTimeout(tm);
        const ms = Math.max(12, Math.round(performance.now() - t0));
        const itemMs = mirrorItems[m.idx]?.querySelector('.ms-val');
        const chipMs = mirrorChips[m.idx]?.querySelector('.ms-val');
        if (itemMs) itemMs.textContent = `${ms}ms`;
        if (chipMs) chipMs.textContent = `${ms}ms`;
        if (!pickedFastest) {
          pickedFastest = true;
          pickMirror(m.idx, `已优选最快国内节点：${m.name} (${ms}ms) · 44.2 MB · 零广告免登录`, m.name);
        }
      })
      .catch(() => {
        clearTimeout(tm);
        const itemMs = mirrorItems[m.idx]?.querySelector('.ms-val');
        const chipMs = mirrorChips[m.idx]?.querySelector('.ms-val');
        if (itemMs && itemMs.textContent === '测速中') itemMs.textContent = '超时';
        if (chipMs && chipMs.textContent === '测速中') chipMs.textContent = '超时';
      });
  });

  // 9. Coffee Pay Switcher (WeChat / Alipay)
  const payTabs = document.querySelectorAll('.pay-tab');
  const qrStage = document.getElementById('qrStage');
  const qrImg = document.getElementById('qrImg');
  const qrTip = document.getElementById('qrTip');
  const qrDownload = document.getElementById('qrDownload');

  payTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.pay;
      payTabs.forEach((t) => t.classList.toggle('active', t === tab));
      qrStage.className = `qr-stage ${mode}`;
      qrDownload.className = `btn-save-qr ${mode}`;
      if (mode === 'wechat') {
        qrImg.src = 'images/qr-wechat.png';
        qrImg.alt = '微信赞赏收款码';
        qrTip.textContent = '打开微信扫一扫 · 感谢请喝咖啡';
        qrDownload.href = 'images/qr-wechat.png';
        qrDownload.download = 'iOS-Keyboard-WeChat-Coffee.png';
        qrDownload.textContent = '保存微信收款码图片';
      } else {
        qrImg.src = 'images/qr-alipay.png';
        qrImg.alt = '支付宝赞赏收款码';
        qrTip.textContent = '打开支付宝扫一扫 · 感谢请喝咖啡';
        qrDownload.href = 'images/qr-alipay.png';
        qrDownload.download = 'iOS-Keyboard-Alipay-Coffee.png';
        qrDownload.textContent = '保存支付宝收款码图片';
      }
    });
  });
})();
