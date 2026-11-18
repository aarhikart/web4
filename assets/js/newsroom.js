/* ==========================================================================
   Prisma AI — Interactive Controller for Newsroom Pages
   Pages: Articles, Blogs, Press Releases
   Features: Live Search Filter, Category Tabs, GSAP Scroll Stagger
   ========================================================================== */

(function () {
  'use strict';

  function initNewsroom() {
    const searchInput = document.querySelector('[data-nr-search]');
    const searchClear = document.querySelector('[data-nr-clear]');
    const filterButtons = document.querySelectorAll('[data-nr-filter]');
    const cards = document.querySelectorAll('.nr-card, .nr-press-row');
    const noResults = document.querySelector('.nr-no-results');
    const countDisplay = document.querySelector('[data-nr-count]');
    const totalCount = cards.length;

    let activeCategory = 'all';
    let searchQuery = '';

    function applyFilter() {
      let visibleCount = 0;

      cards.forEach((card) => {
        const title = (card.getAttribute('data-title') || card.innerText || '').toLowerCase();
        const category = (card.getAttribute('data-category') || '').toLowerCase();
        const source = (card.getAttribute('data-source') || '').toLowerCase();

        const matchesCat = activeCategory === 'all' || category.includes(activeCategory);
        const matchesSearch = !searchQuery || title.includes(searchQuery) || source.includes(searchQuery) || category.includes(searchQuery);

        if (matchesCat && matchesSearch) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (countDisplay) {
        countDisplay.textContent = visibleCount === totalCount ? `${totalCount} Stories` : `${visibleCount} of ${totalCount} Stories`;
      }

      if (noResults) {
        if (visibleCount === 0) {
          noResults.classList.add('is-visible');
        } else {
          noResults.classList.remove('is-visible');
        }
      }
    }

    // Filter Buttons
    if (filterButtons.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterButtons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = (btn.getAttribute('data-nr-filter') || 'all').toLowerCase();
          applyFilter();
        });
      });
    }

    // Search Input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = (e.target.value || '').trim().toLowerCase();
        applyFilter();
      });
    }

    // Clear Button
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        applyFilter();
        searchInput.focus();
      });
    }

    // Reset Button in No Results Box
    const resetBtn = document.querySelector('[data-nr-reset]');
    if (resetBtn && searchInput) {
      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        activeCategory = 'all';
        filterButtons.forEach((b, idx) => {
          b.classList.toggle('active', idx === 0);
        });
        applyFilter();
      });
    }

    // GSAP ScrollTrigger entrance animations
    if (window.gsap && window.ScrollTrigger) {
      const cardsToAnimate = Array.from(cards).slice(0, 12);
      if (cardsToAnimate.length) {
        gsap.from(cardsToAnimate, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsToAnimate[0].parentElement,
            start: 'top 85%',
            once: true
          }
        });
      }

      const spotlight = document.querySelector('.nr-spotlight-card');
      if (spotlight) {
        gsap.from(spotlight, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: spotlight,
            start: 'top 85%',
            once: true
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNewsroom);
  } else {
    initNewsroom();
  }
})();
