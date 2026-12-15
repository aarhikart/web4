/* ==========================================================================
   PRISMA AI — Case Studies Filter & Deep-Link Hash Scroll
   ========================================================================== */

(function () {
  'use strict';

  function initCaseStudies() {
    const filterButtons = document.querySelectorAll('[data-cs-filter]');
    const cards = document.querySelectorAll('.ns-cs-card');
    const countEl = document.getElementById('csVisibleCount');

    if (!cards.length) return;

    function applyFilter(filter) {
      let visible = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.sector === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.setProperty('--ns-delay', `${Math.min(visible % 4, 3) * 45}ms`);
          card.classList.remove('is-visible');
          requestAnimationFrame(() => card.classList.add('is-visible'));
          visible += 1;
        }
      });
      if (countEl) {
        countEl.textContent = `SHOWING ${String(visible).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')} CASE STUDIES`;
      }
      filterButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.csFilter === filter);
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.csFilter));
    });

    function scrollToHash() {
      const hash = window.location.hash;
      if (!hash) return;
      const target = document.querySelector(hash);
      if (target && target.classList.contains('ns-cs-card')) {
        applyFilter('all');
        setTimeout(() => {
          const y = target.getBoundingClientRect().top + window.scrollY - 98;
          window.scrollTo({ top: y, behavior: 'smooth' });
          target.style.borderColor = 'var(--text)';
          setTimeout(() => {
            target.style.borderColor = '';
          }, 2200);
        }, 120);
      }
    }

    window.addEventListener('hashchange', scrollToHash);
    scrollToHash();
  }

  document.addEventListener('DOMContentLoaded', initCaseStudies);
})();
