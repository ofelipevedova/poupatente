'use strict';

function initCtaBanner() {
  const banners = document.querySelectorAll('.cta-banner');
  if (!banners.length) return;
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  banners.forEach((banner) => {
    const panel = banner.querySelector('.cta-banner__panel');
    const title = banner.querySelector('.cta-banner__title');
    const description = banner.querySelector('.cta-banner__description');
    const actions = banner.querySelectorAll('.cta-banner__button');

    gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: 'top 84%',
        once: true
      }
    })
      .fromTo(panel,
        { y: 28, scale: 0.985, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.82, ease: 'power3.out' }
      )
      .fromTo(title,
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.62, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(description,
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out' },
        '-=0.42'
      )
      .fromTo(actions,
        { x: 14, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.58, stagger: 0.08, ease: 'power3.out' },
        '-=0.46'
      );
  });
}
