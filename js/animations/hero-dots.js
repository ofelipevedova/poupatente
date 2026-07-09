/**
 * Fundo Animado de Pontos do Hero
 * Grade de pontos com leve ondulação (como dunas de deserto) e um degradê de
 * cinza (branco a preto) sincronizado com a mesma onda — movimento lento e sutil.
 * Como o valor de cinza percorre todo o intervalo branco↔preto, a ponta que
 * coincidir com a cor de fundo atual (clara ou escura) se funde nela sozinha,
 * então o efeito já se adapta ao tema sem precisar de lógica extra por tema.
 */
function initHeroDotsBackground() {
  const canvas = document.getElementById('hero-dots-canvas');
  const heroBlock = document.getElementById('hero-block');
  if (!canvas || !heroBlock || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const SPACING = 32;       // distância entre pontos
  const DOT_RADIUS = 1.5;   // raio do ponto
  const AMPLITUDE = 5;      // deslocamento vertical máximo (bem sutil)
  const FREQ_X = 0.045;     // frequência espacial da onda no eixo X
  const FREQ_Y = 0.09;      // frequência espacial da onda no eixo Y
  const SPEED = 0.00028;    // velocidade lenta de deslocamento da onda no tempo
  const ALPHA = 0.1;        // opacidade máxima dos pontos

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let rafId = null;
  let visible = true;

  function resize() {
    const rect = heroBlock.getBoundingClientRect();
    width = Math.ceil(rect.width);
    height = Math.ceil(rect.height);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / SPACING) + 1;
    rows = Math.ceil(height / SPACING) + 1;
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (let iy = 0; iy < rows; iy++) {
      for (let ix = 0; ix < cols; ix++) {
        const wave = Math.sin(ix * FREQ_X + iy * FREQ_Y - time * SPEED);
        const x = ix * SPACING;
        const y = iy * SPACING + wave * AMPLITUDE;
        const gray = Math.round(((wave + 1) / 2) * 255);

        ctx.beginPath();
        ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${ALPHA})`;
        ctx.fill();
      }
    }
  }

  function loop(time) {
    draw(time);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (rafId || reduceMotion) return;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  resize();
  draw(0);
  if (!reduceMotion) start();

  window.addEventListener('resize', () => {
    resize();
    draw(performance.now());
  });

  // Pausa a animação quando o Hero sai da tela, para economizar CPU/bateria
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    }).observe(heroBlock);
  }
}
