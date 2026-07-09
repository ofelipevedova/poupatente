/**
 * Componente de Navegação Ativa (Suporta Múltiplas Páginas)
 * Gerencia dinamicamente a marcação visual (.is-active) dos itens de menu baseados em caminhos físicos e âncoras.
 */

export function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-list .nav-link, .mobile-menu .nav-link');
  const dropdownLinks = document.querySelectorAll('.dropdown-menu .dropdown-link');

  const pathname = window.location.pathname;
  const isInsightsPage = pathname.includes('insights.html');

  // Função central para definir o estado ativo
  const setActiveLink = (targetHref) => {
    if (!targetHref) return;

    // 1. Remover classes ativas de todos os itens do menu e submenus
    navLinks.forEach(link => link.classList.remove('is-active'));
    dropdownLinks.forEach(link => link.classList.remove('is-active'));

    // 2. Encontrar e ativar o item correspondente ao link principal ou sublink
    let matchedLink = null;
    
    // Procura nos links de submenus
    dropdownLinks.forEach(link => {
      if (link.getAttribute('href') === targetHref) {
        matchedLink = link;
      }
    });

    if (matchedLink) {
      matchedLink.classList.add('is-active');
      
      // Se for um link de submenu, precisamos ativar o botão pai (dropdown-toggle) no header principal
      const dropdownParent = matchedLink.closest('.has-dropdown');
      if (dropdownParent) {
        const toggleBtn = dropdownParent.querySelector('.dropdown-toggle');
        if (toggleBtn) {
          toggleBtn.classList.add('is-active');
        }
      }
      return;
    }

    // Procura nos links principais
    navLinks.forEach(link => {
      if (link.getAttribute('href') === targetHref) {
        matchedLink = link;
      }
    });

    if (matchedLink) {
      matchedLink.classList.add('is-active');
    }
  };

  // Escutar clique em links principais
  navLinks.forEach(link => {
    if (link.classList.contains('dropdown-toggle')) return;

    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      // Só gerencia localmente se for uma âncora local pura (começa com #)
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    });
  });

  // Escutar clique em links de submenus
  dropdownLinks.forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      // Só gerencia localmente se for uma âncora local pura (começa com #)
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    });
  });

  // Escutar clique em botões globais da página que possam conter âncoras locais
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && !isInsightsPage) {
        setActiveLink(href);
      }
    }
  });

  // Sincronizar estado inicial com base na página atual e no hash
  const handleInitialNavigationState = () => {
    if (isInsightsPage) {
      // Se estiver na página de insights, mantém o item "Insights" ativo
      setActiveLink('insights.html');
      return;
    }

    const currentHash = window.location.hash;
    if (currentHash) {
      setActiveLink(currentHash);
    } else {
      // Caso não haja hash e seja a Home, ativa o link padrão "Home" (#inicio)
      const isHomePage = pathname.includes('index.html') || pathname.endsWith('/') || pathname === '';
      if (isHomePage) {
        setActiveLink('#inicio');
      }
    }
  };

  // Escuta mudanças de hash na URL (apenas se estivermos na página inicial)
  if (!isInsightsPage) {
    window.addEventListener('hashchange', handleInitialNavigationState);
  }
  
  // Executa no load inicial da página
  handleInitialNavigationState();
}
