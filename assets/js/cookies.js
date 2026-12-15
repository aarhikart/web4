/* ==========================================================================
   Prisma AI — Standalone Cookie Consent Management Platform (Vanilla JS)
   Mirrors the live Usercentrics Categories / Services / About workflow
   from https://www.prisma.ai/ without requiring Wix or third-party fees.
   ========================================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     CONFIGURATION
     If you ever want to load your external Usercentrics account script instead
     of the built-in Prisma AI CMP UI, paste your Usercentrics Settings ID below.
     -------------------------------------------------------------------------- */
  const USERCENTRICS_SETTINGS_ID = '';
  const COOKIE_NAME = 'prisma_cookie_consent';
  const STORAGE_KEY = 'prisma-cookie-consent';
  const CONSENT_MAX_AGE_SECONDS = 180 * 24 * 60 * 60; // 180 days

  const COOKIE_ICON_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z"></path>
      <path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01"></path>
    </svg>`;

  const CHEVRON_SVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6"></path>
    </svg>`;

  const CLOSE_SVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>`;

  /* --------------------------------------------------------------------------
     COOKIE CATEGORIES & SERVICES DEFINITION (Matches Live Site Structure)
     -------------------------------------------------------------------------- */
  const COOKIE_CATEGORIES = [
    {
      id: 'essential',
      name: 'Essential',
      count: 4,
      required: true,
      description: 'These components are required for the basic functions of the website.',
      services: [
        {
          name: 'Cookie Consent Storage',
          provider: 'Prisma AI (First-Party)',
          retention: '180 days',
          purpose: 'Stores your cookie consent choices (prisma_cookie_consent) so preferences persist across pages.'
        },
        {
          name: 'Session & Navigation Integrity',
          provider: 'Prisma AI Core',
          retention: 'Session',
          purpose: 'Maintains basic page routing, header navigation state, and form validation integrity.'
        },
        {
          name: 'Security & Request Protection',
          provider: 'Prisma AI Infrastructure',
          retention: 'Session',
          purpose: 'Protects Demo Request, Contact, and Career application forms against automated abuse.'
        },
        {
          name: 'Static Asset & Font Delivery',
          provider: 'CDN / Bootstrap / Google Fonts',
          retention: 'Session',
          purpose: 'Delivers core stylesheets, icons, and typography required for proper visual rendering.'
        }
      ]
    },
    {
      id: 'functional',
      name: 'Functional',
      count: 2,
      required: false,
      description: 'These components enable a website to remember information that changes the way the website looks or behaves.',
      services: [
        {
          name: 'Color Theme Preference',
          provider: 'Prisma AI UI (prisma-theme)',
          retention: 'Persistent until cleared',
          purpose: 'Remembers your dark or light theme selection across visits.'
        },
        {
          name: 'Interactive Stage & Media Preferences',
          provider: 'Prisma AI UI Modules',
          retention: 'Session / Local',
          purpose: 'Enhances interactive engine consoles, case study filters, and video playback controls.'
        }
      ]
    },
    {
      id: 'analytical',
      name: 'Analytical',
      count: 1,
      required: false,
      description: 'These components enable a website to analyze the website usage to measure and improve performance.',
      services: [
        {
          name: 'Website Performance & Traffic Analytics',
          provider: 'Optional Analytics Integration',
          retention: 'Up to 12 months',
          purpose: 'Helps measure page visits, navigation flow, and site performance only when you grant Analytical consent.'
        }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     CONSENT STORAGE HELPERS (First-Party Cookie + LocalStorage)
     -------------------------------------------------------------------------- */
  function readCookie(name) {
    const prefix = `${name}=`;
    const parts = document.cookie ? document.cookie.split('; ') : [];
    for (const part of parts) {
      if (part.startsWith(prefix)) {
        return decodeURIComponent(part.slice(prefix.length));
      }
    }
    return null;
  }

  function writeCookie(name, value, maxAgeSeconds) {
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
  }

  function getSavedConsent() {
    try {
      const fromStorage = window.localStorage.getItem(STORAGE_KEY);
      if (fromStorage) {
        const parsed = JSON.parse(fromStorage);
        if (parsed && typeof parsed.essential === 'boolean') return parsed;
      }
    } catch (_) {
      // Fallback to cookie if localStorage is restricted
    }

    try {
      const fromCookie = readCookie(COOKIE_NAME);
      if (fromCookie) {
        const parsed = JSON.parse(fromCookie);
        if (parsed && typeof parsed.essential === 'boolean') return parsed;
      }
    } catch (_) {
      // Ignore malformed cookie
    }

    return null;
  }

  function saveConsent(prefs) {
    const payload = {
      essential: true,
      functional: Boolean(prefs.functional),
      analytical: Boolean(prefs.analytical),
      updatedAt: new Date().toISOString(),
      version: '1.0'
    };

    const serialized = JSON.stringify(payload);
    writeCookie(COOKIE_NAME, serialized, CONSENT_MAX_AGE_SECONDS);

    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch (_) {
      // Ignore storage quota errors
    }

    applyConsentToScripts(payload);
    window.dispatchEvent(new CustomEvent('prisma:consent-updated', { detail: payload }));
    return payload;
  }

  /* --------------------------------------------------------------------------
     THIRD-PARTY SCRIPT GATING ENGINE
     Any <script type="text/plain" data-cookie-category="analytical|functional">
     placed in HTML will stay blocked until that category is consented.
     -------------------------------------------------------------------------- */
  function applyConsentToScripts(consent) {
    if (!consent) return;

    const blockedScripts = document.querySelectorAll('script[type="text/plain"][data-cookie-category]');
    blockedScripts.forEach((stub) => {
      const cat = stub.getAttribute('data-cookie-category');
      if (!cat || !consent[cat] || stub.dataset.cookieActivated === 'true') return;

      const activeScript = document.createElement('script');
      Array.from(stub.attributes).forEach((attr) => {
        if (attr.name !== 'type' && attr.name !== 'data-cookie-category') {
          activeScript.setAttribute(attr.name, attr.value);
        }
      });
      if (!stub.src && stub.textContent) {
        activeScript.textContent = stub.textContent;
      }
      stub.dataset.cookieActivated = 'true';
      stub.parentNode.insertBefore(activeScript, stub.nextSibling);
    });
  }

  function loadScriptIfConsented(category, src, attributes = {}) {
    const consent = getSavedConsent();
    if (!consent || !consent[category]) return false;
    if (document.querySelector(`script[src="${src}"]`)) return true;

    const script = document.createElement('script');
    script.src = src;
    Object.entries(attributes).forEach(([key, val]) => {
      script.setAttribute(key, String(val));
    });
    document.head.appendChild(script);
    return true;
  }

  /* --------------------------------------------------------------------------
     UI BUILDERS (Banner + Floating Trigger + 3-Tab Preferences Modal)
     -------------------------------------------------------------------------- */
  function buildCategoriesHTML(currentPrefs) {
    return COOKIE_CATEGORIES.map((cat) => {
      const isChecked = cat.required ? true : Boolean(currentPrefs[cat.id]);
      const disabledAttr = cat.required ? 'disabled checked' : isChecked ? 'checked' : '';

      const servicesHtml = cat.services.map((svc) => `
        <div class="ck-subservice-item">
          <div>
            <strong>${svc.name}</strong>
            <small>${svc.purpose}</small>
          </div>
          <span class="ck-subservice-tag">${svc.retention}</span>
        </div>
      `).join('');

      return `
        <div class="ck-row-item" data-ck-row="${cat.id}">
          <div class="ck-row-head">
            <div class="ck-row-left">
              <button type="button" class="ck-expand-btn" aria-label="Expand ${cat.name} details" aria-expanded="false">
                ${CHEVRON_SVG}
              </button>
              <div>
                <div class="ck-row-title-line">
                  <h4 class="ck-row-title">${cat.name}</h4>
                  <span class="ck-count-pill">${cat.count}</span>
                </div>
                <p class="ck-row-desc">${cat.description}</p>
              </div>
            </div>

            <label class="ck-switch" aria-label="Toggle ${cat.name} cookies">
              <input type="checkbox" data-ck-toggle="${cat.id}" ${disabledAttr} />
              <span class="ck-slider"></span>
            </label>
          </div>

          <div class="ck-row-details">
            <div class="ck-row-details-inner">
              <div class="ck-subservice-list">
                ${servicesHtml}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function buildServicesHTML(currentPrefs) {
    const allServices = [];
    COOKIE_CATEGORIES.forEach((cat) => {
      cat.services.forEach((svc, idx) => {
        allServices.push({ ...svc, catId: cat.id, catName: cat.name, required: cat.required, key: `${cat.id}-${idx}` });
      });
    });

    return allServices.map((svc) => {
      const isChecked = svc.required ? true : Boolean(currentPrefs[svc.catId]);
      const disabledAttr = svc.required ? 'disabled checked' : isChecked ? 'checked' : '';
      return `
        <div class="ck-row-item" data-ck-service-row="${svc.key}">
          <div class="ck-row-head">
            <div class="ck-row-left">
              <button type="button" class="ck-expand-btn" aria-label="Expand ${svc.name} details" aria-expanded="false">
                ${CHEVRON_SVG}
              </button>
              <div>
                <div class="ck-row-title-line">
                  <h4 class="ck-row-title">${svc.name}</h4>
                  <span class="ck-count-pill">${svc.catName}</span>
                </div>
                <p class="ck-row-desc">${svc.provider}</p>
              </div>
            </div>

            <label class="ck-switch" aria-label="Toggle ${svc.name}">
              <input type="checkbox" data-ck-service-cat="${svc.catId}" ${disabledAttr} />
              <span class="ck-slider"></span>
            </label>
          </div>

          <div class="ck-row-details">
            <div class="ck-row-details-inner">
              <div class="ck-subservice-list">
                <div class="ck-subservice-item">
                  <div>
                    <strong>Purpose</strong>
                    <small>${svc.purpose}</small>
                  </div>
                  <span class="ck-subservice-tag">${svc.retention}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function mountCookieUI() {
    if (document.getElementById('prismaCookieModalBackdrop')) return;

    const saved = getSavedConsent();
    const initialPrefs = saved || { essential: true, functional: false, analytical: false };

    const wrapper = document.createElement('div');
    wrapper.id = 'prismaCookieRoot';
    wrapper.innerHTML = `
      <!-- First-Visit Compact Banner -->
      <aside class="prisma-cookie-banner" id="prismaCookieBanner" role="region" aria-label="Cookie consent banner" aria-hidden="true">
        <div class="prisma-cookie-banner-copy">
          <div class="prisma-cookie-banner-icon">${COOKIE_ICON_SVG}</div>
          <div>
            <h3 class="prisma-cookie-banner-title">We value your privacy</h3>
            <p class="prisma-cookie-banner-text">
              Prisma AI uses essential cookies for site security and optional functional or analytical technologies to enhance your experience. Manage preferences anytime or review our <a href="privacy-policy.html">Privacy Policy</a> and <a href="consent-notice.html">Consent Notice</a>.
            </p>
          </div>
        </div>
        <div class="prisma-cookie-banner-actions">
          <button type="button" class="ck-btn ck-btn-secondary ck-btn-settings" id="ckBannerSettingsBtn">Cookie Settings</button>
          <button type="button" class="ck-btn ck-btn-secondary" id="ckBannerDenyBtn">Deny</button>
          <button type="button" class="ck-btn ck-btn-primary" id="ckBannerAcceptBtn">Accept All</button>
        </div>
      </aside>

      <!-- Floating Re-Open Trigger Button -->
      <button type="button" class="prisma-cookie-fab" id="prismaCookieFab" aria-label="Cookie Settings" title="Cookie Settings">
        ${COOKIE_ICON_SVG}
      </button>

      <!-- Preferences Modal (Categories | Services | About) -->
      <div class="prisma-cookie-modal-backdrop" id="prismaCookieModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="ckModalHeading" aria-hidden="true">
        <div class="prisma-cookie-modal">
          <div class="ck-modal-top">
            <div class="ck-modal-brand">
              <div>
                <span class="ck-modal-kicker">PRISMA AI // PRIVACY &amp; CONSENT</span>
                <h3 class="ck-modal-title" id="ckModalHeading">Cookie &amp; Consent Preferences</h3>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="ck-modal-cmp-badge">Web Consent Manager</span>
              <button type="button" class="ck-modal-close" id="ckModalCloseBtn" aria-label="Close cookie preferences">
                ${CLOSE_SVG}
              </button>
            </div>
          </div>

          <div class="ck-tabs-bar" role="tablist">
            <button type="button" class="ck-tab-btn is-active" role="tab" aria-selected="true" data-ck-tab="categories">Categories</button>
            <button type="button" class="ck-tab-btn" role="tab" aria-selected="false" data-ck-tab="services">Services</button>
            <button type="button" class="ck-tab-btn" role="tab" aria-selected="false" data-ck-tab="about">About</button>
          </div>

          <div class="ck-modal-body">
            <!-- Tab 1: Categories -->
            <div class="ck-tab-panel is-active" data-ck-panel="categories">
              ${buildCategoriesHTML(initialPrefs)}
            </div>

            <!-- Tab 2: Services -->
            <div class="ck-tab-panel" data-ck-panel="services">
              ${buildServicesHTML(initialPrefs)}
            </div>

            <!-- Tab 3: About -->
            <div class="ck-tab-panel" data-ck-panel="about">
              <div class="ck-about-prose">
                <h4>About Consent &amp; Cookies on Prisma AI</h4>
                <p>Cookies and local storage entries are small data files stored in your browser to keep websites secure, remember visual preferences (such as dark or light theme), and help us improve site reliability.</p>
                <h4>Your Privacy Choices</h4>
                <p><strong>Essential</strong> components cannot be disabled because they are required for core security, navigation, and form delivery. You can enable or disable <strong>Functional</strong> and <strong>Analytical</strong> categories at any time using the switches in the Categories or Services tabs.</p>
                <h4>Policy &amp; Contact</h4>
                <p>For full details on how Prisma AI Corporation Pte. Ltd. processes data, please review our <a href="privacy-policy.html">Privacy Policy</a> and <a href="consent-notice.html">Consent Notice</a>, or contact <a href="mailto:contact@prisma.ai">contact@prisma.ai</a>.</p>
              </div>
            </div>
          </div>

          <div class="ck-modal-footer">
            <button type="button" class="ck-btn ck-btn-primary" id="ckModalSaveBtn">Save Settings</button>
            <button type="button" class="ck-btn ck-btn-primary" id="ckModalDenyBtn">Deny</button>
            <button type="button" class="ck-btn ck-btn-primary" id="ckModalAcceptBtn">Accept All</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrapper);
  }

  /* --------------------------------------------------------------------------
     INTERACTION CONTROLLER
     -------------------------------------------------------------------------- */
  function initCookieManager() {
    // Optional External Usercentrics Bridge if user provides their Settings ID
    if (USERCENTRICS_SETTINGS_ID && USERCENTRICS_SETTINGS_ID.trim() !== '') {
      if (!document.getElementById('usercentrics-cmp')) {
        const ucScript = document.createElement('script');
        ucScript.id = 'usercentrics-cmp';
        ucScript.src = 'https://web.cmp.usercentrics.eu/ui/loader.js';
        ucScript.setAttribute('data-settings-id', USERCENTRICS_SETTINGS_ID.trim());
        ucScript.async = true;
        document.head.appendChild(ucScript);
      }
      return;
    }

    mountCookieUI();

    const banner = document.getElementById('prismaCookieBanner');
    const fab = document.getElementById('prismaCookieFab');
    const backdrop = document.getElementById('prismaCookieModalBackdrop');
    const closeBtn = document.getElementById('ckModalCloseBtn');

    const bannerSettingsBtn = document.getElementById('ckBannerSettingsBtn');
    const bannerDenyBtn = document.getElementById('ckBannerDenyBtn');
    const bannerAcceptBtn = document.getElementById('ckBannerAcceptBtn');

    const modalSaveBtn = document.getElementById('ckModalSaveBtn');
    const modalDenyBtn = document.getElementById('ckModalDenyBtn');
    const modalAcceptBtn = document.getElementById('ckModalAcceptBtn');

    const tabBtns = document.querySelectorAll('[data-ck-tab]');
    const tabPanels = document.querySelectorAll('[data-ck-panel]');

    function syncCheckboxesFromState(state) {
      ['functional', 'analytical'].forEach((cat) => {
        const checked = Boolean(state && state[cat]);
        document.querySelectorAll(`[data-ck-toggle="${cat}"], [data-ck-service-cat="${cat}"]`).forEach((cb) => {
          cb.checked = checked;
        });
      });
    }

    function readCheckboxesState() {
      const functionalToggle = document.querySelector('[data-ck-toggle="functional"]');
      const analyticalToggle = document.querySelector('[data-ck-toggle="analytical"]');
      return {
        essential: true,
        functional: functionalToggle ? functionalToggle.checked : false,
        analytical: analyticalToggle ? analyticalToggle.checked : false
      };
    }

    function showBanner() {
      if (banner) {
        banner.classList.add('is-visible');
        banner.setAttribute('aria-hidden', 'false');
      }
      if (fab) fab.classList.remove('is-visible');
    }

    function hideBannerAndShowFab() {
      if (banner) {
        banner.classList.remove('is-visible');
        banner.setAttribute('aria-hidden', 'true');
      }
      if (fab) fab.classList.add('is-visible');
    }

    function openPreferences() {
      const saved = getSavedConsent();
      syncCheckboxesFromState(saved || { essential: true, functional: false, analytical: false });
      if (backdrop) {
        backdrop.classList.add('is-open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    }

    function closePreferences() {
      if (backdrop) {
        backdrop.classList.remove('is-open');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    }

    function acceptAll() {
      const state = saveConsent({ functional: true, analytical: true });
      syncCheckboxesFromState(state);
      closePreferences();
      hideBannerAndShowFab();
    }

    function denyAll() {
      const state = saveConsent({ functional: false, analytical: false });
      syncCheckboxesFromState(state);
      closePreferences();
      hideBannerAndShowFab();
    }

    function saveCustom() {
      const state = saveConsent(readCheckboxesState());
      syncCheckboxesFromState(state);
      closePreferences();
      hideBannerAndShowFab();
    }

    // Keep Categories toggles and Services toggles synchronized
    document.querySelectorAll('[data-ck-toggle], [data-ck-service-cat]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const cat = e.target.getAttribute('data-ck-toggle') || e.target.getAttribute('data-ck-service-cat');
        if (!cat || cat === 'essential') return;
        const checked = e.target.checked;
        document.querySelectorAll(`[data-ck-toggle="${cat}"], [data-ck-service-cat="${cat}"]`).forEach((peer) => {
          peer.checked = checked;
        });
      });
    });

    // Tab switching
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-ck-tab');
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        tabPanels.forEach((panel) => {
          panel.classList.toggle('is-active', panel.getAttribute('data-ck-panel') === target);
        });
      });
    });

    // Accordion row expand/collapse
    document.querySelectorAll('.ck-expand-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.ck-row-item');
        if (!row) return;
        const expanded = row.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', String(expanded));
      });
    });

    // Wire buttons
    if (bannerSettingsBtn) bannerSettingsBtn.addEventListener('click', openPreferences);
    if (bannerDenyBtn) bannerDenyBtn.addEventListener('click', denyAll);
    if (bannerAcceptBtn) bannerAcceptBtn.addEventListener('click', acceptAll);

    if (modalSaveBtn) modalSaveBtn.addEventListener('click', saveCustom);
    if (modalDenyBtn) modalDenyBtn.addEventListener('click', denyAll);
    if (modalAcceptBtn) modalAcceptBtn.addEventListener('click', acceptAll);

    if (closeBtn) closeBtn.addEventListener('click', closePreferences);
    if (fab) fab.addEventListener('click', openPreferences);

    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closePreferences();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && backdrop.classList.contains('is-open')) {
        closePreferences();
      }
    });

    // Bind footer or any page links with [data-open-cookie-settings]
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-cookie-settings]');
      if (trigger) {
        e.preventDefault();
        openPreferences();
      }
    });

    // Initial state on page load
    const existingConsent = getSavedConsent();
    if (existingConsent) {
      applyConsentToScripts(existingConsent);
      hideBannerAndShowFab();
    } else {
      showBanner();
    }

    // Public API for integration with analytics or custom scripts
    window.PrismaCookieConsent = {
      getConsent: getSavedConsent,
      hasConsent: (category) => {
        if (category === 'essential') return true;
        const c = getSavedConsent();
        return Boolean(c && c[category]);
      },
      openPreferences,
      closePreferences,
      acceptAll,
      denyAll,
      saveCustom,
      loadScriptIfConsented
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieManager);
  } else {
    initCookieManager();
  }
})();
