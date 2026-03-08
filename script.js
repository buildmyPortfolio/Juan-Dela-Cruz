/* ================================================
   VA PORTFOLIO — SCRIPT.JS
   Interactions, Animations, Form Handling
   ================================================ */

'use strict';

// ─────────────────────────────────────────
// 1. NAVBAR — scroll effect + mobile toggle
// ─────────────────────────────────────────
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scrolled class
  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();

// ─────────────────────────────────────────
// 2. TYPEWRITER EFFECT (Hero title)
// ─────────────────────────────────────────
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Virtual Assistant',
    'Administrative Support',
    'Social Media Manager',
    'Data Entry Specialist',
    'Email & Calendar Expert',
    'Remote Operations Pro',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let pause       = false;

  const TYPING_SPEED  = 75;
  const DELETING_SPEED = 40;
  const PAUSE_AFTER   = 2000;
  const PAUSE_BEFORE  = 400;

  function type() {
    if (pause) return;

    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        pause = true;
        setTimeout(() => { pause = false; type(); }, PAUSE_BEFORE);
        return;
      }
      setTimeout(type, DELETING_SPEED);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        pause = true;
        setTimeout(() => { pause = false; isDeleting = true; type(); }, PAUSE_AFTER);
        return;
      }
      setTimeout(type, TYPING_SPEED);
    }
  }

  // Small initial delay so page renders first
  setTimeout(type, 800);
})();

// ─────────────────────────────────────────
// 3. SCROLL REVEAL (Intersection Observer)
// ─────────────────────────────────────────
(function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();

// ─────────────────────────────────────────
// 4. ANIMATED SKILL BARS (Why section)
// ─────────────────────────────────────────
(function initBars() {
  const tracks = document.querySelectorAll('.bar-track');
  if (!tracks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.bar-fill');
        if (fill) fill.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  tracks.forEach(track => observer.observe(track));
})();

// ─────────────────────────────────────────
// 5. ANIMATED STAT COUNTERS (Hero)
// ─────────────────────────────────────────
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-number');
  if (!statNums.length) return;

  function animateCounter(el, target, suffix, duration) {
    const start     = performance.now();
    const startVal  = 0;

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.floor(startVal + (target - startVal) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counters = [
    { el: statNums[0], target: 100, suffix: '+' },
    { el: statNums[1], target: 500, suffix: '+' },
    { el: statNums[2], target: 30,  suffix: '+' },
  ];

  let started = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(({ el, target, suffix }) => {
          if (el) animateCounter(el, target, suffix, 1800);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) observer.observe(statsEl);
})();

// ─────────────────────────────────────────
// 6. ACTIVE NAV LINK (scroll spy)
// ─────────────────────────────────────────
(function initScrollSpy() {
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navAnchors.length) return;

  function setActive() {
    let currentId = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= 120) currentId = section.id;
    });
    navAnchors.forEach(a => {
      a.classList.remove('active-link');
      if (a.getAttribute('href') === `#${currentId}`) {
        a.classList.add('active-link');
      }
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();

// Add active link style dynamically
(function addActiveLinkStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-links a.active-link {
      color: var(--primary) !important;
      background: var(--primary-light) !important;
    }
  `;
  document.head.appendChild(style);
})();

// ─────────────────────────────────────────
// 7. BACK TO TOP BUTTON
// ─────────────────────────────────────────
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ─────────────────────────────────────────
// 8. SMOOTH SCROLL for anchor links
// ─────────────────────────────────────────
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ─────────────────────────────────────────
// 9. CONTACT FORM VALIDATION & SUBMIT
// ─────────────────────────────────────────
(function initContactForm() {
  const form        = document.getElementById('contactForm');
  if (!form) return;

  const nameInput   = document.getElementById('name');
  const emailInput  = document.getElementById('email');
  const msgInput    = document.getElementById('message');
  const nameError   = document.getElementById('nameError');
  const emailError  = document.getElementById('emailError');
  const msgError    = document.getElementById('messageError');
  const successMsg  = document.getElementById('formSuccess');

  function showError(input, errorEl) {
    input.classList.add('error');
    errorEl.classList.add('visible');
  }
  function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.classList.remove('visible');
  }
  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  // Live validation
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length >= 2) clearError(nameInput, nameError);
  });
  emailInput.addEventListener('input', () => {
    if (isValidEmail(emailInput.value.trim())) clearError(emailInput, emailError);
  });
  msgInput.addEventListener('input', () => {
    if (msgInput.value.trim().length >= 10) clearError(msgInput, msgError);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    if (nameInput.value.trim().length < 2) {
      showError(nameInput, nameError);
      valid = false;
    } else {
      clearError(nameInput, nameError);
    }

    if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, emailError);
      valid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (msgInput.value.trim().length < 10) {
      showError(msgInput, msgError);
      valid = false;
    } else {
      clearError(msgInput, msgError);
    }

    if (!valid) return;

    // Simulate send (replace with real EmailJS / backend)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      successMsg.classList.add('visible');
      setTimeout(() => successMsg.classList.remove('visible'), 5000);
    }, 1400);
  });
})();

// ─────────────────────────────────────────
// 10. HOVER TILT on portfolio cards
// ─────────────────────────────────────────
(function initCardTilt() {
  document.querySelectorAll('.portfolio-card, .service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -4;
      const tiltY  = dx *  4;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ─────────────────────────────────────────
// 11. PRELOADER (optional polish)
// ─────────────────────────────────────────
(function initPreloader() {
  window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');
  });
  // Inject minimal preloader style
  const style = document.createElement('style');
  style.textContent = `
    body:not(.page-loaded) { overflow: hidden; }
    body { transition: opacity 0.3s ease; }
  `;
  document.head.appendChild(style);
})();
