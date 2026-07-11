/**
 * Transições Suaves entre Páginas (Fade In/Out)
 * Script clássico (sem type="module") que expõe initPageTransitions() como global.
 *
 * Entrada: o body começa transparente (CSS em base.css, só quando html.js) e ganha
 * .page-loaded no DOMContentLoaded, fazendo um fade-in curto.
 * Saída: cliques em links internos para OUTRA página fazem fade-out antes de navegar.
 *
 * Apenas opacity é animada — transform no <body> quebraria position:fixed/sticky
 * do header e do menu mobile (transform cria novo containing block).
 */
function initPageTransitions() {
  const FADE_OUT_MS = 220;

  // Respeita quem prefere movimento reduzido: navegação instantânea
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fade-in de entrada
  const show = () => document.body.classList.add('page-loaded');
  if (reduceMotion) {
    document.body.style.transition = 'none';
  }
  show();

  // bfcache: ao voltar pelo histórico o navegador restaura a página congelada
  // (ainda com o fade-out aplicado) — restaura a opacidade imediatamente.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) show();
  });

  if (reduceMotion) return;

  // Fade-out ao navegar para outra página do site
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const link = e.target.closest('a[href]');
    if (!link) return;

    // Ignora nova aba/download e protocolos externos (mailto:, tel:, wa.me...)
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    // Ignora âncoras dentro da própria página (scroll suave cuida disso)
    if (url.pathname === window.location.pathname && url.hash) return;

    e.preventDefault();
    document.body.classList.remove('page-loaded');
    setTimeout(() => { window.location.href = link.href; }, FADE_OUT_MS);
  });
}
