(() => {
  const carousel = document.querySelector('.home-carousel');
  if (!carousel || !window.Swiper) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  new window.Swiper(carousel, {
    loop: true,
    speed: reducedMotion ? 0 : 650,
    autoplay: reducedMotion ? false : {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    keyboard: { enabled: true, onlyInViewport: true },
    pagination: {
      el: carousel.querySelector('.swiper-pagination'),
      clickable: true
    },
    navigation: {
      nextEl: carousel.querySelector('.swiper-button-next'),
      prevEl: carousel.querySelector('.swiper-button-prev')
    },
    a11y: {
      prevSlideMessage: 'Previous featured project',
      nextSlideMessage: 'Next featured project',
      paginationBulletMessage: 'Go to featured project {{index}}'
    }
  });
})();
