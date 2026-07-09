/**
 * Script de Entrada Principal (Main Entry Point)
 * Contém todo o Javascript interativo de forma unificada para ser compatível
 * com visualizações em servidores e protocolos locais (file://) sem erros de CORS.
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ Poupatente Inicializado com Sucesso.');

  // 1. Inicializar Menu Mobile Responsivo
  initMobileMenu();

  // 2. Inicializar Dropdowns (Submenus)
  initDropdowns();

  // 3. Inicializar Navegação Ativa Dinâmica
  initNavigation();

  // 4. Inicializar Filtro e Ordenação de Posts (Insights)
  initPostsFilter();

  // 5. Inicializar Efeito de Scroll Reveal
  initScrollReveal();

  // 6. Inicializar Validação do Formulário de Contato
  initContactForm();

  // 7. Inicializar Transformação do Cabeçalho no Scroll
  initHeaderScroll();

  // 8. Inicializar Traço Animado no Menu (Pill Stroke Animation)
  initMenuPillStroke();

  // 9. Inicializar Sistema de Idiomas (PT/EN)
  initLanguage();

  // 10. Inicializar Modal de Avaliação Inicial Gratuita
  initAssessmentModal();

  // 11. Inicializar Animações GSAP (Home)
  initHomeGSAP();

  // 12. Inicializar Fundo Animado de Pontos do Hero (grade "dunas de deserto")
  initHeroDotsBackground();
});

/**
 * Componente do Menu Responsivo (Mobile Menu)
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuLinks = mobileMenu ? mobileMenu.querySelectorAll('.nav-link') : [];

  if (!hamburger || !mobileMenu) return;

  const toggleMenu = () => {
    const isActive = hamburger.classList.toggle('is-active');
    mobileMenu.classList.toggle('is-active');

    hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');

    if (isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  hamburger.addEventListener('click', toggleMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger.classList.contains('is-active')) {
        toggleMenu();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && hamburger.classList.contains('is-active')) {
      toggleMenu();
    }
  });
}

/**
 * Componente de Dropdown (Submenus)
 */
function initDropdowns() {
  const dropdownContainers = document.querySelectorAll('.has-dropdown');

  dropdownContainers.forEach(container => {
    const toggle = container.querySelector('.dropdown-toggle');
    const menu = container.querySelector('.dropdown-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = container.classList.contains('is-open');

      closeAllDropdowns(container);

      if (isOpen) {
        closeDropdown(container, toggle);
      } else {
        openDropdown(container, toggle);
      }
    });
  });

  document.addEventListener('click', (e) => {
    const activeDropdown = document.querySelector('.has-dropdown.is-open');
    if (activeDropdown && !activeDropdown.contains(e.target)) {
      const toggle = activeDropdown.querySelector('.dropdown-toggle');
      closeDropdown(activeDropdown, toggle);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeDropdown = document.querySelector('.has-dropdown.is-open');
      if (activeDropdown) {
        const toggle = activeDropdown.querySelector('.dropdown-toggle');
        closeDropdown(activeDropdown, toggle);
        toggle.focus();
      }
    }
  });
}

function openDropdown(container, toggle) {
  container.classList.add('is-open');
  toggle.setAttribute('aria-expanded', 'true');
}

function closeDropdown(container, toggle) {
  container.classList.remove('is-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function closeAllDropdowns(exceptContainer = null) {
  const openDropdowns = document.querySelectorAll('.has-dropdown.is-open');
  openDropdowns.forEach(dropdown => {
    if (dropdown !== exceptContainer) {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      closeDropdown(dropdown, toggle);
    }
  });
}

/**
 * Componente de Navegação Ativa (Suporta Múltiplas Páginas)
 */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-list .nav-link, .mobile-menu .nav-link');
  const dropdownLinks = document.querySelectorAll('.dropdown-menu .dropdown-link');

  const pathname = window.location.pathname;
  const isInsightsPage = pathname.includes('insights.html');

  const setActiveLink = (targetHref) => {
    if (!targetHref) return;

    navLinks.forEach(link => link.classList.remove('is-active'));
    dropdownLinks.forEach(link => link.classList.remove('is-active'));

    let matchedLink = null;

    dropdownLinks.forEach(link => {
      if (link.getAttribute('href') === targetHref) {
        matchedLink = link;
      }
    });

    if (matchedLink) {
      matchedLink.classList.add('is-active');
      const dropdownParent = matchedLink.closest('.has-dropdown');
      if (dropdownParent) {
        const toggleBtn = dropdownParent.querySelector('.dropdown-toggle');
        if (toggleBtn) {
          toggleBtn.classList.add('is-active');
        }
      }
      return;
    }

    navLinks.forEach(link => {
      if (link.getAttribute('href') === targetHref) {
        matchedLink = link;
      }
    });

    if (matchedLink) {
      matchedLink.classList.add('is-active');
    }
  };

  navLinks.forEach(link => {
    if (link.classList.contains('dropdown-toggle')) return;

    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    });
  });

  dropdownLinks.forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    });
  });

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    }
  });

  const handleInitialNavigationState = () => {
    if (isInsightsPage) {
      setActiveLink('insights.html');
      return;
    }

    const currentHash = window.location.hash;
    if (currentHash) {
      setActiveLink(currentHash);
    } else {
      const isHomePage = pathname.includes('index.html') || pathname.endsWith('/') || pathname === '';
      if (isHomePage) {
        setActiveLink('#inicio');
      }
    }
  };

  if (!isInsightsPage) {
    window.addEventListener('hashchange', handleInitialNavigationState);
  }

  handleInitialNavigationState();
}

