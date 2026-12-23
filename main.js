/* ================================================
   PORTFOLIO — main.js  v7 (Multi-Theme Interactive Studio)
   5-Theme Switcher · Particle Canvas · Ctrl+K Palette · Live CLI · Sound FX
   ================================================ */

(function () {
  'use strict';

  // ─── 5-THEME INTERACTIVE ENGINE ─────────────────
  const THEMES = {
    obsidian: { label: 'Obsidian Pro', color: '#38bdf8' },
    cyber:    { label: 'Cyber Aurora', color: '#00f2fe' },
    matrix:   { label: 'Matrix Terminal', color: '#10b981' },
    crimson:  { label: 'Crimson Velocity', color: '#ff2e63' },
    light:    { label: 'Editorial Light', color: '#0284c7' }
  };

  const rootEl = document.documentElement;
  let currentTheme = localStorage.getItem('portfolio_theme') || 'obsidian';
  if (!THEMES[currentTheme]) currentTheme = 'obsidian';
  rootEl.setAttribute('data-theme', currentTheme);

  function setTheme(themeKey) {
    if (!THEMES[themeKey]) return;
    currentTheme = themeKey;
    rootEl.setAttribute('data-theme', themeKey);
    localStorage.setItem('portfolio_theme', themeKey);
    updateThemeUI();
    playClickSound('nav');
  }

  function updateThemeUI() {
    const labelEl = document.getElementById('active-theme-name');
    if (labelEl) labelEl.textContent = THEMES[currentTheme].label;
    document.querySelectorAll('.theme-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.setTheme === currentTheme);
    });
  }

  // Dropdown picker controls
  const themePickerBtn = document.getElementById('theme-picker-btn');
  const themeMenu = document.getElementById('theme-menu');
  updateThemeUI();

  if (themePickerBtn && themeMenu) {
    themePickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeMenu.classList.toggle('open');
    });
    document.querySelectorAll('.theme-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        setTheme(opt.dataset.setTheme);
        themeMenu.classList.remove('open');
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.theme-picker-wrap')) {
        themeMenu.classList.remove('open');
      }
    });
  }

  // Legacy single-button fallback if present
  const legacyThemeBtn = document.getElementById('theme-toggle');
  if (legacyThemeBtn) {
    legacyThemeBtn.addEventListener('click', () => {
      const keys = Object.keys(THEMES);
      const next = keys[(keys.indexOf(currentTheme) + 1) % keys.length];
      setTheme(next);
    });
  }

  // ─── INTERACTIVE AUDIO ENGINE (SUBTLE + 1-CLICK MUTE) ──
  let audioCtx = null;
  let soundEnabled = localStorage.getItem('portfolio_sound') !== 'off';

  const SOUND_OFF_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const SOUND_ON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

  function updateSoundButton(btn) {
    if (!btn) return;
    btn.innerHTML = soundEnabled ? SOUND_ON_SVG : SOUND_OFF_SVG;
    btn.classList.toggle('active-sound', soundEnabled);
    btn.title = soundEnabled ? 'Interactive Sound FX: On (Click to mute)' : 'Interactive Sound FX: Off (Click to enable)';
  }

  const soundBtn = document.getElementById('sound-toggle');
  updateSoundButton(soundBtn);
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('portfolio_sound', soundEnabled ? 'on' : 'off');
      updateSoundButton(soundBtn);
      if (soundEnabled) playClickSound('nav');
    });
  }

  function initAudio() {
    if (!soundEnabled) return;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playProfileSound() {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const freqs = [523.25, 659.25, 783.99, 1046.50];
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const noteTime = now + (idx * 0.045);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);
        gain.gain.setValueAtTime(0.001, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.11, noteTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(noteTime);
        osc.stop(noteTime + 0.24);
      });
    } catch (e) {}
  }

  function playClickSound(soundType) {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (soundType === 'button') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.05);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (soundType === 'nav') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.05);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.06);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (e) {}
  }

  window.addEventListener('pointerdown', (e) => {
    const target = e.target;
    if (target.closest('#sound-toggle')) return;
    if (soundEnabled) {
      if (target.closest('.bento-avatar, .hero-photo-wrap, .about-photo-container')) {
        playProfileSound();
      } else if (target.closest('button, .btn, .nav-cta, .term-chip')) {
        playClickSound('button');
      } else if (target.closest('a, .card, .bento-card, .project-card')) {
        playClickSound('nav');
      } else {
        playClickSound('click');
      }
    }
  }, { capture: true, passive: true });

  // ─── CLICK RIPPLE WAVE ──────────────────────────
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const size = 44;
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - size / 2) + 'px';
    ripple.style.top = (e.clientY - size / 2) + 'px';
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  // ─── INTERACTIVE PARTICLE CONSTELLATION CANVAS ──
  (function initInteractiveCanvas() {
    let canvas = document.getElementById('interactive-bg-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'interactive-bg-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const mouse = { x: -9999, y: -9999 };
    const wParticles = [];
    const trailParticles = [];
    const COUNT = window.innerWidth < 768 ? 28 : 52;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // Spawn smooth mouse-moving trail particles
      for (let t = 0; t < 2; t++) {
        trailParticles.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.25,
          r: Math.random() * 2.2 + 1.0,
          life: 1.0
        });
      }
      if (trailParticles.length > 65) trailParticles.splice(0, trailParticles.length - 65);
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    for (let i = 0; i < COUNT; i++) {
      wParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.8
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const color = (THEMES[currentTheme] && THEMES[currentTheme].color) || '#38bdf8';
      const alphaDot = currentTheme === 'light' ? 0.35 : 0.45;

      // Draw luminous mouse moving trail
      for (let k = trailParticles.length - 1; k >= 0; k--) {
        const tp = trailParticles[k];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.life -= 0.028;
        if (tp.life <= 0) {
          trailParticles.splice(k, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.r * tp.life, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = tp.life * (currentTheme === 'light' ? 0.55 : 0.72);
        ctx.fill();
      }

      for (let i = 0; i < wParticles.length; i++) {
        const p = wParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Magnetic subtle attraction around mouse
        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 175) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = color;
          ctx.globalAlpha = (1 - distM / 175) * 0.38;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = alphaDot;
        ctx.fill();

        for (let j = i + 1; j < wParticles.length; j++) {
          const p2 = wParticles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = color;
            ctx.globalAlpha = (1 - d / 120) * (currentTheme === 'light' ? 0.12 : 0.16);
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // ─── MAGNETIC ELASTIC CURSOR + HALO AURA ────────
  (function initMouseCursorAnimation() {
    const isFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    let dot = document.getElementById('cursor-dot');
    let ring = document.getElementById('cursor-ring');
    let aura = document.getElementById('cursor-aura');
    if (!dot) { dot = document.createElement('div'); dot.id = 'cursor-dot'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot); }
    if (!ring) { ring = document.createElement('div'); ring.id = 'cursor-ring'; ring.setAttribute('aria-hidden', 'true'); document.body.appendChild(ring); }
    if (!aura) { aura = document.createElement('div'); aura.id = 'cursor-aura'; aura.setAttribute('aria-hidden', 'true'); document.body.appendChild(aura); }

    let mx = -200, my = -200;
    let rx = -200, ry = -200;
    let ax = -200, ay = -200;
    let visible = false;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '0.85';
        aura.style.opacity = '1';
        rx = ax = mx;
        ry = ay = my;
      }
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    }, { passive: true });

    function tickCursor() {
      if (visible) {
        rx += (mx - rx) * 0.2;
        ry += (my - ry) * 0.2;
        ax += (mx - ax) * 0.08;
        ay += (my - ay) * 0.08;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        aura.style.left = ax + 'px';
        aura.style.top = ay + 'px';
      }
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);

    const interactiveSelector = 'a, button, .btn, .bento-card, .project-card, .cert-card, .skill-card-detailed, .stack-item-card, .service-tier-card, .term-chip, .theme-option';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        dot.classList.add('hovering');
        ring.classList.add('hovering');
      }
    }, { passive: true });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        dot.classList.remove('hovering');
        ring.classList.remove('hovering');
      }
    }, { passive: true });
    document.addEventListener('mousedown', () => ring.classList.add('clicking'));
    document.addEventListener('mouseup', () => ring.classList.remove('clicking'));
    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      aura.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      if (visible) {
        dot.style.opacity = '1';
        ring.style.opacity = '0.85';
        aura.style.opacity = '1';
      }
    });
  })();

  // ─── SPOTLIGHT + SUBTLE 3D MOUSE PARALLAX TILT ──
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      const rx = ((y / rect.height) - 0.5) * -4;
      const ry = ((x / rect.width) - 0.5) * 4;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    }, { passive: true });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ─── GLOBAL COMMAND PALETTE (CTRL+K / CMD+K) ──
  (function initCommandPalette() {
    const actions = [
      { title: 'Go to Home (Bento Overview)', tag: 'Page', run: () => location.href = 'index.html' },
      { title: 'Go to Projects (15+ Builds & Search)', tag: 'Page', run: () => location.href = 'projects.html' },
      { title: 'Go to About & Education Timeline', tag: 'Page', run: () => location.href = 'about.html' },
      { title: 'Go to Skills & Tech Stack', tag: 'Page', run: () => location.href = 'skills.html' },
      { title: 'Go to Certifications (20 Verified)', tag: 'Page', run: () => location.href = 'certificates.html' },
      { title: 'Go to Services, Reviews & FAQ', tag: 'Page', run: () => location.href = 'services.html' },
      { title: 'Go to Contact & Inquiry Form', tag: 'Page', run: () => location.href = 'contact.html' },
      { title: 'Switch Theme: Obsidian Pro', tag: 'Theme', run: () => setTheme('obsidian') },
      { title: 'Switch Theme: Cyber Aurora', tag: 'Theme', run: () => setTheme('cyber') },
      { title: 'Switch Theme: Matrix Terminal', tag: 'Theme', run: () => setTheme('matrix') },
      { title: 'Switch Theme: Crimson Velocity', tag: 'Theme', run: () => setTheme('crimson') },
      { title: 'Switch Theme: Editorial Light', tag: 'Theme', run: () => setTheme('light') },
      { title: 'Toggle Interactive Sound FX', tag: 'Action', run: () => { if (soundBtn) soundBtn.click(); } },
      { title: 'Copy Email (gowtham57845@gmail.com)', tag: 'Action', run: () => { navigator.clipboard && navigator.clipboard.writeText('gowtham57845@gmail.com'); } },
      { title: 'Open GitHub Profile (@Gouthamdc2007)', tag: 'External', run: () => window.open('https://github.com/Gouthamdc2007', '_blank', 'noopener') },
      { title: 'Open LinkedIn Profile', tag: 'External', run: () => window.open('https://www.linkedin.com/in/goutham-kumar-s-k-790884340/', '_blank', 'noopener') }
    ];

    if (document.getElementById('resume-modal')) {
      actions.unshift({
        title: 'Open ATS Resume / Export PDF',
        tag: 'Resume',
        run: () => {
          document.getElementById('resume-modal').classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    }

    const overlay = document.createElement('div');
    overlay.className = 'cmd-palette-overlay';
    overlay.id = 'cmd-palette-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="cmd-palette-box">
        <div class="cmd-palette-input-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="cmd-palette-input" id="cmd-palette-input" placeholder="Type a command, page, or theme name..." autocomplete="off" />
          <span class="cmd-item-tag">ESC</span>
        </div>
        <div class="cmd-palette-list" id="cmd-palette-list"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const inputEl = document.getElementById('cmd-palette-input');
    const listEl  = document.getElementById('cmd-palette-list');

    function renderList(filter) {
      const q = (filter || '').toLowerCase();
      listEl.innerHTML = '';
      actions.filter(a => a.title.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)).forEach(a => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item';
        btn.innerHTML = `<span>${a.title}</span><span class="cmd-item-tag">${a.tag}</span>`;
        btn.addEventListener('click', () => {
          closeCmd();
          a.run();
        });
        listEl.appendChild(btn);
      });
    }

    function openCmd() {
      overlay.classList.add('open');
      renderList('');
      inputEl.value = '';
      setTimeout(() => inputEl.focus(), 30);
    }
    function closeCmd() {
      overlay.classList.remove('open');
    }

    const triggerBtn = document.getElementById('cmd-k-trigger');
    if (triggerBtn) triggerBtn.addEventListener('click', openCmd);

    inputEl.addEventListener('input', () => renderList(inputEl.value));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCmd(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        overlay.classList.contains('open') ? closeCmd() : openCmd();
      } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeCmd();
      }
    });
  })();

  // ─── INTERACTIVE TERMINAL CLI (index.html) ─────
  (function initInteractiveTerminal() {
    const logEl = document.getElementById('term-output-log');
    const cliInput = document.getElementById('term-cli-input');
    const chips = document.querySelectorAll('.term-chip');
    if (!logEl || !cliInput) return;

    const RESPONSES = {
      help: 'Available commands: <span class="t-key">whoami</span>, <span class="t-key">education</span>, <span class="t-key">projects</span>, <span class="t-key">skills</span>, <span class="t-key">certs</span>, <span class="t-key">contact</span>, <span class="t-key">theme cyber|matrix|crimson|light|obsidian</span>, <span class="t-key">clear</span>',
      whoami: '<span class="t-val">Goutham Kumar SK</span> — Full-Stack Engineer &amp; AI Builder (Ex-Web Dev Intern @ NVSKZEN INSTITUTE PVT LTD)',
      education: '• Present: B.E. CSE @ SKCET | • 2023–2026: Diploma in IT @ SDPC | • School: Naalanda Public School (CBSE 10th)',
      projects: 'Flagships (15+ Total): <span class="t-val">BharatVest AI</span>, <span class="t-val">XEN AI AGENT</span>, <span class="t-val">LedgerPilot AI</span>, <span class="t-val">SpendWise</span>, <span class="t-val">Celestial Companion</span>, <span class="t-val">GenZ Library</span>, <span class="t-val">Saraswathi Kitchen</span>, <span class="t-val">3D WebGL Shooters</span>',
      skills: 'Python · FastAPI · LangGraph · Ollama · XGBoost · React 19 · Next.js 16 · TypeScript · Node.js · PostgreSQL · MySQL · SQLite · Three.js · Java · PHP 8 · C/C++',
      certs: '<span class="t-val">20 Verified Credentials</span>: AWS Cloud Practitioner, DevOps on AWS, Deloitte Cyber, TATA, IBM SkillsBuild, Infosys GenAI, GUVI x HCL, Microsoft Digital Skills',
      contact: 'Email: <span class="t-val">gowtham57845@gmail.com</span> | GitHub: <span class="t-val">github.com/Gouthamdc2007</span> | Response Time: &lt;24h'
    };

    function runCmd(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      if (cmd === 'clear') {
        logEl.innerHTML = '';
        return;
      }
      const line = document.createElement('div');
      line.innerHTML = `<span class="t-prompt">goutham@dev:~$</span> <span class="t-cmd">${cmd}</span>`;
      logEl.appendChild(line);

      const out = document.createElement('div');
      out.className = 't-output';
      if (cmd.startsWith('theme ')) {
        const th = cmd.replace('theme ', '').trim();
        if (THEMES[th]) {
          setTheme(th);
          out.innerHTML = `Theme switched to <span class="t-val">${THEMES[th].label}</span>.`;
        } else {
          out.textContent = 'Unknown theme. Try: obsidian, cyber, matrix, crimson, or light.';
        }
      } else if (RESPONSES[cmd]) {
        out.innerHTML = RESPONSES[cmd];
      } else {
        out.innerHTML = `Command not found: ${cmd}. Type <span class="t-key">help</span> to list commands.`;
      }
      logEl.appendChild(out);
      logEl.scrollTop = logEl.scrollHeight;
    }

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        runCmd(chip.dataset.cmd || chip.textContent);
      });
    });

    cliInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runCmd(cliInput.value);
        cliInput.value = '';
      }
    });
  })();

  // ─── FAQ ACCORDION LOGIC ──────────────────────
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) other.classList.remove('open');
      });
      item.classList.toggle('open', !wasOpen);
    });
  });

  // ─── NAVBAR SCROLL & MOBILE ───────────────────
  const navbar     = document.querySelector('.navbar');
  const hamburger  = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ─── ACTIVE NAV LINK ──────────────────────────
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ─── SCROLL OBSERVER (FADE-UP) ────────────────
  const fadeObserver = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    }),
    { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
  );
  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  // ─── TYPING ANIMATION ─────────────────────────
  const typedEl = document.querySelector('.typed-text');
  if (typedEl) {
    const words = [
      'Full-Stack Engineer',
      'AI & LLM Agent Builder',
      'FinTech & FastAPI Dev',
      '3D WebGL & React Builder',
    ];
    let wi = 0, ci = 0, deleting = false;
    function tick() {
      const word = words[wi];
      typedEl.textContent = deleting ? word.slice(0, ci - 1) : word.slice(0, ci + 1);
      deleting ? ci-- : ci++;
      if (!deleting && ci === word.length) { deleting = true; setTimeout(tick, 1800); return; }
      if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      setTimeout(tick, deleting ? 40 : 70);
    }
    setTimeout(tick, 600);
  }

  // ─── ANIMATED STAT COUNTERS ───────────────────
  function animateCounter(el, target, suffix) {
    const dur = 1200, start = performance.now();
    function step(now) {
      const p    = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(ease * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.target, 10), el.dataset.suffix || '');
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el));

  // ─── SCANNABLE STACK TABS (index.html) ────────
  const stackBtns = document.querySelectorAll('.stack-tab-btn');
  const stackCards = document.querySelectorAll('.stack-item-card');
  if (stackBtns.length && stackCards.length) {
    stackBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stackBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.stack;
        stackCards.forEach(card => {
          card.style.display = (cat === 'all' || card.dataset.stackCat === cat) ? '' : 'none';
        });
      });
    });
  }

  // ─── PROJECTS CATEGORY FILTER & SEARCH (projects.html) ──
  const projFilterBtns = document.querySelectorAll('.project-filter-btn');
  const projArchiveCards = document.querySelectorAll('.project-archive-card');
  const projSearchInput = document.getElementById('project-search');
  let activeProjFilter = 'all';

  function applyProjectFilters() {
    const q = projSearchInput ? projSearchInput.value.trim().toLowerCase() : '';
    projArchiveCards.forEach(card => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const catMatch = activeProjFilter === 'all' || cats.includes(activeProjFilter);
      const textMatch = !q || card.textContent.toLowerCase().includes(q);
      const show = catMatch && textMatch;
      card.style.display = show ? '' : 'none';
      if (show) card.classList.add('visible');
    });
  }

  if (projFilterBtns.length && projArchiveCards.length) {
    projFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        projFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeProjFilter = btn.dataset.filter || 'all';
        applyProjectFilters();
      });
    });
  }
  if (projSearchInput && projArchiveCards.length) {
    projSearchInput.addEventListener('input', applyProjectFilters);
  }

  // ─── ATS RESUME MODAL & PRINT TO PDF ──────────
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtn = document.getElementById('open-resume-btn');
  const closeResumeBtn = document.getElementById('close-resume-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');

  if (resumeModal && openResumeBtn) {
    openResumeBtn.addEventListener('click', () => {
      resumeModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    const closeResume = () => {
      resumeModal.classList.remove('open');
      document.body.style.overflow = '';
    };
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResume();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && resumeModal.classList.contains('open')) closeResume();
    });
    if (printResumeBtn) {
      printResumeBtn.addEventListener('click', () => window.print());
    }
  }

  // ─── CONTACT FORM & INTERACTIVE COMMS ─────────
  const form       = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const msgInput   = document.getElementById('contact-message');
  const charCount  = document.getElementById('char-counter');

  if (msgInput && charCount) {
    msgInput.addEventListener('input', () => {
      const len = msgInput.value.length;
      charCount.textContent = `${len} / 1000`;
      if (len > 900) {
        charCount.style.color = '#ef4444';
      } else if (len > 750) {
        charCount.style.color = '#f59e0b';
      } else {
        charCount.style.color = 'var(--text-dim)';
      }
    });
  }

  document.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = btn.dataset.email;
      if (!email) return;

      navigator.clipboard.writeText(email).then(() => {
        playClickSound('nav');
        const label = btn.querySelector('.copy-label');
        const origText = label ? label.textContent : 'Copy';
        if (label) label.textContent = '✓ Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          if (label) label.textContent = origText;
          btn.classList.remove('copied');
        }, 2200);
      }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        const label = btn.querySelector('.copy-label');
        if (label) label.textContent = '✓ Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          if (label) label.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 2200);
      });
    });
  });

  const istTimeEl = document.getElementById('live-ist-time');
  if (istTimeEl) {
    function updateIST() {
      try {
        const now = new Date();
        const istStr = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit'
        });
        istTimeEl.textContent = `IST ${istStr} (UTC+5:30)`;
      } catch (e) {
        istTimeEl.textContent = `IST (UTC+5:30)`;
      }
    }
    updateIST();
    setInterval(updateIST, 30000);
  }

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn  = form.querySelector('.form-btn');
      const orig = btn.innerHTML;
      btn.innerHTML = '<span>Transmitting to Inbox...</span>';
      btn.disabled = true;
      playClickSound('button');

      const formData = new FormData(form);
      const data = {};
      formData.forEach((val, key) => { data[key] = val; });
      data['_subject'] = `New Portfolio Inquiry from ${data.name || 'Client'}: ${data.subject || 'Opportunity'}`;

      try {
        await fetch('https://formsubmit.co/ajax/gowtham57845@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(data)
        });

        form.reset();
        if (charCount) charCount.textContent = '0 / 1000';
        btn.innerHTML = orig;
        btn.disabled = false;

        if (successMsg) {
          successMsg.style.display = 'block';
          playProfileSound();
          setTimeout(() => { successMsg.style.display = 'none'; }, 9000);
        }
      } catch (err) {
        try {
          form.submit();
        } catch (e2) {
          btn.innerHTML = orig;
          btn.disabled = false;
        }
      }
    });
  }

  // ─── BACK TO TOP ──────────────────────────────
  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      backBtn.classList.toggle('visible', window.scrollY > 350);
    }, { passive: true });
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── TOP SCROLL PROGRESS INDICATOR ────────────
  (function initScrollProgress() {
    let bar = document.getElementById('scroll-progress-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'scroll-progress-bar';
      document.body.prepend(bar);
    }
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = Math.min(progress, 100) + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  })();

  // ─── AUTO-SELECT PACKAGE FROM URL QUERY PARAMS ─
  (function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      const selectEl = document.getElementById('contact-service');
      if (selectEl) {
        const matchingOption = Array.from(selectEl.options).find(opt => opt.value === serviceParam);
        if (matchingOption) {
          selectEl.value = serviceParam;
          const subjectEl = document.getElementById('contact-subject');
          if (subjectEl && !subjectEl.value) {
            subjectEl.value = `Inquiry: ${matchingOption.text.replace(/^[^\w\s]+/, '').trim()}`;
          }
        }
      }
    }
  })();

  // ─── FOOTER YEAR ──────────────────────────────
  document.querySelectorAll('.footer-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

})();
