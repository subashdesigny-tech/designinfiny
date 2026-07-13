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
/* ─── PROCESS STEPS ANIMATION ────────────────────────────── */
(function initProcess() {
  const steps = document.querySelectorAll('.process-step');
  const line  = document.getElementById('process-line');
  if (!steps.length) return;

  const processData = {
    0: {
      title: "1. Discover",
      desc: "We start by diving deep into your brand, business model, and target audience. Through detailed stakeholder interviews and discovery workshops, we align on your product strategy, core goals, project timelines, and success metrics.",
      deliverables: "Discovery Brief, Business Goals Alignment, Project Timeline & Milestones Roadmap",
      timeframe: "Week 1"
    },
    1: {
      title: "2. Research",
      desc: "Data-driven insights define our design direction. We perform exhaustive competitor auditing, design pattern research, user persona analysis, and sector benchmarking to uncover opportunities where your product can stand out.",
      deliverables: "Competitor Audit Matrix, User Persona Maps, Market Research Insights Summary",
      timeframe: "Week 1 - 2"
    },
    2: {
      title: "3. Strategize",
      desc: "Before sketching screens, we map out the strategic foundation. We outline the information architecture, user journeys, brand voice positioning, and styling directions to set a clear, strategic path for creative execution.",
      deliverables: "User Journey Maps, High-Level Wireframes, Styling Moodboards & Positioning Matrix",
      timeframe: "Week 2"
    },
    3: {
      title: "4. Design",
      desc: "This is where your vision materializes. We translate strategies into high-fidelity UI designs, custom brand identities, stunning landing pages, and interactive Figma prototypes. Every layout is polished for peak aesthetic appeal.",
      deliverables: "High-Fidelity UI Screens, Custom Logo & Icon Assets, Clickable Interactive Prototypes",
      timeframe: "Week 2 - 4"
    },
    4: {
      title: "5. Validate",
      desc: "We test designs with actual users and gather feedback. By analyzing user behavior and flows, we pinpoint areas of friction and refine typography, layout hierarchies, and interactive triggers to achieve absolute perfection.",
      deliverables: "Usability Testing Report, Interface Revision Log, Polished Production-Ready Designs",
      timeframe: "Week 4"
    },
    5: {
      title: "6. Launch",
      desc: "We ensure a flawless and smooth transition from design to production. We coordinate directly with your developer team, delivering cleanly organized Figma files, complete brand styleguides, and optimized visual assets.",
      deliverables: "Figma Developer Handoff Files, SVG/WebP Assets Package, Interactive Brand Guidelines",
      timeframe: "Week 4 - 5"
    },
    6: {
      title: "7. Scale",
      desc: "Our collaboration doesn't stop at deployment. We review real-world analytics, optimize conversion funnels, run strategic A/B testing on copy and layouts, and help design new features to fuel your business's ongoing growth.",
      deliverables: "Conversion Funnel Audit, Optimization Recommendations, Ongoing Iteration & Feature Retainer",
      timeframe: "Post-Launch (Ongoing)"
    }
  };

  let currentStep = 0;
  let interval;

  function activateStep(index) {
    steps.forEach((s, i) => s.classList.toggle('active', i === index));
    if (line) {
      const pct = (index / (steps.length - 1)) * 100;
      line.style.width = pct + '%';
    }

    const detailPanel = document.getElementById('processDetailPanel');
    const detailTitle = document.getElementById('processDetailTitle');
    const detailText  = document.getElementById('processDetailText');
    const detailDeliv = document.getElementById('processDetailDeliverables');
    const detailTime  = document.getElementById('processDetailTimeframe');

    if (detailPanel && detailTitle && detailText && detailDeliv && detailTime && processData[index]) {
      const data = processData[index];
      
      // Dynamic cross-fade animation for progressive disclosure
      detailPanel.style.opacity = '0';
      detailPanel.style.transform = 'translateY(10px)';
      
      setTimeout(() => {
        detailTitle.textContent = data.title;
        detailText.textContent = data.desc;
        detailDeliv.textContent = data.deliverables;
        detailTime.textContent = data.timeframe;
        
        detailPanel.style.opacity = '1';
        detailPanel.style.transform = 'translateY(0)';
        detailPanel.classList.add('visible');
      }, 200);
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
        }, 3600); // Slow cycle rate to allow reading the active process details
      } else if (!entry.isIntersecting && interval) {
        clearInterval(interval);
        interval = null;
      }
    });
  }, { threshold: 0.3 });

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

