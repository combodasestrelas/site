/* =============================================================
   COMBO DAS ESTRELAS — lines-bg.js
   Efeito: Linhas douradas animadas no fundo das seções escuras
   Agente A2 — Especialista em Animações & Canvas
   ============================================================= */

(function () {
  'use strict';

  /* ── Cria canvas de linhas douradas para uma seção ── */
  function createLinesCanvas(section, options) {
    const canvas = document.createElement('canvas');
    canvas.className = 'lines-bg-canvas';
    Object.assign(canvas.style, {
      position     : 'absolute',
      inset        : '0',
      width        : '100%',
      height       : '100%',
      pointerEvents: 'none',
      zIndex       : '0',
      opacity      : options.opacity || '0.35',
    });
    section.insertBefore(canvas, section.firstChild);
    return canvas;
  }

  /* ── Classe de linha ── */
  function Line(W, H, opts) {
    this.W     = W;
    this.H     = H;
    this.color = opts.color || 'rgba(212, 175, 55, 0.5)';
    this.reset();
  }

  Line.prototype.reset = function () {
    this.x      = Math.random() * this.W;
    this.y      = Math.random() * this.H;
    this.angle  = Math.random() * Math.PI * 2;
    this.speed  = 0.12 + Math.random() * 0.25;
    this.length = 60 + Math.random() * 180;
    this.width  = 0.4 + Math.random() * 1.2;
    this.alpha  = 0;
    this.maxA   = 0.15 + Math.random() * 0.4;
    this.phase  = Math.random() < 0.5 ? 'in' : 'out';
    this.tick   = 0;
    this.life   = 80 + Math.random() * 160;
    this.curve  = (Math.random() - 0.5) * 0.04;
  };

  Line.prototype.update = function () {
    this.tick++;
    this.angle += this.curve;

    const vx = Math.cos(this.angle) * this.speed;
    const vy = Math.sin(this.angle) * this.speed;
    this.x += vx;
    this.y += vy;

    /* fade in / out */
    if (this.tick < 30) {
      this.alpha = Math.min(this.maxA, this.alpha + this.maxA / 30);
    } else if (this.tick > this.life - 30) {
      this.alpha = Math.max(0, this.alpha - this.maxA / 30);
    }

    if (this.tick > this.life || this.x < -200 || this.x > this.W + 200 ||
        this.y < -200 || this.y > this.H + 200) {
      this.reset();
    }
  };

  Line.prototype.draw = function (ctx) {
    const ex = this.x + Math.cos(this.angle) * this.length;
    const ey = this.y + Math.sin(this.angle) * this.length;

    const grad = ctx.createLinearGradient(this.x, this.y, ex, ey);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(0.3, this.color.replace(/[\d.]+\)$/, `${this.alpha})`));
    grad.addColorStop(0.7, this.color.replace(/[\d.]+\)$/, `${this.alpha * 0.6})`));
    grad.addColorStop(1, 'transparent');

    ctx.save();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = grad;
    ctx.lineWidth   = this.width;
    ctx.shadowColor = this.color;
    ctx.shadowBlur  = this.width * 3;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.restore();
  };

  /* ── Inicializa o efeito numa seção ── */
  function initSection(sectionSel, opts) {
    const section = document.querySelector(sectionSel);
    if (!section) return;

    const canvas = createLinesCanvas(section, opts);
    const ctx    = canvas.getContext('2d');
    let W, H, lines = [], animId;

    function resize() {
      W = canvas.width  = section.offsetWidth;
      H = canvas.height = section.offsetHeight;
    }

    function initLines() {
      lines = [];
      const count = opts.count || 55;
      for (let i = 0; i < count; i++) {
        const l = new Line(W, H, opts);
        l.tick  = Math.floor(Math.random() * l.life); /* distribui ao longo do tempo */
        lines.push(l);
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      lines.forEach(l => { l.update(); l.draw(ctx); });
      animId = requestAnimationFrame(draw);
    }

    /* Intersection Observer — pausa quando fora da tela */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          cancelAnimationFrame(animId);
          draw();
        } else {
          cancelAnimationFrame(animId);
        }
      });
    }, { threshold: 0.05 });

    observer.observe(section);
    window.addEventListener('resize', () => { resize(); initLines(); });
    resize();
    initLines();
    draw();
  }

  /* ── Auto-start: seções que recebem o efeito ── */
  function start() {
    /* Seção Sobre — linhas douradas mais visiveis */
    initSection('.sobre-section', {
      color  : 'rgba(212, 175, 55, 1)',
      count  : 70,
      opacity: '0.55',
    });

    /* Seção Núcleo Artístico — linhas mais brilhantes */
    initSection('.nucleo-section', {
      color  : 'rgba(212, 175, 55, 1)',
      count  : 65,
      opacity: '0.50',
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
