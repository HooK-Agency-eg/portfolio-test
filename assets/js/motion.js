/* ============================================================================
   motion.js — the movement on the public pages.

   Three layers, each one optional:
     1. Lenis    smooth wheel scrolling on a desktop pointer.
     2. GSAP     the pinned About block, the light parallax, the slider drift.
     3. Reveals  native scroll-driven CSS where the browser has it, an
                 IntersectionObserver where it does not.

   Nothing here changes what the page says or where anything sits at rest, and
   nothing runs when the visitor asks for reduced motion. If a script is
   missing, the page simply holds still.
   ========================================================================== */
(function () {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const wide = () => innerWidth >= 901;
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const isAdminPage = () => body.dataset.page === 'money' || body.dataset.page === 'dashboard' || body.dataset.page === 'clients';

  /* ---------- 1. reveals ----------
     A browser that can drive an animation from the scroll position does the
     whole job in motion.css. Everyone else gets the same fade, one element at
     a time, from here. */
  const nativeReveal = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
  function watchReveals() {
    const items = [...document.querySelectorAll('[data-reveal]')];
    if (!items.length) return;
    if (nativeReveal || reduce.matches || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-in'));
      return;
    }
    html.classList.add('reveal-js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(el => io.observe(el));
  }

  /* ---------- 2. smooth scrolling ----------
     Desktop pointer only: a phone keeps the browser's own scroll, which is
     what a thumb expects. Off for reduced motion and on the panel pages. */
  let lenis = null;
  function startLenis() {
    if (!window.Lenis || lenis || reduce.matches || !fine.matches || isAdminPage()) return;
    try {
      lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.6 });
      window.__lenis = lenis;
      if (gsap && ST) {
        lenis.on('scroll', ST.update);
        gsap.ticker.add(t => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
      /* anchor links still land in the right place, just smoothly */
      document.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -70, duration: 1.1 });
      });
    } catch (e) { lenis = null; }
  }
  function stopLenis() {
    if (!lenis) return;
    try { lenis.destroy(); } catch (e) {}
    lenis = null;
    window.__lenis = null;
  }

  /* ---------- 3. GSAP ---------- */
  const triggers = [];
  function killTriggers() {
    triggers.splice(0).forEach(t => { try { t.kill(); } catch (e) {} });
    if (window.ScrollTrigger) {
      try { ScrollTrigger.getAll().forEach(t => t.kill()); } catch (e) {}
    }
  }

  function parallax() {
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const amount = parseFloat(el.dataset.parallax) || 6;
      const tween = gsap.fromTo(el, { yPercent: -amount }, {
        yPercent: amount, ease: 'none',
        scrollTrigger: { trigger: el.closest('[data-parallax-scope]') || el, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      });
      triggers.push(tween.scrollTrigger);
    });
  }

  /* the slider drifts a little against the page while the hero scrolls away */
  function heroDrift() {
    const hero = document.getElementById('hero');
    const fan = document.getElementById('fan');
    if (!hero || !fan || !hero.offsetParent) return;
    triggers.push(gsap.to(fan, {
      yPercent: -9, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 }
    }).scrollTrigger);
    const copy = document.querySelector('.hero .sldtop');
    if (copy) triggers.push(gsap.to(copy, {
      yPercent: -22, opacity: 0.35, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 }
    }).scrollTrigger);
  }

  /* the About block holds still for a moment while its words rise */
  function pinAbout() {
    const sec = document.querySelector('.aboutteaser');
    if (!sec || !wide()) return;
    const inner = sec.querySelector('.aboutteaserwrap');
    if (!inner) return;
    const pin = ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=62%', pin: true, pinSpacing: true, anticipatePin: 1 });
    triggers.push(pin);
    triggers.push(gsap.to(inner, {
      yPercent: -30, ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: '+=62%', scrub: true }
    }).scrollTrigger);
  }

  function buildGsap() {
    if (!gsap || !ST || reduce.matches || isAdminPage()) return;
    killTriggers();
    try {
      gsap.registerPlugin(ST);
      parallax();
      if (document.getElementById('hero')) heroDrift();
      pinAbout();
      ST.refresh();
    } catch (e) { killTriggers(); }
  }

  function refresh() {
    if (window.ScrollTrigger) { try { ScrollTrigger.refresh(); } catch (e) {} }
  }

  /* ---------- wiring ---------- */
  function boot() {
    watchReveals();
    startLenis();
    buildGsap();
    /* the gallery and the slider are filled from the API after this file runs:
       the page's own scripts announce it, and the measurements are taken again */
    document.addEventListener('pf:ready', () => { refresh(); }, { passive: true });
    document.addEventListener('pf:slide', () => {}, { passive: true });
    addEventListener('load', () => { refresh(); }, { once: true });
    addEventListener('pageshow', e => { if (e.persisted) refresh(); });
    let rz;
    addEventListener('resize', () => {
      clearTimeout(rz);
      rz = setTimeout(() => { killTriggers(); buildGsap(); }, 220);
    }, { passive: true });
    /* the system setting can change while the page is open */
    const onMotionChange = () => {
      if (reduce.matches) { stopLenis(); killTriggers(); }
      else { startLenis(); buildGsap(); }
      watchReveals();
    };
    if (reduce.addEventListener) reduce.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refresh();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
