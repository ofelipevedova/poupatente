/**
 * Anima as seções institucionais reaproveitadas na página de patentes.
 * Mantém a mesma sequência de entrada usada nas páginas inicial e Sobre.
 */
function initInventionGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (!document.querySelector('.invention-patent-page')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // A página também usa revelações por IntersectionObserver. Como o
  // carregamento do GSAP desativa o revelador global, preservamos aqui essas
  // entradas para as seções próprias da página.
  const revealElements = document.querySelectorAll('.invention-patent-page .reveal');
  if (revealElements.length) {
    document.documentElement.classList.add('reveal-ready');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('active', entry.isIntersecting);
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const credibilitySection = document.querySelector('.invention-credibility');
  if (credibilitySection) {
    const credibilityTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: credibilitySection,
        start: 'top 75%',
        end: 'bottom top',
        toggleActions: 'play reverse play reverse'
      }
    });

    credibilityTimeline
      .fromTo(credibilitySection.querySelector('.credibility-header'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo(credibilitySection.querySelectorAll('.bento-card'),
        { y: 50, scale: 0.85, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(credibilitySection.querySelector('.credibility-footnote'),
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

    credibilitySection.querySelectorAll('.bento-counter').forEach((counterElement) => {
      ScrollTrigger.create({
        trigger: counterElement,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const target = Number.parseInt(counterElement.dataset.target, 10);
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => {
              counterElement.textContent = Math.floor(counter.value);
            }
          });
        }
      });
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
