/**
 * Animações de Entrada e Scroll com GSAP & ScrollTrigger (Home)
 * Script clássico (sem type="module") para expor a função como global — só executa quando
 * gsap/ScrollTrigger estão carregados (efetivamente apenas em index.html).
 */
function initHomeGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('⚠️ GSAP ou ScrollTrigger não carregados.');
    return;
  }

  // Registra o plugin
  gsap.registerPlugin(ScrollTrigger);

  // 1. Bloco 1: Hero Block (Entrada)
  // Divide o título em palavras com o SplitText do Anime.js (mesma técnica de
  // https://animejs.com/documentation/text/splittext/textsplitter-settings/words),
  // preservando o <br> e o span do ponto verde intactos, para animá-las em cascata.
  // Usa split.addEffect() (em vez de um animate() avulso) porque o SplitText refaz a
  // divisão automaticamente quando a webfont termina de carregar ou a janela é
  // redimensionada — com addEffect a revelação é reaplicada nos novos elementos; com um
  // animate() único, a divisão re-executada trocaria os spans no meio da animação e o
  // título piscaria/sumiria (comportamento observado e corrigido durante os testes).
  if (typeof anime !== 'undefined') {
    const { splitText, animate, stagger } = anime;
    document.querySelectorAll('#hero-block .hero-title-main > span').forEach((langSpan) => {
      // O wrapper `clip` recortava letras acentuadas após a fonte terminar de
      // carregar. Um span comum preserva toda a caixa tipográfica da palavra.
      const split = splitText(langSpan, { words: { wrap: 'span' } });
      split.addEffect(({ words }) => animate(words, {
        y: ['100%', '0%'],
        opacity: [0, 1],
        duration: 900,
        delay: stagger(45),
        ease: 'out(3)'
      }));
    });
  } else {
    console.warn('⚠️ Anime.js não carregado — animação de palavras do título do Hero desativada.');
  }

  // Selo e texto de apoio: revelação usando o parâmetro "clone" do SplitText
  // (https://animejs.com/documentation/text/splittext/split-parameters/clone) — cada
  // letra/palavra ganha uma cópia clonada por baixo (clone:'bottom'); ao animar, o
  // original sobe e sai enquanto o clone sobe e ocupa o lugar, um efeito de "flip" na
  // entrada. Ao final, split.revert() restaura o texto original sem divisão — essencial
  // para o selo, cujo shimmer em gradiente (background-clip:text) depende de um único
  // nó de texto contínuo e quebraria se a divisão em <span> permanecesse.
  // Espera document.fonts.ready antes de dividir: o SplitText redivide sozinho quando a
  // webfont termina de carregar, e como aqui usamos um animate()+revert() único (não
  // split.addEffect(), pois precisamos voltar ao texto puro por causa do shimmer), uma
  // redivisão automática no meio da animação duplicava os caracteres (bug observado e
  // corrigido durante os testes) — dividindo só depois da fonte pronta, isso não ocorre.
  function revealClonedText(elements, unitKey, { duration, staggerMs }) {
    if (typeof anime === 'undefined' || !elements.length) return;
    const run = () => {
      const { splitText, animate, stagger } = anime;
      elements.forEach((el) => {
        const split = splitText(el, { [unitKey]: { wrap: 'clip', clone: 'bottom' } });
        const units = split[unitKey];
        if (!units || !units.length) return;
        animate(units, {
          y: ['0%', '-100%'],
          duration,
          delay: stagger(staggerMs, { from: 'center' }),
          ease: 'out(3)',
          onComplete: () => split.revert()
        });
      });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run);
    } else {
      run();
    }
  }

  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

  heroTl.fromTo('#hero-block .hero-badge-wrapper', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 })
    .call(() => revealClonedText(
      document.querySelectorAll('#hero-block .hero-badge-text > span'),
      'chars',
      { duration: 700, staggerMs: 18 }
    ))
    .fromTo('#hero-block .hero-squiggly-arrow',
      { clipPath: 'inset(0 100% 0 0)', scale: 0.92, opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', scale: 1, opacity: 0.95, duration: 1.1, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo('#hero-block .hero-desc-text', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, '-=0.75')
    .call(() => revealClonedText(
      document.querySelectorAll('#hero-block .hero-desc-text > span'),
      'words',
      { duration: 650, staggerMs: 22 }
    ))
    .fromTo('#hero-block .hero-cta-buttons > *',
      { y: 22, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' },
      '-=0.6'
    )
    .fromTo('#hero-block .hero-scroll-indicator', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.5');

  // 2. Bloco 2: Manifesto / Storytelling
  // Dividir palavras do Manifesto dinamicamente para animá-las palavra por palavra
  const manifestoTexts = document.querySelectorAll('#manifesto-block .manifesto-text');
  manifestoTexts.forEach(p => {
    const textNodes = [];
    const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walk.nextNode()) {
      textNodes.push(node);
    }
    textNodes.forEach(node => {
      const text = node.nodeValue.trim();
      if (!text) return;
      const words = node.nodeValue.split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      words.forEach(word => {
        if (word.trim() === '') {
          fragment.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement('span');
          span.className = 'reveal-word';
          span.textContent = word;
          fragment.appendChild(span);
        }
      });
      node.parentNode.replaceChild(fragment, node);
    });
  });

  // Animação de entrada interativa da seção (crescendo do centro para as laterais)
  gsap.fromTo('#manifesto-block',
    {
      clipPath: 'inset(10% 10% 0% 10% round 60px 60px 0 0)',
      y: 60
    },
    {
      clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)',
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#manifesto-block',
        start: 'top bottom', // começa quando a seção surge embaixo
        end: 'top 12%',     // termina antes de colar no topo
        scrub: 1.2
      }
    }
  );

  // Revelar o texto (ficando branco) conforme o scroll da tela
  gsap.fromTo('#manifesto-block .reveal-word',
    { color: 'rgba(255, 255, 255, 0.22)' },
    {
      color: '#ffffff',
      stagger: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#manifesto-block',
        start: 'top 55%',
        end: 'bottom 55%',
        scrub: 1
      }
    }
  );

  // Animar o link verde do Manifesto
  gsap.fromTo('#manifesto-block .manifesto-link',
    { opacity: 0, y: 15 },
    {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#manifesto-block',
        start: 'top 40%',
        toggleActions: 'play none none none'
      }
    }
  );

  // 3. Bloco 3: Serviços & Soluções
  // toggleActions 'play reverse play reverse': os elementos entram ao rolar para dentro da seção
  // e saem (reversão da animação) tanto ao rolar para baixo e ultrapassá-la quanto ao voltar para cima.
  const servicesTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#services-block',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play none none none'
    }
  });

  // Texto do cabeçalho entra sutilmente pela esquerda
  servicesTl.fromTo('#services-block .services-header',
    { x: -40, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
  )
    // Cards entram sutilmente pela direita, escalando até ocupar o espaço total do container
    .fromTo('#services-block .services-grid > *',
      { x: 60, scale: 0.9, opacity: 0 },
      { x: 0, scale: 1, opacity: 1, stagger: 0.15, duration: 0.85, ease: 'power3.out' },
      '-=0.6'
    )
    // Elementos internos de cada card (ícone, título, texto, itens da lista e link) aparecem em sequência
    .fromTo('#services-block .service-icon, #services-block .service-card-title, #services-block .service-card-desc, #services-block .service-features li, #services-block .service-card-link',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.035, duration: 0.5, ease: 'power2.out' },
      '-=0.6'
    )
    // Selo "Especialidade": só opacidade, para não sobrescrever o transform de centralização (translateY(-50%)) definido em CSS
    .fromTo('#services-block .service-card-badge',
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: 'power2.out' },
      '<'
    );

  // 4. Bloco 4: Metodologia — Trilha Animada
  // Entrada da seção: topo sempre rente ao Bloco 3 (sem inset ali) e a expansão cresce
  // por baixo e pelas laterais — na mesma direção do scroll. Scrub bidirecional: cresce
  // ao rolar para dentro, retrai ao rolar de volta.
  gsap.fromTo('#timeline-block',
    {
      clipPath: 'inset(0% 18% 30% 18% round 0 0 56px 56px)'
    },
    {
      clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
      ease: 'none',
      scrollTrigger: {
        trigger: '#timeline-block',
        start: 'top bottom',
        end: 'top 15%',
        scrub: 1.2
      }
    }
  );

  // Cabeçalho da seção
  gsap.fromTo('#timeline-block .journey-header',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#timeline-block',
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Posiciona a trilha (.journey-line-track) exatamente do centro do 1º nó ao centro do
  // último — assim a linha nunca ultrapassa a última bolinha, independente da altura do
  // texto de cada passo (que varia por idioma e por largura de tela).
  const positionJourneyTrack = () => {
    const path = document.querySelector('#timeline-block .journey-path');
    const track = document.querySelector('#timeline-block .journey-line-track');
    const nodes = document.querySelectorAll('#timeline-block .journey-node');
    if (!path || !track || nodes.length < 2) return;

    const pathRect = path.getBoundingClientRect();
    const firstRect = nodes[0].getBoundingClientRect();
    const lastRect = nodes[nodes.length - 1].getBoundingClientRect();
    const top = (firstRect.top + firstRect.height / 2) - pathRect.top;
    const bottom = (lastRect.top + lastRect.height / 2) - pathRect.top;

    track.style.top = `${top}px`;
    track.style.height = `${bottom - top}px`;
  };

  positionJourneyTrack();

  // Refaz a medição quando as fontes web terminam de carregar (troca de fonte de fallback
  // para a definitiva pode mudar a altura do texto e desalinhar a trilha) e mais uma vez
  // logo após o load, como rede de segurança para qualquer outro reflow tardio.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      positionJourneyTrack();
      ScrollTrigger.refresh();
    });
  }
  window.addEventListener('load', () => {
    positionJourneyTrack();
    ScrollTrigger.refresh();
  });

  let journeyResizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(journeyResizeTimeout);
    journeyResizeTimeout = setTimeout(() => {
      positionJourneyTrack();
      ScrollTrigger.refresh();
    }, 150);
  });

  // O texto em PT/EN tem comprimentos diferentes, o que muda a altura de cada passo
  window.addEventListener('poupatente:langchange', () => {
    requestAnimationFrame(() => {
      positionJourneyTrack();
      ScrollTrigger.refresh();
    });
  });

  // A linha se desenha conforme o scroll percorre a trilha (scrub: fluido nos dois sentidos)
  gsap.fromTo('#timeline-block .journey-line-progress',
    { height: '0%' },
    {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '#timeline-block .journey-path',
        start: 'top 65%',
        end: 'bottom 55%',
        scrub: 0.6
      }
    }
  );

  // Cada passo revela a bolinha e o conteúdo juntos (mesmo scroll trigger, portanto
  // sincronizados), e acende o nó assim que a trilha o alcança.
  // Só opacidade na bolinha (sem scale/y): positionJourneyTrack() mede a posição dos nós
  // via getBoundingClientRect(), e um transform aplicado no momento da medição desalinharia a trilha.
  const journeySteps = document.querySelectorAll('#timeline-block .journey-step');
  journeySteps.forEach((step, index) => {
    const stepTl = gsap.timeline({
      scrollTrigger: {
        trigger: step,
        start: 'top 68%',
        toggleActions: 'play none none none'
      }
    });

    stepTl
      .fromTo(step.querySelector('.journey-node'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' })
      .fromTo(step.querySelector('.journey-content'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.45');

    if (index === journeySteps.length - 1) {
      stepTl.fromTo('#timeline-block .journey-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        '+=0.2'
      );
    }

    ScrollTrigger.create({
      trigger: step,
      start: 'top 62%',
      end: 'bottom 62%',
      onEnter: () => step.classList.add('is-active'),
      onLeaveBack: () => step.classList.remove('is-active')
    });
  });

  // 6. Bloco 6: Credibilidade / Por que a Poupatente (Bento Grid)
  // toggleActions 'play reverse play reverse': entra ao rolar para dentro da seção e sai
  // (reversão) tanto ao ultrapassá-la rolando para baixo quanto ao voltar para cima.
  // Cards com deslocamento (y) + zoom (scale) em cascata — moderno e minimalista.
  const credibilityTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#why-us-block',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play none none none'
    }
  });

  credibilityTl
    .fromTo('#why-us-block .credibility-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('#why-us-block .bento-card', { y: 50, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .fromTo('#why-us-block .credibility-footnote', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');

  // Conta de 0 até o número em destaque de cada card ("25" e "1.500"), uma única vez
  document.querySelectorAll('#why-us-block .bento-counter').forEach((numEl) => {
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

  // 7. Bloco 7: Para Quem Trabalhamos
  // O painel preto entra dando zoom de 0% a 100% a partir do centro (scrub: acompanha o
  // scroll em tempo real e encolhe de volta ao rolar para cima).
  gsap.fromTo('#audiences-block .partners-panel',
    { scale: 0, opacity: 0.6 },
    {
      scale: 1,
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#audiences-block',
        start: 'top bottom',
        end: 'top 65%',
        scrub: 1
      }
    }
  );

  // Título/texto de apoio e os cards também entram com animação própria, um pouco
  // depois do painel já ter crescido — toggleActions play/reverse para entrada e saída.
  const audiencesTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#audiences-block',
      start: 'top 45%',
      end: 'bottom top',
      toggleActions: 'play none none none'
    }
  });

  audiencesTl.fromTo('#audiences-block .partners-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('#audiences-block .partner-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out' }, '-=0.5');

  // 8. Bloco 8: Insights (Teaser)
  // toggleActions 'play reverse play reverse': entra ao rolar para dentro da seção e sai
  // (reversão) tanto ao ultrapassá-la rolando para baixo quanto ao voltar para cima.
  const insightsTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#insights-block',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play none none none'
    }
  });

  insightsTl.fromTo('#insights-block .insights-teaser-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo('#insights-block .post-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out' }, '-=0.5');

  // 9. Footer
  // toggleActions 'play reverse play reverse': entra ao rolar para dentro do footer e sai
  // (reversão) tanto ao ultrapassá-lo rolando para baixo quanto ao voltar para cima.
  // Card "pop" de entrada, logo e "voltar ao topo" deslizando de lados opostos, e o corpo
  // revelado em cascata (descrição, caixas de contato, colunas de menu, rodapé) — mais
  // dinâmico do que um simples fade.
  const footerTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 85%',
      end: 'bottom top',
    toggleActions: 'play none none none'
    }
  });

  footerTl
    .fromTo('.footer-card', { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' })
    .fromTo('.footer-logo-group', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
    .fromTo('.back-to-top-btn', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '<')
    .fromTo('.footer-description', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .fromTo('.contact-box', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' }, '-=0.35')
    .fromTo('.footer-menu-col', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'power3.out' }, '-=0.5')
    .fromTo('.footer-card-footer', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
}
