/* ═══════════════════════════════════════════════════════════
   Microbiome Timeline — Scroll Interactions
   Each .panel fades in when it enters the viewport.
   A dot-navigation on the left tracks your position.
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Panel & dot data ──────────────────────────────────────
  const PANELS = [
    { id: 'hero',       label: 'Intro'            },
    { id: 'what-is',    label: 'Microbiome'       },
    { id: 'why-care',   label: 'Why It Matters'   },
    { id: 'challenges', label: 'Data Challenges'  },
    { id: 'method',     label: 'Contrastive Learning' },
    { id: 'transfer',   label: 'Transfer Learning' },
    { id: 'results',    label: 'Results'          },
    { id: 'atlas',      label: 'Atlas Platform'   },
  ];

  // ── Build progress nav ────────────────────────────────────
  function buildProgressNav() {
    const track = document.createElement('nav');
    track.className = 'progress-track';
    track.setAttribute('aria-label', 'Page sections');

    PANELS.forEach(({ id, label }) => {
      const dot = document.createElement('button');
      dot.className = 'progress-dot';
      dot.dataset.target = id;
      dot.setAttribute('title', label);
      dot.setAttribute('aria-label', label);
      dot.addEventListener('click', () => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
      track.appendChild(dot);
    });

    document.body.appendChild(track);
    return track;
  }

  // ── Intersection observer for panel reveals ───────────────
  function setupRevealObserver() {
    const options = {
      threshold: 0.18,     // panel needs 18% visible to trigger
      rootMargin: '0px 0px -60px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // stagger child elements inside the panel
          const children = entry.target.querySelectorAll(
            '.care-card, .challenge-item, .method-step, .result-stat, .feature-list li'
          );
          children.forEach((el, i) => {
            el.style.transitionDelay = `${0.1 + i * 0.08}s`;
            el.classList.add('child-reveal');
          });
        }
      });
    }, options);

    document.querySelectorAll('.panel').forEach(panel => observer.observe(panel));
  }

  // ── Active dot tracking with scroll position ──────────────
  function setupActiveTracking(track) {
    const dots = track ? [...track.querySelectorAll('.progress-dot')] : [];
    if (!dots.length) return;

    function getActivePanelIndex() {
      const midY = window.scrollY + window.innerHeight * 0.45;
      let closest = 0;
      let closestDist = Infinity;

      PANELS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const center = top + el.offsetHeight * 0.5;
        const dist = Math.abs(center - midY);
        if (dist < closestDist) { closestDist = dist; closest = i; }
      });
      return closest;
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const active = getActivePanelIndex();
          dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Set initial state
    dots[0] && dots[0].classList.add('active');
  }

  // ── Child-reveal CSS (injected once) ─────────────────────
  function injectChildRevealCSS() {
    const style = document.createElement('style');
    style.textContent = `
      .care-card,
      .challenge-item,
      .method-step,
      .result-stat,
      .feature-list li {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
      }
      .child-reveal {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(style);
  }

  // ── Keyboard navigation (arrow keys) ─────────────────────
  function setupKeyboardNav() {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();

      const midY = window.scrollY + window.innerHeight * 0.5;
      let currentIndex = 0;

      PANELS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= midY) currentIndex = i;
      });

      const nextIndex = e.key === 'ArrowDown'
        ? Math.min(currentIndex + 1, PANELS.length - 1)
        : Math.max(currentIndex - 1, 0);

      const target = document.getElementById(PANELS[nextIndex].id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── Reduced motion check ──────────────────────────────────
  function respectReducedMotion() {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      document.querySelectorAll('.panel').forEach(p => p.classList.add('visible'));
    }
  }

  // ── Init ──────────────────────────────────────────────────
  function init() {
    injectChildRevealCSS();
    const track = buildProgressNav();
    setupRevealObserver();
    setupActiveTracking(track);
    setupKeyboardNav();
    respectReducedMotion();

    // Hero is always immediately visible
    const hero = document.getElementById('hero');
    if (hero) {
      setTimeout(() => hero.classList.add('visible'), 100);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
