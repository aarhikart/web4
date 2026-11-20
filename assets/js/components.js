/* ==========================================================================
   Prisma AI — Shared Global Header, Footer, Navigation & Theme Controller
   Vanilla JavaScript (ES6+) — Reusable across every page
   ========================================================================== */

(function () {
  'use strict';

  // Apply persisted theme immediately to avoid FOUC
  const savedTheme = window.localStorage.getItem('prisma-theme');
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  document.documentElement.dataset.theme = initialTheme;

  const SUN_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5"></circle>
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
    </svg>`;

  const MOON_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"></path>
    </svg>`;

  const MENU_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 8h16M4 16h16"></path>
    </svg>`;

  const CLOSE_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18"></path>
    </svg>`;

  const CHEVRON_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 9 5 5 5-5"></path>
    </svg>`;

  function buildHeaderHTML(activePage) {
    const isProductActive = ['products', 'gryfas', 'gryscan', 'grysec', 'veri5'].includes(activePage);
    const isNewsActive = ['press', 'articles', 'blogs', 'jobs'].includes(activePage);

    return `
      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-bar" id="scrollProgressBar"></div>
      </div>
      <header class="nav-shell global-header" id="siteHeader">
        <a class="brand" href="index.html" aria-label="Prisma AI home">
          <img src="assets/img/prisma-logo.png" alt="Prisma AI" />
        </a>

        <nav class="nav-links" id="primaryNav" aria-label="Primary navigation">
          <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="about.html" class="${activePage === 'about' ? 'active' : ''}">About</a>
          <a href="core-algorithm.html" class="${activePage === 'core' ? 'active' : ''}">Core Algorithm</a>
          <a href="industries.html" class="${activePage === 'industries' ? 'active' : ''}">Industries</a>

          <div class="nav-dropdown" data-dropdown="products">
            <a href="products.html" class="${isProductActive ? 'active' : ''}">Products</a>
            <button type="button" class="dropdown-toggle-btn" aria-label="Toggle Products menu" aria-expanded="false">
              ${CHEVRON_SVG}
            </button>
            <div class="products-menu" role="menu">
              <a href="products.html" role="menuitem">
                <span class="menu-idx">00</span>
                <span class="menu-item-text">
                  <strong>All Products</strong>
                  <small>Complete visual AI product suite</small>
                </span>
              </a>
              <a href="gryfas.html" role="menuitem">
                <span class="menu-idx">01</span>
                <span class="menu-item-text">
                  <strong>GryFAS</strong>
                  <small>Financial facial authentication system</small>
                </span>
              </a>
              <a href="gryscan.html" role="menuitem">
                <span class="menu-idx">02</span>
                <span class="menu-item-text">
                  <strong>GrySCAN</strong>
                  <small>Intelligent aviation &amp; baggage security</small>
                </span>
              </a>
              <a href="grysec.html" role="menuitem">
                <span class="menu-idx">03</span>
                <span class="menu-item-text">
                  <strong>GrySEC</strong>
                  <small>Face-first server &amp; vault access control</small>
                </span>
              </a>
              <a href="veri5.html" role="menuitem">
                <span class="menu-idx">04</span>
                <span class="menu-item-text">
                  <strong>Veri5</strong>
                  <small>AI-powered contactless identity verification</small>
                </span>
              </a>
            </div>
          </div>

          <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a>

          <div class="nav-dropdown" data-dropdown="more">
            <a href="press-releases.html" class="${isNewsActive ? 'active' : ''}">More</a>
            <button type="button" class="dropdown-toggle-btn" aria-label="Toggle Newsroom menu" aria-expanded="false">
              ${CHEVRON_SVG}
            </button>
            <div class="products-menu newsroom-menu" role="menu">
              <a href="press-releases.html" role="menuitem" class="${activePage === 'press' ? 'active' : ''}">
                <span class="menu-idx">01</span>
                <span class="menu-item-text">
                  <strong>Press Releases</strong>
                  <small>Official announcements &amp; milestones</small>
                </span>
              </a>
              <a href="articles.html" role="menuitem" class="${activePage === 'articles' ? 'active' : ''}">
                <span class="menu-idx">02</span>
                <span class="menu-item-text">
                  <strong>Articles</strong>
                  <small>Media features &amp; leadership interviews</small>
                </span>
              </a>
              <a href="blogs.html" role="menuitem" class="${activePage === 'blogs' ? 'active' : ''}">
                <span class="menu-idx">03</span>
                <span class="menu-item-text">
                  <strong>Blogs</strong>
                  <small>Computer vision insights &amp; use cases</small>
                </span>
              </a>
              <a href="jobs.html" role="menuitem" class="${activePage === 'jobs' ? 'active' : ''}">
                <span class="menu-idx">04</span>
                <span class="menu-item-text">
                  <strong>Jobs</strong>
                  <small>Careers &amp; open opportunities</small>
                </span>
              </a>
              <a href="https://investors.prismagl.com/" target="_blank" rel="noopener noreferrer" role="menuitem">
                <span class="menu-idx">05</span>
                <span class="menu-item-text">
                  <strong>Investor Login</strong>
                  <small>Shareholder portal &amp; filings</small>
                </span>
              </a>
              <a href="https://pdr.prisma.ai/" target="_blank" rel="noopener noreferrer" role="menuitem">
                <span class="menu-idx">06</span>
                <span class="menu-item-text">
                  <strong>Partner Login</strong>
                  <small>Partner delivery &amp; resources</small>
                </span>
              </a>
            </div>
          </div>

          <a class="mobile-demo-link" href="products.html#request-demo">Request a Demo</a>
        </nav>

        <button type="button" class="theme-button" id="themeToggleBtn" aria-label="Switch color theme">
          ${initialTheme === 'dark' ? SUN_SVG : MOON_SVG}
        </button>

        <a class="nav-cta" href="products.html#request-demo">Request a Demo</a>

        <button type="button" class="menu-button" id="mobileMenuBtn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="primaryNav">
          ${MENU_SVG}
        </button>
      </header>
    `;
  }

  function buildFooterHTML() {
    return `
      <footer class="about-footer industries-footer global-footer" id="footer">
        <div class="about-footer-grid industries-footer-grid">
          <div>
            <strong>GET IN TOUCH</strong>
            <p><b>Prisma AI Corporation Pte. Ltd.</b></p>
            <p>10 Ubi Crescent #04-25 Ubi TechPark (Lobby B)</p>
            <p>Singapore 408564</p>
            <p>Phone: <a href="tel:+6596429199">+65 9642 9199</a></p>
            <p>Email: <a href="mailto:contact@prisma.ai">contact@prisma.ai</a></p>
          </div>

          <div>
            <strong>DISCOVER PRISMA.AI</strong>
            <a href="about.html">Company</a>
            <a href="about.html#company-leader">Executive Team</a>
            <a href="about.html#users">Users</a>
            <a href="core-algorithm.html">Core Algorithm</a>
            <a href="industries.html">Industries</a>
            <a href="products.html">Products</a>
            <a href="jobs.html">Jobs</a>
            <a href="contact.html">Contact</a>
          </div>

          <div>
            <strong>NEWSROOM</strong>
            <a href="press-releases.html">Press Releases</a>
            <a href="articles.html">Articles</a>
            <a href="blogs.html">Blogs</a>
          </div>

          <div>
            <strong>OTHER LINKS</strong>
            <a href="disclaimer.html">Disclaimer</a>
            <a href="important-notice.html">Important Notice</a>
            <a href="privacy-policy.html">Privacy Policy</a>
            <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
            <a href="consent-notice.html">Consent Notice</a>
          </div>

          <div>
            <strong>CONNECT WITH PRISMA AI</strong>
            <a href="https://www.linkedin.com/company/prisma-ai/" target="_blank" rel="noreferrer" aria-label="Connect with Prisma AI on LinkedIn, Instagram, Facebook and X">
              <img class="footer-social-art" src="assets/img/products-assets/social-icons.png" alt="LinkedIn, Instagram, Facebook and X" />
            </a>
            <img class="footer-certification" src="assets/img/products-assets/great-place.png" alt="Great Place to Work Certified" />
          </div>
        </div>

        <p class="about-copyright">2026 All rights reserved by Prisma AI Corporation Pte. Ltd.</p>
      </footer>
    `;
  }

  function initHeaderBehavior() {
    const header = document.getElementById('siteHeader');
    const nav = document.getElementById('primaryNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const themeBtn = document.getElementById('themeToggleBtn');
    const dropdowns = document.querySelectorAll('.global-header .nav-dropdown');

    if (!header) return;

    // Theme toggle
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        window.localStorage.setItem('prisma-theme', next);
        themeBtn.innerHTML = next === 'dark' ? SUN_SVG : MOON_SVG;
        themeBtn.setAttribute('aria-label', `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`);
      });
    }

    function closeAll() {
      if (nav) nav.classList.remove('nav-open');
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = MENU_SVG;
      }
      dropdowns.forEach((dd) => {
        dd.classList.remove('dropdown-open');
        const btn = dd.querySelector('.dropdown-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    // Mobile hamburger toggle
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = nav.classList.toggle('nav-open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.innerHTML = isOpen ? CLOSE_SVG : MENU_SVG;
      });
    }

    // Dropdown click toggle (especially mobile & keyboard)
    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.dropdown-toggle-btn');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = dd.classList.contains('dropdown-open');
        dropdowns.forEach((other) => {
          if (other !== dd) {
            other.classList.remove('dropdown-open');
            const ob = other.querySelector('.dropdown-toggle-btn');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });
        dd.classList.toggle('dropdown-open', !wasOpen);
        btn.setAttribute('aria-expanded', String(!wasOpen));
      });
    });

    // Close menu on link click
    if (nav) {
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          closeAll();
        });
      });
    }

    // Close on outside click or Escape
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) closeAll();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });

    // Scroll reactivity for floating header glass
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.body.dataset.page || 'home';
    const headerMount = document.getElementById('global-header');
    const footerMount = document.getElementById('global-footer');

    if (headerMount) {
      headerMount.innerHTML = buildHeaderHTML(activePage);
    }
    if (footerMount) {
      footerMount.innerHTML = buildFooterHTML();
    }

    initHeaderBehavior();
  });
})();
