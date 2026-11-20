/* ==========================================================================
   Prisma AI — GSAP + ScrollTrigger Scroll Choreography Engine
   Smooth scroll reveals, parallax depth, sticky/pinned progression,
   staggered card entrances, image scaling, and animated metrics.
   ========================================================================== */

(function () {
  'use strict';

  function initScrollAnimations() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Lightweight scroll progress bar fallback even without GSAP
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar && !prefersReduced) {
      const updateProgress = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }

    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Default GSAP easing & ScrollTrigger safety
    gsap.defaults({ ease: 'power3.out', duration: 0.85 });

    // ----------------------------------------------------------------------
    // 1. Hero Entrance Choreography (Immediate, zero-blank above-the-fold)
    // ----------------------------------------------------------------------
    const heroCopy = document.querySelector(
      '.hero-copy, .company-hero-title, .products-hero, .industries-hero, .gryphos-intro, .product-detail-copy, .jobs-hero-copy, .newsroom-hero, .legal-hero'
    );
    if (heroCopy) {
      const children = heroCopy.querySelectorAll('.eyebrow, .about-hero-kicker, h1, img.product-detail-logo, p, .hero-actions, .product-hero-actions, .jobs-hero-actions, .legal-nav-pills');
      if (children.length) {
        gsap.from(children, {
          y: 20,
          duration: 0.7,
          stagger: 0.07,
          clearProps: 'transform'
        });
      }
    }

    const heroVisual = document.querySelector(
      '.hero-feed, .product-detail-visual, .products-hero-contact-sheet, .gryphos-copy, .company-identity, .jobs-hero-meta'
    );
    if (heroVisual) {
      gsap.from(heroVisual, {
        y: 22,
        scale: 0.985,
        duration: 0.8,
        clearProps: 'transform'
      });
    }

    // ----------------------------------------------------------------------
    // 2. Section Headings & Text Reveals
    // ----------------------------------------------------------------------
    gsap.utils.toArray(
      '.section-heading, .company-section-heading, .product-section-head, .jobs-section-heading, .contact-section-heading, .trusted-heading, .deployments-heading, .core-library-heading, .company-intro-copy, .company-leader-copy, .how-copy, .product-demo-intro, .contact-form-intro'
    ).forEach((heading) => {
      gsap.from(heading, {
        y: 32,
        opacity: 0,
        duration: 0.8,
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: heading,
          start: 'top 86%',
          once: true
        }
      });
    });

    // ----------------------------------------------------------------------
    // 3. Staggered Card & Grid Entrances
    // ----------------------------------------------------------------------
    const staggerGroups = [
      { parent: '.workflow-flow', items: '.workflow-step', y: 26, stagger: 0.07 },
      { parent: '.capability-grid', items: '.capability-card', y: 36, stagger: 0.1 },
      { parent: '.outcome-grid', items: '.outcome-card', y: 30, stagger: 0.08 },
      { parent: '.solutions-grid', items: '.solution-card', y: 36, stagger: 0.07 },
      { parent: '.company-values', items: '> div', y: 24, stagger: 0.12 },
      { parent: '.exec-grid', items: '.exec-card', y: 30, stagger: 0.07 },
      { parent: '.culture-gallery', items: '.culture-tile', y: 34, stagger: 0.08 },
      { parent: '.benefit-grid', items: '> div', y: 22, stagger: 0.05 },
      { parent: '.technology-grid', items: '> div', y: 20, stagger: 0.04 },
      { parent: '.company-user-grid', items: 'figure', y: 22, stagger: 0.06 },
      { parent: '.accreditation-grid', items: 'article', y: 28, stagger: 0.1 },
      { parent: '.company-news-grid', items: 'article', y: 30, stagger: 0.1 },
      { parent: '.device-showcase', items: '.device-panel', y: 34, stagger: 0.14 },
      { parent: '.api-portfolio', items: '.api-card', y: 30, stagger: 0.06 },
      { parent: '.product-feature-grid', items: 'article', y: 28, stagger: 0.07 },
      { parent: '.product-outcome-grid', items: 'article', y: 28, stagger: 0.07 },
      { parent: '.jobs-values', items: 'article', y: 32, stagger: 0.1 },
      { parent: '.jobs-life-gallery', items: 'figure', y: 32, stagger: 0.08 },
      { parent: '.jobs-benefit-orbit', items: '.jobs-benefit', y: 24, stagger: 0.06 },
      { parent: '.team-quotes-grid', items: '.team-quote-card', y: 28, stagger: 0.1 },
      { parent: '.jobs-list', items: 'article', y: 22, stagger: 0.07 },
      { parent: '.office-list', items: 'article', y: 22, stagger: 0.07 },
      { parent: '.newsroom-grid', items: '.newsroom-card', y: 30, stagger: 0.05 },
      { parent: '.blog-list', items: '.blog-entry', y: 30, stagger: 0.08 },
      { parent: '.legal-content', items: '.legal-block', y: 26, stagger: 0.08 }
    ];

    staggerGroups.forEach(({ parent, items, y, stagger }) => {
      document.querySelectorAll(parent).forEach((container) => {
        const targets = container.querySelectorAll(items);
        if (!targets.length) return;
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 0.72,
          stagger,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 84%',
            once: true
          }
        });
      });
    });

    // ----------------------------------------------------------------------
    // 4. Alternating Visual Exhibits & Product Stories Reveal
    // ----------------------------------------------------------------------
    gsap.utils.toArray('.product-exhibit, .industry-panel, .product-story-list article').forEach((row) => {
      const media = row.querySelector('img');
      gsap.from(row, {
        y: 38,
        opacity: 0,
        duration: 0.85,
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: row,
          start: 'top 84%',
          once: true
        }
      });
      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true
            }
          }
        );
      }
    });

    // ----------------------------------------------------------------------
    // 5. Animated Telemetry & Scale Counters (Homepage Impact + About/Contact)
    // ----------------------------------------------------------------------
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const pad = parseInt(el.dataset.pad || '0', 10);
      const useCommas = el.dataset.commas === 'true';

      if (Number.isNaN(target)) return;

      const counterObj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          gsap.to(counterObj, {
            val: target,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => {
              let num = Math.round(counterObj.val);
              let formatted = useCommas ? num.toLocaleString('en-US') : String(num);
              if (pad > 0) formatted = formatted.padStart(pad, '0');
              el.textContent = `${prefix}${formatted}${suffix}`;
            }
          });
        }
      });
    });

    // ----------------------------------------------------------------------
    // 6. Desktop-Only Sticky / Pinned & Parallax Scroll Choreography
    //    Safely disabled on tablets/mobile via gsap.matchMedia()
    // ----------------------------------------------------------------------
    const mm = gsap.matchMedia();

    mm.add('(min-width: 992px)', () => {
      // Subtle hero parallax depth on scroll
      const heroMedia = document.querySelector('.hero-feed .feed-frame, .company-hero-image img, .jobs-hero-image img, .contact-earth');
      const heroSection = document.querySelector('.hero, .company-hero, .jobs-hero, .contact-hero');
      if (heroMedia && heroSection) {
        gsap.to(heroMedia, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7
          }
        });
      }

      // Homepage Continuous Intelligence Loop: smooth orbital stage progression on scroll
      const loopSection = document.querySelector('.process-section');
      const loopStages = document.querySelectorAll('.intelligence-loop .loop-stage');
      if (loopSection && loopStages.length === 4) {
        gsap.from(loopStages, {
          scale: 0.92,
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.14,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.intelligence-loop',
            start: 'top 78%',
            once: true
          }
        });
      }

      // Homepage Impact at Scale: Smooth non-blocking video scale & staggered metric reveal
      const impactSection = document.querySelector('.impact-section');
      const impactVideo = document.querySelector('.impact-visual video');
      const impactStats = document.querySelectorAll('.impact-section .stats-grid > div');
      if (impactSection && impactVideo) {
        gsap.fromTo(
          impactVideo,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: impactSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
        if (impactStats.length) {
          gsap.fromTo(
            impactStats,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.85,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '.impact-section .stats-grid',
                start: 'top 85%',
                toggleActions: 'play none none none'
              }
            }
          );
        }
      }

      // Subtle scroll-linked parallax on image cards across pages
      gsap.utils.toArray('.solution-card img, .culture-feature img, .company-photo-frame img, .demo-visual img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9
            }
          }
        );
      });

      // Contact Global Presence Map: sequential marker pop-in
      const mapShell = document.querySelector('.contact-map-shell');
      const markers = document.querySelectorAll('.contact-map-marker');
      if (mapShell && markers.length) {
        gsap.from(markers, {
          scale: 0,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: mapShell,
            start: 'top 76%',
            once: true
          }
        });
      }

      // CTA Orbit gentle scale-in on scroll
      const ctaSection = document.querySelector('.cta-section, .jobs-cta');
      if (ctaSection) {
        const ctaChildren = ctaSection.querySelectorAll('.cta-kicker, > span, h2, p, .cta-actions, > .button');
        if (ctaChildren.length) {
          gsap.from(ctaChildren, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: ctaSection,
              start: 'top 78%',
              once: true
            }
          });
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Wait one tick so components.js has mounted header/progress bar
    window.requestAnimationFrame(initScrollAnimations);
  });
})();
