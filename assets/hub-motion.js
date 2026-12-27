(function () {
  'use strict';
  const root = document.documentElement;
  const reduced = Boolean(
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Scroll parallax variable (--scroll-y)
  if (!reduced) {
    let rafId = 0;
    const syncScroll = () => {
      rafId = 0;
      const y = Math.min(1800, window.scrollY || root.scrollTop || 0);
      root.style.setProperty('--scroll-y', y.toFixed(1) + 'px');
    };
    window.addEventListener('scroll', () => {
      if (!rafId) rafId = requestAnimationFrame(syncScroll);
    }, { passive: true });
    syncScroll();

    // Subtle pointer parallax on hero book illustration (desktop pointer only)
    const hero = document.querySelector('.hero');
    if (hero && typeof window.matchMedia === 'function' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let heroRaf = 0;
      let tx = 0;
      let ty = 0;
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        tx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
        ty = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
        if (!heroRaf) {
          heroRaf = requestAnimationFrame(() => {
            heroRaf = 0;
            hero.style.setProperty('--px', tx.toFixed(1) + 'px');
            hero.style.setProperty('--py', ty.toFixed(1) + 'px');
          });
        }
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--px', '0px');
        hero.style.setProperty('--py', '0px');
      }, { passive: true });
    }
  }

  // Scroll reveal for subject cards
  const cards = Array.from(document.querySelectorAll('.shelf a'));
  if (!cards.length) return;
  cards.forEach((card, i) => {
    card.style.setProperty('--stagger', String(i));
  });

  if (reduced || typeof IntersectionObserver !== 'function') {
    cards.forEach((c) => c.classList.add('is-visible'));
    return;
  }

  document.body.classList.add('hub-motion-ready');
  const vh = window.innerHeight || 800;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.05 });

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < vh * 0.98) card.classList.add('is-visible');
    else io.observe(card);
  });
})();
