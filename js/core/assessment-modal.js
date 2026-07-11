'use strict';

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

