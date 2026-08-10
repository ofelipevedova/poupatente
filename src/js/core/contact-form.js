'use strict';

function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('success-toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [
      { input: document.getElementById('nome'), group: document.getElementById('group-nome'), valid: (value) => Boolean(value.trim()) },
      { input: document.getElementById('sobrenome'), group: document.getElementById('group-sobrenome'), valid: (value) => Boolean(value.trim()) },
      { input: document.getElementById('assunto'), group: document.getElementById('group-assunto'), valid: (value) => Boolean(value.trim()) }
    ];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    fields.splice(2, 0, { input: document.getElementById('email'), group: document.getElementById('group-email'), valid: (value) => emailPattern.test(value.trim()) });

    const invalidFields = fields.filter(({ input, valid }) => !valid(input.value));
    fields.forEach(({ input, group }) => {
      const hasError = invalidFields.some(({ input: invalidInput }) => invalidInput === input);
      group.classList.toggle('has-error', hasError);
      input.setAttribute('aria-invalid', String(hasError));
    });

    if (!invalidFields.length) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
      }

      const formData = new FormData(form);
      formData.append('access_key', '241973d8-a4eb-426f-a6e0-0c97e0976a15');
      formData.append('from_name', 'Poupatente - Formulário de Contato');
      formData.append('subject', `Novo contato: ${document.getElementById('nome').value} - Poupatente`);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200 && json.success) {
          if (toast) {
            toast.classList.add('is-visible');
            setTimeout(() => {
              toast.classList.remove('is-visible');
            }, 4000);
          }
          form.reset();
        } else {
          alert(json.message || 'Ocorreu um erro ao enviar a mensagem. Tente novamente.');
        }
      })
      .catch((err) => {
        console.error('Erro ao enviar formulário:', err);
        alert('Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.');
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      });
    } else {
      invalidFields[0].input.focus();
    }
  });

  // Limpar erro ao digitar
  const inputs = form.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
        input.setAttribute('aria-invalid', 'false');
      }
    });
  });
}