/* ─── SERVICES & PROJECTS DETAIL DATA (PROGRESSIVE DISCLOSURE) ── */
const servicesDetails = {
  'brand-identity': {
    category: 'Brand Strategy & Identity',
    title: 'Brand Identity Systems',
    desc: 'Your brand is not just a logo — it’s the sum total of how the market perceives your company. We craft holistic visual brand systems that project authority, build customer trust, and tell your unique product story.',
    cards: [
      {
        title: 'Core Deliverables',
        items: [
          'Custom Logo Suite (Primary, Secondary, Monograms)',
          'Complete Brand Typography & Type Scales',
          'Harmonious Color Palette Systems (HEX, RGB, Pantone)',
          'Detailed Brand Identity Guidelines & Usage System'
        ]
      },
      {
        title: 'Tools & Workflows',
        items: [
          'Adobe Illustrator & Figma vector crafting',
          'A1 Brand Strategy worksheets',
          'Moodboards and Style Scapes for direction alignment',
          'Web-ready SVG and print-ready vector file packs'
        ]
      },
      {
        title: 'Typical Project Scope',
        items: [
          'Phase 1: Discover & Research (Brand positioning review)',
          'Phase 2: Concepts & Directions (3 exploratory routes)',
          'Phase 3: Refinement & System building',
          'Phase 4: Assets delivery and developer handoff support'
        ]
      }
    ]
  },
  'ux-ui': {
    category: 'Product Strategy & UX/UI',
    title: 'UX / UI Product Design',
    desc: 'We design digital products that look beautiful and convert. Our design is rooted in deep user research, structured journey mapping, interactive prototypes, and production-grade Figma design systems that developer teams love.',
    cards: [
      {
        title: 'Core Deliverables',
        items: [
          'User Journey Maps & Interactive Wireframes',
          'High-Fidelity Interface Screens (Desktop & Mobile)',
          'Interactive Clickable Prototypes (Figma / ProtoPie)',
          'Clean Figma Design System (Component-based tokens)'
        ]
      },
      {
        title: 'Our Methodologies',
        items: [
          'In-depth stakeholder and user interviews',
          'Heuristic evaluations & visual audit of existing tools',
          'Low-fidelity wireframe sprints to test UX logic early',
          'Interactive developer handoff specs & layout reviews'
        ]
      },
      {
        title: 'Typical Project Scope',
        items: [
          'Phase 1: Discovery workshops & feature mapping',
          'Phase 2: UX mapping & detailed page wireframes',
          'Phase 3: High-fidelity visual UI design sprints',
          'Phase 4: Reusable Figma components & final handoff'
        ]
      }
    ]
  },
  'web-design': {
    category: 'Creative Design & Engineering',
    title: 'Premium Web Design',
    desc: 'High-converting websites tailored for businesses and startups. We merge premium, custom typography, harmonious colors, micro-animations, and clean structures to elevate your web presence.',
    cards: [
      {
        title: 'Core Deliverables',
        items: [
          'Custom Page Wireframes & Structured Journeys',
          'Stunning Desktop & Fully Responsive Mobile UI Layouts',
          'Interactive Prototyping & Motion/Scroll Choreography',
          'Style Guide & Asset Libraries for Developers'
        ]
      },
      {
        title: 'Our Technical Stack & Integration Prep',
        items: [
          'Visual layouts built to support Next.js / Webflow integration',
          'Vector graphic designs & optimized WebP assets',
          'SEO best-practices structured in wireframe hierarchy',
          'Performance audit ready layout assets'
        ]
      },
      {
        title: 'Typical Project Scope',
        items: [
          'Phase 1: Site map and content structure planning',
          'Phase 2: Content layout wireframing & copy integration',
          'Phase 3: High-fidelity visual styling & animations plan',
          'Phase 4: Asset optimization & developer collaboration'
        ]
      }
    ]
  },
  'packaging': {
    category: 'Tactile Design & Branding',
    title: 'Packaging Design Systems',
    desc: 'Packaging is your brand’s retail handshake. From premium boxes to FMCG items, we build physical packaging solutions that instantly capture customer attention, convey product value, and stand out on the shelves.',
    cards: [
      {
        title: 'Core Deliverables',
        items: [
          'Vector Packaging Dielines & Layout Files',
          'Stunning 3D Mockups and Product Visualizations',
          'Material, Paper, and Texture Recommendations',
          'Complete Print-ready Production File Pack'
        ]
      },
      {
        title: 'Our Packaging Focus',
        items: [
          'Detailed tactile feeling (embossing, foil stamps, gloss)',
          'Sustainable, eco-friendly material selection support',
          'Legally required ingredient/nutrition tables integration',
          'Close collaboration with commercial printing houses'
        ]
      },
      {
        title: 'Typical Project Scope',
        items: [
          'Phase 1: Dieline testing & structural mockups',
          'Phase 2: Label graphics design & typography selection',
          'Phase 3: Material specs and production sample tests',
          'Phase 4: Final print files prep & printer handoff'
        ]
      }
    ]
  },
  'ai-automation': {
    category: 'Design Systems & Engineering',
    title: 'AI Design Automation Workflows',
    desc: 'Stay ahead of the curve. We build bespoke design automation templates and workflows using AI tools and API scripts. We empower your in-house marketing and creative teams to multiply their content output while keeping brand consistency 100% intact.',
    cards: [
      {
        title: 'Core Deliverables',
        items: [
          'Structured Asset Generation Workflow Map',
          'Custom Figma Plugin templates or automation scripts',
          'AI Prompt guidelines & image generation models tuning',
          'Asset assembly templates for fast marketing deployment'
        ]
      },
      {
        title: 'Tools & Technologies',
        items: [
          'Figma API integrations',
          'Midjourney/Stable Diffusion model fine-tuning & parameters',
          'Dynamic visual layout builders (creative automation)',
          'Training guides for in-house designers & marketers'
        ]
      },
      {
        title: 'Typical Project Scope',
        items: [
          'Phase 1: Asset catalog & bottleneck identification workshops',
          'Phase 2: Custom automation scripts & template design',
          'Phase 3: Pilot testing of the creative automation loop',
          'Phase 4: Handoff training and post-launch optimization'
        ]
      }
    ]
  }
};

