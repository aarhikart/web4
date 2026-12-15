# Cookie Consent Management Integration Guide

This document explains how cookies and user consent are handled in the static HTML Prisma AI project—mirroring the **Usercentrics Web Consent Management** experience (`Categories`, `Services`, `About` tabs with `Essential`, `Functional`, `Analytical` controls) used on `https://www.prisma.ai/`, kept completely separate from your existing CSS files.

---

## 1. New Files Created

| File | Lines | Purpose |
| :--- | :---: | :--- |
| [assets/css/cookies.css](assets/css/cookies.css) | 673 | Standalone stylesheet for the first-visit cookie banner, floating bottom-left reopen badge, and 3-tab preferences modal (`Dark` & `Light` theme support). |
| [assets/js/cookies.js](assets/js/cookies.js) | 624 | Standalone consent controller storing preferences in both `prisma_cookie_consent` cookie (180 days) and `localStorage`, gating third-party scripts, and exposing `window.PrismaCookieConsent`. |
| [COOKIE-CHANGES.txt](COOKIE-CHANGES.txt) | — | Plain-text Notepad summary with exact file names and line numbers. |
| [COOKIE-CHANGES.md](COOKIE-CHANGES.md) | — | This Markdown guide. |

---

## 2. Existing Files Modified

- **[assets/js/components.js](assets/js/components.js)** (**lines 339–340**): Added a **Cookie Settings** trigger link (`data-open-cookie-settings`) in the global footer `OTHER LINKS` column.
- **All 39 `.html` files**: Added `<link rel="stylesheet" href="assets/css/cookies.css" />` right after `header.css`, and `<script src="assets/js/cookies.js"></script>` right after `components.js`.
- **Existing CSS files (`main.css`, `animations.css`, `header.css`, etc.)**: Completely untouched.

---

## 3. How Consent & Script Blocking Work

1. **First Visit**: Visitors see a non-intrusive bottom banner with **Cookie Settings**, **Deny**, and **Accept All**.
2. **Preferences Modal**: Clicking **Cookie Settings** (or the floating bottom-left cookie icon or footer **Cookie Settings** link) opens the modal with:
   - **Categories Tab**: `Essential (4)` (always active), `Functional (2)`, and `Analytical (1)` with expandable service breakdowns and toggle switches.
   - **Services Tab**: Individual service list synced with category toggles.
   - **About Tab**: Clear privacy explanation and links to [privacy-policy.html](privacy-policy.html) and [consent-notice.html](consent-notice.html).
   - **Action Buttons**: `Save Settings`, `Deny`, `Accept All`.
3. **Blocking Analytics Until Consent**:
   To block any analytics/marketing script until the user consents, write it as:
   ```html
   <script type="text/plain" data-cookie-category="analytical" async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
   ```
   `assets/js/cookies.js` automatically activates it only when `analytical` consent is granted.
4. **JavaScript API**:
   - `window.PrismaCookieConsent.hasConsent('analytical')` → `true` / `false`
   - `window.PrismaCookieConsent.openPreferences()` → opens the modal programmatically
   - `window.PrismaCookieConsent.loadScriptIfConsented('analytical', 'https://...')` → dynamically loads a script only if consented
5. **Optional External Usercentrics Bridge**:
   If you want to connect your live Wix/Usercentrics CMP subscription directly instead of the built-in UI, paste your Usercentrics Settings ID into `USERCENTRICS_SETTINGS_ID` on **line 15** of `assets/js/cookies.js`.
