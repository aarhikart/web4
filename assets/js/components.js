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

  /* ==========================================================================
     NEW COLLAPSIBLE HEADER DATA & BUILDER (Case Studies, Products, More)
     ========================================================================== */
  const CASE_STUDIES_ITEMS = [
    { idx: '01', id: 'case-study-1', title: 'A Leading Columbian Bank Elevates Transaction Security With Facial Recognition Technology' },
    { idx: '02', id: 'case-study-2', title: 'Proactive Passenger Assistance: AI Implementations in Leading Indian Airports' },
    { idx: '03', id: 'case-study-3', title: 'Transforming Inventory Tracking and Management in Luxury Automobile Manufacturing' },
    { idx: '04', id: 'case-study-4', title: 'A South Asian Country Turns' },
    { idx: '05', id: 'case-study-5', title: 'Jaipur Pink Panthers introduced ‘advanced ticketing system’ and transformed fan experience with Prisma AI’s Veri5' },
    { idx: '06', id: 'case-study-6', title: 'Advancing Catering Hygiene Practices at Southeast Asia’s Largest Airports' },
    { idx: '07', id: 'case-study-7', title: 'AI-based solutions for a Publishing House in Asia' },
    { idx: '08', id: 'case-study-8', title: 'Airport Security solution for a Western European Country' },
    { idx: '09', id: 'case-study-9', title: 'Banking Security solutions for a South American BFSI Company' },
    { idx: '10', id: 'case-study-10', title: 'Commuter Assistance solution for an International Airport in Asia' },
    { idx: '11', id: 'case-study-11', title: 'Highway monitoring solutions for one of the largest National Highway Systems in a European Country' },
    { idx: '12', id: 'case-study-12', title: 'Hygiene and Security solutions for a hospitality and flight catering service provider in Southeast Asia' },
    { idx: '13', id: 'case-study-13', title: 'Image Recognition for Recovery Of Stolen Artworks' },
    { idx: '14', id: 'case-study-14', title: 'Inventory Identification for a European autoparts manufacturing company' },
    { idx: '15', id: 'case-study-15', title: 'Security solutions for South American Cryptocurrency Transaction Server' },
    { idx: '16', id: 'case-study-16', title: 'Solutions for European Country Government Project' },
    { idx: '17', id: 'case-study-17', title: 'Traffic management and security solutions for an East African Country' },
    { idx: '18', id: 'case-study-18', title: 'Traffic Management solutions for a prestigious Tech University In Southeast Asia' },
    { idx: '19', id: 'case-study-19', title: 'Vehicle monitoring and detection solutions for a Logistics Company in Middle East' }
  ];

  const PRODUCT_MENU_ITEMS = [
    { idx: '00', href: 'products.html', title: 'All Products', desc: 'Complete visual AI product suite' },
    { idx: '01', href: 'gryfas.html', title: 'GryFAS', desc: 'Financial facial authentication system' },
    { idx: '02', href: 'gryscan.html', title: 'GrySCAN', desc: 'Intelligent aviation &amp; baggage security' },
    { idx: '03', href: 'grysec.html', title: 'GrySEC', desc: 'Face-first server &amp; vault access control' },
    { idx: '04', href: 'veri5.html', title: 'Veri5', desc: 'AI-powered contactless identity verification' }
  ];

  const MORE_MENU_ITEMS = [
    { idx: '01', href: 'press-releases.html', page: 'press', title: 'Press Releases', desc: 'Official announcements &amp; milestones' },
    { idx: '02', href: 'articles.html', page: 'articles', title: 'Articles', desc: 'Media features &amp; leadership interviews' },
    { idx: '03', href: 'blogs.html', page: 'blogs', title: 'Blogs', desc: 'Computer vision insights &amp; use cases' },
    { idx: '04', href: 'jobs.html', page: 'jobs', title: 'Jobs', desc: 'Careers &amp; open opportunities' },
    { idx: '05', href: 'https://investors.prismagl.com/', external: true, title: 'Investor Login', desc: 'Shareholder portal &amp; filings' },
    { idx: '06', href: 'https://pdr.prisma.ai/', external: true, title: 'Partner Login', desc: 'Partner delivery &amp; resources' }
  ];

  function renderDesktopCollapseLinks(items, isCaseStudy) {
    return items.map((item) => {
      const href = isCaseStudy ? `case-studies.html#${item.id}` : item.href;
      const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const subHtml = item.desc ? `<small>${item.desc}</small>` : '';
      return `
        <a class="collapse-item-link" href="${href}"${extAttrs}>
          <span class="collapse-item-idx">${item.idx}</span>
          <span class="collapse-item-copy">
            <strong>${item.title}</strong>
            ${subHtml}
          </span>
        </a>
      `;
    }).join('');
  }

  function renderMobileCollapseLinks(items, isCaseStudy, activePage) {
    return items.map((item) => {
      const href = isCaseStudy ? `case-studies.html#${item.id}` : item.href;
      const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const activeCls = item.page && item.page === activePage ? ' class="active"' : '';
      const subHtml = item.desc ? `<small>${item.desc}</small>` : '';
      return `
        <a href="${href}"${extAttrs}${activeCls} role="menuitem">
          <span class="menu-idx">${item.idx}</span>
          <span class="menu-item-text">
            <strong>${item.title}</strong>
            ${subHtml}
          </span>
        </a>
      `;
    }).join('');
  }

  function buildHeaderHTML(activePage) {
    const isCaseStudiesActive = activePage === 'case-studies';
    const isProductActive = ['products', 'gryfas', 'gryscan', 'grysec', 'veri5'].includes(activePage);
    const isNewsActive = ['press', 'articles', 'blogs', 'jobs'].includes(activePage);

    const caseStudiesCol1 = CASE_STUDIES_ITEMS.slice(0, 10);
    const caseStudiesCol2 = CASE_STUDIES_ITEMS.slice(10);
    const productsCol1 = PRODUCT_MENU_ITEMS.slice(0, 3);
    const productsCol2 = PRODUCT_MENU_ITEMS.slice(3);
    const moreCol1 = MORE_MENU_ITEMS.slice(0, 4);
    const moreCol2 = MORE_MENU_ITEMS.slice(4);

    return `
      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-bar" id="scrollProgressBar"></div>
      </div>
      <header class="nav-shell global-header" id="siteHeader">
        <!-- New Collapsible Header: Top Navigation Bar -->
        <div class="header-top-bar">
          <a class="brand" href="index.html" aria-label="Prisma AI home">
            <img src="assets/img/prisma-logo.png" alt="Prisma AI" />
          </a>

          <nav class="nav-links" id="primaryNav" aria-label="Primary navigation">
            <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
            <a href="about.html" class="${activePage === 'about' ? 'active' : ''}">About</a>
            <a href="core-algorithm.html" class="${activePage === 'core' ? 'active' : ''}">Core Algorithm</a>
            <a href="industries.html" class="${activePage === 'industries' ? 'active' : ''}">Industries</a>

            <!-- New Collapsible Dropdown: Case Studies -->
            <div class="nav-dropdown" data-dropdown="case-studies">
              <a href="case-studies.html" class="${isCaseStudiesActive ? 'active' : ''}">Case Studies</a>
              <button type="button" class="dropdown-toggle-btn" data-collapse-trigger="case-studies" aria-label="Toggle Case Studies menu" aria-expanded="false">
                ${CHEVRON_SVG}
              </button>
              <div class="mobile-collapse-panel" role="menu">
                <div class="mobile-collapse-inner">
                  ${renderMobileCollapseLinks(CASE_STUDIES_ITEMS, true, activePage)}
                </div>
              </div>
            </div>

            <!-- Collapsible Dropdown: Products -->
            <div class="nav-dropdown" data-dropdown="products">
              <a href="products.html" class="${isProductActive ? 'active' : ''}">Products</a>
              <button type="button" class="dropdown-toggle-btn" data-collapse-trigger="products" aria-label="Toggle Products menu" aria-expanded="false">
                ${CHEVRON_SVG}
              </button>
              <div class="mobile-collapse-panel" role="menu">
                <div class="mobile-collapse-inner">
                  ${renderMobileCollapseLinks(PRODUCT_MENU_ITEMS, false, activePage)}
                </div>
              </div>
            </div>

            <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a>

            <!-- Collapsible Dropdown: More -->
            <div class="nav-dropdown" data-dropdown="more">
              <a href="press-releases.html" class="${isNewsActive ? 'active' : ''}">More</a>
              <button type="button" class="dropdown-toggle-btn" data-collapse-trigger="more" aria-label="Toggle More menu" aria-expanded="false">
                ${CHEVRON_SVG}
              </button>
              <div class="mobile-collapse-panel" role="menu">
                <div class="mobile-collapse-inner">
                  ${renderMobileCollapseLinks(MORE_MENU_ITEMS, false, activePage)}
                </div>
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
        </div>

        <!-- New Collapsible Header: Desktop Integrated Mega-Panel (Closed by default, Click-only) -->
        <div class="header-collapse-drawer" id="headerCollapseDrawer" aria-hidden="true">
          <div class="header-collapse-inner">
            <div class="header-collapse-content">

              <!-- Panel: Case Studies -->
              <div class="header-collapse-panel" data-panel="case-studies">
                <div class="collapse-columns">
                  <div>
                    <div class="collapse-col-heading">Case Studies (01 – 10)</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(caseStudiesCol1, true)}
                    </div>
                  </div>
                  <div>
                    <div class="collapse-col-heading">Case Studies (11 – 19)</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(caseStudiesCol2, true)}
                    </div>
                  </div>
                </div>
                <div class="collapse-spotlight">
                  <div>
                    <span class="collapse-spotlight-kicker">GLOBAL CASE STUDIES</span>
                    <h4>Visual AI deployed across 6 continents &amp; critical sectors.</h4>
                    <p>Explore how enterprises use GRYPHOS® for airport security, BFSI authentication, highway monitoring, and industrial tracking.</p>
                  </div>
                  <a class="collapse-spotlight-btn" href="case-studies.html">
                    <span>Explore All Case Studies</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              <!-- Panel: Products -->
              <div class="header-collapse-panel" data-panel="products">
                <div class="collapse-columns">
                  <div>
                    <div class="collapse-col-heading">Visual AI Suite</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(productsCol1, false)}
                    </div>
                  </div>
                  <div>
                    <div class="collapse-col-heading">Access &amp; Identity</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(productsCol2, false)}
                    </div>
                  </div>
                </div>
                <div class="collapse-spotlight">
                  <div>
                    <span class="collapse-spotlight-kicker">GRYPHOS® PLATFORM</span>
                    <h4>Modular computer vision systems ready for real-world scale.</h4>
                    <p>From financial facial authentication with GryFAS to contactless Veri5 ticketing and GrySEC vault access control.</p>
                  </div>
                  <a class="collapse-spotlight-btn" href="products.html#request-demo" data-open-demo>
                    <span>Request a Demo</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              <!-- Panel: More -->
              <div class="header-collapse-panel" data-panel="more">
                <div class="collapse-columns">
                  <div>
                    <div class="collapse-col-heading">Newsroom &amp; Careers</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(moreCol1, false)}
                    </div>
                  </div>
                  <div>
                    <div class="collapse-col-heading">Partner &amp; Investor Portals</div>
                    <div class="collapse-links-list">
                      ${renderDesktopCollapseLinks(moreCol2, false)}
                    </div>
                  </div>
                </div>
                <div class="collapse-spotlight">
                  <div>
                    <span class="collapse-spotlight-kicker">NEWSROOM &amp; RESOURCES</span>
                    <h4>Milestones, leadership insights &amp; global openings.</h4>
                    <p>Stay updated with official Prisma AI press releases, media features, computer vision blogs, and career opportunities.</p>
                  </div>
                  <a class="collapse-spotlight-btn" href="press-releases.html">
                    <span>Explore Newsroom</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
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
            <!-- Cookie Consent Settings Trigger -->
            <a href="#cookie-settings" data-open-cookie-settings>Cookie Settings</a>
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

  /* ==========================================================================
     NEW COLLAPSIBLE HEADER INTERACTION CONTROLLER (Click-Only Dropdowns)
     ========================================================================== */
  function initHeaderBehavior() {
    const header = document.getElementById('siteHeader');
    const nav = document.getElementById('primaryNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const themeBtn = document.getElementById('themeToggleBtn');
    const dropdowns = document.querySelectorAll('.global-header .nav-dropdown');
    const collapseDrawer = document.getElementById('headerCollapseDrawer');
    const collapsePanels = document.querySelectorAll('.global-header .header-collapse-panel');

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

    function closeDesktopCollapse() {
      header.classList.remove('is-collapse-open');
      if (collapseDrawer) {
        collapseDrawer.setAttribute('aria-hidden', 'true');
      }
      collapsePanels.forEach((panel) => {
        panel.classList.remove('is-active');
      });
    }

    function openDesktopCollapse(targetKey) {
      if (!targetKey) return;
      collapsePanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.panel === targetKey);
      });
      header.classList.add('is-collapse-open');
      if (collapseDrawer) {
        collapseDrawer.setAttribute('aria-hidden', 'false');
      }
    }

    // Mobile background scroll lock helpers (prevents background UI scrolling while header is open)
    let lockedScrollY = 0;

    function lockMobileScroll() {
      if (window.innerWidth > 1180 || document.body.classList.contains('mobile-nav-locked')) return;
      lockedScrollY = window.scrollY || window.pageYOffset || 0;
      document.documentElement.style.setProperty('--mobile-scroll-y', `${lockedScrollY}px`);
      document.documentElement.classList.add('mobile-nav-locked');
      document.body.classList.add('mobile-nav-locked');
    }

    function unlockMobileScroll() {
      if (!document.body.classList.contains('mobile-nav-locked')) return;
      document.documentElement.classList.remove('mobile-nav-locked');
      document.body.classList.remove('mobile-nav-locked');
      document.documentElement.style.removeProperty('--mobile-scroll-y');
      window.scrollTo(0, lockedScrollY);
    }

    function closeAll() {
      if (nav) nav.classList.remove('nav-open');
      unlockMobileScroll();
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = MENU_SVG;
      }
      dropdowns.forEach((dd) => {
        dd.classList.remove('dropdown-open');
        const btn = dd.querySelector('.dropdown-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      closeDesktopCollapse();
    }

    // Mobile hamburger toggle
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !nav.classList.contains('nav-open');
        if (willOpen) {
          lockMobileScroll();
          nav.classList.add('nav-open');
        } else {
          nav.classList.remove('nav-open');
          unlockMobileScroll();
        }
        menuBtn.setAttribute('aria-expanded', String(willOpen));
        menuBtn.innerHTML = willOpen ? CLOSE_SVG : MENU_SVG;
        if (!willOpen) {
          dropdowns.forEach((dd) => {
            dd.classList.remove('dropdown-open');
            const btn = dd.querySelector('.dropdown-toggle-btn');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }

    // Unlock scroll automatically if viewport resizes above mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1180) closeAll();
    });

    // Click-only dropdown toggle on chevron icon (Never opens on hover)
    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.dropdown-toggle-btn');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const targetKey = dd.dataset.dropdown;
        const wasOpen = dd.classList.contains('dropdown-open');

        // Close all other dropdowns first
        dropdowns.forEach((other) => {
          if (other !== dd) {
            other.classList.remove('dropdown-open');
            const ob = other.querySelector('.dropdown-toggle-btn');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });

        if (wasOpen) {
          dd.classList.remove('dropdown-open');
          btn.setAttribute('aria-expanded', 'false');
          closeDesktopCollapse();
        } else {
          dd.classList.add('dropdown-open');
          btn.setAttribute('aria-expanded', 'true');
          openDesktopCollapse(targetKey);
        }
      });
    });

    // Close menu/dropdown on any link click inside nav or desktop collapse drawer
    if (nav) {
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          closeAll();
        });
      });
    }
    if (collapseDrawer) {
      collapseDrawer.querySelectorAll('a').forEach((link) => {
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

  /* ==========================================================================
     GLOBAL REQUEST A DEMO POPUP MODAL (All Pages)
     ========================================================================== */
  function buildDemoModalHTML() {
    return `
      <div class="prisma-modal-backdrop" id="prismaDemoModal" role="dialog" aria-modal="true" aria-labelledby="prismaDemoTitle" aria-hidden="true">
        <div class="prisma-demo-dialog">
          <button type="button" class="prisma-modal-close" id="prismaDemoCloseBtn" aria-label="Close Request a Demo dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div class="prisma-demo-header" id="prismaDemoHeader">
            <div class="prisma-demo-kicker">
              <span>01 // REQUEST DEMO</span>
              <i></i>
            </div>
            <h3 class="prisma-demo-title" id="prismaDemoTitle">Request an Enterprise Demo</h3>
            <p class="prisma-demo-desc">Experience our visual artificial intelligence and computer vision platform tailored to your organization's infrastructure.</p>
          </div>

          <form class="prisma-demo-form" id="prismaDemoForm" novalidate>
            <div class="prisma-form-group" id="groupCompanyName">
              <label for="demoCompanyName">Company Name <span class="req">*</span></label>
              <input type="text" id="demoCompanyName" name="companyName" placeholder="Organization or company name" required autocomplete="organization" />
              <span class="prisma-form-error" id="errCompanyName">Please enter your company name.</span>
            </div>

            <div class="prisma-form-group" id="groupEmail">
              <label for="demoEmail">Email Address <span class="req">*</span></label>
              <input type="email" id="demoEmail" name="email" placeholder="name@company.com" required autocomplete="email" />
              <span class="prisma-form-error" id="errEmail">Please enter a valid work email address.</span>
            </div>

            <div class="prisma-form-group" id="groupPhone">
              <label for="demoPhone">Phone Number <span class="req">*</span></label>
              <input type="tel" id="demoPhone" name="phone" placeholder="+1 (555) 000-0000 / +65 ..." required autocomplete="tel" />
              <span class="prisma-form-error" id="errPhone">Please enter a valid contact phone number (at least 7 digits).</span>
            </div>

            <div class="prisma-form-group" id="groupMessage">
              <label for="demoMessage">Message <span class="req">*</span></label>
              <textarea id="demoMessage" name="message" rows="3" placeholder="Tell us about your visual AI use cases or deployment requirements..." required></textarea>
              <span class="prisma-form-error" id="errMessage">Please enter your message (at least 5 characters).</span>
            </div>

            <button type="submit" class="prisma-demo-submit-btn" id="demoSubmitBtn">
              <span class="prisma-demo-spinner" aria-hidden="true"></span>
              <span class="btn-text">Submit Request</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>

          <div class="prisma-demo-success" id="prismaDemoSuccess">
            <div class="prisma-success-badge" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3>Request Received</h3>
            <p id="prismaDemoSuccessMsg">Thank you for your interest in Prisma AI. Our enterprise solutions team will review your requirements and reach out within 24 hours.</p>
            <button type="button" class="prisma-demo-success-done-btn" id="demoSuccessDoneBtn">Done</button>
          </div>
        </div>
      </div>
    `;
  }

  function initDemoModalBehavior() {
    let modal = document.getElementById('prismaDemoModal');
    if (!modal) {
      const container = document.createElement('div');
      container.innerHTML = buildDemoModalHTML();
      document.body.appendChild(container.firstElementChild);
      modal = document.getElementById('prismaDemoModal');
    }
    if (!modal) return;

    const closeBtn = document.getElementById('prismaDemoCloseBtn');
    const doneBtn = document.getElementById('demoSuccessDoneBtn');
    const form = document.getElementById('prismaDemoForm');
    const submitBtn = document.getElementById('demoSubmitBtn');
    const headerEl = document.getElementById('prismaDemoHeader');
    const successEl = document.getElementById('prismaDemoSuccess');

    const companyInput = document.getElementById('demoCompanyName');
    const emailInput = document.getElementById('demoEmail');
    const phoneInput = document.getElementById('demoPhone');
    const messageInput = document.getElementById('demoMessage');

    const groupCompany = document.getElementById('groupCompanyName');
    const groupEmail = document.getElementById('groupEmail');
    const groupPhone = document.getElementById('groupPhone');
    const groupMessage = document.getElementById('groupMessage');

    function openDemoModal() {
      // If form was previously submitted, restore view
      if (form && successEl && successEl.classList.contains('is-visible')) {
        form.style.display = 'grid';
        if (headerEl) headerEl.style.display = 'block';
        successEl.classList.remove('is-visible');
        form.reset();
        clearErrors();
        resetSubmitBtn();
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      setTimeout(() => {
        if (companyInput) companyInput.focus();
      }, 100);
    }

    function closeDemoModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function resetSubmitBtn() {
      if (!submitBtn) return;
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      const textSpan = submitBtn.querySelector('.btn-text');
      if (textSpan) textSpan.textContent = 'Submit Request';
    }

    function clearErrors() {
      [groupCompany, groupEmail, groupPhone, groupMessage].forEach((grp) => {
        if (grp) grp.classList.remove('has-error');
      });
    }

    // Bind inputs to clear error on input
    [
      { input: companyInput, group: groupCompany },
      { input: emailInput, group: groupEmail },
      { input: phoneInput, group: groupPhone },
      { input: messageInput, group: groupMessage }
    ].forEach(({ input, group }) => {
      if (input && group) {
        input.addEventListener('input', () => {
          group.classList.remove('has-error');
        });
      }
    });

    // Form validation
    function validateForm() {
      let isValid = true;
      let firstInvalid = null;

      const companyVal = companyInput ? companyInput.value.trim() : '';
      if (companyVal.length < 2) {
        if (groupCompany) groupCompany.classList.add('has-error');
        if (!firstInvalid) firstInvalid = companyInput;
        isValid = false;
      } else {
        if (groupCompany) groupCompany.classList.remove('has-error');
      }

      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        if (groupEmail) groupEmail.classList.add('has-error');
        if (!firstInvalid) firstInvalid = emailInput;
        isValid = false;
      } else {
        if (groupEmail) groupEmail.classList.remove('has-error');
      }

      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const digitsOnly = phoneVal.replace(/\D/g, '');
      const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{6,16}$/;
      if (digitsOnly.length < 7 || !phoneRegex.test(phoneVal)) {
        if (groupPhone) groupPhone.classList.add('has-error');
        if (!firstInvalid) firstInvalid = phoneInput;
        isValid = false;
      } else {
        if (groupPhone) groupPhone.classList.remove('has-error');
      }

      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (messageVal.length < 5) {
        if (groupMessage) groupMessage.classList.add('has-error');
        if (!firstInvalid) firstInvalid = messageInput;
        isValid = false;
      } else {
        if (groupMessage) groupMessage.classList.remove('has-error');
      }

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return isValid;
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        // Loading state
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        const textSpan = submitBtn.querySelector('.btn-text');
        if (textSpan) textSpan.textContent = 'Submitting...';

        // Simulate professional API dispatch
        setTimeout(() => {
          form.style.display = 'none';
          if (headerEl) headerEl.style.display = 'none';
          if (successEl) {
            successEl.classList.add('is-visible');
            const successMsg = document.getElementById('prismaDemoSuccessMsg');
            if (successMsg && companyInput) {
              const comp = companyInput.value.trim();
              successMsg.textContent = `Thank you for your interest in Prisma AI. Our enterprise solutions team will review the requirements for ${comp} and reach out within 24 hours.`;
            }
          }
        }, 750);
      });
    }

    // Attach open triggers: .nav-cta, .mobile-demo-link, a[href*="#request-demo"], [data-open-demo]
    function attachTriggers() {
      const triggers = document.querySelectorAll('.nav-cta, .mobile-demo-link, [data-open-demo], a[href$="#request-demo"], a[href="products.html#request-demo"]');
      triggers.forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          // If mobile nav is open, close it
          const nav = document.getElementById('primaryNav');
          const menuBtn = document.getElementById('mobileMenuBtn');
          if (nav && nav.classList.contains('nav-open')) {
            nav.classList.remove('nav-open');
            if (menuBtn) {
              menuBtn.setAttribute('aria-expanded', 'false');
              menuBtn.innerHTML = MENU_SVG;
            }
          }
          openDemoModal();
        });
      });
    }

    attachTriggers();

    if (closeBtn) closeBtn.addEventListener('click', closeDemoModal);
    if (doneBtn) doneBtn.addEventListener('click', closeDemoModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDemoModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeDemoModal();
      }
    });

    window.openPrismaDemoModal = openDemoModal;
    window.closePrismaDemoModal = closeDemoModal;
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
    initDemoModalBehavior();
  });
})();
