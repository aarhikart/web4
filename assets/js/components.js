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
