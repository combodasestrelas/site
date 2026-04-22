/* =============================================================
   COMBO DAS ESTRELAS — whatsapp.js
   Sistema de CTAs WhatsApp Dinâmico
   Agente A1 — Arquiteto Frontend
   ============================================================= */

(function () {
  'use strict';

  const PHONE = '5579991538303';

  /* Tabela de mensagens contextualizadas por seção */
  const MESSAGES = {
    hero       : 'Olá Amelhinha, gostaria de saber mais sobre a Combo das Estrelas!',
    sobre      : 'Amelhinha, quero saber como a Combo pode transformar os eventos da minha escola!',
    metodologia: 'Amelhinha, quero conversar sobre implementar a sua Metodologia na minha escola!',
    nucleo     : 'Amelhinha, quero uma reunião para inserir o Núcleo Artístico na minha Escola!',
    ecoar      : 'Amelhinha, quero saber mais sobre a mentoria ECOAR!',
    videos     : 'Amelhinha, vi os vídeos e quero conversar sobre um evento!',
    contato    : 'Olá Amelhinha! Vi o site e quero conhecer melhor a Combo das Estrelas.',
  };

  /* Gera a URL de WhatsApp */
  function buildWAUrl(key) {
    const msg = MESSAGES[key] || MESSAGES.hero;
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }

  /* Atualiza todos os botões com data-wa-context */
  function applyContextualLinks() {
    document.querySelectorAll('[data-wa-context]').forEach(el => {
      const key = el.dataset.waContext;
      const url = buildWAUrl(key);
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* Botão flutuante do WhatsApp */
  function initFloatButton() {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return;

    /* Atualiza a mensagem do botão flutuante conforme a seção visível */
    const sections = {
      'hero-section'         : 'hero',
      'sobre-section'        : 'sobre',
      'metodologia-section'  : 'metodologia',
      'nucleo-section'       : 'nucleo',
      'ecoar-section'        : 'ecoar',
      'videos-section'       : 'videos',
      'contato-section'      : 'contato',
    };

    let currentCtx = 'hero';

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.className.split(' ')[0];
          const ctx = sections[sectionId];
          if (ctx) {
            currentCtx = ctx;
            btn.setAttribute('href', buildWAUrl(currentCtx));
          }
        }
      });
    }, { threshold: 0.5 });

    Object.keys(sections).forEach(cls => {
      const sec = document.querySelector('.' + cls);
      if (sec) observer.observe(sec);
    });

    /* Label de acessibilidade dinâmico */
    btn.setAttribute('aria-label', 'Falar com a Amelhinha no WhatsApp');
  }

  /* ── Auto-start ── */
  function start() {
    applyContextualLinks();
    initFloatButton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
