/**
 * Navegação: menu mobile, dropdowns, estado ativo, cabeçalho no scroll e traço animado do menu.
 * Script clássico (sem type="module") para expor as funções como globais, na mesma ordem de
 * carregamento das demais páginas — main.js chama todas dentro de um único DOMContentLoaded.
 */

/**
 * Componente do Menu Responsivo (Mobile Menu)
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  // :not(.dropdown-toggle) exclui o botão "Patentes": ele também tem a classe
  // .nav-link, e sem essa exclusão o clique nele fechava o menu inteiro em
  // vez de só abrir/fechar o próprio acordeão (initDropdowns() cuida disso).
  const menuLinks = mobileMenu ? mobileMenu.querySelectorAll('.nav-link:not(.dropdown-toggle)') : [];

  if (!hamburger || !mobileMenu) return;

  const toggleMenu = () => {
    const isActive = hamburger.classList.toggle('is-active');
    mobileMenu.classList.toggle('is-active');
    if (backdrop) backdrop.classList.toggle('is-active', isActive);
    // Mantém o header no estilo "fixo" (não flutuante) enquanto o menu está
    // aberto, mesmo que a página já esteja rolada — evita o vão entre a
    // cápsula flutuante do header e o topo do drawer.
    document.documentElement.classList.toggle('mobile-menu-open', isActive);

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

  // Identifica a página atual pelo nome do arquivo (vazio = raiz = home).
  // insight-post pertence à seção Insights, então herda o item ativo dela.
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const currentPage = page === 'insight-post.html' ? 'insights.html' : page;
  const isSubPage = currentPage !== 'index.html';

  const setActiveLink = (targetHref) => {
    if (!targetHref) return;

    // Coleta TODOS os links correspondentes (menu desktop E menu mobile) —
    // marcar só um deles deixava o outro menu sem o item selecionado.
    const matchesHref = (link) => link.getAttribute('href') === targetHref;
    const matchedDropdowns = Array.from(dropdownLinks).filter(matchesHref);
    const matchedNavs = Array.from(navLinks).filter(matchesHref);

    // Âncoras sem item de menu correspondente (ex: #top do "voltar ao topo")
    // não devem limpar a seleção atual.
    if (!matchedDropdowns.length && !matchedNavs.length) return;

    navLinks.forEach(link => link.classList.remove('is-active'));
    dropdownLinks.forEach(link => link.classList.remove('is-active'));

    if (matchedDropdowns.length) {
      matchedDropdowns.forEach(link => {
        link.classList.add('is-active');
        const dropdownParent = link.closest('.has-dropdown');
        const toggleBtn = dropdownParent && dropdownParent.querySelector('.dropdown-toggle');
        if (toggleBtn) {
          toggleBtn.classList.add('is-active');
        }
      });
      return;
    }

    matchedNavs.forEach(link => link.classList.add('is-active'));
  };

  // Nas páginas internas o item ativo é fixo (a própria página); a ativação por
  // âncora (#...) só faz sentido na home, que navega por seções.
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && !isSubPage) {
        setActiveLink(href);
      }
    }
  });

  const handleInitialNavigationState = () => {
    if (isSubPage) {
      setActiveLink(currentPage);
      return;
    }

    const currentHash = window.location.hash;
    if (currentHash) {
      setActiveLink(currentHash);
    } else {
      setActiveLink('#inicio');
    }
  };

  if (!isSubPage) {
    window.addEventListener('hashchange', handleInitialNavigationState);
  }

  handleInitialNavigationState();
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
