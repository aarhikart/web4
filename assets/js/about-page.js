/* ==========================================================================
   Prisma AI — About Page Interactive Module & GSAP Scroll Choreography
   Scoped strictly to about.html (does not alter any other page)
   ========================================================================== */

(function () {
  'use strict';

  function initAboutInteractions() {
    /* 1. Executive Category Filter */
    const filterBtns = document.querySelectorAll('.av-filter-btn');
    const leaderCards = document.querySelectorAll('.av-leader-card');
    if (filterBtns.length && leaderCards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = btn.dataset.filter;
          filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          leaderCards.forEach((card) => {
            const match = group === 'all' || card.dataset.group === group;
            card.style.display = match ? '' : 'none';
          });
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
      });
    }

    /* 2. Executive Full Bio Modal & Award Lightbox */
    const modal = document.getElementById('avModal');
    const modalContent = document.getElementById('avModalContent');
    const modalClose = document.getElementById('avModalClose');

    function openModal(html) {
      if (!modal || !modalContent) return;
      modalContent.innerHTML = html;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Leader full bio buttons
    document.querySelectorAll('.av-bio-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.av-leader-card');
        if (!card) return;
        const name = card.querySelector('h3')?.textContent || '';
        const role = card.querySelector('.av-leader-role')?.textContent || '';
        const img = card.querySelector('.av-leader-avatar img')?.getAttribute('src') || '';
        const fullBioEl = card.querySelector('.av-full-bio');
        const bioHTML = fullBioEl ? fullBioEl.innerHTML : '';

        openModal(`
          <div class="av-modal-header">
            <img src="${img}" alt="${name}" />
            <div>
              <h3>${name}</h3>
              <span>${role}</span>
            </div>
          </div>
          <div class="av-modal-body">${bioHTML}</div>
        `);
      });
    });

    // Award lightbox cards
    document.querySelectorAll('.av-award-card').forEach((card) => {
      card.addEventListener('click', () => {
        const img = card.querySelector('.av-award-media img')?.getAttribute('src') || '';
        const title = card.querySelector('h3')?.textContent || '';
        const subtitle = card.querySelector('.av-award-body span')?.textContent || '';
        const desc = card.querySelector('.av-award-body p')?.textContent || '';
        openModal(`
          <img class="av-lightbox-img" src="${img}" alt="${title}" />
          <span class="av-role-tag">${subtitle}</span>
          <h3 style="margin-top:8px;font:500 24px/1.2 var(--display);color:var(--white);">${title}</h3>
          <p style="margin-top:12px;font-size:14px;line-height:1.75;color:var(--slate-light);">${desc}</p>
        `);
      });
    });

    /* 3. GSAP + ScrollTrigger Storytelling Animations */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance (zero blank flash — glides smoothly)
    const heroEls = document.querySelectorAll('.av-hero-copy .about-hero-kicker, .av-hero-copy h1, .av-hero-copy > p, .av-anchor-pills');
    if (heroEls.length) {
      gsap.from(heroEls, {
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }
    const heroFrame = document.querySelector('.av-hero-frame');
    if (heroFrame) {
      gsap.from(heroFrame, {
        y: 26,
        scale: 0.98,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }

    // Section headers reveal
    gsap.utils.toArray('.av-head, .av-story-sticky, .av-history-sticky, .av-chairman-card').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });

    // Staggered grids & lists
    const groups = [
      { parent: '.av-pillar-stack', items: '.av-pillar-card', y: 28, stagger: 0.12 },
      { parent: '.av-team-grid', items: '.av-leader-card', y: 30, stagger: 0.06 },
      { parent: '.av-advisor-list', items: '.av-advisor-row', y: 26, stagger: 0.09 },
      { parent: '.av-partners-grid', items: '.av-partner-tile', y: 24, stagger: 0.05 },
      { parent: '.av-users-grid', items: '.av-user-tile', y: 18, stagger: 0.02 },
      { parent: '.av-awards-grid', items: '.av-award-card', y: 32, stagger: 0.12 }
    ];

    groups.forEach(({ parent, items, y, stagger }) => {
      const container = document.querySelector(parent);
      if (!container) return;
      const targets = container.querySelectorAll(items);
      if (!targets.length) return;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.7,
        stagger,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: container, start: 'top 84%', once: true }
      });
    });

    // Sticky History Timeline — live active milestone indicator synced to scroll
    const milestones = gsap.utils.toArray('.av-milestone');
    const yearReadout = document.getElementById('avHistoryActiveYear');
    milestones.forEach((m) => {
      gsap.from(m, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: m, start: 'top 86%', once: true }
      });

      ScrollTrigger.create({
        trigger: m,
        start: 'top 56%',
        end: 'bottom 44%',
        onEnter: () => activateMilestone(m),
        onEnterBack: () => activateMilestone(m)
      });
    });

    function activateMilestone(activeEl) {
      milestones.forEach((el) => el.classList.toggle('is-active', el === activeEl));
      if (yearReadout && activeEl.dataset.year) {
        yearReadout.textContent = activeEl.dataset.year;
      }
    }

    // Desktop subtle parallax on hero visual & chairman portrait
    const mm = gsap.matchMedia();
    mm.add('(min-width: 992px)', () => {
      const heroImg = document.querySelector('.av-frame-media img');
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.av-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
      }

      const chairImg = document.querySelector('.av-chairman-photo img');
      if (chairImg) {
        gsap.fromTo(
          chairImg,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.av-chairman-card',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9
            }
          }
        );
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.requestAnimationFrame(initAboutInteractions);
  });
})();
