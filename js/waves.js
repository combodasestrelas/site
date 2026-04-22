/* =============================================================
   COMBO DAS ESTRELAS — waves.js
   Efeito 5.5: Ondas Cósmicas Animadas no Projeto Ecoar
   Agente A2 — Especialista em Animações & Canvas
   ============================================================= */

(function () {
  'use strict';

  let canvas, ctx;
  let W, H;
  let animId;
  let tick = 0;

  /* Configuração das 5 ondas cósmicas */
  const WAVES = [
    { color: 'rgba(123, 47, 190, 0.40)', amplitude: 60,  frequency: 0.008, speed: 0.008, phase: 0,   thickness: 2.5  },
    { color: 'rgba(155, 61, 255, 0.25)', amplitude: 90,  frequency: 0.006, speed: 0.006, phase: 1.0,  thickness: 1.5  },
    { color: 'rgba(255, 107, 0,  0.18)', amplitude: 45,  frequency: 0.010, speed: 0.010, phase: 2.1,  thickness: 2.0  },
    { color: 'rgba(123, 47, 190, 0.20)', amplitude: 110, frequency: 0.005, speed: 0.004, phase: 3.5,  thickness: 1.0  },
    { color: 'rgba(255, 140, 0,  0.12)', amplitude: 75,  frequency: 0.007, speed: 0.012, phase: 0.7,  thickness: 1.8  },
  ];

  /* ── Cria o canvas dentro da seção ECOAR ── */
  function setup() {
    const sec = document.querySelector('.ecoar-section');
    if (!sec) return;

    canvas = document.getElementById('ecoar-waves');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ecoar-waves';
      sec.insertBefore(canvas, sec.firstChild);
    }

    ctx = canvas.getContext('2d');
    resize();
    draw();
  }

  /* ── Dimensões ── */
  function resize() {
    if (!canvas) return;
    W = canvas.width  = canvas.offsetWidth  || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  /* ── Desenha uma onda senoidal ── */
  function drawWave(wave) {
    ctx.beginPath();
    ctx.strokeStyle  = wave.color;
    ctx.lineWidth    = wave.thickness;
    ctx.shadowColor  = wave.color;
    ctx.shadowBlur   = 12;

    for (let x = 0; x <= W; x += 2) {
      const y = H / 2
        + Math.sin(x * wave.frequency + tick * wave.speed + wave.phase) * wave.amplitude
        + Math.sin(x * wave.frequency * 1.7 + tick * wave.speed * 0.7 + wave.phase * 1.3) * (wave.amplitude * 0.35);

      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }

    ctx.stroke();
  }

  /* ── Loop principal ── */
  function draw() {
    ctx.clearRect(0, 0, W, H);

    WAVES.forEach(wave => drawWave(wave));

    tick++;
    animId = requestAnimationFrame(draw);
  }

  /* ── Pausa quando fora da tela ── */
  function observeSection() {
    const sec = document.querySelector('.ecoar-section');
    if (!sec || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cancelAnimationFrame(animId);
          draw();
        } else {
          cancelAnimationFrame(animId);
        }
      });
    }, { threshold: 0.05 });

    observer.observe(sec);
  }

  /* ── Auto-start ── */
  function start() {
    setup();
    observeSection();
  }

  window.addEventListener('resize', resize);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
