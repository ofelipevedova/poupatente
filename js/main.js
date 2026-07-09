/**
 * Script de Entrada Principal (Main Entry Point)
 * Apenas orquestra a chamada de todas as funções initXxx(), definidas em scripts clássicos
 * carregados antes deste (js/core/*.js e js/animations/*.js) — sem type="module", para
 * evitar erros de CORS em visualizações via protocolo local (file://).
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
