'use strict';

function initIndustrialDesignGSAP() {
  if (!document.querySelector('.industrial-design-page')) return;
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // GSAP presente desativa o revelador global. Mantemos as entradas leves das
  // outras seções da página com o mesmo observador já utilizado no projeto.
  const revealElements = document.querySelectorAll('.industrial-design-page .reveal');
  if (revealElements.length) {
    document.documentElement.classList.add('reveal-ready');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('active', entry.isIntersecting));
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const audienceSection = document.querySelector('.design-audience');
  if (audienceSection) {
    const audienceTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: audienceSection,
        start: 'top 82%',
        once: true
      }
    });

    audienceTimeline
      .fromTo('.design-audience__background',
        { opacity: 0.72 },
        { opacity: 1, duration: 0.75, ease: 'power2.out' }
      )
      .fromTo('.design-audience h2',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
        '-=0.92'
      )
      .fromTo('.design-audience__eyebrow, .design-audience__support',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.72, ease: 'power3.out' },
        '-=0.78'
      )
      .fromTo('.design-audience__card',
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.62, ease: 'power2.out' },
        '-=0.46'
      );
  }

  const reasonsSection = document.querySelector('.design-reasons');
  if (reasonsSection) {
    const reasonsIntro = reasonsSection.querySelector('.design-reasons__intro');
    const reasonsEyebrow = reasonsSection.querySelector('.design-reasons__eyebrow');
    const reasonsTitle = reasonsSection.querySelector('.design-reasons__intro h2');
    const reasonsCopy = reasonsSection.querySelector('.design-reasons__intro > p:last-child');
    const reasonsList = reasonsSection.querySelector('.design-reasons__list');
    const reasonsItems = gsap.utils.toArray('.design-reasons__list li', reasonsSection);

    const reasonsTimeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: {
        trigger: reasonsSection,
        start: 'top 78%',
        once: true
      },
      onComplete: () => {
        gsap.set([reasonsIntro, reasonsList, ...reasonsItems], { clearProps: 'willChange' });
      }
    });

    gsap.set([reasonsIntro, reasonsList, ...reasonsItems], { willChange: 'transform, opacity' });

    reasonsTimeline
      .fromTo(reasonsEyebrow,
        { y: 12, autoAlpha: 0, letterSpacing: '0.2em' },
        { y: 0, autoAlpha: 1, letterSpacing: '0.14em', duration: 0.65 }
      )
      .fromTo(reasonsTitle,
        { y: 28, autoAlpha: 0, clipPath: 'inset(0 0 32% 0)' },
        { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9 },
        '-=0.38'
      )
      .fromTo(reasonsCopy,
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.72 },
        '-=0.55'
      )
      .fromTo(reasonsList,
        { backgroundSize: '0% 1px' },
        { backgroundSize: '100% 1px', duration: 0.8, ease: 'power2.out' },
        '-=0.72'
      )
      .fromTo(reasonsItems,
        { y: 24, autoAlpha: 0, backgroundSize: '0% 1px' },
        {
          y: 0,
          autoAlpha: 1,
          backgroundSize: '100% 1px',
          duration: 0.78,
          stagger: 0.11,
          ease: 'power3.out'
        },
        '-=0.55'
      );
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
