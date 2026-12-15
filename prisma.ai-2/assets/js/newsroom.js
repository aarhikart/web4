/* ==========================================================================
   PRISMA AI — Newsroom Live Category Filter & Keyword Search
   ========================================================================== */

(function () {
  'use strict';

  function initNewsroom() {
    const filterBtns = document.querySelectorAll('[data-nr-filter]');
    const searchInput = document.querySelector('[data-nr-search]');
    const clearBtn = document.querySelector('[data-nr-clear]');
    const cards = document.querySelectorAll('[data-nr-card]');
    const countEl = document.querySelector('[data-nr-count]');

    if (!cards.length) return;

    let activeFilter = 'all';
    let query = '';

    function update() {
      const q = query.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const cat = card.dataset.category || '';
        const text = (card.textContent || '').toLowerCase() + ' ' + (card.dataset.source || '').toLowerCase();
        const catMatch = activeFilter === 'all' || cat === activeFilter;
        const qMatch = !q || text.includes(q);
        const show = catMatch && qMatch;
        card.style.display = show ? '' : 'none';
        if (show) {
          const animEl = card.querySelector('.ns-card') || card;
          animEl.style.setProperty('--ns-delay', `${Math.min(visible % 3, 2) * 45}ms`);
          animEl.classList.remove('is-visible');
          requestAnimationFrame(() => animEl.classList.add('is-visible'));
          visible += 1;
        }
      });
      if (countEl) {
        countEl.textContent = `${visible} ${visible === 1 ? 'Story' : 'Stories'}`;
      }
      if (clearBtn) {
        clearBtn.style.display = q ? 'inline-flex' : 'none';
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.nrFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value || '';
        update();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        query = '';
        update();
        searchInput.focus();
      });
    }

    update();
  }

  document.addEventListener('DOMContentLoaded', initNewsroom);
})();
