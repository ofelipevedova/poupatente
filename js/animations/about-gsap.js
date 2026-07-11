/**
 * Animações de Entrada/Saída com GSAP & ScrollTrigger (Página Sobre Nós)
 * Script clássico (sem type="module") para expor a função como global — só executa
 * quando gsap/ScrollTrigger estão carregados E a página atual é a sobre.html
 * (detectada pela presença da seção .about-hero).
 */
function initAboutGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (!document.querySelector('.about-hero')) return;

  // Acessibilidade: sem animações para quem prefere movimento reduzido —
  // o conteúdo estático já é totalmente visível sem JS/GSAP.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // Divide o texto de um elemento em <span>s por palavra (preservando <br> e
  // elementos internos), para animar palavra por palavra — mesma técnica do
  // manifesto da home, sem depender do Anime.js.
  const splitWords = (el) => {
    const textNodes = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walk.nextNode()) textNodes.push(node);
    textNodes.forEach((textNode) => {
      if (!textNode.nodeValue.trim()) return;
      const fragment = document.createDocumentFragment();
      textNode.nodeValue.split(/(\s+)/).forEach((word) => {
        if (word.trim() === '') {
          fragment.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement('span');
          span.className = 'about-word';
          span.textContent = word;
          fragment.appendChild(span);
        }
      });
      textNode.parentNode.replaceChild(fragment, textNode);
    });
    return el.querySelectorAll('.about-word');
  };

  // 1. Hero "Quem somos" — entrada na carga da página
  const heroWords = splitWords(document.querySelector('.about-hero-heading'));

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .fromTo('.about-eyebrow', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
    .fromTo(heroWords,
      { y: '110%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.9, stagger: 0.05, ease: 'power4.out' },
      '-=0.4'
    )
    .fromTo('.about-hero-lede', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.55');

  // 2. Imagem de abertura — entrada com subida + zoom sutil e saída revertida
  // nos dois sentidos do scroll (transform apenas, fluido no compositor).
  gsap.fromTo('.about-photo-img',
    { y: 70, scale: 0.94, opacity: 0 },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-photo',
        start: 'top 85%',
        end: 'bottom top',
        toggleActions: 'play reverse play reverse'
      }
    }
  );

  // 3. O que guia o nosso trabalho — título sobe, ícones dão "pop" e os textos
  // entram em cascata; tudo reverte na saída da seção (nos dois sentidos).
  const valuesTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-values',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  valuesTl
    .fromTo('.about-values-heading', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('.about-value-icon',
      { scale: 0, rotation: -12, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, stagger: 0.14, duration: 0.6, ease: 'back.out(2)' },
      '-=0.4'
    )
    .fromTo('.about-value-title, .about-value-desc',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out' },
      '-=0.45'
    );

  // 4. Por que a Poupatente — o painel escuro cresce conforme o scroll.
  // Usa transform (scale/y) + border-radius em vez de clip-path: transforms rodam
  // no compositor (GPU), sem repintar a seção inteira a cada frame — clip-path com
  // scrub travava o scroll e depois "saltava" quando o navegador recuperava.
  gsap.fromTo('.about-why',
    { scale: 0.92, y: 60, borderRadius: '48px' },
    {
      scale: 1,
      y: 0,
      borderRadius: '0px',
      ease: 'none',
      transformOrigin: 'center top',
      scrollTrigger: {
        trigger: '.about-why',
        start: 'top bottom',
        end: 'top 45%',
        scrub: 0.6
      }
    }
  );

  const whyTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-why',
      start: 'top 60%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  whyTl
    .fromTo('.about-why .credibility-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('.about-why .bento-card',
      { y: 50, scale: 0.85, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo('.about-why .credibility-footnote', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');

  // Conta de 0 até o número em destaque ("25" e "+1500"), uma única vez
  document.querySelectorAll('.about-why .bento-counter').forEach((numEl) => {
    ScrollTrigger.create({
      trigger: numEl,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const target = parseInt(numEl.getAttribute('data-target'), 10);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => { numEl.textContent = Math.floor(counter.val); }
        });
      }
    });
  });

  // 5. Conheça o fundador — o card entra com zoom + rotação sutil, as tags
  // deslizam dos cantos e o painel branco sobe por último.
  const founderTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-founder',
      start: 'top 70%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  founderTl
    .fromTo('.founder-card',
      { y: 70, scale: 0.92, rotation: -1.5, opacity: 0 },
      { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    // Cascata sutil: as camadas atrás da foto se abrem em leque para os lados opostos
    .fromTo('.founder-layer--1',
      { rotation: 0, x: 0, y: 0, opacity: 0 },
      { rotation: -3.5, x: -20, y: 12, opacity: 1, duration: 0.9, ease: 'power3.out' },
      '-=0.55'
    )
    .fromTo('.founder-layer--2',
      { rotation: 0, x: 0, y: 0, opacity: 0 },
      { rotation: 2.5, x: 18, y: -8, opacity: 1, duration: 0.9, ease: 'power3.out' },
      '<'
    )
    .fromTo('.founder-tag--role', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.45')
    .fromTo('.founder-tag--name', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '<')
    .fromTo('.founder-panel', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.35');

  // Parallax sutil da foto dentro do card enquanto a seção atravessa a viewport
  gsap.fromTo('.founder-card-img',
    { y: '-4%', scale: 1.08 },
    {
      y: '4%',
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '.founder-card',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8
      }
    }
  );

  // 6. CTA final — o painel verde dá um "pop" e o conteúdo entra em cascata
  const ctaTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-cta',
      start: 'top 80%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  ctaTl
    .fromTo('.about-cta-panel', { scale: 0.92, y: 40, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' })
    .fromTo('.about-cta-heading', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.45')
    .fromTo('.about-cta-sub', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.45')
    .fromTo('.about-cta-buttons > *',
      { y: 20, scale: 0.9, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'back.out(1.6)' },
      '-=0.35'
    );

  // O footer já é animado por initHomeGSAP() (seletores .footer-* são globais).

  // Rede de segurança: recalcula as posições dos triggers após o load completo
  // (imagens grandes como a foto do fundador mudam a altura da página).
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
