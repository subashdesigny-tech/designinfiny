/* ============================================================
   DESIGN INFINY — PREMIUM INTERACTIONS & ANIMATIONS
   ============================================================ */

'use strict';

/* ─── SCROLL PROGRESS BAR ────────────────────────────────── */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}, { passive: true });

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Ring follows with lag
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
})();

/* ─── NAVBAR SCROLL BEHAVIOUR ────────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
})();

/* ─── MOBILE NAV ─────────────────────────────────────────── */
(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;

  let isOpen = false;

  function toggleNav() {
    isOpen = !isOpen;
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';

    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  }

  hamburger.addEventListener('click', toggleNav);

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => { if (isOpen) toggleNav(); });
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) toggleNav();
  });
})();

/* ─── BACK TO TOP ────────────────────────────────────────── */
(function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
})();

/* ─── SCROLL REVEAL (Intersection Observer) ──────────────── */
(function initReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
})();

/* ─── HERO HEADLINE WORD ANIMATION ───────────────────────── */
(function initHeroAnimate() {
  const words = document.querySelectorAll('.hero-headline .word');
  if (!words.length) return;

  words.forEach((word, i) => {
    word.style.transitionDelay = `${i * 80}ms`;
    word.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  // Trigger after small delay
  setTimeout(() => {
    words.forEach(w => { w.style.transform = 'translateY(0)'; });
  }, 150);
})();

/* ─── HERO PARALLAX ON MOUSE MOVE ────────────────────────── */
(function initParallax() {
  const visual = document.querySelector('.hero-visual');
  const cards  = document.querySelectorAll('.eco-card');
  const center = document.querySelector('.ecosystem-center');
  if (!visual || !cards.length) return;

  let ticking = false;

  document.addEventListener('mousemove', e => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rx = (e.clientX / vw - 0.5) * 2;  // -1 to 1
      const ry = (e.clientY / vh - 0.5) * 2;

      cards.forEach((card, i) => {
        const depth = 0.8 + (i * 0.3);
        const x = rx * 8 * depth;
        const y = ry * 6 * depth;
        card.style.transform = card.style.transform.replace(/translate\([^)]*\)/, '') + ` translate(${x}px, ${y}px)`;
      });

      if (center) {
        center.style.transform = `translate(-50%, -50%) translate(${rx * 4}px, ${ry * 3}px)`;
      }
      ticking = false;
    });
  });
})();

/* ─── PROCESS STEPS ANIMATION ────────────────────────────── */
(function initProcess() {
  const steps = document.querySelectorAll('.process-step');
  const line  = document.getElementById('process-line');
  if (!steps.length) return;

  let currentStep = 0;
  let interval;

  function activateStep(index) {
    steps.forEach((s, i) => s.classList.toggle('active', i === index));
    if (line) {
      const pct = (index / (steps.length - 1)) * 100;
      line.style.width = pct + '%';
    }
  }

  // Auto-cycle through steps when section is in view
  const processSection = document.getElementById('process');
  if (!processSection) return;

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !interval) {
        activateStep(currentStep);
        interval = setInterval(() => {
          currentStep = (currentStep + 1) % steps.length;
          activateStep(currentStep);
        }, 1400);
      } else if (!entry.isIntersecting && interval) {
        clearInterval(interval);
        interval = null;
      }
    });
  }, { threshold: 0.4 });

  sectionObserver.observe(processSection);

  // Allow manual click
  steps.forEach((step, i) => {
    step.addEventListener('click', () => {
      clearInterval(interval);
      interval = null;
      currentStep = i;
      activateStep(currentStep);
    });
  });
})();

/* ─── MAGNETIC BUTTONS ───────────────────────────────────── */
(function initMagnetic() {
  const magnetBtns = document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta');

  magnetBtns.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect   = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const dx = (e.clientX - centerX) * 0.18;
      const dy = (e.clientY - centerY) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ─── FAQ ACCORDION ──────────────────────────────────────── */
(function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const q    = item.querySelector('.faq-q');
    const icon = item.querySelector('.faq-icon');
    if (!q) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        const qi = i.querySelector('.faq-q');
        if (qi) qi.setAttribute('aria-expanded', 'false');
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });

    q.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        q.click();
      }
    });
  });
})();

/* ─── CONTACT FORM ───────────────────────────────────────── */
(function initForm() {
  const form   = document.getElementById('contact-form');
  const btn    = document.getElementById('form-submit');
  const btnTxt = document.getElementById('submit-text');
  if (!form || !btn || !btnTxt) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Simple validation
    const name    = form.querySelector('#name');
    const email   = form.querySelector('#email');
    const message = form.querySelector('#message');
    const type    = form.querySelector('#project-type');

    let valid = true;

    [name, email, message, type].forEach(field => {
      if (!field) return;
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--c-warning)';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (email && email.value && !email.value.includes('@')) {
      email.style.borderColor = 'var(--c-warning)';
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    btn.disabled  = true;
    btn.style.background = 'var(--c-card)';
    btnTxt.textContent   = 'Sending…';

    setTimeout(() => {
      btn.style.background = 'var(--c-success)';
      btnTxt.textContent   = '✓ Message Sent — We\'ll reply within 24hrs!';
      form.reset();

      setTimeout(() => {
        btn.disabled  = false;
        btn.style.background = '';
        btnTxt.textContent   = 'Send Message & Book Call';
      }, 5000);
    }, 1800);
  });

  // Live clear validation on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
})();

