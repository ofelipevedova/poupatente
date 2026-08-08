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
      // Exibe animação de sucesso (Toast)
      if (toast) {
        toast.classList.add('is-visible');
        setTimeout(() => {
          toast.classList.remove('is-visible');
        }, 4000);
      }

      // Reseta o formulário
      form.reset();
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