/**
 * Componente de Filtro e Ordenação de Posts
 */
function initPostsFilter() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const postCards = document.querySelectorAll('.post-card');
  const sortSelect = document.getElementById('posts-sort');
  const grid = document.getElementById('insights-grid');

  if (!tabButtons.length || !postCards.length) return;

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      const category = button.getAttribute('data-category');

      postCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        card.style.opacity = '0';
        card.style.transform = 'translateY(8px)';
        card.style.transition = 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
          if (category === 'todos' || cardCategory === category) {
            card.style.display = 'flex';
            card.offsetHeight;
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 200);
      });
    });
  });

  if (sortSelect && grid) {
    sortSelect.addEventListener('change', () => {
      const order = sortSelect.value;
      const cardsArray = Array.from(postCards);

      cardsArray.sort((a, b) => {
        const dateA = new Date(a.getAttribute('data-date'));
        const dateB = new Date(b.getAttribute('data-date'));

        return order === 'recentes' ? dateB - dateA : dateA - dateB;
      });

      grid.style.opacity = '0';
      grid.style.transition = 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1)';

      setTimeout(() => {
        cardsArray.forEach(card => grid.appendChild(card));
        grid.offsetHeight;
        grid.style.opacity = '1';
      }, 200);
    });
  }
}

/**
 * Utilitário de Scroll Reveal Simples usando Intersection Observer API
 */
function initScrollReveal() {
  // Se GSAP e ScrollTrigger estiverem carregados, delegar a eles a animação de revelação
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    return;
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        entry.target.classList.remove('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Validação interativa do formulário de contato
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('success-toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let hasErrors = false;

    // Obter campos
    const nome = document.getElementById('nome');
    const sobrenome = document.getElementById('sobrenome');
    const email = document.getElementById('email');
    const assunto = document.getElementById('assunto');

    // Limpar erros anteriores
    const groups = form.querySelectorAll('.form-group');
    groups.forEach(g => g.classList.remove('has-error'));

    // Validar Nome
    if (!nome.value.trim()) {
      document.getElementById('group-nome').classList.add('has-error');
      hasErrors = true;
    }

    // Validar Sobrenome
    if (!sobrenome.value.trim()) {
      document.getElementById('group-sobrenome').classList.add('has-error');
      hasErrors = true;
    }

    // Validar Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      document.getElementById('group-email').classList.add('has-error');
      hasErrors = true;
    }

    // Validar Assunto
    if (!assunto.value.trim()) {
      document.getElementById('group-assunto').classList.add('has-error');
      hasErrors = true;
    }

    if (!hasErrors) {
      // Exibe animação de sucesso (Toast)
      if (toast) {
        toast.classList.add('is-visible');
        setTimeout(() => {
          toast.classList.remove('is-visible');
        }, 4000);
      }

      // Reseta o formulário
      form.reset();
    }
  });

  // Limpar erro ao digitar
  const inputs = form.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
    });
  });
}

/**
 * Inicializa a transformação do cabeçalho ao rolar a página (Scroll Transition)
 * Adiciona a classe '.header-scrolled' ao site-header quando o scroll for maior que 20px.
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };

  // Executa imediatamente para lidar com carregamentos no meio da página
  handleScroll();

  // Escuta o evento de rolagem (com passive para performance)
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Inicializa a animação de borda desenhada (stroke outline) nos links do menu desktop
 */
