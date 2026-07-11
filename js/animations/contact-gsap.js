/**
 * Animações de Entrada/Saída com GSAP & ScrollTrigger (Página de Contato)
 * Script clássico (sem type="module") para expor a função como global — só executa
 * quando gsap/ScrollTrigger estão carregados E a página atual é a contato.html
 * (detectada pela presença da seção .contact-section).
 */
function initContactGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (!document.querySelector('.contact-section')) return;

  // Acessibilidade: sem animações para quem prefere movimento reduzido —
  // o conteúdo estático já é totalmente visível sem JS/GSAP.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // Divide o texto de um elemento em <span>s por palavra (preservando <br> e
  // elementos internos), para animar palavra por palavra — mesma técnica da
  // página Sobre Nós (about-gsap.js).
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
          span.className = 'contact-word';
          span.textContent = word;
          fragment.appendChild(span);
        }
      });
      textNode.parentNode.replaceChild(fragment, textNode);
    });
    return el.querySelectorAll('.contact-word');
  };

  // 1. Hero de contato (título + formulário + imagem) — entra na carga da página
  // e reverte quando a seção sai da viewport (nos dois sentidos do scroll),
  // mesmo comportamento das seções da página Sobre Nós.
  const titleWords = splitWords(document.querySelector('.contact-title'));

  const heroTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.contact-grid',
      start: 'top 90%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
    }
  });

  heroTl
    .fromTo(titleWords,
      { y: '110%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.9, stagger: 0.06, ease: 'power4.out' }
    )
    .fromTo('.contact-description', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.55')
    // Campos do formulário entram em cascata, o botão Enviar por último
    .fromTo('.contact-form > *',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.09, duration: 0.7, ease: 'power2.out' },
      '-=0.5'
    )
    // Imagem da lâmpada: subida + zoom sutil, em paralelo com o formulário
    .fromTo('.contact-hero-image-wrapper',
      { y: 70, scale: 0.94, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out' },
      '<-0.2'
    );

  // 2. Parallax sutil da imagem dentro da moldura enquanto a página rola
  // (transform apenas, fluido no compositor — mesma técnica do card do fundador).
  gsap.fromTo('.contact-hero-image',
    { y: '-4%', scale: 1.08 },
    {
      y: '4%',
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '.contact-hero-image-wrapper',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8
      }
    }
  );

  // O footer já é animado por initHomeGSAP() (seletores .footer-* são globais).

  // Rede de segurança: recalcula as posições dos triggers após o load completo
  // (a imagem da lâmpada muda a altura da página quando carrega).
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