/* ─── SMOOTH ANCHOR SCROLL ───────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#' || !id) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ─── WORK CARDS TILT ────────────────────────────────────── */
(function initTilt() {
  const cards = document.querySelectorAll('.work-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `scale(1.01) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
})();

/* ─── COUNTER ANIMATION ──────────────────────────────────── */
(function initCounters() {
  const statNums = document.querySelectorAll('.why-stat-num');
  if (!statNums.length) return;

  function animateCount(el) {
    const raw = el.textContent.trim();
    const numMatch = raw.match(/[\d.]+/);
    if (!numMatch) return;

    const target   = parseFloat(numMatch[0]);
    const suffix   = raw.replace(numMatch[0], '');
    const duration = 1600;
    const start    = performance.now();
    const isInt    = Number.isInteger(target);

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(2, -10 * progress);
      const current = target * eased;
      el.textContent = (isInt ? Math.round(current) : current.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
})();

/* ─── TESTIMONIALS CARD HOVER GLOW ──────────────────────── */
(function initTestiGlow() {
  const cards = document.querySelectorAll('.testi-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(103,61,255,0.07), rgba(255,255,255,0.03) 60%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
})();

/* ─── STAGGER CHILDREN REVEAL ────────────────────────────── */
(function initStaggerGrids() {
  const grids = [
    '.services-grid',
    '.testimonials-grid',
    '.industries-grid',
    '.why-features',
  ];

  grids.forEach(selector => {
    const grid = document.querySelector(selector);
    if (!grid) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll(':scope > *');
          children.forEach((child, i) => {
            setTimeout(() => {
              child.style.opacity    = '1';
              child.style.transform  = 'translateY(0)';
            }, i * 80);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    // Pre-hide children
    const children = grid.querySelectorAll(':scope > *');
    children.forEach(child => {
      child.style.opacity   = '0';
      child.style.transform = 'translateY(24px)';
      child.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
    });

    observer.observe(grid);
  });
})();

/* ─── ACTIVE NAV LINK HIGHLIGHT ──────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.style.color = href === `#${id}` ? 'var(--c-white)' : '';
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));
})();

/* ─── TYPING EFFECT IN HERO TAG ─────────────────────────── */
(function initTypingEffect() {
  const tagEl = document.querySelector('.hero-tag');
  if (!tagEl) return;

  const texts = [
    'Brand + Product Design Studio · Tamil Nadu, India',
    'Branding · UX/UI · Packaging · Web · AI Design',
    'Trusted by Startups & Businesses Across India',
  ];

  let textIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let isPausing  = false;
  const dot = tagEl.querySelector('.hero-tag-dot');
  const textSpan = document.createElement('span');
  textSpan.textContent = texts[0];
  // Only inject if there's a text node
  const nodes = [...tagEl.childNodes];
  const lastNode = nodes[nodes.length - 1];
  if (lastNode && lastNode.nodeType === 3) {
    lastNode.textContent = '';
    tagEl.appendChild(textSpan);
  }

  function type() {
    if (isPausing) return;
    const current = texts[textIndex];

    if (!isDeleting) {
      charIndex++;
      textSpan.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        isPausing = true;
        setTimeout(() => { isPausing = false; isDeleting = true; }, 2800);
      }
    } else {
      charIndex--;
      textSpan.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        textIndex  = (textIndex + 1) % texts.length;
      }
    }

    setTimeout(type, isDeleting ? 30 : 55);
  }

  setTimeout(type, 1200);
})();

/* ─── PAGE LOAD FADE IN ──────────────────────────────────── */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    setTimeout(() => { document.body.style.opacity = '1'; }, 80);
  });
})();

/* ─── ECOSYSTEM CARD INTERACTIVE CLICK ──────────────────── */
(function initEcoCCards() {
  const ecoCards = document.querySelectorAll('.eco-card');
  ecoCards.forEach(card => {
    card.addEventListener('click', () => {
      card.style.transform = card.style.transform + ' scale(0.95)';
      setTimeout(() => { card.style.transform = ''; }, 150);
    });
  });
})();

console.log('%c Design Infiny ✦ ', 'background:#673DFF;color:white;font-size:14px;font-weight:bold;padding:6px 12px;border-radius:6px;');
console.log('%c Premium Brand + Product Design Studio · Tamil Nadu, India', 'color:#8B6FFF;font-size:12px;');
