(() => {
  const intro = document.querySelector('.bloom-intro');
  if (!intro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

  const updateReveal = () => {
    const revealDistance = window.innerWidth <= 850 ? 900 : 1100;
    const progress = Math.min(1, Math.max(0, window.scrollY / revealDistance));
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
  updateReveal();
})();
