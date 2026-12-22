/* ==========================================================================
   PRISMA AI — Latest2 Fixes (Standalone JavaScript Module)
   Date: 2026-12-22
   Scope:
     1) Reliable Footer Navigation & Hash Scroll to About Page Sections
        (Company, Executive Team, Users) from EVERY page & on browser refresh.
     2) Instant Zero-Flicker Theme-Based Header Logo Switching integrated with
        the existing theme system (prisma-theme / data-theme).
   Important: Include this file right AFTER assets/js/components.js.
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     LOGO IMAGE PATHS (Using uploaded assets/img/dark.jpg & light.jpg)
     Can also be overridden via window.PRISMA_LOGO_PATHS = { dark, light }
     ======================================================================== */
  const CUSTOM_PATHS = window.PRISMA_LOGO_PATHS || {};
  const LOGO_CONFIG = {
    // Dark-Theme Logo (shown in Dark Mode)
    darkLogoPath: CUSTOM_PATHS.dark || 'assets/img/dark.jpg',

    // Light-Theme Logo (shown in Light Mode)
    lightLogoPath: CUSTOM_PATHS.light || 'assets/img/light.jpg'
  };

  /* ------------------------------------------------------------------------
     Preload Both Logos Early to Eliminate Flicker or Reload Delays on Toggle
     ------------------------------------------------------------------------ */
  function preloadLogoAssets() {
    [LOGO_CONFIG.darkLogoPath, LOGO_CONFIG.lightLogoPath].forEach((src) => {
      if (!src) return;
      if (document.head && !document.head.querySelector(`link[rel="preload"][href="${src}"]`)) {
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.as = 'image';
        preloadLink.href = src;
        document.head.appendChild(preloadLink);
      }
      const img = new Image();
      img.src = src;
    });
  }

  /* ------------------------------------------------------------------------
     1. THEME-BASED DUAL LOGO CONTROLLER (No Flicker, Same Layout & Dimensions)
     ------------------------------------------------------------------------ */
  function initThemeLogoSwitcher() {
    const brandLink = document.querySelector('#siteHeader .brand');
    if (!brandLink || brandLink.dataset.themeLogoReady === 'true') return;

    const existingImg = brandLink.querySelector('img');
    const altText = (existingImg && existingImg.alt) || 'Prisma AI';

    const darkImg = document.createElement('img');
    darkImg.className = 'brand-logo brand-logo--dark';
    darkImg.src = LOGO_CONFIG.darkLogoPath;
    darkImg.alt = altText;
    darkImg.decoding = 'sync';

    const lightImg = document.createElement('img');
    lightImg.className = 'brand-logo brand-logo--light';
    lightImg.src = LOGO_CONFIG.lightLogoPath;
    lightImg.alt = altText;
    lightImg.decoding = 'sync';

    if (existingImg) {
      existingImg.remove();
    }
    brandLink.appendChild(darkImg);
    brandLink.appendChild(lightImg);
    brandLink.dataset.themeLogoReady = 'true';
  }

  /* ------------------------------------------------------------------------
     2. DETERMINISTIC SECTION SCROLL & FOOTER -> ABOUT NAVIGATION FIX
     ------------------------------------------------------------------------ */
  const FOOTER_ABOUT_MAP = {
    'company': '#company-story',
    'executive team': '#company-leader',
    'users': '#users'
  };

  function getHeaderOffset() {
    const header = document.getElementById('siteHeader');
    const h = header ? header.getBoundingClientRect().height : 76;
    return Math.max(70, Math.round(h)) + 16;
  }

  function isAboutDocument() {
    const page = (document.body && document.body.dataset && document.body.dataset.page) || '';
    const file = window.location.pathname.split('/').pop().toLowerCase();
    return page === 'about' || file === 'about.html' || file === 'about-test.html';
  }

  function getTargetAboutFilename() {
    const file = window.location.pathname.split('/').pop().toLowerCase();
    return /-test\.html$/i.test(file) ? 'about-test.html' : 'about.html';
  }

  function eagerLoadAboutImages() {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.setAttribute('loading', 'eager');
    });
  }

  function computeTargetScrollY(targetEl) {
    const rect = targetEl.getBoundingClientRect();
    return Math.max(0, Math.round(rect.top + window.pageYOffset - getHeaderOffset()));
  }

  function scrollToSectionElement(targetEl, smooth) {
    if (!targetEl) return;
    document.documentElement.classList.remove('mobile-nav-locked');
    document.body.classList.remove('mobile-nav-locked');

    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
      window.ScrollTrigger.refresh(true);
    }

    const y = computeTargetScrollY(targetEl);
    if (!smooth) {
      const root = document.documentElement;
      const prevBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      root.style.scrollBehavior = prevBehavior;
    } else {
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
    }
  }

  function initFooterNavigationLinks() {
    const footer = document.getElementById('footer') || document.querySelector('footer');
    if (!footer || footer.dataset.latest2NavBound === 'true') return;
    footer.dataset.latest2NavBound = 'true';

    const aboutFile = getTargetAboutFilename();

    // Update DISCOVER PRISMA.AI links to explicit About section hashes on EVERY page
    footer.querySelectorAll('a').forEach((link) => {
      const label = (link.textContent || '').trim().toLowerCase();
      const targetHash = FOOTER_ABOUT_MAP[label];
      if (!targetHash) return;
      link.setAttribute('href', `${aboutFile}${targetHash}`);
      link.dataset.aboutHash = targetHash;
    });

    // Single delegated click handler on footer (prevents duplicate listeners)
    footer.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref.includes('#')) return;

      try {
        const dest = new URL(link.href, window.location.href);
        const destFile = dest.pathname.split('/').pop().toLowerCase();
        const currFile = window.location.pathname.split('/').pop().toLowerCase();
        const onTargetAbout = destFile === currFile || (isAboutDocument() && destFile === 'about.html');

        if (!dest.hash) return;

        if (onTargetAbout) {
          const targetEl = document.querySelector(dest.hash);
          if (!targetEl) return;
          e.preventDefault();
          if (window.location.hash !== dest.hash) {
            try {
              history.pushState(null, '', dest.hash);
            } catch (_) {
              window.location.hash = dest.hash;
            }
          }
          scrollToSectionElement(targetEl, true);
        }
      } catch (_) {
        // Fallback cleanly to native href navigation when moving across pages
      }
    });
  }

  function resolveInitialHashScroll() {
    const rawHash = window.location.hash;
    if (!rawHash || !isAboutDocument()) return;

    const targetEl = document.querySelector(rawHash);
    if (!targetEl) return;

    // Promote lazy images before fonts/load settle so page height stays stable
    eagerLoadAboutImages();

    let userCancelled = false;
    const cancelAutoAdjust = () => {
      userCancelled = true;
    };
    window.addEventListener('wheel', cancelAutoAdjust, { passive: true, once: true });
    window.addEventListener('touchstart', cancelAutoAdjust, { passive: true, once: true });
    window.addEventListener('keydown', cancelAutoAdjust, { passive: true, once: true });

    // 1. Align immediately after DOM & first GSAP frame without long smooth drift
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!userCancelled) {
          scrollToSectionElement(targetEl, false);
        }
      });
    });

    // 2. Verify alignment cleanly once fonts + all images finish loading & GSAP settles
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    const pageLoaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    Promise.all([fontsReady, pageLoaded]).then(() => {
      [80, 320].forEach((delay, idx) => {
        setTimeout(() => {
          if (userCancelled) return;
          if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
            window.ScrollTrigger.refresh(true);
          }
          const expectedY = computeTargetScrollY(targetEl);
          if (Math.abs(window.scrollY - expectedY) > 6) {
            scrollToSectionElement(targetEl, idx === 1);
          }
        }, delay);
      });
    });
  }

  // Handle direct hash changes / browser back-forward navigation on About page
  if (!window.__prismaLatest2HashBound) {
    window.__prismaLatest2HashBound = true;
    window.addEventListener('hashchange', () => {
      if (!isAboutDocument() || !window.location.hash) return;
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        scrollToSectionElement(targetEl, true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZATION (Synced with components.js lifecycle)
     ------------------------------------------------------------------------ */
  preloadLogoAssets();

  function bootFixes() {
    initThemeLogoSwitcher();
    initFooterNavigationLinks();
    resolveInitialHashScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootFixes);
  } else {
    bootFixes();
  }
})();
