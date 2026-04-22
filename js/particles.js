/* =============================================================
   COMBO DAS ESTRELAS — particles.js
   Efeito 5.1: Canvas Partículas Douradas no Hero
   Agente A2 — Especialista em Animações & Canvas
   ============================================================= */

(function () {
  'use strict';

  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  let W, H;

  const COLORS = ['#D4AF37', '#FFD700', '#F5DEB3', '#C8A020', '#FFF8DC'];
  const COUNT  = 100;

  /* ── Seta o tamanho do canvas ── */
  function resize() {
    const hero = canvas.closest('.hero-section') || document.body;
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }

  /* ── Cria uma partícula aleatória ── */
  function createParticle(fromTop = false) {
    const size = 1.5 + Math.random() * 4.5;
    return {
      x       : Math.random() * W,
      y       : fromTop ? -size : Math.random() * H,
      size,
      color   : COLORS[Math.floor(Math.random() * COLORS.length)],
      speedY  : -(0.2 + Math.random() * 0.6),
      speedX  : 0,
      sineFreq: 0.008 + Math.random() * 0.012,
      sineAmp : 0.5 + Math.random() * 1.5,
      opacity : 0.2 + Math.random() * 0.8,
      opDir   : Math.random() > 0.5 ? 1 : -1,
      opSpeed : 0.003 + Math.random() * 0.004,
      tick    : Math.random() * Math.PI * 2,
    };
  }

  /* ── Inicializa todas as partículas ── */
  function init() {
    particles = [];
    for (let i = 0; i < COUNT; i++) {
      particles.push(createParticle());
    }
  }

  /* ── Desenha e move cada partícula ── */
  function update() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, i) => {
      /* Oscilação horizontal senoidal */
      p.tick   += p.sineFreq;
      p.speedX  = Math.sin(p.tick) * p.sineAmp * 0.3;

      p.x += p.speedX;
      p.y += p.speedY;

      /* Pulso de opacidade */
      p.opacity += p.opSpeed * p.opDir;
      if (p.opacity >= 1)   { p.opacity = 1;   p.opDir = -1; }
      if (p.opacity <= 0.1) { p.opacity = 0.1; p.opDir = 1;  }

      /* Reposiciona quando sai pelo topo */
      if (p.y + p.size < 0) {
        particles[i] = createParticle(true);
        particles[i].y = H + p.size;
        return;
      }

      /* Desenha */
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur  = p.size * 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    animationId = requestAnimationFrame(update);
  }

  /* ── API pública ── */
  window.heroParticles = {
    start() {
      resize();
      init();
      update();
    },
    stop() {
      cancelAnimationFrame(animationId);
    },
  };

  window.addEventListener('resize', () => {
    resize();
    init();
  });

  /* Auto-start quando este script carrega */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.heroParticles.start);
  } else {
    window.heroParticles.start();
  }
})();
