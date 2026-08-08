/** Alterna os tipos de marca e seus exemplos visuais. */
function initTrademarksCarousel() {
  const section = document.querySelector('.trademarks-types');
  if (!section) return;

  const items = Array.from(section.querySelectorAll('.trademarks-types__list li'));
  const dots = Array.from(section.querySelectorAll('.trademarks-types__dot'));
  const image = section.querySelector('.trademarks-type-card img');
  const layout = section.querySelector('.trademarks-types__layout');
  const examples = [
    { ptSrc: '/assets/images/marcas/01-nominativa.svg', enSrc: '/assets/images/marcas/01-Word-Mark.svg', ptAlt: 'Exemplo de marca nominativa', enAlt: 'Word mark example' },
    { ptSrc: '/assets/images/marcas/02-Figurativa.svg', enSrc: '/assets/images/marcas/02-Figurative-Mark.svg', ptAlt: 'Exemplo de marca figurativa', enAlt: 'Figurative mark example' },
    { ptSrc: '/assets/images/marcas/03-Mista.svg', enSrc: '/assets/images/marcas/03-Composite-Mark.svg', ptAlt: 'Exemplo de marca mista', enAlt: 'Composite mark example' },
    { ptSrc: '/assets/images/marcas/04-Tridimensional.svg', enSrc: '/assets/images/marcas/04-Three-Dimensional-Mark.svg', ptAlt: 'Exemplo de marca tridimensional', enAlt: 'Three-dimensional mark example' },
    { ptSrc: '/assets/images/marcas/05-De posição.svg', enSrc: '/assets/images/marcas/05-Position-Mark.svg', ptAlt: 'Exemplo de marca de posição', enAlt: 'Position mark example' }
  ];
  if (!items.length || !image || items.length !== examples.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = Math.max(items.findIndex((item) => item.classList.contains('is-active')), 0);
  let timer;

  const getLocalizedExample = (example) => document.documentElement.lang === 'en'
    ? { src: example.enSrc, alt: example.enAlt }
    : { src: example.ptSrc, alt: example.ptAlt };

  const updateImage = (example) => {
    const localizedExample = getLocalizedExample(example);
    image.src = localizedExample.src;
    image.alt = localizedExample.alt;
    image.classList.remove('is-changing');
  };

  const setActive = (nextIndex) => {
    activeIndex = (nextIndex + items.length) % items.length;
    const activeExample = examples[activeIndex];

    items.forEach((item, index) => item.classList.toggle('is-active', index === activeIndex));
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === activeIndex);
      dot.setAttribute('aria-selected', index === activeIndex ? 'true' : 'false');
    });

    if (prefersReducedMotion) {
      updateImage(activeExample);
      return;
    }

    image.classList.add('is-changing');
    window.setTimeout(() => {
      const localizedExample = getLocalizedExample(activeExample);
      image.addEventListener('load', () => updateImage(activeExample), { once: true });
      image.src = localizedExample.src;
      image.alt = localizedExample.alt;
      if (image.complete) updateImage(activeExample);
    }, 180);
  };

  const stop = () => window.clearInterval(timer);
  const start = () => {
    if (!prefersReducedMotion) {
      stop();
      timer = window.setInterval(() => setActive(activeIndex + 1), 10000);
    }
  };

  items.forEach((item, index) => {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    const selectItem = () => {
      stop();
      setActive(index);
      start();
    };

    item.addEventListener('click', selectItem);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectItem();
      }
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      stop();
      setActive(index);
      start();
    });
  });

  // Swipe touch gestures for mobile carousel
  if (layout) {
    let touchStartX = 0;
    let touchStartY = 0;

    layout.addEventListener('touchstart', (event) => {
      if (event.touches.length === 1) {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      }
    }, { passive: true });

    layout.addEventListener('touchend', (event) => {
      if (event.changedTouches.length === 1) {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        const deltaY = event.changedTouches[0].clientY - touchStartY;

        if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
          stop();
          if (deltaX < 0) {
            setActive(activeIndex + 1);
          } else {
            setActive(activeIndex - 1);
          }
          start();
        }
      }
    }, { passive: true });
  }

  window.addEventListener('poupatente:langchange', () => setActive(activeIndex));

  start();
}

window.initTrademarksCarousel = initTrademarksCarousel;

