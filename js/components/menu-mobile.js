/**
 * Componente do Menu Responsivo (Mobile Menu)
 * Gerencia a abertura e fechamento do menu de navegação em dispositivos móveis.
 */

export function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuLinks = mobileMenu ? mobileMenu.querySelectorAll('.nav-link') : [];

  if (!hamburger || !mobileMenu) return;

  const toggleMenu = () => {
    const isActive = hamburger.classList.toggle('is-active');
    mobileMenu.classList.toggle('is-active');
    
    // Configura a acessibilidade do botão hambúrguer
    hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    
    // Evita rolagem da página por baixo do menu mobile aberto (Prática Sênior)
    if (isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  // Evento de clique para o botão hambúrguer
  hamburger.addEventListener('click', toggleMenu);

  // Fechar o menu ao clicar em qualquer link (útil para links âncoras/Single Page)
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger.classList.contains('is-active')) {
        toggleMenu();
      }
    });
  });

  // Fechar o menu se a tela for redimensionada para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && hamburger.classList.contains('is-active')) {
      toggleMenu();
    }
  });
}
