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
  const bloomLockup = intro.querySelector('.bloom-lockup');
  const mascotFrame = intro.querySelector('.bloom-mascot-frame');
  let mascotProgress = null;
  let outerTouchY = null;
  let revealRequested = false;
  let revealStartedAt = null;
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
    const pageProgress = Math.min(1, Math.max(0, scrolledThroughStage / getRevealDistance()));
    const progress = mascotProgress === null ? pageProgress : mascotProgress;
    bloomLockup?.classList.toggle('is-zooming', progress > 0.06);
    window.__bloomProgress = progress;
    window.dispatchEvent(new CustomEvent('bloom:progress', { detail: { progress } }));
    const flowerBounds = flower.getBoundingClientRect();
    const centerX = flowerBounds.left + flowerBounds.width / 2;
    const centerY = flowerBounds.top + flowerBounds.height / 2;
    const maxRadius = Math.hypot(Math.max(centerX, window.innerWidth - centerX), Math.max(centerY, window.innerHeight - centerY));
    const revealProgress = revealStartedAt === null ? 0 : Math.min(1, (performance.now() - revealStartedAt) / 360);
    const easedReveal = 1 - Math.pow(1 - revealProgress, 3);
    const radius = maxRadius * easedReveal;
    intro.style.setProperty('--center-x', `${centerX}px`);
    intro.style.setProperty('--center-y', `${centerY}px`);
    intro.style.setProperty('--center-open', `${radius}px`);
    intro.classList.toggle('is-closed', revealProgress <= 0);
    intro.classList.toggle('is-revealed', revealProgress >= 1);
    stage.classList.toggle('is-intro-revealed', revealProgress >= 1);
    if (revealProgress > 0 && revealProgress < 1) scheduleReveal();
  };

  let frame = 0;
  const scheduleReveal = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      updateReveal();
      frame = 0;
    });
  };

  window.addEventListener('message', event => {
    if (event.source !== mascotFrame?.contentWindow) return;
    if (event.data?.type === 'coder-jasmine-run-complete') {
      if (mascotProgress >= 0.999 && revealStartedAt === null) {
        revealRequested = true;
        revealStartedAt = performance.now();
        scheduleReveal();
      }
      return;
    }
    if (event.data?.type !== 'coder-jasmine-progress') return;
    mascotProgress = Math.max(0, Math.min(1, Number(event.data.progress) || 0));
    scheduleReveal();
  });
  window.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || mascotProgress < 0.999 || revealStartedAt !== null) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target.tagName))) return;
    event.preventDefault();
    mascotFrame?.contentWindow?.postMessage({ type: 'coder-jasmine-run' }, '*');
  });
  window.addEventListener('wheel', event => {
    if (!mascotFrame || mascotProgress < 0.999 || window.scrollY > 1) return;
    if (event.deltaY >= 0) return;
    event.preventDefault(); mascotFrame.style.pointerEvents = 'auto';
    mascotFrame.contentWindow?.postMessage({ type: 'coder-jasmine-wheel', deltaY: event.deltaY }, '*');
  }, { passive: false });
  window.addEventListener('touchstart', event => { if (mascotProgress >= 0.999 && window.scrollY <= 1 && event.touches.length) outerTouchY=event.touches[0].clientY; }, {passive:true});
  window.addEventListener('touchmove', event => {
    if (!mascotFrame || mascotProgress < 0.999 || window.scrollY > 1 || outerTouchY===null || !event.touches.length) return;
    const nextY=event.touches[0].clientY,deltaY=outerTouchY-nextY;outerTouchY=nextY;
    if(deltaY>=0)return;
    event.preventDefault();mascotFrame.style.pointerEvents='auto';mascotFrame.contentWindow?.postMessage({type:'coder-jasmine-wheel',deltaY:deltaY*1.1},'*');
  },{passive:false});
  window.addEventListener('touchend',()=>{outerTouchY=null;},{passive:true});

  window.addEventListener('scroll', scheduleReveal, { passive: true });
  window.addEventListener('resize', scheduleReveal, { passive: true });
  window.addEventListener('pageshow', event => {
    if (!event.persisted || window.location.hash) return;
    scrollToTopInstantly();
    scheduleReveal();
  });
  updateReveal();
})();