/** Suaviza a abertura e o fechamento dos itens de dúvidas frequentes. */
function initTrademarksFaq() {
  const faq = document.querySelector('.trademarks-faq');
  if (!faq) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = Array.from(faq.querySelectorAll('details'));
  const animateItem = (item, opening) => {
    if (item.dataset.animating === 'true') return;
    if (reducedMotion) {
      item.open = opening;
      return;
    }

    const summary = item.querySelector('summary');
    const startHeight = item.offsetHeight;

    if (opening) item.open = true;
    const endHeight = opening ? item.offsetHeight : summary.offsetHeight;

    item.dataset.animating = 'true';
    item.style.overflow = 'hidden';
    item.style.height = `${startHeight}px`;
    item.offsetHeight;
    item.style.transition = 'height .32s cubic-bezier(.22, 1, .36, 1)';
    item.style.height = `${endHeight}px`;

    const onTransitionEnd = (transitionEvent) => {
      if (transitionEvent.target !== item || transitionEvent.propertyName !== 'height') return;
      item.removeEventListener('transitionend', onTransitionEnd);
      if (!opening) item.open = false;
      item.style.height = '';
      item.style.overflow = '';
      item.style.transition = '';
      delete item.dataset.animating;
    };
    item.addEventListener('transitionend', onTransitionEnd);
  };

  items.forEach((item) => {
    const summary = item.querySelector('summary');
    if (!summary) return;

    summary.addEventListener('click', (event) => {
      event.preventDefault();
      if (item.dataset.animating === 'true') return;

      const opening = !item.open;
      if (opening) {
        items.filter((otherItem) => otherItem !== item && otherItem.open)
          .forEach((otherItem) => animateItem(otherItem, false));
      }
      animateItem(item, opening);
    });
  });
}

window.initTrademarksFaq = initTrademarksFaq;

/** Entradas e saídas sutis das seções da página de marcas. */
function initTrademarksAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (!document.querySelector('.trademarks-page')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTimeline
    .from('.trademarks-hero__pattern', { x: 70, opacity: 0, duration: 1.15 })
    .from('.trademarks-hero .trademarks-eyebrow', { y: 14, opacity: 0, duration: .55 }, '-=.9')
    .from('.trademarks-hero h1', { y: 24, opacity: 0, duration: .82 }, '-=.38')
    .from('.trademarks-hero__bottom > *', { y: 18, opacity: 0, stagger: .1, duration: .65 }, '-=.48');

  const sectionAnimations = [
    {
      section: '.trademarks-difference',
      lead: '.trademarks-split > *',
      items: '.trademarks-comparison article'
    },
    {
      section: '.trademarks-types',
      lead: '.trademarks-heading > *',
      items: '.trademarks-types__list li, .trademarks-type-card'
    },
    {
      section: '.trademarks-process',
      lead: '.trademarks-split > *',
      items: '.trademarks-process__list article'
    },
    {
      section: '.trademarks-classes',
      lead: '.trademarks-classes__copy > *',
      items: '.trademarks-classes__summary'
    },
    {
      section: '.trademarks-continuity',
      lead: '.trademarks-continuity__header > *',
      items: '.trademarks-continuity__grid article'
    },
    {
      section: '.trademarks-madrid',
      lead: '.trademarks-madrid__visual, .trademarks-madrid__content > h2, .trademarks-madrid__content > p',
      items: '.trademarks-madrid__content li, .trademarks-madrid__content .action-button'
    },
    {
      section: '.trademarks-brazil-representation',
      lead: '.trademarks-brazil-representation__layout > div:first-child > *',
      items: '.trademarks-brazil-representation__scope'
    },
    {
      section: '.trademarks-faq',
      lead: '.trademarks-container > p, .trademarks-container > h2',
      items: '.trademarks-faq__grid details'
    },
    {
      section: '.trademarks-final',
      lead: '.trademarks-split > div:first-child > *',
      items: '.trademarks-final__shape'
    }
  ];

  sectionAnimations.forEach(({ section: sectionSelector, lead, items }) => {
    const section = document.querySelector(sectionSelector);
    if (!section) return;

    const leadElements = section.querySelectorAll(lead);
    const itemElements = section.querySelectorAll(items);
    if (!leadElements.length && !itemElements.length) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 78%',
        end: 'bottom 12%',
        toggleActions: 'play none none none'
      }
    });

    if (leadElements.length) {
      timeline.from(leadElements, {
        y: 26,
        opacity: 0,
        stagger: .075,
        duration: .72,
        ease: 'power3.out'
      });
    }

    if (itemElements.length) {
      timeline.from(itemElements, {
        y: 30,
        scale: .985,
        opacity: 0,
        stagger: .08,
        duration: .68,
        ease: 'power3.out'
      }, leadElements.length ? '-=.42' : 0);
    }
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

window.initTrademarksAnimations = initTrademarksAnimations;
