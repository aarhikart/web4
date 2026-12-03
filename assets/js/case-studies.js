/* ==========================================================================
   Prisma AI — Case Studies Page Interactive Controller
   - Automatic smooth scroll & highlight when navigating from header dropdowns
   - Sector filtering across all 19 Case Studies sections
   ========================================================================== */

(function () {
  'use strict';

  function initCaseStudiesPage() {
    const filterButtons = document.querySelectorAll('.cs-filter-btn');
    const cards = document.querySelectorAll('.cs-section-card');

    if (!cards.length) return;

    function applyFilter(sector) {
      filterButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.filter === sector);
      });

      cards.forEach((card) => {
        const cardSector = card.dataset.sector || '';
        const shouldShow = sector === 'all' || cardSector === sector;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    function scrollToHashSection(hash) {
      if (!hash || !hash.startsWith('#case-study-')) return;
      const target = document.querySelector(hash);
      if (!target) return;

      // Ensure target card is visible if a filter was active
      if (target.classList.contains('is-hidden')) {
        applyFilter('all');
      }

      cards.forEach((c) => c.classList.remove('is-target-highlight'));
      target.classList.add('is-target-highlight');

      const headerOffset = 108;
      const topPos = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, topPos),
        behavior: 'smooth'
      });

      setTimeout(() => {
        target.classList.remove('is-target-highlight');
      }, 2800);
    }

    // Handle initial load with hash from another page or direct link
    if (window.location.hash && window.location.hash.startsWith('#case-study-')) {
      setTimeout(() => {
        scrollToHashSection(window.location.hash);
      }, 120);
    }

    // Handle hash changes (e.g. clicking another Use Case item in header while already on case-studies.html)
    window.addEventListener('hashchange', () => {
      scrollToHashSection(window.location.hash);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCaseStudiesPage);
  } else {
    initCaseStudiesPage();
  }
})();
