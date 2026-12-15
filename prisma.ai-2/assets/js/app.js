/* ==========================================================================
   PRISMA AI — Shared Architectural Shell, Navigation, Index Overlay,
   Theme Controller, Request Demo Modal & Cookie Consent Manager
   ========================================================================== */

(function () {
  'use strict';

  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme =
    urlTheme ||
    window.localStorage.getItem('prisma_theme') ||
    window.localStorage.getItem('prisma2-theme') ||
    'dark';
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  document.documentElement.dataset.theme = initialTheme;
  document.documentElement.setAttribute('data-theme', initialTheme);

  const SUN_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>`;
  const MOON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  const MENU_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg>`;
  const CLOSE_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>`;

  function buildHeaderHTML(activePage) {
    const isProducts = ['products', 'gryfas', 'gryscan', 'grysec', 'veri5'].includes(activePage);
    const isMore = ['press', 'articles', 'blogs', 'jobs', 'legal'].includes(activePage);

    return `
      <header class="ns-header" id="nsHeader">
        <a class="ns-brand" href="index.html" aria-label="Prisma AI Home">
          <span class="ns-brand-title">PRISMA AI</span>
          <span class="ns-brand-sub">GLOBAL VISUAL AI · SINGAPORE</span>
        </a>

        <nav class="ns-nav" id="nsPrimaryNav" aria-label="Primary Navigation">
          <a href="index.html" class="${activePage === 'home' ? 'is-active' : ''}">Corridor</a>
          <a href="about.html" class="${activePage === 'about' ? 'is-active' : ''}">About</a>
          <a href="core-algorithm.html" class="${activePage === 'core' ? 'is-active' : ''}">GRYPHOS®</a>
          <a href="industries.html" class="${activePage === 'industries' ? 'is-active' : ''}">Industries</a>
          <a href="case-studies.html" class="${activePage === 'case-studies' ? 'is-active' : ''}">Case Studies</a>

          <div class="ns-nav-dd" data-dd="products">
            <button type="button" class="ns-nav-dd-trigger ${isProducts ? 'is-active' : ''}" aria-expanded="false">
              <span>Products</span>
              <i class="bi bi-chevron-down" style="font-size:10px;"></i>
            </button>
            <div class="ns-nav-dd-menu" role="menu">
              <a href="products.html"><span class="ns-dd-idx">00</span><span class="ns-dd-copy"><strong>All Products</strong><small>Complete visual AI suite</small></span></a>
              <a href="gryfas.html"><span class="ns-dd-idx">01</span><span class="ns-dd-copy"><strong>GryFAS</strong><small>Financial facial authentication</small></span></a>
              <a href="gryscan.html"><span class="ns-dd-idx">02</span><span class="ns-dd-copy"><strong>GrySCAN</strong><small>Aviation &amp; baggage security</small></span></a>
              <a href="grysec.html"><span class="ns-dd-idx">03</span><span class="ns-dd-copy"><strong>GrySEC</strong><small>Server &amp; vault access control</small></span></a>
              <a href="veri5.html"><span class="ns-dd-idx">04</span><span class="ns-dd-copy"><strong>Veri5</strong><small>Contactless identity verification</small></span></a>
            </div>
          </div>

          <div class="ns-nav-dd" data-dd="more">
            <button type="button" class="ns-nav-dd-trigger ${isMore ? 'is-active' : ''}" aria-expanded="false">
              <span>More</span>
              <i class="bi bi-chevron-down" style="font-size:10px;"></i>
            </button>
            <div class="ns-nav-dd-menu" role="menu">
              <a href="press-releases.html"><span class="ns-dd-idx">01</span><span class="ns-dd-copy"><strong>Press Releases</strong><small>Official announcements</small></span></a>
              <a href="articles.html"><span class="ns-dd-idx">02</span><span class="ns-dd-copy"><strong>Articles</strong><small>Media &amp; leadership features</small></span></a>
              <a href="blogs.html"><span class="ns-dd-idx">03</span><span class="ns-dd-copy"><strong>Blogs</strong><small>16 computer vision deep dives</small></span></a>
              <a href="jobs.html"><span class="ns-dd-idx">04</span><span class="ns-dd-copy"><strong>Careers</strong><small>Open roles &amp; company culture</small></span></a>
              <a href="https://investors.prismagl.com/" target="_blank" rel="noopener noreferrer"><span class="ns-dd-idx">05</span><span class="ns-dd-copy"><strong>Investor Login</strong><small>Shareholder portal</small></span></a>
              <a href="https://pdr.prisma.ai/" target="_blank" rel="noopener noreferrer"><span class="ns-dd-idx">06</span><span class="ns-dd-copy"><strong>Partner Login</strong><small>Partner delivery portal</small></span></a>
            </div>
          </div>
        </nav>

        <div class="ns-header-actions">
          <button type="button" class="ns-icon-btn" id="nsThemeBtn" aria-label="Toggle dark or light theme" title="Toggle Theme">
            ${initialTheme === 'dark' ? SUN_SVG : MOON_SVG}
          </button>
          <button type="button" class="ns-pill-btn" id="nsIndexBtn" aria-expanded="false" aria-controls="nsIndexOverlay">
            <span>Index</span><sup>16</sup>
          </button>
          <a href="contact.html" class="ns-pill-btn ns-pill-btn-solid ns-contact-top">Contact</a>
          <button type="button" class="ns-icon-btn ns-mobile-toggle" id="nsMobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false">
            ${MENU_SVG}
          </button>
        </div>
      </header>

      <!-- FULL-SCREEN ARCHITECTURAL INDEX OVERLAY -->
      <div class="ns-index-overlay" id="nsIndexOverlay" aria-hidden="true">
        <div class="ns-index-shell">
          <div class="ns-index-top">
            <div>
              <div class="ns-eyebrow"><i></i> FULL SITE DIRECTORY</div>
              <h2 class="ns-section-title">Prisma AI Index</h2>
            </div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <div class="ns-index-search">
                <i class="bi bi-search" style="color:var(--text-muted);"></i>
                <input type="text" id="nsIndexSearch" placeholder="Filter pages, products, sectors..." aria-label="Filter site index" />
              </div>
              <button type="button" class="ns-pill-btn" data-open-demo>Request Demo</button>
              <button type="button" class="ns-icon-btn" id="nsIndexCloseBtn" aria-label="Close Index">${CLOSE_SVG}</button>
            </div>
          </div>

          <div class="ns-index-grid" id="nsIndexGrid">
            <div class="ns-index-col">
              <h3>01 · Platform &amp; Products</h3>
              <div class="ns-index-list">
                <a class="ns-index-link" href="index.html"><span>3D Exhibition Corridor</span><span class="mono">HOME</span></a>
                <a class="ns-index-link" href="core-algorithm.html"><span>GRYPHOS® Core Platform</span><span class="mono">CORE</span></a>
                <a class="ns-index-link" href="products.html"><span>All Enterprise Products</span><span class="mono">SUITE</span></a>
                <a class="ns-index-link" href="gryfas.html"><span>GryFAS (Financial Auth)</span><span class="mono">FIN_04</span></a>
                <a class="ns-index-link" href="gryscan.html"><span>GrySCAN (Aviation)</span><span class="mono">BSM_03</span></a>
                <a class="ns-index-link" href="grysec.html"><span>GrySEC (Access Control)</span><span class="mono">ACS_02</span></a>
                <a class="ns-index-link" href="veri5.html"><span>Veri5 (Identity Verification)</span><span class="mono">IDV_01</span></a>
              </div>
            </div>

            <div class="ns-index-col">
              <h3>02 · Industries &amp; Deployments</h3>
              <div class="ns-index-list">
                <a class="ns-index-link" href="industries.html"><span>7 Core Industry Verticals</span><span class="mono">SECTORS</span></a>
                <a class="ns-index-link" href="industries.html#banking"><span>Banking &amp; Finance</span><span class="mono">01</span></a>
                <a class="ns-index-link" href="industries.html#aviation"><span>Aviation &amp; Airports</span><span class="mono">02</span></a>
                <a class="ns-index-link" href="industries.html#infrastructure"><span>Highways &amp; Infrastructure</span><span class="mono">03</span></a>
                <a class="ns-index-link" href="industries.html#security"><span>Security &amp; Vaults</span><span class="mono">04</span></a>
                <a class="ns-index-link" href="case-studies.html"><span>19 Global Case Studies</span><span class="mono">CASES</span></a>
              </div>
            </div>

            <div class="ns-index-col">
              <h3>03 · Company, Careers &amp; Contact</h3>
              <div class="ns-index-list">
                <a class="ns-index-link" href="about.html"><span>About Prisma AI</span><span class="mono">STORY</span></a>
                <a class="ns-index-link" href="about.html#executive-team"><span>13 Executive Leaders</span><span class="mono">TEAM</span></a>
                <a class="ns-index-link" href="about.html#advisors"><span>Strategic Advisors &amp; Partners</span><span class="mono">NETWORK</span></a>
                <a class="ns-index-link" href="jobs.html"><span>Careers &amp; Culture</span><span class="mono">JOBS</span></a>
                <a class="ns-index-link" href="job-detail.html"><span>6 Active Job Openings</span><span class="mono">APPLY</span></a>
                <a class="ns-index-link" href="contact.html"><span>7 Global Offices &amp; Inquiry</span><span class="mono">CONTACT</span></a>
              </div>
            </div>

            <div class="ns-index-col">
              <h3>04 · Newsroom &amp; Legal</h3>
              <div class="ns-index-list">
                <a class="ns-index-link" href="press-releases.html"><span>Press Releases (10)</span><span class="mono">PRESS</span></a>
                <a class="ns-index-link" href="articles.html"><span>Media Articles (28)</span><span class="mono">MEDIA</span></a>
                <a class="ns-index-link" href="blogs.html"><span>Technical Blogs (16)</span><span class="mono">BLOGS</span></a>
                <a class="ns-index-link" href="legal.html"><span>Legal Hub &amp; Governance</span><span class="mono">LEGAL</span></a>
                <a class="ns-index-link" href="privacy-policy.html"><span>Privacy Policy</span><span class="mono">POLICY</span></a>
                <a class="ns-index-link" href="consent-notice.html"><span>Consent Notice</span><span class="mono">PII</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function buildFooterHTML() {
    return `
      <footer class="ns-footer" id="footer">
        <div class="ns-container">
          <div class="ns-footer-grid">
            <div class="ns-footer-col">
              <strong>GET IN TOUCH</strong>
              <p style="color:var(--text);font-weight:600;">Prisma AI Corporation Pte. Ltd.</p>
              <p>10 Ubi Crescent #04-25 Ubi TechPark (Lobby B)</p>
              <p>Singapore 408564</p>
              <a href="tel:+6596429199">Phone: +65 9642 9199</a>
              <a href="mailto:contact@prisma.ai">Email: contact@prisma.ai</a>
            </div>
            <div class="ns-footer-col">
              <strong>PLATFORM</strong>
              <a href="core-algorithm.html">Core Algorithm (GRYPHOS®)</a>
              <a href="products.html">All Products</a>
              <a href="gryfas.html">GryFAS</a>
              <a href="gryscan.html">GrySCAN</a>
              <a href="grysec.html">GrySEC</a>
              <a href="veri5.html">Veri5</a>
            </div>
            <div class="ns-footer-col">
              <strong>EXPLORE</strong>
              <a href="about.html">About Company</a>
              <a href="industries.html">Industries (7)</a>
              <a href="case-studies.html">Case Studies (19)</a>
              <a href="jobs.html">Careers &amp; Jobs</a>
              <a href="contact.html">Global Offices &amp; Contact</a>
            </div>
            <div class="ns-footer-col">
              <strong>NEWSROOM</strong>
              <a href="press-releases.html">Press Releases</a>
              <a href="articles.html">Media Articles</a>
              <a href="blogs.html">Blogs &amp; Insights</a>
              <a href="https://investors.prismagl.com/" target="_blank" rel="noopener noreferrer">Investor Login</a>
              <a href="https://pdr.prisma.ai/" target="_blank" rel="noopener noreferrer">Partner Login</a>
            </div>
            <div class="ns-footer-col">
              <strong>LEGAL &amp; PRIVACY</strong>
              <a href="legal.html">Legal Hub</a>
              <a href="disclaimer.html">Disclaimer</a>
              <a href="important-notice.html">Important Notice</a>
              <a href="privacy-policy.html">Privacy Policy</a>
              <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
              <a href="consent-notice.html">Consent Notice</a>
              <a href="#cookie-settings" data-open-cookie-settings>Cookie Settings</a>
            </div>
          </div>
          <div class="ns-footer-bottom">
            <span>2026 All rights reserved by Prisma AI Corporation Pte. Ltd.</span>
            <span>Great Place to Work Certified · ISO 42000:2023 · VAPT Compliant</span>
          </div>
        </div>
      </footer>
    `;
  }

  function buildDemoModalHTML() {
    return `
      <div class="ns-modal-backdrop" id="nsDemoModal" role="dialog" aria-modal="true" aria-labelledby="nsDemoTitle" aria-hidden="true">
        <div class="ns-modal-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:20px;">
            <div>
              <div class="ns-eyebrow" style="margin-bottom:8px;"><i></i> ENTERPRISE DEMO</div>
              <h3 id="nsDemoTitle" style="font-family:var(--display);font-size:24px;font-weight:700;margin:0;">Request a Technical Demo</h3>
            </div>
            <button type="button" class="ns-icon-btn" id="nsDemoCloseBtn" aria-label="Close Demo Modal">${CLOSE_SVG}</button>
          </div>
          <form id="nsDemoForm">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="ns-form-label" for="nsDemoName">Full Name *</label>
                <input class="ns-form-control" id="nsDemoName" required type="text" placeholder="Your full name" />
              </div>
              <div class="col-md-6">
                <label class="ns-form-label" for="nsDemoCompany">Company Name *</label>
                <input class="ns-form-control" id="nsDemoCompany" required type="text" placeholder="Organization name" />
              </div>
              <div class="col-md-6">
                <label class="ns-form-label" for="nsDemoEmail">Work Email *</label>
                <input class="ns-form-control" id="nsDemoEmail" required type="email" placeholder="you@company.com" />
              </div>
              <div class="col-md-6">
                <label class="ns-form-label" for="nsDemoPhone">Phone Number *</label>
                <input class="ns-form-control" id="nsDemoPhone" required type="tel" placeholder="+65 / +91 ..." />
              </div>
              <div class="col-12">
                <label class="ns-form-label" for="nsDemoProduct">Solution / Platform</label>
                <select class="ns-form-select" id="nsDemoProduct">
                  <option value="GRYPHOS Platform">GRYPHOS® Core Vision Platform</option>
                  <option value="GryFAS">GryFAS — Financial Facial Authentication</option>
                  <option value="GrySCAN">GrySCAN — Aviation &amp; Baggage Security</option>
                  <option value="GrySEC">GrySEC — Face-First Server &amp; Vault Access</option>
                  <option value="Veri5">Veri5 — Contactless Identity Verification</option>
                </select>
              </div>
              <div class="col-12">
                <label class="ns-form-label" for="nsDemoMsg">Deployment Notes</label>
                <textarea class="ns-form-textarea" id="nsDemoMsg" rows="3" placeholder="Tell us about your cameras, environment, or use case..."></textarea>
              </div>
              <div class="col-12">
                <label style="display:flex;align-items:flex-start;gap:10px;font-size:12.5px;color:var(--text-muted);cursor:pointer;">
                  <input type="checkbox" required style="margin-top:4px;" />
                  <span>I consent to the collection and use of my personal data to respond to my query. <a href="consent-notice.html" style="text-decoration:underline;">Read Consent Notice</a></span>
                </label>
              </div>
              <div class="col-12" style="margin-top:16px;">
                <button type="submit" class="ns-btn w-100">Submit Request →</button>
              </div>
            </div>
          </form>
          <div id="nsDemoSuccess" style="display:none;text-align:center;padding:24px 8px;">
            <div style="font-size:32px;margin-bottom:10px;">✓</div>
            <h4 style="font-family:var(--display);font-weight:700;">Request Received</h4>
            <p style="color:var(--text-muted);font-size:14px;">Thank you for contacting Prisma AI. Our solutions engineering team will reach out within 24 hours.</p>
            <button type="button" class="ns-btn" id="nsDemoDoneBtn" style="margin-top:14px;">Done</button>
          </div>
        </div>
      </div>
    `;
  }

  function initCookies() {
    const KEY = 'prisma2-cookie-consent';
    const banner = document.createElement('aside');
    banner.className = 'ns-cookie-banner';
    banner.id = 'nsCookieBanner';
    banner.innerHTML = `
      <div>
        <strong style="font-family:var(--display);font-size:14px;display:block;margin-bottom:3px;">Privacy &amp; Cookie Preferences</strong>
        <p style="margin:0;font-size:12.5px;color:var(--text-muted);">Prisma AI uses essential cookies for security and optional functional/analytical cookies to improve performance. <a href="privacy-policy.html" style="text-decoration:underline;">Privacy Policy</a></p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;">
        <button type="button" class="ns-pill-btn" id="nsCookieManageBtn">Cookie Settings</button>
        <button type="button" class="ns-pill-btn" id="nsCookieDenyBtn">Deny</button>
        <button type="button" class="ns-pill-btn ns-pill-btn-solid" id="nsCookieAcceptBtn">Accept All</button>
      </div>
    `;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'ns-cookie-fab';
    fab.id = 'nsCookieFab';
    fab.title = 'Cookie Settings';
    fab.setAttribute('aria-label', 'Cookie Settings');
    fab.innerHTML = `<i class="bi bi-sliders"></i>`;

    const modal = document.createElement('div');
    modal.className = 'ns-modal-backdrop';
    modal.id = 'nsCookieModal';
    modal.innerHTML = `
      <div class="ns-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div>
            <span class="ns-eyebrow" style="margin-bottom:4px;"><i></i> WEB CONSENT MANAGER</span>
            <h3 style="font-family:var(--display);font-size:20px;font-weight:700;margin:0;">Cookie Preferences</h3>
          </div>
          <button type="button" class="ns-icon-btn" id="nsCookieCloseBtn" aria-label="Close Cookie Preferences">${CLOSE_SVG}</button>
        </div>

        <div class="ns-spec-table">
          <div class="ns-spec-row" style="align-items:center;">
            <div>
              <strong style="font-family:var(--display);display:block;">Essential (4)</strong>
              <small style="color:var(--text-muted);font-size:12px;">Required for basic security, navigation, and consent state.</small>
            </div>
            <input type="checkbox" checked disabled style="width:18px;height:18px;" />
          </div>
          <div class="ns-spec-row" style="align-items:center;">
            <div>
              <strong style="font-family:var(--display);display:block;">Functional (2)</strong>
              <small style="color:var(--text-muted);font-size:12px;">Remembers dark/light theme and UI preferences.</small>
            </div>
            <input type="checkbox" id="nsCkFunctional" style="width:18px;height:18px;cursor:pointer;" />
          </div>
          <div class="ns-spec-row" style="align-items:center;">
            <div>
              <strong style="font-family:var(--display);display:block;">Analytical (1)</strong>
              <small style="color:var(--text-muted);font-size:12px;">Measures site performance and anonymized usage metrics.</small>
            </div>
            <input type="checkbox" id="nsCkAnalytical" style="width:18px;height:18px;cursor:pointer;" />
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:20px;">
          <button type="button" class="ns-btn ns-btn-outline" id="nsCkSaveBtn">Save Settings</button>
          <button type="button" class="ns-btn ns-btn-outline" id="nsCkDenyModalBtn">Deny</button>
          <button type="button" class="ns-btn" id="nsCkAcceptModalBtn">Accept All</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    document.body.appendChild(fab);
    document.body.appendChild(modal);

    function getConsent() {
      try {
        const raw = window.localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_) {
        return null;
      }
    }

    function saveConsent(functional, analytical) {
      const data = { essential: true, functional: Boolean(functional), analytical: Boolean(analytical), updatedAt: new Date().toISOString() };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(data));
      } catch (_) {}
      document.cookie = `prisma2_consent=${encodeURIComponent(JSON.stringify(data))}; path=/; max-age=15552000; SameSite=Lax`;
      banner.classList.remove('is-visible');
      modal.classList.remove('is-open');
      if (!document.body.classList.contains('ns-tunnel-page')) {
        fab.classList.add('is-visible');
      }
    }

    function openCookieModal() {
      const saved = getConsent() || { functional: false, analytical: false };
      document.getElementById('nsCkFunctional').checked = Boolean(saved.functional);
      document.getElementById('nsCkAnalytical').checked = Boolean(saved.analytical);
      modal.classList.add('is-open');
    }

    document.getElementById('nsCookieManageBtn').addEventListener('click', openCookieModal);
    document.getElementById('nsCookieDenyBtn').addEventListener('click', () => saveConsent(false, false));
    document.getElementById('nsCookieAcceptBtn').addEventListener('click', () => saveConsent(true, true));
    document.getElementById('nsCookieCloseBtn').addEventListener('click', () => modal.classList.remove('is-open'));
    document.getElementById('nsCkSaveBtn').addEventListener('click', () => {
      saveConsent(document.getElementById('nsCkFunctional').checked, document.getElementById('nsCkAnalytical').checked);
    });
    document.getElementById('nsCkDenyModalBtn').addEventListener('click', () => saveConsent(false, false));
    document.getElementById('nsCkAcceptModalBtn').addEventListener('click', () => saveConsent(true, true));
    fab.addEventListener('click', openCookieModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('is-open');
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-cookie-settings]')) {
        e.preventDefault();
        openCookieModal();
      }
    });

    const existing = getConsent();
    if (!existing) {
      setTimeout(() => banner.classList.add('is-visible'), 600);
    } else if (!document.body.classList.contains('ns-tunnel-page')) {
      fab.classList.add('is-visible');
    }
  }

  function initShell() {
    const activePage = document.body.dataset.page || 'home';
    const headerMount = document.getElementById('global-header');
    const footerMount = document.getElementById('global-footer');

    if (headerMount) headerMount.innerHTML = buildHeaderHTML(activePage);
    if (footerMount) footerMount.innerHTML = buildFooterHTML();

    const demoWrap = document.createElement('div');
    demoWrap.innerHTML = buildDemoModalHTML();
    document.body.appendChild(demoWrap.firstElementChild);

    const header = document.getElementById('nsHeader');
    const nav = document.getElementById('nsPrimaryNav');
    const mobileBtn = document.getElementById('nsMobileMenuBtn');
    const themeBtn = document.getElementById('nsThemeBtn');
    const indexBtn = document.getElementById('nsIndexBtn');
    const indexOverlay = document.getElementById('nsIndexOverlay');
    const indexCloseBtn = document.getElementById('nsIndexCloseBtn');
    const indexSearch = document.getElementById('nsIndexSearch');
    const dropdowns = document.querySelectorAll('.ns-nav-dd');

    // Theme toggle
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        document.documentElement.setAttribute('data-theme', next);
        window.localStorage.setItem('prisma_theme', next);
        window.localStorage.setItem('prisma2-theme', next);
        themeBtn.innerHTML = next === 'dark' ? SUN_SVG : MOON_SVG;
        window.dispatchEvent(new CustomEvent('prisma:theme-changed', { detail: { theme: next } }));
      });
    }

    // Click-only dropdowns (never opens on hover)
    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.ns-nav-dd-trigger');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = dd.classList.contains('is-open');
        dropdowns.forEach((o) => {
          o.classList.remove('is-open');
          const ob = o.querySelector('.ns-nav-dd-trigger');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        dd.classList.toggle('is-open', !wasOpen);
        btn.setAttribute('aria-expanded', String(!wasOpen));
      });
    });

    // Mobile Menu
    if (mobileBtn && nav) {
      mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = nav.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(open));
        mobileBtn.innerHTML = open ? CLOSE_SVG : MENU_SVG;
      });
    }

    // Index Overlay
    function setIndexOpen(open) {
      if (!indexOverlay || !indexBtn) return;
      indexOverlay.classList.toggle('is-open', open);
      indexOverlay.setAttribute('aria-hidden', String(!open));
      indexBtn.setAttribute('aria-expanded', String(open));
      if (open && indexSearch) setTimeout(() => indexSearch.focus(), 120);
    }

    if (indexBtn) indexBtn.addEventListener('click', () => setIndexOpen(!indexOverlay.classList.contains('is-open')));
    if (indexCloseBtn) indexCloseBtn.addEventListener('click', () => setIndexOpen(false));
    if (indexSearch) {
      indexSearch.addEventListener('input', () => {
        const q = indexSearch.value.trim().toLowerCase();
        document.querySelectorAll('#nsIndexGrid .ns-index-link').forEach((link) => {
          link.style.display = !q || link.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
        });
      });
    }

    // Demo Modal
    const demoModal = document.getElementById('nsDemoModal');
    const demoClose = document.getElementById('nsDemoCloseBtn');
    const demoForm = document.getElementById('nsDemoForm');
    const demoSuccess = document.getElementById('nsDemoSuccess');
    const demoDone = document.getElementById('nsDemoDoneBtn');

    function openDemoModal() {
      setIndexOpen(false);
      if (demoForm) {
        demoForm.style.display = 'block';
        demoForm.reset();
      }
      if (demoSuccess) demoSuccess.style.display = 'none';
      if (demoModal) demoModal.classList.add('is-open');
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-demo]')) {
        e.preventDefault();
        openDemoModal();
      }
      if (header && !header.contains(e.target)) {
        dropdowns.forEach((dd) => dd.classList.remove('is-open'));
        if (nav) nav.classList.remove('is-open');
        if (mobileBtn) mobileBtn.innerHTML = MENU_SVG;
      }
    });

    if (demoClose) demoClose.addEventListener('click', () => demoModal.classList.remove('is-open'));
    if (demoDone) demoDone.addEventListener('click', () => demoModal.classList.remove('is-open'));
    if (demoModal) {
      demoModal.addEventListener('click', (e) => {
        if (e.target === demoModal) demoModal.classList.remove('is-open');
      });
    }
    if (demoForm) {
      demoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        demoForm.style.display = 'none';
        demoSuccess.style.display = 'block';
      });
    }

    // Inline Page Forms ([data-prisma-form])
    document.querySelectorAll('[data-prisma-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = form.querySelector('.ns-form-status, [data-form-status]');
        if (status) {
          status.classList.remove('d-none', 'is-hidden');
          status.style.display = 'block';
        }
        form.reset();
      });
    });

    // Escape closes everything
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setIndexOpen(false);
        if (demoModal) demoModal.classList.remove('is-open');
        dropdowns.forEach((dd) => dd.classList.remove('is-open'));
        if (nav) nav.classList.remove('is-open');
        if (mobileBtn) mobileBtn.innerHTML = MENU_SVG;
      }
    });

    // Scroll glass header on inner pages
    if (header && !document.body.classList.contains('ns-tunnel-page')) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Page-to-page spatial transition curtain
    initPageTransitions();

    // Inner-page Spatial Wireframe Corridor Backdrop, Section Scrub Rail,
    // Staggered Scroll Choreography & Image Depth Parallax
    if (document.body.classList.contains('ns-inner-page')) {
      initInnerWireframeBackdrop();
      initInnerScrubRail();
      initInnerMotionChoreography();
    } else {
      // Tunnel homepage still observes any fallback reveals cleanly
      document.querySelectorAll('.ns-reveal').forEach((el) => el.classList.add('is-visible'));
    }

    initCookies();
  }

  /* ------------------------------------------------------------------------
     A. Page-to-Page Spatial Transition Curtain
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const veil = document.createElement('div');
    veil.className = 'ns-page-veil is-entering';
    document.body.appendChild(veil);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.classList.remove('is-entering');
      });
    });

    window.addEventListener('pageshow', () => veil.classList.remove('is-entering'));

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

      // Skip transition if only hash changes on same document
      try {
        const dest = new URL(link.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.search === window.location.search) return;

        e.preventDefault();
        veil.classList.add('is-entering');
        setTimeout(() => {
          window.location.href = dest.href;
        }, 210);
      } catch (_) {
        // fallback normal navigation
      }
    });
  }

  /* ------------------------------------------------------------------------
     B. Ambient Curved Perspective Wireframe Canvas Behind Inner Pages
     ------------------------------------------------------------------------ */
  function initInnerWireframeBackdrop() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'nsInnerWireframeCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let targetZ = 0;
    let currentZ = 0;
    let tPx = 0;
    let tPy = 0;
    let px = 0;
    let py = 0;
    let isLight = document.documentElement.dataset.theme === 'light';

    window.addEventListener('prisma:theme-changed', (e) => {
      isLight = (e.detail && e.detail.theme) === 'light';
    });

    window.addEventListener('scroll', () => {
      targetZ = window.scrollY * 0.0014;
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      tPx = (e.clientX / width - 0.5) * 2;
      tPy = (e.clientY / height - 0.5) * 2;
    }, { passive: true });

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    function project(wx, wy, relZ) {
      const z = Math.max(0.2, relZ + 1.0);
      const focal = Math.min(width, height) * 0.8;
      const t = Math.max(0, relZ);
      const bendX = Math.sin(t * 0.34 + currentZ * 0.25) * 0.22 * t - px * 0.065 * t;
      const bendY = Math.cos(t * 0.28 + currentZ * 0.18) * 0.08 * t - py * 0.045 * t;
      return {
        x: width * 0.5 + ((wx + bendX) / z) * focal,
        y: height * 0.5 + ((wy + bendY) / z) * focal
      };
    }

    function draw() {
      currentZ += (targetZ - currentZ) * 0.08;
      px += (tPx - px) * 0.06;
      py += (tPy - py) * 0.06;

      ctx.clearRect(0, 0, width, height);
      const rgb = isLight ? '17, 19, 24' : '255, 255, 255';
      const maxDepth = 9.0;
      const step = 0.65;
      const frac = currentZ % step;
      const segs = 24;
      const hw = width < 768 ? 1.35 : 1.72;
      const hh = 1.04;
      const rings = [];

      for (let d = -0.3; d <= maxDepth; d += step) {
        const relZ = d - frac;
        if (relZ < -0.4) continue;
        const pts = [];
        for (let i = 0; i <= segs; i++) {
          const th = (i / segs) * Math.PI * 2;
          const c = Math.cos(th);
          const s = Math.sin(th);
          pts.push(project(
            Math.sign(c) * Math.pow(Math.abs(c), 0.28) * hw,
            Math.sign(s) * Math.pow(Math.abs(s), 0.28) * hh,
            relZ
          ));
        }
        rings.push({ relZ, pts });
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < segs; i++) {
        const baseA = isLight ? 0.055 : 0.05;
        for (let r = 0; r < rings.length - 1; r++) {
          const fade = Math.max(0.05, 1 - rings[r].relZ / maxDepth);
          ctx.strokeStyle = `rgba(${rgb}, ${(baseA * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(rings[r].pts[i].x, rings[r].pts[i].y);
          ctx.lineTo(rings[r + 1].pts[i].x, rings[r + 1].pts[i].y);
          ctx.stroke();
        }
      }

      rings.forEach((ring) => {
        const fade = Math.max(0.05, 1 - ring.relZ / maxDepth);
        const alpha = (isLight ? 0.055 : 0.05) * fade;
        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ring.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();
      });

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ------------------------------------------------------------------------
     C. Right-Edge Section Scrub Rail on Multi-Section Inner Pages
     ------------------------------------------------------------------------ */
  function initInnerScrubRail() {
    const sections = Array.from(document.querySelectorAll('.ns-main > section'));
    if (sections.length < 2) return;

    const rail = document.createElement('nav');
    rail.className = 'ns-scrub-rail ns-inner-rail';
    rail.setAttribute('aria-label', 'Page Section Navigation');

    const items = sections.map((sec, idx) => {
      if (!sec.id) sec.id = `section-${idx + 1}`;
      const eyebrowEl = sec.querySelector('.ns-eyebrow');
      const titleEl = sec.querySelector('h1, h2');
      let label = titleEl ? titleEl.textContent.trim() : eyebrowEl ? eyebrowEl.textContent.trim() : `SECTION ${idx + 1}`;
      label = label.replace(/\s+/g, ' ');
      if (label.length > 22) label = label.slice(0, 21) + '…';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ns-scrub-tick';
      btn.setAttribute('aria-label', `Jump to ${label}`);
      btn.innerHTML = `<span class="ns-scrub-label">${label}</span><span class="ns-scrub-bar"></span>`;
      btn.addEventListener('click', () => {
        const y = sec.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
      rail.appendChild(btn);
      return { sec, btn };
    });

    document.body.appendChild(rail);

    function syncActive() {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let active = 0;
      items.forEach((item, idx) => {
        if (item.sec.offsetTop <= marker) active = idx;
      });
      items.forEach((item, idx) => item.btn.classList.toggle('is-active', idx === active));
    }

    window.addEventListener('scroll', syncActive, { passive: true });
    syncActive();
  }

  /* ------------------------------------------------------------------------
     D. Automatic Staggered Scroll Reveals & Depth Image Parallax
     ------------------------------------------------------------------------ */
  function initInnerMotionChoreography() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetSelector = [
      '.ns-reveal',
      '.ns-section .ns-section-head',
      '.ns-section .ns-card',
      '.ns-section .ns-stat-cell',
      '.ns-section .ns-media-frame',
      '.ns-article-prose > h2',
      '.ns-article-prose > h3',
      '.ns-article-prose > p',
      '.ns-article-prose > ul',
      '.ns-article-prose > blockquote'
    ].join(', ');

    const io = !reduced && 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' })
      : null;

    function registerElements() {
      const nodes = document.querySelectorAll(targetSelector);
      const rowCounters = new WeakMap();

      nodes.forEach((el) => {
        if (el.closest('.ns-hero')) return; // hero already choreographed on load
        if (el.dataset.nsObserved === '1') return;
        el.dataset.nsObserved = '1';

        if (!el.classList.contains('ns-reveal') && !el.hasAttribute('data-ns-anim')) {
          el.setAttribute('data-ns-anim', el.classList.contains('ns-media-frame') ? 'media' : 'up');
        }

        // Compute clean stagger cadence within parent container
        const parent = el.parentElement;
        if (parent) {
          const count = rowCounters.get(parent) || 0;
          rowCounters.set(parent, count + 1);
          el.style.setProperty('--ns-delay', `${Math.min(count % 4, 3) * 55}ms`);
        }

        // Mark linked/article media frames with subtle "● OPEN" hover badge if clickable
        if (el.classList.contains('ns-media-frame') && (el.tagName === 'A' || el.closest('a'))) {
          if (!el.hasAttribute('data-open-label')) {
            el.setAttribute('data-open-label', 'OPEN');
          }
        }

        if (io) {
          io.observe(el);
        } else {
          el.classList.add('is-visible');
        }
      });
    }

    registerElements();
    // Re-scan once dynamic grids (about.html, job-detail.html) finish mounting
    setTimeout(registerElements, 80);

    window.prismaRefreshMotion = registerElements;

    // Subtle scroll-linked depth parallax on standalone media frames
    if (!reduced) {
      let ticking = false;
      const updateParallax = () => {
        ticking = false;
        const vh = window.innerHeight || 900;
        document.querySelectorAll('.ns-media-frame img').forEach((img) => {
          const frame = img.parentElement;
          if (!frame) return;
          const rect = frame.getBoundingClientRect();
          if (rect.bottom < -40 || rect.top > vh + 40) return;
          const norm = (rect.top + rect.height * 0.5) / vh - 0.5; // -0.5 to 0.5
          const offset = Math.max(-10, Math.min(10, norm * -16));
          img.style.setProperty('--ns-py', `${offset.toFixed(1)}px`);
        });
      };

      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      }, { passive: true });
      updateParallax();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
