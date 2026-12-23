/* ================================================
   PORTFOLIO — main.js  v6 (Executive Monochrome UX)
   Theme Switcher · Opt-In Sound · Spotlight · Resume Modal · Filters · FormSubmit
   ================================================ */

(function () {
  'use strict';

  // ─── LIGHT / DARK THEME ENGINE ──────────────────
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  rootEl.setAttribute('data-theme', savedTheme);

  const SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function updateThemeButton(btn, theme) {
    if (!btn) return;
    btn.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  const themeBtn = document.getElementById('theme-toggle');
  updateThemeButton(themeBtn, savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      rootEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_theme', next);
      updateThemeButton(themeBtn, next);
      playClickSound('nav');
    });
  }

  // ─── OPT-IN AUDIO ENGINE (DEFAULT OFF FOR PROFESSIONAL UX) ──
  let audioCtx = null;
  let soundEnabled = localStorage.getItem('portfolio_sound') === 'on';

  const SOUND_OFF_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const SOUND_ON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

  function updateSoundButton(btn) {
    if (!btn) return;
    btn.innerHTML = soundEnabled ? SOUND_ON_SVG : SOUND_OFF_SVG;
    btn.classList.toggle('active-sound', soundEnabled);
    btn.title = soundEnabled ? 'UI Sound: On (Click to mute)' : 'UI Sound: Off (Click to enable)';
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
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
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
        const noteTime = now + (idx * 0.05);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);
        gain.gain.setValueAtTime(0.001, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.14, noteTime + 0.02);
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
        osc.frequency.setValueAtTime(720, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (soundType === 'nav') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.05);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.06);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch (e) {}
  }

  window.addEventListener('pointerdown', (e) => {
    if (!soundEnabled) return;
    const target = e.target;
    if (target.closest('#sound-toggle')) return;
    if (target.closest('.bento-avatar, .hero-photo-wrap, .about-photo-container')) {
      playProfileSound();
    } else if (target.closest('button, .btn, .nav-cta')) {
      playClickSound('button');
    } else if (target.closest('.navbar a, .nav-mobile a')) {
      playClickSound('nav');
    }
  }, { capture: true, passive: true });

  // ─── SUBTLE SPOTLIGHT CARD EFFECT ───────────────
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  });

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

  // 1-Click Copy Email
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

  // Live IST Time in Status Console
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
