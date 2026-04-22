/* =============================================================
   COMBO DAS ESTRELAS — glitter.js
   Efeito 5.3: Chuva de Purpurina Dourada na Metodologia
   Agente A2 — Especialista em Animações & Canvas
   ============================================================= */

(function () {
  'use strict';

  let glitters = [];
  let container = null;
  let running   = false;

  const COUNT  = 110;  /* Partículas suficientes para bordas visíveis mas não poluentes */
  const COLORS = ['#D4AF37', '#FFD700', '#FFF8DC', '#C0A030', '#F5DEB3', '#FFEC8B'];

  /* —— Cria uma partícula de glitter lateral —— */
  function createGlitter() {
    const el = document.createElement('div');
    el.className = 'glitter-particle';

    const size    = 1.2 + Math.random() * 2.2;   /* pequeno mas visível: 1.2–3.4px */
    const color   = COLORS[Math.floor(Math.random() * COLORS.length)];
    const delay   = Math.random() * 7;
    const dur     = 5 + Math.random() * 6;        /* lento e suave */
    const opacity = 0.35 + Math.random() * 0.50;  /* sutil mas perceptível */
    const isSquare= Math.random() > 0.4;

    /* Bordas: 0%–22% (esquerda) ou 78%–100% (direita) — leve incursão ao centro */
    const side = Math.random() < 0.5 ? 'left' : 'right';
    /* Concentra a maioria na borda extrema, poucos chegam mais ao centro */
    const edgeBias = Math.pow(Math.random(), 1.6); /* bias para a borda */
    const left = side === 'left'
      ? edgeBias * 22              /* maioria perto de 0%, alguns chegam a 22% */
      : 100 - edgeBias * 22;       /* maioria perto de 100%, alguns chegam a 78% */

    Object.assign(el.style, {
      position    : 'absolute',
      top         : '-8px',
      left        : left + '%',
      width       : size + 'px',
      height      : size + 'px',
      background  : color,
      borderRadius: isSquare ? '1px' : '50%',
      opacity     : opacity,
      animation   : `glitter-fall ${dur}s ${delay}s linear infinite`,
      willChange  : 'transform, opacity',
      pointerEvents: 'none',
      boxShadow   : `0 0 ${size * 2.8}px ${color}, 0 0 ${size * 5}px ${color}44`,
    });

    return el;
  }

  /* —— Inicializa o efeito de glitter —— */
  function initGlitter() {
    container = document.querySelector('.glitter-container');
    if (!container) {
      /* Cria o container se não existir dentro da metodologia */
      const sec = document.querySelector('.metodologia-section');
      if (!sec) return;

      container = document.createElement('div');
      container.className = 'glitter-container';
      sec.insertBefore(container, sec.firstChild);
    }

    for (let i = 0; i < COUNT; i++) {
      container.appendChild(createGlitter());
    }

    running = true;
  }

  /* ── Controla com IntersectionObserver para performance ── */
  function observeSection() {
    const sec = document.querySelector('.metodologia-section');
    if (!sec) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!container) return;
        const particles = container.querySelectorAll('.glitter-particle');
        particles.forEach(p => {
          p.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
        });
      });
    }, { threshold: 0.1 });

    observer.observe(sec);
  }

  /* ── Auto-start ── */
  function start() {
    initGlitter();
    observeSection();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
