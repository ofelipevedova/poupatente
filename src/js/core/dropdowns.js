'use strict';

function initCustomDropdown({ root, toggleSelector, optionSelector, onSelect }) {
  if (!root) return;

  const toggle = root.querySelector(toggleSelector);
  const options = root.querySelectorAll(optionSelector);
  if (!toggle || !options.length) return;

  const close = () => {
    root.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = root.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  options.forEach((option) => {
    option.addEventListener('click', () => {
      options.forEach((currentOption) => {
        currentOption.classList.remove('is-selected');
        currentOption.setAttribute('aria-selected', 'false');
      });

      option.classList.add('is-selected');
      option.setAttribute('aria-selected', 'true');
      onSelect(option);
      close();
      toggle.focus();
    });
  });

  document.addEventListener('click', (event) => {
    if (!root.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

function initSortDropdown() {
  const root = document.getElementById('sort-dropdown');
  const select = document.getElementById('posts-sort');
  const label = root?.querySelector('.sort-select-label');

  initCustomDropdown({
    root,
    toggleSelector: '.sort-select-toggle',
    optionSelector: '.sort-select-option',
    onSelect: (option) => {
      if (label) label.textContent = option.textContent.trim();
      if (select && select.value !== option.dataset.value) {
        select.value = option.dataset.value;
        select.dispatchEvent(new Event('change'));
      }
    }
  });
}

function initPhoneCountry() {
  const root = document.getElementById('phone-country');
  const label = root?.querySelector('.phone-country-label');
  const hidden = document.getElementById('country-code');
  const phoneInput = document.getElementById('telefone');

  initCustomDropdown({
    root,
    toggleSelector: '.phone-country-toggle',
    optionSelector: '.phone-country-option',
    onSelect: (option) => {
      if (label) label.textContent = option.textContent.trim();
      if (hidden) hidden.value = option.dataset.dial;
      if (phoneInput) phoneInput.placeholder = `${option.dataset.dial} (00) 000-0000`;
    }
  });
}
