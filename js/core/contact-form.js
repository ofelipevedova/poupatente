'use strict';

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

