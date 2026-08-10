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

  // Envio de formulário com Web3Forms e Toast Premium
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isEn = document.documentElement.getAttribute('lang') === 'en';
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = isEn ? '<span>Sending...</span>' : '<span>Enviando...</span>';
      }

      const formData = new FormData(form);
      formData.append('access_key', '241973d8-a4eb-426f-a6e0-0c97e0976a15');
      formData.append('from_name', 'Poupatente - Avaliação Gratuita');
      formData.append('subject', `Solicitação de Avaliação: ${formData.get('name') || 'Novo Cliente'} - Poupatente`);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200 && json.success) {
          const successMessage = isEn
            ? 'Thank you! Your assessment request has been received. We will contact you soon.'
            : 'Obrigado! Sua solicitação de avaliação foi recebida. Entraremos em contato em breve.';
          showToast(successMessage);
          closeModal();
          form.reset();
        } else {
          alert(json.message || (isEn ? 'An error occurred. Please try again.' : 'Ocorreu um erro ao enviar. Tente novamente.'));
        }
      })
      .catch((err) => {
        console.error('Erro ao enviar avaliação:', err);
        alert(isEn ? 'Could not connect to server. Please try again.' : 'Não foi possível conectar ao servidor. Tente novamente.');
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      });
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
