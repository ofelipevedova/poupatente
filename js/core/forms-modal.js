/**
 * Formulários, modal e filtros: filtro/ordenação de posts, fallback de scroll reveal,
 * validação do formulário de contato, sistema de idiomas e modal de avaliação gratuita.
 * Script clássico (sem type="module") para expor as funções como globais, na mesma ordem de
 * carregamento das demais páginas — main.js chama todas dentro de um único DOMContentLoaded.
 */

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
