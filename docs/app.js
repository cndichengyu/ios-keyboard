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
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.036);
        filter.frequency.value = 620;
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
      } else if (kind === 'mod') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.03);
        filter.frequency.value = 920;
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.024);
        filter.frequency.value = 1480;
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      }
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (_) {}
  }

  // 3. Interactive Liquid Glass Switches
  const miniKb = document.getElementById('miniKb');
  const swLgStyle = document.getElementById('swLgStyle');
  const swSound = document.getElementById('swSound');
  const swDarkKb = document.getElementById('swDarkKb');

  function pulseSwitch(btn) {
    btn.classList.add('glass-active');
    clearTimeout(btn._pulseTimer);
    btn._pulseTimer = setTimeout(() => btn.classList.remove('glass-active'), 300);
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
    btn.addEventListener('pointerup', () => setTimeout(() => btn.classList.remove('glass-active'), 220));
    btn.addEventListener('pointerleave', () => btn.classList.remove('glass-active'));
    row?.addEventListener('click', (e) => {
      e.preventDefault();
      toggle();
    });
  }

  bindSwitch('.demo-setting-row', swLgStyle, (on) => {
    miniKb?.classList.toggle('is-lg', on);
  });
  bindSwitch('.demo-setting-row', swSound, (on) => {
    soundEnabled = on;
  });
  bindSwitch('.demo-setting-row', swDarkKb, (on) => {
    miniKb?.classList.toggle('kb-dark', on);
  });

  // 4. Interactive Mini iOS 26 Keyboard
  const demoOutput = document.getElementById('demoOutput');
  const demoClear = document.getElementById('demoClear');
  const miniCands = document.getElementById('miniCands');
  let bufferText = '';
  let composing = '';

  const MINI_DICT = {
    ni: ['你', '拟', '尼', '泥'],
    nihao: ['你好', '你好呀', '你好的'],
    pingguo: ['苹果', '苹果手机', '苹果键盘'],
    shurufa: ['输入法', '输入方式'],
    yetai: ['液态', '液态玻璃'],
    yetaiboli: ['液态玻璃', '液态玻璃质感'],
    jianpan: ['键盘', '键盘手感'],
    haoyong: ['好用', '好用的'],
    sihua: ['丝滑', '丝滑顺手'],
    ios: ['iOS', 'iOS 26', 'iOS 键盘'],
  };

  const DEFAULT_CANDS = ['我', '你', '苹果', '液态玻璃', '丝滑', '真香', '好用'];

  function renderOutput() {
    if (!demoOutput) return;
    if (!bufferText && !composing) {
      demoOutput.innerHTML = '<span class="pg-placeholder">点击下方键帽试打，听听清脆的苹果三音色按键音…</span>';
    } else {
      demoOutput.innerHTML = '';
      if (bufferText) {
        demoOutput.appendChild(document.createTextNode(bufferText));
      }
      if (composing) {
        const span = document.createElement('span');
        span.style.textDecoration = 'underline';
        span.style.color = 'var(--blue)';
        span.textContent = composing;
        demoOutput.appendChild(span);
      }
    }
    renderCands();
  }

  function renderCands() {
    if (!miniCands) return;
    let list = DEFAULT_CANDS;
    if (composing) {
      const low = composing.toLowerCase();
      if (MINI_DICT[low]) {
        list = [...MINI_DICT[low], low];
      } else {
        const prefixMatches = Object.entries(MINI_DICT)
          .filter(([k]) => k.startsWith(low))
          .flatMap(([, v]) => v);
        list = prefixMatches.length ? [...new Set(prefixMatches), low] : [low, '苹果', '液态玻璃'];
      }
    }
    miniCands.innerHTML = list
      .slice(0, 7)
      .map((w) => `<button type="button" data-word="${w}">${w}</button>`)
      .join('');
  }

  miniCands?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-word]');
    if (!btn) return;
    playTone('letter');
    bufferText += btn.dataset.word;
    composing = '';
    renderOutput();
  });

  demoClear?.addEventListener('click', () => {
    playTone('del');
    bufferText = '';
    composing = '';
    renderOutput();
  });

  function showLens(keyBtn, label) {
    if (!label) return;
    const old = keyBtn.querySelector('.k-lens');
    if (old) old.remove();
    const lens = document.createElement('span');
    lens.className = 'k-lens';
    lens.textContent = label;
    keyBtn.appendChild(lens);
    setTimeout(() => lens.remove(), 170);
  }

  miniKb?.querySelectorAll('.k').forEach((btn) => {
    btn.addEventListener('pointerdown', () => {
      btn.classList.add('pressed');
      if (btn.dataset.k) {
        playTone('letter');
        showLens(btn, btn.dataset.k);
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
      const k = btn.dataset.k;
      const act = btn.dataset.act;
      if (k) {
        composing += k.toLowerCase();
      } else if (act === 'del') {
        if (composing) composing = composing.slice(0, -1);
        else bufferText = Array.from(bufferText).slice(0, -1).join('');
      } else if (act === 'space') {
        if (composing) {
          const first = miniCands?.querySelector('button[data-word]');
          bufferText += first ? first.dataset.word : composing;
          composing = '';
        } else {
          bufferText += ' ';
        }
      } else if (act === 'emoji') {
        bufferText += ['😀', '✨', '🍎', '☕', '🚀'][Math.floor(Math.random() * 5)];
      } else if (act === 'ret') {
        if (composing) {
          bufferText += composing;
          composing = '';
        } else {
          bufferText += ' ';
        }
      } else if (act === 'sym') {
        bufferText += '123';
      }
      renderOutput();
    });
  });

  // 5. Before / After Style Comparison Slider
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

  // 6. Gallery Filter + Fullscreen Lightbox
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
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox?.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
    if (e.key === 'ArrowRight') openLb(lbIndex + 1);
  });

  // 7. SHA-256 Copy Button
  const copySha = document.getElementById('copySha');
  const shaCode = document.getElementById('shaCode');
  copySha?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shaCode.textContent.trim());
      copySha.textContent = '✓ 已复制';
      setTimeout(() => (copySha.textContent = '复制'), 1800);
    } catch (_) {
      copySha.textContent = '已选中';
    }
  });

  // 8. Coffee Pay Switcher (WeChat / Alipay)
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