function initMenuPillStroke() {
  const desktopLinks = document.querySelectorAll('.nav-list .nav-link');
  desktopLinks.forEach(link => {
    // Agrupa o conteúdo existente em um span para z-index correto se já não houver
    const children = Array.from(link.childNodes);
    const hasSpan = children.some(node => node.nodeName === 'SPAN');

    if (!hasSpan) {
      const span = document.createElement('span');
      children.forEach(child => span.appendChild(child));
      link.appendChild(span);
    }

    // Insere a estrutura SVG para o traço animado (estilizado via CSS)
    link.insertAdjacentHTML('beforeend', `
      <svg class="pill-stroke" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="18" pathLength="100" />
      </svg>
    `);

    let isHovered = false;

    // Atualiza a posição inicial da animação com base em onde o cursor tocou a borda
    const updateDashStart = (e) => {
      const rect = link.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const totalPerimeter = 2 * (w + h);
      let dist = 0;

      const distToLeft = x;
      const distToRight = w - x;
      const distToTop = y;
      const distToBottom = h - y;

      const min = Math.min(distToLeft, distToRight, distToTop, distToBottom);

      if (min === distToTop) {
        dist = x;
      } else if (min === distToRight) {
        dist = w + y;
      } else if (min === distToBottom) {
        dist = w + h + (w - x);
      } else {
        dist = 2 * w + h + (h - y);
      }

      const percent = (dist / totalPerimeter) * 100;
      link.style.setProperty('--dash-start', -percent);
    };

    // Dispara ao entrar com o mouse
    link.addEventListener('mouseenter', (e) => {
      if (!isHovered) {
        isHovered = true;
        updateDashStart(e);
      }
    });

    // Dispara se o mouse já estava posicionado sobre o link no carregamento ou foco da janela
    link.addEventListener('mousemove', (e) => {
      if (!isHovered) {
        isHovered = true;
        updateDashStart(e);
      }
    });

    // Reseta o estado quando o cursor sai do link
    link.addEventListener('mouseleave', () => {
      isHovered = false;
    });
  });
}

/**
 * Sistema de Idiomas (PT-BR / EN)
 */
function initLanguage() {
  const languageButtons = document.querySelectorAll('[data-lang-switch]');

  const setLanguage = (lang) => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('poupatente-lang', lang);

    // Atualiza os seletores de idiomas visuais
    languageButtons.forEach(btn => {
      if (btn.getAttribute('data-lang-switch') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Avisa outras rotinas (ex: trilha animada) que o conteúdo visível mudou de idioma
    window.dispatchEvent(new Event('poupatente:langchange'));
  };

  // Detecta o idioma padrão
  const savedLang = localStorage.getItem('poupatente-lang');
  const userLang = savedLang || (navigator.language.startsWith('en') ? 'en' : 'pt-BR');
  setLanguage(userLang === 'en' ? 'en' : 'pt-BR');

  // Adiciona listeners para clique nos botões seletores
  languageButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = btn.getAttribute('data-lang-switch');
      setLanguage(selectedLang);
    });
  });
}

/**
 * Modal de Avaliação Inicial Gratuita
 */
function initAssessmentModal() {
  const openButtons = document.querySelectorAll('[data-open-modal="assessment-modal"]');
  const modal = document.getElementById('assessment-modal');
  const closeButtons = modal ? modal.querySelectorAll('[data-close-modal]') : [];
  const form = document.getElementById('assessment-form');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (form) form.reset();
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal();
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Envio de formulário com Toast Premium
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const contact = document.getElementById('form-contact').value;
      const type = document.getElementById('form-type').value;
      const description = document.getElementById('form-description').value;

      console.log('Formulário de Avaliação Enviado:', { name, contact, type, description });

      // Mensagem de sucesso multilíngue
      const isEn = document.documentElement.getAttribute('lang') === 'en';
      const successMessage = isEn
        ? 'Thank you! Your assessment request has been received. We will contact you soon.'
        : 'Obrigado! Sua solicitação de avaliação foi recebida. Entraremos em contato em breve.';

      showToast(successMessage);
      closeModal();
    });
  }
}

/**
 * Toast de Sucesso Premium Dinâmico
 */
