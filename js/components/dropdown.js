/**
 * Componente de Dropdown (Submenus)
 * Gerencia a abertura, fechamento e acessibilidade dos submenus de navegação.
 */

export function initDropdowns() {
  const dropdownContainers = document.querySelectorAll('.has-dropdown');

  dropdownContainers.forEach(container => {
    const toggle = container.querySelector('.dropdown-toggle');
    const menu = container.querySelector('.dropdown-menu');

    if (!toggle || !menu) return;

    // Toggle dropdown ao clicar no botão
    toggle.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita que o evento borbulhe para o documento
      
      const isOpen = container.classList.contains('is-open');
      
      // Fechar outros dropdowns antes de abrir este (Prática Sênior)
      closeAllDropdowns(container);

      if (isOpen) {
        closeDropdown(container, toggle);
      } else {
        openDropdown(container, toggle);
      }
    });
  });

  // Fechar dropdowns ao clicar fora de qualquer menu ativo (Prática Sênior)
  document.addEventListener('click', (e) => {
    const activeDropdown = document.querySelector('.has-dropdown.is-open');
    if (activeDropdown && !activeDropdown.contains(e.target)) {
      const toggle = activeDropdown.querySelector('.dropdown-toggle');
      closeDropdown(activeDropdown, toggle);
    }
  });

  // Fechar dropdowns com a tecla ESC (Acessibilidade Avançada por Teclado)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeDropdown = document.querySelector('.has-dropdown.is-open');
      if (activeDropdown) {
        const toggle = activeDropdown.querySelector('.dropdown-toggle');
        closeDropdown(activeDropdown, toggle);
        toggle.focus(); // Retorna o foco do teclado para o botão que abriu o menu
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
  if (toggle) {
    toggle.setAttribute('aria-expanded', 'false');
  }
}

/**
 * Fecha todos os dropdowns ativos, opcionalmente ignorando um específico
 */
function closeAllDropdowns(excludeContainer = null) {
  const openContainers = document.querySelectorAll('.has-dropdown.is-open');
  openContainers.forEach(container => {
    if (container !== excludeContainer) {
      const toggle = container.querySelector('.dropdown-toggle');
      closeDropdown(container, toggle);
    }
  });
}
