/* ═══════════════════════════════════════════════════════════
   Microbiome Timeline — Scroll Interactions
   Each .panel fades in when it enters the viewport.
   A dot-navigation on the left tracks your position.
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Panel & dot data ──────────────────────────────────────
  const PANELS = [
    { id: 'hero',             label: 'Intro'                      },
    { id: 'what-is',          label: 'Microbiome'                 },
    { id: 'why-care',         label: 'Why It Matters'             },
    { id: 'challenges',       label: 'Data Challenges'            },
    // Approach 1
    { id: 'approach1-intro',   label: 'Approach 1: Overview'      },
    { id: 'approach1-how',     label: 'Approach 1: How It Works'  },
    { id: 'approach1-results', label: 'Approach 1: Results'       },
    // Approach 2
    { id: 'approach2-intro',   label: 'Approach 2: Overview'      },
    { id: 'approach2-how',     label: 'Approach 2: How It Works'  },
    { id: 'approach2-results', label: 'Approach 2: Results'       },
    // Approach 3
    { id: 'approach3-intro',   label: 'Approach 3: Overview'      },
    { id: 'approach3-how',     label: 'Approach 3: How It Works'  },
    { id: 'approach3-results', label: 'Approach 3: Results'       },
    // Final
    { id: 'comparison',        label: 'Head-to-Head Comparison'   },
    { id: 'atlas',             label: 'Atlas Platform'            },
  ];

  // Colour groups for dot clusters
  const DOT_COLORS = {
    'approach1-intro':   '#4ade80',
    'approach1-how':     '#4ade80',
    'approach1-results': '#4ade80',
    'approach2-intro':   '#60a5fa',
    'approach2-how':     '#60a5fa',
    'approach2-results': '#60a5fa',
    'approach3-intro':   '#c084fc',
    'approach3-how':     '#c084fc',
    'approach3-results': '#c084fc',
  };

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

      // Tint dots by approach group
      if (DOT_COLORS[id]) {
        dot.style.setProperty('--dot-accent', DOT_COLORS[id]);
        dot.classList.add('approach-dot');
      }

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
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          const children = entry.target.querySelectorAll(
            '.care-card, .challenge-item, .how-step, .result-big, .ao-card, .feature-list li'
          );
          children.forEach((el, i) => {
            el.style.transitionDelay = `${0.08 + i * 0.07}s`;
            el.classList.add('child-reveal');
          });
        }
      });
    }, options);

    document.querySelectorAll('.panel').forEach(panel => observer.observe(panel));
  }

  // ── Active dot tracking ───────────────────────────────────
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

    dots[0] && dots[0].classList.add('active');
  }

  // ── Inject stagger CSS ────────────────────────────────────
  function injectChildRevealCSS() {
    const style = document.createElement('style');
    style.textContent = `
      .care-card, .challenge-item, .how-step,
      .result-big, .ao-card, .feature-list li {
        opacity: 0;
        transform: translateY(18px);
        transition: opacity 0.45s ease, transform 0.45s ease;
      }
      .child-reveal {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
      /* Approach-tinted dots */
      .progress-dot.approach-dot {
        border-color: color-mix(in srgb, var(--dot-accent) 40%, transparent);
      }
      .progress-dot.approach-dot.active {
        background: var(--dot-accent);
        border-color: var(--dot-accent);
        box-shadow: 0 0 8px var(--dot-accent);
      }
    `;
    document.head.appendChild(style);
  }

  // ── Keyboard arrow navigation ─────────────────────────────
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

  // ── Reduced motion ────────────────────────────────────────
  function respectReducedMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
    const hero = document.getElementById('hero');
    if (hero) setTimeout(() => hero.classList.add('visible'), 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
