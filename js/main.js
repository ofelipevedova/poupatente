/**
 * Ponto de entrada da aplicação.
 *
 * Cada página carrega somente os módulos necessários. Por isso, os
 * inicializadores são opcionais: a ausência de um módulo não deve impedir o
 * funcionamento dos demais componentes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const initializers = [
    'initPageTransitions',
    'initMobileMenu',
    'initDropdowns',
    'initNavigation',
    'initPostsFilter',
    'initSortDropdown',
    'initScrollReveal',
    'initContactForm',
    'initPhoneCountry',
    'initHeaderScroll',
    'initMenuPillStroke',
    'initLanguage',
    'initAssessmentModal',
    'initCtaBanner',
    'initHomeGSAP',
    'initAboutGSAP',
    'initInventionGSAP',
    'initIndustrialDesignGSAP',
    'initTrademarksAnimations',
    'initTrademarksCarousel',
    'initTrademarksFaq',
    'initContactGSAP',
    'initHeroDotsBackground'
  ];

  initializers.forEach((initializerName) => {
    const initializer = window[initializerName];
    if (typeof initializer === 'function') {
      initializer();
    }
  });
});
