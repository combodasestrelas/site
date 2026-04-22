/* =============================================================
   COMBO DAS ESTRELAS — main.js
   Controlador Principal: Header, Scroll Reveal, Transição
   ECOAR, Typewriter, Scroll-to-top
   Agente A2 — Especialista em Animações & Canvas
   ============================================================= */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     5.9 — HEADER BLUR ON SCROLL
     ═══════════════════════════════════════════════════════════ */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
  }


  /* ═══════════════════════════════════════════════════════════
     5.7 — SCROLL REVEAL (IntersectionObserver)
     ═══════════════════════════════════════════════════════════ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
    );

    if (!revealEls.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); /* Dispara apenas uma vez */
        }
      });
    }, {
      threshold : 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    revealEls.forEach(el => observer.observe(el));
  }


  /* ═══════════════════════════════════════════════════════════
     5.4 — TRANSIÇÃO BLACK → PURPLE
     ═══════════════════════════════════════════════════════════ */
  function initColorTransition() {
    const ecoarSec = document.querySelector('.ecoar-section');
    if (!ecoarSec) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.body.classList.add('in-ecoar');
          document.body.classList.remove('entering-ecoar');
        } else {
          const rect = ecoarSec.getBoundingClientRect();
          if (rect.top > 0) {
            /* Usuário está acima da seção Ecoar */
            document.body.classList.remove('in-ecoar');
            document.body.classList.remove('entering-ecoar');
          }
        }
      });
    }, { threshold: 0.15 });

    /* Observer de pré-transição (Núcleo → começa a virar roxo) */
    const nucleoSec = document.querySelector('.nucleo-section');
    if (nucleoSec) {
      const preObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            document.body.classList.add('entering-ecoar');
          } else {
            const rect = nucleoSec.getBoundingClientRect();
            if (rect.top > 0) {
              document.body.classList.remove('entering-ecoar');
            }
          }
        });
      }, { threshold: 0.6 });

      preObserver.observe(nucleoSec);
    }

    observer.observe(ecoarSec);
  }


  /* ═══════════════════════════════════════════════════════════
     5.2 — TYPEWRITER EFFECT
     ═══════════════════════════════════════════════════════════ */
  function initTypewriter() {
    const target = document.querySelector('.hero-typewriter');
    if (!target) return;

    const text     = target.textContent.trim();
    const cursor   = document.querySelector('.typewriter-cursor');
    target.textContent = '';
    let i = 0;

    /* Aguarda 0.8s antes de iniciar */
    setTimeout(function type() {
      if (i < text.length) {
        target.textContent += text[i++];
        setTimeout(type, 65 + Math.random() * 45);
      } else {
        /* Remove cursor piscante depois de completar */
        setTimeout(() => {
          if (cursor) cursor.style.display = 'none';
        }, 2000);
      }
    }, 800);
  }


  /* ═══════════════════════════════════════════════════════════
     HAMBURGER — MENU MOBILE
     ═══════════════════════════════════════════════════════════ */
  function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMobile = document.querySelector('.nav-mobile');
    const overlay   = document.querySelector('.nav-overlay');
    if (!hamburger || !navMobile) return;

    function toggleMenu() {
      const isOpen = hamburger.classList.toggle('open');
      navMobile.classList.toggle('active', isOpen);
      if (overlay) overlay.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function closeMenu() {
      hamburger.classList.remove('open');
      navMobile.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    /* Fecha ao clicar em um link do menu mobile */
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }


  /* ═══════════════════════════════════════════════════════════
     SCROLL TO TOP
     ═══════════════════════════════════════════════════════════ */
  function initScrollTop() {
    const btn = document.getElementById('scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ═══════════════════════════════════════════════════════════
     ÂNCORAS COM SCROLL SUAVE (para browsers antigos)
     ═══════════════════════════════════════════════════════════ */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const id  = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;

        e.preventDefault();
        const headerH = document.querySelector('.site-header')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }


  /* ═══════════════════════════════════════════════════════════
     PARALLAX SUAVE DO HERO BG
     ═══════════════════════════════════════════════════════════ */
  function initHeroParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > window.innerHeight) return;
      const offset = window.scrollY * 0.25;
      heroBg.style.transform = `scale(1.05) translateY(${offset}px)`;
    }, { passive: true });
  }


  /* ═══════════════════════════════════════════════════════════
     INTRO VIDEO LOGIC
     ═══════════════════════════════════════════════════════════ */
  function initIntroVideo() {
    const introOverlay = document.getElementById('intro-overlay');
    const introVideo = document.getElementById('intro-video');
    const skipBtn = document.getElementById('skip-intro');

    if (!introOverlay || !introVideo) return;

    // A intro está presente, adicionar classe para bloquear scroll
    document.body.classList.add('intro-active');

    let introFinished = false;

    const hideIntro = () => {
      if (introFinished) return;
      introFinished = true;
      introOverlay.classList.add('hidden');
      document.body.classList.remove('intro-active');
      
      // Espera a transição de CSS terminar para remover o elemento ou dar display none
      setTimeout(() => {
        introOverlay.style.display = 'none';
        introVideo.pause();
        introVideo.src = "";
      }, 1000);
    };

    // Pular intro
    if (skipBtn) {
      skipBtn.addEventListener('click', hideIntro);
    }

    // Terminou o vídeo
    introVideo.addEventListener('ended', hideIntro);

    // Erro ao carregar ou autoplay bloqueado
    introVideo.addEventListener('error', hideIntro);

    // Garantir que a intro não trave o site pra sempre se houver problemas de rede (timeout 12s de segurança se for mt longo)
    // Se o vídeo for longo, removemos o timeout, vamos depender do evento "ended" e do botão skip.
    // Tenta dar play explicitamente
    const playPromise = introVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay prevenido pelo navegador
        hideIntro();
      });
    }
  }


  /* ═══════════════════════════════════════════════════════════
     INICIALIZAÇÃO
     ═══════════════════════════════════════════════════════════ */
  function init() {
    initIntroVideo();
    initHeaderScroll();
    initScrollReveal();
    initColorTransition();
    initTypewriter();
    initMobileMenu();
    initScrollTop();
    initSmoothAnchors();
    initHeroParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
