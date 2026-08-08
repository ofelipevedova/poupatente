'use strict';

function initLanguage() {
  const languageButtons = document.querySelectorAll('[data-lang-switch]');

  const setLanguage = (lang) => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('poupatente-lang', lang);
    window.applyPoupatenteTranslations?.(lang);

    // Atualiza os seletores de idiomas visuais
    languageButtons.forEach(btn => {
      if (btn.getAttribute('data-lang-switch') === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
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
