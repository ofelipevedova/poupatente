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

  const splitSentences = (el) => {
    const sentences = el.textContent.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
    el.textContent = '';

    sentences.forEach((sentence) => {
      const leadingSpace = sentence.match(/^\s*/)[0];
      const content = sentence.trim();
      if (leadingSpace) el.appendChild(document.createTextNode(leadingSpace));
      if (!content) return;

      const span = document.createElement('span');
      span.className = 'about-manifesto-sentence';
      span.textContent = content;
      el.appendChild(span);
    });

    return el.querySelectorAll('.about-manifesto-sentence');
  };

  const splitCharacters = (el) => {
    const characters = [...el.textContent];
    el.textContent = '';

    characters.forEach((character) => {
      const span = document.createElement('span');
      span.className = 'about-scale-char';
      span.textContent = character;
      el.appendChild(span);
    });

    return el.querySelectorAll('.about-scale-char');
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
    .fromTo('.about-hero-lede', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.55')
    .fromTo('.about-hero-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.45');

  gsap.fromTo('.about-photo-img',
    { y: 36, scale: 0.97, opacity: 0 },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-photo',
        start: 'top 82%',
        end: 'bottom top',
        toggleActions: 'play reverse play reverse'
      }
    }
  );

  // 2. Escala pequena, atendimento humano — entrada suave do conteúdo e da foto.
  // nos dois sentidos do scroll (transform apenas, fluido no compositor).
  const scaleTitleCharacters = splitCharacters(document.querySelector('.about-scale-content h2'));
  const scaleTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-scale',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  scaleTl
    .fromTo('.about-scale-eyebrow',
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }
    )
    .fromTo(scaleTitleCharacters,
      { y: '70%', opacity: 0 },
      { y: '0%', opacity: 1, stagger: 0.015, duration: 0.5, ease: 'power3.out' },
      '-=0.25'
    )
    .fromTo('.about-scale-content p',
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' },
      '-=0.25'
    )
    .fromTo('.about-scale-image',
      { y: 48, scale: 0.94, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.95, ease: 'power3.out' },
      '-=0.6'
    );

  // 3. Manifesto — título por palavra e texto por frase, com movimento mínimo.
  const manifestoTitleWords = splitWords(document.querySelector('.about-manifesto__title'));
  const manifestoSentences = splitSentences(document.querySelector('.about-manifesto__text'));
  const manifestoTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-manifesto',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  manifestoTl
    .fromTo('.about-manifesto__eyebrow', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' })
    .fromTo(manifestoTitleWords, { y: '60%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.65, stagger: 0.035, ease: 'power3.out' }, '-=0.2')
    .fromTo(manifestoSentences, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.12, ease: 'power2.out' }, '-=0.25')
    .fromTo('.about-manifesto__signature', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, '-=0.2');

  // 4. O que guia o nosso trabalho — título sobe, ícones dão "pop" e os textos
  // entram em cascata; tudo reverte na saída da seção (nos dois sentidos).
  const valueCards = gsap.utils.toArray('.about-value');
  const valueIcons = valueCards.map((card) => card.querySelector('.about-value-icon'));
  const valueContents = valueCards.flatMap((card) => [
    card.querySelector('.about-value-title'),
    card.querySelector('.about-value-desc')
  ]);

  const valuesTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-values',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  valuesTl
    .fromTo('.about-values-heading', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' })
    .fromTo('.about-values-intro', { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power2.out' }, '-=0.3')
    .fromTo(valueCards,
      { x: (index) => (index % 2 ? 18 : -18), y: 16, scale: 0.985, autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, autoAlpha: 1, stagger: 0.11, duration: 0.68, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo(valueIcons,
      { scale: 0.86, rotation: -2, autoAlpha: 0 },
      { scale: 1, rotation: 0, autoAlpha: 1, stagger: 0.11, duration: 0.4, ease: 'back.out(1.4)' },
      '-=0.52'
    )
    .fromTo(valueContents,
      { y: 8, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.045, duration: 0.42, ease: 'power2.out' },
      '-=0.22'
    )
    .set([...valueCards, ...valueIcons, ...valueContents], { clearProps: 'transform,opacity,visibility' });

  // 4. Por que a Poupatente — o painel escuro cresce conforme o scroll.
  // Usa transform (scale/y) + border-radius em vez de clip-path: transforms rodam
  // no compositor (GPU), sem repintar a seção inteira a cada frame — clip-path com
  // scrub travava o scroll e depois "saltava" quando o navegador recuperava.
  gsap.fromTo('.about-why',
    { scale: 0.84, y: 70, borderRadius: '48px' },
    {
      scale: 1,
      y: 0,
      borderRadius: '0px',
      ease: 'none',
      transformOrigin: 'center top',
      scrollTrigger: {
        trigger: '.about-why',
        start: 'top bottom',
        end: 'top 10%',
        scrub: 1.5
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
    .fromTo('.founder-content > *',
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' },
      '-=0.5'
    );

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

  // O footer já é animado por initHomeGSAP() (seletores .footer-* são globais).

  // Rede de segurança: recalcula as posições dos triggers após o load completo
  // (imagens grandes como a foto do fundador mudam a altura da página).
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
