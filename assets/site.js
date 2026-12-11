/* Alomato — shared progressive enhancements */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal sections only when JavaScript is available. */
  const revealItems = [...document.querySelectorAll('.reveal')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(el => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach(el => revealObserver.observe(el));
  }

  /* Header state, reading progress and active section. */
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const navLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const sectionTargets = navLinks
    .map(link => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);
  let scrollQueued = false;

  function updateScrollState() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const y = window.scrollY || doc.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress) progress.style.transform = `scaleX(${Math.min(1, y / max)})`;

    let current = '';
    sectionTargets.forEach(section => {
      if (section.getBoundingClientRect().top <= 190) current = section.id;
    });
    if (y + window.innerHeight >= doc.scrollHeight - 8 && sectionTargets.length) {
      current = sectionTargets[sectionTargets.length - 1].id;
    }
    navLinks.forEach(link => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollQueued = false;
  }

  function queueScrollUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScrollState);
  }
  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  window.addEventListener('resize', queueScrollUpdate, { passive: true });
  updateScrollState();

  /* Mobile navigation. */
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('primary-menu');
  if (toggle && menu) {
    const setMenu = (open, restoreFocus = false) => {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (restoreFocus && !open) toggle.focus();
    };
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
    }, { passive: true });
  }

  /* Hero workflow console: a real, clickable demo rather than a decorative loop. */
  const steps = [...document.querySelectorAll('.flow-step')];
  const eventLabel = document.querySelector('[data-stage-label]');
  const eventTitle = document.querySelector('[data-stage-title]');
  const eventCopy = document.querySelector('[data-stage-copy]');
  const incoming = document.querySelector('[data-chat-in]');
  const outgoing = document.querySelector('[data-chat-out]');
  let activeStep = 0;
  let userControlled = false;

  function activateStep(index) {
    if (!steps.length) return;
    activeStep = (index + steps.length) % steps.length;
    const step = steps[activeStep];
    steps.forEach((item, i) => {
      const active = i === activeStep;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (eventLabel) eventLabel.textContent = step.dataset.label || '';
    if (eventTitle) eventTitle.textContent = step.dataset.title || '';
    if (eventCopy) eventCopy.textContent = step.dataset.copy || '';
    if (incoming) incoming.textContent = step.dataset.in || '';
    if (outgoing) outgoing.textContent = step.dataset.out || '';
  }

  if (steps.length) {
    activateStep(0);
    steps.forEach((step, index) => {
      step.addEventListener('click', () => {
        userControlled = true;
        activateStep(index);
      });
    });
    const consoleRegion = document.querySelector('.console-wrap');
    if (consoleRegion) {
      consoleRegion.addEventListener('focusin', () => { userControlled = true; });
    }
    if (!reduceMotion) {
      window.setInterval(() => {
        if (document.hidden || userControlled) return;
        activateStep(activeStep + 1);
      }, 4200);
    }
  }

  /* Soft pointer-following light on premium cards. */
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.spotlight').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  /* Keep the copyright current without touching the source every year. */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });
})();
