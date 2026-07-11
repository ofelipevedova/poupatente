'use strict';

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