const projectDetails = {
  'medcare': {
    category: 'Healthcare · Brand Overhaul',
    title: 'MedCare Health Platform',
    desc: 'MedCare is a fast-growing digital health platform. We redesigned their visual identity, patient-facing application, and internal management panel to build trust and simplify medical data.',
    metrics: [
      { num: '3.2x', label: 'Trust Index Increase' },
      { num: '200%', label: 'Conversions Boost' },
      { num: '5 Weeks', label: 'Delivery Time' }
    ],
    cards: [
      {
        title: 'The Challenge',
        items: [
          'Existing UI was cluttered, scaring off new patients.',
          'Branding looked generic, lacking the authority required for healthcare services.',
          'Complex onboarding resulted in a 40% patient sign-up drop-off.'
        ]
      },
      {
        title: 'Our Strategy',
        items: [
          'Rebuilt the logo system around clear, professional healthcare emblems.',
          'Simplified the core app layout into a friendly, progressive form pattern.',
          'Crafted an enterprise-level Figma design system to align iOS, Android, and Web platforms.'
        ]
      },
      {
        title: 'Client Feedback',
        items: [
          '“Design Infiny understood our users immediately. The branding overhaul gave us the institutional look we needed, and the app conversions exceeded our projections.” — Dr. Amit R., Product Lead'
        ]
      }
    ]
  },
  'launchstack': {
    category: 'SaaS · UX Research & UI Design',
    title: 'LaunchStack Developer Platform',
    desc: 'LaunchStack provides developer tools for cloud setups. We audited their customer onboarding flow and redesigned their primary dashboard UX, boosting trial-to-paid conversion.',
    metrics: [
      { num: '60%', label: 'Drop-off Reduction' },
      { num: '45%', label: 'Trial Conversions' },
      { num: '4 Weeks', label: 'Delivery Time' }
    ],
    cards: [
      {
        title: 'The Challenge',
        items: [
          'Developers struggled to complete setup steps during onboarding.',
          'The UI looked dated, undermining credibility of their tech stacks.',
          'Key metrics were hidden in complex nested menu trees.'
        ]
      },
      {
        title: 'Our Strategy',
        items: [
          'Redesigned the onboarding wizard with progressive disclosure checkpoints.',
          'Built a developer-centric sleek dark mode layout emphasizing quick commands.',
          'Designed clear, real-time visual indicator charts on the main console dashboard.'
        ]
      },
      {
        title: 'Client Feedback',
        items: [
          '“Our user drop-off during installation was slashed by more than half. Subash and his team delivered outstanding developer-centric UI.” — Vikram S., CTO'
        ]
      }
    ]
  },
  'orgo-foods': {
    category: 'FMCG · Organic Product Packaging',
    title: 'Orgo Foods Packaging System',
    desc: 'Orgo Foods delivers premium organic snacks. We developed a tactical, color-coded packaging system using eco-friendly design components that stood out in busy supermarket aisles.',
    metrics: [
      { num: '45%', label: 'Retail Sales Increase' },
      { num: '100%', label: 'Recyclable Materials' },
      { num: '3 Weeks', label: 'Delivery Time' }
    ],
    cards: [
      {
        title: 'The Challenge',
        items: [
          'Organic snacks space is saturated; products look visually identical.',
          'Customers couldn’t distinguish food flavors easily from previous labels.',
          'Packaging materials didn’t reflect the brand’s eco-friendly message.'
        ]
      },
      {
        title: 'Our Strategy',
        items: [
          'Developed vibrant, hand-drawn vector illustrations representing core ingredients.',
          'Created a strict color-coded layout system for instant flavor classification.',
          'Consulted on textured matte kraft paper for a high-quality tactile feel.'
        ]
      },
      {
        title: 'Client Feedback',
        items: [
          '“Sales in local grocery lines grew by 45% in month one. The packaging tells customers exactly who we are before they even taste the snack.” — Neha G., Director'
        ]
      }
    ]
  },
  'ideaforge': {
    category: 'E-Commerce · Brand & Web Design',
    title: 'IdeaForge D2C Store',
    desc: 'IdeaForge is a modern smart home gadgets brand. We crafted their complete visual identity and custom e-commerce web storefront optimized for high conversion rates.',
    metrics: [
      { num: '2.1x', label: 'Conversion Rate' },
      { num: '30%', label: 'Average Order Value' },
      { num: '4 Weeks', label: 'Delivery Time' }
    ],
    cards: [
      {
        title: 'The Challenge',
        items: [
          'Web store had slow loading times and boring checkout forms.',
          'Visual assets failed to explain gadget features properly.',
          'Branding lacked premium feel needed to justify higher pricing.'
        ]
      },
      {
        title: 'Our Strategy',
        items: [
          'Redesigned the D2C layout emphasizing large imagery and high-contrast styling.',
          'Built custom interactive gadget simulators using clean SVG graphics.',
          'Streamlined the checkout journey into a unified, clean single-page form.'
        ]
      },
      {
        title: 'Client Feedback',
        items: [
          '“Our sales numbers doubled in the first quarter post-launch. The user experience is smooth and truly premium.” — Subash C., Founder'
        ]
      }
    ]
  }
};

