(() => {
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const updateOffset = () => document.documentElement.style.setProperty('--site-offset', (siteHeader.offsetHeight + 12) + 'px');
    updateOffset();
    if ('ResizeObserver' in window) new ResizeObserver(updateOffset).observe(siteHeader);
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.createElement('div');
  progress.className = 'scroll-progress-track';
  progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-label', 'Page reading progress');
  progress.setAttribute('aria-valuemin', '0');
  progress.setAttribute('aria-valuemax', '100');
  const progressBar = document.createElement('span');
  progressBar.className = 'scroll-progress-bar';
  progress.append(progressBar);
  document.body.prepend(progress);

  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.title = 'Back to top';
  backToTop.textContent = '↑';
  document.body.append(backToTop);
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  const updateScrollDetails = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progressBar.style.width = `${percentage}%`;
    progress.setAttribute('aria-valuenow', `${Math.round(percentage)}`);
    document.body.classList.toggle('is-scrolling', window.scrollY > 8);
    backToTop.classList.toggle('is-visible', window.scrollY > 520);
  };
  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      updateScrollDetails();
      scrollFrame = 0;
    });
  }, { passive: true });
  window.addEventListener('resize', updateScrollDetails, { passive: true });
  updateScrollDetails();

  if (reducedMotion) return;

  const staggerGroups = [
    '.home-cards > .home-card', '.project-list > .project-card', '.timeline > article',
    '.credential-grid > .credential-card', '.volunteer-gallery > figure',
    '.competition-gallery > figure', '.impact-gallery > figure'
  ];
  staggerGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
    });
  });

  const revealTargets = new Set(document.querySelectorAll([
    'main > section', '.home-card', '.project-card', '.timeline > article',
    '.credential-card', '.volunteer-gallery figure', '.competition-photo',
    '.impact-project', '.impact-gallery figure'
  ].join(',')));
  const targets = [...revealTargets];
  if (!('IntersectionObserver' in window)) {
    targets.forEach(target => target.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  targets.forEach((target, index) => {
    target.classList.add('scroll-reveal');
    if (index % 2 === 1) target.classList.add(index % 4 === 1 ? 'reveal-from-left' : 'reveal-from-right');
    revealObserver.observe(target);
  });
})();