function showToast(message) {
  const oldToast = document.querySelector('.toast-notification');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background-color: var(--accent);
    color: white;
    padding: 1rem 2rem;
    border-radius: var(--radius-full);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--weight-semibold);
    box-shadow: var(--shadow-lg);
    z-index: var(--z-toast-over-modal);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s;
    opacity: 0;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Forçar reflow
  toast.offsetHeight;

  // Animar entrada
  toast.style.transform = 'translateX(-50%) translateY(0)';
  toast.style.opacity = '1';

  // Animar saída
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
/**
 * Animações de Entrada e Scroll com GSAP & ScrollTrigger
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
      const split = splitText(langSpan, { words: { wrap: 'clip' } });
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
        toggleActions: 'play reverse play reverse'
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
      toggleActions: 'play reverse play reverse'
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
        toggleActions: 'play reverse play reverse'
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
  document.querySelectorAll('#timeline-block .journey-step').forEach((step) => {
    const stepTl = gsap.timeline({
      scrollTrigger: {
        trigger: step,
        start: 'top 68%',
        toggleActions: 'play reverse play reverse'
      }
    });

    stepTl
      .fromTo(step.querySelector('.journey-node'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' })
      .fromTo(step.querySelector('.journey-content'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.45');

    ScrollTrigger.create({
      trigger: step,
      start: 'top 62%',
      end: 'bottom 62%',
      onEnter: () => step.classList.add('is-active'),
      onLeaveBack: () => step.classList.remove('is-active')
    });
  });

  // Botão final
  gsap.fromTo('#timeline-block .journey-cta-btn',
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#timeline-block .journey-cta-btn',
        start: 'top 90%',
        toggleActions: 'play reverse play reverse'
      }
    }
  );

  // 6. Bloco 6: Credibilidade / Por que a Poupatente (Bento Grid)
  // toggleActions 'play reverse play reverse': entra ao rolar para dentro da seção e sai
  // (reversão) tanto ao ultrapassá-la rolando para baixo quanto ao voltar para cima.
  // Cards com deslocamento (y) + zoom (scale) em cascata — moderno e minimalista.
  const credibilityTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#why-us-block',
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play reverse play reverse'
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
        end: 'top 10%',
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
      toggleActions: 'play reverse play reverse'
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
      toggleActions: 'play reverse play reverse'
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
      toggleActions: 'play reverse play reverse'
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

/**
 * Fundo Animado de Pontos do Hero
 * Grade de pontos com leve ondulação (como dunas de deserto) e um degradê de
 * cinza (branco a preto) sincronizado com a mesma onda — movimento lento e sutil.
 * Como o valor de cinza percorre todo o intervalo branco↔preto, a ponta que
 * coincidir com a cor de fundo atual (clara ou escura) se funde nela sozinha,
 * então o efeito já se adapta ao tema sem precisar de lógica extra por tema.
 */
function initHeroDotsBackground() {
  const canvas = document.getElementById('hero-dots-canvas');
  const heroBlock = document.getElementById('hero-block');
  if (!canvas || !heroBlock || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const SPACING = 32;       // distância entre pontos
  const DOT_RADIUS = 1.5;   // raio do ponto
  const AMPLITUDE = 5;      // deslocamento vertical máximo (bem sutil)
  const FREQ_X = 0.045;     // frequência espacial da onda no eixo X
  const FREQ_Y = 0.09;      // frequência espacial da onda no eixo Y
  const SPEED = 0.00028;    // velocidade lenta de deslocamento da onda no tempo
  const ALPHA = 0.1;        // opacidade máxima dos pontos

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let rafId = null;
  let visible = true;

  function resize() {
    const rect = heroBlock.getBoundingClientRect();
    width = Math.ceil(rect.width);
    height = Math.ceil(rect.height);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / SPACING) + 1;
    rows = Math.ceil(height / SPACING) + 1;
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (let iy = 0; iy < rows; iy++) {
      for (let ix = 0; ix < cols; ix++) {
        const wave = Math.sin(ix * FREQ_X + iy * FREQ_Y - time * SPEED);
        const x = ix * SPACING;
        const y = iy * SPACING + wave * AMPLITUDE;
        const gray = Math.round(((wave + 1) / 2) * 255);

        ctx.beginPath();
        ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${ALPHA})`;
        ctx.fill();
      }
    }
  }

  function loop(time) {
    draw(time);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (rafId || reduceMotion) return;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  resize();
  draw(0);
  if (!reduceMotion) start();

  window.addEventListener('resize', () => {
    resize();
    draw(performance.now());
  });

  // Pausa a animação quando o Hero sai da tela, para economizar CPU/bateria
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    }).observe(heroBlock);
  }
}