/* ─── SIDE DRAWER INTERACTIVE LOGIC (PROGRESSIVE DISCLOSURE) ── */
(function initDrawers() {
  const overlay = document.getElementById('sideDrawerOverlay');
  const drawer  = document.getElementById('sideDrawer');
  const content = document.getElementById('drawerContent');
  const closeBtn = document.getElementById('drawerClose');
  if (!overlay || !drawer || !content || !closeBtn) return;

  function openDrawer(htmlContent) {
    content.innerHTML = htmlContent;
    overlay.classList.add('active');
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    overlay.classList.remove('active');
    drawer.classList.remove('active');
    document.body.style.overflow = '';
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      content.innerHTML = ''; // reset content after animation completes
    }, 500);
  }

  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  
  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // Services Cards Click Handlers
  const serviceCards = document.querySelectorAll('.service-card[data-service]');
  serviceCards.forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    card.addEventListener('click', () => {
      const key = card.getAttribute('data-service');
      const data = servicesDetails[key];
      if (!data) return;

      const html = `
        <div class="drawer-section-title">${data.category}</div>
        <h3 class="drawer-title">${data.title}</h3>
        <p class="drawer-desc">${data.desc}</p>
        <div class="drawer-grid">
          ${data.cards.map(c => `
            <div class="drawer-card">
              <h4 class="drawer-card-title">${c.title}</h4>
              <ul class="drawer-list">
                ${c.items.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div style="margin-top: var(--space-8)">
          <a href="#contact" class="btn-primary" style="display:inline-flex; width:100%; justify-content:center" id="drawerCtaBtn">
            Inquire About This Service
          </a>
        </div>
      `;
      openDrawer(html);
      
      // Bind direct click to contact form scroll on CTA inside drawer
      const dCta = document.getElementById('drawerCtaBtn');
      if (dCta) {
        dCta.addEventListener('click', (ev) => {
          closeDrawer();
          setTimeout(() => {
            const target = document.querySelector('#contact');
            if (target) {
              const offset = 80;
              const top = target.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }, 350);
        });
      }
    });
  });

  // Work Cards Click Handlers
  const workCards = document.querySelectorAll('.work-card[data-project]');
  workCards.forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    card.addEventListener('click', () => {
      const key = card.getAttribute('data-project');
      const data = projectDetails[key];
      if (!data) return;

      const html = `
        <div class="drawer-section-title">${data.category}</div>
        <h3 class="drawer-title">${data.title}</h3>
        <p class="drawer-desc">${data.desc}</p>
        
        <div class="drawer-section-title">Key Performance Indicators</div>
        <div class="drawer-metrics">
          ${data.metrics.map(m => `
            <div class="drawer-metric">
              <div class="drawer-metric-num">${m.num}</div>
              <div class="drawer-metric-label">${m.label}</div>
            </div>
          `).join('')}
        </div>

        <div class="drawer-grid">
          ${data.cards.map(c => `
            <div class="drawer-card">
              <h4 class="drawer-card-title">${c.title}</h4>
              <ul class="drawer-list">
                ${c.items.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div style="margin-top: var(--space-8)">
          <a href="#contact" class="btn-primary" style="display:inline-flex; width:100%; justify-content:center" id="drawerCtaWorkBtn">
            Collaborate on a Similar Project
          </a>
        </div>
      `;
      openDrawer(html);

      const dCta = document.getElementById('drawerCtaWorkBtn');
      if (dCta) {
        dCta.addEventListener('click', (ev) => {
          closeDrawer();
          setTimeout(() => {
            const target = document.querySelector('#contact');
            if (target) {
              const offset = 80;
              const top = target.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }, 350);
        });
      }
    });
  });
})();

/* ─── FOUNDER BIO EXPANDABLE LOGIC ───────────────────────────── */
(function initFounderBio() {
  const wrapper = document.getElementById('founderMoreContent');
  const btn     = document.getElementById('founderReadMoreBtn');
  if (!wrapper || !btn) return;

  btn.addEventListener('click', () => {
    const isExpanded = wrapper.classList.toggle('expanded');
    btn.classList.toggle('active', isExpanded);
    
    const span = btn.querySelector('span');
    if (span) {
      span.textContent = isExpanded ? 'Show Less Story' : 'Read Full Story';
    }
  });
})();
