/**
 * Componente de Filtro e Ordenação de Posts
 * Gerencia a filtragem por abas de categorias e a ordenação por data dos posts.
 */

export function initPostsFilter() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const postCards = document.querySelectorAll('.post-card');
  const sortSelect = document.getElementById('posts-sort');
  const grid = document.getElementById('insights-grid');

  if (!tabButtons.length || !postCards.length) return;

  // Lógica de Filtragem por Categoria
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remover active de todas as abas
      tabButtons.forEach(btn => btn.classList.remove('is-active'));
      // Adicionar active na aba clicada
      button.classList.add('is-active');

      const category = button.getAttribute('data-category');

      postCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Efeito de fade out
        card.style.opacity = '0';
        card.style.transform = 'translateY(8px)';
        card.style.transition = 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
          if (category === 'todos' || cardCategory === category) {
            card.style.display = 'flex';
            // Reflow para disparar a animação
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

  // Lógica de Ordenação (Mais Recente / Mais Antigo)
  if (sortSelect && grid) {
    sortSelect.addEventListener('change', () => {
      const order = sortSelect.value;
      const cardsArray = Array.from(postCards);

      // Ordena o array de cards com base no atributo data-date
      cardsArray.sort((a, b) => {
        const dateA = new Date(a.getAttribute('data-date'));
        const dateB = new Date(b.getAttribute('data-date'));

        return order === 'recentes' ? dateB - dateA : dateA - dateB;
      });

      // Efeito de fade na troca de ordem do grid
      grid.style.opacity = '0';
      grid.style.transition = 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1)';

      setTimeout(() => {
        // Reposiciona os elementos ordenados no grid
        cardsArray.forEach(card => grid.appendChild(card));
        
        // Reflow e fade in
        grid.offsetHeight;
        grid.style.opacity = '1';
      }, 200);
    });
  }
}
