/* =============================================================
   COMBO DAS ESTRELAS — carousel.js
   Carrossel de Fotos + Tabs de Vídeos
   Agente A1 — Arquiteto Frontend
   ============================================================= */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     CARROSSEL DE FOTOS "QUEM SOMOS"
     ═══════════════════════════════════════════════════════════ */
  function initPhotoCarousel() {
    const wrapper = document.querySelector('.carousel-wrapper');
    const track   = document.querySelector('.carousel-track');
    if (!track) return;

    const slides  = [...track.querySelectorAll('.carousel-slide')];
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const dotsWr  = document.querySelector('.carousel-dots');
    let current   = 0;
    let autoplay;
    let startX    = 0;
    let isDragging= false;

    /* Cria os dots de paginação */
    if (dotsWr) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className   = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWr.appendChild(dot);
      });
    }

    /* --- Navegação --- */
    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;

      /* Atualiza dots */
      if (dotsWr) {
        dotsWr.querySelectorAll('.carousel-dot').forEach((d, i) => {
          d.classList.toggle('active', i === current);
        });
      }
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);

    /* --- Autoplay --- */
    function startAutoplay() {
      autoplay = setInterval(next, 4000);
    }

    function stopAutoplay() {
      clearInterval(autoplay);
    }

    startAutoplay();
    if (wrapper) {
      wrapper.addEventListener('mouseenter', stopAutoplay);
      wrapper.addEventListener('mouseleave', startAutoplay);
    }

    /* --- Touch / Swipe --- */
    function handleTouchStart(e) {
      startX   = e.touches ? e.touches[0].clientX : e.clientX;
      isDragging = true;
    }

    function handleTouchEnd(e) {
      if (!isDragging) return;
      const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 40) {
        diff > 0 ? next() : prev();
      }
      isDragging = false;
    }

    if (track) {
      track.addEventListener('touchstart',  handleTouchStart, { passive: true });
      track.addEventListener('touchend',    handleTouchEnd);
      track.addEventListener('mousedown',   handleTouchStart);
      track.addEventListener('mouseup',     handleTouchEnd);
    }

    /* --- Teclado --- */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    });
  }


  /* ═══════════════════════════════════════════════════════════
     TABS + CARROSSEL DE VÍDEOS
     ═══════════════════════════════════════════════════════════ */
  function initVideoTabs() {
    const tabs   = [...document.querySelectorAll('.video-tab-btn')];
    const grids  = document.querySelectorAll('.video-category');
    if (!tabs.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.category;

        /* Ativa tab selecionada */
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        /* Mostra apenas o grid correto */
        grids.forEach(grid => {
          if (grid.dataset.category === target) {
            grid.style.display = 'grid';
            grid.querySelectorAll('.video-card').forEach((card, i) => {
              card.style.animation = 'none';
              card.offsetHeight; /* reflow */
              card.style.animation = `fadeIn 0.4s ${i * 0.08}s ease forwards`;
            });
          } else {
            grid.style.display = 'none';
          }
        });
      });
    });
  }


  /* ═══════════════════════════════════════════════════════════
     MODAL DE VÍDEO
     ═══════════════════════════════════════════════════════════ */
  function initVideoModal() {
    const overlay  = document.querySelector('.video-modal-overlay');
    const closeBtn = document.querySelector('.video-modal-close');
    const iframe   = overlay ? overlay.querySelector('iframe') : null;

    if (!overlay) return;

    /* Abre modal ao clicar em qualquer .video-card */
    document.querySelectorAll('.video-card[data-video-id]').forEach(card => {
      card.addEventListener('click', () => {
        const videoId = card.dataset.videoId;
        if (iframe && videoId) {
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        }
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    /* Fecha modal */
    function closeModal() {
      overlay.classList.remove('active');
      if (iframe) iframe.src = '';
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }


  /* ── Auto-start ── */
  function start() {
    initPhotoCarousel();
    initVideoTabs();
    initVideoModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
