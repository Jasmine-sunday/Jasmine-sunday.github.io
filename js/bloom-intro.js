(() => {
  const intro = document.querySelector('.bloom-intro');
  const stage = document.querySelector('.hero-scroll-stage');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!intro || !stage || reducedMotion) return;
  const mobileIntro = window.matchMedia('(max-width: 850px)').matches;

  // The home intro is a scroll-driven sequence, so always begin it at the top
  // on a fresh or restored visit. Keep hash links intact for in-page navigation.
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  if (!window.location.hash && window.scrollY > 0) window.scrollTo(0, 0);

  const maskSupported = window.CSS && (
    CSS.supports('mask-image', 'radial-gradient(circle at center, transparent, #000)') ||
    CSS.supports('-webkit-mask-image', 'radial-gradient(circle at center, transparent, #000)')
  );
  if (!maskSupported) {
    intro.remove();
    return;
  }
  const flowerFace = intro.querySelector('.pc-flower-face');
  if (!flowerFace) return;
  const stageDocumentTop = stage.getBoundingClientRect().top + window.scrollY;
  const mobileRevealStartedAt = performance.now();
  const mobileRevealDuration = 1100;

  const getRevealDistance = () => {
    const distance = Number.parseFloat(getComputedStyle(stage).getPropertyValue('--intro-reveal-distance'));
    return Number.isFinite(distance) && distance > 0 ? distance : 1100;
  };

  const updateReveal = () => {
    // On phones, reveal automatically so visitors do not have to scroll past
    // the header and the start of the homepage to finish the animation.
    const scrolledThroughStage = stageDocumentTop - stage.getBoundingClientRect().top;
    const progress = mobileIntro
      ? Math.min(1, Math.max(0, (performance.now() - mobileRevealStartedAt) / mobileRevealDuration))
      : Math.min(1, Math.max(0, scrolledThroughStage / getRevealDistance()));
    intro.style.setProperty('--flower-zoom', (1 + progress * 5).toFixed(3));
    const face = flowerFace.getBoundingClientRect();
    const centerX = face.left + face.width / 2;
    const centerY = face.top + face.height / 2;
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
    window.scrollTo(0, 0);
    scheduleReveal();
  });
  if (mobileIntro) {
    const animateMobileReveal = () => {
      updateReveal();
      if (performance.now() - mobileRevealStartedAt < mobileRevealDuration) {
        window.requestAnimationFrame(animateMobileReveal);
      } else {
        intro.remove();
      }
    };
    animateMobileReveal();
  } else {
    updateReveal();
  }
})();
