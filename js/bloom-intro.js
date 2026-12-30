(() => {
  const intro = document.querySelector('.bloom-intro');
  const stage = document.querySelector('.hero-scroll-stage');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!intro || !stage || reducedMotion) return;
  const scrollToTopInstantly = () => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  };

  // The home intro is a scroll-driven sequence, so always begin it at the top
  // on a fresh or restored visit. Keep hash links intact for in-page navigation.
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  if (!window.location.hash && window.scrollY > 0) scrollToTopInstantly();

  const maskSupported = window.CSS && (
    CSS.supports('mask-image', 'radial-gradient(circle at center, transparent, #000)') ||
    CSS.supports('-webkit-mask-image', 'radial-gradient(circle at center, transparent, #000)')
  );
  if (!maskSupported) {
    intro.remove();
    return;
  }
  const flower = intro.querySelector('.bloom-flower');
  if (!flower) return;
  const stageDocumentTop = stage.getBoundingClientRect().top + window.scrollY;
  const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
  const revealStart = stageDocumentTop - headerHeight;

  const getRevealDistance = () => {
    const distance = Number.parseFloat(getComputedStyle(stage).getPropertyValue('--intro-reveal-distance'));
    return Number.isFinite(distance) && distance > 0 ? distance : 1100;
  };

  const updateReveal = () => {
    // The outer stage stays taller than the pinned hero until the bloom finishes.
    const scrolledThroughStage = window.scrollY - revealStart;
    const progress = Math.min(1, Math.max(0, scrolledThroughStage / getRevealDistance()));
    intro.style.setProperty('--flower-zoom', (1 + progress * 5).toFixed(3));
    const flowerBounds = flower.getBoundingClientRect();
    const centerX = flowerBounds.left + flowerBounds.width / 2;
    const centerY = flowerBounds.top + flowerBounds.height / 2;
    const radius = Math.hypot(Math.max(centerX, window.innerWidth - centerX), Math.max(centerY, window.innerHeight - centerY)) * progress;
    intro.style.setProperty('--center-x', `${centerX}px`);
    intro.style.setProperty('--center-y', `${centerY}px`);
    intro.style.setProperty('--center-open', `${radius}px`);
    intro.classList.toggle('is-closed', progress <= 0);
  };

  let frame = 0;
  const scheduleReveal = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      updateReveal();
      frame = 0;
    });
  };

  window.addEventListener('scroll', scheduleReveal, { passive: true });
  window.addEventListener('resize', scheduleReveal, { passive: true });
  window.addEventListener('pageshow', event => {
    if (!event.persisted || window.location.hash) return;
    scrollToTopInstantly();
    scheduleReveal();
  });
  updateReveal();
})();
